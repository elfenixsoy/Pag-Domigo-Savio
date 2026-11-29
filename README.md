# I.E.S. Domingo Savio de Nuñoa
Portal estático de educación secundaria para Nuñoa, Melgar, Puno. HTML, CSS, JavaScript y Bootstrap 5.3.3. La distribución incluye las fotografías y las dependencias locales.

## Abrir el portal
Descomprime el ZIP y abre index.html en Chrome, Edge, Firefox o Safari actual. También puedes servir la carpeta con un servidor estático.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub, por ejemplo domingo-savio-nunoa.
2. Usa **Add file → Upload files** y sube los archivos descomprimidos junto con las carpetas assets, css, js y vendor. Deja index.html en la raíz. Si utilizas Git, incluye .nojekyll.
3. Confirma los cambios en main. En **Settings → Pages**, elige **Deploy from a branch**, la rama que usaste y la carpeta **/(root)**. Guarda.
4. Cuando termine la publicación, abre **Visit site**. El portal utiliza rutas relativas, incluso si la dirección incluye el nombre del repositorio.

## Actividades y uso en clase
En Aula interactiva cada estudiante lee un caso, resuelve tres preguntas y obtiene retroalimentación por respuesta. Se cuenta como completada una actividad que se respondió en su totalidad. El indicador de avance se guarda en ese navegador. No se solicitan nombres ni se transmiten calificaciones. Un dispositivo compartido utiliza el mismo indicador de avance. Para una sesión individual separada, utiliza un perfil de navegador distinto.

## Editar
- **index.html**: presentación, secciones y datos institucionales.
- **js/contenido.js**: textos, preguntas, alternativas y respuestas comentadas; títulos y descripciones de fotografías.
- **js/portal.js**: portada, galería, navegación y evaluación.
- **css/portal.css**: colores, tipografía, diseño adaptable y animaciones con soporte para movimiento reducido.
- **assets/**: escudo e imágenes derivadas de las tres referencias facilitadas. Las imágenes completas de la galería conservan la composición institucional; se excluyó la interfaz de la red social de la captura de portada. Revisa las autorizaciones de uso de las imágenes antes de publicar el sitio de forma abierta.
- **vendor/**: Bootstrap 5.3.3 y su licencia MIT.

Los ejercicios son originales y sus casos son ficticios. La referencia al aniversario se tomó de las fotografías institucionales (2002–2026). Se omitieron datos de contacto, horarios y fechas de actividades sin confirmación institucional.
