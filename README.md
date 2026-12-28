# pdritot.github.io

Web de **Checkodile** (checkodile.com) publicada con GitHub Pages: la página de inicio (`index.html`) y la política de
privacidad (`privacidad.html`), que Google pide para la pantalla de consentimiento de la app. El código de
la app está en el repositorio privado `pdritot/DriToDo`.

## Qué hay

| Archivo | Para qué |
|---|---|
| `index.html`, `en/index.html` | Página de inicio en español e inglés, con la descarga de la beta. Si cambia una, cambia la otra. |
| `estilos.css` | Estilos, con tema claro y oscuro (ver abajo). |
| `cocodrilo.js` | La lista de ejemplo de la portada: cada tarea marcada es un bocado. |
| `privacidad.html`, `privacy.html` | Política de privacidad en español e inglés (Google Cloud y Google Play). Si cambia una, cambia la otra. |
| `fuentes/` | Letras de la web (Roboto y Sora, licencias libres), para no pedirlas a Google. |
| `icono.svg` | El cocodrilo de Checkodile (favicon, cabecera y portada). |
| `icono-180.png`, `icono-512.png` | El icono en PNG: icono de acceso directo en el móvil y datos estructurados. |
| `compartir.png`, `compartir-en.png` | Imagen de 1200 × 630 que sale al compartir el enlace (WhatsApp, Telegram, redes). |
| `robots.txt`, `sitemap.xml` | Para los buscadores. El mapa solo lleva las dos portadas: las páginas de privacidad van con `noindex`. |
| `version.txt` | Versión publicada: la app lo mira una vez al día para avisar de versiones nuevas. |
| `herramientas/` | HTML de origen de las imágenes generadas y cómo regenerarlas (`herramientas/LEEME.md`). |

## Concepto

El de la app (decisión 0059 de su repositorio): **el cocodrilo siempre come, o tu tiempo o tus tareas**. Siempre en
positivo: ni pasa hambre ni reprocha nada. La mascota que crece llega en la 0.11, así que la web aún no la cuenta.

## Tema claro y oscuro

La página sigue el tema del navegador (`prefers-color-scheme`). La portada es morada en los dos. Los colores salen del
icono y los que cambian están en las variables de `:root`, al principio de `estilos.css`.

Para ver el otro tema sin cambiar el del móvil: en Chrome de escritorio, DevTools › menú ⋮ › More tools ›
Rendering › «Emulate CSS media feature prefers-color-scheme».

## Descarga

El botón apunta siempre a la última versión publicada en el repositorio de descargas:
`https://github.com/checkodile/descargas/releases/latest/download/checkodile.apk`. En cada versión, el archivo se llama
`checkodile.apk` y no se marca como «pre-release», porque entonces ese enlace no la coge. La propina va a
`https://ko-fi.com/checkodile`.

**El 12 de enero**, con la 1.0: quitar «Beta», el aviso de los fallos y la fecha de la portada.

## Aviso de versión nueva

`version.txt` tiene la versión publicada en la primera línea y el enlace de descarga en la segunda
(solo https; las líneas vacías y las que empiezan por `#` no cuentan). La app lo lee como mucho una vez al
día (`UpdateChecker.kt`, decisión 0033 del repositorio de la app) y, si la publicada es más nueva que la
instalada, enseña una tarjeta con «Descargar». **Al publicar cada versión, cambia la primera línea.**
Ahora dice 0.9.0 (la última cerrada), así que no avisa a nadie.

## SEO y compartir

`index.html` lleva título y descripción, enlace canónico, etiquetas Open Graph y Twitter con
`compartir.png`, y datos estructurados `SoftwareApplication` (Android 8 o superior).

Historial de cambios en `CHANGELOG.md`.
