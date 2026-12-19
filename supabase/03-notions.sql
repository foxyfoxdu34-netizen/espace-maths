-- Étape 3 : état des notions du programme pour chaque élève.
-- À coller dans Supabase > SQL Editor, puis "Run".

create table if not exists public.notions_eleves (
  eleve_id    uuid not null references public.eleves(id) on delete cascade,
  notion_id   text not null,
  statut      text not null check (statut in ('non_vue', 'en_cours', 'acquise')),
  prof_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  updated_at  timestamptz not null default now(),
  primary key (eleve_id, notion_id)
);

alter table public.notions_eleves enable row level security;

create policy "prof lit ses notions" on public.notions_eleves
  for select using (prof_id = auth.uid());
create policy "prof ajoute ses notions" on public.notions_eleves
  for insert with check (
    prof_id = auth.uid()
    and exists (select 1 from public.eleves e where e.id = eleve_id and e.prof_id = auth.uid())
  );
create policy "prof modifie ses notions" on public.notions_eleves
  for update using (prof_id = auth.uid());
create policy "prof supprime ses notions" on public.notions_eleves
  for delete using (prof_id = auth.uid());
