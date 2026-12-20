-- Étape 6 : matières suivies (maths, physique-chimie).
-- À coller dans Supabase > SQL Editor, puis "Run".

-- Matières suivies par l'élève : 'maths' et/ou 'pc' (physique-chimie). Par défaut : maths.
alter table public.eleves add column if not exists matieres text[] not null default array['maths'];
alter table public.eleves drop constraint if exists eleves_matieres_valides;
alter table public.eleves add constraint eleves_matieres_valides
  check (cardinality(matieres) >= 1 and matieres <@ array['maths', 'pc']);

-- L'espace élève reçoit aussi ses matières (le type de retour change : on recrée la fonction).
drop function if exists public.ma_fiche();
create function public.ma_fiche()
returns table (id uuid, prenom text, nom text, classe text, maths_expertes boolean, matieres text[])
language sql stable security definer set search_path = public as $$
  select e.id, e.prenom, e.nom, e.classe, e.maths_expertes, e.matieres
  from eleves e
  where e.email_acces is not null
    and lower(e.email_acces) = lower(auth.jwt() ->> 'email')
  limit 1;
$$;
revoke execute on function public.ma_fiche() from public, anon;
grant execute on function public.ma_fiche() to authenticated;
