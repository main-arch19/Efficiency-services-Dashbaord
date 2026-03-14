import React, { useState, useEffect } from 'react'
import { COMPANY_NAME } from '../data/profitData'

function fmt(n) {
  if (Math.abs(n) >= 1000) return '$' + Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 0 })
  return '$' + Math.abs(n)
}

export default function Header({ netProfit, totalAdSpend, outstandingTotal, profitMargin, lastUpdated }) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
  const updatedStr = lastUpdated.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

  const profitColor = netProfit >= 0 ? 'var(--color-green)' : 'var(--color-red)'

  return (
    <header style={{
      background: 'var(--bg-card)',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Top bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 28px',
      }}>
        {/* Left: company + live dot */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 8, height: 8,
            borderRadius: '50%',
            background: 'var(--color-green)',
            animation: 'pulse-dot 2s ease-in-out infinite',
            flexShrink: 0,
          }} />
          <span style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 18,
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
          }}>
            {COMPANY_NAME}
          </span>
          <span style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 11,
            fontWeight: 500,
            color: 'var(--text-muted)',
            background: 'rgba(16,185,129,0.08)',
            border: '1px solid rgba(16,185,129,0.2)',
            borderRadius: 4,
            padding: '2px 8px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>
            Financial Command Center
          </span>
        </div>

        {/* Right: date + time */}
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 18,
            fontWeight: 500,
            color: 'var(--text-primary)',
            letterSpacing: '0.04em',
          }}>
            {timeStr}
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--text-secondary)',
            marginTop: 1,
          }}>
            {dateStr}
          </div>
        </div>
      </div>

      {/* Summary strip */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        borderTop: '1px solid var(--border)',
        padding: '0 28px',
        overflowX: 'auto',
      }}>
        <SummaryItem
          label="Net Profit This Month"
          value={(netProfit >= 0 ? '+' : '-') + fmt(netProfit)}
          valueColor={profitColor}
        />
        <div className="divider" style={{ height: 36, margin: '0 20px' }} />
        <SummaryItem
          label="Total Ad Spend"
          value={'$' + totalAdSpend.toLocaleString()}
        />
        <div className="divider" style={{ height: 36, margin: '0 20px' }} />
        <SummaryItem
          label="Outstanding Invoices"
          value={'$' + outstandingTotal.toLocaleString()}
          valueColor="var(--color-amber)"
        />
        <div className="divider" style={{ height: 36, margin: '0 20px' }} />
        <SummaryItem
          label="Profit Margin"
          value={profitMargin.toFixed(1) + '%'}
          valueColor={profitMargin >= 20 ? 'var(--color-green)' : profitMargin >= 10 ? 'var(--color-amber)' : 'var(--color-red)'}
        />
        <div className="divider" style={{ height: 36, margin: '0 20px', marginLeft: 'auto' }} />
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          padding: '8px 0',
          flexShrink: 0,
        }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Last Updated
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
            {updatedStr}
          </span>
        </div>
      </div>
    </header>
  )
}

function SummaryItem({ label, value, valueColor = 'var(--text-primary)' }) {
  return (
    <div style={{ padding: '8px 0', flexShrink: 0 }}>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        {label}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 600, color: valueColor, marginTop: 2 }}>
        {value}
      </div>
    </div>
  )
}
