# Imágenes generadas

`compartir.png`, `compartir-en.png`, `icono-180.png` e `icono-512.png` salen de estos HTML con Chrome
sin ventana. Desde la carpeta raíz del repositorio:

```bash
C="google-chrome --headless=new --hide-scrollbars --allow-file-access-from-files"
$C --window-size=1200,630 --screenshot=$PWD/compartir.png "file://$PWD/herramientas/compartir.html"
$C --window-size=1200,630 --screenshot=$PWD/compartir-en.png "file://$PWD/herramientas/compartir.html?en"
$C --window-size=180,180 --default-background-color=00000000 --screenshot=$PWD/icono-180.png "file://$PWD/herramientas/icono.html"
$C --window-size=512,512 --default-background-color=00000000 --screenshot=$PWD/icono-512.png "file://$PWD/herramientas/icono.html"
```

Si cambia el icono, cambia `icono.svg` y vuelve a generar los PNG.
