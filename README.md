# SuperCollage

Web app para hacer collages de fotos desde el móvil (pensada para iPhone/Safari).

- **Galería**: elegir hasta 7 fotos, cambiarlas, reordenarlas o quitarlas.
- **Diseño**: fotos en fila (horizontal), en columna (vertical) o en rejilla.
- **Bordes**: borde exterior, interior e inferior, en blanco o negro.
- **Aspecto**: 1:1, 4:5, 3:4, 2:3, 9:16, 9:19.5, en vertical u horizontal.
- Arrastra cada foto para encuadrarla y pellizca para hacer zoom.
- **Exportar**: JPG a calidad máxima, 4096 px en el lado largo.
- **Guardar y abrir**: pantalla inicial con «Nuevo collage» y «Abrir collage». Los collages se guardan en el propio dispositivo (IndexedDB) con sus fotos originales, para volver a editarlos o exportarlos.

Es un único `index.html` estático, sin dependencias ni compilación. Las fotos no salen del dispositivo.
