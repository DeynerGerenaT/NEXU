-- Contenido editable de la página principal NEXUS.
create table if not exists public.home_content (
  key text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.home_content enable row level security;

drop policy if exists "publico_lee_home_content" on public.home_content;
create policy "publico_lee_home_content" on public.home_content
  for select to anon, authenticated using (key = 'homepage');

drop policy if exists "auth_gestiona_home_content" on public.home_content;
create policy "auth_gestiona_home_content" on public.home_content
  for all to authenticated using (true) with check (true);
