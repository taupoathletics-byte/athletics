#!/usr/bin/env node
// Normalise existing measure-night result text in Notion:
//   "1:28:15" -> "1:28.15"   (colon before hundredths)
//   "2,45"    -> "2.45"      (comma decimal)
//   "15,1"    -> "15.1"
//
// Dry run by default. Add --apply to write. Status text (NT/NJ) is preserved.
import { normalizeResult } from '../shared/results.mjs'

const TOKEN = process.env.NOTION_TOKEN
const RECORDS_DB = process.env.CLUB_RECORDS_DB_ID || '3e30d85f-784c-81e4-a908-f87400031506'
const APPLY = process.argv.includes('--apply')
if (!TOKEN) {
  console.error('NOTION_TOKEN is not set. Run with: node --env-file=.env scripts/normalize_measure_results.mjs')
  process.exit(1)
}

const BASE = 'https://api.notion.com/v1'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function api(method, path, body) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers: { Authorization: `Bearer ${TOKEN}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    })
    if (res.status === 429) { await sleep(800 * (attempt + 1)); continue }
    const text = await res.text()
    let json; try { json = text ? JSON.parse(text) : {} } catch { json = { raw: text } }
    if (!res.ok) throw new Error(`${method} ${path} -> ${res.status}: ${String(json.message || text).slice(0, 300)}`)
    return json
  }
  throw new Error('429 retries exhausted')
}
async function queryAll() {
  const out = []
  let cursor
  do {
    const body = { page_size: 100 }
    if (cursor) body.start_cursor = cursor
    const r = await api('POST', `/databases/${RECORDS_DB}/query`, body)
    out.push(...r.results)
    cursor = r.has_more ? r.next_cursor : undefined
  } while (cursor)
  return out
}
const rich = (p) => (p?.rich_text || []).map((t) => t.plain_text).join('')

const rows = await queryAll()
const changes = []
for (const row of rows) {
  const event = row.properties.Event?.select?.name || ''
  const raw = rich(row.properties.Result).trim()
  if (!event || !raw) continue
  const canonical = normalizeResult(event, raw)
  if (canonical && canonical !== raw) changes.push({ id: row.id, event, raw, canonical })
}

console.log(`${changes.length} result${changes.length === 1 ? '' : 's'} need normalising.`)
for (const c of changes.slice(0, 20)) console.log(`  ${c.event}: ${c.raw} -> ${c.canonical}`)
if (changes.length > 20) console.log(`  … and ${changes.length - 20} more`)

if (!APPLY) {
  console.log('\nDry run only. Re-run with --apply to write these changes.')
  process.exit(0)
}

let done = 0
for (const c of changes) {
  await api('PATCH', `/pages/${c.id}`, {
    properties: { Result: { rich_text: [{ type: 'text', text: { content: c.canonical } }] } },
  })
  done += 1
  if (done % 20 === 0) console.log(`  written ${done}/${changes.length}`)
  await sleep(230)
}
console.log(`\nUpdated ${done} result${done === 1 ? '' : 's'} in Notion.`)
