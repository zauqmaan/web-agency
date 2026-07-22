-- 0002 — about-section image, and a stats table
--
-- Two additions, both needed by sections that had no data source at all:
--   1. business.about_image_url / about_image_alt — same database-first,
--      template-fallback pattern as the hero image in 0001.
--   2. stats — the numbers in a "500+ happy customers" band. These are
--      per-business marketing claims, not derivable from row counts, so they
--      need their own client-editable table.
--
-- Safe to run more than once: every statement is guarded. DROP POLICY IF EXISTS
-- before CREATE POLICY is the idempotent form, since Postgres has no
-- CREATE POLICY IF NOT EXISTS. No data is read, written or dropped.
--
-- Run this in the Supabase SQL Editor on any project created before it existed.
-- New projects get all of this from schema.sql + policies.sql.


-- ============ 1. ABOUT IMAGE ============

ALTER TABLE business
  ADD COLUMN IF NOT EXISTS about_image_url TEXT;

-- NULL alt means decorative and renders alt="" (CLAUDE.md §6).
ALTER TABLE business
  ADD COLUMN IF NOT EXISTS about_image_alt TEXT;


-- ============ 2. STATS ============

CREATE TABLE IF NOT EXISTS stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  -- NUMERIC, not TEXT: the count-up animation has to interpolate it. Anything
  -- non-numeric around the figure goes in prefix/suffix.
  value NUMERIC NOT NULL,
  prefix TEXT,                                     -- '£', '$'
  suffix TEXT,                                     -- '+', '%', 'k'
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Matches every other content table: public SELECT, authenticated full CRUD.
-- ENABLE ROW LEVEL SECURITY is a no-op when already enabled.
ALTER TABLE stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public read stats" ON stats;
CREATE POLICY "public read stats" ON stats
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "auth all stats" ON stats;
CREATE POLICY "auth all stats" ON stats FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
