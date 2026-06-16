import React, { useMemo } from 'react'
import { useAuth } from './context/AuthContext'
import { useProfitCalculator } from './hooks/useProfitCalculator'
import { useInvoices } from './hooks/useInvoices'
import { useAdPlatforms } from './hooks/useAdPlatforms'
import { useCustomers } from './hooks/useCustomers'

import LoginPage from './components/auth/LoginPage'
import Header from './components/Header'
import ProfitTracker from './components/profit/ProfitTracker'
import AdvertisingPanel from './components/advertising/AdvertisingPanel'
import ConversionBreakdown from './components/conversion/ConversionBreakdown'
import CustomerSearch from './components/customers/CustomerSearch'

export default function App() {
  const { session } = useAuth()

  if (session === undefined) return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: 'var(--text-secondary)' }}>Loading…</p>
    </div>
  )   // auth state still loading
  if (!session) return <LoginPage />       // not logged in

  return <Dashboard />
}

function Dashboard() {
  const calc = useProfitCalculator()
  const { invoices } = useInvoices()
  const { platforms } = useAdPlatforms()
  const {
    clients,
    loading: customersLoading,
    error: customersError,
    search: searchCustomers,
  } = useCustomers()

  // The action side-effect lives here, outside the presentational panel.
  // Replace the console call with the real invoice/email/agreement API.
  function handleCustomerAction({ type, clientId }) {
    console.info('[CustomerSearch] confirmed action', { type, clientId })
  }

  // Hook point for the "add client" flow (form/modal). Stubbed for now.
  function handleAddClient() {
    console.info('[CustomerSearch] add client clicked')
  }

  const totalAdSpend = useMemo(() =>
    platforms.reduce((s, p) => s + p.spend, 0),
    [platforms]
  )

  const outstandingTotal = useMemo(() =>
    invoices
      .filter(i => i.status === 'Pending' || i.status === 'Overdue')
      .reduce((s, i) => s + i.amount, 0),
    [invoices]
  )

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Header
        netProfit={calc.netProfit}
        totalAdSpend={totalAdSpend}
        outstandingTotal={outstandingTotal}
        profitMargin={calc.profitMargin}
        lastUpdated={calc.lastUpdated}
      />

      <main style={{
        maxWidth: 1440,
        margin: '0 auto',
        padding: '24px 24px 48px',
      }}>
        {/* ── Section 1: Profit Tracker ── */}
        <ProfitTracker
          inputs={calc.inputs}
          totalExpenses={calc.totalExpenses}
          netProfit={calc.netProfit}
          profitMargin={calc.profitMargin}
          updateInput={calc.updateInput}
          recalculate={calc.recalculate}
          selectedMonth={calc.selectedMonth}
          selectMonth={calc.selectMonth}
          monthOptions={calc.monthOptions}
          months={calc.months}
        />

        {/* ── Section 2+3: Advertising + Conversion sidebar ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 320px',
          gap: 20,
          alignItems: 'start',
          marginBottom: 0,
        }} className="middle-grid">
          <div className="card">
            <AdvertisingPanel revenue={calc.inputs.revenue} platforms={platforms} />
          </div>
          <div className="card">
            <ConversionBreakdown platforms={platforms} />
          </div>
        </div>

        {/* ── Section 4: Customer Search ── */}
        <section className="card" style={{ marginTop: 20 }}>
          <CustomerSearch
            clients={clients}
            loading={customersLoading}
            error={customersError}
            onSearch={searchCustomers}
            onAction={handleCustomerAction}
            onAddClient={handleAddClient}
          />
        </section>
      </main>

      {/* Responsive styles */}
      <style>{`
        /* Profit top grid responsive */
        @media (max-width: 1100px) {
          .profit-top-grid {
            grid-template-columns: 1fr !important;
          }
          .profit-top-grid > :nth-child(2) {
            display: flex;
            justify-content: center;
          }
        }

        /* Middle section responsive */
        @media (max-width: 960px) {
          .middle-grid {
            grid-template-columns: 1fr !important;
          }
        }

        /* Platform cards responsive */
        @media (max-width: 900px) {
          .platform-cards-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 600px) {
          main {
            padding: 14px 14px 32px !important;
          }

          .card {
            padding: 16px !important;
          }

          /* Header summary strip scrollable on mobile */
          header > div:last-child {
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
          }
        }

        /* Hover on invoice rows */
        tbody tr:not([style*="animation"]):hover td {
          background: rgba(255,255,255,0.015);
        }
      `}</style>
    </div>
  )
}
