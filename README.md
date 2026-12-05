# Nexus Web

Sitio en React (Vite) con Supabase. Secciones: Inicio, Cableado y CCTV, STEAM, Prototipado y Contacto.

## Despliegue gratuito (sin comandos)

### 1. Supabase (base de datos)
1. supabase.com > New project (guarda la contraseña).
2. SQL Editor > New query > pega todo `supabase/schema.sql` > Run.
3. Project Settings > API: copia **Project URL** y la clave **anon public**.
   (No uses nunca la clave `service_role` en el sitio.)

### 2. GitHub
1. github.com > New repository (nombre: `nexus-web`, privado está bien).
2. "uploading an existing file": arrastra **el contenido** de esta carpeta (no el .zip) > Commit.

### 3. Vercel (publicar)
1. vercel.com > Add New > Project > importa `nexus-web`.
2. Framework: Vite (se detecta solo).
3. Environment Variables: agrega
   - `VITE_SUPABASE_URL` = tu Project URL
   - `VITE_SUPABASE_ANON_KEY` = tu clave anon
4. Deploy. Recibes un enlace `.vercel.app` gratis.

Cada cambio que subas a GitHub genera una vista previa para auditar antes de publicar.

## Cambiar cosas
- WhatsApp, ciudad, nombre y logo: `src/config.js`
- Logo: sube `logo.png` a `/public` y escribe `'/logo.png'` en `logoFile`
- Colores: variables al inicio de `src/styles.css`
- Textos: cada página en `src/pages/`

## Publicar módulos STEAM (sin código)
Supabase > Table Editor > `modulos` > Insert row: nivel (`jardin`, `colegio`, `bachillerato`, `universidad`), título, descripción, `video_url` (enlace de YouTube) y marca `publicado`.
Para videos usa YouTube como "no listado": el almacenamiento de Supabase no es para video.

## Ver mensajes de contacto
Supabase > Table Editor > `contactos`. Solo tú los ves; el público solo puede enviar.

## Probar en tu computador (opcional)
Requiere Node.js 18+. `npm install` y luego `npm run dev`. Copia `.env.example` a `.env`.
