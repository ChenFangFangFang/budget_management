import { MONTHS, MONTHS_LONG, WEEKDAYS } from './constants'

export const pad = (n) => String(n).padStart(2, '0')

export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const parseISO = (s) => {
  const [y, m, d] = String(s).split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const monthRange = (date = new Date()) => {
  const y = date.getFullYear()
  const m = date.getMonth()
  return { start: toISO(new Date(y, m, 1)), end: toISO(new Date(y, m + 1, 0)) }
}

export const monthLabel = (date = new Date()) => `${MONTHS_LONG[date.getMonth()]} ${date.getFullYear()}`

export const fmtDate = (iso, withYear = false) => {
  const d = parseISO(iso)
  return `${MONTHS[d.getMonth()]} ${d.getDate()}${withYear ? ', ' + d.getFullYear() : ''} · ${WEEKDAYS[d.getDay()]}`
}

const moneyFmt = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })
const compactFmt = new Intl.NumberFormat('en-IE', { notation: 'compact', maximumFractionDigits: 1 })
export const CURRENCY = '€'
export const money = (v) => moneyFmt.format(v || 0)
export const compact = (v) => `${CURRENCY}${compactFmt.format(v || 0)}`

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

export const sum = (list) => Math.round(list.reduce((t, e) => t + parseFloat(e.amount || 0), 0) * 100) / 100

export const sumBy = (list, key) =>
  list.reduce((acc, e) => {
    acc[e[key]] = Math.round(((acc[e[key]] || 0) + parseFloat(e.amount || 0)) * 100) / 100
    return acc
  }, {})
