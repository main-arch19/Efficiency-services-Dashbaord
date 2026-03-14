import React from 'react'
import { PLATFORMS } from '../../data/advertisingData'
import AdSpendSummaryBar from './AdSpendSummaryBar'
import PlatformCard from './PlatformCard'

export default function AdvertisingPanel({ revenue }) {
  const totalAdSpend = PLATFORMS.reduce((s, p) => s + p.spend, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 13,
        fontWeight: 600,
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <span style={{ color: 'var(--color-blue)', fontSize: 16 }}>◈</span>
        Advertising Performance
      </div>

      <AdSpendSummaryBar totalAdSpend={totalAdSpend} revenue={revenue} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 14,
      }} className="platform-cards-grid">
        {PLATFORMS.map(p => (
          <PlatformCard key={p.id} platform={p} />
        ))}
      </div>
    </div>
  )
}
