import { EVENT_FAMILIES, formatDate, formatResult, formatSeason } from '@/lib/results'
import type { PbEvent } from '@/lib/results'
import { clubRecordFor } from '@/lib/results'
import type { FamilyMember } from '@/lib/results'

interface PersonalBestsProps {
  member: FamilyMember
  pbs: PbEvent[]
  showRecords: boolean
}

function improvementCopy(pb: PbEvent): string {
  if (pb.firstResult) return 'First result'
  if (pb.improvement?.direction === 'same') return 'Matched last season’s best'
  if (pb.improvement) {
    const unit = pb.info.unit === 'time_s' ? 's' : 'm'
    return `Improved ${Math.abs(pb.improvement.rawDelta).toFixed(2)}${unit} on last season’s best`
  }
  return `Best result so far`
}

export function PersonalBests({ member, pbs, showRecords }: PersonalBestsProps) {
  const families = EVENT_FAMILIES
    .map((family) => ({ family, items: pbs.filter((pb) => pb.info.family === family) }))
    .filter((group) => group.items.length)

  if (!families.length) {
    return <p className="mt-2 text-sm text-on-surface-variant">No measured marks yet.</p>
  }

  return (
    <div className="mt-3 space-y-5">
      {families.map(({ family, items }) => (
        <section key={family} aria-labelledby={`pb-${member.name}-${family}`}>
          <h4 id={`pb-${member.name}-${family}`} className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
            {family}
          </h4>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {items.map((pb) => {
              const season = formatSeason(pb.best.season)
              const recordGrade = pb.best.grade || member.grade
              const record = showRecords ? clubRecordFor(pb.event, recordGrade, member.gender) : ''
              return (
                <li key={pb.event} className="rounded-xl bg-cream px-3.5 py-3 ring-1 ring-ink/10">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="font-semibold text-on-surface">{pb.event}</span>
                    <span className="font-display text-xl font-extrabold tabular-nums text-on-surface">
                      {formatResult(pb.event, pb.value)}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-on-surface">
                    <span className="font-semibold">{pb.firstResult || pb.fresh ? season : `Best: ${season}`}</span>
                    <span className="text-on-surface-variant">{formatDate(pb.best.date)}</span>
                    {pb.fresh && !pb.firstResult && (
                      <span className="rounded-full bg-signal px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-signal-ink">
                        New PB
                      </span>
                    )}
                    {pb.firstResult && (
                      <span className="rounded-full bg-surface-container px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-on-surface-variant">
                        First result
                      </span>
                    )}
                  </div>
                  {!pb.firstResult && <p className="mt-1 text-xs text-on-surface-variant">{improvementCopy(pb)}</p>}
                  {record && (
                    <p className="mt-1 text-xs text-on-surface-variant">
                      Grade {recordGrade || '?'} club record: <span className="font-semibold tabular-nums">{record}</span>
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
