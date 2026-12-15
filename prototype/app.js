/*!
 * Family Ledger – shared prototype runtime.
 * Nordic theme engine, data layer (localStorage), iOS-style app shell and UI helpers.
 * Every screen loads this file right after Tailwind CDN (and Chart.js where charts are used).
 */
(function (global) {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Nordic themes                                                       */
  /* Pages only use semantic classes (brand-*, slate-* = neutrals,       */
  /* red-* / amber-* = status, tag-*), so a theme only swaps the palette. */
  /* ------------------------------------------------------------------ */
  const scale = (hex) => Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((k, i) => [k, hex[i]]));
  const THEMES = {
    fjord: {
      name: 'Fjord',
      tagline: 'Cool sea-grey and slate blue with clean Inter type. Calm and airy.',
      font: 'Inter',
      brand: { DEFAULT: '#3F5F6E', dark: '#2E4753', light: '#E6EDF0' },
      neutral: scale(['#F5F7F8', '#ECEFF1', '#DDE2E5', '#C3CBD0', '#95A1A8', '#6B7880', '#525E66', '#3E4950', '#2A3338', '#1C2327']),
      tags: { daily: '#3F5F6E', travel: '#7FA3B5', large: '#C9A66B', house: '#8C7B9E' },
      accent: '#C48F7A',
      image: 'photo-1506905925346-21bda4d32df4',
    },
    birch: {
      name: 'Birch',
      tagline: 'Warm sand, oak and linen with soft DM Sans type. Cosy, like hygge.',
      font: 'DM Sans',
      brand: { DEFAULT: '#8B6B4E', dark: '#6F543D', light: '#F1EAE1' },
      neutral: scale(['#F8F5F0', '#F0EBE3', '#E3DCD1', '#CFC5B7', '#A89D8E', '#7E7467', '#645B50', '#4C453D', '#34302A', '#24211D']),
      tags: { daily: '#8B6B4E', travel: '#7C98A6', large: '#C8A46A', house: '#6E7F67' },
      accent: '#7C98A6',
      image: 'photo-1513694203232-719a280e022f',
    },
    moss: {
      name: 'Moss',
      tagline: 'Sage, lichen and forest green with rounded Manrope type. Natural and grounded.',
      font: 'Manrope',
      brand: { DEFAULT: '#5B6F55', dark: '#46573F', light: '#E8EDE4' },
      neutral: scale(['#F6F7F3', '#EDEFE8', '#DEE1D7', '#C7CBBD', '#9CA191', '#73786A', '#5A5E52', '#44483E', '#2F322B', '#20221D']),
      tags: { daily: '#5B6F55', travel: '#7D9AA8', large: '#C49A6C', house: '#9A7F95' },
      accent: '#C49A6C',
      image: 'photo-1441974231531-c6227db76b6e',
    },
  };
  const THEME_KEY = 'family-ledger.theme';
  const DEFAULT_THEME = 'fjord';
  const themeId = (() => {
    const fromUrl = new URLSearchParams(global.location.search).get('theme');
    if (THEMES[fromUrl]) return fromUrl;
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (THEMES[saved]) return saved;
    } catch { /* storage unavailable */ }
    return DEFAULT_THEME;
  })();
  const theme = { id: themeId, ...THEMES[themeId] };
  theme.danger = '#C0645A';
  theme.imageUrl = (w) => `https://images.unsplash.com/${theme.image}?w=${w}&auto=format&fit=crop`;

  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(theme.font)}:wght@400;500;600;700&display=swap`;
  document.head.appendChild(fontLink);

  if (global.tailwind) {
    global.tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: theme.brand,
            slate: theme.neutral,
            tag: theme.tags,
            red: scale(['#FBEFEC', '#F5DCD6', '#EEC2B8', '#E8A89C', '#D9897B', '#C0645A', '#A55247', '#8A4239', '#6E352E', '#522822']),
            amber: scale(['#FBF5E9', '#F6EBD2', '#F0DDB1', '#E9CB8E', '#DDB56A', '#C99A45', '#AD8136', '#8E6A2A', '#6F5221', '#523C18']),
          },
          fontFamily: {
            sans: [`"${theme.font}"`, '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
          },
        },
      },
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-image]').forEach((img) => (img.src = theme.imageUrl(img.dataset.themeImage || 1200)));
  });

  /* ------------------------------------------------------------------ */
  /* Reference data                                                      */
  /* ------------------------------------------------------------------ */
  const TAGS = [
    { id: 'daily', name: 'Daily Living', icon: 'fa-basket-shopping', defaultScenario: 'supermarket' },
    { id: 'travel', name: 'Travel', icon: 'fa-plane-departure', defaultScenario: 'accommodation' },
    { id: 'large', name: 'Big Purchase', icon: 'fa-couch', defaultScenario: 'shopping' },
    { id: 'house', name: 'Housing', icon: 'fa-house-chimney', defaultScenario: 'utilities' },
  ].map((t) => ({ ...t, color: theme.tags[t.id], soft: `bg-tag-${t.id}/10 text-tag-${t.id}`, bar: `bg-tag-${t.id}` }));

  const SPENDERS = [
    { id: 'Wang', color: theme.brand.DEFAULT, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&auto=format' },
    { id: 'Chen', color: theme.accent, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&auto=format' },
  ];

  // Muted, Nordic-friendly chart palette; first colour follows the theme.
  const PALETTE = [theme.brand.DEFAULT, '#C48F6A', '#8FA68E', '#7A8FA8', '#C9A66B', '#9A7F95', '#6E8B7A', '#B5826E', '#5B7C8D', '#A3A9AE'];
  const SCENARIOS = [
    { id: 'supermarket', name: 'Supermarket', icon: 'fa-cart-shopping' },
    { id: 'dining', name: 'Dining Out', icon: 'fa-mug-hot' },
    { id: 'takeaway', name: 'Takeaway', icon: 'fa-mug-hot' },
    { id: 'transport', name: 'Transportation', icon: 'fa-train-subway' },
    { id: 'utilities', name: 'Housing & Utilities', icon: 'fa-bolt' },
    { id: 'shopping', name: 'Shopping', icon: 'fa-bag-shopping' },
    { id: 'health', name: 'Healthcare', icon: 'fa-briefcase-medical' },
    { id: 'entertainment', name: 'Entertainment', icon: 'fa-ticket' },
    { id: 'education', name: 'Education', icon: 'fa-book-open' },
    { id: 'accommodation', name: 'Accommodation', icon: 'fa-bed' },
    { id: 'other', name: 'Other', icon: 'fa-ellipsis' },
  ].map((s, i) => ({ ...s, color: PALETTE[i] }));

  const DEFAULT_BUDGET = 1500;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const findOr = (list, id, fallback) => list.find((x) => x.id === id) || { ...fallback, id, name: id };
  const tagOf = (id) => findOr(TAGS, id, { icon: 'fa-tag', color: '#94A3B8', soft: 'bg-slate-100 text-slate-600', bar: 'bg-slate-400' });
  const scenarioOf = (id) => findOr(SCENARIOS, id, { icon: 'fa-ellipsis', color: '#94A3B8' });
  const spenderOf = (id) => findOr(SPENDERS, id, { color: '#94A3B8', avatar: '' });

  /* ------------------------------------------------------------------ */
  /* Formatting & dates                                                  */
  /* ------------------------------------------------------------------ */
  const pad = (n) => String(n).padStart(2, '0');
  const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseISO = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  const monthRange = (date = new Date()) => {
    const y = date.getFullYear();
    const m = date.getMonth();
    return { start: toISO(new Date(y, m, 1)), end: toISO(new Date(y, m + 1, 0)) };
  };
  const monthLabel = (date = new Date()) => `${MONTHS_LONG[date.getMonth()]} ${date.getFullYear()}`;
  const fmtDate = (iso, withYear = false) => {
    const d = parseISO(iso);
    return `${MONTHS[d.getMonth()]} ${d.getDate()}${withYear ? ', ' + d.getFullYear() : ''} · ${WEEKDAYS[d.getDay()]}`;
  };

  const moneyFmt = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });
  const compactFmt = new Intl.NumberFormat('en-IE', { notation: 'compact', maximumFractionDigits: 1 });
  const CURRENCY = '€';
  const money = (v) => moneyFmt.format(v || 0);
  const compact = (v) => `${CURRENCY}${compactFmt.format(v || 0)}`;

  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const sum = (list) => Math.round(list.reduce((t, e) => t + e.amount, 0) * 100) / 100;
  const sumBy = (list, key) =>
    list.reduce((acc, e) => {
      acc[e[key]] = Math.round(((acc[e[key]] || 0) + e.amount) * 100) / 100;
      return acc;
    }, {});

  /* ------------------------------------------------------------------ */
  /* Storage                                                             */
  /* ------------------------------------------------------------------ */
  // v2: amounts are in EUR (v1 demo data was CNY and is ignored).
  const KEYS = { expenses: 'family-ledger.expenses.v2', budget: 'family-ledger.budget.v2' };
  const memory = {};
  const storage = {
    get(k) {
      try { return localStorage.getItem(k); } catch { return memory[k] ?? null; }
    },
    set(k, v) {
      try { localStorage.setItem(k, v); } catch { memory[k] = v; }
    },
    remove(k) {
      try { localStorage.removeItem(k); } catch { delete memory[k]; }
    },
  };

  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  // Deterministic PRNG so the demo dataset looks the same on every first load.
  function prng(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seedData() {
    const r = prng(20261130);
    const today = new Date();
    const y = today.getFullYear();
    const pick = (a) => a[Math.floor(r() * a.length)];
    const amt = (min, max) => Math.round((min + r() * (max - min)) * 100) / 100;
    const list = [];
    const add = (tag, scenario, amount, spender, date, comment) =>
      list.push({ id: uid() + list.length, tag, scenario, amount, spender, date, comment, createdAt: list.length });

    const daily = [
      ['supermarket', 12, 95, ['Weekly groceries', 'Fruit & vegetables', 'Bakery', 'Snacks and drinks', 'Breakfast supplies']],
      ['dining', 9, 70, ['Dinner out', 'Lunch with colleagues', 'Coffee & cinnamon buns', 'Weekend brunch', 'Takeaway']],
      ['transport', 2.5, 25, ['Travel card top-up', 'Taxi home', 'Fuel', 'Parking']],
      ['shopping', 15, 140, ['Online order', 'New sneakers', 'Household supplies', 'Skincare']],
      ['entertainment', 10, 60, ['Cinema tickets', 'Concert', 'Streaming subscription', 'Board game cafe']],
      ['health', 8, 90, ['Pharmacy', 'Dentist', 'Vitamins']],
      ['utilities', 20, 110, ['Electricity bill', 'Water', 'Mobile & broadband']],
    ];
    const trips = {
      1: ['Ski week in Lapland', 3],
      4: ['Weekend in Copenhagen', 2],
      6: ['Summer cottage in the archipelago', 4],
      9: ['Autumn trip to Lisbon', 3],
    };
    const large = { 2: ['New laptop', 1450], 7: ['Washing machine', 650], 10: ['Living-room sofa', 1200] };

    for (let m = 0; m <= today.getMonth(); m++) {
      const last = m === today.getMonth() ? today.getDate() : new Date(y, m + 1, 0).getDate();
      const day = () => toISO(new Date(y, m, 1 + Math.floor(r() * last)));

      for (let i = 0, n = Math.round(last * 0.85); i < n; i++) {
        const p = r() < 0.35 ? daily[0] : pick(daily);
        add('daily', p[0], amt(p[1], p[2]), pick(SPENDERS).id, day(), pick(p[3]));
      }
      add('house', 'utilities', 1250, 'Wang', toISO(new Date(y, m, 1)), 'Monthly rent');
      if (m % 3 === 0) add('house', 'utilities', amt(90, 140), 'Chen', day(), 'Home insurance');
      if (trips[m]) {
        const [name, nights] = trips[m];
        add('travel', 'transport', amt(250, 600), 'Wang', day(), `${name} – flights`);
        add('travel', 'accommodation', Math.round(amt(90, 160) * nights * 100) / 100, 'Chen', day(), `${name} – stay`);
        add('travel', 'dining', amt(120, 350), pick(SPENDERS).id, day(), `${name} – food`);
      }
      if (large[m]) add('large', 'shopping', large[m][1], pick(SPENDERS).id, day(), large[m][0]);
    }
    return list;
  }

  const listeners = new Set();
  const emit = () => listeners.forEach((fn) => fn());

  const store = {
    all() {
      const raw = storage.get(KEYS.expenses);
      if (raw) {
        try { return JSON.parse(raw); } catch { /* fall through and reseed */ }
      }
      const seeded = seedData();
      storage.set(KEYS.expenses, JSON.stringify(seeded));
      return seeded;
    },
    saveAll(list) {
      storage.set(KEYS.expenses, JSON.stringify(list));
      emit();
    },
    add(expense) {
      const list = this.all();
      const item = { ...expense, id: uid(), createdAt: Date.now() };
      list.push(item);
      this.saveAll(list);
      return item;
    },
    remove(id) {
      this.saveAll(this.all().filter((e) => e.id !== id));
    },
    /** Filter by inclusive ISO date range and tag; newest first. */
    query({ from, to, tag } = {}) {
      return this.all()
        .filter((e) => (!from || e.date >= from) && (!to || e.date <= to) && (!tag || tag === 'all' || e.tag === tag))
        .sort((a, b) => b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0));
    },
    getBudget() {
      const v = Number(storage.get(KEYS.budget));
      return v > 0 ? v : DEFAULT_BUDGET;
    },
    setBudget(v) {
      storage.set(KEYS.budget, String(v));
      emit();
    },
    reset() {
      storage.remove(KEYS.expenses);
      storage.remove(KEYS.budget);
      emit();
    },
  };

  // Keep every open screen (e.g. all iframes in index.html) in sync.
  global.addEventListener('storage', (e) => {
    if (!e.key || Object.values(KEYS).includes(e.key)) emit();
  });

  /* ------------------------------------------------------------------ */
  /* App shell                                                           */
  /* ------------------------------------------------------------------ */
  const NAV = [
    { id: 'home', label: 'Home', href: 'main.html', icon: 'fa-wallet' },
    { id: 'stats', label: 'Statistics', href: 'statistics.html', icon: 'fa-chart-pie' },
    { id: 'details', label: 'Details', href: 'details.html', icon: 'fa-receipt' },
  ];

  function mountShell({ page, title }) {
    const mobile = document.getElementById('mobile-header');
    const desktop = document.getElementById('desktop-header');
    const tabbar = document.getElementById('tab-bar');

    if (mobile) {
      mobile.innerHTML = `
        <div class="h-[54px] px-8 pt-1 flex items-center justify-between text-[15px] font-semibold text-slate-900">
          <span data-clock>9:41</span>
          <span class="flex items-center gap-1.5 text-[13px]" aria-hidden="true">
            <i class="fa-solid fa-signal"></i><i class="fa-solid fa-wifi"></i><i class="fa-solid fa-battery-three-quarters text-base"></i>
          </span>
        </div>
        <div class="relative h-11 flex items-center justify-center">
          <h1 class="text-[17px] font-semibold text-slate-900">${esc(title)}</h1>
        </div>`;
    }

    if (desktop) {
      desktop.innerHTML = `
        <div class="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
          <a href="main.html" class="flex items-center gap-2.5 font-semibold text-slate-900">
            <span class="w-9 h-9 rounded-xl bg-brand text-white grid place-items-center shadow-sm shadow-brand/20"><i class="fa-solid fa-wallet"></i></span>
            Family Ledger
          </a>
          <nav class="flex items-center gap-1 rounded-xl bg-slate-100 p-1" aria-label="Main">
            ${NAV.map((n) => `
              <a href="${n.href}" ${n.id === page ? 'aria-current="page"' : ''}
                 class="flex items-center gap-2 h-9 px-4 rounded-lg text-sm font-medium transition ${n.id === page ? 'bg-white text-brand-dark shadow-sm' : 'text-slate-500 hover:text-slate-900'}">
                <i class="fa-solid ${n.icon}"></i>${n.label}
              </a>`).join('')}
          </nav>
          <div class="flex items-center gap-3">
            <div class="flex -space-x-2">
              ${SPENDERS.map((s) => `<img src="${s.avatar}" alt="${s.id}" title="${s.id}" class="w-8 h-8 rounded-full object-cover ring-2 ring-white">`).join('')}
            </div>
            <span class="text-sm text-slate-500">Wang &amp; Chen</span>
          </div>
        </div>`;
    }

    if (tabbar) {
      tabbar.innerHTML = `
        <div class="grid grid-cols-3 h-14">
          ${NAV.map((n) => `
            <a href="${n.href}" ${n.id === page ? 'aria-current="page"' : ''}
               class="flex flex-col items-center justify-center gap-1 text-[11px] ${n.id === page ? 'text-brand font-medium' : 'text-slate-400'}">
              <i class="fa-solid ${n.icon} text-xl"></i>${n.label}
            </a>`).join('')}
        </div>
        <div class="h-5"></div>`;
    }

    const tick = () => {
      const d = new Date();
      document.querySelectorAll('[data-clock]').forEach((el) => (el.textContent = `${d.getHours()}:${pad(d.getMinutes())}`));
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ------------------------------------------------------------------ */
  /* UI helpers                                                          */
  /* ------------------------------------------------------------------ */
  function toast(message, type = 'success') {
    const el = document.createElement('div');
    el.setAttribute('role', 'status');
    el.className =
      'fixed left-1/2 top-28 md:top-20 z-[60] -translate-x-1/2 flex items-center gap-2 rounded-xl bg-slate-900/90 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 opacity-0 -translate-y-2';
    const icon = type === 'error' ? 'fa-circle-exclamation text-red-400' : 'fa-circle-check text-brand';
    el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${esc(message)}</span>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.remove('opacity-0', '-translate-y-2'));
    setTimeout(() => {
      el.classList.add('opacity-0');
      setTimeout(() => el.remove(), 300);
    }, 2200);
  }

  /** Resolves true when confirmed. `message` may contain trusted HTML – escape user data before passing it. */
  function confirmDialog({ title, message, confirmText = 'Confirm', cancelText = 'Cancel', danger = false }) {
    return new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40';
      wrap.innerHTML = `
        <div class="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl" role="alertdialog" aria-modal="true" aria-labelledby="cd-title">
          <div class="p-6 text-center">
            <div class="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full text-lg ${danger ? 'bg-red-50 text-red-500' : 'bg-brand-light text-brand'}">
              <i class="fa-solid ${danger ? 'fa-trash-can' : 'fa-circle-question'}"></i>
            </div>
            <h3 id="cd-title" class="font-semibold text-slate-900">${esc(title)}</h3>
            <p class="mt-1.5 text-sm text-slate-500">${message}</p>
          </div>
          <div class="grid grid-cols-2 border-t border-slate-100">
            <button type="button" data-act="cancel" class="h-12 font-medium text-slate-600 hover:bg-slate-50">${esc(cancelText)}</button>
            <button type="button" data-act="ok" class="h-12 border-l border-slate-100 font-semibold hover:bg-slate-50 ${danger ? 'text-red-500' : 'text-brand'}">${esc(confirmText)}</button>
          </div>
        </div>`;
      const close = (value) => {
        document.removeEventListener('keydown', onKey);
        wrap.remove();
        resolve(value);
      };
      const onKey = (e) => e.key === 'Escape' && close(false);
      wrap.addEventListener('click', (e) => {
        if (e.target === wrap) return close(false);
        const act = e.target.closest('[data-act]')?.dataset.act;
        if (act) close(act === 'ok');
      });
      document.addEventListener('keydown', onKey);
      document.body.appendChild(wrap);
      wrap.querySelector('[data-act="ok"]').focus();
    });
  }

  if (global.Chart) {
    Chart.defaults.font.family = `"${theme.font}", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`;
    Chart.defaults.color = theme.neutral[400];
    Chart.defaults.plugins.tooltip.backgroundColor = theme.neutral[900];
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
  }
  const charts = {};
  function chart(canvas, config) {
    charts[canvas.id]?.destroy();
    charts[canvas.id] = new Chart(canvas, config);
    return charts[canvas.id];
  }

  function setTheme(id) {
    if (!THEMES[id]) return;
    try { localStorage.setItem(THEME_KEY, id); } catch { /* storage unavailable */ }
  }

  global.ET = {
    THEMES, theme, setTheme, CURRENCY,
    TAGS, SPENDERS, SCENARIOS, MONTHS, MONTHS_LONG, DEFAULT_BUDGET,
    tagOf, scenarioOf, spenderOf,
    toISO, parseISO, monthRange, monthLabel, fmtDate,
    money, compact, esc, sum, sumBy,
    store,
    onChange: (fn) => listeners.add(fn),
    mountShell, toast, confirm: confirmDialog, chart,
  };
})(window);
