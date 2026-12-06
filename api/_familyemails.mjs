// Vercel serverless function — email each FAMILY their access code (Resend).
//
// ADMIN ONLY. Families are the members who share a registration email (that is
// how access codes are issued — scripts/notion_access_codes.mjs), so siblings
// get ONE email listing all of them, with their one code and a link straight to
// their results.
//
//   GET                              → preview: counts + one sample email (no
//                                      addresses or codes leave the server)
//   POST { action: 'test', to }      → one sample email (placeholder child and
//                                      code) to an address the admin chooses
//   POST { action: 'send', max }     → the next `max` (≤ 50) families not yet
//                                      emailed; the admin page repeats it
//
// Every family emailed is logged in a Notion database ("Access code emails")
// as a hash of email + code, so pressing Send again — or the next day, to stay
// under a daily sending limit — only reaches families still waiting. Member
// records are only read, never written.
//
// Config: RESEND_API_KEY, EMAIL_FROM (an address on a domain verified in
// Resend, e.g. "Taupō Athletics <secretary@taupoathletics.org.nz>"),
// optional EMAIL_REPLY_TO (default secretary@taupoathletics.org.nz), SITE_URL
// (default: this deployment), FAMILY_EMAIL_LOG_DB_ID (else found or created
// under ATHLETICS_PAGE_ID by title).
import { createHash } from 'node:crypto';
import { requireAdmin } from './_guard.mjs';
import { EMAIL_RE, MEMBERS_DB, ensureDb, mailSettings, mask, notReady, notion, plain, queryAll, readBody, resend, send } from './_mail.mjs';

export const config = { maxDuration: 60 };

const LOG_TITLE = 'Access code emails';
/**
 * Families per request. Resend's batch endpoint takes up to 100, but each one
 * also gets a Notion log row (~3 writes a second), so 50 keeps a request well
 * inside the 60-second limit. The admin page repeats the call for more.
 */
const PER_REQUEST = 50;

/** Stable key for "this family has been sent this code" — no address stored. */
export const familyKey = (email, code) => createHash('sha256').update(`${email}|${code}`).digest('hex').slice(0, 32);

/**
 * Group members into families by registration email. Only athletes ("Active …"
 * member types) are listed — volunteers and committee members have no results.
 */
export function families(memberPages) {
  const byEmail = new Map();
  const skipped = { noEmail: 0, badEmail: 0, noCode: 0, mixedCodes: 0 };
  for (const page of memberPages) {
    const p = page.properties || {};
    if (!plain(p['Member Type']?.rich_text).startsWith('Active')) continue;
    const email = plain(p.Email?.rich_text).toLowerCase();
    const code = plain(p['Access code']?.rich_text).toUpperCase();
    const name = plain(p.Name?.title);
    const first = plain(p['First Name']?.rich_text) || name.split(/\s+/)[0] || name;
    if (!email) { skipped.noEmail++; continue; }
    if (!EMAIL_RE.test(email)) { skipped.badEmail++; continue; }
    if (!code) { skipped.noCode++; continue; }
    if (!byEmail.has(email)) byEmail.set(email, { email, codes: new Set(), children: [], members: [] });
    const f = byEmail.get(email);
    f.codes.add(code);
    f.children.push(first);
    f.members.push({ id: page.id, first, name });
  }
  const list = [];
  for (const f of byEmail.values()) {
    // One email must carry one code; a family split across codes needs fixing
    // in Notion first (re-run scripts/notion_access_codes.mjs).
    if (f.codes.size !== 1) { skipped.mixedCodes++; continue; }
    const code = [...f.codes][0];
    list.push({ email: f.email, code, children: [...new Set(f.children)].sort((a, b) => a.localeCompare(b, 'en-NZ')), members: f.members, key: familyKey(f.email, code) });
  }
  list.sort((a, b) => a.email.localeCompare(b.email));
  return { list, skipped };
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function namesList(names) {
  return names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/**
 * The default email, with placeholders. The admin can edit a saved copy in
 * Notion; this is used until they save one, and as the "reset" version.
 */
export function defaultTemplate() {
  return {
    subject: 'Your Taupo Athletics family access code',
    text: [
      'Kia ora,',
      '',
      "You can now view your child's results after a measure night.",
      '',
      'To see your child’s results, open this link and enter your family access code:',
      '{{RESULTS_URL}}',
      '',
      'Family access code: {{CODE}}',
      '',
      'The code is the same for every child in your family and will not change throughout the season, so use it at any time.',
      '',
      'If anything looks wrong or doesn’t work, reply to this email or contact {{REPLY_EMAIL}}.',
      '',
      'Ngā mihi,',
      'Taupō Athletics',
      '',
      '© {{YEAR}} Taupo Athletics Club',
    ].join('\n'),
    html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Your Taupo Athletics access code</title></head>
<body style="margin:0;padding:0;background:#F6F3EC;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">Your Taupo Athletics family access code is inside.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F6F3EC;margin:0;padding:0;"><tr><td align="center" style="padding:28px 14px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e6dfd2;">
<tr><td style="background:#0c2033;padding:22px 28px 20px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="54" valign="middle"><img src="{{SITE_URL}}/logo.jpg" width="46" height="46" alt="Taupo Athletics Club" style="display:block;border-radius:50%;background:#F6F3EC;"></td>
<td valign="middle" style="padding-left:12px;">
<div style="font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif;font-size:25px;line-height:1;font-weight:900;letter-spacing:0.04em;text-transform:uppercase;color:#F6F3EC;">Taupō <span style="color:#d87e78;">Athletics</span></div>
<div style="font-family:Inter,Arial,Helvetica,sans-serif;font-size:11px;line-height:1.4;color:#a9c6de;letter-spacing:0.12em;text-transform:uppercase;margin-top:5px;">Club nights · Owen Delany Park</div>
</td></tr></table></td></tr>
<tr><td style="height:5px;background:#b04f49;font-size:0;line-height:0;">&nbsp;</td></tr>
<tr><td style="padding:32px 28px 10px;">
<div style="font-family:Inter,Arial,Helvetica,sans-serif;font-size:11px;line-height:1.4;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#b04f49;">Athletes &amp; families</div>
<h1 style="margin:8px 0 0;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif;font-size:42px;line-height:0.95;font-weight:900;letter-spacing:0.01em;text-transform:uppercase;color:#0c2033;">Your access code</h1>
<p style="margin:18px 0 0;font-family:Inter,Arial,Helvetica,sans-serif;font-size:16px;line-height:1.65;color:#1d1b17;">Kia ora,</p>
<p style="margin:10px 0 0;font-family:Inter,Arial,Helvetica,sans-serif;font-size:16px;line-height:1.65;color:#1d1b17;">You can now view your child's results after a measure night.</p>
<p style="margin:10px 0 0;font-family:Inter,Arial,Helvetica,sans-serif;font-size:16px;line-height:1.65;color:#1d1b17;">To see your child&rsquo;s results, open the link below and enter your family access code.</p>
<p style="margin:10px 0 0;font-family:Inter,Arial,Helvetica,sans-serif;font-size:16px;line-height:1.65;color:#1d1b17;"><a href="{{RESULTS_URL}}" style="color:#4a6f8f;font-weight:700;text-decoration:underline;">www.taupoathletics.org.nz/my-results</a></p>
</td></tr>
<tr><td style="padding:22px 28px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f2f6f9;border:1px solid #d3dde6;border-radius:14px;"><tr><td align="center" style="padding:20px 18px;">
<div style="font-family:Inter,Arial,Helvetica,sans-serif;font-size:11px;line-height:1.4;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#44525e;">Family access code</div>
<div style="margin-top:8px;font-family:'Courier New',Courier,monospace;font-size:32px;line-height:1.2;font-weight:700;letter-spacing:0.16em;color:#0c2033;white-space:nowrap;">{{CODE}}</div>
</td></tr></table></td></tr>
<tr><td align="center" style="padding:22px 28px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="background:#b04f49;border-radius:999px;"><a href="{{RESULTS_URL}}" style="display:inline-block;padding:14px 28px;font-family:'Barlow Condensed','Arial Narrow',Arial,sans-serif;font-size:18px;line-height:1;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;text-decoration:none;color:#ffffff;">View results</a></td></tr></table></td></tr>
<tr><td style="padding:24px 28px 0;">
<p style="margin:0 0 12px;font-family:Inter,Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:#44525e;">The code is the same for every child in your family and will not change throughout the season, so use it at any time.</p>
<p style="margin:0 0 12px;font-family:Inter,Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:#44525e;">If anything looks wrong or doesn&rsquo;t work, reply to this email or contact <a href="mailto:{{REPLY_EMAIL}}" style="color:#4a6f8f;font-weight:700;text-decoration:underline;">{{REPLY_EMAIL}}</a>.</p>
<p style="margin:0;font-family:Inter,Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:#44525e;">Ngā mihi,<br><strong style="color:#0c2033;">Taupō Athletics</strong></p>
</td></tr>
<tr><td style="padding:28px 28px 26px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #e6dfd2;"><tr><td style="padding-top:16px;font-family:Inter,Arial,Helvetica,sans-serif;font-size:11px;line-height:1.6;color:#7c8b99;text-align:center;"><span style="color:#b04f49;">&copy; {{YEAR}} Taupo Athletics Club</span></td></tr></table></td></tr>
</table></td></tr></table>
</body></html>`,
  }
}

/** Fill the placeholders with one family's real Notion values. */
export function renderTemplate(template, family, siteUrl, replyTo) {
  const site = siteUrl.replace(/\/+$/, '')
  const code = family.code || ''
  const link = `${site}/my-results#code=${encodeURIComponent(code)}`
  const raw = {
    CHILD_NAMES: namesList(family.children || []),
    CODE: `${code.slice(0, 4)} ${code.slice(4)}`,
    RESULTS_URL: link,
    REPLY_EMAIL: replyTo,
    SITE_URL: site,
    YEAR: String(new Date().getFullYear()),
  }
  const htmlValues = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, esc(v)]))
  const fill = (value, values) => String(value || '').replace(/\{\{\s*([A-Z_]+)\s*\}\}/g, (_, key) => values[key] ?? '')
  const chosen = template || defaultTemplate()
  return {
    subject: fill(chosen.subject, raw),
    text: fill(chosen.text, raw),
    html: fill(chosen.html, htmlValues),
  }
}

/** Backwards-compatible default email. */
export function compose(family, siteUrl, replyTo) {
  return renderTemplate(defaultTemplate(), family, siteUrl, replyTo)
}

const logDbId = () => ensureDb(LOG_TITLE, {
  Family: { title: {} },
  Children: { rich_text: {} },
  Sent: { date: {} },
  'Resend id': { rich_text: {} },
}, process.env.FAMILY_EMAIL_LOG_DB_ID);

async function sentKeys(dbId) {
  return new Set((await queryAll(dbId)).map((p) => plain(p.properties?.Family?.title)).filter(Boolean));
}

/* ---------- editable email template (Notion "Email templates") ---------- */
const TEMPLATE_TITLE = 'Email templates';
const TEMPLATE_ROW = 'Access codes';

const templateDbId = () => ensureDb(TEMPLATE_TITLE, {
  Name: { title: {} },
  Subject: { rich_text: {} },
  Text: { rich_text: {} },
  Html: { rich_text: {} },
  Updated: { date: {} },
}, process.env.EMAIL_TEMPLATE_DB_ID);

const richChunks = (value) => {
  const text = String(value || '');
  if (!text) return [];
  const chunks = text.match(/[\s\S]{1,1900}/g) || []
  return chunks.map((chunk) => ({ type: 'text', text: { content: chunk } }))
}

function templateFromPage(page) {
  const p = page?.properties || {}
  const fallback = defaultTemplate()
  return {
    subject: plain(p.Subject?.rich_text) || fallback.subject,
    text: plain(p.Text?.rich_text) || fallback.text,
    html: plain(p.Html?.rich_text) || fallback.html,
  }
}

export function templateFromInput(input) {
  const fallback = defaultTemplate()
  return {
    subject: String(input?.subject || '').trim().slice(0, 300) || fallback.subject,
    text: String(input?.text || '').trim().slice(0, 50_000) || fallback.text,
    html: String(input?.html || '').trim().slice(0, 120_000) || fallback.html,
  }
}

export async function loadTemplate() {
  const db = await templateDbId()
  const r = await notion('POST', `/databases/${db}/query`, {
    filter: { property: 'Name', title: { equals: TEMPLATE_ROW } },
    page_size: 1,
  })
  return r.results?.[0] ? templateFromPage(r.results[0]) : defaultTemplate()
}

async function saveTemplate(template) {
  const db = await templateDbId()
  const found = await notion('POST', `/databases/${db}/query`, {
    filter: { property: 'Name', title: { equals: TEMPLATE_ROW } },
    page_size: 1,
  })
  const properties = {
    Subject: { rich_text: richChunks(template.subject) },
    Text: { rich_text: richChunks(template.text) },
    Html: { rich_text: richChunks(template.html) },
    Updated: { date: { start: new Date().toISOString() } },
  }
  const existing = found.results?.[0]
  if (existing) {
    await notion('PATCH', `/pages/${existing.id}`, { properties })
  } else {
    await notion('POST', '/pages', {
      parent: { database_id: db },
      properties: { Name: { title: [{ type: 'text', text: { content: TEMPLATE_ROW } }] }, ...properties },
    })
  }
  return template
}

export default async function handler(req, res) {
  if (!process.env.NOTION_TOKEN) return send(res, 500, { error: 'NOTION_TOKEN is not configured on the server.' });
  if (req.method !== 'GET' && req.method !== 'POST') return send(res, 405, { error: 'method not allowed' });
  if (!requireAdmin(req, res)) return;
  const cfg = mailSettings(req);

  try {
    if (req.method === 'GET') {
      const { list, skipped } = families(await queryAll(MEMBERS_DB));
      let done = new Set();
      let logReady = true;
      try { done = await sentKeys(await logDbId()); } catch { logReady = false; }
      let template = defaultTemplate();
      let templateReady = true;
      let templateError = '';
      try { template = await loadTemplate(); } catch (e) { templateReady = false; templateError = e.message; }

      const waiting = list.filter((f) => !done.has(f.key));
      const sample = list[0] ? { to: mask(list[0].email), children: list[0].children.length, ...renderTemplate(template, list[0], cfg.siteUrl, cfg.replyTo) } : null;
      return send(res, 200, {
        ready: cfg.ready,
        from: cfg.from,
        replyTo: cfg.replyTo,
        logReady,
        templateReady,
        templateError,
        template,
        defaultTemplate: defaultTemplate(),
        families: list.length,
        children: list.reduce((n, f) => n + f.children.length, 0),
        sent: list.length - waiting.length,
        waiting: waiting.length,
        skipped,
        sample: sample && { to: sample.to, subject: sample.subject, text: sample.text.replace(/[A-Z0-9]{4} [A-Z0-9]{4}/, '•••• ••••').replace(/#code=[A-Z0-9]+/, '#code=••••••••') },
      });
    }

    const body = await readBody(req);

    if (body.action === 'preview') {
      const name = String(body.name || '').trim();
      if (!name) return send(res, 400, { error: 'Type a member name to preview.' });
      const key = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
      const { list } = families(await queryAll(MEMBERS_DB));
      const matches = list.filter((f) => f.members.some((m) => String(m.name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim() === key));
      if (!matches.length) return send(res, 404, { error: `No active athlete named "${name}" was found.` });
      if (matches.length > 1) return send(res, 409, { error: `More than one active athlete is named "${name}". Use the full name.` });
      const family = matches[0];
      const template = body.template ? templateFromInput(body.template) : await loadTemplate();
      const mail = renderTemplate(template, family, cfg.siteUrl, cfg.replyTo);
      return send(res, 200, { to: family.email, children: family.children, ...mail });
    }

    if (body.action === 'save-template') {
      const template = templateFromInput(body.template);
      await saveTemplate(template);
      return send(res, 200, { ok: true, template });
    }

    if (!cfg.ready) return send(res, 400, { error: notReady });

    if (body.action === 'test') {
      const to = String(body.to || '').trim();
      if (!EMAIL_RE.test(to)) return send(res, 400, { error: 'Enter one email address for the test.' });
      const mail = renderTemplate(await loadTemplate(), { children: ['Test Child', 'Sample Sibling'], code: 'ABCD2345' }, cfg.siteUrl, cfg.replyTo);
      const r = await resend('/emails', { from: cfg.from, to: [to], reply_to: cfg.replyTo, ...mail, subject: `[TEST] ${mail.subject}` });
      return send(res, 200, { ok: true, id: r.id || '' });
    }

    if (body.action === 'send') {
      const max = Math.max(1, Math.min(PER_REQUEST, Number(body.max) || PER_REQUEST));
      const dbId = await logDbId();
      const done = await sentKeys(dbId);
      const { list } = families(await queryAll(MEMBERS_DB));
      const template = await loadTemplate();
      const todo = list.filter((f) => !done.has(f.key)).slice(0, max);
      let sent = 0;
      if (todo.length) {
        const chunk = todo;
        const payload = chunk.map((f) => ({ from: cfg.from, to: [f.email], reply_to: cfg.replyTo, ...renderTemplate(template, f, cfg.siteUrl, cfg.replyTo) }));
        // Same families → same key, so a retried request can't send twice.
        const key = createHash('sha256').update(chunk.map((f) => f.key).join(',')).digest('hex').slice(0, 64);
        const r = await resend('/emails/batch', payload, `family-codes-${key}`);
        const ids = (r.data || []).map((x) => x.id || '');
        const now = new Date().toISOString();
        for (let k = 0; k < chunk.length; k++) {
          await notion('POST', '/pages', {
            parent: { database_id: dbId },
            properties: {
              Family: { title: [{ type: 'text', text: { content: chunk[k].key } }] },
              Children: { rich_text: [{ type: 'text', text: { content: chunk[k].children.join(', ') } }] },
              Sent: { date: { start: now } },
              'Resend id': { rich_text: [{ type: 'text', text: { content: ids[k] || '' } }] },
            },
          });
          sent++;
        }
      }
      const waiting = list.filter((f) => !done.has(f.key)).length - sent;
      return send(res, 200, { ok: true, sent, waiting });
    }

    return send(res, 400, { error: 'Unknown action.' });
  } catch (e) {
    return send(res, 500, { error: e.message });
  }
}
