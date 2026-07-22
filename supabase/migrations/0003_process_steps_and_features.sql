-- 0003 — process_steps and features
--
-- ProcessSteps and FeaturesList are declared section types in
-- src/types/template.ts but had nothing to render: no table, no column, nothing
-- in TemplateConfig. Both are per-business marketing content the client should
-- be able to edit, so both get a table, following the one-table-per-content-type
-- style the rest of the schema uses.
--
-- PricingTable deliberately gets no table — it renders `services`, which
-- already carry price, duration and the featured flag.
--
-- Safe to run more than once: CREATE TABLE IF NOT EXISTS, and DROP POLICY
-- IF EXISTS before each CREATE POLICY (Postgres has no CREATE POLICY IF NOT
-- EXISTS). No data is read, written or dropped.
--
-- Run this in the Supabase SQL Editor. New projects get it from schema.sql
-- + policies.sql.


-- ============ PROCESS STEPS ============
-- "How it works": 1. Get in touch  2. We visit  3. You approve the quote
CREATE TABLE IF NOT EXISTS process_steps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ FEATURES ============
-- "Why choose us": fully insured, 24-hour response, no call-out charge.
CREATE TABLE IF NOT EXISTS features (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  -- Name of a curated icon, not an arbitrary lucide export. The component maps
  -- it through a small allowlist and falls back to a check mark, so a typo or a
  -- renamed upstream icon degrades instead of crashing.
  icon TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ RLS ============
-- Public SELECT, authenticated full CRUD — same as every other content table.
ALTER TABLE process_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE features      ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public read process_steps" ON process_steps;
CREATE POLICY "public read process_steps" ON process_steps
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "auth all process_steps" ON process_steps;
CREATE POLICY "auth all process_steps" ON process_steps FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "public read features" ON features;
CREATE POLICY "public read features" ON features
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "auth all features" ON features;
CREATE POLICY "auth all features" ON features FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
