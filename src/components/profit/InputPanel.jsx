import React, { useState } from 'react'

function formatForDisplay(n) {
  if (!n && n !== 0) return ''
  return n.toLocaleString('en-US', { maximumFractionDigits: 0 })
}

const FIELDS = [
  { key: 'revenue',   label: 'Revenue This Month',  hint: 'Gross sales/billings' },
  { key: 'cogs',      label: 'COGS',                hint: 'Cost of goods sold' },
  { key: 'operating', label: 'Operating Expenses',  hint: 'Rent, utilities, software' },
  { key: 'payroll',   label: 'Payroll',              hint: 'Salaries + contractor pay' },
  { key: 'misc',      label: 'Miscellaneous',        hint: 'Other expenses' },
]

export default function InputPanel({ inputs, updateInput, recalculate, selectedMonth, selectMonth, monthOptions = [] }) {
  const [focused, setFocused] = useState(null)
  const [localVals, setLocalVals] = useState({})

  function handleFocus(key) {
    setFocused(key)
    setLocalVals(prev => ({ ...prev, [key]: inputs[key].toString() }))
  }

  function handleChange(key, val) {
    setLocalVals(prev => ({ ...prev, [key]: val }))
    updateInput(key, val)
  }

  function handleBlur(key) {
    setFocused(null)
    setLocalVals(prev => {
      const n = { ...prev }
      delete n[key]
      return n
    })
  }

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
        Input Panel — Edit &amp; Recalculate
      </div>

      {/* Month selector — choose which month to edit / save */}
      <div style={{ marginBottom: 12 }}>
        <label style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-ui)',
          fontSize: 12,
          color: 'var(--text-secondary)',
          marginBottom: 4,
        }}>
          <span>Month</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>Stored separately</span>
        </label>
        <select
          className="input-field"
          value={selectedMonth}
          onChange={e => selectMonth?.(e.target.value)}
          style={{ cursor: 'pointer', appearance: 'auto' }}
        >
          {monthOptions.map(({ key, label }) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {FIELDS.map(({ key, label, hint }) => (
          <div key={key}>
            <label style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-ui)',
              fontSize: 12,
              color: 'var(--text-secondary)',
              marginBottom: 4,
            }}>
              <span>{label}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>{hint}</span>
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                fontFamily: 'var(--font-mono)',
                fontSize: 14,
                color: focused === key ? 'var(--color-green)' : 'var(--text-muted)',
                pointerEvents: 'none',
                transition: 'color 0.15s',
              }}>$</span>
              <input
                className="input-field"
                style={{ paddingLeft: 24 }}
                value={focused === key
                  ? (localVals[key] ?? '')
                  : formatForDisplay(inputs[key])}
                onFocus={() => handleFocus(key)}
                onBlur={() => handleBlur(key)}
                onChange={e => handleChange(key, e.target.value)}
                inputMode="numeric"
              />
            </div>
          </div>
        ))}
      </div>

      <button
        className="btn btn-recalculate"
        onClick={recalculate}
        style={{ marginTop: 14 }}
      >
        ↻ Recalculate
      </button>
    </div>
  )
}
