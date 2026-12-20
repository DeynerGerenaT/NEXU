# Recursos visuales de NEXUS

Usa esta carpeta para imágenes fijas que forman parte del diseño del sitio.

Estructura recomendada:

```
public/images/
  brand/
    logo-nexus.svg
  home/
    hero-cctv.webp
  services/
    cctv.webp
    structured-cabling.webp
    steam.webp
    prototyping.webp
  projects/
    proyecto-ejemplo.webp
```

En React, referencia los archivos desde la raíz pública, sin escribir `public`:

```jsx
<img src="/images/home/hero-cctv.webp" alt="Instalación de cámaras de seguridad" />
```

Recomendaciones: fotografía WebP/AVIF, nombres sin espacios ni tildes, banners de aproximadamente 1600 × 900 px y tarjetas de 900 × 650 px. Optimiza el peso antes de subir.

No guardes aquí documentos privados ni fotografías de clientes sin autorización. El contenido que quieras cambiar desde el panel debe subirse a Supabase Storage, no a GitHub.
