import React, { useEffect, useState } from 'react'

function useCountUp(target, duration = 1400) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let start = null
    const from = 0
    function step(ts) {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setValue(Math.round(from + (target - from) * eased))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target])
  return value
}

function formatMoney(n) {
  return '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

export default function KPISplit({ revenue, totalExpenses, netProfit }) {
  const animRevenue  = useCountUp(revenue, 1200)
  const animExpenses = useCountUp(totalExpenses, 1200)
  const animProfit   = useCountUp(Math.abs(netProfit), 1400)

  const isPositive = netProfit >= 0

  return (
    <div style={{ animation: 'fadeSlideIn 0.5s ease' }}>
      {/* Revenue vs Expenses */}
      <div style={{
        display: 'flex',
        gap: 32,
        flexWrap: 'wrap',
        marginBottom: 24,
      }}>
        {/* Revenue */}
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: 'var(--text-muted)',
            marginBottom: 6,
          }}>
            Total Revenue
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 48,
            fontWeight: 600,
            color: 'var(--color-green)',
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}>
            {formatMoney(animRevenue)}
          </div>
          <div style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 12,
            color: 'var(--text-muted)',
            marginTop: 4,
          }}>
            Gross revenue this month
          </div>
        </div>

        {/* Divider */}
        <div style={{
          width: 1,
          background: 'var(--border)',
          alignSelf: 'stretch',
          flexShrink: 0,
        }} className="hide-mobile" />

        {/* Expenses */}
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: 'var(--text-muted)',
            marginBottom: 6,
          }}>
            Total Expenses
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 48,
            fontWeight: 600,
            color: 'var(--color-red)',
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}>
            {formatMoney(animExpenses)}
          </div>
          <div style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 12,
            color: 'var(--text-muted)',
            marginTop: 4,
          }}>
            All operating costs
          </div>
        </div>
      </div>

      {/* Net Profit */}
      <div style={{
        background: isPositive
          ? 'rgba(16, 185, 129, 0.06)'
          : 'rgba(239, 68, 68, 0.06)',
        border: `1px solid ${isPositive ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`,
        borderRadius: 'var(--radius-md)',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: 'var(--text-muted)',
            marginBottom: 4,
          }}>
            Net Profit
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 32,
            fontWeight: 600,
            color: isPositive ? 'var(--color-green)' : 'var(--color-red)',
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}>
            {isPositive ? '+' : '-'}{formatMoney(animProfit)}
          </div>
        </div>
        <div style={{
          fontFamily: 'var(--font-ui)',
          fontSize: 12,
          color: 'var(--text-secondary)',
          maxWidth: 220,
          lineHeight: 1.5,
        }}>
          {isPositive
            ? 'Healthy profit position. Revenue exceeds all operating costs.'
            : 'Operating at a loss. Review expense categories below.'}
        </div>
      </div>
    </div>
  )
}
