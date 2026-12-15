import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import { DEFAULT_BUDGET } from '../lib/constants'

const BUDGET_KEY = 'monthly_budget'
const BUDGET_KEY_CACHE = 'family-ledger.budget'

export function useBudget() {
  const [monthlyBudget, setMonthlyBudget] = useState(DEFAULT_BUDGET)
  const [loading, setLoading] = useState(true)

  const applyBudget = useCallback((value) => {
    const budget = parseFloat(value)
    if (!Number.isFinite(budget) || budget <= 0) return
    setMonthlyBudget(budget)
    try {
      localStorage.setItem(BUDGET_KEY_CACHE, String(budget))
    } catch {
      /* storage unavailable */
    }
  }, [])

  const fetchBudget = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('value')
        .eq('key', BUDGET_KEY)
        .maybeSingle()

      if (error) throw error
      if (data) applyBudget(data.value)
    } catch (err) {
      console.error('Error fetching budget:', err)
      // Fall back to the last known value when the network is unavailable.
      try {
        const cached = localStorage.getItem(BUDGET_KEY_CACHE)
        if (cached) applyBudget(cached)
      } catch {
        /* storage unavailable */
      }
    } finally {
      setLoading(false)
    }
  }, [applyBudget])

  useEffect(() => {
    fetchBudget()

    // Subscribe to budget changes
    const channel = supabase
      .channel('budget-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'settings',
          filter: `key=eq.${BUDGET_KEY}`
        },
        (payload) => {
          if (payload.new?.value) applyBudget(payload.new.value)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [fetchBudget, applyBudget])

  const updateBudget = useCallback(
    async (newBudget) => {
      try {
        const value = String(newBudget)
        const { data: existing, error: selectError } = await supabase
          .from('settings')
          .select('id')
          .eq('key', BUDGET_KEY)
          .maybeSingle()

        if (selectError) throw selectError

        let error
        if (existing) {
          const result = await supabase
            .from('settings')
            .update({ value })
            .eq('key', BUDGET_KEY)
          error = result.error
        } else {
          const result = await supabase.from('settings').insert({ key: BUDGET_KEY, value })
          error = result.error
        }

        if (error) throw error
        applyBudget(newBudget)
      } catch (err) {
        console.error('Error updating budget:', err)
        throw err
      }
    },
    [applyBudget],
  )

  return { monthlyBudget, updateBudget, loading }
}

