import { clubRecordFor, formatSeason } from '@/lib/results'
import type { FamilyMember, ProgressFamily } from '@/lib/results'
import { shotPutWeightLabel, sameShotPutWeight } from '@/data/shotPutWeights'
import { SlopeChart } from './SlopeChart'

interface ProgressViewProps {
  member: FamilyMember
  groups: ProgressFamily[]
  showRecords: boolean
}

export function ProgressView({ member, groups, showRecords }: ProgressViewProps) {
  if (!groups.length) {
    return <p className="rounded-xl bg-white p-gutter-sm text-sm text-on-surface-variant shadow-soft-sm">No measured marks yet.</p>
  }

  return (
    <div className="space-y-7">
      {groups.map(({ family, events }) => (
        <section key={family} aria-labelledby={`progress-${member.name}-${family}`}>
          <h4 id={`progress-${member.name}-${family}`} className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
            {family}
          </h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => {
              const last = event.points[event.points.length - 1]
              const prev = event.points[event.points.length - 2]
              let note = ''
              let delta = event.lastDelta
              if (event.event === 'Shot Put') {
                const weights = event.points.map((point) => {
                  const grade = point.row.grade || member.grades?.[point.season] || ''
                  return shotPutWeightLabel(member.gender, grade)
                }).filter(Boolean)
                if (new Set(weights).size > 1) {
                  note = `Different weights across these seasons — not directly comparable (${weights.join(' → ')}).`
                  delta = undefined
                } else if (prev && last) {
                  const prevGrade = prev.row.grade || member.grades?.[prev.season] || ''
                  const currGrade = last.row.grade || member.grades?.[last.season] || ''
                  if (!sameShotPutWeight(member.gender, prevGrade, currGrade)) {
                    note = `Different weight this grade — not directly comparable${shotPutWeightLabel(member.gender, prevGrade) && shotPutWeightLabel(member.gender, currGrade) ? ` (${shotPutWeightLabel(member.gender, prevGrade)} vs ${shotPutWeightLabel(member.gender, currGrade)})` : ''}.`
                    delta = undefined
                  }
                }
              }
              const recordGrade = last.row.grade || member.grade
              const record = showRecords ? clubRecordFor(event.event, recordGrade, member.gender) : ''
              return (
                <article key={event.event} className="rounded-xl bg-white p-4 shadow-soft-sm">
                  <div className="flex items-baseline justify-between gap-2">
                    <h5 className="font-semibold text-on-surface">{event.event}</h5>
                    <span className="text-xs text-on-surface-variant">{formatSeason(last.season)}</span>
                  </div>
                  <SlopeChart event={event.event} info={event.info} points={event.points} delta={delta} dashed={Boolean(note)} />
                  {(event.points.length === 1 || delta || !note) && (
                    <p className="mt-1 text-xs text-on-surface-variant">
                      {event.points.length === 1
                        ? 'First season — nothing to compare yet.'
                        : delta
                          ? `${delta.word}: ${delta.text}`
                          : 'Progress across the recorded seasons.'}
                    </p>
                  )}
                  {note && <p className="mt-1 text-xs font-semibold text-on-surface-variant">{note}</p>}
                  {record && (
                    <p className="mt-1 text-xs text-on-surface-variant">
                      Grade {recordGrade || '?'} club record: <span className="font-semibold tabular-nums">{record}</span>
                    </p>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
