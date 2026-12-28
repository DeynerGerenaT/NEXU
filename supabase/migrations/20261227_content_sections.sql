-- NEXUS: asignación de productos a secciones y fotografía en módulos STEAM.
alter table public.productos
  add column if not exists seccion text not null default 'general'
  check (seccion in ('general','cctv','steam','prototipado'));

alter table public.modulos
  add column if not exists imagen_url text;

create index if not exists proyectos_publicados_categoria_idx
  on public.proyectos (categoria, created_at desc) where publicado = true;
create index if not exists productos_publicados_seccion_idx
  on public.productos (seccion, created_at desc) where publicado = true;
create index if not exists modulos_publicados_nivel_idx
  on public.modulos (nivel, orden) where publicado = true;
create index if not exists galeria_publicada_categoria_idx
  on public.galeria (categoria, created_at desc) where publicado = true;
