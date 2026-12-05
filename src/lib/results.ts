import { historyFor } from '@/data/history'
import { clubRecords } from '@/data/clubRecords'
import { eventInfo, formatDelta, formatResult, formatSeason, parseResult } from '../../shared/results.mjs'
import type { DeltaResult, EventInfo, ResultStatus } from '../../shared/results.mjs'
import { sameShotPutWeight, shotPutWeightLabel } from '@/data/shotPutWeights'

export {
  EVENT_FAMILIES,
  EVENTS,
  eventInfo,
  formatDate,
  formatDelta,
  formatResult,
  formatSeason,
  gradeForSeason,
  missingLabel,
  normalizeResult,
  parseResult,
  seasonStartYear,
  statusLabel,
} from '../../shared/results.mjs'
export type { DeltaResult, EventInfo, ResultStatus } from '../../shared/results.mjs'

export interface FamilyMember {
  name: string
  grade: string
  grades?: Record<string, string>
  gender: string
}

export interface ResultRow {
  id?: string
  memberName: string
  event: string
  grade: string
  gender: string
  date: string
  result: string
  season: string
  status: ResultStatus
  value: number | null
  isTime: boolean
  note?: string
  /** Finishing place at that measure night, when recorded (high-jump countback). */
  place?: number | null
  record?: boolean
}

export type CellStatus = ResultStatus | 'missing'

export interface PbEvent {
  event: string
  info: EventInfo
  best: ResultRow
  value: number
  fresh: boolean
  firstResult: boolean
  previousBest?: ResultRow
  improvement?: DeltaResult
}

export interface ProgressPoint {
  season: string
  row: ResultRow
  value: number
}

export interface ProgressEvent {
  event: string
  info: EventInfo
  points: ProgressPoint[]
  lastDelta?: DeltaResult
}

export interface ProgressFamily {
  family: string
  events: ProgressEvent[]
}

export interface ComparisonCell {
  season: string
  row?: ResultRow
  status: CellStatus
  value: number | null
}

export interface ComparisonRow {
  event: string
  info: EventInfo
  previous: ComparisonCell
  current: ComparisonCell
  delta?: DeltaResult
  comparable: boolean
  note?: string
}

export interface ComparisonSummary {
  previousSeason: string
  currentSeason: string
  rows: ComparisonRow[]
  measuredBoth: number
  improved: number
  biggest?: { event: string; improvement: DeltaResult }
  sentence: string
}

export interface AthleteModel {
  member: FamilyMember
  rows: ResultRow[]
  seasons: string[]
  latestDate: string
  pbs: PbEvent[]
  progress: ProgressFamily[]
  comparison: ComparisonSummary
}

const seasonRank = (season: string) => season
const byEventOrder = (a: { event: string }, b: { event: string }) => eventInfo(a.event).order - eventInfo(b.event).order

function historyRows(member: FamilyMember): ResultRow[] {
  return (historyFor(member.name)?.marks ?? []).map((m) => {
    const parsed = parseResult(m.event, m.result)
    const info = eventInfo(m.event)
    return {
      memberName: member.name,
      event: m.event,
      grade: member.grades?.[m.season] ?? '',
      gender: member.gender,
      date: m.date,
      result: m.result,
      season: m.season,
      status: parsed.status,
      value: parsed.value,
      isTime: info.unit === 'time_s',
      note: parsed.note,
    }
  })
}

/** Live rows plus the local history, with duplicate event/date/results removed. */
export function rowsForMember(member: FamilyMember, liveRows: ResultRow[]): ResultRow[] {
  const seen = new Set<string>()
  const out: ResultRow[] = []
  for (const row of [...liveRows, ...historyRows(member)]) {
    const key = `${row.event}|${row.date}|${row.result}`
    if (seen.has(key)) continue
    seen.add(key)
    out.push(row)
  }
  return out.sort((a, b) => a.date.localeCompare(b.date) || byEventOrder(a, b))
}

export function seasonsFor(rows: ResultRow[]): string[] {
  return [...new Set(rows.map((r) => r.season).filter(Boolean))].sort()
}

function measuredRows(rows: ResultRow[], event: string): ResultRow[] {
  return rows
    .filter((r) => r.event === event && r.status === 'measured' && r.value != null)
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function bestRow(rows: ResultRow[]): ResultRow | undefined {
  if (!rows.length) return undefined
  const better = (a: ResultRow, b: ResultRow) => (eventInfo(a.event).lowerIsBetter ? (a.value as number) < (b.value as number) : (a.value as number) > (b.value as number))
  return rows.reduce((best, row) => (better(row, best) ? row : best))
}

export function bestByEvent(rows: ResultRow[]): Map<string, ResultRow> {
  const out = new Map<string, ResultRow>()
  for (const event of new Set(rows.map((r) => r.event))) {
    const best = bestRow(measuredRows(rows, event))
    if (best) out.set(event, best)
  }
  return out
}

export function personalBests(rows: ResultRow[], latestDate: string): PbEvent[] {
  const result: PbEvent[] = []
  const events = [...new Set(rows.map((r) => r.event))].sort((a, b) => eventInfo(a).order - eventInfo(b).order)
  for (const event of events) {
    const measured = measuredRows(rows, event)
    if (!measured.length) continue
    const best = bestRow(measured)
    if (!best || best.value == null) continue
    const info = eventInfo(event)
    const seasons = [...new Set(measured.map((r) => r.season))].sort()
    const bestSeasonIndex = seasons.indexOf(best.season)
    const previousSeason = bestSeasonIndex > 0 ? seasons[bestSeasonIndex - 1] : ''
    const previousBest = previousSeason ? bestRow(measured.filter((r) => r.season === previousSeason)) : undefined
    result.push({
      event,
      info,
      best,
      value: best.value,
      fresh: Boolean(latestDate && best.date === latestDate && measured.length > 1),
      firstResult: measured.length === 1,
      previousBest,
      improvement: previousBest?.value != null && best.value != null
        ? formatDelta(event, previousBest.value, best.value)
        : undefined,
    })
  }
  return result
}

function cellFor(rows: ResultRow[], event: string, season: string): ComparisonCell {
  const measured = measuredRows(rows, event).filter((r) => r.season === season)
  const best = bestRow(measured)
  if (best) return { season, row: best, status: 'measured', value: best.value }
  const any = rows.find((r) => r.event === event && r.season === season)
  if (any) return { season, row: any, status: any.status, value: any.value }
  return { season, status: 'missing', value: null }
}

function comparisonSummary(rows: ComparisonRow[], previousSeason: string, currentSeason: string): ComparisonSummary {
  const measuredBoth = rows.filter((r) => r.previous.status === 'measured' && r.current.status === 'measured' && r.comparable && r.delta)
  const improved = measuredBoth.filter((r) => r.delta?.direction === 'better')
  let biggest: ComparisonSummary['biggest']
  for (const row of improved) {
    if (!row.delta) continue
    if (!biggest || row.delta.improvement > biggest.improvement.improvement) {
      biggest = { event: row.event, improvement: row.delta }
    }
  }
  let sentence: string
  if (!measuredBoth.length) {
    sentence = `No comparable events measured in both ${previousSeason ? `${formatSeason(previousSeason)} and ${formatSeason(currentSeason)}` : 'seasons'} yet.`
  } else if (!improved.length) {
    sentence = `No improvements in the ${measuredBoth.length} comparable event${measuredBoth.length === 1 ? '' : 's'} measured in both seasons yet.`
  } else {
    const event = biggest?.event ?? improved[0].event
    const delta = biggest?.improvement ?? improved[0].delta
    const unit = delta && eventInfo(event).unit === 'time_s' ? 'seconds' : 'metres'
    sentence = `Improved in ${improved.length} of ${measuredBoth.length} comparable events measured in both seasons. Biggest gain: ${event}, ${Math.abs(delta?.rawDelta ?? 0).toFixed(2)} ${unit} ${delta?.word ?? 'better'}.`
  }
  return { previousSeason, currentSeason, rows, measuredBoth: measuredBoth.length, improved: improved.length, biggest, sentence }
}

export function comparisonFor(rows: ResultRow[], member: FamilyMember): ComparisonSummary {
  const seasons = seasonsFor(rows)
  const currentSeason = seasons[seasons.length - 1] || ''
  const previousSeason = seasons[seasons.length - 2] || ''
  const events = [...new Set(
    rows
      .filter((r) => r.season === previousSeason || r.season === currentSeason)
      .map((r) => r.event),
  )].sort((a, b) => eventInfo(a).order - eventInfo(b).order)

  const out: ComparisonRow[] = []
  for (const event of events) {
    const previous = cellFor(rows, event, previousSeason)
    const current = cellFor(rows, event, currentSeason)
    let comparable = true
    let note = ''
    if (previous.status === 'measured' && current.status === 'measured') {
      if (event === 'Shot Put') {
        const prevGrade = previous.row?.grade || member.grades?.[previousSeason] || ''
        const currGrade = current.row?.grade || member.grades?.[currentSeason] || ''
        comparable = sameShotPutWeight(member.gender, prevGrade, currGrade)
        if (!comparable) {
          const a = shotPutWeightLabel(member.gender, prevGrade)
          const b = shotPutWeightLabel(member.gender, currGrade)
          note = `Different weight this grade — not directly comparable${a && b ? ` (${a} vs ${b})` : ''}.`
        }
      }
    }
    const delta = comparable && previous.value != null && current.value != null
      ? formatDelta(event, previous.value, current.value)
      : undefined
    out.push({ event, info: eventInfo(event), previous, current, delta, comparable, note })
  }

  out.sort((a, b) => {
    const rank = (r: ComparisonRow) => {
      if (r.current.status === 'missing') return 3
      if (r.previous.status === 'missing') return 4
      if (r.delta?.direction === 'better') return 0
      if (r.delta?.direction === 'same') return 1
      return 2
    }
    const diff = rank(a) - rank(b)
    if (diff) return diff
    if (a.delta && b.delta) return b.delta.improvement - a.delta.improvement
    return a.info.order - b.info.order
  })

  return comparisonSummary(out, previousSeason, currentSeason)
}

export function progressFor(rows: ResultRow[]): ProgressFamily[] {
  const families = new Map<string, ProgressEvent[]>()
  const events = [...new Set(rows.map((r) => r.event))].sort((a, b) => eventInfo(a).order - eventInfo(b).order)
  for (const event of events) {
    const measured = measuredRows(rows, event)
    if (!measured.length) continue
    const points: ProgressPoint[] = []
    for (const season of seasonsFor(measured)) {
      const best = bestRow(measured.filter((r) => r.season === season))
      if (best && best.value != null) points.push({ season, row: best, value: best.value })
    }
    if (!points.length) continue
    const last = points[points.length - 1]
    const prev = points[points.length - 2]
    const info = eventInfo(event)
    const list = families.get(info.family) ?? []
    list.push({
      event,
      info,
      points,
      lastDelta: prev && last ? formatDelta(event, prev.value, last.value) : undefined,
    })
    families.set(info.family, list)
  }
  return [...families.entries()].map(([family, list]) => ({ family, events: list }))
}

export function athleteModel(member: FamilyMember, liveRows: ResultRow[], latestDate: string): AthleteModel {
  const rows = rowsForMember(member, liveRows.filter((r) => r.memberName === member.name))
  const seasons = seasonsFor(rows)
  return {
    member,
    rows,
    seasons,
    latestDate,
    pbs: personalBests(rows, latestDate),
    progress: progressFor(rows),
    comparison: comparisonFor(rows, member),
  }
}

export function sortRowsForList(rows: ResultRow[]): ResultRow[] {
  return [...rows].sort((a, b) => b.date.localeCompare(a.date) || byEventOrder(a, b) || seasonRank(b.season).localeCompare(seasonRank(a.season)))
}

/** The published club record for an event/grade/gender, formatted for display. */
export function clubRecordFor(event: string, grade: string, gender: string): string {
  const g = String(gender || '').trim().toUpperCase().charAt(0)
  const record = clubRecords
    .find((e) => e.event === event)
    ?.rows.find((r) => String(r.grade) === String(grade).trim() && r.gender === (g === 'F' || g === 'G' ? 'F' : g === 'M' || g === 'B' ? 'M' : g))
  if (!record) return ''
  const parsed = parseResult(event, record.mark)
  return parsed.value != null ? formatResult(event, parsed.value) : record.mark
}
