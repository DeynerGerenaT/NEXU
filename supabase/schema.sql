-- NEXUS - esquema inicial y políticas de acceso
-- Ejecutar una vez desde Supabase > SQL Editor.
-- Después de crear el usuario en Authentication, agregarlo a public.admin_users
-- siguiendo docs/SUPABASE_SETUP.md.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  created_by text
);
alter table public.admin_users enable row level security;

drop policy if exists "admin_lee_su_registro" on public.admin_users;
create policy "admin_lee_su_registro" on public.admin_users
  for select to authenticated using (user_id = auth.uid());

create or replace function public.is_nexus_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_nexus_admin() from public;
grant execute on function public.is_nexus_admin() to authenticated;

-- CONTACTOS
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
drop policy if exists "auth_actualiza_contactos" on public.contactos;
drop policy if exists "auth_borra_contactos" on public.contactos;
drop policy if exists "admin_gestiona_contactos" on public.contactos;
create policy "admin_gestiona_contactos" on public.contactos
  for all to authenticated using (public.is_nexus_admin()) with check (public.is_nexus_admin());

-- MÓDULOS STEAM
create table if not exists public.modulos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nivel text not null check (nivel in ('jardin','colegio','bachillerato','universidad')),
  titulo text not null,
  descripcion text,
  video_url text,
  material_url text,
  imagen_url text,
  orden int not null default 0,
  publicado boolean not null default false
);
alter table public.modulos enable row level security;
drop policy if exists "publico_lee_modulos_publicados" on public.modulos;
create policy "publico_lee_modulos_publicados" on public.modulos
  for select to anon, authenticated using (publicado = true);
drop policy if exists "auth_gestiona_modulos" on public.modulos;
drop policy if exists "admin_gestiona_modulos" on public.modulos;
create policy "admin_gestiona_modulos" on public.modulos
  for all to authenticated using (public.is_nexus_admin()) with check (public.is_nexus_admin());

-- CLIENTES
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
drop policy if exists "admin_gestiona_clientes" on public.clientes;
create policy "admin_gestiona_clientes" on public.clientes
  for all to authenticated using (public.is_nexus_admin()) with check (public.is_nexus_admin());

-- PROYECTOS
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
drop policy if exists "admin_gestiona_proyectos" on public.proyectos;
create policy "admin_gestiona_proyectos" on public.proyectos
  for all to authenticated using (public.is_nexus_admin()) with check (public.is_nexus_admin());

-- PRODUCTOS Y SERVICIOS
create table if not exists public.productos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  descripcion text,
  categoria text not null default 'general',
  seccion text not null default 'general' check (seccion in ('general','cctv','steam','prototipado')),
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
drop policy if exists "admin_gestiona_productos" on public.productos;
create policy "admin_gestiona_productos" on public.productos
  for all to authenticated using (public.is_nexus_admin()) with check (public.is_nexus_admin());

-- Compatibilidad con instalaciones existentes: agregar campos nuevos sin borrar registros.
alter table public.productos add column if not exists seccion text not null default 'general';
alter table public.modulos add column if not exists imagen_url text;

-- GALERÍA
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
drop policy if exists "admin_gestiona_galeria" on public.galeria;
create policy "admin_gestiona_galeria" on public.galeria
  for all to authenticated using (public.is_nexus_admin()) with check (public.is_nexus_admin());

-- STORAGE: bucket público para lectura de recursos publicados; escritura solo administradores.
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "publico_lee_media" on storage.objects;
create policy "publico_lee_media" on storage.objects
  for select to public using (bucket_id = 'media');

drop policy if exists "auth_sube_media" on storage.objects;
drop policy if exists "auth_borra_media" on storage.objects;
drop policy if exists "admin_sube_media" on storage.objects;
create policy "admin_sube_media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'media' and public.is_nexus_admin());

drop policy if exists "admin_actualiza_media" on storage.objects;
create policy "admin_actualiza_media" on storage.objects
  for update to authenticated
  using (bucket_id = 'media' and public.is_nexus_admin())
  with check (bucket_id = 'media' and public.is_nexus_admin());

drop policy if exists "admin_borra_media" on storage.objects;
create policy "admin_borra_media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'media' and public.is_nexus_admin());


-- CONTENIDO EDITABLE DE LA PÁGINA PRINCIPAL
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
drop policy if exists "admin_gestiona_home_content" on public.home_content;
create policy "admin_gestiona_home_content" on public.home_content
  for all to authenticated
  using (public.is_nexus_admin())
  with check (public.is_nexus_admin());
