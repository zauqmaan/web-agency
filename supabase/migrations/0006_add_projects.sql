-- 0006 — projects (portfolio)
--
-- Distinct from `gallery`, which is a wall of images with no story attached.
-- A project is one piece of work with its own detail page: who it was for,
-- where, when, which services it used, and a link out to the finished thing.
--
-- Shape follows `services` — same slug/is_published/sort_order conventions,
-- same UNIQUE (business_id, slug) so /projects/[slug] resolves — because the
-- dashboard and the public routes reuse that module's patterns wholesale.
--
-- Two JSONB columns, both deliberate:
--
--   images       [{ url, alt }] — a project's photo set belongs to the project
--                row and saves atomically with the rest of the form. A child
--                table would mean a second CRUD surface in the modal for no
--                gain, since nothing else ever queries these images
--                independently. alt is stored per image because CLAUDE.md §6
--                requires real alt text on every image. Same JSONB-with-a-
--                typed-interface approach as business.working_hours.
--
--   service_ids  ["uuid", ...] — which services this project used. Not a join
--                table: one business per deployment (CLAUDE.md §1) means no
--                cross-tenant concern, and the form stays a single row write.
--                The trade-off is no FK cascade, so a deleted service leaves a
--                stale id behind; the renderer resolves ids against the live
--                services list and silently drops anything missing, which is
--                the same outcome a cascade would produce.
--
-- completed_on is DATE, not TIMESTAMPTZ: "finished in March" has no meaningful
-- time-of-day, and a timestamp would drag timezone shifts into a date the
-- client typed.
--
-- Safe to run more than once: CREATE TABLE/INDEX IF NOT EXISTS, DROP TRIGGER
-- IF EXISTS and DROP POLICY IF EXISTS before each CREATE (Postgres has neither
-- CREATE TRIGGER nor CREATE POLICY IF NOT EXISTS). No data is read, written or
-- dropped.
--
-- Run this in the Supabase SQL Editor. New projects get it from schema.sql +
-- triggers.sql + policies.sql.


-- ============ PROJECTS ============
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  category TEXT,
  client_name TEXT,                                -- "client" is a reserved-ish
                                                   -- word in enough tools to be
                                                   -- worth avoiding
  location TEXT,
  completed_on DATE,
  description TEXT,                                -- card summary
  long_description TEXT,                           -- detail page body
  cover_image_url TEXT,                            -- guaranteed card thumbnail
  cover_image_alt TEXT,
  images JSONB,                                    -- [{ url, alt }]
  service_ids JSONB,                               -- ["uuid", ...]
  project_url TEXT,                                -- link out to the live work
  is_published BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (business_id, slug)                       -- scoped, not globally unique
);

CREATE INDEX IF NOT EXISTS idx_projects_business ON projects(business_id, sort_order);


-- ============ updated_at TRIGGER ============
-- Reuses set_updated_at(), already defined in triggers.sql.
DROP TRIGGER IF EXISTS trg_projects_updated ON projects;
CREATE TRIGGER trg_projects_updated BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- ============ RLS ============
-- Public SELECT gated on is_published, authenticated full CRUD — same as
-- services and posts. The public site reads with the anon key (see
-- getBusinessData in src/lib/supabase/server.ts), so this is what actually
-- keeps a draft project off the live site.
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public read projects" ON projects;
CREATE POLICY "public read projects" ON projects
  FOR SELECT USING (is_published = true);

DROP POLICY IF EXISTS "auth all projects" ON projects;
CREATE POLICY "auth all projects" ON projects FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
