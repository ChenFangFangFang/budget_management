// Reference data & the single active theme (Birch) for Family Ledger.
// Values for `tag` and `scenario` match the Supabase enums exactly.

export const THEME = {
  name: 'Birch',
  font: 'DM Sans',
  brand: { DEFAULT: '#8B6B4E', dark: '#6F543D', light: '#F1EAE1' },
  neutral: {
    50: '#F8F5F0',
    100: '#F0EBE3',
    200: '#E3DCD1',
    300: '#CFC5B7',
    400: '#A89D8E',
    500: '#7E7467',
    600: '#645B50',
    700: '#4C453D',
    800: '#34302A',
    900: '#24211D',
  },
  accent: '#7C98A6',
  danger: '#C0645A',
  image: 'photo-1513694203232-719a280e022f',
  imageUrl: (w = 1200) => `https://images.unsplash.com/photo-1513694203232-719a280e022f?w=${w}&auto=format&fit=crop`,
}

// Muted, Nordic-friendly chart palette; first colour follows the theme.
export const PALETTE = [
  THEME.brand.DEFAULT,
  '#C48F6A',
  '#8FA68E',
  '#7A8FA8',
  '#C9A66B',
  '#9A7F95',
  '#6E8B7A',
  '#B5826E',
  '#5B7C8D',
  '#A3A9AE',
]

export const TAGS = [
  { id: 'Daily Living', name: 'Daily Living', icon: 'fa-basket-shopping', defaultScenario: 'Supermarket', color: '#8B6B4E', soft: 'bg-tag-daily/10 text-tag-daily', bar: 'bg-tag-daily' },
  { id: 'Travel', name: 'Travel', icon: 'fa-plane-departure', defaultScenario: 'Accommodation', color: '#7C98A6', soft: 'bg-tag-travel/10 text-tag-travel', bar: 'bg-tag-travel' },
  { id: 'Big Purchase', name: 'Big Purchase', icon: 'fa-couch', defaultScenario: 'Shopping', color: '#C8A46A', soft: 'bg-tag-large/10 text-tag-large', bar: 'bg-tag-large' },
  { id: 'Housing', name: 'Housing', icon: 'fa-house-chimney', defaultScenario: 'Housing & Utilities', color: '#6E7F67', soft: 'bg-tag-house/10 text-tag-house', bar: 'bg-tag-house' },
]

export const SPENDERS = [
  { id: 'Wang', color: '#8B6B4E', avatar: '/bubu.jpg' },
  { id: 'Chen', color: '#7C98A6', avatar: '/yier.jpg' },
]

export const SCENARIOS = [
  { id: 'Supermarket', name: 'Supermarket', icon: 'fa-cart-shopping' },
  { id: 'Dining Out', name: 'Dining Out', icon: 'fa-mug-hot' },
  { id: 'Takeaway', name: 'Takeaway', icon: 'fa-mug-hot' },
  { id: 'Transportation', name: 'Transportation', icon: 'fa-train-subway' },
  { id: 'Housing & Utilities', name: 'Housing & Utilities', icon: 'fa-bolt' },
  { id: 'Shopping', name: 'Shopping', icon: 'fa-bag-shopping' },
  { id: 'Healthcare', name: 'Healthcare', icon: 'fa-briefcase-medical' },
  { id: 'Entertainment', name: 'Entertainment', icon: 'fa-ticket' },
  { id: 'Education', name: 'Education', icon: 'fa-book-open' },
  { id: 'Accommodation', name: 'Accommodation', icon: 'fa-bed' },
  { id: 'Other', name: 'Other', icon: 'fa-ellipsis' },
].map((s, i) => ({ ...s, color: PALETTE[i] }))

export const DEFAULT_BUDGET = 1000
export const BUDGET_PRESETS = [1000, 1500, 2000, 3000]

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const findOr = (list, id, fallback) => list.find((x) => x.id === id) || { ...fallback, id, name: id }
export const tagOf = (id) =>
  findOr(TAGS, id, { icon: 'fa-tag', color: '#94A3B8', soft: 'bg-slate-100 text-slate-600', bar: 'bg-slate-400' })
export const scenarioOf = (id) => findOr(SCENARIOS, id, { icon: 'fa-ellipsis', color: '#94A3B8' })
export const spenderOf = (id) => findOr(SPENDERS, id, { color: '#94A3B8', avatar: '' })
