import React, { useState } from 'react'
import { calcInvoiceSummary } from '../../data/invoiceData'

const STATUS_COLORS = {
  Paid:    'var(--color-green)',
  Pending: 'var(--color-amber)',
  Overdue: 'var(--color-red)',
  Draft:   'var(--color-gray)',
}

const FILTERS = ['All', 'Paid', 'Pending', 'Overdue', 'Draft']

function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function StatusPill({ status }) {
  const cls = `pill pill-${status.toLowerCase()}`
  return <span className={cls}>{status}</span>
}

function SummaryChip({ label, value, color }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      padding: '10px 20px',
      borderRight: '1px solid var(--border)',
    }}>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 600, color: color || 'var(--text-primary)', marginTop: 2 }}>
        ${value.toLocaleString()}
      </span>
    </div>
  )
}

export default function InvoiceTracker({ invoices, setInvoices }) {
  const [filter, setFilter] = useState('All')
  const [expanded, setExpanded] = useState(null)

  const summary = calcInvoiceSummary(invoices)

  const filtered = filter === 'All'
    ? invoices
    : invoices.filter(inv => inv.status === filter)

  function markPaid(id) {
    setInvoices(prev =>
      prev.map(inv => inv.id === id ? { ...inv, status: 'Paid' } : inv)
    )
    setExpanded(null)
  }

  function toggleRow(id) {
    setExpanded(prev => prev === id ? null : id)
  }

  return (
    <section className="card" style={{ marginTop: 20 }}>
      {/* Section title */}
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 13,
        fontWeight: 600,
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: 16,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <span style={{ color: 'var(--color-amber)', fontSize: 16 }}>◈</span>
        Invoice Tracker
      </div>

      {/* Summary strip */}
      <div style={{
        display: 'flex',
        background: 'var(--bg-input)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        marginBottom: 16,
        overflow: 'hidden',
        flexWrap: 'wrap',
      }}>
        <SummaryChip label="Total Invoiced" value={summary.totalInvoiced} />
        <SummaryChip label="Collected" value={summary.collected} color="var(--color-green)" />
        <SummaryChip label="Outstanding" value={summary.outstanding} color="var(--color-amber)" />
        <SummaryChip label="Overdue" value={summary.overdue} color="var(--color-red)" />
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
        {FILTERS.map(f => {
          const isActive = filter === f
          const color = f === 'All' ? 'var(--color-blue)'
            : f === 'Paid' ? 'var(--color-green)'
            : f === 'Pending' ? 'var(--color-amber)'
            : f === 'Overdue' ? 'var(--color-red)'
            : 'var(--color-gray)'

          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '5px 14px',
                borderRadius: 'var(--radius-pill)',
                border: `1px solid ${isActive ? color : 'var(--border)'}`,
                background: isActive ? `${color}22` : 'transparent',
                color: isActive ? color : 'var(--text-secondary)',
                fontFamily: 'var(--font-ui)',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              {f}
            </button>
          )
        })}
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['Invoice #', 'Client', 'Service', 'Amount', 'Issued', 'Due', 'Status'].map(col => (
                <th key={col} style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: 11,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--text-muted)',
                  padding: '8px 12px',
                  textAlign: col === 'Amount' ? 'right' : 'left',
                  whiteSpace: 'nowrap',
                }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(inv => {
              const statusColor = STATUS_COLORS[inv.status]
              const isExpanded = expanded === inv.id
              const isOverdue = inv.status === 'Overdue'

              return (
                <React.Fragment key={inv.id}>
                  <tr
                    onClick={() => toggleRow(inv.id)}
                    style={{
                      cursor: 'pointer',
                      borderBottom: '1px solid var(--border-subtle)',
                      borderLeft: `2px solid ${statusColor}`,
                      background: isExpanded ? 'var(--bg-card-hover)' : 'transparent',
                      transition: 'background 0.15s ease',
                      animation: isOverdue ? 'overduePulse 2s ease-in-out infinite' : 'none',
                    }}
                    onMouseEnter={e => { if (!isExpanded) e.currentTarget.style.background = 'var(--bg-card-hover)' }}
                    onMouseLeave={e => { if (!isExpanded) e.currentTarget.style.background = 'transparent' }}
                  >
                    <td style={{ padding: '11px 12px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-blue)', whiteSpace: 'nowrap' }}>
                      {inv.id}
                    </td>
                    <td style={{ padding: '11px 12px', fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>
                      {inv.client}
                    </td>
                    <td style={{ padding: '11px 12px', fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--text-secondary)', maxWidth: 200 }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {inv.service}
                      </div>
                    </td>
                    <td style={{ padding: '11px 12px', fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      ${inv.amount.toLocaleString()}
                    </td>
                    <td style={{ padding: '11px 12px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                      {formatDate(inv.issued)}
                    </td>
                    <td style={{ padding: '11px 12px', fontFamily: 'var(--font-mono)', fontSize: 11, color: isOverdue ? 'var(--color-red)' : 'var(--text-secondary)', whiteSpace: 'nowrap', fontWeight: isOverdue ? 600 : 400 }}>
                      {formatDate(inv.due)}
                    </td>
                    <td style={{ padding: '11px 12px' }}>
                      <StatusPill status={inv.status} />
                    </td>
                  </tr>

                  {/* Expanded row */}
                  {isExpanded && (
                    <tr style={{ borderLeft: `2px solid ${statusColor}`, background: 'var(--bg-input)' }}>
                      <td colSpan={7} style={{ padding: '14px 20px' }}>
                        <div style={{
                          animation: 'expandDown 0.2s ease',
                          overflow: 'hidden',
                        }}>
                          <div style={{
                            fontFamily: 'var(--font-ui)',
                            fontSize: 11,
                            color: 'var(--text-muted)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            marginBottom: 6,
                          }}>
                            Invoice Notes
                          </div>
                          <div style={{
                            fontFamily: 'var(--font-ui)',
                            fontSize: 13,
                            color: 'var(--text-secondary)',
                            lineHeight: 1.6,
                            marginBottom: 14,
                            maxWidth: 600,
                          }}>
                            {inv.notes}
                          </div>
                          <div style={{ display: 'flex', gap: 10 }}>
                            {inv.status !== 'Paid' && (
                              <button
                                className="btn btn-green"
                                onClick={e => { e.stopPropagation(); markPaid(inv.id) }}
                              >
                                ✓ Mark as Paid
                              </button>
                            )}
                            {inv.status !== 'Paid' && inv.status !== 'Draft' && (
                              <button
                                className="btn btn-amber-outline"
                                onClick={e => e.stopPropagation()}
                              >
                                ↗ Send Reminder
                              </button>
                            )}
                            {inv.status === 'Paid' && (
                              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--color-green)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                ✓ Payment received
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              )
            })}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '40px 20px',
            fontFamily: 'var(--font-ui)',
            fontSize: 14,
            color: 'var(--text-muted)',
          }}>
            No invoices match this filter.
          </div>
        )}
      </div>
    </section>
  )
}
