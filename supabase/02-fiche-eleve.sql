-- Étape 2 : fiche élève (objectifs + journal des séances).
-- À coller dans Supabase > SQL Editor, puis "Run".

alter table public.eleves add column if not exists objectifs text not null default '';

create table if not exists public.seances (
  id            uuid primary key default gen_random_uuid(),
  eleve_id      uuid not null references public.eleves(id) on delete cascade,
  prof_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  date          date not null default current_date,
  travail       text not null,
  observations  text not null default '',
  a_faire       text not null default '',
  created_at    timestamptz not null default now()
);

alter table public.seances enable row level security;

-- Chaque prof ne voit et ne modifie que les séances de ses propres élèves.
create policy "prof lit ses seances" on public.seances
  for select using (prof_id = auth.uid());
create policy "prof ajoute ses seances" on public.seances
  for insert with check (
    prof_id = auth.uid()
    and exists (select 1 from public.eleves e where e.id = eleve_id and e.prof_id = auth.uid())
  );
create policy "prof modifie ses seances" on public.seances
  for update using (prof_id = auth.uid());
create policy "prof supprime ses seances" on public.seances
  for delete using (prof_id = auth.uid());
