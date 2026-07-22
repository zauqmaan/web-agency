-- 0001 — hero image on the business row
--
-- Adds a client-editable hero image, resolved database-first with the template's
-- images.hero as the fallback (the same pattern as the brand colours).
--
-- Safe to run more than once: ADD COLUMN IF NOT EXISTS is a no-op if the column
-- is already there. No data is read, written or dropped.
--
-- Run this in the Supabase SQL Editor against any project whose schema was
-- created before this migration existed. New projects get these columns from
-- supabase/schema.sql and do not need it.

ALTER TABLE business
  ADD COLUMN IF NOT EXISTS hero_image_url TEXT;

-- Alt text lives beside the image rather than being derived from the business
-- name: a hero photo carries its own meaning, and CLAUDE.md §6 requires real
-- alt text on every image. NULL means "decorative" and renders alt="".
ALTER TABLE business
  ADD COLUMN IF NOT EXISTS hero_image_alt TEXT;
