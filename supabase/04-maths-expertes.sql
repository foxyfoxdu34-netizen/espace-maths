-- Étape 3 bis : indiquer si un élève de Terminale suit les maths expertes.
-- À coller dans Supabase > SQL Editor, puis "Run".
alter table public.eleves add column if not exists maths_expertes boolean not null default false;
