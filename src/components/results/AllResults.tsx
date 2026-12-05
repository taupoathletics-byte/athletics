import { useMemo, useState } from 'react'
import { formatDate, formatResult, formatSeason, sortRowsForList, statusLabel } from '@/lib/results'
import type { ResultRow } from '@/lib/results'

interface AllResultsProps {
  rows: ResultRow[]
  showAthlete?: boolean
}

function ordinal(n: number): string {
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`
  return `${n}${n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th'}`
}

export function AllResults({ rows, showAthlete = false }: AllResultsProps) {
  const seasons = useMemo(() => [...new Set(rows.map((r) => r.season).filter(Boolean))].sort().reverse(), [rows])
  const events = useMemo(
    () => [...new Set(rows.map((r) => r.event))].sort((a, b) => a.localeCompare(b)),
    [rows],
  )
  const dates = useMemo(
    () => [...new Set(rows.map((r) => r.date).filter(Boolean))].sort().reverse(),
    [rows],
  )

  const [season, setSeason] = useState('all')
  const [event, setEvent] = useState('all')
  const [date, setDate] = useState('all')

  const filtered = useMemo(() => {
    const list = rows.filter((r) =>
      (season === 'all' || r.season === season) &&
      (event === 'all' || r.event === event) &&
      (date === 'all' || r.date === date),
    )
    return sortRowsForList(list)
  }, [rows, season, event, date])

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-3">
        <label className="text-xs font-semibold text-on-surface-variant">
          Season
          <select value={season} onChange={(e) => setSeason(e.target.value)} className="mt-1 w-full rounded-lg border border-outline-variant bg-white px-3 py-2 text-sm text-on-surface">
            <option value="all">All seasons</option>
            {seasons.map((s) => <option key={s} value={s}>{formatSeason(s)}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold text-on-surface-variant">
          Event
          <select value={event} onChange={(e) => setEvent(e.target.value)} className="mt-1 w-full rounded-lg border border-outline-variant bg-white px-3 py-2 text-sm text-on-surface">
            <option value="all">All events</option>
            {events.map((e) => <option key={e} value={e}>{e}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold text-on-surface-variant">
          Measure night
          <select value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full rounded-lg border border-outline-variant bg-white px-3 py-2 text-sm text-on-surface">
            <option value="all">All nights</option>
            {dates.map((d) => <option key={d} value={d}>{formatDate(d)}</option>)}
          </select>
        </label>
      </div>

      {!filtered.length ? (
        <p className="mt-4 rounded-xl bg-white p-gutter-sm text-sm text-on-surface-variant shadow-soft-sm">
          No results match those filters.
        </p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant">
                  {showAthlete && <th className="px-4 py-3 font-semibold">Athlete</th>}
                  <th className="px-4 py-3 font-semibold">Event</th>
                  <th className="px-4 py-3 font-semibold">Result</th>
                  <th className="px-4 py-3 font-semibold">Place</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Grade</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Season</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={r.id || `${r.event}-${r.date}-${i}`} className="border-t border-surface-container align-top">
                    {showAthlete && <td className="whitespace-nowrap px-4 py-3 font-semibold text-on-surface">{r.memberName}</td>}
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-on-surface">{r.event}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-on-surface">
                      <span className="tabular-nums">
                        {r.status === 'measured' && r.value != null ? formatResult(r.event, r.value) : statusLabel(r.status)}
                      </span>
                      {r.record && (
                        <span className="ml-2 rounded-full bg-signal px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-signal-ink">
                          Club record
                        </span>
                      )}
                      {r.note && <span className="mt-1 block text-xs text-on-surface-variant">{r.note}</span>}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums text-on-surface-variant">{r.place ? ordinal(r.place) : '—'}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-on-surface-variant">{statusLabel(r.status)}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-on-surface-variant">{r.grade || '—'}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-on-surface-variant">{formatDate(r.date)}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-on-surface-variant">{formatSeason(r.season)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
