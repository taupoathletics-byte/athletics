import { useMemo, useState } from 'react'
import { clubRecordFor, formatResult, formatSeason, missingLabel } from '@/lib/results'
import type { ComparisonCell, ComparisonRow, ComparisonSummary, FamilyMember } from '@/lib/results'

interface ComparisonViewProps {
  member: FamilyMember
  comparison: ComparisonSummary
  showRecords: boolean
}

function cellCopy(cell: ComparisonCell, previous: boolean): string {
  if (cell.status === 'measured' && cell.value != null && cell.row) {
    return formatResult(cell.row.event, cell.value)
  }
  if (cell.status === 'missing') return previous ? 'First season' : 'Not measured yet'
  return missingLabel(cell.status)
}

function cellIsMuted(cell: ComparisonCell): boolean {
  return cell.status !== 'measured'
}

function changeCopy(row: ComparisonRow): { symbol: string; text: string; tone: string } {
  if (!row.comparable) return { symbol: '•', text: 'Not directly comparable', tone: 'text-on-surface-variant' }
  if (row.current.status === 'missing') return { symbol: '·', text: 'Not measured yet', tone: 'text-on-surface-variant' }
  if (row.current.status !== 'measured') return { symbol: '·', text: missingLabel(row.current.status), tone: 'text-on-surface-variant' }
  if (row.previous.status === 'missing') return { symbol: '·', text: 'First season', tone: 'text-on-surface-variant' }
  if (row.previous.status !== 'measured') return { symbol: '·', text: 'No previous valid mark', tone: 'text-on-surface-variant' }
  if (!row.delta) return { symbol: '·', text: 'No change recorded', tone: 'text-on-surface-variant' }
  const symbol = row.delta.direction === 'better' ? '▲' : row.delta.direction === 'worse' ? '▼' : '→'
  const tone = row.delta.direction === 'better' ? 'text-primary' : 'text-on-surface-variant'
  return { symbol, text: `${row.delta.text} · ${row.delta.word}`, tone }
}

export function ComparisonView({ member, comparison, showRecords }: ComparisonViewProps) {
  const [sortMode, setSortMode] = useState<'improvement' | 'event'>('improvement')
  const rows = useMemo(() => {
    if (sortMode === 'event') return [...comparison.rows].sort((a, b) => a.info.order - b.info.order)
    return comparison.rows
  }, [comparison.rows, sortMode])

  const previousLabel = comparison.previousSeason ? formatSeason(comparison.previousSeason) : 'Previous season'
  const currentLabel = comparison.currentSeason ? formatSeason(comparison.currentSeason) : 'Current season'

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-on-surface">Season in numbers</p>
          <p className="mt-1 max-w-2xl text-sm text-on-surface-variant">{comparison.sentence}</p>
        </div>
        <label className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
          Sort
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as 'improvement' | 'event')}
            className="rounded-lg border border-outline-variant bg-white px-2.5 py-1.5 text-xs text-on-surface"
          >
            <option value="improvement">Biggest improvement</option>
            <option value="event">Event order</option>
          </select>
        </label>
      </div>

      {!rows.length ? (
        <p className="mt-4 rounded-xl bg-white p-gutter-sm text-sm text-on-surface-variant shadow-soft-sm">
          No events measured in this season yet.
        </p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">
                {member.name} — {previousLabel} compared with {currentLabel}. {comparison.sentence}
              </caption>
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant">
                  <th scope="col" className="sticky left-0 z-10 bg-surface-container-low px-4 py-3 font-semibold">Event</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{previousLabel}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{currentLabel}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Change</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const change = changeCopy(row)
                  const recordGrade = row.current.row?.grade || member.grade
                  const record = showRecords ? clubRecordFor(row.event, recordGrade, member.gender) : ''
                  return (
                    <tr key={row.event} className="border-t border-surface-container align-top">
                      <th scope="row" className="sticky left-0 z-10 whitespace-nowrap bg-white px-4 py-3 font-semibold text-on-surface">
                        {row.event}
                        {record && (
                          <span className="mt-1 block text-[10px] font-normal text-on-surface-variant">
                            Grade {recordGrade} record: {record}
                          </span>
                        )}
                      </th>
                      <td className={`whitespace-nowrap px-4 py-3 tabular-nums ${cellIsMuted(row.previous) ? 'text-on-surface-variant' : 'text-on-surface'}`}>
                        {cellCopy(row.previous, true)}
                      </td>
                      <td className={`whitespace-nowrap px-4 py-3 tabular-nums ${cellIsMuted(row.current) ? 'text-on-surface-variant' : 'text-on-surface'}`}>
                        {cellCopy(row.current, false)}
                      </td>
                      <td className={`px-4 py-3 ${change.tone}`}>
                        <span aria-hidden="true" className="mr-1">{change.symbol}</span>
                        <span className="font-semibold tabular-nums">{change.text}</span>
                        {row.note && <span className="mt-1 block text-xs font-normal text-on-surface-variant">{row.note}</span>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="mt-3 text-xs text-on-surface-variant">
        Results also depend on the weather, the surface and the day, so a slower result is not necessarily a step backwards.
      </p>
    </div>
  )
}
