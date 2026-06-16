import { useState, useEffect, useRef, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { INITIAL_CUSTOMERS, matchesQuery } from '../data/customerData'

// Owns the client directory + search. The CustomerSearch panel is presentational
// and drives this via onSearch; results come back through `clients`.
// Mirrors the useAdPlatforms pattern: query Supabase `customers`, fall back to
// the bundled mock directory if the table is unavailable.
export function useCustomers() {
  const dataset = useRef(INITIAL_CUSTOMERS)
  const [clients, setClients] = useState([])      // current search results (idle = empty)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(undefined)
  const requestId = useRef(0)

  // Load the directory once; keep the mock fallback if the table isn't there.
  useEffect(() => {
    supabase
      .from('customers')
      .select('*')
      .then(({ data, error: dbError }) => {
        if (!dbError && data && data.length > 0) {
          dataset.current = data.map(c => ({
            id:        c.id,
            fullName:  c.full_name ?? undefined,
            firstName: c.first_name ?? undefined,
            lastName:  c.last_name ?? undefined,
            email:     c.email ?? undefined,
            phone:     c.phone ?? undefined,
          }))
        }
        // No fetch error surfaced here — an absent table just keeps the mock data.
      })
  }, [])

  const search = useCallback((query) => {
    const q = (query ?? '').trim()
    const id = ++requestId.current

    if (!q) {
      setLoading(false)
      setError(undefined)
      setClients([])
      return
    }

    setLoading(true)
    setError(undefined)

    // Simulated latency so the loading state is real and demonstrable.
    setTimeout(() => {
      if (id !== requestId.current) return // a newer search superseded this one
      try {
        setClients(dataset.current.filter(c => matchesQuery(c, q)))
      } catch (e) {
        setError('Something went wrong while searching. Please try again.')
        setClients([])
      } finally {
        setLoading(false)
      }
    }, 250)
  }, [])

  return { clients, loading, error, search }
}
