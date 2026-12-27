# Despliegue de NEXUS en Vercel

La aplicación Vite activa está en la raíz del repositorio.

En Vercel → Project → Settings → Build and Deployment configura:

- Root Directory: `./`
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm ci`

Agrega estas variables en los entornos Production, Preview y Development según corresponda:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Después de cambiar variables, vuelve a desplegar. Nunca expongas `service_role` en el navegador.

Prueba la rama de integración como Preview antes de promover sus cambios a Production.
