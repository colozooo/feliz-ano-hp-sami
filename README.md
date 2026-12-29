# Experiencia Mágica de Año Nuevo (Estilo Hogwarts)

Experiencia web interactiva vertical, pensada para móvil y escritorio, construida en **HTML, CSS y JavaScript puros** (sin dependencias ni procesos de compilación) y lista para publicar directamente en **GitHub Pages**.

## ✨ Qué incluye

1. **Inicio con tocadiscos animado:** la experiencia arranca con un tocadiscos centrado que, al tocarlo, enciende la música ambiental, se desliza suavemente hacia la esquina superior izquierda y revela la pantalla principal. En cualquier momento sirve para silenciar o reactivar el audio.
2. **Cuenta regresiva y capa de Patronus en `<canvas>`:** reloj configurable por fecha y zona horaria acompañado por dos Patronus animados (una nutria plateada-azulada con estela de agua y un fénix dorado-ámbar con chispas y plumas) que reaccionan al llegar a `00:00` y al iniciar la transición.
3. **Bóveda de Gringotts (teclado numérico):** pantalla de clave de 4 dígitos con soporte táctil y de teclado físico. Al acertar, la música cambia de forma fluida con un *crossfade* a la segunda pista.
4. **Apertura y cierre estilo Mapa del Merodeador:** botón de juramento que despliega todo el contenido como un pergamino abriéndose y botón final de cierre que pliega la experiencia en una tarjeta de despedida.
5. **Sobre con sello de lacre y carta en pergamino:** al romper el sello se despliega la carta y el texto aparece progresivamente como tinta encantada (con opción de revelar todo de golpe o volver a cerrar el sobre).
6. **Álbum interactivo (*El Pensadero*):** cuaderno de recortes con portada estilo cuero cosido, animación 3D de paso de hojas, navegación con botones o gesto táctil (*swipe*), collages variados y soporte para **retratos en movimiento** (videos cortos en bucle y sin audio).
7. **Cromo pentagonal de Rana de Chocolate:** tarjeta flotante con paralaje 3D (giroscopio en móvil y puntero en PC), capa metálica rascable para descubrir la imagen y giro 3D al tocar o deslizar para ver la ficha coleccionable del reverso.

---

## 📁 Estructura del proyecto

```text
.
├── index.html          # Estructura y textos generales de la interfaz
├── styles.css          # Diseño visual, animaciones y tamaño del álbum
├── app.js              # Configuración centralizada (CONFIG) y toda la lógica
├── README.md           # Esta guía
└── archivos/
    ├── pista 1.mp3     # Música durante la cuenta regresiva y el teclado
    ├── pista 2.mp3     # Música tras desbloquear la clave (crossfade)
    ├── ranita.jpg      # Imagen del cromo de Rana de Chocolate
    └── album/
        ├── portada-escudo.jpg  # Imagen de la portada del álbum
        ├── foto-1.jpg ...      # Fotos para las 4 hojas del álbum
        ├── video-1.mp4         # Retrato en movimiento (Hoja I, sin audio)
        └── video-2.mp4         # Retrato en movimiento (Hoja III, sin audio)
```

---

## 🛠️ Cómo personalizarlo sin tocar casi código

Casi toda la personalización está centralizada al inicio de **`app.js`**, en las constantes `SECRET_PIN`, `TARGET_DATE` y el objeto `CONFIG`.

### 1. Cuenta regresiva (fecha, hora y zona horaria)
En `app.js`, ajusta `TARGET_DATE` usando formato ISO-8601 con el huso horario que necesites (por ejemplo `-04:00` para Venezuela, `-05:00` para Colombia/Perú, `-03:00` para Argentina/Chile, `+01:00` para España):

```js
const TARGET_DATE = new Date("2027-01-01T00:00:00-04:00").getTime();
```

### 2. Clave secreta del teclado
En `app.js`, cambia los 4 dígitos de `SECRET_PIN`:

```js
const SECRET_PIN = "1234";
```

Si quieres cambiar también la pista que aparece debajo del teclado, edita el texto dentro de `<p class="pin-hint">...</p>` en `index.html`.

### 3. Música y volumen de cada pista
Coloca tus dos archivos `.mp3` dentro de `archivos/` y configura las rutas, volúmenes independientes (`0.0` a `1.0`) y duración del *crossfade* en `CONFIG.audio` dentro de `app.js`:

```js
audio: {
  countdownSrc: "./archivos/pista%201.mp3",
  contentSrc: "./archivos/pista%202.mp3",
  countdownVolume: 0.85,
  contentVolume: 0.425,
  crossfadeMs: 2600,
},
```

> **Tip:** si el nombre de tu archivo contiene espacios, escríbelo con `%20` en la ruta (o usa nombres sin espacios como `pista-1.mp3`).

### 4. Sobre y carta en pergamino
En `app.js`, modifica `CONFIG.envelope` y `CONFIG.letter`:

```js
envelope: {
  to: "Destinatario",
  from: "Remitente",
},
letter: {
  greeting: "Saludo inicial",
  paragraphs: [
    "Primer párrafo de tu carta...",
    "Segundo párrafo de tu carta...",
  ],
  closing: "Despedida,",
  signature: "Tu firma ✨",
},
```

Puedes añadir o quitar párrafos dentro de `paragraphs` separando cada uno con una coma.

### 5. Álbum de recuerdos (fotos, videos y tamaño)
- **Portada:** edita `CONFIG.albumCover` en `app.js` (`crestSrc`, `kicker`, `title`, `subtitle`, `hint`).
- **Fotos y videos:** coloca tus imágenes y videos verticales cortos (`.mp4`) en `archivos/album/` y actualiza las rutas `src` y las notas inferiores (`note`) dentro de `CONFIG.albumPages` en `app.js`.
  - Los elementos con `type: "video"` se reproducen automáticamente en bucle y completamente mudos como fotografías mágicas.
  - Los elementos con `type: "image"` se encuadran automáticamente desde el centro.
- **Tamaño del álbum (PC y móvil):** al principio de `styles.css` (bloque `:root`) puedes ajustar el ancho y alto del álbum con 3 variables:

```css
--album-pc-width: 620px;
--album-pc-height: clamp(500px, calc(100dvh - 110px), 980px);
--album-mobile-height: clamp(450px, calc(100dvh - 104px), 575px);
```

### 6. Cromo de Rana de Chocolate
Reemplaza `archivos/ranita.jpg` (o apunta a otra ruta) y personaliza los textos en `CONFIG.frogCard` dentro de `app.js`:
- `image`: ruta de la foto frontal.
- `stamp`: sello pequeño en la esquina.
- `scratchLabel`: texto grabado sobre la lámina dorada rascable.
- `backTitle`, `fields` y `quote`: ficha coleccionable y frase destacada del reverso.

### 7. Otros textos de la interfaz
Los títulos de cada sección, el texto del botón de apertura, el saludo superior del contenido y la tarjeta final de despedida se pueden editar directamente en `index.html`.

---

## 🔍 Modos de vista previa (para probar antes de la fecha)

Sin cambiar `TARGET_DATE`, puedes abrir cualquier etapa directamente añadiendo un parámetro a la URL:

| Parámetro | Qué muestra |
| :--- | :--- |
| `?preview=ready` | Simula la llegada a `00:00` con el botón **Iniciar** y la animación de transición. |
| `?preview=pin` | Abre directamente el teclado numérico de la bóveda. |
| `?preview=oath` | Abre directamente la pantalla del botón de juramento. |
| `?preview=content` | Abre directamente todo el contenido desplegado con la segunda pista lista. |

---

## 💻 Probar en local y publicar en GitHub Pages

### Prueba local rápida
Desde la carpeta del proyecto puedes levantar un servidor estático sencillo (necesario para que el *crossfade* de audio y las rutas relativas se comporten igual que en producción):

```bash
python -m http.server 5500
```

Luego abre `http://127.0.0.1:5500/` en tu navegador.

### Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube todos los archivos manteniendo la carpeta `archivos/`.
2. Ve a **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**, selecciona la rama `main` y la carpeta `/ (root)`, y guarda los cambios.
4. En un par de minutos tu sitio quedará disponible en la URL de GitHub Pages.
