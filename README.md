# SuperCollage

Web app para hacer collages de fotos desde el móvil, pensada para iPhone y Safari. Funciona sin conexión y las fotos no salen del dispositivo.

<p>
  <img src="docs/capturas/1-inicio.jpg" width="180" alt="Pantalla inicial">
  <img src="docs/capturas/2-editor.jpg" width="180" alt="Editor con cuatro fotos en rejilla">
  <img src="docs/capturas/3-texto.jpg" width="180" alt="Texto VERANO repartido: una letra centrada en cada una de las seis fotos">
  <img src="docs/capturas/4-bordes.jpg" width="180" alt="Bordes negros con borde inferior ancho">
  <img src="docs/capturas/5-exportar.jpg" width="180" alt="Collage en tiras exportado">
</p>

## Qué se puede hacer

- **Galería**: elegir hasta 7 fotos, cambiarlas, reordenarlas, girarlas 90° o quitarlas. Al elegirlas, el collage aparece al momento y cada foto se coloca en su sitio cuando está lista.
- **Encuadre**: arrastrar cada foto para encuadrarla, pellizcar para hacer zoom y girarla con dos dedos. Al pasar cerca de 0°, 90° o 180° se queda recta, y al girar se amplía lo justo para que no asomen esquinas vacías.
- **Diseño**: fotos en fila (horizontal), en columna (vertical) o en rejilla.
- **Bordes**: borde exterior, interior e inferior, en blanco o negro.
- **Aspecto**: 1:1, 4:5, 3:4, 2:3, 9:16 y 9:19.5, en vertical u horizontal.
- **Texto**: varios textos por collage. Se arrastran por el collage, se pellizcan para cambiar el tamaño y se giran con dos dedos. Con doble toque se centran en horizontal; con otro doble toque, también en vertical.
  - 20 fuentes: 8 del sistema y 12 de Google Fonts incluidas en el proyecto.
  - Importar fuentes propias (.ttf, .otf, .woff), que quedan guardadas en el dispositivo.
  - Colores predefinidos o cualquier color.
  - Negrita, que funciona con todas las fuentes, también las importadas.
  - Tamaño con ancho y alto: con el candado cerrado cambian juntos; abierto, por separado (la letra se estira o se estrecha).
  - Espaciado entre letras, en dos modos:
    - **Normal**: el mismo hueco entre letras.
    - **Repartir**: el centro de cada letra cae a la misma distancia, sea ancha o estrecha. **Encajar en fotos** pone esa distancia igual a la de las fotos, para que cada letra quede centrada sobre una foto.
- **Deshacer y rehacer**: hasta 40 pasos, desde la cabecera (o con ⌘Z y ⇧⌘Z en el ordenador).
- **Pantalla completa**: ver el collage tal como quedará, sobre negro y sin marcas de selección.
- **Exportar**: JPG a calidad máxima, de 4096 px en el lado largo, para guardarlo en Fotos o descargarlo.
- **Guardar y abrir**: los collages se guardan en el propio dispositivo (IndexedDB) con sus fotos originales, para volver a editarlos o exportarlos más tarde.

## Usarla

Es una página estática: basta con servir esta carpeta tal cual, en cualquier alojamiento web o en un servidor local (por ejemplo, `python3 -m http.server` dentro de la carpeta).

Para tenerla en el iPhone como una app:

1. Abre en Safari la dirección donde la hayas publicado.
2. Pulsa **Compartir → Añadir a pantalla de inicio**.
3. Ábrela desde el icono: se ve a pantalla completa, como una app.

La primera vez que la abras desde el icono hace falta conexión, porque es entonces cuando guarda su copia en el iPhone. Desde ese momento se abre también sin conexión, y con conexión carga siempre la última versión.

Para que funcione sin conexión, tiene que estar publicada con `https`. En `localhost` también vale.

> **Nota:** iOS guarda algunos ajustes de la web, como el estilo de la barra de estado, en el momento de crear el icono. Si después de una actualización la parte de arriba o de abajo se ve mal, borra el icono y vuelve a añadirlo.

## Cómo está hecha

- Todo está en un `index.html` estático, sin dependencias ni compilación.
- `sw.js` es el *service worker* que guarda la página, las fuentes y los iconos en el dispositivo. La página se pide primero a la red; si falla o tarda más de 2 segundos, se abre la copia guardada. Al añadir o cambiar una fuente o un icono hay que revisar su lista de archivos y subir `VERSION`.
- Las fotos se reducen para la vista previa con `createImageBitmap`, fuera del hilo principal. Al exportar se usan las originales.
- La carpeta `fonts/` lleva las fuentes de Google Fonts (licencia [SIL Open Font License](https://openfontlicense.org)), así que no se pide nada a otros servidores.
- En la app de pantalla de inicio de iOS 26 se corrige un fallo de WebKit ([bug 301108](https://bugs.webkit.org/show_bug.cgi?id=301108)) que dejaba un hueco en la parte de abajo.

Las fotos de las capturas son ilustraciones generadas para este README.
