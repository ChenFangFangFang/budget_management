import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SPENDERS } from '../../lib/constants'
import { pad } from '../../lib/format'

const NAV = [
  { to: '/', label: 'Home', icon: 'fa-wallet', end: true, title: 'Family Ledger' },
  { to: '/statistics', label: 'Statistics', icon: 'fa-chart-pie', title: 'Statistics' },
  { to: '/details', label: 'Details', icon: 'fa-receipt', title: 'Details' },
]

export default function AppShell({ onLogout }) {
  const [clock, setClock] = useState('')
  const { pathname } = useLocation()

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      setClock(`${d.getHours()}:${pad(d.getMinutes())}`)
    }
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [])

  const current = NAV.find((n) => (n.end ? pathname === n.to : pathname.startsWith(n.to))) || NAV[0]

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800 antialiased">
      {/* Mobile header */}
      <div className="md:hidden sticky top-0 z-30 bg-slate-100/90 backdrop-blur">
        <div className="h-[54px] px-8 pt-1 flex items-center justify-between text-[15px] font-semibold text-slate-900">
          <span>{clock}</span>
          <span className="flex items-center gap-1.5 text-[13px]" aria-hidden="true">
            <i className="fa-solid fa-signal"></i>
            <i className="fa-solid fa-wifi"></i>
            <i className="fa-solid fa-battery-three-quarters text-base"></i>
          </span>
        </div>
        <div className="relative h-11 flex items-center justify-center">
          <h1 className="text-[17px] font-semibold text-slate-900">{current.title}</h1>
          <button
            type="button"
            onClick={onLogout}
            aria-label="Lock app"
            className="absolute right-5 grid h-8 w-8 place-items-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-600"
          >
            <i className="fa-solid fa-lock text-sm"></i>
          </button>
        </div>
      </div>

      {/* Desktop header */}
      <header className="hidden md:block sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-semibold text-slate-900">
            <span className="w-9 h-9 rounded-xl bg-brand text-white grid place-items-center shadow-sm shadow-brand/20">
              <i className="fa-solid fa-wallet"></i>
            </span>
            Family Ledger
          </Link>
          <nav className="flex items-center gap-1 rounded-xl bg-slate-100 p-1" aria-label="Main">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 h-9 px-4 rounded-lg text-sm font-medium transition ${
                    isActive ? 'bg-white text-brand-dark shadow-sm' : 'text-slate-500 hover:text-slate-900'
                  }`
                }
              >
                <i className={`fa-solid ${n.icon}`}></i>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {SPENDERS.map((s) => (
                <img key={s.id} src={s.avatar} alt={s.id} title={s.id} className="w-8 h-8 rounded-full object-cover ring-2 ring-white" />
              ))}
            </div>
            <span className="text-sm text-slate-500">Wang &amp; Chen</span>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Lock app"
              title="Lock app"
              className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            >
              <i className="fa-solid fa-lock text-sm"></i>
            </button>
          </div>
        </div>
      </header>

      <Outlet />

      {/* Mobile tab bar */}
      <nav
        className="md:hidden fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur"
        aria-label="Main"
      >
        <div className="grid grid-cols-3 h-14">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] ${isActive ? 'text-brand font-medium' : 'text-slate-400'}`
              }
            >
              <i className={`fa-solid ${n.icon} text-xl`}></i>
              {n.label}
            </NavLink>
          ))}
        </div>
        <div className="h-5"></div>
      </nav>
    </div>
  )
}
