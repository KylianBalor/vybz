-- VYBZ : base de données du site (Supabase)
-- Une table « docs » qui imite la base de la preview Claude : chaque document a un chemin (ex. products/odin, data/users/<uid>/profile).

create table if not exists public.docs (
  path text primary key,
  parent text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create index if not exists docs_parent_idx on public.docs (parent);

create table if not exists public.admins (uid uuid primary key references auth.users(id) on delete cascade);

alter table public.docs enable row level security;
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where uid = auth.uid())
      or exists (select 1 from public.docs where path = 'roles/' || auth.uid()::text and (data->>'admin') = 'true')
$$;

-- Règles d'accès (mêmes règles que la preview) ; w = écriture
create or replace function public.doc_can(p text, w boolean) returns boolean
language sql stable security definer set search_path = public as $$
  select case when public.is_admin() then true else (
    select case
      when c = 'data' then s2 = 'users' and u is not null and s3 = u
      when c in ('orders','applications','cmix','tickets','evint','learnbuy') then u is not null and s2 = u
      when c = 'cmixout' then (not w) and u is not null and s2 = u
      when c in ('ambsales','evsales','tkused','learnsales') then (not w) or (u is not null and s2 = u)
      when c in ('ambassadors','compta','evcost','messages','newsletter') then false
      when c = 'roles' then (not w) and u is not null and s2 = u
      when c in ('files','learnc') then (not w) and u is not null
      else not w
    end
    from (select split_part(p,'/',1) c, split_part(p,'/',2) s2, split_part(p,'/',3) s3, auth.uid()::text u) s
  ) end
$$;

-- Version des règles : l'espace admin du site affiche un rappel quand la base est en retard sur le site
create or replace function public.schema_version() returns int
language sql immutable as $$ select 20261222 $$;

drop policy if exists docs_read on public.docs;
drop policy if exists docs_ins on public.docs;
drop policy if exists docs_upd on public.docs;
drop policy if exists docs_del on public.docs;
create policy docs_read on public.docs for select using (public.doc_can(path, false));
create policy docs_ins on public.docs for insert with check (public.doc_can(path, true));
create policy docs_upd on public.docs for update using (public.doc_can(path, true)) with check (public.doc_can(path, true));
create policy docs_del on public.docs for delete using (public.doc_can(path, true));

-- Formulaire de contact et newsletter : tout visiteur peut déposer un message (ajout seulement, taille limitée), seul un admin peut lire
drop policy if exists docs_post on public.docs;
create policy docs_post on public.docs for insert to anon, authenticated
  with check (parent in ('messages','newsletter') and path = parent || '/' || id and id ~ '^[A-Za-z0-9_-]{8,64}$' and length(data::text) < 8000);

drop policy if exists admins_read on public.admins;
create policy admins_read on public.admins for select using (uid = auth.uid());

grant select, insert, update, delete on public.docs to anon, authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.schema_version() to anon, authenticated;

do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;

-- Fichiers (images, extraits, livrables)
insert into storage.buckets (id, name, public) values ('assets', 'assets', true) on conflict (id) do nothing;
drop policy if exists vybz_up on storage.objects;
drop policy if exists vybz_del on storage.objects;
create policy vybz_up on storage.objects for insert to authenticated with check (bucket_id = 'assets');
create policy vybz_del on storage.objects for delete to authenticated using (bucket_id = 'assets' and (owner = auth.uid() or public.is_admin()));
