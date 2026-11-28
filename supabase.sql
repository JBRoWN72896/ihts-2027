-- ============================================================
--  Base de données de l'appli IHTS
--  À coller dans Supabase > SQL Editor > New query, puis "Run".
-- ============================================================

create table if not exists public.ihts (
  agent       text primary key,
  choix       jsonb not null default '{}'::jsonb,
  complet     boolean not null default false,
  updated_at  timestamptz not null default now()
);

alter table public.ihts enable row level security;

-- Tout le monde peut lire, ajouter et modifier (pas de suppression).
drop policy if exists "lecture" on public.ihts;
drop policy if exists "ajout"   on public.ihts;
drop policy if exists "modif"   on public.ihts;

create policy "lecture" on public.ihts for select to anon using (true);
create policy "ajout"   on public.ihts for insert to anon with check (true);
create policy "modif"   on public.ihts for update to anon using (true) with check (true);

grant select, insert, update on public.ihts to anon;
