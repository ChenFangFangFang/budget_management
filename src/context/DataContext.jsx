import { createContext, useContext } from 'react'
import { useExpenses } from '../hooks/useExpenses'
import { useBudget } from '../hooks/useBudget'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const expensesApi = useExpenses()
  const budgetApi = useBudget()

  const value = {
    ...expensesApi,
    ...budgetApi,
    loading: expensesApi.loading || budgetApi.loading,
    budgetLoading: budgetApi.loading,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
