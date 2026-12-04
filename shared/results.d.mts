export type EventFamily = 'Track' | 'Jumps' | 'Throws' | 'Other'
export type EventUnit = 'time_s' | 'distance_m'
export type ResultStatus = 'measured' | 'no_valid_attempt' | 'dnf' | 'absent' | 'not_held' | 'unreadable'

export interface EventInfo {
  event: string
  family: EventFamily
  unit: EventUnit
  lowerIsBetter: boolean
  precision: number
  order: number
  betterWord: string
  worseWord: string
}

export interface ParsedResult {
  value: number | null
  status: ResultStatus
  note: string
}

export interface DeltaResult {
  direction: 'better' | 'worse' | 'same'
  text: string
  word: string
  pct: number
  improvement: number
  rawDelta: number
}

export const EVENTS: EventInfo[]
export const EVENT_FAMILIES: EventFamily[]
export const RESULT_STATUSES: ResultStatus[]

export function eventInfo(event: string): EventInfo
export function parseResult(event: string, raw: string): ParsedResult
export function normalizeResult(event: string, raw: string): string
export function formatResult(event: string, value: number, opts?: { precision?: number }): string
export function formatSeason(season: string): string
export function seasonStartYear(season: string): number
export function gradeForSeason(birthDate: string, season: string): string
export function formatDate(iso: string): string
export function statusLabel(status: ResultStatus): string
export function missingLabel(status: ResultStatus | 'missing'): string
export function betterValue(event: string, a: number | null, b: number | null): boolean
export function formatDelta(event: string, previous: number, current: number): DeltaResult
