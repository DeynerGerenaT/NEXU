# Nexus Web

Sitio en React (Vite) + Supabase. Incluye:
- Web pública: Inicio, Cableado y CCTV, STEAM, Prototipado, Contacto.
- Panel admin (`/admin`): gestión de clientes, proyectos, productos, galería/fotos, módulos STEAM y mensajes de contacto.

## 1) Configurar Supabase
1. Crea un proyecto en https://supabase.com.
2. En **SQL Editor** pega y ejecuta completo `supabase/schema.sql`.
3. En **Authentication > Users > Add user** crea tu usuario admin (email + contraseña).
4. En **Storage** crea un bucket llamado `media` y márcalo como **Public**.
5. En **Project Settings > API** copia:
   - Project URL
   - `anon public` key (NUNCA uses la `service_role` en el front).

## 2) Variables de entorno
Copia `.env.example` a `.env` y completa:

```env
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anon-publica
```

## 3) Ejecutar en local
Requiere Node.js 18+.

```bash
npm install
npm run dev
```

- Sitio: http://localhost:5173
- Admin: http://localhost:5173/admin/login

## 4) Despliegue (Vercel)
1. Sube este proyecto a GitHub.
2. En Vercel importa el repo (framework Vite).
3. Agrega las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
4. Deploy.

## Qué se gestiona en el panel
- **Clientes**: datos de contacto, empresa, notas, estado.
- **Proyectos**: trabajos/instalaciones, foto, cliente asociado, estado y publicación en web.
- **Productos/servicios**: catálogo con precio, stock, imagen y publicación.
- **Galería/Fotos**: subir imágenes al bucket `media` y copiar URL.
- **Módulos STEAM**: publicar videos/material por nivel.
- **Mensajes**: mensajes recibidos desde el formulario de contacto.

## Personalización rápida
- Nombre, WhatsApp, ciudad, logo: `src/config.js`
- Colores/estilos: `src/styles.css`
- Textos de páginas: `src/pages/`
- Logo: coloca el archivo en `public/` y define `logoFile` en `src/config.js`
