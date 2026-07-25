-- ============================================================================
-- Demo seed — "Bella Cucina" (restaurant template)
-- ============================================================================
-- Run after schema.sql, triggers.sql and policies.sql.
--
-- Fictional business, used for local demos and /preview/restaurant. All email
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
-- seed file.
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
  'Bella Cucina',
  'Handmade pasta and wood-fired classics in the North End',
  'Bella Cucina has served the North End since 1998. Three generations of the Marchetti family cook from recipes carried over from Bologna, with pasta rolled every morning and a wood-fired oven that has not gone cold in twenty-five years.',
  '+1 (617) 555-0142',
  '+16175550142',
  'ciao@bellacucina.example.com',
  '312 Hanover Street',
  'Boston',
  'MA',
  '02113',
  'United States',
  'America/New_York',
  '/images/placeholders/bella-cucina-logo.svg',
  '/images/placeholders/bella-cucina-favicon.png',
  '#D4A574', '#2C1810', '#8B4513', '#FFFBF5', '#1A1A1A',
  'https://www.facebook.com/bellacucinaboston',
  'https://www.instagram.com/bellacucinaboston',
  'https://www.tiktok.com/@bellacucinaboston',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2947.0!2d-71.0542!3d42.3647',
  42.3647,
  -71.0542,
  '[
    {"day":"monday",    "open":null,    "close":null,    "closed":true},
    {"day":"tuesday",   "open":"17:00", "close":"22:00", "closed":false},
    {"day":"wednesday", "open":"17:00", "close":"22:00", "closed":false},
    {"day":"thursday",  "open":"17:00", "close":"22:00", "closed":false},
    {"day":"friday",    "open":"17:00", "close":"23:00", "closed":false},
    {"day":"saturday",  "open":"16:00", "close":"23:00", "closed":false},
    {"day":"sunday",    "open":"12:00", "close":"21:00", "closed":false}
  ]'::jsonb,
  'reservations@bellacucina.example.com',
  'restaurant'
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


-- ============ SERVICES (menu) — 8 dishes across 3 categories ============
INSERT INTO services (
  business_id, title, slug, description, long_description,
  price, price_numeric, image_url, category, featured, is_published, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Burrata e Pomodori', 'burrata-e-pomodori',
   'Creamy Puglian burrata, heirloom tomatoes, basil, aged balsamic.',
   'Flown in twice weekly from Andria, our burrata is served at room temperature so the cream runs properly. Paired with whatever tomatoes the farm sends us that week and a balsamic aged twelve years.',
   '$16', 16.00, '/images/placeholders/burrata.jpg', 'Antipasti', TRUE, TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Fritto Misto', 'fritto-misto',
   'Calamari, rock shrimp and lemon, fried light, with saffron aioli.',
   'A Friday-night staple. Everything is dredged in semolina rather than flour, which keeps it crisp for the whole time it takes to reach your table.',
   '$19', 19.00, '/images/placeholders/fritto-misto.jpg', 'Antipasti', FALSE, TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Carpaccio di Manzo', 'carpaccio-di-manzo',
   'Thinly sliced raw beef, rocket, Parmigiano, truffle oil.',
   'Prime sirloin, sliced to order and dressed simply. We are asked for the recipe often; there is not much of one, which is rather the point.',
   '$18', 18.00, '/images/placeholders/carpaccio.jpg', 'Antipasti', FALSE, TRUE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Tagliatelle al Ragu', 'tagliatelle-al-ragu',
   'Eight-hour Bolognese ragu over hand-rolled egg tagliatelle.',
   'Nonna Marchetti''s recipe, unchanged since 1998. Beef and pork shoulder, soffritto, milk, a little white wine, and time. No garlic, no herbs, no tomato paste shortcuts.',
   '$26', 26.00, '/images/placeholders/tagliatelle.jpg', 'Primi Piatti', TRUE, TRUE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Cacio e Pepe', 'cacio-e-pepe',
   'Tonnarelli, Pecorino Romano, cracked black pepper. Nothing else.',
   'Three ingredients and nowhere to hide. The pepper is toasted whole and cracked to order, and the sauce is emulsified with pasta water at the pass.',
   '$23', 23.00, '/images/placeholders/cacio-e-pepe.jpg', 'Primi Piatti', FALSE, TRUE, 5),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Ravioli di Aragosta', 'ravioli-di-aragosta',
   'Maine lobster ravioli, saffron cream, chives.',
   'Made each morning with lobster landed in Maine the previous day. Six generous parcels, finished with a saffron cream we keep deliberately restrained.',
   '$32', 32.00, '/images/placeholders/lobster-ravioli.jpg', 'Primi Piatti', TRUE, TRUE, 6),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Bistecca alla Fiorentina', 'bistecca-alla-fiorentina',
   'Dry-aged porterhouse for two, rosemary, olive oil, sea salt.',
   'Forty-ounce porterhouse, dry-aged forty-five days, cooked in the wood oven and rested ten minutes. Served rare unless you insist otherwise. Serves two comfortably.',
   '$68', 68.00, '/images/placeholders/bistecca.jpg', 'Secondi', TRUE, TRUE, 7),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Branzino al Forno', 'branzino-al-forno',
   'Whole Mediterranean sea bass, fennel, lemon, salt crust.',
   'Baked whole in a salt crust and filleted at the table. The crust is cracked in front of you, which is half the pleasure of ordering it.',
   '$38', 38.00, '/images/placeholders/branzino.jpg', 'Secondi', FALSE, TRUE, 8);


-- ============ TESTIMONIALS ============
INSERT INTO testimonials (
  business_id, name, rating, text, image_url, service, featured, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Marcus Whitfield', 5,
   'The tagliatelle is the best I have had outside Bologna, and I say that as someone who lived there for four years. We now drive in from Providence once a month.',
   '/images/placeholders/avatar-1.jpg', 'Tagliatelle al Ragu', TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Priya Raghunathan', 5,
   'Booked the back room for my parents'' fortieth anniversary. The team handled thirty guests without a single thing going wrong, and Chef Marchetti came out to say hello. Genuinely lovely evening.',
   '/images/placeholders/avatar-2.jpg', NULL, TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Danielle Osei', 5,
   'I have a shellfish allergy and they took it seriously — separate pans, separate water, the kitchen double-checked. Rare to feel that safe eating out. The cacio e pepe was outstanding too.',
   '/images/placeholders/avatar-3.jpg', 'Cacio e Pepe', FALSE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Tom Bradshaw', 4,
   'Excellent food and a proper wine list. Only note is that it gets loud on a Saturday, so not the place for a quiet conversation. Go on a Tuesday and it is perfect.',
   '/images/placeholders/avatar-4.jpg', 'Bistecca alla Fiorentina', FALSE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Elena Vasquez', 5,
   'Twenty years of anniversaries here. The room has barely changed and neither has the standard. The branzino cracked open at the table still makes me happy every single time.',
   '/images/placeholders/avatar-5.jpg', 'Branzino al Forno', TRUE, 5);


-- ============ TEAM ============
INSERT INTO team (
  business_id, name, role, bio, image_url, email, linkedin_url, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Giulia Marchetti', 'Executive Chef & Owner',
   'Third-generation Marchetti. Trained at Alma in Parma, then eight years across kitchens in Emilia-Romagna before coming home to take over from her father in 2016.',
   '/images/placeholders/team-giulia.jpg',
   'giulia@bellacucina.example.com',
   'https://www.linkedin.com/in/giulia-marchetti-demo', 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Mei Chen', 'Head of Pasta',
   'Runs the pasta room from six every morning. Came to Bella Cucina from a dim sum kitchen in Quincy and argues, persuasively, that the two crafts are the same craft.',
   '/images/placeholders/team-chen.jpg',
   'chen@bellacucina.example.com',
   NULL, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Rafael Duarte', 'Sommelier & General Manager',
   'Certified Sommelier who has built the list around small producers from Piedmont and Sicily. Ask him for something under forty dollars and he will find you something excellent.',
   '/images/placeholders/team-rafael.jpg',
   'rafael@bellacucina.example.com',
   'https://www.linkedin.com/in/rafael-duarte-demo', 3);


-- ============ GALLERY ============
-- alt_text is mandatory in practice: SEO and screen readers both depend on it.
INSERT INTO gallery (business_id, image_url, alt_text, category, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/gallery-dining-room.jpg',
   'Warmly lit dining room with exposed brick walls and white linen tables',
   'Interior', 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/gallery-pasta-room.jpg',
   'Chef rolling sheets of fresh egg pasta on a floured wooden bench',
   'Kitchen', 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/gallery-wood-oven.jpg',
   'Wood-fired brick oven with flames visible behind a cooking porterhouse steak',
   'Kitchen', 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/gallery-terrace.jpg',
   'Outdoor terrace on Hanover Street set for dinner under string lights',
   'Interior', 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/gallery-tagliatelle.jpg',
   'Bowl of tagliatelle al ragu topped with grated Parmigiano Reggiano',
   'Food', 5),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/gallery-wine-cellar.jpg',
   'Stone wine cellar lined with Italian bottles on wooden racks',
   'Interior', 6);


-- ============ FAQS ============
INSERT INTO faqs (business_id, question, answer, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Do you take reservations?',
   'Yes, and we recommend them Thursday through Sunday. Book through the website or call us during opening hours. We hold a handful of bar seats for walk-ins every night.',
   1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Can you accommodate dietary requirements?',
   'We handle gluten-free, vegetarian and most allergies, including separate preparation for serious allergies. Please tell us when you book so the kitchen can plan properly rather than improvising on the night.',
   2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Is there parking nearby?',
   'There is no private lot. The Parcel 7 garage on Sudbury Street is a seven-minute walk and validates for four hours with a purchase. Street parking in the North End is metered until 8pm.',
   3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Do you host private events?',
   'The back room seats up to thirty for a set menu, and the full restaurant can be booked on Mondays when we are otherwise closed. Email reservations@bellacucina.example.com and we will send you the current menus.',
   4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Is the restaurant wheelchair accessible?',
   'The dining room, bar and accessible bathroom are all step-free from Hanover Street. The terrace is reached by two steps; please mention it when booking and we will seat you inside near the windows.',
   5);


-- ============ STATS ============
-- Requires migration 0002 (or a schema.sql from that point on).
INSERT INTO stats (business_id, label, value, prefix, suffix, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Covers served',  128000, NULL, '+',  1),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Average rating',    4.9, NULL, '/5', 2),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Years on Hanover Street', 27, NULL, NULL, 3),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Set menu from',      45, '$', NULL, 4);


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
  'Bella Cucina | Handmade Pasta in Boston''s North End',
  'Family-run Italian restaurant on Hanover Street since 1998. Hand-rolled pasta, wood-fired steaks and a small-producer Italian wine list. Reservations recommended.',
  ARRAY['italian restaurant boston', 'north end boston restaurant', 'handmade pasta boston', 'bella cucina', 'hanover street dining'],
  'About Bella Cucina | Three Generations on Hanover Street',
  'The Marchetti family has cooked in Boston''s North End since 1998, using recipes carried over from Bologna. Meet the family and the team behind the kitchen.',
  'Menu | Bella Cucina North End',
  'Antipasti, hand-rolled primi and wood-fired secondi, with a menu that changes as the seasons and the markets do. View the current Bella Cucina menu.',
  'Contact & Reservations | Bella Cucina Boston',
  'Find us at 312 Hanover Street, Boston. Opening hours, directions, parking, private events and table reservations.',
  '/images/placeholders/bella-cucina-og.jpg',
  NULL,
  NULL
);

COMMIT;
