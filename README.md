<p align="center">
  <img src="og-image.png" alt="AGV · Alejandro González Veliz" width="100%">
</p>

<h1 align="center">Portafolio · Alejandro González Veliz</h1>

<p align="center">
  <strong>Analista Programador</strong> · Desarrollo full stack, móvil, cloud e IA aplicada<br>
  <sub>Región de Valparaíso, Chile</sub>
</p>

<p align="center">
  <a href="https://agaquest.github.io/Portafolio/"><img src="https://img.shields.io/badge/Ver_sitio-00FF88?style=for-the-badge&logoColor=0A0F0F&labelColor=0A0F0F&color=00FF88" alt="Ver sitio"></a>
  <a href="https://www.linkedin.com/in/alejandro-gonzalez-veliz-2647b3326/"><img src="https://img.shields.io/badge/LinkedIn-0A0F0F?style=for-the-badge&logoColor=00FF88" alt="LinkedIn"></a>
  <a href="mailto:alejandro.aquest@gmail.com"><img src="https://img.shields.io/badge/Correo-0A0F0F?style=for-the-badge&logo=gmail&logoColor=00FF88" alt="Correo"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-0A0F0F?style=flat-square&logo=html5&logoColor=E8ECEF" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS-0A0F0F?style=flat-square&logo=css&logoColor=E8ECEF" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-0A0F0F?style=flat-square&logo=javascript&logoColor=E8ECEF" alt="JavaScript">
  <img src="https://img.shields.io/badge/SVG-0A0F0F?style=flat-square&logo=svg&logoColor=E8ECEF" alt="SVG">
  <img src="https://img.shields.io/badge/GitHub_Pages-0A0F0F?style=flat-square&logo=githubpages&logoColor=E8ECEF" alt="GitHub Pages">
  <img src="https://img.shields.io/badge/licencia-MIT-00FF88?style=flat-square&labelColor=0A0F0F" alt="Licencia MIT">
</p>

---

## Sobre el proyecto

Portafolio personal con estética cyberpunk construido **sin frameworks ni dependencias**:
HTML, CSS y JavaScript puros. Toda la gráfica (logotipo, emblema, iconos, diagrama de
arquitectura y portadas de proyectos) está hecha con **vectores SVG**, por lo que el sitio
no carga fotografías ni imágenes de mapa de bits.

## Secciones

| Sección | Contenido |
|---|---|
| **Inicio** | Nombre con efecto glitch, rol que se escribe solo, grilla en perspectiva y emblema AGV. |
| **Presentación** | Animación vectorial de 24 s en 6 capítulos, con línea de tiempo, capítulos navegables y proyectos interactivos. |
| **Perfil** | Presentación profesional, habilidades blandas, ficha técnica y carrusel de formación e hitos. |
| **Habilidades** | Rueda giratoria con 8 áreas: Software, Backend, Frontend, Móvil, Cloud, IA, Datos y Equipo. |
| **Proyectos** | Carrusel 3D con los proyectos destacados y el diagrama de arquitectura AWS. |
| **Laboratorio** | Terminal interactiva y cliente en vivo de la [API de tickets](https://django-api-gestion.onrender.com/api/tickets/) desplegada en Render. |
| **Contacto** | Correo, LinkedIn y GitHub. |

## Proyectos destacados

| Proyecto | Tecnologías | Enlaces |
|---|---|---|
| API de tickets de soporte | Python · Django · DRF · Render | [Código](https://github.com/AGAquest/django-api-gestion) · [API en vivo](https://django-api-gestion.onrender.com/api/tickets/) |
| Infraestructura en AWS | VPC · EC2 · RDS · CloudFormation | [Código](https://github.com/AGAquest/aws-infra-demo) |
| Organizador Optimus | Python · Tkinter · pytest · PyInstaller | [Código](https://github.com/AGAquest/Organizador-Optimus) |
| CoWork | JavaScript · Tailwind | [Código](https://github.com/AGAquest/mvp-cowork) · [Demo](https://agaquest.github.io/mvp-cowork/) |

## Características técnicas

- **100 % vectorial:** logotipo, iconos e ilustraciones en SVG, nítidos en cualquier pantalla.
- **Sin dependencias:** ni frameworks ni librerías; solo las fuentes se cargan desde Google Fonts.
- **Rendimiento:** las animaciones usan `transform` y `opacity`, los efectos de fondo se dibujan en
  `canvas` y se pausan cuando salen de pantalla.
- **Accesibilidad:** HTML semántico, navegación completa por teclado, textos alternativos,
  regiones `aria-live` y respeto de la preferencia *reducir movimiento* del sistema.
- **Responsive:** diseño adaptado a escritorio, tablet y celular.
- **Seguridad:** la terminal y el cliente de la API insertan el texto con `textContent`, nunca como HTML.

## Estructura

```
.
├── index.html            Estructura y contenido
├── css/
│   └── style.css         Estilos y animaciones
├── js/
│   └── main.js           Interacciones (rueda, carruseles, presentación, terminal, API)
├── favicon.svg           Icono del sitio
├── og-image.svg          Imagen para compartir (vector)
├── og-image.png          Imagen para compartir (LinkedIn y WhatsApp no leen SVG)
├── .nojekyll             Publica la carpeta tal cual en GitHub Pages
├── LICENSE               Licencia MIT del código
├── LICENCIA-MARCA.md     Derechos sobre la marca y el contenido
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
| Colores y tipografías | Variables `:root` al inicio de `css/style.css` |
| Velocidad de las animaciones | Constante `VEL` al inicio de `js/main.js` |
| Áreas de la rueda de habilidades | Arreglo `AREAS` en `js/main.js` |
| Comandos de la terminal | Objeto `comandos` en `js/main.js` |
| Textos, proyectos y enlaces | `index.html` |

> **Nota:** la API de la demo usa el plan gratuito de Render, que suspende el servicio cuando
> no recibe tráfico. La primera petición puede tardar alrededor de 50 segundos.

## Licencia

- **Código** (HTML, CSS y JavaScript): [MIT](LICENSE).
- **Marca y contenido** (logotipo AGV, identidad visual, imágenes y textos personales):
  todos los derechos reservados. Ver [LICENCIA-MARCA.md](LICENCIA-MARCA.md).

---

<p align="center">
  <img src="favicon.svg" alt="AGV" width="56"><br>
  <sub>© 2026 Alejandro González Veliz · AGV</sub>
</p>
