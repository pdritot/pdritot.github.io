# pdritot.github.io

Web de **DriToDo** publicada con GitHub Pages: la página de descarga (`index.html`) y la política de
privacidad (`privacidad.html`), que Google pide para la pantalla de consentimiento de la app. El código de
la app está en el repositorio privado `pdritot/DriToDo`.

## Qué hay

| Archivo | Para qué |
|---|---|
| `index.html` | Página de descarga. Estática y sin JavaScript. Textos de la maqueta «WebClaro» de Ventas. |
| `estilos.css` | Estilos con los dos temas (ver abajo). |
| `privacidad.html` | Política de privacidad (la enlaza Google Cloud). No se ha tocado. |
| `icono.svg` | Icono nuevo «C · Check que es reloj» (favicon y cabecera). |
| `icono-180.png`, `icono-512.png` | El icono en PNG: icono de acceso directo en el móvil y datos estructurados. |
| `compartir.png` | Imagen de 1200 × 630 que sale al compartir el enlace (WhatsApp, Telegram, redes). |
| `capturas/captura-1.png` … `captura-4.png` | **Capturas de muestra.** Hay que cambiarlas por las de verdad: la 1 («Para hoy») va en la portada; la 2 («Colocar mi día»), la 3 (resumen semanal) y la 4 (objetivos), en «Así se ve». |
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

## Pendiente (enlaces marcados en el HTML)

Cada enlace que falta lleva `href="#"`, la clase `pendiente` y un comentario `<!-- PENDIENTE: … -->`
encima. Para encontrarlos: buscar `PENDIENTE` en `index.html`.

1. **Descargar para Android**: el enlace fijo a la última versión del repositorio público de APK,
   `https://github.com/pdritot/<repositorio>/releases/latest`. El repositorio aún no existe.
2. **Invítame a un café** (dos botones): la página de Ko-fi.
3. **itch.io** y **Uptodown** (portada y pie).
4. **Quiero probarla**: el formulario de testers de Google Play.
5. **[correo de contacto]** en el pie: el correo de DriToDo.
6. **Capturas**: sustituir `capturas/captura-N.png` por las de verdad con el mismo nombre (vertical, 9:16,
   por ejemplo 1080 × 1920) y, si cambia lo que enseñan, el `alt` y el pie de cada una en `index.html`.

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
