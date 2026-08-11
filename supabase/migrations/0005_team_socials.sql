-- 0005 — team social links
--
-- `team` shipped with linkedin_url alone, which only fits the professional
-- templates. A stylist, a trainer or a chef is far likelier to have Instagram
-- or TikTok than LinkedIn, so a team member now carries the same six networks
-- the `business` row already does.
--
-- One column per network, matching business(facebook_url … tiktok_url),
-- rather than a JSONB blob: the column names are then identical on both
-- tables, so SOCIAL_FIELDS in src/components/ui/SocialIcon.tsx can index
-- either row, and each field validates through the same optionalSocialUrl()
-- as the business settings form. linkedin_url already exists and is left
-- alone — existing values keep working untouched.
--
-- Nullable with no default: a member with no socials stores NULLs and
-- TeamGrid renders no icon row at all.
--
-- Safe to run more than once: ADD COLUMN IF NOT EXISTS. No data is read,
-- written or dropped, and no policy changes — `team` is public-read
-- (USING (true)) and these columns are public contact details like the rest
-- of the row.
--
-- Run this in the Supabase SQL Editor. New projects get it from schema.sql.

ALTER TABLE team ADD COLUMN IF NOT EXISTS facebook_url  TEXT;
ALTER TABLE team ADD COLUMN IF NOT EXISTS instagram_url TEXT;
ALTER TABLE team ADD COLUMN IF NOT EXISTS twitter_url   TEXT;
ALTER TABLE team ADD COLUMN IF NOT EXISTS youtube_url   TEXT;
ALTER TABLE team ADD COLUMN IF NOT EXISTS tiktok_url    TEXT;
