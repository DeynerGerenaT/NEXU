# Imágenes estáticas de NEXUS

Coloca aquí las imágenes que forman parte fija del diseño del sitio (no las que quieras cambiar desde el panel).

## Organización recomendada

```
public/
  images/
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

## Cómo utilizarlas en React

Los archivos de esta carpeta se publican desde la raíz del sitio. Ejemplo:

```jsx
<img src="/images/home/hero-cctv.webp" alt="Instalación de cámaras de seguridad" />
```

En Vercel no agregues `/public` a la ruta: usa `/images/...`.

## Recomendaciones

- Preferir WebP o AVIF para fotografías.
- Para el banner principal: 1600 × 900 px aproximadamente.
- Para tarjetas: 900 × 650 px aproximadamente.
- Usa nombres cortos, sin espacios, tildes ni caracteres especiales.
- Optimiza el peso de las imágenes antes de subirlas.
- No guardes aquí archivos privados de clientes ni documentos sensibles.

**Importante:** las imágenes que quieras subir o reemplazar desde el panel administrativo deben ir a Supabase Storage, no a esta carpeta. Esta carpeta requiere un commit y un nuevo despliegue para actualizar el sitio.
