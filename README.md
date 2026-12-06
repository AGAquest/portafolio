<p align="center">
  <img src="og-image.png" alt="AGV · Alejandro González Veliz" width="100%">
</p>

<h1 align="center">Portafolio · Alejandro González Veliz</h1>

<p align="center">
  <strong>Software Architect · Infrastructure · Automation</strong><br>
  Analista Programador · Desarrollo full stack, móvil, cloud e IA aplicada<br>
  <sub>Región de Valparaíso, Chile</sub>
</p>

<p align="center">
  <a href="https://agaquest.github.io/Portafolio/"><img src="https://img.shields.io/badge/Ver_sitio-52D06A?style=for-the-badge&labelColor=0A0F0F&color=52D06A" alt="Ver sitio"></a>
  <a href="https://www.linkedin.com/in/alejandro-gonzalez-veliz-2647b3326/"><img src="https://img.shields.io/badge/LinkedIn-0A0F0F?style=for-the-badge&logoColor=52D06A" alt="LinkedIn"></a>
  <a href="mailto:alejandro.aquest@gmail.com"><img src="https://img.shields.io/badge/Correo-0A0F0F?style=for-the-badge&logo=gmail&logoColor=52D06A" alt="Correo"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-0A0F0F?style=flat-square&logo=html5&logoColor=E8ECEF" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-0A0F0F?style=flat-square&logo=css&logoColor=E8ECEF" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript_ES2020-0A0F0F?style=flat-square&logo=javascript&logoColor=E8ECEF" alt="JavaScript">
  <img src="https://img.shields.io/badge/SVG-0A0F0F?style=flat-square&logo=svg&logoColor=E8ECEF" alt="SVG">
  <img src="https://img.shields.io/badge/Canvas_2D-0A0F0F?style=flat-square&logo=html5&logoColor=E8ECEF" alt="Canvas 2D">
  <img src="https://img.shields.io/badge/Python-0A0F0F?style=flat-square&logo=python&logoColor=E8ECEF" alt="Python">
  <img src="https://img.shields.io/badge/GitHub_Pages-0A0F0F?style=flat-square&logo=githubpages&logoColor=E8ECEF" alt="GitHub Pages">
  <img src="https://img.shields.io/badge/licencia-MIT-52D06A?style=flat-square&labelColor=0A0F0F" alt="Licencia MIT">
</p>

---

## Sobre el proyecto

Portafolio personal con estética cyberpunk, construido **sin frameworks ni dependencias**:
HTML, CSS y JavaScript nativos. Toda la gráfica (logotipo, emblema, íconos, diagrama de
arquitectura y portadas de proyectos) está escrita como **SVG dentro del código**, por lo que
el sitio no carga fotografías ni imágenes de mapa de bits.

El protagonista es el logotipo **AGV**: un ave formada por flechas y líneas de datos. Cada
trazo es una pieza independiente que vuela a su lugar, de modo que el logo se arma y se
desarma en tiempo real con haces de luz que recorren la pantalla.

## Logo en movimiento

| Momento | Comportamiento |
|---|---|
| **Inicio** | Ciclo de 10 s a pantalla completa: cada trazo llega como un haz de luz que sigue la prolongación de su propia línea y lo dibuja; las letras aparecen con un barrido de luz y una onda sale del logo al completarse. Luego se desarma y el ciclo se repite. |
| **Scroll** | Al bajar, el logo del inicio se desarma según el avance del scroll y el ave del menú llega volando; al subir, se vuelve a armar. En Contacto, el logo se arma mientras se baja. |
| **Arranque** | Pantalla de carga tipo terminal con el logo armándose. |
| **Presentación** | Los capítulos 1, 3 y 6 arman el logo con haces de luz sincronizados con la línea de tiempo: avanzar o retroceder el video arma o desarma el logo. |

El motor de animación calcula cada fotograma a partir de dos valores, **armado** y
**desarme** (0 a 1), por lo que funciona igual con un reloj, con el scroll o con la línea de
tiempo del video.

## Secciones

| Sección | Contenido |
|---|---|
| **Inicio** | Nombre con efecto glitch, rol que se escribe solo, lluvia de datos, grilla en perspectiva y emblema AGV con haces de luz. |
| **Presentación** | Animación vectorial de 24 s en 6 capítulos, con línea de tiempo, capítulos navegables y proyectos interactivos. |
| **Perfil** | Presentación profesional, habilidades blandas, ficha técnica y carrusel de formación e hitos. |
| **Habilidades** | Rueda giratoria con 8 áreas: Software, Backend, Frontend, Móvil, Cloud, IA, Datos y Equipo. |
| **Proyectos** | Carrusel 3D con los proyectos destacados y el diagrama de arquitectura AWS. |
| **Laboratorio** | Terminal interactiva y cliente en vivo de la [API de tickets](https://django-api-gestion.onrender.com/api/tickets/) desplegada en Render. |
| **Contacto** | Logo horizontal animado, correo, LinkedIn y GitHub. |

## Proyectos destacados

| Proyecto | Tecnologías | Enlaces |
|---|---|---|
| API de tickets de soporte | Python · Django · DRF · Render | [Código](https://github.com/AGAquest/django-api-gestion) · [API en vivo](https://django-api-gestion.onrender.com/api/tickets/) |
| Infraestructura en AWS | VPC · EC2 · RDS · CloudFormation | [Código](https://github.com/AGAquest/aws-infra-demo) |
| Organizador Optimus | Python · Tkinter · pytest · PyInstaller | [Código](https://github.com/AGAquest/Organizador-Optimus) |
| CoWork | JavaScript · Tailwind | [Código](https://github.com/AGAquest/mvp-cowork) · [Demo](https://agaquest.github.io/mvp-cowork/) |

## Tecnologías

| Tecnología | Uso en el proyecto |
|---|---|
| **HTML5** | Estructura semántica, sprite SVG con los símbolos del logo y los logos animados en línea. |
| **CSS3** | Variables de diseño (`:root`), Grid y Flexbox, *container queries* para el reproductor de video, animaciones con `@keyframes` y filtros de resplandor. |
| **JavaScript (ES2020)** | Motor de animación del logo (clases `Vuelo` y `VueloLuz`), reproductor de la presentación, carruseles, rueda de habilidades, terminal y cliente de la API con `fetch`. |
| **SVG** | Logotipo, íconos, diagramas e ilustraciones. Trazos con `pathLength` y `stroke-dashoffset` para dibujarlos, máscaras radiales para el desvanecido de las líneas de datos. |
| **Canvas 2D** | Haces de luz, lluvia de datos y grilla en perspectiva, con mezcla aditiva (`lighter`) para el brillo. |
| **Python** | Scripts de `herramientas/` que generan el logo en SVG a partir de su geometría. |
| **GitHub Pages** | Publicación estática del sitio. |

## Características técnicas

- **100 % vectorial:** logotipo, íconos e ilustraciones en SVG, nítidos en cualquier pantalla.
- **Sin dependencias:** ni frameworks ni librerías; solo las fuentes se cargan desde Google Fonts.
- **Rendimiento:** las animaciones usan `transform`, `opacity` y `requestAnimationFrame`; los
  efectos de `canvas` se pausan cuando salen de pantalla y el motor omite fotogramas sin cambios.
- **Accesibilidad:** HTML semántico, navegación completa por teclado, textos alternativos,
  regiones `aria-live` y respeto de la preferencia *reducir movimiento* (el logo se muestra
  armado y sin animación).
- **Responsive:** diseño adaptado a escritorio, tablet y celular.
- **Seguridad:** la terminal y el cliente de la API insertan el texto con `textContent`, nunca como HTML.

## Estructura

```
.
├── index.html                 Estructura, contenido y logos SVG
├── css/
│   └── style.css              Estilos y animaciones
├── js/
│   └── main.js                Interacciones y motor del logo (secciones 18 y 19)
├── herramientas/
│   ├── logo_svg.py            Genera los SVG del logo (sprite y versiones animadas)
│   ├── ave.py                 Geometría del ave: líneas, grosores, cuello y cabeza
│   ├── letras.json            Trazados de las letras A, G, V y el triángulo
│   └── logo-fragmentos.json   Salida del generador, lista para pegar en index.html
├── favicon.svg                Ícono del sitio
├── og-image.svg               Imagen para compartir (vector)
├── og-image.png               Imagen para compartir (LinkedIn y WhatsApp no leen SVG)
├── .nojekyll                  Publica la carpeta tal cual en GitHub Pages
├── LICENSE                    Licencia MIT del código
├── LICENCIA-MARCA.md          Derechos sobre la marca y el contenido
└── README.md
```

## Ejecutar en local

Basta con abrir `index.html` en el navegador. Para replicar el comportamiento publicado,
levanta un servidor local:

```bash
python -m http.server 8000
```

y abre <http://localhost:8000>.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a la raíz del repositorio.
2. En **Settings → Pages**, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
3. Guarda; el sitio queda disponible en `https://<usuario>.github.io/<repositorio>/`.

Si cambias de dominio, actualiza `og:url` y `og:image` en el `<head>` de `index.html`.

## Personalización

| Qué cambiar | Dónde |
|---|---|
| Colores y tipografías | Variables `:root` al inicio de `css/style.css` (`--verde: #52D06A`) |
| Velocidad general de las animaciones | Constante `VEL` al inicio de `js/main.js` |
| Duración del ciclo del logo | Constante `CICLO` en la función `iniciarVuelos` de `js/main.js` |
| Trayectorias de cada pieza del logo | Objeto `VZ_RUTA` en `js/main.js` |
| Geometría del logo | `herramientas/ave.py` y `herramientas/letras.json`; luego `python herramientas/logo_svg.py` |
| Áreas de la rueda de habilidades | Arreglo `AREAS` en `js/main.js` |
| Comandos de la terminal | Objeto `comandos` en `js/main.js` |
| Textos, proyectos y enlaces | `index.html` |

> **Nota:** la API de la demo usa el plan gratuito de Render, que suspende el servicio cuando
> no recibe tráfico. La primera petición puede tardar alrededor de 50 segundos.

## Licencia

- **Código** (HTML, CSS, JavaScript y scripts de `herramientas/`): [MIT](LICENSE).
- **Marca y contenido** (logotipo AGV, identidad visual, imágenes y textos personales):
  todos los derechos reservados. Ver [LICENCIA-MARCA.md](LICENCIA-MARCA.md).

---

<p align="center">
  <img src="favicon.svg" alt="AGV" width="56"><br>
  <sub>© 2026 Alejandro González Veliz · AGV</sub>
</p>
