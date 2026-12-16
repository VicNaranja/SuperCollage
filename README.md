# SuperCollage

Web app para hacer collages de fotos desde el móvil (pensada para iPhone/Safari).

- **Galería**: elegir hasta 7 fotos, cambiarlas, reordenarlas o quitarlas.
- **Diseño**: fotos en fila (horizontal), en columna (vertical) o en rejilla.
- **Bordes**: borde exterior, interior e inferior, en blanco o negro.
- **Aspecto**: 1:1, 4:5, 3:4, 2:3, 9:16, 9:19.5, en vertical u horizontal.
- **Texto**: varios textos por collage, con 20 fuentes (del sistema y de Google Fonts), color y tamaño. El ancho y el alto se cambian a la vez (candado cerrado) o por separado. Se arrastran por el collage y se pellizcan para cambiar el tamaño. También se pueden importar fuentes propias (.ttf, .otf, .woff), que quedan guardadas en el dispositivo.
- Arrastra cada foto para encuadrarla y pellizca para hacer zoom.
- **Exportar**: JPG a calidad máxima, 4096 px en el lado largo.
- **Guardar y abrir**: pantalla inicial con «Nuevo collage» y «Abrir collage». Los collages se guardan en el propio dispositivo (IndexedDB) con sus fotos originales, para volver a editarlos o exportarlos.

Es un `index.html` estático, sin dependencias ni compilación. La carpeta `fonts/` lleva las fuentes de Google Fonts (licencia SIL Open Font License), para que funcionen sin conexión. Las fotos no salen del dispositivo.
