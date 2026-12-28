# Para Ti • Año Nuevo 2027 (Estilo Harry Potter)

Experiencia web vertical interactiva lista para **GitHub Pages**, con:

1. **Cuenta regresiva hacia las 00:00 de Venezuela** (`2027-01-01T00:00:00-04:00`).
2. **Bóveda de Gringotts (Teclado numérico)** con clave secreta personalizable.
3. **Sobre con sello de lacre** que al tocarlo despliega la carta en pergamino.
4. **Gramófono / reproductor de vinilo** con brazo animado y respaldo de cajita musical encantada si aún no subes tu MP3.
5. **Álbum de recuerdos ("El Pensadero")** con fotos, notas cortas y visor ampliado.
6. **3 vales mágicos canjeables** con sello de "CANJEADO", fecha/hora guardada en el navegador y botón para copiar el aviso.

## Estructura del proyecto

```text
para-ti-ano-nuevo/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    ├── audio/
    │   └── nuestra-cancion.mp3   (coloca aquí tu canción)
    └── images/
        ├── recuerdo-1.svg        (reemplaza por tus fotos .jpg/.png/.webp)
        ├── recuerdo-2.svg
        ├── recuerdo-3.svg
        └── recuerdo-4.svg
```

## Cómo personalizarlo

Abre `app.js` y edita el bloque superior (`SECRET_PIN` y `CONFIG`):

- **Clave secreta**: cambia `SECRET_PIN = "1810"` por tus 4 dígitos.
- **Carta en pergamino**: edita `CONFIG.envelope` y `CONFIG.letter`.
- **Nuestra canción**: guarda tu archivo como `assets/audio/nuestra-cancion.mp3` y actualiza `CONFIG.song.title` y `CONFIG.song.artist`.
- **Fotos del álbum**: coloca tus fotos en `assets/images/` y actualiza las rutas, fechas, títulos y notas en `CONFIG.memories`.
- **3 vales mágicos**: edita títulos y descripciones en `CONFIG.vouchers`.

## Probar antes del 1 de enero de 2027

Como la cuenta regresiva espera hasta las `00:00` de Venezuela del 1 de enero de 2027, puedes probar el diseño en cualquier momento agregando estos parámetros a la URL:

- `index.html?preview=pin` → abre directamente el teclado numérico.
- `index.html?preview=content` → abre directamente la experiencia completa.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub y sube todos los archivos de esta carpeta.
2. Ve a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, rama `main`, carpeta `/ (root)` y haz clic en **Save**.
4. En 1–2 minutos tu enlace estará activo para compartirlo.
