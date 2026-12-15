-- Migration: add expense tags and normalize scenarios
-- Run once in the Supabase SQL Editor before deploying the new app code.

DO $$
BEGIN
  CREATE TYPE expense_tag AS ENUM ('Daily Living', 'Travel', 'Big Purchase', 'Housing');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
  CREATE TYPE expense_scenario AS ENUM (
    'Supermarket',
    'Dining Out',
    'Takeaway',
    'Transportation',
    'Housing & Utilities',
    'Shopping',
    'Healthcare',
    'Entertainment',
    'Education',
    'Accommodation',
    'Other'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Historical data belongs entirely to Daily Living.
ALTER TABLE expenses
  ADD COLUMN IF NOT EXISTS tag TEXT NOT NULL DEFAULT 'Daily Living';

UPDATE expenses
SET tag = 'Daily Living';

ALTER TABLE expenses
  ALTER COLUMN tag DROP DEFAULT;

ALTER TABLE expenses
  ALTER COLUMN tag TYPE expense_tag
  USING tag::expense_tag;

ALTER TABLE expenses
  ALTER COLUMN tag SET DEFAULT 'Daily Living';

-- Map legacy scenarios to the new scenario enum.
-- Any unrecognized historical value is deliberately mapped to Other.
UPDATE expenses
SET scenario = CASE
  WHEN lower(trim(scenario::text)) IN (
    '超市', 'supermarket', 'grocery', 'groceries', 'grocery shopping'
  ) THEN 'Supermarket'
  WHEN lower(trim(scenario::text)) IN (
    '堂食', 'dining out', 'dining', 'restaurant', 'dine in'
  ) THEN 'Dining Out'
  WHEN lower(trim(scenario::text)) IN (
    '外卖', 'takeaway', 'take-out', 'take out', 'delivery'
  ) THEN 'Takeaway'
  WHEN lower(trim(scenario::text)) IN (
    '交通', 'transportation', 'transport', 'travel', 'travel & transport'
  ) THEN 'Transportation'
  WHEN lower(trim(scenario::text)) IN (
    '住房', 'housing & utilities', 'housing', 'utilities', 'utility', 'rent', 'household utilities'
  ) THEN 'Housing & Utilities'
  WHEN lower(trim(scenario::text)) IN (
    '购物', 'shopping', 'purchase', 'purchases'
  ) THEN 'Shopping'
  WHEN lower(trim(scenario::text)) IN (
    'healthcare', 'health', 'medical', 'pharmacy'
  ) THEN 'Healthcare'
  WHEN lower(trim(scenario::text)) IN (
    'entertainment', 'movie', 'cinema', 'concert'
  ) THEN 'Entertainment'
  WHEN lower(trim(scenario::text)) IN (
    'education', 'school', 'tuition', 'course'
  ) THEN 'Education'
  WHEN lower(trim(scenario::text)) IN (
    'accommodation', 'hotel', 'lodging', 'stay'
  ) THEN 'Accommodation'
  ELSE 'Other'
END;

ALTER TABLE expenses
  ALTER COLUMN scenario TYPE expense_scenario
  USING scenario::expense_scenario;

ALTER TABLE expenses
  ALTER COLUMN scenario SET NOT NULL;

CREATE INDEX IF NOT EXISTS idx_expenses_tag ON expenses(tag);
CREATE INDEX IF NOT EXISTS idx_expenses_scenario ON expenses(scenario);

-- Optional free-text note for each expense (shown in the add form and details page).
ALTER TABLE expenses
  ADD COLUMN IF NOT EXISTS comment TEXT NOT NULL DEFAULT '';

-- The budget tracks Daily Living expenses only. New installs default to 1000 EUR;
-- adjust the value to change the default without opening the app.
INSERT INTO settings (key, value)
VALUES ('monthly_budget', '1000')
ON CONFLICT (key) DO NOTHING;
