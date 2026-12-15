import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { usePinAuth } from './hooks/usePinAuth'
import { ToastProvider } from './context/ToastContext'
import { ConfirmProvider } from './context/ConfirmContext'
import { DataProvider } from './context/DataContext'
import PinScreen from './components/PinScreen'
import AppShell from './components/layout/AppShell'
import HomePage from './pages/HomePage'
import StatisticsPage from './pages/StatisticsPage'
import DetailsPage from './pages/DetailsPage'

function App() {
  const { isAuthenticated, verifyPin, changePin, logout } = usePinAuth()

  if (!isAuthenticated) {
    return <PinScreen verifyPin={verifyPin} changePin={changePin} />
  }

  return (
    <ToastProvider>
      <ConfirmProvider>
        <DataProvider>
          <HashRouter>
            <Routes>
              <Route element={<AppShell onLogout={logout} />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/statistics" element={<StatisticsPage />} />
                <Route path="/details" element={<DetailsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </HashRouter>
        </DataProvider>
      </ConfirmProvider>
    </ToastProvider>
  )
}

export default App
