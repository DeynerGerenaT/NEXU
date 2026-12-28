# Configuración inicial de Supabase para NEXUS

El panel necesita un proyecto Supabase configurado antes de poder guardar clientes, proyectos o fotografías.

## 1. Crear el proyecto y configurar variables

1. Crea un proyecto en Supabase.
2. En Project Settings > API copia la Project URL y la clave pública `anon` o publishable.
3. En Vercel > Project > Settings > Environment Variables agrega:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Agrega esas mismas variables a tu archivo local `.env` para desarrollo.
5. Nunca uses `service_role`, claves secretas ni contraseñas en el frontend o GitHub.
6. Vuelve a desplegar Vercel.

## 2. Crear tablas y políticas

1. Abre Supabase > SQL Editor.
2. Copia y ejecuta todo el contenido de `supabase/schema.sql`.
3. El esquema crea las tablas, políticas RLS, función de comprobación de administrador y bucket público `media`.
4. El bucket permite lectura pública de los recursos, pero solo administradores autorizados pueden subir, actualizar o borrar archivos.

## 3. Autorizar el primer administrador

1. En Supabase > Authentication > Users crea el usuario que administrará NEXUS.
2. Copia el UUID de ese usuario.
3. En SQL Editor ejecuta este comando sustituyendo el UUID:

```sql
insert into public.admin_users (user_id)
values ('UUID-REAL-DEL-USUARIO')
on conflict (user_id) do nothing;
```

No guardes correos ni contraseñas en esta tabla. La autorización se relaciona mediante el UUID de Supabase Auth.

## 4. Verificación

- Abre `/admin/login` e inicia sesión.
- Un usuario autenticado que no esté en `admin_users` debe recibir acceso denegado.
- Prueba subir una imagen pequeña desde la galería.
- Comprueba que un visitante anónimo solo puede leer registros publicados y enviar el formulario de contacto.
- No publiques datos personales reales hasta revisar consentimiento, retención y permisos.

## 5. Modelos 3D

El bucket `media` puede almacenar archivos, pero el panel actual todavía no implementa un formulario ni visor 3D. Para ello se debe agregar validación de formato y tamaño, metadatos y un visor compatible con GLB/GLTF. El almacenamiento por sí solo no activa esa función.


## Actualización de contenido dinámico (diciembre de 2026)

Después de desplegar la versión que incorpora catálogo por sección y fotografías para módulos STEAM, ejecuta una sola vez en Supabase SQL Editor:

`supabase/migrations/20261227_content_sections.sql`

La migración es idempotente: agrega `productos.seccion` y `modulos.imagen_url` si no existen, y crea índices de consulta. No elimina ni modifica los registros existentes.

En Administración → Productos, asigna cada producto a la página correspondiente (CCTV, STEAM o Prototipado). La opción «General» no lo publica en ninguna de esas páginas.

En Administración → Galería / Fotos, selecciona CCTV, STEAM o Prototipado para que la fotografía se muestre en la galería pública de esa sección.

Los proyectos con categoría «Otro» se conservan en administración, pero no se publican automáticamente en ninguna página.


## Publicación de tarjetas con fotografías

En Administración → Galería / Fotos:
- Para las tarjetas de capacidades de Prototipado, selecciona **Prototipado - capacidades**.
- Para las tarjetas de tipos de cámara, selecciona **CCTV - tipos de cámara**.
- Para fotografías generales de instalaciones, selecciona **CCTV - instalaciones**, **STEAM** o **Prototipado - galería**.

En Administración → Módulos STEAM, selecciona el nivel, escribe título y descripción, carga la fotografía y marca **Publicado en la web**. Los módulos aparecen como tarjetas en la pestaña del nivel elegido.

En Administración → Proyectos, carga la fotografía, elige CCTV, STEAM o Prototipado y marca **Publicado en la web**. La tarjeta aparece únicamente en el portafolio de esa categoría. La categoría Otro no se publica automáticamente.
