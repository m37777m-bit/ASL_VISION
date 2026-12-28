BEGIN;

CREATE TABLE IF NOT EXISTS public.vocabulary_suggestions (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    suggestion text NOT NULL CHECK (char_length(btrim(suggestion)) BETWEEN 1 AND 120),
    notes text NOT NULL DEFAULT '' CHECK (char_length(notes) <= 500),
    created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.vocabulary_suggestions ENABLE ROW LEVEL SECURITY;

COMMIT;
