import { useState } from 'react'

export default function DonutChart({ data, total }) {
  const [hovered, setHovered] = useState(null)

  if (!data.length) return null

  const SIZE = 160
  const R = 58
  const CX = SIZE / 2
  const circumference = 2 * Math.PI * R

  let offset = 0
  const slices = data.map(cat => {
    const pct = cat.amount / total
    const slice = { ...cat, pct, offset }
    offset += pct
    return slice
  })

  const active = hovered ? data.find(d => d.key === hovered) : null

  return (
    <div className="card">
      <p className="card-title">By Category</p>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div style={{ position: 'relative', width: SIZE, height: SIZE }}>
          <svg width={SIZE} height={SIZE} style={{ transform: 'rotate(-90deg)' }}>
            {slices.map(s => (
              <circle
                key={s.key}
                cx={CX} cy={CX} r={R}
                fill="none"
                stroke={s.color}
                strokeWidth={hovered === s.key ? 22 : 18}
                strokeDasharray={`${s.pct * circumference} ${circumference}`}
                strokeDashoffset={-s.offset * circumference}
                style={{ cursor: 'pointer', transition: 'stroke-width 0.15s' }}
                onMouseEnter={() => setHovered(s.key)}
                onMouseLeave={() => setHovered(null)}
              />
            ))}
            <circle cx={CX} cy={CX} r={R - 12} fill="var(--surface)" />
          </svg>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex',
            flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
          }}>
            {active ? (
              <>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{active.icon} {active.label}</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: active.color }}>
                  ${active.amount.toFixed(0)}
                </span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {(active.pct * 100).toFixed(1)}%
                </span>
              </>
            ) : (
              <>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Total</span>
                <span style={{ fontSize: 18, fontWeight: 700 }}>${total.toFixed(0)}</span>
              </>
            )}
          </div>
        </div>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 5 }}>
          {slices.map(s => (
            <div key={s.key}
              style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', opacity: hovered && hovered !== s.key ? 0.5 : 1, transition: 'opacity 0.15s' }}
              onMouseEnter={() => setHovered(s.key)}
              onMouseLeave={() => setHovered(null)}
            >
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 12, color: 'var(--text-muted)' }}>{s.icon} {s.label}</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>${s.amount.toFixed(2)}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 4 }}>
                  {(s.pct * 100).toFixed(0)}%
                </span>
              </div>
              <div style={{ width: 60, height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ width: `${s.pct * 100}%`, height: '100%', background: s.color, borderRadius: 2 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
