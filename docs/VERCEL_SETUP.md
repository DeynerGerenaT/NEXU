# Despliegue NEXUS en Vercel

El repositorio contiene dos copias del proyecto: una en la raíz y otra dentro de `nexus-web/`. La raíz tiene `package.json`, `vite.config.js`, `vercel.json` y `src/`.

## Configuración recomendada

En Vercel abre el proyecto > Settings > Build and Deployment:

- Root Directory: `./` (raíz del repositorio).
- Framework Preset: Vite.
- Build Command: `npm run build`.
- Output Directory: `dist`.
- Install Command: `npm install` (o el comando que corresponda al lockfile de la raíz).

Si el proyecto Vercel está configurado con Root Directory `nexus-web`, desplegará la copia anidada y no tomará los cambios realizados en `src/` de la raíz.

## Antes de cambiar Root Directory

Comprueba cuál de las dos carpetas corresponde al despliegue actual y qué variables de entorno tiene configuradas. No borres la copia secundaria hasta confirmar que no se utiliza. La recomendación de consolidación es mantener una sola aplicación en la raíz y retirar la copia duplicada en un cambio posterior controlado.

## Variables

Configura `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en Production, Preview y Development según el entorno. No configures la clave `service_role` en variables expuestas al navegador.
