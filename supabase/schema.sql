-- Étape 1 : table des élèves de la prof.
-- À coller dans Supabase > SQL Editor, puis "Run".

create table if not exists public.eleves (
  id          uuid primary key default gen_random_uuid(),
  prof_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  prenom      text not null,
  nom         text not null default '',
  classe      text not null,
  created_at  timestamptz not null default now()
);

-- Chaque prof ne voit et ne modifie que ses propres élèves.
alter table public.eleves enable row level security;

create policy "prof lit ses eleves" on public.eleves
  for select using (prof_id = auth.uid());
create policy "prof ajoute ses eleves" on public.eleves
  for insert with check (prof_id = auth.uid());
create policy "prof modifie ses eleves" on public.eleves
  for update using (prof_id = auth.uid());
create policy "prof supprime ses eleves" on public.eleves
  for delete using (prof_id = auth.uid());
