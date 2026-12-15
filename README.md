# Shared Expense Tracker PWA

A mobile-first Progressive Web App for tracking shared expenses between two users (User A and User B).

## Features

- 🔐 **PIN Authentication** - Simple 4-digit PIN to restrict access
- 📝 **Expense Entry** - Quick form to add expenses with amount, tag, spender, scenario, date and an optional comment
- 🏠 **Home** - Daily Living monthly budget card (EUR) with edit sheet, add-expense form, spending by spender and by scenario
- 📊 **Statistics** - Year switcher, yearly total, breakdown by 4 tags, monthly Daily Living trend against the budget, and insights
- 🧾 **Details** - Filter by tag and date range, paginated list (10 per page), delete with confirmation
- 🔄 **Real-time Sync** - Expenses and budget sync automatically across multiple devices via Supabase
- 📱 **PWA Ready** - Install on iOS Safari via "Add to Home Screen"
- 🎨 **Birch theme** - Nordic palette with DM Sans, ported from `prototype/`

## Tech Stack

- **Frontend**: React 18 + Vite + React Router (HashRouter)
- **Styling**: Tailwind CSS (Birch theme), FontAwesome 6, DM Sans (self-hosted via @fontsource)
- **Database**: Supabase (Free Tier)
- **Charts**: Chart.js (same charts as the prototype)
- **Deployment**: Vercel or Netlify (Free Tier)

## Project Structure

```
├── prototype/                  # Design reference (not part of the build)
├── public/
│   ├── bubu.jpg                # Wang avatar
│   ├── yier.jpg                # Chen avatar
│   ├── apple-touch-icon.png
│   ├── pwa-192x192.png
│   └── pwa-512x512.png
├── src/
│   ├── components/
│   │   ├── charts/ChartCanvas.jsx
│   │   ├── details/{Filters,RecordsTable,RecordsList,Pagination,recordParts}.jsx
│   │   ├── home/{BudgetCard,AddExpenseForm,SpenderChart,ScenarioChart}.jsx
│   │   ├── layout/AppShell.jsx
│   │   ├── statistics/{YearTotalCard,TagCards,MonthlyTrendCard}.jsx
│   │   └── PinScreen.jsx
│   ├── context/{DataContext,ToastContext,ConfirmContext}.jsx
│   ├── hooks/{usePinAuth,useExpenses,useBudget}.js
│   ├── lib/{supabase,supabaseClient,constants,format,chart}.js
│   ├── pages/{HomePage,StatisticsPage,DetailsPage}.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── supabase-schema.sql
├── supabase-migration.sql
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Go to [Supabase](https://supabase.com) and create a free account
2. Create a new project
3. Go to SQL Editor and run the contents of `supabase-schema.sql`
4. Go to Settings → API and copy:
   - Project URL
   - anon/public key

### 3. Configure Environment

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_DEFAULT_PIN=1234
```

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Deployment

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Set environment variables in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

5. Redeploy for changes to take effect

### Option 2: Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Deploy:
   ```bash
   netlify deploy --prod --dir=dist
   ```

4. Set environment variables:
   ```bash
   netlify env:set VITE_SUPABASE_URL your-url
   netlify env:set VITE_SUPABASE_ANON_KEY your-key
   ```

### Option 3: Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload the `dist` folder to any static hosting service

## iOS Safari Installation

1. Open the app in Safari on iOS
2. Tap the Share button (square with arrow)
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add" in the top right corner

The app will now appear on your home screen and work like a native app.

## Usage

### Default PIN
- Default PIN: `1234` (or set via `VITE_DEFAULT_PIN`)
- You can change the PIN from the login screen

### Adding Expenses
1. Enter the amount (EUR)
2. Pick a tag (`Daily Living`, `Travel`, `Big Purchase`, `Housing`) — the scenario defaults to the matching one
3. Select who paid (`Wang` or `Chen`)
4. Choose the scenario and the date
5. Optionally add a comment (max 100 characters)
6. Tap "Save expense"

### Budget Management
1. The budget card tracks **Daily Living** spending for the current calendar month
2. Tap "Edit budget" to change the monthly budget (default €1,000)
3. The card shows remaining amount, % used, status (On track / Watch out / Over budget), days left and per-day allowance

## Database Schema

The app uses the following Supabase tables:

### expenses
- `id` (UUID, primary key)
- `amount` (DECIMAL)
- `spender` (VARCHAR: `Wang` or `Chen`)
- `tag` (ENUM: `Daily Living`, `Travel`, `Big Purchase`, `Housing`)
- `scenario` (ENUM: `Supermarket`, `Dining Out`, `Takeaway`, `Transportation`, `Housing & Utilities`, `Shopping`, `Healthcare`, `Entertainment`, `Education`, `Accommodation`, `Other`)
- `comment` (TEXT, default `''`, max 100 characters in the UI)
- `expense_date` (DATE)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

For an existing database, run `supabase-migration.sql` in the Supabase SQL Editor. It adds the `tag` column, maps historical scenarios, and normalizes every existing row. Use `supabase-schema.sql` only for fresh installations or to inspect the final schema definition.

### settings
- `id` (UUID, primary key)
- `key` (VARCHAR, unique)
- `value` (TEXT)
- `updated_at` (TIMESTAMP)

## License

MIT
