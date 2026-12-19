-- Étape 4 bis : distinguer clairement les comptes prof des comptes élève.
-- À coller dans Supabase > SQL Editor, en remplaçant VOTRE_EMAIL par l'e-mail
-- de votre compte prof, puis "Run".

create table if not exists public.profs (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.profs enable row level security;
drop policy if exists "prof se voit" on public.profs;
create policy "prof se voit" on public.profs for select using (user_id = auth.uid());

insert into public.profs (user_id)
select id from auth.users where lower(email) = lower('VOTRE_EMAIL')
on conflict do nothing;

create or replace function public.est_prof()
returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profs where user_id = auth.uid());
$$;
revoke execute on function public.est_prof() from public, anon;
grant execute on function public.est_prof() to authenticated;

-- Seul un compte prof peut créer des fiches élèves.
drop policy if exists "prof ajoute ses eleves" on public.eleves;
create policy "prof ajoute ses eleves" on public.eleves
  for insert with check (prof_id = auth.uid() and public.est_prof());
