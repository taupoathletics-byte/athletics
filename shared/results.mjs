/**
 * Shared result metadata, parsing and formatting for club-night measurements.
 *
 * Used by the browser (My Results) and the serverless functions, so the same
 * mark is read and written the same way everywhere. Keep this dependency-free:
 * Vercel bundles it into the API functions, and Vite bundles it for the site.
 *
 * The club records numbers written as "1:28:15" mean 1:28.15 (a colon before
 * the hundredths), and a comma is sometimes typed as the decimal point.
 */

const EVENT_DEFS = [
  { event: '60m', family: 'Track', unit: 'time_s', lowerIsBetter: true, precision: 1, order: 1, betterWord: 'faster', worseWord: 'slower' },
  { event: '100m', family: 'Track', unit: 'time_s', lowerIsBetter: true, precision: 1, order: 2, betterWord: 'faster', worseWord: 'slower' },
  { event: '200m', family: 'Track', unit: 'time_s', lowerIsBetter: true, precision: 1, order: 3, betterWord: 'faster', worseWord: 'slower' },
  { event: '400m', family: 'Track', unit: 'time_s', lowerIsBetter: true, precision: 2, order: 4, betterWord: 'faster', worseWord: 'slower' },
  { event: '800m', family: 'Track', unit: 'time_s', lowerIsBetter: true, precision: 2, order: 5, betterWord: 'faster', worseWord: 'slower' },
  { event: '1500m', family: 'Track', unit: 'time_s', lowerIsBetter: true, precision: 2, order: 6, betterWord: 'faster', worseWord: 'slower' },
  { event: 'Long Jump', family: 'Jumps', unit: 'distance_m', lowerIsBetter: false, precision: 2, order: 7, betterWord: 'further', worseWord: 'shorter' },
  { event: 'High Jump', family: 'Jumps', unit: 'distance_m', lowerIsBetter: false, precision: 2, order: 8, betterWord: 'higher', worseWord: 'lower' },
  { event: 'Triple Jump', family: 'Jumps', unit: 'distance_m', lowerIsBetter: false, precision: 2, order: 9, betterWord: 'further', worseWord: 'shorter' },
  { event: 'Shot Put', family: 'Throws', unit: 'distance_m', lowerIsBetter: false, precision: 2, order: 10, betterWord: 'further', worseWord: 'shorter' },
  { event: 'Discus', family: 'Throws', unit: 'distance_m', lowerIsBetter: false, precision: 2, order: 11, betterWord: 'further', worseWord: 'shorter' },
]

export const EVENTS = EVENT_DEFS.map((e) => ({ ...e }))
export const EVENT_FAMILIES = ['Track', 'Jumps', 'Throws']
const EVENT_BY_NAME = new Map(EVENTS.map((e) => [e.event, e]))

const DEFAULT_EVENT = {
  family: 'Other',
  unit: 'distance_m',
  lowerIsBetter: false,
  precision: 2,
  order: 99,
  betterWord: 'better',
  worseWord: 'worse',
}

export function eventInfo(event) {
  const found = EVENT_BY_NAME.get(String(event || '').trim())
  return found || { ...DEFAULT_EVENT, event: String(event || '').trim() || 'Result' }
}

const MIN_SECONDS = { '60m': 6, '100m': 9, '200m': 20, '400m': 45, '800m': 90, '1500m': 180 }

/** The five requested states, plus an honest state for values we cannot read. */
export const RESULT_STATUSES = ['measured', 'no_valid_attempt', 'dnf', 'absent', 'not_held', 'unreadable']

const STATUS_ALIASES = new Map([
  ['NJ', 'no_valid_attempt'],
  ['NT', 'no_valid_attempt'],
  ['NH', 'no_valid_attempt'],
  ['FOUL', 'no_valid_attempt'],
  ['X', 'no_valid_attempt'],
  ['XX', 'no_valid_attempt'],
  ['XXX', 'no_valid_attempt'],
  ['DNF', 'dnf'],
  ['DNS', 'dnf'],
  ['DQ', 'dnf'],
  ['ABS', 'absent'],
  ['ABSENT', 'absent'],
  ['WITHDRAWN', 'absent'],
  ['WD', 'absent'],
  ['SCRATCHED', 'absent'],
  ['NOT HELD', 'not_held'],
  ['NOT CONTESTED', 'not_held'],
  ['N/C', 'not_held'],
  ['NC', 'not_held'],
])

const EPS = 1e-9

function fracValue(frac) {
  if (!frac) return 0
  const s = String(frac)
  if (s.includes('.')) return Number(s)
  return Number(s) / 10 ** s.length
}

function parseTime(text, event) {
  const cleaned = String(text || '').replace(/[a-z\s]/gi, '').replace(/,/g, '.')
  if (!cleaned) return null
  const minSeconds = MIN_SECONDS[event] || 0

  if (cleaned.includes(':')) {
    const parts = cleaned.split(':').filter((p) => p !== '')
    if (!parts.length || parts.some((p) => !/^\d+(\.\d+)?$/.test(p))) return null

    if (parts.length >= 3) {
      const [minutes, seconds, ...rest] = parts
      const value = Number(minutes) * 60 + Number(seconds) + fracValue(rest.join(''))
      return Number.isFinite(value) ? value : null
    }

    if (parts.length === 2) {
      const first = Number(parts[0])
      const second = parts[1]
      if (second.includes('.')) {
        const value = first * 60 + Number(second)
        return Number.isFinite(value) ? value : null
      }
      const asSeconds = first + fracValue(second)
      const asMinutes = first * 60 + Number(second)
      // "16:64" is 16.64 seconds; "1:28" is 1:28 in a 400m.
      const secondsLooksRight = asSeconds >= minSeconds && asSeconds <= 900
      const minutesLooksRight = asMinutes >= minSeconds && asMinutes <= 900
      if (secondsLooksRight && !minutesLooksRight) return asSeconds
      if (minutesLooksRight && !secondsLooksRight) return asMinutes
      return secondsLooksRight ? asSeconds : asMinutes
    }
    return null
  }

  const value = parseFloat(cleaned)
  return Number.isFinite(value) ? value : null
}

function parseField(text) {
  const noteMatch = String(text || '').match(/\(([^)]*)\)/)
  const note = noteMatch ? noteMatch[1].trim() : ''
  const cleaned = String(text || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[a-z\s]/gi, '')
    .replace(/,/g, '.')
  if (!cleaned) return { value: null, note }
  const value = parseFloat(cleaned)
  return { value: Number.isFinite(value) ? value : null, note }
}

export function parseResult(event, raw) {
  const text = String(raw ?? '').trim()
  const status = STATUS_ALIASES.get(text.toUpperCase().replace(/\s+/g, ' '))
  if (status) return { value: null, status, note: '' }
  if (!text || /^[-—–]+$/.test(text)) return { value: null, status: 'absent', note: '' }

  const info = eventInfo(event)
  if (info.unit === 'time_s') {
    const value = parseTime(text, event)
    if (value != null && value >= (MIN_SECONDS[event] || 0) && value <= 900) {
      return { value, status: 'measured', note: '' }
    }
    return { value: null, status: 'unreadable', note: text }
  }

  const { value, note } = parseField(text)
  if (value != null && value > 0 && value <= 30) return { value, status: 'measured', note }
  return { value: null, status: 'unreadable', note: text }
}

/** The canonical text to store in Notion / history. */
export function normalizeResult(event, raw) {
  const text = String(raw ?? '').trim()
  if (!text) return ''
  const status = STATUS_ALIASES.get(text.toUpperCase().replace(/\s+/g, ' '))
  if (status) {
    if (status === 'no_valid_attempt') {
      const upper = text.toUpperCase()
      if (upper === 'NT' || upper === 'NJ') return upper
      return eventInfo(event).family === 'Jumps' ? 'NJ' : 'NT'
    }
    return text.toUpperCase()
  }
  const parsed = parseResult(event, text)
  if (parsed.value == null) return text
  return eventInfo(event).unit === 'time_s'
    ? formatResult(event, parsed.value)
    : parsed.value.toFixed(2)
}

export function formatResult(event, value, opts = {}) {
  const info = eventInfo(event)
  const precision = opts.precision ?? info.precision
  if (info.unit === 'time_s') {
    if (value >= 60) {
      const minutes = Math.floor(value / 60)
      const seconds = value - minutes * 60
      const secondsText = seconds.toFixed(precision).padStart(precision === 1 ? 4 : 5, '0')
      return `${minutes}:${secondsText}`
    }
    return value.toFixed(precision)
  }
  return `${value.toFixed(2)}m`
}

export function formatSeason(season) {
  const m = String(season || '').match(/^(\d{4})[-/](\d{2,4})$/)
  return m ? `${m[1]}/${m[2].slice(-2)}` : String(season || '')
}

export function seasonStartYear(season) {
  const m = String(season || '').match(/^(\d{4})/)
  return m ? Number(m[1]) : 0
}

/** The club rule: grade is age at 31 December of the season's starting year. */
export function gradeForSeason(birthDate, season) {
  const year = seasonStartYear(season)
  const birth = String(birthDate || '').match(/^(\d{4})/)
  if (!year || !birth) return ''
  const grade = year - Number(birth[1])
  return grade >= 7 && grade <= 14 ? String(grade) : ''
}

export function formatDate(iso) {
  const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return String(iso || '')
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])))
  return d.toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

export function statusLabel(status) {
  switch (status) {
    case 'measured': return 'Measured'
    case 'no_valid_attempt': return 'No valid attempt'
    case 'dnf': return 'Did not finish'
    case 'absent': return 'Absent'
    case 'not_held': return 'Not contested'
    default: return 'Not recorded'
  }
}

/** The missing-cell copy used by the comparison table. */
export function missingLabel(status) {
  if (status === 'no_valid_attempt') return 'No valid attempt'
  if (status === 'dnf') return 'Did not finish'
  if (status === 'absent') return 'Absent'
  if (status === 'not_held') return 'Not contested'
  if (status === 'unreadable') return 'Not recorded'
  return 'Not measured yet'
}

export function betterValue(event, a, b) {
  if (a == null) return false
  if (b == null) return true
  return eventInfo(event).lowerIsBetter ? a < b - EPS : a > b + EPS
}

export function formatDelta(event, previous, current) {
  const info = eventInfo(event)
  const delta = current - previous
  const improvement = info.lowerIsBetter ? previous - current : current - previous
  const direction = improvement > EPS ? 'better' : improvement < -EPS ? 'worse' : 'same'
  const abs = Math.abs(delta)
  const unit = info.unit === 'time_s' ? 's' : 'm'
  const sign = delta < -EPS ? '−' : delta > EPS ? '+' : ''
  const pct = Math.abs(previous) > EPS ? (abs / Math.abs(previous)) * 100 : 0
  const text = `${sign}${abs.toFixed(2)}${unit} (${sign}${pct.toFixed(1)}%)`
  const word = direction === 'better' ? info.betterWord : direction === 'worse' ? info.worseWord : 'same'
  return { direction, text, word, pct: direction === 'worse' ? -pct : pct, improvement, rawDelta: delta }
}
