import { useState, useMemo } from 'react'
import { DEFAULT_INPUTS } from '../data/profitData'

export function useProfitCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_INPUTS)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const derived = useMemo(() => {
    const totalExpenses = inputs.cogs + inputs.operating + inputs.payroll + inputs.misc
    const netProfit = inputs.revenue - totalExpenses
    const profitMargin = inputs.revenue > 0
      ? Math.round((netProfit / inputs.revenue) * 1000) / 10
      : 0
    return { totalExpenses, netProfit, profitMargin }
  }, [inputs])

  function updateInput(field, rawValue) {
    const value = parseFloat(rawValue.replace(/[^0-9.]/g, '')) || 0
    setInputs(prev => ({ ...prev, [field]: value }))
  }

  function recalculate() {
    setLastUpdated(new Date())
  }

  return {
    inputs,
    updateInput,
    recalculate,
    lastUpdated,
    ...derived,
  }
}
