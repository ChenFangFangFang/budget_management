-- Supabase Database Schema for Shared Expense Tracker
-- For an existing database, run supabase-migration.sql instead of this file.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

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

-- Create expenses table
CREATE TABLE IF NOT EXISTS expenses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    amount DECIMAL(10, 2) NOT NULL,
    spender VARCHAR(50) NOT NULL CHECK (spender IN ('Wang', 'Chen')),
    tag expense_tag NOT NULL DEFAULT 'Daily Living',
    scenario expense_scenario NOT NULL,
    comment TEXT NOT NULL DEFAULT '',
    expense_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('UTC', NOW())
);

-- Existing-database compatibility. These statements are safe if the table is already migrated.
ALTER TABLE expenses
  ADD COLUMN IF NOT EXISTS tag expense_tag;

ALTER TABLE expenses
  ADD COLUMN IF NOT EXISTS comment TEXT NOT NULL DEFAULT '';

ALTER TABLE expenses
  ALTER COLUMN tag SET DEFAULT 'Daily Living';

UPDATE expenses
SET tag = 'Daily Living'
WHERE tag IS NULL;

ALTER TABLE expenses
  ALTER COLUMN tag SET NOT NULL;

-- Create settings table for budget configuration
CREATE TABLE IF NOT EXISTS settings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,
    value TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Insert default budget setting (Daily Living, EUR)
INSERT INTO settings (key, value)
VALUES ('monthly_budget', '1000')
ON CONFLICT (key) DO NOTHING;

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(expense_date);
CREATE INDEX IF NOT EXISTS idx_expenses_spender ON expenses(spender);
CREATE INDEX IF NOT EXISTS idx_expenses_tag ON expenses(tag);
CREATE INDEX IF NOT EXISTS idx_expenses_scenario ON expenses(scenario);

-- Disable Row Level Security for the app's current authentication model
ALTER TABLE expenses DISABLE ROW LEVEL SECURITY;
ALTER TABLE settings DISABLE ROW LEVEL SECURITY;

-- Keep updated_at timestamps current
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc', NOW());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'update_expenses_updated_at'
      AND tgrelid = 'public.expenses'::regclass
  ) THEN
    CREATE TRIGGER update_expenses_updated_at
      BEFORE UPDATE ON expenses
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'update_settings_updated_at'
      AND tgrelid = 'public.settings'::regclass
  ) THEN
    CREATE TRIGGER update_settings_updated_at
      BEFORE UPDATE ON settings
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;
