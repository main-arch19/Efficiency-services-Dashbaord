import { useState, useEffect, useMemo, useCallback } from 'react'
import { DEFAULT_INPUTS } from '../data/profitData'
import { supabase } from '../lib/supabase'

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const ZERO_INPUTS = { revenue: 0, cogs: 0, operating: 0, payroll: 0, misc: 0 }

// 'YYYY-MM' for the current calendar month
function currentMonthKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

// '2026-02' -> 'February 2026' (or 'Feb' when short)
function monthKeyToLabel(key, short = false) {
  const [y, m] = key.split('-').map(Number)
  const name = MONTH_NAMES[(m - 1 + 12) % 12]
  return short ? name : `${name} ${y}`
}

// Last `count` calendar months including the current one, newest first
function recentMonthKeys(count = 12) {
  const keys = []
  const d = new Date()
  d.setDate(1)
  for (let i = 0; i < count; i++) {
    keys.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
    d.setMonth(d.getMonth() - 1)
  }
  return keys
}

function rowToInputs(row) {
  return {
    revenue:   Number(row.revenue)   || 0,
    cogs:      Number(row.cogs)      || 0,
    operating: Number(row.operating) || 0,
    payroll:   Number(row.payroll)   || 0,
    misc:      Number(row.misc)      || 0,
  }
}

export function useProfitCalculator() {
  const [months, setMonths]             = useState([])              // stored rows from Supabase
  const [selectedMonth, setSelectedMonth] = useState(currentMonthKey())
  const [inputs, setInputs]             = useState(DEFAULT_INPUTS)
  const [lastUpdated, setLastUpdated]   = useState(new Date())

  // Load every stored month on mount
  useEffect(() => {
    supabase
      .from('monthly_financials')
      .select('*')
      .order('month', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          setMonths(data)
          const latest = data[data.length - 1]
          setSelectedMonth(latest.month)
          setInputs(rowToInputs(latest))
        }
        // Empty DB: keep the current month prefilled with DEFAULT_INPUTS so the
        // dashboard still looks populated on first run.
      })
  }, [])

  const selectMonth = useCallback((key) => {
    setSelectedMonth(key)
    const row = months.find(m => m.month === key)
    setInputs(row ? rowToInputs(row) : { ...ZERO_INPUTS })
  }, [months])

  const updateInput = useCallback((field, rawValue) => {
    const value = parseFloat(String(rawValue).replace(/[^0-9.]/g, '')) || 0
    setInputs(prev => ({ ...prev, [field]: value }))
  }, [])

  const recalculate = useCallback(async () => {
    setLastUpdated(new Date())
    const row = { month: selectedMonth, ...inputs, updated_at: new Date().toISOString() }

    // Reflect the saved month locally right away (chart + dropdown update instantly)
    setMonths(prev => {
      const next = prev.filter(m => m.month !== selectedMonth)
      next.push(row)
      next.sort((a, b) => a.month.localeCompare(b.month))
      return next
    })

    const { error } = await supabase
      .from('monthly_financials')
      .upsert(row, { onConflict: 'month' })

    if (error) console.error('Failed to save month:', error.message)
  }, [selectedMonth, inputs])

  const derived = useMemo(() => {
    const totalExpenses = inputs.cogs + inputs.operating + inputs.payroll + inputs.misc
    const netProfit = inputs.revenue - totalExpenses
    const profitMargin = inputs.revenue > 0
      ? Math.round((netProfit / inputs.revenue) * 1000) / 10
      : 0
    return { totalExpenses, netProfit, profitMargin }
  }, [inputs])

  // Dropdown options: union of recent calendar months + any stored months, newest first
  const monthOptions = useMemo(() => {
    const keys = new Set([...recentMonthKeys(12), ...months.map(m => m.month), selectedMonth])
    return [...keys]
      .sort((a, b) => b.localeCompare(a))
      .map(key => ({ key, label: monthKeyToLabel(key) }))
  }, [months, selectedMonth])

  // Chart series (chronological). The selected month reflects live edits before saving.
  const series = useMemo(() =>
    months.map(m => {
      const i = rowToInputs(m.month === selectedMonth ? { ...m, ...inputs } : m)
      return {
        month:    monthKeyToLabel(m.month, true),
        revenue:  i.revenue,
        expenses: i.cogs + i.operating + i.payroll + i.misc,
      }
    }),
    [months, selectedMonth, inputs]
  )

  return {
    inputs,
    updateInput,
    recalculate,
    lastUpdated,
    selectedMonth,
    selectMonth,
    monthOptions,
    months: series,
    ...derived,
  }
}
