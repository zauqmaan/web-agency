-- ============================================================================
-- Demo seed — "The Gilded Chair" (salon template)
-- ============================================================================
-- Run after schema.sql, triggers.sql and policies.sql.
--
-- Fictional business, used for local demos and /preview/salon. All email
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
  'The Gilded Chair',
  'Colour, cut and styling in the heart of downtown',
  'The Gilded Chair has been the neighbourhood''s colour destination for over a decade. Our stylists train continuously with the same care we bring to every appointment, from a first-time balayage to a wedding-day updo.',
  '+1 (415) 555-0187',
  '+14155550187',
  'hello@gildedchair.example.com',
  '48 Belden Lane',
  'San Francisco',
  'CA',
  '94104',
  'United States',
  'America/Los_Angeles',
  NULL,
  NULL,
  '#82661D', '#0B1B33', '#6B4E0C', '#FBF8F1', '#1A1A14',
  'https://www.facebook.com/gildedchairsf',
  'https://www.instagram.com/gildedchairsf',
  'https://www.tiktok.com/@gildedchairsf',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4025!3d37.7915',
  37.7915,
  -122.4025,
  '[
    {"day":"monday",    "open":null,    "close":null,    "closed":true},
    {"day":"tuesday",   "open":"10:00", "close":"19:00", "closed":false},
    {"day":"wednesday", "open":"10:00", "close":"19:00", "closed":false},
    {"day":"thursday",  "open":"10:00", "close":"20:00", "closed":false},
    {"day":"friday",    "open":"09:00", "close":"20:00", "closed":false},
    {"day":"saturday",  "open":"09:00", "close":"18:00", "closed":false},
    {"day":"sunday",    "open":null,    "close":null,    "closed":true}
  ]'::jsonb,
  'bookings@gildedchair.example.com',
  'salon'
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


-- ============ SERVICES — 9 services across 3 categories ============
-- image_url left NULL throughout: the salon template's homepage uses the
-- pricing-cards variant, which drops the photo and leads with price/duration
-- (see ServicesGrid.tsx — showImage is false whenever variant is 'pricing-cards').
INSERT INTO services (
  business_id, title, slug, description, long_description,
  price, price_numeric, image_url, category, featured, is_published, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Women''s Haircut', 'womens-haircut',
   'Consultation, shampoo, precision cut and blowout finish.',
   'A full consultation before a single snip, cut dry and refined wet against your natural texture, then finished with a blowout so you leave seeing exactly how it will fall at home.',
   '$85', 85.00, NULL, 'Hair', TRUE, TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Men''s Haircut', 'mens-haircut',
   'Classic or modern cut, hot towel finish, styling included.',
   'Clipper or scissor work depending on what you ask for, finished with a hot towel and a style you can actually repeat yourself the next morning.',
   '$50', 50.00, NULL, 'Hair', FALSE, TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Blowout & Style', 'blowout-and-style',
   'Wash, blow-dry and finishing style for any occasion.',
   'Fifty minutes on a round brush, finished with whatever the day calls for — sleek and straight, loose waves, or full volume for the evening.',
   '$55', 55.00, NULL, 'Hair', FALSE, TRUE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Balayage', 'balayage',
   'Hand-painted, low-maintenance colour with a natural grow-out.',
   'Freehand painted lightener placed by eye rather than foils, so the regrowth line stays soft for months instead of weeks. Includes a gloss and blowout finish.',
   'From $195', 195.00, NULL, 'Colour', TRUE, TRUE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Full Colour', 'full-colour',
   'Single-process, root-to-end colour in your choice of shade.',
   'Custom-mixed to match or change your base colour, root to end, with a gloss to seal the cuticle and keep the finish shining after you leave the chair.',
   'From $135', 135.00, NULL, 'Colour', FALSE, TRUE, 5),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Colour Correction', 'colour-correction',
   'Multi-session correction for box-dye mishaps or major changes.',
   'Booked as a consultation first — correcting over-processed or uneven colour safely almost always takes more than one visit, and we would rather tell you that up front than promise a same-day fix that damages your hair.',
   'From $250', 250.00, NULL, 'Colour', TRUE, TRUE, 6),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Deep Conditioning Treatment', 'deep-conditioning-treatment',
   'Bond-building mask, scalp massage, and heat-activated treatment.',
   'A protein and moisture treatment built around your hair''s specific damage, sealed in under heat and finished with a scalp massage most clients say is worth booking on its own.',
   '$45', 45.00, NULL, 'Treatments', FALSE, TRUE, 7),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Keratin Smoothing', 'keratin-smoothing',
   'Frizz-reducing smoothing treatment, lasts up to twelve weeks.',
   'Cuts styling time roughly in half and holds through humidity that would otherwise undo a blowout by noon. Formaldehyde-free, and safe on colour-treated hair.',
   '$275', 275.00, NULL, 'Treatments', FALSE, TRUE, 8),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Bridal Styling', 'bridal-styling',
   'Trial run plus day-of styling for the bride and her party.',
   'Starts with a trial appointment weeks ahead so there are no surprises on the day. We can come to your venue for the wedding party by arrangement.',
   'From $180', 180.00, NULL, 'Treatments', TRUE, TRUE, 9);


-- ============ TESTIMONIALS ============
-- image_url left NULL: TestimonialCard already renders a monogram-style
-- initial when there is no photo (see TestimonialsSlider.tsx), which reads
-- more intentional than a duplicated stock avatar across five different names.
INSERT INTO testimonials (
  business_id, name, rating, text, image_url, service, featured, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Naomi Fitzgerald', 5,
   'Three colourists over five years and none of them got my blonde right until I found this place. The balayage grew out so gracefully I pushed my next appointment back two months.',
   NULL, 'Balayage', TRUE, 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Derek Osei', 5,
   'I have been getting the same cut here for two years and it is somehow better every time. Booking online is easy and they text a reminder the day before.',
   NULL, 'Men''s Haircut', TRUE, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Priya Anand', 5,
   'Came in with box-dye damage I was embarrassed about. They were honest that it would take two sessions rather than rushing it in one, and my hair is healthier now than before I ruined it myself.',
   NULL, 'Colour Correction', FALSE, 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Sofia Marchetti', 4,
   'Lovely atmosphere and great coffee while you wait. Only reason it is not five stars is that Saturday slots book out fast — reserve early.',
   NULL, NULL, FALSE, 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Grace Whitfield', 5,
   'Did my trial and wedding-day styling here. My hair held through an outdoor ceremony in July and every photo looks exactly like the trial. Could not have asked for more.',
   NULL, 'Bridal Styling', TRUE, 5);


-- ============ TEAM ("Our Stylists") ============
-- image_url left NULL for the same reason as testimonials above.
INSERT INTO team (
  business_id, name, role, bio, image_url, email, linkedin_url, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Isabelle Rousseau', 'Founder & Master Stylist',
   'Opened The Gilded Chair in 2014 after eight years training and cutting in Paris. Still takes colour clients three days a week and mentors every stylist who joins the team.',
   NULL,
   'isabelle@gildedchair.example.com',
   'https://www.linkedin.com/in/isabelle-rousseau-demo', 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Marcus Bell', 'Colour Director',
   'Formulates every correction case that comes through the door. Certified in three major colour lines and teaches the salon''s internal colour theory workshops.',
   NULL,
   'marcus@gildedchair.example.com',
   NULL, 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Renee Castillo', 'Senior Stylist',
   'Specialises in precision cutting and bridal styling. Trained in New York before moving west, and books out furthest in advance of anyone on the team.',
   NULL,
   'renee@gildedchair.example.com',
   'https://www.linkedin.com/in/renee-castillo-demo', 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Jordan Ahn', 'Barber & Stylist',
   'Runs the men''s chair with a scissor-first approach most barbershops have dropped. Also the person to ask for a keratin treatment recommendation.',
   NULL,
   NULL,
   NULL, 4);


-- ============ GALLERY ============
-- alt_text is mandatory in practice: SEO and screen readers both depend on it.
INSERT INTO gallery (business_id, image_url, alt_text, category, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/salon-gallery-reception.jpg',
   'Gold and navy reception lounge with velvet seating',
   'Interior', 1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/salon-gallery-colour-bar.jpg',
   'Colour bar with a row of styling chairs and mirrors',
   'Interior', 2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/salon-gallery-styling.jpg',
   'Styling studio mid-appointment with a stylist finishing a blowout',
   'Studio', 3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/salon-gallery-wash.jpg',
   'Wash and treatment station with reclined basin chairs',
   'Studio', 4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/salon-gallery-blowout.jpg',
   'Blowout bar with round brushes and finishing tools laid out',
   'Studio', 5),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/salon-gallery-bridal.jpg',
   'Bridal suite set up for a wedding-day styling appointment',
   'Interior', 6);


-- ============ FAQS ============
INSERT INTO faqs (business_id, question, answer, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Do I need a consultation before a colour appointment?',
   'For balayage or full colour, no — we build a short consultation into the appointment itself. For colour correction, yes: book the consultation service first so we can look at your hair in person and plan the right number of sessions.',
   1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'How far in advance should I book?',
   'Two to three weeks for most services, four or more for Saturday slots or bridal styling. Weekday mornings usually have the shortest wait.',
   2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'What is your cancellation policy?',
   'We ask for 24 hours notice. Cancellations inside that window, or a no-show, are charged 50% of the reserved service so we can try to fill the slot for another client.',
   3),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Do you offer treatments for previously colour-damaged hair?',
   'Yes — the deep conditioning treatment and keratin smoothing are both popular after a correction, and either can be added on to a colour appointment for a reduced rate. Ask your stylist on the day.',
   4),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   'Is the salon accessible?',
   'Yes, the entrance on Belden Lane is step-free and the styling floor, wash stations and restroom are all on one level.',
   5);


-- ============ BEFORE / AFTERS ============
INSERT INTO before_afters (
  business_id, before_image_url, after_image_url, title, description, sort_order
) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/salon-before-balayage.jpg',
   '/images/placeholders/salon-after-balayage.jpg',
   'Balayage Transformation',
   'Hand-painted balayage over previously single-process colour, from flat and dark to dimensional and sun-kissed.',
   1),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/salon-before-color-correction.jpg',
   '/images/placeholders/salon-after-color-correction.jpg',
   'Colour Correction',
   'A two-session correction from uneven, brassy box colour to an even, salon-fresh shade.',
   2),

  ('b1a7c3d0-0000-4000-8000-000000000001',
   '/images/placeholders/salon-before-cut-style.jpg',
   '/images/placeholders/salon-after-cut-style.jpg',
   'Cut & Style Refresh',
   'A precision cut and blowout that took several inches off length while adding shape and movement.',
   3);


-- ============ STATS ============
-- Requires migration 0002 (or a schema.sql from that point on).
INSERT INTO stats (business_id, label, value, prefix, suffix, sort_order) VALUES
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Clients styled',      9400, NULL, '+',  1),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Average rating',        4.9, NULL, '/5', 2),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Years on Belden Lane',   11, NULL, NULL, 3),
  ('b1a7c3d0-0000-4000-8000-000000000001', 'Colour services from',  135, '$', NULL, 4);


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
  'The Gilded Chair | Hair Colour & Styling Salon',
  'Downtown San Francisco hair salon specialising in balayage, colour correction and precision cutting. Book online in minutes.',
  ARRAY['hair salon san francisco', 'balayage san francisco', 'colour correction salon', 'the gilded chair', 'belden lane salon'],
  'About The Gilded Chair | Colour Studio on Belden Lane',
  'Founded in 2014, The Gilded Chair has grown into a team of four stylists specialising in colour correction, balayage and bridal styling.',
  'Services & Pricing | The Gilded Chair',
  'Haircuts, balayage, full colour, colour correction and treatments. View current pricing for The Gilded Chair.',
  'Book an Appointment | The Gilded Chair',
  'Find us at 48 Belden Lane, San Francisco. Opening hours, directions and online booking.',
  NULL,
  NULL,
  NULL
);

COMMIT;
