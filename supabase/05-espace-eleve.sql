-- Étape 4 : espace élève.
-- À coller dans Supabase > SQL Editor, puis "Run".

-- E-mail avec lequel l'élève se connecte (un seul élève par e-mail).
alter table public.eleves add column if not exists email_acces text;
create unique index if not exists eleves_email_acces_unique on public.eleves (lower(email_acces));

-- L'élève n'a aucun accès direct aux tables : il passe par ces trois fonctions,
-- qui ne renvoient que ses propres données, sans les objectifs ni les observations.

create or replace function public.ma_fiche()
returns table (id uuid, prenom text, nom text, classe text, maths_expertes boolean)
language sql stable security definer set search_path = public as $$
  select e.id, e.prenom, e.nom, e.classe, e.maths_expertes
  from eleves e
  where e.email_acces is not null
    and lower(e.email_acces) = lower(auth.jwt() ->> 'email')
  limit 1;
$$;

create or replace function public.mes_seances()
returns table (id uuid, date date, travail text, a_faire text, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select s.id, s.date, s.travail, s.a_faire, s.created_at
  from seances s
  join eleves e on e.id = s.eleve_id
  where e.email_acces is not null
    and lower(e.email_acces) = lower(auth.jwt() ->> 'email');
$$;

create or replace function public.mes_notions()
returns table (notion_id text, statut text)
language sql stable security definer set search_path = public as $$
  select n.notion_id, n.statut
  from notions_eleves n
  join eleves e on e.id = n.eleve_id
  where e.email_acces is not null
    and lower(e.email_acces) = lower(auth.jwt() ->> 'email');
$$;

revoke execute on function public.ma_fiche(), public.mes_seances(), public.mes_notions() from public, anon;
grant execute on function public.ma_fiche(), public.mes_seances(), public.mes_notions() to authenticated;
