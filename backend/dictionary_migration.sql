-- Run after public.signs exists. Existing sign rows can remain as they are.
ALTER TABLE public.signs
    ADD COLUMN IF NOT EXISTS topic text,
    ADD COLUMN IF NOT EXISTS entry_label text,
    ADD COLUMN IF NOT EXISTS variant_name text,
    ADD COLUMN IF NOT EXISTS variant_notes text,
    ADD COLUMN IF NOT EXISTS description text,
    ADD COLUMN IF NOT EXISTS example_english text,
    ADD COLUMN IF NOT EXISTS example_asl text,
    ADD COLUMN IF NOT EXISTS usage_notes text,
    ADD COLUMN IF NOT EXISTS register text;
