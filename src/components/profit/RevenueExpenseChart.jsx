import React, { useState, useEffect } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts'
import { SIX_MONTH_DATA } from '../../data/profitData'
import { supabase } from '../../lib/supabase'

function formatK(value) {
  return '$' + (value / 1000).toFixed(0) + 'k'
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-card-hover)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-sm)',
      padding: '10px 14px',
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
    }}>
      <div style={{ color: 'var(--text-secondary)', marginBottom: 6, fontFamily: 'var(--font-ui)', fontSize: 12 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: ${p.value.toLocaleString()}
        </div>
      ))}
      <div style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 4, borderTop: '1px solid var(--border)', paddingTop: 4 }}>
        Net: {payload[0] && payload[1]
          ? '$' + (payload[0].value - payload[1].value).toLocaleString()
          : '—'}
      </div>
    </div>
  )
}

export default function RevenueExpenseChart({ currentMonthData }) {
  const [monthlyData, setMonthlyData] = useState(SIX_MONTH_DATA)

  useEffect(() => {
    supabase
      .from('monthly_financials')
      .select('month, revenue, expenses')
      .order('id', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) setMonthlyData(data)
      })
  }, [])

  // Merge current month's live data into the last bar
  const data = monthlyData.map((d, i) =>
    i === monthlyData.length - 1 && currentMonthData
      ? { ...d, revenue: currentMonthData.revenue, expenses: currentMonthData.expenses }
      : d
  )

  return (
    <div>
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 11,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        color: 'var(--text-muted)',
        marginBottom: 14,
      }}>
        6-Month Revenue vs Expenses
      </div>

      <div style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="30%" barGap={3}>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11, fill: '#94A3B8' }}
            />
            <YAxis
              tickFormatter={formatK}
              axisLine={false}
              tickLine={false}
              tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11, fill: '#94A3B8' }}
              width={44}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Legend
              wrapperStyle={{ fontFamily: 'IBM Plex Sans', fontSize: 12, color: '#94A3B8' }}
            />
            <Bar dataKey="revenue"  name="Revenue"  fill="#10B981" radius={[3, 3, 0, 0]} />
            <Bar dataKey="expenses" name="Expenses" fill="#EF4444" radius={[3, 3, 0, 0]} opacity={0.8} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
