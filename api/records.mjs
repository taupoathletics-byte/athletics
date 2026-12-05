// Vercel serverless function — read/write the club-night results (the Notion
// "Measure Night Results" database). Committee only: families use /api/myrecords.
import { hasAdmin, requireAdmin } from './_guard.mjs';
import { isNotionId, publicError, sameNotionId } from './_safety.mjs';
import { newRecordsFor } from './_clubrecords.mjs';
import { eventInfo, normalizeResult, parseResult } from '../shared/results.mjs';

export const config = { maxDuration: 60 };

const NOTION = process.env.NOTION_TOKEN;
const MEMBERS_DB = process.env.MEMBERS_DB_ID || '3e30d85f-784c-81e6-a79b-ca720cb76a5b';
const RECORDS_DB = process.env.CLUB_RECORDS_DB_ID || '3e30d85f-784c-81e4-a908-f87400031506';

async function notion(method, path, body) {
  const res = await fetch(`https://api.notion.com/v1${path}`, {
    method,
    headers: { Authorization: `Bearer ${NOTION}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json; try { json = text ? JSON.parse(text) : {}; } catch { json = { raw: text }; }
  if (!res.ok) throw new Error(`Notion ${method} ${path}: ${res.status} ${String(json.message || text).slice(0, 200)}`);
  return json;
}

async function queryAll(dbId) {
  const out = [];
  let cursor;
  do {
    const body = { page_size: 100 };
    if (cursor) body.start_cursor = cursor;
    const r = await notion('POST', `/databases/${dbId}/query`, body);
    out.push(...r.results);
    cursor = r.has_more ? r.next_cursor : undefined;
  } while (cursor);
  return out;
}

const rich = (c) => (c ? [{ type: 'text', text: { content: c } }] : []);
const title = (p) => (p.title || []).map((t) => t.plain_text).join('');
const placeNumber = (v) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 && n < 100 ? n : null;
};
const placeProp = (v) => {
  const n = placeNumber(v);
  return n == null ? {} : { Place: { number: n } };
};

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => { data += c; });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

function send(res, code, obj) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

/**
 * Every club-night result as { id, memberId, name, event, grade, gender, date,
 * result } — for working out club records (api/_clubrecords.mjs).
 */
export async function recordRows() {
  const [memberRows, rows] = await Promise.all([queryAll(MEMBERS_DB), queryAll(RECORDS_DB)]);
  const nameById = new Map(memberRows.map((m) => [m.id.replace(/-/g, ''), title(m.properties.Name || {})]));
  return rows.map((r) => {
    const p = r.properties;
    const memberId = (p.Member?.relation || [])[0]?.id || '';
    return {
      id: r.id,
      memberId,
      name: nameById.get(memberId.replace(/-/g, '')) || '',
      event: p.Event?.select?.name || '',
      grade: p.Grade?.select?.name || '',
      gender: p.Gender?.select?.name || '',
      date: p.Date?.date?.start || '',
      result: (p.Result?.rich_text || []).map((t) => t.plain_text).join(''),
      place: p.Place?.number ?? null,
    };
  });
}

/**
 * New club records among the rows just written (never fails the save itself).
 * `saved` carries the values written, so a row Notion hasn't indexed yet still
 * counts.
 */
async function recordsSetBy(saved) {
  if (!saved.length) return [];
  try {
    const rows = await recordRows();
    const byId = new Map(rows.map((r) => [r.id.replace(/-/g, ''), r]));
    for (const w of saved) {
      const k = String(w.id).replace(/-/g, '');
      const old = byId.get(k) || {};
      byId.set(k, { ...old, ...Object.fromEntries(Object.entries(w).filter(([, v]) => v !== undefined && v !== '')) });
    }
    return newRecordsFor([...byId.values()], saved.map((w) => w.id));
  } catch (e) {
    console.error('club record check failed', e);
    return [];
  }
}

export default async function handler(req, res) {
  if (!NOTION) return send(res, 500, { error: 'NOTION_TOKEN is not configured on the server.' });

  try {
    if (req.method === 'GET') {
      // Club-night results are private: committee only. Families see their own
      // children's results through their access code (/api/myrecords). The
      // public Club Records page shows the club's historical records instead,
      // which ship with the site (src/data/clubRecords.ts) — nothing from here.
      if (!requireAdmin(req, res)) return;
      const [memberRows, recordRows] = await Promise.all([queryAll(MEMBERS_DB), queryAll(RECORDS_DB)]);
      const nameById = {};
      const members = [];
      for (const m of memberRows) {
        const name = title(m.properties.Name || {});
        nameById[m.id] = name;
        const birth = (m.properties['Birth Date']?.date?.start) || '';
        const age = birth ? 2026 - Number(String(birth).slice(0, 4)) : NaN;
        members.push({
          id: m.id,
          name,
          ageGroup: (m.properties['Age Group']?.select?.name) || '',
          gender: (m.properties.Gender?.select?.name) || '',
          birthDate: birth,
          grade: age >= 7 && age <= 14 ? String(age) : '',
          accessCode: ((m.properties['Access code']?.rich_text) || []).map((t) => t.plain_text).join(''),
          nights: (m.properties['Nights attended']?.rollup?.number) || 0,
          aliases: ((m.properties['Aliases']?.rich_text) || []).map((t) => t.plain_text).join(''),
        });
      }
      members.sort((a, b) => a.name.localeCompare(b.name));

      const records = recordRows.map((r) => {
        const p = r.properties;
        const memberId = (p.Member?.relation || [])[0]?.id || '';
        const event = p.Event?.select?.name || '';
        const grade = p.Grade?.select?.name || '';
        const gender = p.Gender?.select?.name || '';
        const date = p.Date?.date?.start || '';
        const result = (p.Result?.rich_text || []).map((t) => t.plain_text).join('') || '';
        const season = p.Season?.select?.name || '';
        const parsed = parseResult(event, result);
        return {
          id: r.id,
          memberId,
          memberName: nameById[memberId] || '',
          event, grade, gender, date, result, season,
          place: placeNumber(p.Place?.number),
          value: parsed.value,
          status: parsed.status,
          note: parsed.note,
          isTime: eventInfo(event).unit === 'time_s',
          // When the result was last logged — the page's last-edited time, so an
          // overwritten mark shows its new time.
          createdTime: r.last_edited_time || r.created_time || '',
        };
      });

      return send(res, 200, { records, members });
    }

    if (req.method === 'POST') {
      // Writing a record requires an admin session, as reading does.
      if (!requireAdmin(req, res)) return;
      const body = await readBody(req);

      // Bulk measure-night entry: one event + grade, with a result for each
      // member. Empty results are skipped so only entered rows are written.
      if (body.action === 'bulk') {
        const { event, grade, date, season, results } = body;
        if (!event || !Array.isArray(results)) return send(res, 400, { error: 'event and a results array are required.' });
        if (results.some((r) => r && r.memberId && !isNotionId(r.memberId))) return send(res, 400, { error: 'invalid member id.' });

        // Map existing marks for this event + season by member, so re-entering a
        // result overwrites the previous one instead of appending a duplicate row.
        const existingRows = await queryAll(RECORDS_DB);
        const existingByMember = new Map();
        for (const row of existingRows) {
          if ((row.properties.Event?.select?.name || '') !== event) continue;
          if ((row.properties.Season?.select?.name || '') !== season) continue;
          const mid = (row.properties.Member?.relation || [])[0]?.id || '';
          if (mid) existingByMember.set(mid, row.id);
        }

        let created = 0;
        let updated = 0;
        const skipped = [];
        const savedIds = [];
        for (const r of results) {
          const memberId = r && r.memberId;
          const resultText = normalizeResult(event, String((r && r.result) || ''));
          if (!memberId || !resultText) continue;
          const parsed = parseResult(event, resultText);
          const place = placeNumber(r && r.place);
          try {
            const existingId = existingByMember.get(memberId);
            if (existingId) {
              await notion('PATCH', `/pages/${existingId}`, {
                properties: {
                  Result: { rich_text: rich(resultText) },
                  Status: { select: { name: parsed.status } },
                  ...placeProp(place),
                  ...(grade ? { Grade: { select: { name: grade } } } : {}),
                  ...((r && r.gender) ? { Gender: { select: { name: r.gender } } } : {}),
                  ...(date ? { Date: { date: { start: date } } } : {}),
                },
              });
              updated += 1;
              savedIds.push({ id: existingId, memberId, name: r.memberName, event, grade, gender: r.gender, date, result: resultText });
            } else {
              const page = await notion('POST', '/pages', {
                parent: { database_id: RECORDS_DB },
                properties: {
                  Name: { title: rich(`${(r && r.memberName) || memberId} — ${event}${grade || ''}${(r && r.gender) || ''}`) },
                  Member: { relation: [{ id: memberId }] },
                  Event: { select: { name: event } },
                  Grade: grade ? { select: { name: grade } } : {},
                  Gender: (r && r.gender) ? { select: { name: r.gender } } : {},
                  Date: date ? { date: { start: date } } : {},
                  Result: { rich_text: rich(resultText) },
                  Status: { select: { name: parsed.status } },
                  ...placeProp(place),
                  Season: season ? { select: { name: season } } : {},
                },
              });
              created += 1;
              savedIds.push({ id: page.id, memberId, name: r.memberName, event, grade, gender: r.gender, date, result: resultText });
            }
          } catch (e) {
            skipped.push(`${(r && r.memberName) || memberId}: ${e.message}`);
          }
        }
        return send(res, 200, { ok: true, created, updated, skipped, newRecords: await recordsSetBy(savedIds) });
      }

      // Delete a record (archive it) — fixes a result entered against the wrong
      // member or a bad measurement. Archive rather than hard-delete so it stays
      // recoverable from Notion's trash.
      if (body.action === 'delete') {
        const { id } = body;
        if (!isNotionId(id)) return send(res, 400, { error: 'a valid record id is required.' });
        // Only ever archive a page that really is a measure-night result row — never a
        // member, lesson or any other page the integration can reach.
        const page = await notion('GET', `/pages/${id}`);
        if (!sameNotionId(page.parent && page.parent.database_id, RECORDS_DB)) {
          return send(res, 400, { error: 'That id is not a club record.' });
        }
        await notion('PATCH', `/pages/${id}`, { archived: true });
        return send(res, 200, { ok: true });
      }

      const { memberId, memberName, event, grade, gender, date, result, season } = body;
      if (!memberId || !event || !result) return send(res, 400, { error: 'memberId, event and result are required.' });
      if (!isNotionId(memberId)) return send(res, 400, { error: 'invalid member id.' });
      const resultText = normalizeResult(event, result);
      const parsed = parseResult(event, resultText);
      const place = placeNumber(body.place);

      // Overwrite an existing mark for this member + event + season in place,
      // so a re-entered result updates the number instead of adding a second row.
      const existingRows = await queryAll(RECORDS_DB);
      const existing = existingRows.find((row) => {
        const mid = (row.properties.Member?.relation || [])[0]?.id || '';
        const ev = row.properties.Event?.select?.name || '';
        const se = row.properties.Season?.select?.name || '';
        return sameNotionId(mid, memberId) && ev === event && se === season;
      });

      if (existing) {
        await notion('PATCH', `/pages/${existing.id}`, {
          properties: {
            Result: { rich_text: rich(resultText) },
            Status: { select: { name: parsed.status } },
            ...placeProp(place),
            ...(grade ? { Grade: { select: { name: grade } } } : {}),
            ...(gender ? { Gender: { select: { name: gender } } } : {}),
            ...(date ? { Date: { date: { start: date } } } : {}),
          },
        });
        return send(res, 200, { ok: true, id: existing.id, updated: true, newRecords: await recordsSetBy([{ id: existing.id, memberId, name: memberName, event, grade, gender, date, result: resultText }]) });
      }

      const page = await notion('POST', '/pages', {
        parent: { database_id: RECORDS_DB },
        properties: {
          Name: { title: rich(`${memberName || memberId} — ${event}${grade || ''}${gender || ''}`) },
          Member: { relation: [{ id: memberId }] },
          Event: { select: { name: event } },
          Grade: grade ? { select: { name: grade } } : {},
          Gender: gender ? { select: { name: gender } } : {},
          Date: date ? { date: { start: date } } : {},
          Result: { rich_text: rich(resultText) },
          Status: { select: { name: parsed.status } },
          ...placeProp(place),
          Season: season ? { select: { name: season } } : {},
        },
      });
      return send(res, 200, { ok: true, id: page.id, newRecords: await recordsSetBy([{ id: page.id, memberId, name: memberName, event, grade, gender, date, result: resultText }]) });
    }

    return send(res, 405, { error: 'method not allowed' });
  } catch (e) {
    // Admins get the detail (it helps the committee fix Notion); the public does not.
    if (hasAdmin(req)) return send(res, 500, { error: e.message });
    return publicError(res, send, e);
  }
}
