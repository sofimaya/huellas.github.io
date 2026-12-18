# HUELLAS

Web estática del proyecto colaborativo HUELLAS (2026), sistema de estampación modular de creación libre. Diseño adaptado a partir de las seis pantallas del Figma del proyecto.

## Ver la web
Abre `index.html` en un navegador moderno. No requiere instalar paquetes ni ejecutar un servidor; todos los recursos se incluyen localmente.

## Publicar en GitHub Pages
1. Descomprime el ZIP.
2. Crea un repositorio en GitHub y sube **todos** los archivos y carpetas que contiene el ZIP a la raíz del repositorio. Deben verse `index.html`, `styles.css`, `script.js`, `assets/` y `descargas/`.
3. En el repositorio, ve a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y pulsa Save.
5. Tras el despliegue, GitHub Pages mostrará el enlace de la web. Las rutas usan fragmentos (#fabricacion, #modulos, etc.), por lo que también funcionan en un repositorio de proyecto.

## Estructura
- `index.html`: las seis secciones y su contenido.
- `styles.css`: diseño responsive, animaciones y tipografía.
- `script.js`: navegación, laboratorio de mezclas de color y recomposición de módulos en Nosotros.
- `assets/`: gráficos vectoriales originales del proyecto extraídos de los PDFs, ilustraciones recortadas de las últimas capturas ampliadas y fotografía de alta resolución; Google Sans Flex con licencia OFL incluida.
- `descargas/manual-de-uso.pdf`: manual original completo.
- `descargas/plantillas.pdf`: páginas 1–2 del documento original de planimetrías.
- `descargas/caja.pdf`: páginas 3–5 del documento original de planimetrías.

Las planimetrías mantienen el tamaño original de página. Para fabricar debe comprobarse la escala de impresión (100 %), sin ajustar a página. Las mezclas de tinta son aproximaciones digitales; el resultado físico depende de la tinta, la proporción y el soporte. El logo y los gráficos modulares son SVG vectoriales; las ilustraciones y la foto se muestran sin forzar su proporción ni ampliarlas de forma excesiva. La web ocupa todo el ancho disponible y utiliza estilos específicos para portátiles, tablets y móviles. Las cuadrículas aprovechan el espacio vertical disponible sin dejar un bloque de fondo negro innecesario antes del pie de página. La Home y Módulos permiten scroll vertical natural.

Antes de publicar como proyecto de cultura libre, el equipo debe elegir y añadir la licencia correspondiente a su propio código, diseños y documentación; la tipografía ya incorpora su licencia.
