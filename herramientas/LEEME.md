# Imágenes generadas

`compartir.png`, `icono-180.png`, `icono-512.png` y las capturas de muestra salen de estos HTML con Chrome
sin ventana. Desde la carpeta raíz del repositorio:

```bash
C="google-chrome --headless=new --hide-scrollbars --allow-file-access-from-files"
$C --window-size=1200,630 --screenshot=$PWD/compartir.png "file://$PWD/herramientas/compartir.html"
$C --window-size=180,180 --default-background-color=00000000 --screenshot=$PWD/icono-180.png "file://$PWD/herramientas/icono.html"
$C --window-size=512,512 --default-background-color=00000000 --screenshot=$PWD/icono-512.png "file://$PWD/herramientas/icono.html"
```

`captura.html?n=1&t=Texto` dibuja una captura de muestra; solo hace falta hasta que estén las de verdad.
Si cambia el icono, cambia `icono.svg` y vuelve a generar los PNG.
