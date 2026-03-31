import { useState, useEffect, useMemo } from 'react'
import { DEFAULT_INPUTS } from '../data/profitData'
import { supabase } from '../lib/supabase'

export function useProfitCalculator() {
  const [inputs, setInputs]          = useState(DEFAULT_INPUTS)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  // Load saved inputs on mount
  useEffect(() => {
    supabase
      .from('profit_inputs')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data, error }) => {
        if (!error && data) {
          const { revenue, cogs, operating, payroll, misc } = data
          setInputs({ revenue, cogs, operating, payroll, misc })
        }
      })
  }, [])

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

  async function recalculate() {
    setLastUpdated(new Date())
    await supabase
      .from('profit_inputs')
      .upsert({ id: 1, ...inputs, updated_at: new Date().toISOString() })
  }

  return {
    inputs,
    updateInput,
    recalculate,
    lastUpdated,
    ...derived,
  }
}
