import React from 'react'
import { PieChart, Pie, Cell } from 'recharts'

export default function ProfitGauge({ profitMargin }) {
  const clamped = Math.max(0, Math.min(100, profitMargin))

  const gaugeColor =
    clamped >= 20 ? '#10B981' :
    clamped >= 10 ? '#F59E0B' : '#EF4444'

  const data = [
    { value: clamped },
    { value: 100 - clamped },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 11,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        color: 'var(--text-muted)',
        marginBottom: 8,
        textAlign: 'center',
      }}>
        Profit Margin
      </div>

      {/* Gauge: half-donut with overlay text — avoids Recharts label API */}
      <div style={{ position: 'relative', width: 200, height: 115 }}>
        <PieChart width={200} height={115}>
          <Pie
            data={data}
            startAngle={180}
            endAngle={0}
            cx={100}
            cy={100}
            innerRadius={58}
            outerRadius={88}
            dataKey="value"
            strokeWidth={0}
          >
            <Cell fill={gaugeColor} />
            <Cell fill="#1A1A26" />
          </Pie>
        </PieChart>

        {/* Overlay: percentage label centered within the inner donut arc */}
        <div style={{
          position: 'absolute',
          top: 100,
          left: 0,
          right: 0,
          transform: 'translateY(-60%)',
          textAlign: 'center',
          pointerEvents: 'none',
        }}>
          <div style={{
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: 26,
            fontWeight: 600,
            color: gaugeColor,
            lineHeight: 1,
          }}>
            {clamped.toFixed(1)}%
          </div>
          <div style={{
            fontFamily: 'IBM Plex Sans, sans-serif',
            fontSize: 10,
            color: '#94A3B8',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginTop: 3,
          }}>
            Margin
          </div>
        </div>
      </div>

      {/* Grade label */}
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 11,
        color: 'var(--text-secondary)',
        marginTop: 2,
      }}>
        {clamped >= 25 ? 'Excellent' : clamped >= 15 ? 'Good' : clamped >= 5 ? 'Moderate' : 'Critical'}
      </div>
    </div>
  )
}
