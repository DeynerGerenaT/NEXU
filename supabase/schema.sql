-- ==========================================
-- NEXUS - SCHEMA COMPLETO (Supabase SQL Editor)
-- Pega todo y ejecuta (Run). Es seguro re-ejecutarlo.
-- ==========================================

-- ---------- CONTACTOS (formulario web) ----------
create table if not exists public.contactos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (char_length(nombre) between 2 and 120),
  telefono text not null check (char_length(telefono) between 7 and 30),
  servicio text,
  mensaje text check (char_length(mensaje) <= 2000),
  estado text not null default 'nuevo' check (estado in ('nuevo','atendido','archivado'))
);
alter table public.contactos enable row level security;

drop policy if exists "publico_inserta_contactos" on public.contactos;
create policy "publico_inserta_contactos" on public.contactos
  for insert to anon, authenticated with check (true);

drop policy if exists "auth_lee_contactos" on public.contactos;
create policy "auth_lee_contactos" on public.contactos
  for select to authenticated using (true);

drop policy if exists "auth_actualiza_contactos" on public.contactos;
create policy "auth_actualiza_contactos" on public.contactos
  for update to authenticated using (true) with check (true);

drop policy if exists "auth_borra_contactos" on public.contactos;
create policy "auth_borra_contactos" on public.contactos
  for delete to authenticated using (true);

-- ---------- MODULOS STEAM ----------
create table if not exists public.modulos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nivel text not null check (nivel in ('jardin','colegio','bachillerato','universidad')),
  titulo text not null,
  descripcion text,
  video_url text,
  material_url text,
  orden int not null default 0,
  publicado boolean not null default false
);
alter table public.modulos enable row level security;

drop policy if exists "publico_lee_modulos_publicados" on public.modulos;
create policy "publico_lee_modulos_publicados" on public.modulos
  for select to anon, authenticated using (publicado = true);

drop policy if exists "auth_gestiona_modulos" on public.modulos;
create policy "auth_gestiona_modulos" on public.modulos
  for all to authenticated using (true) with check (true);

-- ---------- CLIENTES ----------
create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  empresa text,
  telefono text,
  email text,
  ciudad text,
  notas text,
  estado text not null default 'activo' check (estado in ('activo','inactivo'))
);
alter table public.clientes enable row level security;

drop policy if exists "auth_gestiona_clientes" on public.clientes;
create policy "auth_gestiona_clientes" on public.clientes
  for all to authenticated using (true) with check (true);

-- ---------- PROYECTOS ----------
create table if not exists public.proyectos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  titulo text not null,
  descripcion text,
  categoria text not null default 'cctv' check (categoria in ('cctv','steam','prototipado','otro')),
  cliente_id uuid references public.clientes(id) on delete set null,
  ubicacion text,
  estado text not null default 'en_progreso' check (estado in ('cotizado','en_progreso','completado','pausado')),
  imagen_url text,
  publicado boolean not null default false,
  fecha date
);
alter table public.proyectos enable row level security;

drop policy if exists "publico_lee_proyectos_publicados" on public.proyectos;
create policy "publico_lee_proyectos_publicados" on public.proyectos
  for select to anon, authenticated using (publicado = true);

drop policy if exists "auth_gestiona_proyectos" on public.proyectos;
create policy "auth_gestiona_proyectos" on public.proyectos
  for all to authenticated using (true) with check (true);

-- ---------- PRODUCTOS / SERVICIOS ----------
create table if not exists public.productos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  descripcion text,
  categoria text not null default 'general',
  precio numeric(12,2),
  imagen_url text,
  publicado boolean not null default false,
  stock int
);
alter table public.productos enable row level security;

drop policy if exists "publico_lee_productos_publicados" on public.productos;
create policy "publico_lee_productos_publicados" on public.productos
  for select to anon, authenticated using (publicado = true);

drop policy if exists "auth_gestiona_productos" on public.productos;
create policy "auth_gestiona_productos" on public.productos
  for all to authenticated using (true) with check (true);

-- ---------- GALERIA / CONTENIDO DEL SITIO ----------
create table if not exists public.galeria (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  titulo text not null,
  descripcion text,
  imagen_url text not null,
  categoria text not null default 'general',
  publicado boolean not null default true
);
alter table public.galeria enable row level security;

drop policy if exists "publico_lee_galeria" on public.galeria;
create policy "publico_lee_galeria" on public.galeria
  for select to anon, authenticated using (publicado = true);

drop policy if exists "auth_gestiona_galeria" on public.galeria;
create policy "auth_gestiona_galeria" on public.galeria
  for all to authenticated using (true) with check (true);

-- ---------- STORAGE (fotos) ----------
-- 1. En Supabase > Storage crea un bucket llamado: media
-- 2. Marca el bucket como PUBLIC (para que la web pueda mostrar las fotos).
-- 3. Luego ejecuta estas politicas:

-- insert into storage.buckets (id, name, public) values ('media','media',true)
-- on conflict (id) do update set public = true;

-- drop policy if exists "publico_lee_media" on storage.objects;
-- create policy "publico_lee_media" on storage.objects
--   for select to public using (bucket_id = 'media');

-- drop policy if exists "auth_sube_media" on storage.objects;
-- create policy "auth_sube_media" on storage.objects
--   for insert to authenticated with check (bucket_id = 'media');

-- drop policy if exists "auth_borra_media" on storage.objects;
-- create policy "auth_borra_media" on storage.objects
--   for delete to authenticated using (bucket_id = 'media');

-- ---------- USUARIO ADMIN ----------
-- Crea el usuario administrador en:
-- Supabase > Authentication > Users > Add user (email + password)
-- Luego usa ese correo/clave para entrar en /admin


-- ---------- CONTENIDO EDITABLE DE LA PÁGINA PRINCIPAL ----------
create table if not exists public.home_content (
  key text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.home_content enable row level security;
drop policy if exists "publico_lee_home_content" on public.home_content;
create policy "publico_lee_home_content" on public.home_content for select to anon, authenticated using (key = 'homepage');
drop policy if exists "auth_gestiona_home_content" on public.home_content;
create policy "auth_gestiona_home_content" on public.home_content for all to authenticated using (true) with check (true);
