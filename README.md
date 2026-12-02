# 31 días de nosotros

Calendario de Adviento romántico estático y personalizable para dedicar a alguien especial. Está construido con HTML5, CSS3, JavaScript Vanilla, JSON y `localStorage`, sin servidor ni framework.

## Estructura

- `index.html`: entrada de la experiencia.
- `css/`: estilos de bienvenida, calendario, sorpresas, cumpleaños y animaciones.
- `css/music-card.css`: diseño adaptable de las tarjetas de canciones.
- `css/fonts.css`: tipografías locales y estilos de cartas y firmas.
- `js/config.js`: nombre, año, modo de pruebas, pista de fondo, canciones por día y regalo de cumpleaños.
- `data/surprises.json`: las 31 sorpresas y su contenido editable.
- `assets/images/photos/`: fotografías personales.
- `assets/images/birthday/`: recursos del cumpleaños.
- `assets/music/`: archivos de audio.
- `assets/fonts/`: fuentes locales para títulos, textos, cartas y firmas.
- `assets/videos/`: videos personales.

## Personalización

1. Abre `js/config.js` y cambia `year`, `recipient`, `backgroundTrack`, `playlist` y `birthdayGift`. El botón superior reproduce sólo `backgroundTrack`; las canciones de `playlist` permanecen asociadas a sus días.
2. Edita cartas, títulos, preguntas y rutas multimedia en `data/surprises.json`.
3. Copia tus fotografías, canciones y videos en las carpetas correspondientes.
4. No borres las rutas de ejemplo hasta haberlas sustituido; una imagen inexistente se oculta y mantiene el diseño.
5. Para revelar una imagen, video o enlace el día 27, cambia `birthdayGift.type` a `image`, `video` o `link` y coloca la ruta en `content`.

## Modo de pruebas

En `js/config.js` cambia temporalmente:

```js
testMode: { enabled: true, simulatedDate: '2026-12-31' }
```

Así puedes probar días, cumpleaños y el cierre. Antes de publicar vuelve a `enabled: false`. El año se interpreta con la fecha local del dispositivo, sin conversiones UTC.

## Ejecutar localmente

No abras `index.html` con `file://`, porque el navegador bloqueará la carga de `data/surprises.json`. Desde esta carpeta ejecuta:

```bash
python3 -m http.server 8080
```

Luego visita `http://localhost:8080`.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo y sube el contenido de esta carpeta a la rama que uses para Pages.
2. En `Settings → Pages`, selecciona `Deploy from a branch`, la rama y la carpeta `/ (root)`.
3. Espera el despliegue y abre la URL que GitHub muestre.
4. Prueba la página desde móvil y computadora después de sustituir los archivos multimedia.

GitHub Pages sirve estos archivos públicamente. No incluyas contraseñas, claves, datos privados ni contenido que no quieras publicar. `localStorage` sólo guarda el avance y las respuestas del cuestionario en ese navegador/dispositivo; no autentica, no protege secretos y no sincroniza los datos entre dispositivos.

## Notas de mantenimiento

El calendario y la lógica viven en `js/calendar.js`, `js/date-manager.js` y `js/app.js`. El contenido vive en JSON/configuración para que puedas cambiar cartas y multimedia sin reescribir la lógica. Conserva los archivos funcionales y añade nuevas sorpresas siguiendo los tipos existentes.
