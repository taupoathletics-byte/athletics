import { formatResult, formatSeason } from '@/lib/results'
import type { DeltaResult, EventInfo } from '@/lib/results'

interface Point {
  season: string
  value: number
}

interface SlopeChartProps {
  event: string
  info: EventInfo
  points: Point[]
  delta?: DeltaResult
  dashed?: boolean
}

/**
 * A small slope chart. Up always means better: for lower-is-better events the
 * value axis is inverted, and the chart says so.
 */
export function SlopeChart({ event, info, points, delta, dashed = false }: SlopeChartProps) {
  const width = 300
  const height = 128
  const left = 18
  const right = width - 18
  const top = 26
  const bottom = height - 28
  const innerW = right - left
  const innerH = bottom - top

  if (!points.length) return null

  if (points.length === 1) {
    const point = points[0]
    return (
      <figure className="mt-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={`${event}: ${formatSeason(point.season)} ${formatResult(event, point.value)}. First season — nothing to compare yet.`}>
          <line x1={left} x2={right} y1={bottom} y2={bottom} stroke="#d3dde6" strokeWidth="1" />
          <circle cx={(left + right) / 2} cy={(top + bottom) / 2} r="4" fill="#b04f49" />
          <text x={(left + right) / 2} y={(top + bottom) / 2 - 10} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d1b17" className="tabular-nums">
            {formatResult(event, point.value)}
          </text>
          <text x={(left + right) / 2} y={(top + bottom) / 2 + 18} textAnchor="middle" fontSize="8" fill="#44525e">
            {formatSeason(point.season)}
          </text>
          <text x={width / 2} y={height - 6} textAnchor="middle" fontSize="8" fill="#44525e">
            First season — nothing to compare yet
          </text>
        </svg>
      </figure>
    )
  }

  const scores = points.map((p) => (info.lowerIsBetter ? -p.value : p.value))
  const rawMin = Math.min(...scores)
  const rawMax = Math.max(...scores)
  const pad = rawMax === rawMin ? 1 : (rawMax - rawMin) * 0.22
  const min = rawMin - pad
  const max = rawMax + pad
  const x = (i: number) => left + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW)
  const y = (value: number) => {
    const score = info.lowerIsBetter ? -value : value
    const t = (score - min) / (max - min)
    return bottom - t * innerH
  }

  const summary = points
    .map((p) => `${formatSeason(p.season)} ${formatResult(event, p.value)}`)
    .join(', ')
  const deltaText = delta ? `, ${delta.text} ${delta.word}` : ''

  return (
    <figure className="mt-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        role="img"
        aria-label={`${event}: ${summary}${deltaText}. Higher on the chart is better.`}
      >
        <text x={left} y={10} fontSize="8" fill="#44525e">
          Higher = better
        </text>
        <line x1={left} x2={right} y1={bottom} y2={bottom} stroke="#d3dde6" strokeWidth="1" />
        {points.slice(1).map((point, i) => (
          <line
            key={`${point.season}-line`}
            x1={x(i)}
            y1={y(points[i].value)}
            x2={x(i + 1)}
            y2={y(point.value)}
            stroke="#4a6f8f"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={dashed ? '4 3' : undefined}
          />
        ))}
        {points.map((point, i) => {
          const isLast = i === points.length - 1
          return (
            <g key={point.season}>
              <circle cx={x(i)} cy={y(point.value)} r={isLast ? 4 : 3.5} fill={isLast ? '#b04f49' : '#4a6f8f'} />
              <text
                x={x(i)}
                y={y(point.value) - 9}
                textAnchor={i === 0 ? 'start' : isLast ? 'end' : 'middle'}
                fontSize="9"
                fontWeight="700"
                fill="#1d1b17"
                className="tabular-nums"
              >
                {formatResult(event, point.value)}
              </text>
              <text x={x(i)} y={height - 8} textAnchor={i === 0 ? 'start' : isLast ? 'end' : 'middle'} fontSize="8" fill="#44525e">
                {formatSeason(point.season)}
              </text>
            </g>
          )
        })}
        {delta && (
          <text
            x={right}
            y={Math.max(12, y(points[points.length - 1].value) - 22)}
            textAnchor="end"
            fontSize="8"
            fontWeight="700"
            fill={delta.direction === 'worse' ? '#44525e' : '#4a6f8f'}
            className="tabular-nums"
          >
            {delta.text}
          </text>
        )}
      </svg>
    </figure>
  )
}
