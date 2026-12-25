# pdritot.github.io

Web de **Checkodile** (checkodile.com) publicada con GitHub Pages: la página de inicio (`index.html`) y la política de
privacidad (`privacidad.html`), que Google pide para la pantalla de consentimiento de la app. El código de
la app está en el repositorio privado `pdritot/DriToDo`.

## Qué hay

| Archivo | Para qué |
|---|---|
| `index.html` | Página de inicio, de momento sin descarga. Estática y sin JavaScript. |
| `estilos.css` | Estilos con los dos temas (ver abajo). |
| `privacidad.html`, `privacy.html` | Política de privacidad en español e inglés (Google Cloud y Google Play). Si cambia una, cambia la otra. |
| `fuentes/` | Letras de la web (Roboto, Sora y JetBrains Mono, licencias libres), para no pedirlas a Google. |
| `icono.svg` | El cocodrilo de Checkodile (favicon, cabecera y portada). |
| `icono-180.png`, `icono-512.png` | El icono en PNG: icono de acceso directo en el móvil y datos estructurados. |
| `compartir.png` | Imagen de 1200 × 630 que sale al compartir el enlace (WhatsApp, Telegram, redes). |
| `dritodo/version.txt` | Versión publicada: la app lo mira una vez al día para avisar de versiones nuevas. |
| `herramientas/` | HTML de origen de las imágenes generadas y cómo regenerarlas (`herramientas/LEEME.md`). |

## Tema claro y oscuro

La página sigue el tema del navegador o del móvil (`prefers-color-scheme`), sin botón ni JavaScript:

- **Claro**: el tema «Claro» de la app. Fondo `#F7F6FB`, morado `#5B3FD1`, contenedores `#E9E3FF`,
  `#D9E8FF` y `#D5F2D7`, letra Roboto, botones en píldora.
- **Oscuro**: el tema «Neón» de la app. Fondo `#07070A`, cian `#00F0FF`, lila `#C77DFF`, lima `#B6FF3B`
  con brillo, letra Sora y JetBrains Mono para la etiqueta de arriba, botones de esquina corta.

Todos los colores están en las variables de `:root` al principio de `estilos.css`; el bloque
`@media (prefers-color-scheme: dark)` las cambia. Para retocar un color de un tema basta con cambiar su
variable. El HTML no lleva colores.

Para ver el otro tema sin cambiar el del móvil: en Chrome de escritorio, DevTools › menú ⋮ › More tools ›
Rendering › «Emulate CSS media feature prefers-color-scheme».

## Al publicar la app

La portada dice «Muy pronto para Android». El día de la salida:

1. Cambiar «Muy pronto» por el botón de descarga, con el enlace a la última versión del APK, y añadir los pasos para instalarlo.
2. Añadir los enlaces de Ko-fi, itch.io y Uptodown.
3. Añadir las capturas de verdad.
4. Poner la versión y el enlace en `dritodo/version.txt`.

## Aviso de versión nueva

`dritodo/version.txt` tiene la versión publicada en la primera línea y el enlace de descarga en la segunda
(solo https; las líneas vacías y las que empiezan por `#` no cuentan). La app lo lee como mucho una vez al
día (`UpdateChecker.kt`, decisión 0033 del repositorio de la app) y, si la publicada es más nueva que la
instalada, enseña una tarjeta con «Descargar». **Al publicar cada versión, cambia la primera línea.**
Ahora dice 0.9.0 (la última cerrada), así que no avisa a nadie.

## SEO y compartir

`index.html` lleva título y descripción, enlace canónico, etiquetas Open Graph y Twitter con
`compartir.png`, y datos estructurados `SoftwareApplication` (gratis, Android 8 o superior).

Historial de cambios en `CHANGELOG.md`.
