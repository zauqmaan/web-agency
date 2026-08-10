-- ============================================================================
-- Demo seed — "Sterling & Sons Construction" (construction template)
-- ============================================================================
-- Run after schema.sql, triggers.sql and policies.sql.
--
-- Fictional business, used for local demos and /preview/construction. All
-- email addresses use example.com and all phone numbers are in the 555
-- reserved range so nothing here can reach a real person.
--
-- CONVENTION — every template's seed file reuses this same business id
-- ('b1a7c3d0-0000-4000-8000-000000000001'). One Supabase project holds
-- exactly one business row (CLAUDE.md §1); re-running a *different*
-- template's seed to try it out locally should only ever replace that row's
-- *content*, never its identity. profiles.business_id and
-- form_submissions.business_id both reference business(id) ON DELETE
-- CASCADE — a seed script that DELETEs the business row and re-INSERTs it
-- with a fresh id would silently cascade away the dashboard admin's
-- `profiles` row (stranding their session in a login redirect loop) and any
-- real form submissions along with the demo data. So: the business row is
-- upserted in place (INSERT ... ON CONFLICT DO UPDATE) and is never
-- deleted; only this business's demo content in the other tables is
-- cleared first, via scoped per-table DELETEs. `profiles`,
-- `form_submissions` and `pages` are never touched by this file. Copy this
-- pattern — including the same business id — for every future template's
-- seed file. See restaurant.sql for the original of this note.
--
-- No FAQs or team/features rows: the construction template's homeSections
-- never reference those sections. The per-table DELETE list below still
-- clears all three, in case an earlier template's seed left rows behind
-- under this business id.
-- ============================================================================

BEGIN;

-- Clear this business's previous demo content (from this file or any other
-- template's seed) without touching the business row itself, `profiles`, or
-- `form_submissions` — see the convention note above.
DELETE FROM services      WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';
DELETE FROM testimonials  WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';
DELETE FROM team          WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';
DELETE FROM gallery       WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';
DELETE FROM faqs          WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';
DELETE FROM before_afters WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';
DELETE FROM stats         WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';
DELETE FROM process_steps WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';
DELETE FROM features      WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';
DELETE FROM seo_settings  WHERE business_id = 'b1a7c3d0-0000-4000-8000-000000000001';

-- ============ BUSINESS ============
-- Upserted, not deleted-and-reinserted — see the convention note above.
INSERT INTO business (
  id, name, tagline, description,
  phone, whatsapp, email,
  address, city, state, zip, country, timezone,
  logo_url, favicon_url,
  primary_color, secondary_color, accent_color, background_color, text_color,
  facebook_url, instagram_url, tiktok_url,
  google_maps_embed, latitude, longitude,
  working_hours, notification_email, template_id
) VALUES (
  'b1a7c3d0-0000-4000-8000-000000000001',
  'Sterling & Sons Construction',
  'Building and remodeling done right, on time and on budget',
  'Sterling & Sons has built and remodeled homes across the Denver metro for over eighteen years. From a single bathroom renovation to a ground-up custom build, every project is run by a licensed project manager who answers your calls directly.',
  '+1 (303) 555-0173',
  '+13035550173',
  'estimates@sterlingsonsbuild.example.com',
  '4820 Industrial Boulevard',
  'Denver',
  'CO',
  '80216',
  'United States',
  'America/Denver',
  NULL,
  NULL,
  '#B8470F', '#2B2825', '#8A3A0C', '#F5F4F1', '#221F1C',
  'https://www.facebook.com/sterlingsonsbuild',
  'https://www.instagram.com/sterlingsonsbuild',
  NULL,
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3062.0!2d-104.9403!3d39.7738',
  39.7738,
  -104.9403,
  '[
    {"day":"monday",    "open":"07:00", "close":"17:00", "closed":false},
    {"day":"tuesday",   "open":"07:00", "close":"17:00", "closed":false},
    {"day":"wednesday", "open":"07:00", "close":"17:00", "closed":false},
    {"day":"thursday",  "open":"07:00", "close":"17:00", "closed":false},
    {"day":"friday",    "open":"07:00", "close":"17:00", "closed":false},
    {"day":"saturday",  "open":"09:00", "close":"13:00", "closed":false},
    {"day":"sunday",    "open":null,    "close":null,    "closed":true}
  ]'::jsonb,
  'estimates@sterlingsonsbuild.example.com',
  'construction'
)
ON CONFLICT (id) DO UPDATE SET
  name               = EXCLUDED.name,
  tagline            = EXCLUDED.tagline,
  description        = EXCLUDED.description,
  phone              = EXCLUDED.phone,
  whatsapp           = EXCLUDED.whatsapp,
  email              = EXCLUDED.email,
  address            = EXCLUDED.address,
  city               = EXCLUDED.city,
  state              = EXCLUDED.state,
  zip                = EXCLUDED.zip,
  country            = EXCLUDED.country,
  timezone           = EXCLUDED.timezone,
  logo_url           = EXCLUDED.logo_url,
  favicon_url        = EXCLUDED.favicon_url,
  hero_image_url     = EXCLUDED.hero_image_url,
  hero_image_alt     = EXCLUDED.hero_image_alt,
  about_image_url    = EXCLUDED.about_image_url,
  about_image_alt    = EXCLUDED.about_image_alt,
  primary_color      = EXCLUDED.primary_color,
  secondary_color    = EXCLUDED.secondary_color,
  accent_color       = EXCLUDED.accent_color,
  background_color   = EXCLUDED.background_color,
  text_color         = EXCLUDED.text_color,
  facebook_url       = EXCLUDED.facebook_url,
  instagram_url      = EXCLUDED.instagram_url,
  twitter_url        = EXCLUDED.twitter_url,
  linkedin_url       = EXCLUDED.linkedin_url,
  youtube_url        = EXCLUDED.youtube_url,
  tiktok_url         = EXCLUDED.tiktok_url,
  google_maps_embed  = EXCLUDED.google_maps_embed,
  latitude           = EXCLUDED.latitude,
  longitude          = EXCLUDED.longitude,
  working_hours      = EXCLUDED.working_hours,
  notification_email = EXCLUDED.notification_email,
  template_id        = EXCLUDED.template_id;
  -- updated_at is set automatically by trg_business_updated (triggers.sql).


-- ============ SERVICES — 7 services across 3 categories ============
-- image_url left NULL: the construction template's ServicesGrid uses the
-- 'cards' variant, which renders a photo slot, but the project photos
-- already live in the gallery below — repeating them here would just be
-- duplication, so services fall back to the brand-gradient ServiceCard
-- already draws for a missing image.
INSERT INTO services (
  business_id, title, slug, description, long_description,
  price, price_numeric, image_url, category, featured, is_published, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Custom Home Building', 'custom-home-building',
   'Ground-up custom homes, from lot evaluation through final walkthrough.',
   'We work with your architect or bring our own, and stay on the project from permitting through the final punch list. Typical timeline is ten to fourteen months depending on size.',
   'Get a quote', NULL, NULL, 'Residential', TRUE, TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Kitchen Remodeling', 'kitchen-remodeling',
   'Full kitchen renovations, from layout changes to finish work.',
   'Cabinets, counters, layout changes and appliance integration, coordinated as one project rather than a string of separate contractors. Most kitchens take four to six weeks.',
   'From $35,000', 35000.00, NULL, 'Residential', TRUE, TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Bathroom Renovation', 'bathroom-renovation',
   'Full and half bath renovations, including plumbing and tile work.',
   'From a simple refresh to a full gut renovation with a curbless shower — we handle the plumbing, electrical and tile in-house rather than subbing it all out.',
   'From $18,000', 18000.00, NULL, 'Residential', FALSE, TRUE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Home Additions', 'home-additions',
   'Room additions, second-story additions, and in-law suites.',
   'Structural additions matched to your home''s existing roofline and siding, so the finished addition looks like it was always part of the house.',
   'From $60,000', 60000.00, NULL, 'Residential', FALSE, TRUE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Deck & Outdoor Living', 'deck-and-outdoor-living',
   'Decks, patios, pergolas and outdoor kitchens.',
   'Built to current snow-load code for the Front Range, with composite or natural wood decking depending on your maintenance preference and budget.',
   'From $12,000', 12000.00, NULL, 'Residential', FALSE, TRUE, 5),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Commercial Buildout', 'commercial-buildout',
   'Tenant improvements and commercial space buildouts.',
   'Retail and office buildouts handled around your opening date, with weekly progress updates so you always know where the schedule stands.',
   'Get a quote', NULL, NULL, 'Commercial', TRUE, TRUE, 6),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Roofing & Exterior', 'roofing-and-exterior',
   'Roof replacement, siding, and exterior renovation.',
   'Licensed and insured roofing crews, with a standard manufacturer warranty on materials and a five-year workmanship warranty from us.',
   'From $9,500', 9500.00, NULL, 'Exterior', FALSE, TRUE, 7);


-- ============ GALLERY ("Our Projects") ============
-- alt_text is mandatory in practice: SEO and screen readers both depend on it.
INSERT INTO gallery (business_id, image_url, alt_text, category, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-gallery-custom-home.jpg',
   'Completed custom home build with orange-brown exterior finish',
   'Residential', 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-gallery-kitchen.jpg',
   'Renovated kitchen with new cabinetry and countertops',
   'Residential', 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-gallery-bathroom.jpg',
   'Renovated bathroom with new tile and fixtures',
   'Residential', 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-gallery-deck.jpg',
   'Newly built outdoor deck and patio living space',
   'Residential', 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-gallery-commercial.jpg',
   'Completed commercial tenant buildout with open retail floor',
   'Commercial', 5),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-gallery-addition.jpg',
   'Second-story home addition matched to the existing roofline',
   'Residential', 6),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-gallery-roofing.jpg',
   'Completed roof replacement and exterior renovation',
   'Exterior', 7);


-- ============ BEFORE / AFTERS ============
INSERT INTO before_afters (
  business_id, before_image_url, after_image_url, title, description, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-before-kitchen.jpg',
   '/images/placeholders/construction-after-kitchen.jpg',
   'Kitchen Remodel',
   'A dated, closed-off kitchen opened up with new cabinetry, an island, and a full layout reconfiguration.',
   1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-before-bathroom.jpg',
   '/images/placeholders/construction-after-bathroom.jpg',
   'Bathroom Renovation',
   'A cramped, dated bathroom rebuilt with a curbless shower, new tile and updated fixtures throughout.',
   2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/construction-before-deck.jpg',
   '/images/placeholders/construction-after-deck.jpg',
   'Deck Rebuild',
   'An aging, structurally unsound deck rebuilt to current code with composite decking and a new pergola.',
   3);


-- ============ TESTIMONIALS ============
-- image_url left NULL: TestimonialCard already renders a monogram-style
-- initial when there is no photo, which is the more deliberate choice for a
-- demo than five duplicated stock headshots (see TestimonialsSlider.tsx).
INSERT INTO testimonials (
  business_id, name, rating, text, image_url, service, featured, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Carlos Mendez', 5,
   'Our kitchen remodel finished two days ahead of schedule and exactly on the quoted budget. The project manager called every Friday with an update, no exceptions.',
   NULL, 'Kitchen Remodeling', TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Julia Thornton', 5,
   'We had three other contractors walk away from our sloped lot. Sterling & Sons figured it out and built us a home we genuinely did not think was possible on that site.',
   NULL, 'Custom Home Building', TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Ben Osei', 4,
   'Deck turned out great and held up through last winter with zero issues. Only note is the permit process took longer than the crew originally estimated, though that was mostly the city.',
   NULL, 'Deck & Outdoor Living', FALSE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Priya Sharma', 5,
   'Our bathroom gut renovation involved moving plumbing lines, which I expected to be a nightmare. The crew handled it in a day and a half with no surprises on the final bill.',
   NULL, 'Bathroom Renovation', FALSE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Frank DeLuca', 5,
   'Needed our retail space built out in six weeks before a lease deadline. They hit it, and the finish quality was better than buildouts I have paid more for elsewhere.',
   NULL, 'Commercial Buildout', TRUE, 5);


-- ============ PROCESS STEPS ("Our Process") ============
INSERT INTO process_steps (business_id, title, description, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Free Estimate',
   'A site visit and a written estimate within one business day — no obligation, and no pressure to sign on the spot.',
   1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Design & Permitting',
   'We finalize the plans, pull the necessary permits, and lock in a schedule before any demolition starts.',
   2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Construction',
   'Your project manager sends weekly progress updates and is reachable directly throughout — not routed through a call center.',
   3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Final Walkthrough',
   'A room-by-room walkthrough before we consider the job done, plus a written warranty on workmanship.',
   4);


-- ============ STATS ============
-- Requires migration 0002 (or a schema.sql from that point on).
INSERT INTO stats (business_id, label, value, prefix, suffix, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Projects completed',   640, NULL, '+',  1),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Years in business',     18, NULL, NULL, 2),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'On-time completion',    96, NULL, '%',  3),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Average client rating', 4.8, NULL, '/5', 4);


-- ============ SEO SETTINGS ============
INSERT INTO seo_settings (
  business_id,
  home_title, home_description, home_keywords,
  about_title, about_description,
  services_title, services_description,
  contact_title, contact_description,
  og_image_url, google_site_verification, google_analytics_id
) VALUES (
  'b1a7c3d0-0000-4000-8000-000000000001',
  'Sterling & Sons Construction | Denver General Contractor',
  'Custom home building, kitchen and bathroom remodeling, additions and commercial buildouts in Denver, CO. Free estimates.',
  ARRAY['general contractor denver', 'kitchen remodel denver', 'custom home builder colorado', 'sterling sons construction', 'commercial buildout denver'],
  'About Sterling & Sons | Denver Contractor Since 2007',
  'Eighteen years building and remodeling homes across the Denver metro. Meet the team and see how we run every project.',
  'Our Services | Sterling & Sons Construction',
  'Custom home building, kitchen and bathroom remodeling, home additions, decks, commercial buildouts and roofing. View our full range of services.',
  'Get a Free Quote | Sterling & Sons Construction',
  'Find us at 4820 Industrial Boulevard, Denver. Free estimates for residential and commercial projects.',
  NULL,
  NULL,
  NULL
);

COMMIT;
