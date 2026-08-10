-- 0004 — posts (blog)
--
-- A blog is per-business marketing content the client should be able to
-- edit, following the one-table-per-content-type style the rest of the
-- schema uses. Content is authored as markdown (plain TEXT, like
-- services.long_description) rather than a rich-text JSONB document — no
-- rich-text editor dependency exists in this repo yet, and TEXT keeps that
-- door open later without a schema change.
--
-- category is a plain TEXT column, not a separate post_categories table —
-- same pattern as services.category / gallery.category. No sort_order:
-- posts always sort by published_at DESC, so the index is on that instead.
-- is_published defaults FALSE (matches `pages`, not `services`) since a post
-- is drafted before it goes live.
--
-- Safe to run more than once: CREATE TABLE/INDEX IF NOT EXISTS, DROP TRIGGER
-- IF EXISTS and DROP POLICY IF EXISTS before each CREATE (Postgres has
-- neither CREATE TRIGGER NOR CREATE POLICY IF NOT EXISTS). No data is read,
-- written or dropped.
--
-- Run this in the Supabase SQL Editor. New projects get it from schema.sql +
-- triggers.sql + policies.sql.


-- ============ POSTS ============
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  excerpt TEXT,
  content TEXT,                                    -- markdown
  cover_image_url TEXT,
  cover_image_alt TEXT,
  category TEXT,
  author_name TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (business_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_posts_business ON posts(business_id, published_at DESC);


-- ============ updated_at TRIGGER ============
-- Reuses set_updated_at(), already defined in triggers.sql.
DROP TRIGGER IF EXISTS trg_posts_updated ON posts;
CREATE TRIGGER trg_posts_updated BEFORE UPDATE ON posts
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- ============ RLS ============
-- Public SELECT gated on is_published, authenticated full CRUD — same as
-- services and pages.
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public read posts" ON posts;
CREATE POLICY "public read posts" ON posts
  FOR SELECT USING (is_published = true);

DROP POLICY IF EXISTS "auth all posts" ON posts;
CREATE POLICY "auth all posts" ON posts FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
