import React from 'react'
import KPISplit from './KPISplit'
import ProfitGauge from './ProfitGauge'
import InputPanel from './InputPanel'
import RevenueExpenseChart from './RevenueExpenseChart'

export default function ProfitTracker({ inputs, totalExpenses, netProfit, profitMargin, updateInput, recalculate, selectedMonth, selectMonth, monthOptions, months }) {
  return (
    <section className="card" style={{ marginBottom: 20 }}>
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 13,
        fontWeight: 600,
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: 20,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <span style={{ color: 'var(--color-green)', fontSize: 16 }}>◈</span>
        Profit &amp; Expense Tracker
      </div>

      {/* Top section: KPI + Gauge + Inputs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 320px',
        gap: 24,
        alignItems: 'start',
        marginBottom: 28,
      }} className="profit-top-grid">
        {/* KPI Split */}
        <div>
          <KPISplit
            revenue={inputs.revenue}
            totalExpenses={totalExpenses}
            netProfit={netProfit}
          />
        </div>

        {/* Gauge */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: 8,
        }}>
          <ProfitGauge profitMargin={profitMargin} />
        </div>

        {/* Input Panel */}
        <div style={{
          background: 'var(--bg-input)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '18px 20px',
        }}>
          <InputPanel
            inputs={inputs}
            updateInput={updateInput}
            recalculate={recalculate}
            selectedMonth={selectedMonth}
            selectMonth={selectMonth}
            monthOptions={monthOptions}
          />
        </div>
      </div>

      {/* Bar chart */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
        <RevenueExpenseChart months={months} />
      </div>
    </section>
  )
}
