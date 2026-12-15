import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import { ConfirmProvider } from './context/ConfirmContext'
import { DataProvider } from './context/DataContext'
import AppShell from './components/layout/AppShell'
import HomePage from './pages/HomePage'
import StatisticsPage from './pages/StatisticsPage'
import DetailsPage from './pages/DetailsPage'

function App() {
  return (
    <ToastProvider>
      <ConfirmProvider>
        <DataProvider>
          <HashRouter>
            <Routes>
              <Route element={<AppShell />}>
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

