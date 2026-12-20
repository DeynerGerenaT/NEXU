# Modelos 3D de NEXUS

Carpeta reservada para modelos 3D estáticos versionados con el sitio.

Formatos previstos:
- `.glb`: recomendado para web porque puede empaquetar geometría, materiales y texturas.
- `.gltf`: puede depender de archivos de texturas externos.
- `.stl`: geometría para impresión 3D; normalmente no incluye materiales.

Ejemplo:

```
public/models/prototipos/carcasa-sensor.glb
public/models/prototipos/soporte-camara.stl
```

Desde React, un archivo se referencia como `/models/prototipos/carcasa-sensor.glb`.

**Estado actual:** el panel todavía no implementa carga ni visor 3D. Para administrarlo desde la plataforma habrá que crear el formulario, validar extensión y tamaño, almacenar metadatos y añadir un visor GLB/GLTF (por ejemplo, con Three.js).
