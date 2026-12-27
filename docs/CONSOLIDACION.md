# Guía de consolidación y mapa de archivos NEXUS

## Alcance

Esta versión candidata parte de `main` y toma mejoras seleccionadas de las ramas auxiliares:
- `feature/homepage-editable-content`: inicio editable y editor administrativo.
- `fix/admin-security-and-setup`: autorización explícita de administradores, RLS y configuración.
- `docs/media-assets-guide`: convenciones para imágenes y modelos estáticos.

No se fusionaron las ramas completas porque contienen copias secundarias de la aplicación bajo `nexus-web/`, cambios parciales y configuraciones que no deben sustituir la raíz de producción. Esta rama conserva una sola aplicación activa en la raíz.

## Mapa íntegro de carpetas y archivos de la aplicación

```text
NEXU/
├── .env.example
├── .gitignore
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── CONSOLIDACION.md
│   ├── SUPABASE_SETUP.md
│   └── VERCEL_SETUP.md
├── index.html
├── package.json
├── package-lock.json
├── public/
│   ├── favicon.png
│   ├── favicon.svg
│   ├── images/
│   │   └── README.md
│   └── models/
│       └── README.md
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   ├── config.js
│   ├── components/
│   │   ├── AdminLayout.jsx
│   │   ├── Layout.jsx
│   │   └── Logo.jsx
│   ├── hooks/
│   │   └── useAuth.js
│   ├── lib/
│   │   └── supabase.js
│   └── pages/
│       ├── Home.jsx
│       ├── Cctv.jsx
│       ├── Steam.jsx
│       ├── Prototipado.jsx
│       ├── Contacto.jsx
│       └── admin/
│           ├── Login.jsx
│           ├── Dashboard.jsx
│           ├── Homepage.jsx
│           ├── Clientes.jsx
│           ├── Proyectos.jsx
│           ├── Productos.jsx
│           ├── Galeria.jsx
│           ├── Modulos.jsx
│           └── Mensajes.jsx
├── supabase/
│   └── schema.sql
├── vercel.json
└── vite.config.js
```

Los archivos de salida compilada `dist/` que ya existen en el repositorio no son archivos fuente. Vite los vuelve a generar con `npm run build`; no edites manualmente los archivos hash dentro de `dist/assets/`.

## Qué archivo controla cada parte

| Necesidad | Archivo o carpeta que debes reemplazar/editar |
|---|---|
| Rutas y páginas habilitadas | `src/App.jsx` |
| Página principal y sus valores de respaldo | `src/pages/Home.jsx` |
| Editor de la página principal en administración | `src/pages/admin/Homepage.jsx` |
| Menú y protección del panel administrativo | `src/components/AdminLayout.jsx` |
| Inicio de sesión | `src/pages/admin/Login.jsx` |
| Estilos visuales completos | `src/styles.css` |
| WhatsApp, nombre, ciudad y datos de marca | `src/config.js` |
| Cliente y conexión Supabase | `src/lib/supabase.js` |
| Estado de sesión | `src/hooks/useAuth.js` |
| Páginas de servicios | `src/pages/Cctv.jsx`, `Steam.jsx`, `Prototipado.jsx`, `Contacto.jsx` |
| Gestión de clientes/proyectos/productos/galería/STEAM/mensajes | Archivos respectivos en `src/pages/admin/` |
| Tablas, permisos, bucket y contenido editable | `supabase/schema.sql` |
| Variables de entorno de ejemplo | `.env.example` |
| Configuración Vercel | `vercel.json` y `docs/VERCEL_SETUP.md` |

## Rutas disponibles

- `/` — Inicio.
- `/cableado-cctv` — Seguridad electrónica, cámaras y cableado.
- `/steam` — Educación STEAM.
- `/prototipado` — Desarrollo electrónico, prototipado e IoT.
- `/contacto` — Formulario de contacto.
- `/admin/login` — Inicio de sesión.
- `/admin` — Resumen del panel.
- `/admin/pagina-principal` — Editor de textos e imágenes de Inicio.
- `/admin/clientes`, `/admin/proyectos`, `/admin/productos`, `/admin/galeria`, `/admin/modulos`, `/admin/mensajes` — Módulos de administración.

## Inventario de las 48 imágenes solicitadas

Las rutas son propuestas de ubicación para recursos estáticos. Para fotos que se vayan a reemplazar desde el panel, usa Supabase Storage y no `public/`.

### Inicio
1. Banner principal CCTV — `public/images/home/banner-cctv.webp`
2. Cámara domo — `public/images/home/camara-domo.webp`
3. Cámara Bullet — `public/images/home/camara-bullet.webp`
4. Cámara PTZ — `public/images/home/camara-ptz.webp`
5. Cámara térmica — `public/images/home/camara-termica.webp`
6. Instalación de cámaras en empresa — `public/images/home/instalacion-empresa.webp`
7. Instalación de cámaras en vivienda — `public/images/home/instalacion-vivienda.webp`

### Cableado y CCTV
8. Sistema DVR/NVR — `public/images/cctv/dvr-nvr.webp`
9. Rack de comunicaciones — `public/images/cctv/rack-comunicaciones.webp`
10. Cableado estructurado — `public/images/cctv/cableado-estructurado.webp`
11. Canaletas y organización de cableado — `public/images/cctv/canaletas-cableado.webp`
12. Sistema de alarma — `public/images/cctv/sistema-alarma.webp`
13. Sensor de movimiento — `public/images/cctv/sensor-movimiento.webp`
14. Control de acceso — `public/images/cctv/control-acceso.webp`
15. Técnico realizando instalación — `public/images/cctv/tecnico-instalacion.webp`

### STEAM
16. Banner principal STEAM — `public/images/steam/banner-steam.webp`
17. Kit de robótica — `public/images/steam/kit-robotica.webp`
18. Proyecto de electrónica con protoboard — `public/images/steam/proyecto-protoboard.webp`
19. Programación en computador — `public/images/steam/programacion-computador.webp`
20. Impresora 3D — `public/images/steam/impresora-3d.webp`
21. Robot educativo terminado — `public/images/steam/robot-educativo.webp`
22. Estudiantes trabajando en robótica — `public/images/steam/estudiantes-robotica.webp`

### Prototipado
23. Banner principal de prototipado — `public/images/prototipado/banner-prototipado.webp`
24. ControlMeter — `public/images/prototipado/controlmeter.webp`
25. SensorHub — `public/images/prototipado/sensorhub.webp`
26. NodePro — `public/images/prototipado/nodepro.webp`
27. DevKit IoT — `public/images/prototipado/devkit-iot.webp`
28. Prototipo electrónico con ESP32 — `public/images/prototipado/prototipo-esp32.webp`
29. Prototipo con Raspberry Pi — `public/images/prototipado/prototipo-raspberry-pi.webp`
30. Brazo robótico — `public/images/prototipado/brazo-robotico.webp`
31. Impresión 3D de piezas — `public/images/prototipado/impresion-3d-piezas.webp`
32. Proyecto electrónico terminado — `public/images/prototipado/proyecto-electronico.webp`

### Galería de proyectos
33. Proyecto de CCTV terminado — `public/images/proyectos/cctv-terminado.webp`
34. Instalación de rack terminado — `public/images/proyectos/rack-terminado.webp`
35. Instalación de cableado estructurado — `public/images/proyectos/cableado-terminado.webp`
36. Proyecto de alarma instalado — `public/images/proyectos/alarma-instalada.webp`
37. Proyecto de robótica — `public/images/proyectos/robotica.webp`
38. Proyecto de IoT — `public/images/proyectos/iot.webp`
39. Proyecto de impresión 3D — `public/images/proyectos/impresion-3d.webp`
40. Proyecto de prototipado electrónico — `public/images/proyectos/prototipado-electronico.webp`

### Complementarios
41. Logo NEXUS PNG transparente — `public/images/brand/logo-nexus.png`
42. Icono de seguridad — `public/images/icons/seguridad.svg`
43. Icono de instalación — `public/images/icons/instalacion.svg`
44. Icono de soporte técnico — `public/images/icons/soporte-tecnico.svg`
45. Icono de tecnología — `public/images/icons/tecnologia.svg`
46. Icono de soluciones personalizadas — `public/images/icons/soluciones-personalizadas.svg`
47. Equipo técnico trabajando — `public/images/brand/equipo-tecnico.webp`
48. Asesoría técnica — `public/images/brand/asesoria-tecnica.webp`

**Nota:** las carpetas y nombres son una estructura preparada; los 48 archivos gráficos todavía deben cargarse. Para imágenes administrables, súbelas desde el panel a Supabase Storage.

## Supabase: no saltar este paso

La nueva protección exige que la cuenta administradora esté registrada en `public.admin_users`.

1. Ejecuta completo `supabase/schema.sql` en Supabase SQL Editor.
2. Crea o conserva tu usuario en Authentication → Users.
3. Copia su UUID.
4. Ejecuta:

```sql
insert into public.admin_users (user_id)
values ('UUID-REAL-DEL-USUARIO')
on conflict (user_id) do nothing;
```

5. Configura las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en Vercel.

Si no registras el UUID, el usuario podrá iniciar sesión, pero no podrá entrar al panel. Esta restricción es deliberada.

## Pruebas requeridas antes de producción

GitHub Actions ejecuta `npm ci` y `npm run build`. Además, antes de promover a `main`, comprueba manualmente:
- Inicio y todas las rutas públicas.
- Formulario de contacto.
- Login con usuario administrador autorizado.
- Rechazo de una cuenta autenticada no autorizada.
- Guardar y mostrar cambios de la página principal.
- Subir y publicar una imagen de galería y verla sin sesión.
- Vercel Preview con la carpeta raíz como directorio de despliegue.

No se ha añadido un visor 3D ni administración de modelos 3D en esta integración; `public/models/` queda documentada como carpeta reservada.


## Directorio de compilación que ya está versionado

En el `main` de origen también existe una carpeta `dist/` versionada. Es salida generada, no código fuente. Su contenido actual es:

```text
dist/
├── assets/
│   ├── Colaboración STEM en el laboratorio NEXUS.png
│   ├── Instalación profesional de seguridad NexUS.png
│   ├── Laboratorio NEXUS de monitoreo inteligente.png
│   ├── Laboratorio tecnológico de robótica azul (1).png
│   ├── index-4Z3qSEPV.js
│   └── index-5oeKfyGv.css
├── favicon.svg
└── index.html
```

Los nombres hash de JavaScript y CSS pueden cambiar cada vez que se compila. No los edites ni los uses como fuente de desarrollo. La compilación CI genera una salida nueva en `dist/`.

El archivo `.gitignore` contiene actualmente `node_modules`, `dist`, `.env` y `.env.local`; aunque `dist/` está ignorado para nuevas adiciones, sus archivos existentes siguen versionados hasta que se retiren expresamente en una limpieza separada.
