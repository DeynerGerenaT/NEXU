# NEXUS Web

Aplicación React 18 + Vite + Supabase para seguridad electrónica, educación STEAM, prototipado e ingeniería electrónica/IoT.

## Inicio rápido

```bash
npm ci
npm run dev
```

## Funciones

- Sitio público: Inicio, Cableado/CCTV, STEAM, Prototipado y Contacto.
- Panel privado: clientes, proyectos, productos, galería, módulos STEAM y mensajes.
- Editor de contenido de Inicio en `/admin/pagina-principal`.
- Imágenes administrables en Supabase Storage, bucket `media`.
- Acceso administrativo restringido por UUID en `public.admin_users` y políticas RLS.

## Archivos clave

- Rutas: `src/App.jsx`
- Inicio: `src/pages/Home.jsx`
- Editor de Inicio: `src/pages/admin/Homepage.jsx`
- Seguridad del panel: `src/components/AdminLayout.jsx`
- Login: `src/pages/admin/Login.jsx`
- Estilos: `src/styles.css`
- Configuración de marca: `src/config.js`
- Supabase y permisos: `supabase/schema.sql`

## Configuración necesaria

1. Ejecuta el SQL completo de `supabase/schema.sql` en Supabase.
2. Crea el usuario en Authentication → Users.
3. Inserta su UUID en `public.admin_users` (instrucciones en `docs/SUPABASE_SETUP.md`).
4. Configura `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en Vercel.

## Documentación completa

Consulta [docs/CONSOLIDACION.md](docs/CONSOLIDACION.md) para el mapa de carpetas, rutas de cada archivo, inventario de las 48 imágenes y checklist de pruebas.

Consulta [docs/VERCEL_SETUP.md](docs/VERCEL_SETUP.md) para el despliegue.

**No promuevas esta rama a producción hasta que el workflow Build y las pruebas funcionales de Supabase/Vercel hayan terminado correctamente.**
