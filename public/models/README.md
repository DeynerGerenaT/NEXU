# Modelos 3D de NEXUS

Esta carpeta se reserva para modelos 3D estáticos que deban versionarse junto al sitio.

Formatos previstos:
- `.glb` (recomendado para visor web; empaqueta geometría, materiales y texturas).
- `.gltf` (puede requerir archivos de texturas adicionales).
- `.stl` (geometría para impresión 3D; normalmente no contiene materiales).

Ejemplo de organización:

```
public/
  models/
    prototipos/
      carcasa-sensor.glb
      soporte-camara.stl
```

En React, un archivo público se referencia como `/models/prototipos/carcasa-sensor.glb`.

**Estado actual:** el panel administrativo todavía no incluye carga ni visor de modelos 3D. No basta con copiar un archivo aquí para que aparezca automáticamente en el catálogo. La siguiente implementación debe añadir un bucket de Supabase Storage, metadatos del modelo, validación de formatos/tamaño y un visor 3D (por ejemplo, con Three.js).
