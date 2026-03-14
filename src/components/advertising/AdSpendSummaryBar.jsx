import React from 'react'

export default function AdSpendSummaryBar({ totalAdSpend, revenue }) {
  const pct = revenue > 0 ? (totalAdSpend / revenue) * 100 : 0
  const color = pct > 30 ? 'var(--color-red)' : pct > 15 ? 'var(--color-amber)' : 'var(--color-green)'
  const label = pct > 30 ? 'High — review spend allocation' : pct > 15 ? 'Moderate — monitor closely' : 'Healthy — within safe range'

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '14px 20px',
      marginBottom: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      flexWrap: 'wrap',
    }}>
      <div>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Total Combined Ad Spend
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 600, color: 'var(--text-primary)', marginTop: 2 }}>
          ${totalAdSpend.toLocaleString()}
        </div>
      </div>

      <div style={{ flex: 1, minWidth: 200 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--text-secondary)' }}>
            % of Revenue
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color }}>
            {pct.toFixed(1)}%
          </span>
        </div>
        <div style={{
          height: 6,
          background: 'var(--border)',
          borderRadius: 3,
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${Math.min(pct, 100)}%`,
            background: color,
            borderRadius: 3,
            transition: 'width 0.4s ease, background 0.3s ease',
          }} />
        </div>
      </div>

      <div style={{
        padding: '4px 12px',
        borderRadius: 'var(--radius-pill)',
        background: `${color}18`,
        border: `1px solid ${color}40`,
        fontFamily: 'var(--font-ui)',
        fontSize: 11,
        fontWeight: 600,
        color,
        whiteSpace: 'nowrap',
      }}>
        {label}
      </div>
    </div>
  )
}
