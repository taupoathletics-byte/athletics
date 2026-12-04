import { formatDate, formatResult, formatSeason } from '@/lib/results'
import type { AthleteModel } from '@/lib/results'
import { SlopeChart } from './SlopeChart'

interface PrintRecordProps {
  model: AthleteModel
  target?: boolean
}

/** A clean one-page A4 record. Hidden on screen; shown by the print styles. */
export function PrintRecord({ model, target = false }: PrintRecordProps) {
  const { member, pbs, progress, comparison, seasons } = model
  const latestSeason = seasons[seasons.length - 1] || ''
  return (
    <article className={`print-record hidden bg-white text-black ${target ? 'print-target' : ''}`}>
      <header className="flex items-start justify-between border-b-2 border-black pb-3">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="" className="h-14 w-14" />
          <div>
            <p className="font-display text-2xl font-extrabold uppercase leading-none">Taupō Athletics Club</p>
            <p className="mt-1 text-[10pt]">Season record · {latestSeason ? formatSeason(latestSeason) : ''}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[14pt] font-bold">{member.name}</p>
          <p className="text-[10pt]">Grade {member.grade || '—'} · {member.gender || '—'}</p>
        </div>
      </header>

      <p className="mt-3 text-[10pt] font-semibold">{comparison.sentence}</p>

      <section className="mt-4">
        <h2 className="border-b border-black pb-1 text-[11pt] font-bold uppercase tracking-wide">Personal bests</h2>
        <table className="mt-2 w-full border-collapse text-[9pt]">
          <thead>
            <tr className="border-b border-black text-left">
              <th className="py-1 pr-2">Event</th>
              <th className="py-1 pr-2">Best</th>
              <th className="py-1 pr-2">Season</th>
              <th className="py-1">Date</th>
            </tr>
          </thead>
          <tbody>
            {pbs.map((pb) => (
              <tr key={pb.event} className="border-b border-gray-300">
                <td className="py-1 pr-2 font-semibold">{pb.event}</td>
                <td className="py-1 pr-2 tabular-nums">{formatResult(pb.event, pb.value)}</td>
                <td className="py-1 pr-2">{formatSeason(pb.best.season)}</td>
                <td className="py-1">{formatDate(pb.best.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-black pb-1 text-[11pt] font-bold uppercase tracking-wide">Progress</h2>
        <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3">
          {progress.flatMap((group) => group.events).map((event) => {
            const note = comparison.rows.find((row) => row.event === event.event)?.note
            return (
              <div key={event.event} className="break-inside-avoid">
                <p className="text-[9pt] font-bold">{event.event}</p>
                <SlopeChart event={event.event} info={event.info} points={event.points} delta={event.lastDelta} dashed={Boolean(note)} />
                {note && <p className="text-[7pt] font-semibold">{note}</p>}
              </div>
            )
          })}
        </div>
      </section>

      <footer className="mt-4 border-t border-black pt-2 text-[8pt]">
        <p>
          Taupō Athletics Club · club-night measurements · printed {formatDate(new Date().toISOString().slice(0, 10))}
        </p>
        <p className="mt-1">Results depend on the weather, the surface and the day. A slower result is not necessarily a step backwards.</p>
      </footer>
    </article>
  )
}
