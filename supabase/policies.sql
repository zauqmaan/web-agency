-- ============================================================================
-- Row Level Security
-- ============================================================================
-- Run after schema.sql and triggers.sql.
--
-- Two reader classes:
--   anon           — the public website. SELECT on published content only.
--   authenticated  — the client in their dashboard. Full CRUD on content.
--
-- Multiple permissive policies on a table are OR-ed together. So a table with
-- both a public SELECT policy and an authenticated FOR ALL policy lets the
-- public read what the public policy allows, and lets a logged-in user read
-- everything — including unpublished rows. That is intended.
-- ============================================================================


-- ============ ENABLE RLS ON EVERY TABLE ============
ALTER TABLE business          ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE services          ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials      ENABLE ROW LEVEL SECURITY;
ALTER TABLE team              ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery           ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects          ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs              ENABLE ROW LEVEL SECURITY;
ALTER TABLE before_afters     ENABLE ROW LEVEL SECURITY;
ALTER TABLE stats             ENABLE ROW LEVEL SECURITY;
ALTER TABLE process_steps     ENABLE ROW LEVEL SECURITY;
ALTER TABLE features          ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_settings      ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages             ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts             ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_submissions  ENABLE ROW LEVEL SECURITY;


-- ============ PUBLIC READ — website content ============
-- Everything the public site renders. services, pages and posts are gated on
-- is_published so drafts never leak.

CREATE POLICY "public read business" ON business
  FOR SELECT USING (true);

CREATE POLICY "public read services" ON services
  FOR SELECT USING (is_published = true);

CREATE POLICY "public read testimonials" ON testimonials
  FOR SELECT USING (true);

CREATE POLICY "public read team" ON team
  FOR SELECT USING (true);

CREATE POLICY "public read gallery" ON gallery
  FOR SELECT USING (true);

CREATE POLICY "public read faqs" ON faqs
  FOR SELECT USING (true);

CREATE POLICY "public read before_afters" ON before_afters
  FOR SELECT USING (true);

CREATE POLICY "public read stats" ON stats
  FOR SELECT USING (true);

CREATE POLICY "public read process_steps" ON process_steps
  FOR SELECT USING (true);

CREATE POLICY "public read features" ON features
  FOR SELECT USING (true);

CREATE POLICY "public read seo_settings" ON seo_settings
  FOR SELECT USING (true);

CREATE POLICY "public read pages" ON pages
  FOR SELECT USING (is_published = true);

CREATE POLICY "public read projects" ON projects
  FOR SELECT USING (is_published = true);

CREATE POLICY "public read posts" ON posts
  FOR SELECT USING (is_published = true);


-- ============ FORM SUBMISSIONS — the one that must not be got wrong ============
-- CRITICAL: form_submissions must NOT be publicly readable. Anyone on the
-- internet may INSERT (that is what a contact form is). Reading and updating
-- are authenticated-only. There is deliberately no public SELECT policy here
-- and no DELETE policy for anyone.

CREATE POLICY "public insert submissions" ON form_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "auth read submissions" ON form_submissions
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "auth update submissions" ON form_submissions
  FOR UPDATE USING (auth.role() = 'authenticated');


-- ============ AUTHENTICATED WRITE — every content table, written out ============
-- FOR ALL covers SELECT, INSERT, UPDATE and DELETE. Both USING and WITH CHECK
-- are required: USING gates which existing rows are visible/mutable, WITH CHECK
-- gates the rows being written.

CREATE POLICY "auth all business" ON business FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all services" ON services FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all testimonials" ON testimonials FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all team" ON team FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all projects" ON projects FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all gallery" ON gallery FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all faqs" ON faqs FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all before_afters" ON before_afters FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all stats" ON stats FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all process_steps" ON process_steps FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all features" ON features FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all seo_settings" ON seo_settings FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all pages" ON pages FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "auth all posts" ON posts FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');


-- ============ PROFILES ============
-- Read-only to the owning user. No INSERT/UPDATE/DELETE policy exists, so
-- profile rows are provisioned out-of-band (service role, during client setup).

CREATE POLICY "self read profile" ON profiles
  FOR SELECT USING (auth.uid() = id);


-- ============ STORAGE ============
-- From ROADMAP §6: the images bucket is public-read, authenticated-write.
-- An open-write bucket is a free file host for the entire internet.

INSERT INTO storage.buckets (id, name, public)
VALUES ('images', 'images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "public read images" ON storage.objects
  FOR SELECT USING (bucket_id = 'images');

CREATE POLICY "auth upload images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');

CREATE POLICY "auth update images" ON storage.objects
  FOR UPDATE USING (bucket_id = 'images' AND auth.role() = 'authenticated');

CREATE POLICY "auth delete images" ON storage.objects
  FOR DELETE USING (bucket_id = 'images' AND auth.role() = 'authenticated');
