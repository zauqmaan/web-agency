-- ============================================================================
-- Demo seed — "Willowbrook Family Clinic" (clinic template)
-- ============================================================================
-- Run after schema.sql, triggers.sql and policies.sql.
--
-- Fictional business, used for local demos and /preview/clinic. All email
-- addresses use example.com and all phone numbers are in the 555 reserved
-- range so nothing here can reach a real person.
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
-- No gallery or before_afters rows: the clinic template has no gallery page
-- (pages does not include 'gallery') and its homeSections never reference the
-- before-after section, so neither table has anything to seed here. The
-- per-table DELETE list below still clears both, in case a previous
-- template's seed (salon) left rows behind under this business id.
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
  'Willowbrook Family Clinic',
  'Compassionate primary care for every stage of life',
  'Willowbrook Family Clinic has served the Elmhurst community for over fifteen years. Our board-certified physicians and nurse practitioners take the time to know their patients, from a child''s first checkup to managing chronic conditions later in life.',
  '+1 (312) 555-0164',
  '+13125550164',
  'frontdesk@willowbrookclinic.example.com',
  '210 Elmhurst Avenue',
  'Chicago',
  'IL',
  '60642',
  'United States',
  'America/Chicago',
  NULL,
  NULL,
  '#2563A8', '#0F2A43', '#0E7490', '#F7FAFC', '#14213D',
  'https://www.facebook.com/willowbrookclinic',
  'https://www.instagram.com/willowbrookclinic',
  NULL,
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2971.0!2d-87.6706!3d41.8963',
  41.8963,
  -87.6706,
  '[
    {"day":"monday",    "open":"08:00", "close":"17:00", "closed":false},
    {"day":"tuesday",   "open":"08:00", "close":"17:00", "closed":false},
    {"day":"wednesday", "open":"08:00", "close":"17:00", "closed":false},
    {"day":"thursday",  "open":"08:00", "close":"19:00", "closed":false},
    {"day":"friday",    "open":"08:00", "close":"17:00", "closed":false},
    {"day":"saturday",  "open":"09:00", "close":"13:00", "closed":false},
    {"day":"sunday",    "open":null,    "close":null,    "closed":true}
  ]'::jsonb,
  'frontdesk@willowbrookclinic.example.com',
  'clinic'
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


-- ============ SERVICES ("Our Treatments") — 8 services across 3 categories ============
-- image_url left NULL: the clinic template's ServicesGrid uses the 'cards'
-- variant, which does render a photo slot, but a calm/clinical demo reads
-- more convincingly with the brand-gradient fallback ServiceCard already
-- draws for a missing image than with six identical stock photos.
INSERT INTO services (
  business_id, title, slug, description, long_description,
  price, price_numeric, image_url, category, featured, is_published, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Annual Physical Exam', 'annual-physical-exam',
   'A full head-to-toe checkup and health review, once a year.',
   'Blood pressure, bloodwork, a review of your medications and family history, and time to actually ask questions. Most insurance plans cover this in full once a year.',
   '$150', 150.00, NULL, 'Primary Care', TRUE, TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Sick Visit', 'sick-visit',
   'Same-day appointments for colds, flu, infections and minor illness.',
   'We hold same-day slots every morning specifically for this. No need to wait a week when you are actually unwell.',
   '$95', 95.00, NULL, 'Primary Care', FALSE, TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Chronic Disease Management', 'chronic-disease-management',
   'Ongoing care for diabetes, hypertension, asthma and similar conditions.',
   'Regular follow-ups, medication management and coordination with any specialists you see, so nothing falls through the cracks between visits.',
   '$120', 120.00, NULL, 'Primary Care', TRUE, TRUE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Pediatric Checkup', 'pediatric-checkup',
   'Well-child visits, growth tracking and school or sports physicals.',
   'From newborn visits through the teenage years, with the same two paediatric-focused providers so your child sees a familiar face each time.',
   '$110', 110.00, NULL, 'Preventive Care', FALSE, TRUE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Vaccinations & Immunizations', 'vaccinations-and-immunizations',
   'Routine childhood and adult vaccines, plus seasonal flu shots.',
   'Walk in for a flu shot or book ahead for a full immunization review — we keep records so you always know what is due next.',
   '$45', 45.00, NULL, 'Preventive Care', FALSE, TRUE, 5),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Women''s Health Checkup', 'womens-health-checkup',
   'Annual wellness exam, screenings and preventive care.',
   'A full annual exam alongside whatever screenings are due for your age, with a provider who will actually walk you through the results.',
   '$140', 140.00, NULL, 'Preventive Care', TRUE, TRUE, 6),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Lab Testing & Screening', 'lab-testing-and-screening',
   'On-site bloodwork, cholesterol panels and diabetes screening.',
   'Most common panels are drawn on-site with results back within a few days, so a separate lab visit usually is not necessary.',
   '$60', 60.00, NULL, 'Diagnostics', FALSE, TRUE, 7),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Telehealth Consultation', 'telehealth-consultation',
   'Video visits for follow-ups, prescription renewals and minor concerns.',
   'A secure video call from home for the visits that do not need a physical exam — often the fastest way to reach your provider.',
   '$70', 70.00, NULL, 'Diagnostics', FALSE, TRUE, 8);


-- ============ FEATURES ("Why choose us") ============
-- icon must come from the curated allowlist in FeaturesList.tsx.
INSERT INTO features (business_id, title, description, icon, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Board-Certified Physicians',
   'Every provider on our team is board-certified in their specialty, with ongoing continuing education.',
   'badge', 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Same-Day Appointments',
   'We hold slots open every morning for sick visits — you rarely need to wait more than a day to be seen.',
   'clock', 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Telehealth Visits',
   'Video appointments for follow-ups and minor concerns, from wherever you are.',
   'phone', 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Most Insurance Accepted',
   'In-network with the major regional and national insurance plans, with a billing team that will check for you before you book.',
   'wallet', 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'On-Site Lab & Diagnostics',
   'Bloodwork and common screenings drawn on-site, so a separate lab trip is rarely needed.',
   'shield', 5),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Family-Centered Care',
   'From newborns to grandparents, we care for the whole family under one roof and one shared record.',
   'heart', 6);


-- ============ TESTIMONIALS ============
-- image_url left NULL: TestimonialCard already renders a monogram-style
-- initial when there is no photo, which is the more deliberate choice for a
-- demo than five duplicated stock headshots (see TestimonialsSlider.tsx).
INSERT INTO testimonials (
  business_id, name, rating, text, image_url, service, featured, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Rebecca Sun', 5,
   'Dr. Alvarez has been our family doctor for six years now. She remembers details about my kids between visits that I have half-forgotten myself. That kind of continuity is rare.',
   NULL, 'Pediatric Checkup', TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Harold Whitfield', 5,
   'Managing diabetes felt overwhelming until I started coming here. My care team actually calls to check in, not just when something is wrong.',
   NULL, 'Chronic Disease Management', TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Ines Kowalski', 4,
   'Got a same-day appointment for a bad sinus infection on a Tuesday morning, in and out in forty minutes with a prescription. Only wish Saturday hours were a bit longer.',
   NULL, 'Sick Visit', FALSE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'David Okonkwo', 5,
   'The telehealth option has saved me so much time for routine follow-ups. Video quality is good and my doctor never feels rushed.',
   NULL, 'Telehealth Consultation', FALSE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Marta Gimenez', 5,
   'Front desk actually checked my insurance coverage before my appointment and told me what to expect to pay. No surprise bills, which is more than I can say for my last clinic.',
   NULL, NULL, TRUE, 5);


-- ============ TEAM ("Our Doctors") ============
-- image_url left NULL for the same reason as testimonials above.
INSERT INTO team (
  business_id, name, role, bio, image_url, email, linkedin_url, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Dr. Sofia Alvarez, MD', 'Family Medicine',
   'Board-certified in family medicine with twelve years at Willowbrook. Sees patients of every age and leads the clinic''s chronic disease management program.',
   NULL,
   'salvarez@willowbrookclinic.example.com',
   'https://www.linkedin.com/in/sofia-alvarez-demo', 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Dr. James Whitcombe, MD', 'Internal Medicine',
   'Focuses on adult and geriatric care, with a particular interest in cardiovascular health. Joined Willowbrook in 2019 after eight years in hospital medicine.',
   NULL,
   'jwhitcombe@willowbrookclinic.example.com',
   NULL, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Dr. Priya Nair, MD', 'Pediatrics',
   'Board-certified paediatrician who has cared for Elmhurst families for nine years. Known for taking the time new parents need on a first visit.',
   NULL,
   'pnair@willowbrookclinic.example.com',
   'https://www.linkedin.com/in/priya-nair-demo', 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Lauren Ferreira, NP', 'Nurse Practitioner',
   'Handles same-day sick visits, vaccinations and routine screenings, working closely with the physician team on shared patients.',
   NULL,
   NULL,
   NULL, 4);


-- ============ FAQS ============
INSERT INTO faqs (business_id, question, answer, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Do you accept my insurance?',
   'We are in-network with most major regional and national plans. Call or email our front desk with your insurance details before booking and we will confirm your coverage and any expected copay.',
   1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Are you accepting new patients?',
   'Yes, all four providers are currently accepting new patients. New patient visits run slightly longer than follow-ups, so book that specific appointment type online or by phone.',
   2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Can I get a same-day appointment if I am sick?',
   'We hold same-day slots each morning for sick visits. Call as early as possible — they fill up, especially during cold and flu season.',
   3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'How do telehealth visits work?',
   'After booking a telehealth appointment, you will receive a secure video link by email about fifteen minutes beforehand. No app download is required — it opens directly in your browser.',
   4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'How do I request a prescription refill?',
   'Message your provider through the patient portal or call the front desk. Routine refills are usually approved within one business day; controlled medications may require a visit first.',
   5);


-- ============ STATS ============
-- Requires migration 0002 (or a schema.sql from that point on).
INSERT INTO stats (business_id, label, value, prefix, suffix, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Patients cared for',   18400, NULL, '+',  1),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Patient satisfaction',   4.9, NULL, '/5', 2),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Years serving Elmhurst',  16, NULL, NULL, 3),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Average wait time under', 10, NULL, ' min', 4);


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
  'Willowbrook Family Clinic | Primary Care in Chicago',
  'Board-certified family medicine, pediatrics and internal medicine in Elmhurst, Chicago. Same-day sick visits and telehealth available. Accepting new patients.',
  ARRAY['family clinic chicago', 'primary care elmhurst', 'pediatrician chicago', 'willowbrook family clinic', 'same day doctor appointment'],
  'About Willowbrook Family Clinic | Elmhurst, Chicago',
  'Serving Elmhurst families since 2010. Meet our board-certified physicians and nurse practitioner, and learn what makes Willowbrook different.',
  'Our Treatments | Willowbrook Family Clinic',
  'Annual physicals, sick visits, chronic disease management, pediatric care, vaccinations and telehealth. View our full range of services.',
  'Book an Appointment | Willowbrook Family Clinic',
  'Find us at 210 Elmhurst Avenue, Chicago. Opening hours, directions and online appointment booking.',
  NULL,
  NULL,
  NULL
);

COMMIT;
