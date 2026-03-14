import React from 'react'
import { PLATFORMS } from '../../data/advertisingData'

const RANK_COLORS = { 1: '#F59E0B', 2: '#94A3B8', 3: '#CD7C3C' }
const RANK_LABELS = { 1: '1st', 2: '2nd', 3: '3rd' }

export default function ConversionBreakdown() {
  const totalImpressions = PLATFORMS.reduce((s, p) => s + p.impressions, 0)
  const totalClicks      = PLATFORMS.reduce((s, p) => s + p.clicks, 0)
  const totalConversions = PLATFORMS.reduce((s, p) => s + p.conversions, 0)

  const clicksPct = ((totalClicks / totalImpressions) * 100).toFixed(2)
  const convPct   = ((totalConversions / totalClicks) * 100).toFixed(2)

  const clickDrop = (100 - parseFloat(clicksPct)).toFixed(1)
  const convDrop  = (100 - parseFloat(convPct)).toFixed(1)

  // Best CPC platform
  const bestCPC = [...PLATFORMS].sort((a, b) => a.costPerConv - b.costPerConv)[0]

  // Sort by ROAS for ranking
  const ranked = [...PLATFORMS].sort((a, b) => b.roas - a.roas)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 13,
        fontWeight: 600,
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <span style={{ color: 'var(--color-green)', fontSize: 16 }}>◈</span>
        Conversion Breakdown
      </div>

      {/* Funnel */}
      <div className="card card-sm" style={{ flex: 'none' }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
          Combined Funnel — All Platforms
        </div>

        <FunnelStage
          label="Impressions"
          value={totalImpressions}
          pct={100}
          color="var(--color-blue)"
          barWidth="100%"
          dropPct={null}
        />
        <FunnelArrow drop={clickDrop + '% drop-off'} />
        <FunnelStage
          label="Clicks"
          value={totalClicks}
          pct={parseFloat(clicksPct)}
          color="var(--color-amber)"
          barWidth={clicksPct + '%'}
          dropPct={clicksPct}
        />
        <FunnelArrow drop={convDrop + '% drop-off'} />
        <FunnelStage
          label="Conversions"
          value={totalConversions}
          pct={parseFloat(convPct)}
          color="var(--color-green)"
          barWidth={Math.max(parseFloat(convPct) * 5, 4) + '%'}
          dropPct={convPct}
        />
      </div>

      {/* Best Platform Badge */}
      <div style={{
        background: 'rgba(59,130,246,0.08)',
        border: '1px solid rgba(59,130,246,0.25)',
        borderRadius: 'var(--radius-md)',
        padding: '12px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        <div style={{
          width: 32, height: 32,
          background: 'rgba(59,130,246,0.15)',
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          fontSize: 16,
        }}>⭐</div>
        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--color-blue)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
            Best Performer
          </div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginTop: 2 }}>
            {bestCPC.name}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', marginTop: 1 }}>
            Lowest CPC — ${bestCPC.costPerConv.toFixed(2)} / conv
          </div>
        </div>
      </div>

      {/* ROAS Ranking Table */}
      <div className="card card-sm" style={{ flex: 1 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
          ROAS Ranking
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {ranked.map((p, i) => {
            const rank = i + 1
            return (
              <div key={p.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 10px',
                background: 'var(--bg-input)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
              }}>
                <div style={{
                  width: 24, height: 24,
                  background: RANK_COLORS[rank] + '22',
                  border: `1px solid ${RANK_COLORS[rank]}`,
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  fontWeight: 700,
                  color: RANK_COLORS[rank],
                  flexShrink: 0,
                }}>
                  {RANK_LABELS[rank]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--text-primary)', fontWeight: 500 }}>
                    {p.name}
                  </div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
                    ${p.spend.toLocaleString()} spend
                  </div>
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 16,
                  fontWeight: 600,
                  color: 'var(--color-green)',
                }}>
                  {p.roas.toFixed(1)}x
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function FunnelStage({ label, value, color, barWidth, dropPct }) {
  return (
    <div style={{ marginBottom: 4 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--text-secondary)' }}>{label}</span>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>
            {value.toLocaleString()}
          </span>
          {dropPct && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginLeft: 6 }}>
              ({dropPct}%)
            </span>
          )}
        </div>
      </div>
      <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: barWidth, background: color, borderRadius: 3, transition: 'width 0.6s ease' }} />
      </div>
    </div>
  )
}

function FunnelArrow({ drop }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      margin: '5px 0',
    }}>
      <div style={{ color: 'var(--color-red)', fontSize: 11, fontFamily: 'var(--font-ui)' }}>↓</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-red)' }}>{drop}</div>
    </div>
  )
}
