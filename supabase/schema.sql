-- ============================================================================
-- Business Website Template — schema
-- ============================================================================
-- Run order for a new client project:  schema.sql → triggers.sql → policies.sql
--
-- One deployment serves exactly ONE business (CLAUDE.md §1). business_id is
-- kept on every table for isolation safety and so a future move to shared
-- multi-tenancy would not require a schema rewrite.
-- ============================================================================


-- ============ BUSINESS ============
CREATE TABLE business (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  phone TEXT,
  whatsapp TEXT,                                   -- essential in many markets
  email TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  zip TEXT,
  country TEXT,
  timezone TEXT DEFAULT 'UTC',                     -- bookings need this
  logo_url TEXT,
  favicon_url TEXT,
  hero_image_url TEXT,                             -- overrides the template's images.hero
  hero_image_alt TEXT,                             -- NULL = decorative, renders alt=""
  about_image_url TEXT,                            -- overrides the template's images.about
  about_image_alt TEXT,
  primary_color TEXT,
  secondary_color TEXT,
  accent_color TEXT,
  background_color TEXT,
  text_color TEXT,
  facebook_url TEXT,
  instagram_url TEXT,
  twitter_url TEXT,
  linkedin_url TEXT,
  youtube_url TEXT,
  tiktok_url TEXT,
  google_maps_embed TEXT,
  latitude NUMERIC,                                -- for LocalBusiness JSON-LD
  longitude NUMERIC,
  working_hours JSONB DEFAULT '[]',
  notification_email TEXT,                         -- where form emails go
  template_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
-- working_hours shape:
-- [{"day":"monday","open":"09:00","close":"22:00","closed":false}, ...]


-- ============ PROFILES (links auth users to the business) ============
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  full_name TEXT,
  role TEXT DEFAULT 'admin' CHECK (role IN ('admin','editor')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ SERVICES ============
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  long_description TEXT,                           -- for the detail page
  price TEXT,
  price_numeric NUMERIC,
  duration TEXT,
  image_url TEXT,
  category TEXT,                                   -- menu sections, practice areas
  featured BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (business_id, slug)                       -- scoped, not globally unique
);


-- ============ TESTIMONIALS ============
CREATE TABLE testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  rating INTEGER DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  text TEXT NOT NULL,
  image_url TEXT,
  service TEXT,
  featured BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ TEAM ============
CREATE TABLE team (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT,
  bio TEXT,
  image_url TEXT,
  email TEXT,
  -- Same six networks as the business row, same column names — see
  -- SOCIAL_FIELDS in src/components/ui/SocialIcon.tsx, which indexes both.
  facebook_url TEXT,
  instagram_url TEXT,
  twitter_url TEXT,
  linkedin_url TEXT,
  youtube_url TEXT,
  tiktok_url TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ GALLERY ============
CREATE TABLE gallery (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT,                                   -- required for SEO + a11y
  category TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ PROJECTS ============
-- Distinct from `gallery`: a gallery row is one image, a project is one piece
-- of work with its own /projects/[slug] detail page. See migration
-- 0006_add_projects.sql for why images and service_ids are JSONB rather than
-- child tables.
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  category TEXT,
  client_name TEXT,
  location TEXT,
  completed_on DATE,                               -- no time-of-day to store
  description TEXT,                                -- card summary
  long_description TEXT,                           -- detail page body
  cover_image_url TEXT,
  cover_image_alt TEXT,
  images JSONB,                                    -- [{ url, alt }]
  service_ids JSONB,                               -- ["uuid", ...] into services
  project_url TEXT,
  is_published BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (business_id, slug)
);


-- ============ FORM SUBMISSIONS ============
CREATE TABLE form_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  form_type TEXT NOT NULL CHECK (form_type IN ('contact','booking')),
  data JSONB NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  is_spam BOOLEAN DEFAULT FALSE,
  email_sent BOOLEAN DEFAULT FALSE,                -- know if a notification failed
  ip_hash TEXT,                                    -- hashed, never a raw IP
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ SEO ============
CREATE TABLE seo_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE UNIQUE,
  home_title TEXT,
  home_description TEXT,
  home_keywords TEXT[],
  about_title TEXT,
  about_description TEXT,
  services_title TEXT,
  services_description TEXT,
  contact_title TEXT,
  contact_description TEXT,
  og_image_url TEXT,
  google_site_verification TEXT,
  google_analytics_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ FAQS ============
CREATE TABLE faqs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ STATS ============
-- The numbers in a "500+ happy customers" band. Per-business marketing claims,
-- not derivable from row counts.
CREATE TABLE stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  value NUMERIC NOT NULL,                          -- NUMERIC so count-up can interpolate it
  prefix TEXT,                                     -- '£', '$'
  suffix TEXT,                                     -- '+', '%', 'k'
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ PROCESS STEPS ============
-- "How it works": 1. Get in touch  2. We visit  3. You approve the quote
CREATE TABLE process_steps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ FEATURES ============
CREATE TABLE features (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT,                                       -- curated allowlist, see FeaturesList.tsx
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ BEFORE / AFTERS ============
CREATE TABLE before_afters (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  before_image_url TEXT NOT NULL,
  after_image_url TEXT NOT NULL,
  title TEXT,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============ PAGES ============
CREATE TABLE pages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  content JSONB DEFAULT '[]',
  is_published BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (business_id, slug)
);


-- ============ POSTS (blog) ============
-- Content is markdown (plain TEXT), not a rich-text JSONB document. category
-- is free TEXT, same pattern as services.category. No sort_order — posts
-- always sort by published_at DESC.
CREATE TABLE posts (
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


-- ============ INDEXES ============
CREATE INDEX idx_services_business      ON services(business_id, sort_order);
CREATE INDEX idx_posts_business         ON posts(business_id, published_at DESC);
CREATE INDEX idx_testimonials_business  ON testimonials(business_id, sort_order);
CREATE INDEX idx_team_business          ON team(business_id, sort_order);
CREATE INDEX idx_gallery_business       ON gallery(business_id, sort_order);
CREATE INDEX idx_projects_business      ON projects(business_id, sort_order);
CREATE INDEX idx_faqs_business          ON faqs(business_id, sort_order);
CREATE INDEX idx_before_afters_business ON before_afters(business_id, sort_order);
CREATE INDEX idx_submissions_business   ON form_submissions(business_id, created_at DESC);
CREATE INDEX idx_submissions_unread     ON form_submissions(business_id, is_read);
