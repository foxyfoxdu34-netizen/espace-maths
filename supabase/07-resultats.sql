-- Étape 5 : résultats des exercices interactifs.
-- À coller dans Supabase > SQL Editor, puis "Run".

-- Un bilan = une série d'automatismes ou un exercice validé par l'élève.
-- details : { "competence": { "libelle": "...", "ok": 2, "total": 3 }, ... }
create table if not exists public.resultats (
  id uuid primary key default gen_random_uuid(),
  eleve_id uuid not null references public.eleves(id) on delete cascade,
  notion_id text not null,
  mode text not null check (mode in ('Automatismes', 'Exercices')),
  score int not null check (score >= 0),
  total int not null check (total > 0),
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  check (score <= total)
);
create index if not exists resultats_eleve on public.resultats (eleve_id, created_at desc);

alter table public.resultats enable row level security;

-- La prof lit et peut effacer les résultats de ses élèves (elle ne les écrit pas).
drop policy if exists "prof lit les resultats" on public.resultats;
create policy "prof lit les resultats" on public.resultats for select
  using (exists (select 1 from eleves e where e.id = eleve_id and e.prof_id = auth.uid()));
drop policy if exists "prof supprime les resultats" on public.resultats;
create policy "prof supprime les resultats" on public.resultats for delete
  using (exists (select 1 from eleves e where e.id = eleve_id and e.prof_id = auth.uid()));

-- L'élève passe par ces deux fonctions : il n'écrit et ne lit que ses propres résultats.
create or replace function public.enregistrer_resultat(
  p_notion text, p_mode text, p_score int, p_total int, p_details jsonb)
returns void
language plpgsql security definer set search_path = public as $$
declare
  v_eleve uuid;
begin
  select e.id into v_eleve from eleves e
  where e.email_acces is not null
    and lower(e.email_acces) = lower(auth.jwt() ->> 'email')
  limit 1;
  if v_eleve is null then
    raise exception 'compte non relié à une fiche élève';
  end if;
  if length(p_notion) > 200 or pg_column_size(p_details) > 20000 then
    raise exception 'résultat trop volumineux';
  end if;
  insert into resultats (eleve_id, notion_id, mode, score, total, details)
  values (v_eleve, p_notion, p_mode, p_score, p_total, coalesce(p_details, '{}'::jsonb));
end;
$$;

create or replace function public.mes_resultats()
returns table (notion_id text, mode text, score int, total int, details jsonb, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select r.notion_id, r.mode, r.score, r.total, r.details, r.created_at
  from resultats r
  join eleves e on e.id = r.eleve_id
  where e.email_acces is not null
    and lower(e.email_acces) = lower(auth.jwt() ->> 'email')
  order by r.created_at desc;
$$;

revoke execute on function public.enregistrer_resultat(text, text, int, int, jsonb), public.mes_resultats() from public, anon;
grant execute on function public.enregistrer_resultat(text, text, int, int, jsonb), public.mes_resultats() to authenticated;
