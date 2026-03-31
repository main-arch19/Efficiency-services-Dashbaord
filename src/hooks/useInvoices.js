import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

export function useInvoices() {
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    supabase
      .from('invoices')
      .select('*')
      .order('issued', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setInvoices(data)
        setLoading(false)
      })
  }, [])

  const updateStatus = useCallback(async (id, newStatus) => {
    // Optimistic update
    setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status: newStatus } : inv))

    const { error } = await supabase
      .from('invoices')
      .update({ status: newStatus })
      .eq('id', id)

    if (error) {
      // Revert on failure
      setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status: inv.status } : inv))
      console.error('Failed to update invoice status:', error.message)
    }
  }, [])

  return { invoices, setInvoices, updateStatus, loading }
}
