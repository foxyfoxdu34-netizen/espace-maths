-- Étape 7 : niveaux du primaire débloqués pour chaque élève (CP, CE1, CE2, CM1, CM2).
-- À coller dans Supabase > SQL Editor, puis "Run". Peut être relancé sans risque.

-- Vide (null) = rien de choisi : tous les niveaux pour la classe « Primaire »,
-- ou le niveau de l'élève s'il est inscrit en CP, CE1, CE2, CM1 ou CM2.
alter table public.eleves add column if not exists niveaux text[];
alter table public.eleves drop constraint if exists eleves_niveaux_valides;
alter table public.eleves add constraint eleves_niveaux_valides
  check (niveaux is null or (cardinality(niveaux) >= 1 and niveaux <@ array['CP', 'CE1', 'CE2', 'CM1', 'CM2']));

-- L'espace élève reçoit aussi ses niveaux (le type de retour change : on recrée la fonction).
begin;
drop function if exists public.ma_fiche();
create function public.ma_fiche()
returns table (id uuid, prenom text, nom text, classe text, maths_expertes boolean, matieres text[], niveaux text[])
language sql stable security definer set search_path = public as $$
  select e.id, e.prenom, e.nom, e.classe, e.maths_expertes, e.matieres, e.niveaux
  from eleves e
  where e.email_acces is not null
    and lower(e.email_acces) = lower(auth.jwt() ->> 'email')
  limit 1;
$$;
revoke execute on function public.ma_fiche() from public, anon;
grant execute on function public.ma_fiche() to authenticated;
commit;

-- Le site voit la nouvelle colonne tout de suite.
notify pgrst, 'reload schema';
