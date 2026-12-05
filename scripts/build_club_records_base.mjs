#!/usr/bin/env node
// Build api/_data/clubRecordsBase.mjs from data/club-records-2026.csv.
//
// The CSV is the club's "Club Night Records as at end of 2025/26 season"
// table (from "Club Records as at 12 Feb 2026.docx"). Keep that sheet as the
// source of truth: do not re-derive records from the measurement exports.
//
//   node scripts/build_club_records_base.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CSV = resolve(root, 'data/club-records-2026.csv')
const OUT = resolve(root, 'api/_data/clubRecordsBase.mjs')
const ORDER = ['60m', '100m', '200m', '400m', '800m', '1500m', 'Long Jump', 'High Jump', 'Shot Put', 'Discus']
const UNIT = {
  '60m': 'time', '100m': 'time', '200m': 'time', '400m': 'time', '800m': 'time', '1500m': 'time',
  'Long Jump': 'distance', 'High Jump': 'height', 'Shot Put': 'distance', Discus: 'distance',
}

function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let quoted = false
  const src = text.replace(/^\uFEFF/, '')
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i]
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') { cell += '"'; i += 1 } else quoted = false
      } else cell += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') { row.push(cell); cell = '' }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = '' }
    else if (ch !== '\r') cell += ch
  }
  if (cell || row.length) { row.push(cell); rows.push(row) }
  return rows
}

const rows = parseCsv(readFileSync(CSV, 'utf8'))
const header = rows[0]
const idx = Object.fromEntries(header.map((h, i) => [h, i]))
const events = new Map()
for (const row of rows.slice(1)) {
  const event = String(row[idx.event] || '').trim()
  if (!ORDER.includes(event)) continue
  const grade = Number(row[idx.grade])
  const gender = String(row[idx.gender] || '').trim().toUpperCase()
  const names = String(row[idx.names] || '').split('|').map((s) => s.trim()).filter(Boolean)
  const dates = String(row[idx.dates] || '').split('|').map((s) => s.trim()).filter(Boolean)
  const marks = String(row[idx.marks] || '').split('|').map((s) => s.trim()).filter(Boolean)
  if (!names.length || !dates.length || !marks.length) continue
  if (!events.has(event)) events.set(event, [])
  events.get(event).push({ grade, gender, names, dates, mark: marks[0] })
}

const out = {
  asAt: 'end of the 2025/26 season',
  events: ORDER.filter((event) => events.has(event)).map((event) => ({
    event,
    unit: UNIT[event],
    rows: events.get(event).sort((a, b) => a.grade - b.grade || a.gender.localeCompare(b.gender)),
  })),
}

writeFileSync(OUT, `// Club Night Records as at the end of the 2025/26 season.\n// GENERATED FILE - edit data/club-records-2026.csv and re-run\n// scripts/build_club_records_base.mjs.\nexport default ${JSON.stringify(out, null, 2)}\n`)
console.log(`Wrote ${OUT}`)
console.log(`${out.events.reduce((n, e) => n + e.rows.length, 0)} record slots across ${out.events.length} events.`)
