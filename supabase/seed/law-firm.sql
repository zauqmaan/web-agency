-- ============================================================================
-- Demo seed — "Whitfield & Cole Attorneys" (law-firm template)
-- ============================================================================
-- Run after schema.sql, triggers.sql and policies.sql.
--
-- Fictional business, used for local demos and /preview/law-firm. All email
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
-- No gallery, before_afters or features rows: the law-firm template has no
-- gallery page and its homeSections never reference the before-after or
-- features sections, so none of the three tables has anything to seed here.
-- The per-table DELETE list below still clears all three, in case an
-- earlier template's seed (salon, clinic) left rows behind under this
-- business id.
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
  'Whitfield & Cole Attorneys',
  'Trusted legal counsel for individuals and businesses since 2005',
  'Whitfield & Cole has represented clients across personal injury, family and business law for nearly two decades. Every case is handled directly by a partner or senior associate — never handed off to a call centre.',
  '+1 (214) 555-0198',
  NULL,
  'intake@whitfieldcolelaw.example.com',
  '1200 Ross Avenue, Suite 900',
  'Dallas',
  'TX',
  '75202',
  'United States',
  'America/Chicago',
  NULL,
  NULL,
  '#16233F', '#0B1220', '#7A5D12', '#F7F6F2', '#111827',
  'https://www.facebook.com/whitfieldcolelaw',
  'https://www.instagram.com/whitfieldcolelaw',
  NULL,
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3350.0!2d-96.7969!3d32.7889',
  32.7889,
  -96.7969,
  '[
    {"day":"monday",    "open":"08:30", "close":"17:30", "closed":false},
    {"day":"tuesday",   "open":"08:30", "close":"17:30", "closed":false},
    {"day":"wednesday", "open":"08:30", "close":"17:30", "closed":false},
    {"day":"thursday",  "open":"08:30", "close":"17:30", "closed":false},
    {"day":"friday",    "open":"08:30", "close":"16:00", "closed":false},
    {"day":"saturday",  "open":null,    "close":null,    "closed":true},
    {"day":"sunday",    "open":null,    "close":null,    "closed":true}
  ]'::jsonb,
  'intake@whitfieldcolelaw.example.com',
  'law-firm'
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


-- ============ SERVICES ("Practice Areas") — 7 services across 3 categories ============
-- image_url left NULL: the law-firm template's ServicesGrid uses the 'cards'
-- variant, which renders a photo slot, but a demo of seven identical stock
-- photos reads less convincingly than the brand-gradient fallback ServiceCard
-- already draws for a missing image.
INSERT INTO services (
  business_id, title, slug, description, long_description,
  price, price_numeric, image_url, category, featured, is_published, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Personal Injury', 'personal-injury',
   'Car accidents, slip and falls, and other injury claims. No fee unless we win.',
   'We handle personal injury cases entirely on contingency — you owe us nothing unless we recover compensation for you. Free case evaluation within 24 hours.',
   'Free consultation', NULL, NULL, 'Litigation', TRUE, TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Family Law', 'family-law',
   'Divorce, custody, and support matters handled with discretion.',
   'From an uncontested divorce to a complex custody dispute, we aim to resolve family matters without unnecessary conflict wherever that is possible — and to fight hard when it is not.',
   'From $250/hr', 250.00, NULL, 'Family & Estate', TRUE, TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Criminal Defense', 'criminal-defense',
   'Defense representation for misdemeanor and felony charges.',
   'Available for arraignment on short notice. We review the state''s evidence line by line — procedural errors are often where a case is actually won.',
   'From $300/hr', 300.00, NULL, 'Litigation', FALSE, TRUE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Estate Planning', 'estate-planning',
   'Wills, trusts, and powers of attorney tailored to your situation.',
   'A straightforward will can usually be drafted within a week. More complex estates involving trusts or business succession take longer, and we will tell you which one you actually need.',
   'From $150/hr', 150.00, NULL, 'Family & Estate', FALSE, TRUE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Business Formation & Contracts', 'business-formation-and-contracts',
   'Entity formation, contract drafting, and general counsel services.',
   'LLC and corporation formation, founder agreements, and ongoing contract review for businesses that need a lawyer on call without an in-house one.',
   'From $275/hr', 275.00, NULL, 'Business & Real Estate', TRUE, TRUE, 5),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Real Estate Law', 'real-estate-law',
   'Closings, title disputes, and commercial lease negotiation.',
   'Residential closings are typically flat-fee; commercial leases and title disputes are billed hourly with an estimate provided up front.',
   'From $200/hr', 200.00, NULL, 'Business & Real Estate', FALSE, TRUE, 6),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Employment Law', 'employment-law',
   'Wrongful termination, discrimination, and wage disputes.',
   'We represent employees in disputes with current or former employers, including severance negotiation and claims before the relevant labor board.',
   'Free consultation', NULL, NULL, 'Litigation', FALSE, TRUE, 7);


-- ============ TESTIMONIALS ============
-- image_url left NULL: TestimonialCard already renders a monogram-style
-- initial when there is no photo, which is the more deliberate choice for a
-- demo than five duplicated stock headshots (see TestimonialsSlider.tsx).
INSERT INTO testimonials (
  business_id, name, rating, text, image_url, service, featured, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Michael Torres', 5,
   'After my accident I had no idea what my case was worth. Whitfield & Cole walked me through every step and settled for far more than the insurance company first offered.',
   NULL, 'Personal Injury', TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Angela Brooks', 5,
   'A custody case is never easy, but my attorney was direct with me from the first meeting about what to realistically expect. That honesty mattered more than I expected it to.',
   NULL, 'Family Law', TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Robert Kim', 4,
   'Formed my LLC and reviewed our founder agreement in under two weeks. Clear communication throughout, though I wish the initial consultation had been a bit longer.',
   NULL, 'Business Formation & Contracts', FALSE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Diane Foster', 5,
   'My will and trust were drafted exactly to what my family needed, with plain-English explanations instead of legal jargon I would have had to look up myself.',
   NULL, 'Estate Planning', FALSE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'James Alderman', 5,
   'Facing a felony charge is terrifying. My attorney found a procedural issue in the arrest that got key evidence thrown out. I do not think I would have had the same outcome anywhere else.',
   NULL, 'Criminal Defense', TRUE, 5);


-- ============ TEAM ("Our Attorneys") ============
-- image_url left NULL for the same reason as testimonials above.
INSERT INTO team (
  business_id, name, role, bio, image_url, email, linkedin_url, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Margaret Whitfield, Esq.', 'Founding Partner — Personal Injury & Litigation',
   'Twenty-two years of trial experience, admitted to the Texas State Bar and the U.S. District Court for the Northern District of Texas. Has recovered over $40 million for injury clients.',
   NULL,
   'mwhitfield@whitfieldcolelaw.example.com',
   'https://www.linkedin.com/in/margaret-whitfield-demo', 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'David Cole, Esq.', 'Founding Partner — Business & Real Estate',
   'Former in-house counsel for two Dallas-area real estate developers before co-founding the firm in 2005. Focuses on business formation and commercial transactions.',
   NULL,
   'dcole@whitfieldcolelaw.example.com',
   'https://www.linkedin.com/in/david-cole-demo', 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Sarah Nakamura, Esq.', 'Senior Associate — Family Law',
   'Board-certified in family law by the Texas Board of Legal Specialization. Handles custody, divorce and support matters with an emphasis on mediation before litigation.',
   NULL,
   'snakamura@whitfieldcolelaw.example.com',
   NULL, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Marcus Ellison, Esq.', 'Senior Associate — Criminal Defense',
   'Former assistant district attorney with eight years on the prosecution side before joining the firm, giving him a close read on how the state builds its cases.',
   NULL,
   NULL,
   NULL, 4);


-- ============ PROCESS STEPS ("How We Work") ============
INSERT INTO process_steps (business_id, title, description, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Free Consultation',
   'A no-obligation call or meeting to hear what happened and whether we are the right fit for your case.',
   1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Case Evaluation & Strategy',
   'We review the facts, evidence and applicable law, then lay out a realistic strategy and timeline before any work begins.',
   2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Negotiation or Filing',
   'Most matters are resolved through negotiation. When they are not, we file and litigate — you will know which path we are on and why.',
   3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Resolution',
   'A settlement, judgment or completed transaction, with a clear explanation of the outcome and what it means for you going forward.',
   4);


-- ============ FAQS ============
INSERT INTO faqs (business_id, question, answer, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Do you offer free consultations?',
   'Yes, for personal injury and employment law matters. For family law, criminal defense, estate planning and business matters, the initial consultation is a flat fee applied toward your case if you retain us.',
   1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'How does contingency fee billing work?',
   'For personal injury cases, we only get paid if you win — our fee is a percentage of your settlement or award. There is no hourly bill and no upfront cost to you.',
   2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'What should I bring to my first meeting?',
   'Any documents related to your matter — police reports, medical records, contracts, correspondence — plus a list of questions. We will tell you if anything specific is missing.',
   3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Will my case go to trial?',
   'Most cases settle or resolve before trial. We prepare every case as though it will go to trial, which is generally what produces the best settlement terms, but litigation is always a last resort we discuss with you first.',
   4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'What areas do you serve?',
   'We represent clients throughout the Dallas–Fort Worth metroplex and are licensed to practice in Texas state and federal courts. Out-of-state matters are considered case by case.',
   5);


-- ============ STATS ============
-- Requires migration 0002 (or a schema.sql from that point on).
INSERT INTO stats (business_id, label, value, prefix, suffix, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Recovered for clients', 40, '$', 'M+', 1),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Cases handled',        1200, NULL, '+', 2),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Years combined experience', 55, NULL, NULL, 3),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Client rating',          4.9, NULL, '/5', 4);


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
  'Whitfield & Cole Attorneys | Dallas Law Firm',
  'Personal injury, family law, criminal defense and business law representation in Dallas, TX. Free consultations for injury and employment cases.',
  ARRAY['dallas law firm', 'personal injury lawyer dallas', 'family law attorney dallas', 'whitfield cole attorneys', 'criminal defense lawyer dallas'],
  'About Whitfield & Cole | Dallas Attorneys Since 2005',
  'Founded in 2005, Whitfield & Cole has recovered over $40 million for clients across personal injury, family and business law. Meet our attorneys.',
  'Practice Areas | Whitfield & Cole Attorneys',
  'Personal injury, family law, criminal defense, estate planning, business formation, real estate and employment law. View our full range of practice areas.',
  'Free Consultation | Whitfield & Cole Attorneys',
  'Find us at 1200 Ross Avenue, Dallas. Free consultations available for personal injury and employment law matters.',
  NULL,
  NULL,
  NULL
);

COMMIT;
