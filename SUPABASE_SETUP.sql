-- ===========================================
-- INSTAFIX HOME - SUPABASE DATABASE SETUP
-- ===========================================
-- Run this SQL in your Supabase SQL Editor:
-- 1. Go to your Supabase project dashboard
-- 2. Click on "SQL Editor" in the sidebar
-- 3. Click "New Query"
-- 4. Paste this entire script and click "Run"
-- ===========================================

-- Drop table if exists (only use this if you want to reset)
-- DROP TABLE IF EXISTS leads;

-- Create the leads table
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  "tvModel" TEXT NOT NULL,
  issue TEXT NOT NULL,
  location TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'done')),
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since we're using simple password auth)
-- Allow anyone to read leads
CREATE POLICY "Allow public read" ON leads FOR SELECT USING (true);

-- Allow anyone to insert leads (for the booking form)
CREATE POLICY "Allow public insert" ON leads FOR INSERT WITH CHECK (true);

-- Allow anyone to update leads (for status toggle)
CREATE POLICY "Allow public update" ON leads FOR UPDATE USING (true);

-- Allow anyone to delete leads
CREATE POLICY "Allow public delete" ON leads FOR DELETE USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads("createdAt" DESC);

-- Auto-update timestamp trigger function
CREATE OR REPLACE FUNCTION update_leads_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW."updatedAt" = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop trigger if exists and create new one
DROP TRIGGER IF EXISTS update_leads_timestamp ON leads;
CREATE TRIGGER update_leads_timestamp
  BEFORE UPDATE ON leads
  FOR EACH ROW
  EXECUTE FUNCTION update_leads_timestamp();

-- ===========================================
-- SUCCESS! Your database is ready.
-- ===========================================
-- Now make sure to:
-- 1. Get your Anon Key from Settings → API
--    (It starts with "eyJ..." - it's a JWT token)
-- 2. Update your .env file with the correct key
-- 3. Restart your server
-- ===========================================
