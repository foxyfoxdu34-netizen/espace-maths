-- Étape 8 : copies envoyées par l'élève à son professeur.
-- À coller dans Supabase > SQL Editor, puis "Run". Peut être relancé sans risque.

-- Une ligne = le dernier envoi d'un travail (ref). Un nouvel envoi remplace le précédent et le remet en « nouvelle ».
create table if not exists public.copies (
  id uuid primary key default gen_random_uuid(),
  eleve_id uuid not null references public.eleves(id) on delete cascade,
  ref text not null,
  titre text not null,
  contenu jsonb not null,
  envoyee_le timestamptz not null default now(),
  vue_le timestamptz,
  unique (eleve_id, ref)
);

alter table public.copies enable row level security;
revoke all on public.copies from anon, authenticated;
grant select, delete on public.copies to authenticated;
grant update (vue_le) on public.copies to authenticated;

-- La prof lit, marque comme vues et supprime les copies de ses élèves (elle ne les modifie pas).
drop policy if exists "prof lit les copies" on public.copies;
create policy "prof lit les copies" on public.copies for select
  using (exists (select 1 from eleves e where e.id = eleve_id and e.prof_id = auth.uid()));
drop policy if exists "prof marque les copies" on public.copies;
create policy "prof marque les copies" on public.copies for update
  using (exists (select 1 from eleves e where e.id = eleve_id and e.prof_id = auth.uid()));
drop policy if exists "prof supprime les copies" on public.copies;
create policy "prof supprime les copies" on public.copies for delete
  using (exists (select 1 from eleves e where e.id = eleve_id and e.prof_id = auth.uid()));

-- L'élève passe par ces deux fonctions : il n'envoie que dans sa propre fiche et ne relit que la date de ses envois.
create or replace function public.envoyer_copie(p_ref text, p_titre text, p_contenu jsonb)
returns timestamptz
language plpgsql security definer set search_path = public as $$
declare
  v_eleve uuid;
  v_date timestamptz;
begin
  select e.id into v_eleve from eleves e
  where e.email_acces is not null
    and lower(e.email_acces) = lower(auth.jwt() ->> 'email')
  limit 1;
  if v_eleve is null then
    raise exception 'compte non relié à une fiche élève';
  end if;
  if p_ref is null or p_titre is null or p_contenu is null
     or length(p_ref) > 400 or length(p_titre) > 300 or octet_length(p_contenu::text) > 500000 then
    raise exception 'copie trop volumineuse';
  end if;
  if (select count(*) from copies c where c.eleve_id = v_eleve and c.ref <> p_ref) >= 300 then
    raise exception 'trop de copies envoyées, demande à ton professeur d''en supprimer';
  end if;
  insert into copies (eleve_id, ref, titre, contenu)
  values (v_eleve, p_ref, p_titre, p_contenu)
  on conflict (eleve_id, ref) do update
    set titre = excluded.titre, contenu = excluded.contenu, envoyee_le = now(), vue_le = null
  returning envoyee_le into v_date;
  return v_date;
end;
$$;

create or replace function public.mes_copies()
returns table (ref text, envoyee_le timestamptz)
language sql stable security definer set search_path = public as $$
  select c.ref, c.envoyee_le
  from copies c
  join eleves e on e.id = c.eleve_id
  where e.email_acces is not null
    and lower(e.email_acces) = lower(auth.jwt() ->> 'email');
$$;

revoke execute on function public.envoyer_copie(text, text, jsonb), public.mes_copies() from public, anon;
grant execute on function public.envoyer_copie(text, text, jsonb), public.mes_copies() to authenticated;

-- Le site voit la nouvelle table tout de suite.
notify pgrst, 'reload schema';
