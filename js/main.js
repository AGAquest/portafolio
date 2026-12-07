/* =========================================================================
   Portafolio · Alejandro González Veliz (AGV)
   Cada módulo comprueba que su HTML exista antes de iniciarse.
   ========================================================================= */

const MOVIMIENTO_REDUCIDO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Velocidad global de las animaciones: todos los tiempos se dividen por VEL.
const VEL = 2;
const ms = n => n / VEL;
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  iniciarAnio();
  iniciarArranque();
  iniciarNavegacion();
  iniciarGlitch();
  iniciarRol();
  iniciarPiso();
  iniciarLluvia();
  iniciarContadores();
  iniciarCinta();
  iniciarOnda();
  iniciarBitacora();
  iniciarRueda();
  iniciarCarrusel();
  iniciarVuelos();
  iniciarVideo();
  iniciarTerminal();
  iniciarApiTickets();
  iniciarDiagrama();
  iniciarRevelado();
});

/* Ejecuta las animaciones solo mientras el elemento está en pantalla. */
function mientrasVisible(el, alEntrar, alSalir) {
  if (!('IntersectionObserver' in window)) { alEntrar(); return; }
  new IntersectionObserver(([e]) => (e.isIntersecting ? alEntrar() : alSalir && alSalir()), { threshold: 0.05 }).observe(el);
}

/* 1. AÑO ================================================================= */
function iniciarAnio() {
  const el = $('#anio');
  if (el) el.textContent = new Date().getFullYear();
}

/* 2. PANTALLA DE ARRANQUE =============================================== */
// Se muestra una vez por sesión; cualquier tecla o clic la cierra.
function iniciarArranque() {
  const capa = $('#arranque');
  if (!capa || MOVIMIENTO_REDUCIDO) return;
  try { if (sessionStorage.getItem('agv-arranque')) return; sessionStorage.setItem('agv-arranque', '1'); } catch { }

  const linea = $('#arranque-linea');
  const barra = $('#arranque-barra');
  const pasos = ['> init AGV.SYS', '> montando /proyectos', '> conectando AWS us-east-1', '> compilando vectores', '> armando flechas', '> listo_'];
  capa.classList.add('visible');
  document.body.classList.add('bloqueado');
  armarVuelo($('svg.vuelo', capa), ms(2200));

  let i = 0;
  const intervalo = setInterval(() => {
    linea.textContent = pasos[Math.min(i, pasos.length - 1)];
    barra.style.width = `${Math.min(100, (i + 1) / pasos.length * 100)}%`;
    if (++i > pasos.length) cerrar();
  }, ms(360));

  function cerrar() {
    clearInterval(intervalo);
    capa.classList.add('fuera');
    document.body.classList.remove('bloqueado');
    setTimeout(() => capa.remove(), ms(500));
    window.removeEventListener('keydown', cerrar);
    capa.removeEventListener('click', cerrar);
  }
  window.addEventListener('keydown', cerrar);
  capa.addEventListener('click', cerrar);
}

/* 3. NAVEGACIÓN ========================================================== */
function iniciarNavegacion() {
  const links = $$('.nav__links a');
  const progreso = $('#nav-progreso');

  if (progreso) {
    const actualizar = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progreso.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener('scroll', actualizar, { passive: true });
    actualizar();
  }

  if (!links.length || !('IntersectionObserver' in window)) return;
  const porId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.removeAttribute('aria-current'));
      porId.get(e.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  porId.forEach((_, id) => { const s = document.getElementById(id); if (s) obs.observe(s); });
}

/* 4. GLITCH ============================================================== */
function iniciarGlitch() {
  const elementos = $$('.glitch');
  if (!elementos.length || MOVIMIENTO_REDUCIDO) return;
  const disparar = el => {
    el.classList.remove('activo');
    void el.offsetWidth;            // reinicia la animación
    el.classList.add('activo');
  };
  elementos.forEach(el => {
    el.addEventListener('mouseenter', () => disparar(el));
    el.addEventListener('animationend', () => el.classList.remove('activo'));
  });
  setInterval(() => disparar(elementos[Math.floor(Math.random() * elementos.length)]), ms(3200));
}

/* 5. ROL QUE SE ESCRIBE ================================================== */
function iniciarRol() {
  const el = $('#rol-texto');
  if (!el) return;
  const roles = ['Full Stack Developer', 'Analista Programador', 'APIs con Django y FastAPI', 'Arquitectura Cloud en AWS', 'Bases de datos PostgreSQL', 'Frontend con React', 'Apps móviles con Flutter', 'IA aplicada y automatización'];
  if (MOVIMIENTO_REDUCIDO) { el.textContent = roles[0]; return; }
  let r = 0, c = roles[0].length, borrando = true;
  (function paso() {
    const actual = roles[r];
    if (borrando) {
      c--;
      if (c <= 0) { borrando = false; r = (r + 1) % roles.length; }
    } else {
      c++;
      if (c >= roles[r].length) { borrando = true; el.textContent = roles[r]; return setTimeout(paso, ms(2200)); }
    }
    el.textContent = roles[r].slice(0, Math.max(0, c));
    setTimeout(paso, borrando ? ms(35) : ms(70));
  })();
}

/* 6a. PISO DE GRILLA EN PERSPECTIVA (canvas) ============================= */
// Líneas hacia un punto de fuga y líneas horizontales que avanzan.
function iniciarPiso() {
  const canvas = $('#piso');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let ancho = 0, alto = 0, activo = false, raf;
  function medir() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    ancho = canvas.clientWidth; alto = canvas.clientHeight;
    canvas.width = ancho * dpr; canvas.height = alto * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function dibujar(t) {
    ctx.clearRect(0, 0, ancho, alto);
    const horizonte = alto * .55, cx = ancho / 2, fondo = alto - horizonte;
    ctx.lineWidth = 1;
    // verticales (convergen en el punto de fuga)
    ctx.strokeStyle = 'rgba(82, 208, 106, .16)';
    ctx.beginPath();
    for (let i = -24; i <= 24; i++) {
      ctx.moveTo(cx + i * 6, horizonte);
      ctx.lineTo(cx + i * 110, alto);
    }
    ctx.stroke();
    // horizontales: la profundidad z avanza con el tiempo
    const fase = MOVIMIENTO_REDUCIDO ? 0 : (t / ms(1500)) % 1;
    for (let k = 1; k < 26; k++) {
      const z = k - fase;
      if (z <= .2) continue;
      const y = horizonte + fondo / z;
      if (y > alto) continue;
      ctx.strokeStyle = `rgba(82, 208, 106, ${Math.min(.22, .5 / z)})`;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(ancho, y); ctx.stroke();
    }
  }
  const bucle = t => { dibujar(t); raf = requestAnimationFrame(bucle); };
  medir();
  addEventListener('resize', () => { medir(); if (MOVIMIENTO_REDUCIDO) dibujar(0); });
  if (MOVIMIENTO_REDUCIDO) return dibujar(0);
  mientrasVisible(canvas,
    () => { if (!activo) { activo = true; raf = requestAnimationFrame(bucle); } },
    () => { activo = false; cancelAnimationFrame(raf); });
}

/* 6b. LLUVIA DE DATOS (canvas) ============================================ */
function iniciarLluvia() {
  const canvas = $('#lluvia');
  if (!canvas || MOVIMIENTO_REDUCIDO) return;
  const ctx = canvas.getContext('2d');
  const simbolos = '01AGV<>/{}[]=+;#$'.split('');
  const paso = 18;
  let columnas = [], ancho = 0, alto = 0, activo = false, ultimo = 0, raf;

  function medir() {
    const dpr = 1;   // resolución base: es una capa decorativa de baja opacidad
    ancho = canvas.clientWidth; alto = canvas.clientHeight;
    canvas.width = ancho * dpr; canvas.height = alto * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    columnas = Array.from({ length: Math.ceil(ancho / paso) }, () => Math.random() * -alto / paso);
  }
  function dibujar(t) {
    raf = requestAnimationFrame(dibujar);
    if (t - ultimo < ms(55)) return;  // ~36 fps
    ultimo = t;
    ctx.fillStyle = 'rgba(10, 15, 15, .18)';
    ctx.fillRect(0, 0, ancho, alto);
    ctx.font = '500 13px "Fira Code", monospace';
    columnas.forEach((y, i) => {
      if (i % 3) { columnas[i] = y + .5; return; }  // solo 1 de cada 3 columnas, más sobrio
      const ch = simbolos[(Math.random() * simbolos.length) | 0];
      ctx.fillStyle = Math.random() > .96 ? '#E8ECEF' : '#52D06A';
      ctx.fillText(ch, i * paso, y * paso);
      columnas[i] = y * paso > alto && Math.random() > .97 ? 0 : y + 1;
    });
  }
  medir();
  addEventListener('resize', medir);
  mientrasVisible(canvas,
    () => { if (!activo) { activo = true; raf = requestAnimationFrame(dibujar); } },
    () => { activo = false; cancelAnimationFrame(raf); });
}

/* 7. CONTADORES ========================================================== */
function iniciarContadores() {
  const els = $$('[data-contar]');
  if (!els.length || MOVIMIENTO_REDUCIDO || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (!e.isIntersecting) return;
    obs.unobserve(e.target);
    const fin = +e.target.dataset.contar, inicio = performance.now();
    (function paso(t) {
      const p = Math.min(1, (t - inicio) / ms(900));
      e.target.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(paso);
    })(inicio);
  }));
  els.forEach(el => { el.textContent = '0'; obs.observe(el); });
}

/* 8. CINTA INFINITA ======================================================= */
// Duplica los elementos para un bucle continuo.
function iniciarCinta() {
  const pista = $('.cinta__pista');
  if (!pista || MOVIMIENTO_REDUCIDO) return;
  [...pista.children].forEach(li => {
    const copia = li.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    pista.appendChild(copia);
  });
}

/* 9. ONDA DE LA FICHA ==================================================== */
function iniciarOnda() {
  const onda = $('#onda');
  if (!onda) return;
  const dibujar = t => {
    let d = 'M0 20';
    for (let x = 0; x <= 240; x += 4) {
      const y = 20 + Math.sin(x / 14 + t / ms(380)) * 7 * Math.sin(x / 70 + t / ms(1400)) + (Math.random() > .985 ? (Math.random() - .5) * 18 : 0);
      d += ` L${x} ${y.toFixed(1)}`;
    }
    onda.setAttribute('d', d);
  };
  if (MOVIMIENTO_REDUCIDO) return dibujar(0);
  let raf, activo = false;
  const bucle = t => { dibujar(t); raf = requestAnimationFrame(bucle); };
  mientrasVisible(onda.closest('svg'),
    () => { if (!activo) { activo = true; raf = requestAnimationFrame(bucle); } },
    () => { activo = false; cancelAnimationFrame(raf); });
}

/* 10. BITÁCORA =========================================================== */
function iniciarBitacora() {
  const pista = $('#bitacora');
  if (!pista) return;
  const barra = $('#bitacora-barra');
  const items = [...pista.children];

  $$('[data-bitacora]').forEach(b => b.addEventListener('click', () => {
    const paso = items[0].getBoundingClientRect().width + 16;
    pista.scrollBy({ left: paso * +b.dataset.bitacora, behavior: MOVIMIENTO_REDUCIDO ? 'auto' : 'smooth' });
  }));

  const actualizar = () => {
    if (!barra) return;
    const visible = pista.clientWidth / pista.scrollWidth;
    const max = pista.scrollWidth - pista.clientWidth;
    barra.style.width = `${visible * 100}%`;
    barra.style.marginLeft = `${max > 0 ? (pista.scrollLeft / max) * (1 - visible) * 100 : 0}%`;
  };
  pista.addEventListener('scroll', actualizar, { passive: true });
  addEventListener('resize', actualizar);
  actualizar();

  // Arrastre con mouse (en táctil se usa el scroll nativo)
  let x0 = null, s0 = 0;
  pista.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; x0 = e.clientX; s0 = pista.scrollLeft; pista.style.scrollSnapType = 'none'; });
  addEventListener('pointermove', e => { if (x0 !== null) pista.scrollLeft = s0 - (e.clientX - x0); });
  addEventListener('pointerup', () => { if (x0 === null) return; x0 = null; pista.style.scrollSnapType = ''; });
}

/* 11. RUEDA DE HABILIDADES =============================================== */
const AREAS = [
  { nombre: 'Software', ico: 'capas', texto: 'Analizo requerimientos y diseño la solución antes de escribir código: modelado, programación orientada a objetos, diseño ágil de sistemas, pruebas automatizadas y control de versiones durante todo el ciclo de vida.', chapas: ['Análisis y diseño', 'POO', 'UML', 'Diseño ágil', 'Testing', 'Git'], prueba: 'Analista Programador titulado', proyecto: null },
  { nombre: 'Backend', ico: 'servidor', texto: 'Construyo APIs RESTful con Python (Django, Django REST Framework y FastAPI) y PHP: lógica de negocio clara, seguridad web y configuración por variables de entorno, listas para producción.', chapas: ['Python', 'Django', 'DRF', 'FastAPI', 'PHP', 'APIs REST'], prueba: 'API de tickets de soporte', proyecto: 0 },
  { nombre: 'Frontend', ico: 'codigo', texto: 'Desarrollo interfaces web responsivas con React, JavaScript, HTML5 y CSS3, cuidando la accesibilidad, el rendimiento, la visualización de datos y la experiencia de usuario.', chapas: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind', 'Responsive'], prueba: 'CoWork · este portafolio', proyecto: 3 },
  { nombre: 'Móvil', ico: 'movil', texto: 'Desarrollo aplicaciones multiplataforma con Flutter y Dart: una sola base de código para Android e iOS, interfaces fluidas y consumo de APIs REST.', chapas: ['Flutter', 'Dart', 'Android', 'APIs REST'], prueba: 'Prototipos en Flutter', proyecto: null },
  { nombre: 'Cloud', ico: 'nube', texto: 'Diseño arquitectura cloud en AWS con la seguridad como punto de partida: VPC con subred pública y privada, EC2 y RDS aisladas de internet, todo declarado como código, con contenedores Docker sobre Linux.', chapas: ['AWS', 'VPC', 'EC2', 'RDS', 'CloudFormation', 'Docker', 'Linux'], prueba: 'Infraestructura en AWS · AWS Academy', proyecto: 1 },
  { nombre: 'IA', ico: 'ia', texto: 'Integro inteligencia artificial en el desarrollo y en las soluciones: modelos de lenguaje (LLM), ingeniería de prompts y flujos de automatización con Python para eliminar tareas repetitivas.', chapas: ['IA generativa', 'LLM', 'Prompt engineering', 'Python', 'Automatización'], prueba: 'Organizador Optimus', proyecto: 2 },
  { nombre: 'Datos', ico: 'datos', texto: 'Diseño, modelo y gestiono bases de datos relacionales con PostgreSQL y SQL, y construyo procesos ETL pensando en la integridad de la información y en consultas eficientes.', chapas: ['PostgreSQL', 'SQL', 'Modelado relacional', 'ETL', 'Django ORM'], prueba: 'Modelo TicketSoporte · RDS en AWS', proyecto: 0 },
  { nombre: 'Equipo', ico: 'equipo', texto: 'Trabajo con Scrum y Kanban en equipos interdisciplinarios. Como delegado estudiantil entre 2022 y 2025 desarrollé liderazgo, comunicación efectiva y coordinación; además imparto tutorías técnicas.', chapas: ['Scrum', 'Kanban', 'Liderazgo', 'Comunicación', 'Tutorías'], prueba: 'Delegado estudiantil · 2022–2025', proyecto: null }
];

// Iconos 24x24 usados por la rueda y la presentación
const ICONOS = {
  nube: '<path d="M7 18h10.5a4.5 4.5 0 0 0 .6-8.96A6 6 0 0 0 6.4 10.2 4 4 0 0 0 7 18Z"/><path d="M9 14h6M12 11v6" opacity=".6"/>',
  servidor: '<rect x="4" y="3.5" width="16" height="7" rx="1.5"/><rect x="4" y="13.5" width="16" height="7" rx="1.5"/><path d="M8 7h.01M8 17h.01M12 7h5M12 17h5"/>',
  datos: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.5"/><path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5"/>',
  codigo: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
  engranaje: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"/><circle cx="12" cy="12" r="6.5"/>',
  equipo: '<circle cx="8.5" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M14.5 14.2c2.6-.4 5.6.9 6.5 4.8"/>',
  carpeta: '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2.5h8.5A1.5 1.5 0 0 1 21 10v8.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5Z"/><path d="M8 14h8" opacity=".6"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 0 0-4V6H3Z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3M13 14h3M8 17h3"/>',
  movil: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3M9.5 5.5h5" opacity=".7"/>',
  ia: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/><path d="m9.3 15 2.7-6 2.7 6M10.2 13h3.6"/>',
  escudo: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
  capas: '<path d="m12 3 9 4.5-9 4.5-9-4.5Z"/><path d="m3 12 9 4.5 9-4.5" opacity=".7"/><path d="m3 16.5 9 4.5 9-4.5" opacity=".45"/>',
  birrete: '<path d="m2.5 9 9.5-4.5L21.5 9 12 13.5Z"/><path d="M6.5 11v4.5c1.5 1.5 3.4 2.3 5.5 2.3s4-.8 5.5-2.3V11M21.5 9v5"/>',
  play: '<path d="M7 4.5v15l12-7.5Z" fill="currentColor" stroke="none"/>',
  pausa: '<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/>',
  repetir: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5"/>'
};
const svgIcono = (n, clase = 'ico') =>
  `<svg class="${clase}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[n]}</svg>`;

function iniciarRueda() {
  const raiz = $('#rueda');
  if (!raiz) return;
  const lienzo = $('.rueda__lienzo', raiz);
  const giro = $('#rueda-giro');
  const ticks = $('#rueda-ticks');
  const centro = $('#rueda-centro-ico');
  const panel = $('.rueda__panel', raiz);
  const botonAuto = $('#rueda-auto');
  const NS = 'http://www.w3.org/2000/svg';
  const n = AREAS.length, paso = 360 / n, R1 = 92, R2 = 204;

  // Marcas del borde exterior
  let marcas = '';
  for (let i = 0; i < 120; i++) {
    const a = (i * 3 - 90) * Math.PI / 180, mayor = i % 20 === 0, r0 = mayor ? 206 : 209;
    marcas += `<line class="${mayor ? 'mayor' : ''}" x1="${(r0 * Math.cos(a)).toFixed(1)}" y1="${(r0 * Math.sin(a)).toFixed(1)}" x2="${(214 * Math.cos(a)).toFixed(1)}" y2="${(214 * Math.sin(a)).toFixed(1)}"/>`;
  }
  ticks.innerHTML = marcas;

  // Sectores: anillo dividido en n partes; el sector 0 queda arriba (bajo el puntero)
  const polar = (r, gr) => { const a = (gr - 90) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; };
  const etiquetas = [];
  AREAS.forEach((area, i) => {
    const a0 = i * paso - paso / 2 + 1.2, a1 = i * paso + paso / 2 - 1.2;
    const [x0, y0] = polar(R2, a0), [x1, y1] = polar(R2, a1), [x2, y2] = polar(R1, a1), [x3, y3] = polar(R1, a0);
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'sector');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `Ver ${area.nombre}`);
    const [cx, cy] = polar((R1 + R2) / 2, i * paso);
    g.innerHTML = `<path d="M${x0} ${y0} A${R2} ${R2} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${R1} ${R1} 0 0 0 ${x3} ${y3} Z"/>
      <g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})"><g class="s-etiqueta">
        <svg class="s-ico" x="-13" y="-26" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONOS[area.ico]}</svg>
        <text y="16" text-anchor="middle">${area.nombre}</text>
      </g></g>`;
    g.addEventListener('click', () => { if (!movido) ir(i, true); });
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(i, true); } });
    giro.appendChild(g);
    etiquetas.push($('.s-etiqueta', g));
  });
  const sectores = $$('.sector', giro);

  let actual = 0, rotacion = 0, auto = !MOVIMIENTO_REDUCIDO, temporizador, movido = false;

  function aplicar(rot, conTransicion = true) {
    giro.style.transition = conTransicion ? '' : 'none';
    giro.style.transform = `rotate(${rot}deg)`;
    etiquetas.forEach(et => {
      et.style.transition = conTransicion ? `transform ${ms(.8)}s cubic-bezier(.2,.8,.2,1)` : 'none';
      et.style.transform = `rotate(${-rot}deg)`;   // el texto siempre queda derecho
    });
  }

  function ir(i, manual = false) {
    const destino = ((i % n) + n) % n;
    // camino más corto
    let delta = (-destino * paso - rotacion) % 360;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    rotacion += delta;
    actual = destino;
    aplicar(rotacion);
    sectores.forEach((s, k) => s.classList.toggle('activo', k === actual));
    pintarPanel();
    if (manual) reiniciarAuto();
  }

  function pintarPanel() {
    const a = AREAS[actual];
    $('#rueda-indice').textContent = `${String(actual + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    $('#rueda-titulo').textContent = a.nombre;
    $('#rueda-texto').textContent = a.texto;
    $('#rueda-chapas').innerHTML = a.chapas.map(c => `<li>${c}</li>`).join('');
    $('#rueda-prueba').textContent = a.prueba;
    centro.innerHTML = `<svg x="-22" y="-30" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICONOS[a.ico]}</svg>
      <text y="32" text-anchor="middle">${String(actual + 1).padStart(2, '0')}/${String(n).padStart(2, '0')}</text>`;
    panel.classList.remove('cambio'); void panel.offsetWidth; panel.classList.add('cambio');
  }

  function reiniciarAuto() {
    clearInterval(temporizador);
    if (auto) temporizador = setInterval(() => ir(actual + 1), ms(5000));
  }
  function setAuto(valor) {
    auto = valor;
    botonAuto.setAttribute('aria-pressed', String(auto));
    botonAuto.setAttribute('aria-label', auto ? 'Pausar giro automático' : 'Reanudar giro automático');
    botonAuto.innerHTML = svgIcono(auto ? 'pausa' : 'play');
    reiniciarAuto();
  }
  botonAuto.addEventListener('click', () => setAuto(!auto));
  $$('[data-rueda]', raiz).forEach(b => b.addEventListener('click', () => ir(actual + +b.dataset.rueda, true)));
  raiz.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); ir(actual + 1, true); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); ir(actual - 1, true); }
  });
  raiz.addEventListener('mouseenter', () => clearInterval(temporizador));
  raiz.addEventListener('mouseleave', reiniciarAuto);

  // Arrastrar para girar
  let anguloInicio = null, rotInicio = 0, punteroId = null;
  const angulo = e => {
    const r = lienzo.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
  };
  lienzo.addEventListener('pointerdown', e => {
    anguloInicio = angulo(e); rotInicio = rotacion; movido = false; punteroId = e.pointerId;
    clearInterval(temporizador);
  });
  lienzo.addEventListener('pointermove', e => {
    if (anguloInicio === null) return;
    let d = angulo(e) - anguloInicio;
    if (d > 180) d -= 360; if (d < -180) d += 360;
    if (!movido && Math.abs(d) > 3) {
      movido = true;
      lienzo.classList.add('arrastrando');
      lienzo.setPointerCapture(punteroId);   // se captura solo al arrastrar, así el clic en un sector sigue funcionando
    }
    if (movido) { rotacion = rotInicio + d; aplicar(rotacion, false); }
  });
  const soltar = () => {
    if (anguloInicio === null) return;
    anguloInicio = null;
    lienzo.classList.remove('arrastrando');
    if (movido) {
      const i = Math.round(-rotacion / paso);
      rotacion = -i * paso + Math.round((rotacion + i * paso) / 360) * 360;
      ir(i, true);
      setTimeout(() => { movido = false; }, 0);
    }
  };
  lienzo.addEventListener('pointerup', soltar);
  lienzo.addEventListener('pointercancel', soltar);

  ir(0);
  mientrasVisible(raiz, reiniciarAuto, () => clearInterval(temporizador));
}

/* 12. CARRUSEL DE PROYECTOS ============================================= */
let irAProyecto = () => { };   // lo usa el video para saltar a un proyecto

function iniciarCarrusel() {
  const raiz = $('#carrusel');
  if (!raiz) return;
  const pista = $('#carrusel-pista');
  const tarjetas = $$('.proyecto', pista);
  const puntos = $('#carrusel-puntos');
  const anuncio = $('#carrusel-anuncio');
  const n = tarjetas.length;
  let actual = 0, temporizador;

  tarjetas.forEach((t, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', `Proyecto ${i + 1}: ${$('h3', t).textContent}`);
    b.addEventListener('click', () => ir(i, true));
    puntos.appendChild(b);
    t.addEventListener('click', () => { if (i !== actual) ir(i, true); });
  });
  const botones = [...puntos.children];

  function ir(i, manual = false) {
    actual = ((i % n) + n) % n;
    const ancho = tarjetas[0].offsetWidth;
    const separacion = Math.min(ancho * .78, innerWidth * .32);
    tarjetas.forEach((t, k) => {
      let d = k - actual;
      if (d > n / 2) d -= n;          // distancia circular
      if (d < -n / 2) d += n;
      const ad = Math.abs(d);
      t.style.transform = `translateX(${d * separacion}px) translateZ(${-ad * 180}px) rotateY(${d * -18}deg)`;
      t.style.opacity = ad > 2 ? 0 : 1 - ad * .38;
      t.classList.toggle('lejos', ad > 0);
      t.style.zIndex = 10 - ad;
      t.classList.toggle('activo', d === 0);
      t.setAttribute('aria-hidden', String(d !== 0));
      t.inert = d !== 0;
    });
    botones.forEach((b, k) => b.setAttribute('aria-selected', String(k === actual)));
    if (anuncio) anuncio.textContent = `Proyecto ${actual + 1} de ${n}: ${$('h3', tarjetas[actual]).textContent}`;
    if (manual) reiniciar();
  }
  irAProyecto = i => ir(i, true);

  function reiniciar() {
    clearInterval(temporizador);
    if (!MOVIMIENTO_REDUCIDO) temporizador = setInterval(() => ir(actual + 1), ms(6500));
  }

  $$('[data-carrusel]', raiz).forEach(b => b.addEventListener('click', () => ir(actual + +b.dataset.carrusel, true)));
  raiz.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') ir(actual + 1, true);
    if (e.key === 'ArrowLeft') ir(actual - 1, true);
  });
  raiz.addEventListener('mouseenter', () => clearInterval(temporizador));
  raiz.addEventListener('mouseleave', reiniciar);
  raiz.addEventListener('focusin', () => clearInterval(temporizador));

  // Deslizar (táctil o mouse)
  let x0 = null;
  const escena = $('.carrusel__escena', raiz);
  escena.addEventListener('pointerdown', e => { x0 = e.clientX; });
  escena.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) ir(actual + (dx < 0 ? 1 : -1), true);
  });

  addEventListener('resize', () => ir(actual));
  ir(0);
  mientrasVisible(raiz, reiniciar, () => clearInterval(temporizador));
}

/* 13. PRESENTACIÓN ======================================================= */
// Animación vectorial calculada en función del tiempo t (no es un archivo de video).
// Duración interna: 48 000 unidades; con VEL = 2 dura 24 s.
function iniciarVideo() {
  const raiz = $('#reproductor');
  if (!raiz) return;
  const NOMBRES = ['Presentación', 'Perfil', 'Habilidades', 'Proyectos', 'Trayectoria', 'Contacto'];
  const TRAMO = 8000;
  const DURACION = TRAMO * NOMBRES.length;
  const CAPITULOS = NOMBRES.map((nombre, i) => ({ nombre, inicio: i * TRAMO, fin: (i + 1) * TRAMO }));
  const escenas = $$('.escena', raiz);
  const rango = $('#video-rango');
  const tiempo = $('#video-tiempo');
  const botonPlay = $('#video-play');
  const portada = $('#video-portada');
  const contCap = $('#video-capitulos');
  const marcas = $('#video-marcas');
  rango.max = DURACION;

  // ---- utilidades ----
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const tramo = (t, a, b) => lim((t - a) / (b - a));
  const suave = p => 1 - Math.pow(1 - p, 3);
  function fmt(u) { const s = Math.floor(u / VEL / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  const aparecer = (el, p, dy = 16) => { el.style.opacity = p; el.style.transform = `translateY(${(1 - p) * dy}px)`; };

  // ---- capítulos ----
  const capBotones = CAPITULOS.map((c, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'capitulo';
    b.innerHTML = `<span>${String(i + 1).padStart(2, '0')} · ${fmt(c.inicio)}</span>${c.nombre}`;
    b.addEventListener('click', () => { buscar(c.inicio); reproducir(); });
    contCap.appendChild(b);
    if (i) marcas.insertAdjacentHTML('beforeend', `<i style="left:${c.inicio / DURACION * 100}%"></i>`);
    return b;
  });

  // ---- escena 1: presentación ----
  const vHaces = $('#v-haces');
  const luces = [];
  const luz = svg => { const x = new VueloLuz(svg, vHaces); luces.push(x); return x; };
  const logoVuelo = luz($('#v-logo'));
  const logo = $('#v-logo');
  const introNombre = $('#v-intro-nombre'), introCargo = $('#v-intro-cargo');

  // ---- escena 2: perfil ----
  const emblemaV = $('#v-emblema');
  const scan = $('.v-emblema__scan', emblemaV);
  const kicker = $('#v-kicker'), lugar = $('#v-lugar');
  const frases = $$('.v-frase span', raiz);

  // ---- escena 3: habilidades ----
  const orbita = $('#v-orbita');
  const STACK = ['Python', 'Django', 'FastAPI', 'React', 'Flutter', 'JavaScript', 'PostgreSQL', 'AWS', 'Docker', 'Linux', 'IA generativa', 'Git', 'Scrum', 'CloudFormation'];
  const chips = STACK.map(s => { const el = document.createElement('span'); el.className = 'v-chip'; el.textContent = s; orbita.appendChild(el); return el; });

  // ---- escena 4: proyectos ----
  const contProy = $('#v-proyectos');
  const PROY = [
    { t: 'API de tickets', s: 'django · drf', ico: 'ticket', i: 0 },
    { t: 'Infraestructura AWS', s: 'vpc · ec2 · rds', ico: 'nube', i: 1 },
    { t: 'Organizador Optimus', s: 'python · tkinter', ico: 'carpeta', i: 2 },
    { t: 'CoWork', s: 'javascript · tailwind', ico: 'calendario', i: 3 }
  ];
  const tarjetasV = PROY.map(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'v-proyecto';
    b.innerHTML = `${svgIcono(p.ico)}<b>${p.t}</b><small>${p.s}</small>`;
    b.setAttribute('aria-label', `Ir al proyecto ${p.t}`);
    b.addEventListener('click', e => {
      e.stopPropagation();
      pausar();
      irAProyecto(p.i);
      $('#proyectos')?.scrollIntoView({ behavior: MOVIMIENTO_REDUCIDO ? 'auto' : 'smooth' });
    });
    contProy.appendChild(b);
    return b;
  });

  // ---- escena 5: trayectoria ----
  const linea = $('#v-linea'), barra = $('#v-linea-barra');
  const HITOS = [
    { ico: 'escudo', t: 'Ethical Hacking', s: 'Hacker Mentor · 2023' },
    { ico: 'nube', t: 'AWS Cloud Foundations', s: 'AWS Academy · 2024' },
    { ico: 'birrete', t: 'Analista Programador', s: 'Titulado 2026 · INACAP' },
    { ico: 'servidor', t: 'Ingeniería en Informática', s: 'Último año · INACAP' }
  ];
  const hitos = HITOS.map(h => {
    const el = document.createElement('div');
    el.className = 'v-hito';
    el.innerHTML = `<span class="v-hito__ico">${svgIcono(h.ico)}</span><b>${h.t}</b><small>${h.s}</small>`;
    linea.appendChild(el);
    return el;
  });

  // ---- escena 6: contacto ----
  const finalVuelo = luz($('.v-final__logo'));
  const orbitaVuelo = luz($('.v-orbita__ave'));
  new Vuelo($('.v-emblema__logo')).set(1, 0);
  const remedir = () => luces.forEach(x => x.medir());
  window.addEventListener('resize', remedir);
  document.addEventListener('fullscreenchange', () => requestAnimationFrame(remedir));
  const destello = (l, a, b) => { const d = tramo(l, a, b); return d < 1 ? d : 0; };
  const finalLogo = $('.v-final__logo'), finalTitulo = $('#v-final-titulo'), finalCorreo = $('.v-final__correo');

  const ESCENAS = [
    l => {
      // Las flechas vuelan y arman el logo; luego un leve acercamiento.
      logoVuelo.set(tramo(l, 200, 3300), 0, destello(l, 3200, 4400));
      logo.style.transform = `scale(${.96 + suave(tramo(l, 3000, 4600)) * .04})`;
      aparecer(introNombre, suave(tramo(l, 3300, 4300)));
      aparecer(introCargo, suave(tramo(l, 4300, 5300)));
    },
    l => {
      const rev = suave(tramo(l, 200, 2000));
      emblemaV.style.clipPath = `inset(0 0 ${(1 - rev) * 100}% 0)`;
      scan.style.top = `${rev * 100}%`;
      scan.style.opacity = rev < 1 ? 1 : 1 - tramo(l, 2000, 2500);
      aparecer(kicker, tramo(l, 1000, 1600), 8);
      frases.forEach((f, i) => aparecer(f, suave(tramo(l, 1700 + i * 1100, 2500 + i * 1100))));
      aparecer(lugar, tramo(l, 5400, 6000), 8);
    },
    l => {
      orbitaVuelo.set(tramo(l, 0, 2600), 0, destello(l, 2500, 3600));
      const giro = l * .012;
      chips.forEach((c, i) => {
        const a = (i / chips.length) * Math.PI * 2 + giro * Math.PI / 180;
        const r = i % 2 ? 50 : 34;
        const p = suave(tramo(l, 200 + i * 260, 700 + i * 260));
        c.style.left = `${50 + Math.cos(a) * r * p}%`;
        c.style.top = `${50 + Math.sin(a) * r * p}%`;
        c.style.opacity = p;
      });
    },
    l => {
      tarjetasV.forEach((c, i) => {
        aparecer(c, suave(tramo(l, 300 + i * 260, 900 + i * 260)), 30);
        c.classList.toggle('pulso', l > 2600);
      });
    },
    l => {
      barra.style.transform = `scaleX(${suave(tramo(l, 200, 5400))})`;
      hitos.forEach((h, i) => aparecer(h, suave(tramo(l, 500 + i * 1300, 1200 + i * 1300)), 20));
    },
    l => {
      finalVuelo.set(tramo(l, 100, 2300), 0, destello(l, 2200, 3400));
      finalLogo.style.transform = `scale(${.94 + suave(tramo(l, 1800, 3200)) * .06})`;
      finalTitulo.style.opacity = tramo(l, 1200, 1800);
      finalTitulo.style.letterSpacing = `${(1 - suave(tramo(l, 1200, 2400))) * .3}em`;
      aparecer(finalCorreo, tramo(l, 2300, 2900), 10);
    }
  ];

  function render(t) {
    let hayLuz = false;
    CAPITULOS.forEach((c, i) => {
      const local = t - c.inicio, dur = c.fin - c.inicio;
      const ultima = i === CAPITULOS.length - 1;
      const opacidad = Math.min(tramo(local, 0, 450), ultima ? 1 : 1 - tramo(local, dur - 450, dur));
      const viva = local >= 0 && (local < dur || (ultima && t >= c.fin));
      escenas[i].style.opacity = viva ? opacidad : 0;
      escenas[i].classList.toggle('viva', viva);
      if (viva) ESCENAS[i](local, dur);
      if (viva) hayLuz = hayLuz || i === 0 || i === 2 || i === 5;
      capBotones[i].classList.toggle('actual', viva);
      $$('button, a', escenas[i]).forEach(el => { el.tabIndex = viva ? 0 : -1; });
    });
    // Sin escena con haces: el lienzo queda limpio.
    if (!hayLuz && vHaces.dataset.sucio !== '0') { luces[0]?.limpiar(); luces.forEach(x => { x.ultimo = ''; }); vHaces.dataset.sucio = '0'; }
    if (hayLuz) vHaces.dataset.sucio = '1';
    controles(t);
  }
  function controles(t) {
    rango.value = t;
    rango.style.setProperty('--avance', `${t / DURACION * 100}%`);
    tiempo.textContent = `${fmt(t)} / ${fmt(DURACION)}`;
    CAPITULOS.forEach((c, i) => capBotones[i].style.setProperty('--llenado', `${tramo(t, c.inicio, c.fin) * 100}%`));
  }

  // ---- reproducción ----
  let t = 0, jugando = false, ultimo = 0, raf;
  function bucle(ahora) {
    if (!jugando) return;
    t = Math.min(DURACION, t + (ahora - ultimo) * VEL);
    ultimo = ahora;
    render(t);
    if (t >= DURACION) { jugando = false; actualizarBoton(true); return; }
    raf = requestAnimationFrame(bucle);
  }
  function reproducir() {
    if (t >= DURACION) t = 0;
    jugando = true; ultimo = performance.now();
    portada.classList.add('oculta');
    actualizarBoton();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(bucle);
  }
  function pausar() { jugando = false; cancelAnimationFrame(raf); actualizarBoton(); }
  function alternar() { jugando ? pausar() : reproducir(); }
  function buscar(u) { t = lim(u, 0, DURACION); portada.classList.add('oculta'); render(t); }
  function actualizarBoton(fin = false) {
    const ico = fin ? 'repetir' : jugando ? 'pausa' : 'play';
    botonPlay.innerHTML = svgIcono(ico);
    botonPlay.setAttribute('aria-label', fin ? 'Repetir' : jugando ? 'Pausar' : 'Reproducir');
  }

  portada.addEventListener('click', reproducir);
  botonPlay.addEventListener('click', alternar);
  $('#escenario').addEventListener('click', e => { if (!e.target.closest('button, a') && !portada.contains(e.target)) alternar(); });
  rango.addEventListener('input', () => { const seguia = jugando; pausar(); buscar(+rango.value); if (seguia) reproducir(); });
  raiz.addEventListener('keydown', e => {
    if (e.target === rango) return;
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); alternar(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); buscar(t + 5000 * VEL); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); buscar(t - 5000 * VEL); }
    if (e.key === 'Home') buscar(0);
  });
  $('#video-pantalla').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else raiz.requestFullscreen?.();
  });
  mientrasVisible(raiz, () => { }, () => { if (jugando) pausar(); });

  // Fotograma de portada
  render(TRAMO - 1500);
  t = 0;
  controles(0);
  capBotones.forEach((b, i) => b.classList.toggle('actual', i === 0));
}

/* 14. TERMINAL =========================================================== */
function iniciarTerminal() {
  const form = $('#terminal-form'), input = $('#terminal-input'), salida = $('#terminal-salida');
  if (!form || !input || !salida) return;
  const historial = [];
  let posicion = 0;

  const comandos = {
    ayuda: () => [
      ['Comandos disponibles:', 't-ok'],
      ['  whoami      quién soy', 't-resp'],
      ['  stack       tecnologías que uso', 't-resp'],
      ['  experiencia dónde he trabajado', 't-resp'],
      ['  estudios    formación y certificaciones', 't-resp'],
      ['  proyectos   lo que he construido', 't-resp'],
      ['  contacto    cómo escribirme', 't-resp'],
      ['  github      dónde está mi código', 't-resp'],
      ['  video       reproduce la presentación', 't-resp'],
      ['  limpiar     borra la pantalla', 't-resp']
    ],
    whoami: () => [['Alejandro González Veliz (AGV). Full Stack Developer · Analista Programador · Arquitectura Cloud. Estudiante de último año de Ingeniería en Informática. Valparaíso, Chile.', 't-resp']],
    stack: () => [
      ['backend         Python, Django, DRF, FastAPI, PHP, APIs REST', 't-resp'],
      ['frontend        React, JavaScript, HTML5, CSS3', 't-resp'],
      ['móvil           Flutter, Dart', 't-resp'],
      ['datos           PostgreSQL, SQL, modelado relacional, ETL', 't-resp'],
      ['cloud           AWS: VPC, EC2, RDS, CloudFormation · Docker · Linux', 't-resp'],
      ['ia              IA generativa, LLM, prompt engineering', 't-resp'],
      ['equipo          Scrum, Kanban, Git, liderazgo', 't-resp']
    ],
    experiencia: () => [
      ['Desarrollador Full Stack & Consultor TI · freelance · 2022–hoy', 't-resp'],
      ['Ayudante de actividades prácticas · INACAP Valparaíso · 2026', 't-resp'],
      ['Proyectos I+E y Feria Cowork · INACAP · 2023–2024', 't-resp']
    ],
    estudios: () => [
      ['Ingeniería en Informática, INACAP Valparaíso (último año)', 't-resp'],
      ['Analista Programador (titulado 2026), INACAP', 't-resp'],
      ['Especializaciones: Arquitectura Cloud, Full Stack, Diseño Ágil,', 't-resp'],
      ['  Soporte Computacional, Bases de Datos, Aplicaciones Básicas', 't-resp'],
      ['Certificaciones: AWS Academy Cloud Foundations, Ethical Hacking', 't-resp']
    ],
    proyectos: () => [
      ['1. API de tickets de soporte (Django REST)', 't-resp'],
      ['2. Infraestructura en AWS (VPC, EC2, RDS)', 't-resp'],
      ['3. Organizador Optimus, app de escritorio en Python', 't-resp'],
      ['4. CoWork, MVP de reservas', 't-resp'],
      ['Detalles en la sección Proyectos.', 't-ok']
    ],
    contacto: () => [['alejandro.aquest@gmail.com', 't-ok']],
    github: () => [['https://github.com/AGAquest', 't-ok']],
    video: () => { $('#video')?.scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('#video-portada')?.click(), ms(600)); return [['Reproduciendo AGV.EXE…', 't-ok']]; },
    agv: () => [['   ___   _____ _   __', 't-ok'], ['  / _ | / ___/| | / /', 't-ok'], [' / __ |/ (_ / | |/ / ', 't-ok'], ['/_/ |_|\\___/  |___/  ', 't-ok']],
    sudo: () => [['Permiso denegado. Pero puedes escribirme y conversamos.', 't-error']],
    limpiar: () => { salida.innerHTML = ''; return []; }
  };
  Object.assign(comandos, {
    help: comandos.ayuda, skills: comandos.stack, education: comandos.estudios,
    projects: comandos.proyectos, contact: comandos.contacto, clear: comandos.limpiar
  });

  function imprimir(texto, clase) {
    const p = document.createElement('p');
    p.className = clase;
    p.textContent = texto;        // textContent: la entrada del usuario no se interpreta como HTML
    salida.appendChild(p);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const crudo = input.value.trim();
    input.value = '';
    if (!crudo) return;
    historial.push(crudo);
    posicion = historial.length;
    imprimir(`agv:~$ ${crudo}`, 't-cmd');
    const nombre = crudo.toLowerCase().split(/\s+/)[0];
    const comando = comandos[nombre];
    if (comando) comando().forEach(([t, c]) => imprimir(t, c));
    else imprimir(`comando no encontrado: ${nombre}. Escribe "ayuda" para ver la lista.`, 't-error');
    salida.scrollTop = salida.scrollHeight;
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && posicion > 0) { posicion--; input.value = historial[posicion]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { posicion = Math.min(posicion + 1, historial.length); input.value = historial[posicion] ?? ''; e.preventDefault(); }
  });
  salida.addEventListener('click', () => input.focus());
}

/* 15. API DE TICKETS ===================================================== */
// Cliente del TicketViewSet de django-api-gestion desplegado en Render.
function iniciarApiTickets() {
  const form = $('#ticket-form'), input = $('#ticket-input'), lista = $('#ticket-lista'), respuesta = $('#api-respuesta');
  if (!form || !input || !lista || !respuesta) return;

  const API = 'https://django-api-gestion.onrender.com/api/tickets/';
  const ESTADOS = ['PENDIENTE', 'EN_PROCESO', 'RESUELTO'];
  const ETIQUETAS = { PENDIENTE: 'Pendiente', EN_PROCESO: 'En proceso', RESUELTO: 'Resuelto' };
  const boton = form.querySelector('button[type="submit"]');
  let tickets = [], ocupado = false, cargado = false;

  function responder(metodo, ruta, codigo, tipo) {
    respuesta.dataset.tipo = tipo;
    respuesta.innerHTML = '';
    const b = document.createElement('b');
    b.textContent = `${metodo} ${ruta}`;
    respuesta.append(b, `  ${codigo}`);
  }

  // Render suspende el servicio inactivo: la primera petición puede tardar ~50 s.
  async function pedir(metodo, ruta, cuerpo) {
    const aviso = setTimeout(() => responder(metodo, ruta, 'despertando el servidor en Render (puede tardar ~50 s)…', 'info'), 2500);
    try {
      const res = await fetch(API + ruta, {
        method: metodo,
        headers: cuerpo ? { 'Content-Type': 'application/json' } : undefined,
        body: cuerpo ? JSON.stringify(cuerpo) : undefined
      });
      const datos = res.status === 204 ? null : await res.json().catch(() => null);
      return { res, datos };
    } finally { clearTimeout(aviso); }
  }

  function setOcupado(v) {
    ocupado = v;
    if (boton) boton.disabled = v;
    lista.querySelectorAll('button').forEach(b => { b.disabled = v || b.dataset.fijo === 'true'; });
  }

  function render() {
    lista.innerHTML = '';
    if (!tickets.length) {
      const vacio = document.createElement('li');
      vacio.className = 'api__vacio';
      vacio.textContent = 'No hay tickets. Crea uno para ver la respuesta de la API.';
      lista.appendChild(vacio);
      return;
    }
    tickets.forEach(t => {
      const li = document.createElement('li'); li.className = 'ticket';
      const titulo = document.createElement('span'); titulo.className = 'ticket__titulo'; titulo.textContent = t.titulo;
      const estado = document.createElement('span'); estado.className = 'ticket__estado'; estado.dataset.estado = t.estado; estado.textContent = ETIQUETAS[t.estado] || t.estado;
      const acciones = document.createElement('div'); acciones.className = 'ticket__acciones';
      const avanzar = document.createElement('button');
      avanzar.type = 'button'; avanzar.textContent = 'Avanzar';
      avanzar.dataset.fijo = String(t.estado === 'RESUELTO');
      avanzar.disabled = ocupado || t.estado === 'RESUELTO';
      avanzar.setAttribute('aria-label', `Avanzar estado de "${t.titulo}"`);
      avanzar.addEventListener('click', () => avanzarEstado(t.id));
      const borrar = document.createElement('button');
      borrar.type = 'button'; borrar.textContent = 'Eliminar'; borrar.disabled = ocupado;
      borrar.setAttribute('aria-label', `Eliminar "${t.titulo}"`);
      borrar.addEventListener('click', () => eliminar(t.id));
      acciones.append(avanzar, borrar);
      li.append(titulo, estado, acciones);
      lista.appendChild(li);
    });
  }

  function error(metodo, ruta, res, datos) {
    const detalle = datos && typeof datos === 'object'
      ? Object.entries(datos).map(([k, v]) => `${k}: ${[].concat(v).join(' ')}`).join(' · ') : '';
    responder(metodo, ruta, res ? `${res.status} ${res.statusText} ${detalle}`.trim() : 'sin conexión con el servidor', 'error');
  }

  async function cargar() {
    setOcupado(true);
    try {
      const { res, datos } = await pedir('GET', '');
      if (!res.ok) return error('GET', '/api/tickets/', res, datos);
      tickets = Array.isArray(datos) ? datos : (datos?.results || []);
      responder('GET', '/api/tickets/', `${res.status} OK  ${tickets.length} ticket(s)`, 'ok');
    } catch { error('GET', '/api/tickets/'); }
    finally { setOcupado(false); render(); }
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (ocupado) return;
    const titulo = input.value.trim();
    if (!titulo) {
      input.setAttribute('aria-invalid', 'true');
      responder('POST', '/api/tickets/', '400 Bad Request: el título es obligatorio', 'error');
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    setOcupado(true);
    try {
      const { res, datos } = await pedir('POST', '', { titulo, descripcion: 'Creado desde el portafolio', estado: 'PENDIENTE' });
      if (!res.ok) return error('POST', '/api/tickets/', res, datos);
      tickets.unshift(datos);
      input.value = '';
      responder('POST', '/api/tickets/', `${res.status} Created  id=${datos.id}`, 'ok');
    } catch { error('POST', '/api/tickets/'); }
    finally { setOcupado(false); render(); }
  });
  input.addEventListener('input', () => input.removeAttribute('aria-invalid'));

  async function avanzarEstado(id) {
    const ticket = tickets.find(t => t.id === id);
    if (!ticket || ocupado) return;
    const siguiente = ESTADOS[ESTADOS.indexOf(ticket.estado) + 1];
    if (!siguiente) return;
    const ruta = `/api/tickets/${id}/`;
    setOcupado(true);
    try {
      const { res, datos } = await pedir('PATCH', `${id}/`, { estado: siguiente });
      if (!res.ok) return error('PATCH', ruta, res, datos);
      Object.assign(ticket, datos);
      responder('PATCH', ruta, `${res.status} OK  estado=${ticket.estado}`, 'ok');
    } catch { error('PATCH', ruta); }
    finally { setOcupado(false); render(); }
  }

  async function eliminar(id) {
    if (ocupado) return;
    const ruta = `/api/tickets/${id}/`;
    setOcupado(true);
    try {
      const { res, datos } = await pedir('DELETE', `${id}/`);
      if (!res.ok) return error('DELETE', ruta, res, datos);
      tickets = tickets.filter(t => t.id !== id);
      responder('DELETE', ruta, `${res.status} No Content`, 'ok');
    } catch { error('DELETE', ruta); }
    finally { setOcupado(false); render(); }
  }

  render();
  // Carga la lista cuando el laboratorio entra en pantalla
  mientrasVisible(lista, () => { if (!cargado) { cargado = true; cargar(); } });
}

/* 16. DIAGRAMA ============================================================ */
function iniciarDiagrama() {
  const dialogo = $('#dialogo-diagrama');
  if (!dialogo || typeof dialogo.showModal !== 'function') return;
  document.addEventListener('click', e => { if (e.target.closest('[data-abrir-diagrama]')) dialogo.showModal(); });
  $('[data-cerrar-dialogo]', dialogo)?.addEventListener('click', () => dialogo.close());
  dialogo.addEventListener('click', e => { if (e.target === dialogo) dialogo.close(); });
}

/* 17. APARICIÓN AL HACER SCROLL ========================================== */
function iniciarRevelado() {
  if (!('IntersectionObserver' in window) || MOVIMIENTO_REDUCIDO) return;
  const grupos = '.seccion__cabecera, .perfil__texto, .ficha, .registro, .rueda__lienzo, .rueda__panel, .video, .consola, .contacto__grilla > *';
  const els = $$(grupos);
  els.forEach(el => {
    const hermanos = [...el.parentElement.children].filter(h => h.matches(grupos));
    el.style.setProperty('--retraso', `${Math.max(0, hermanos.indexOf(el)) * ms(.08)}s`);
    el.classList.add('revelar');
  });
  const obs = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('visible');
    obs.unobserve(el);
    // Se quitan las clases al terminar para no interferir con los hover
    el.addEventListener('transitionend', function fin(ev) {
      if (ev.target !== el || ev.propertyName !== 'opacity') return;
      el.classList.remove('revelar', 'visible');
      el.style.removeProperty('--retraso');
      el.removeEventListener('transitionend', fin);
    });
  }), { rootMargin: '0px 0px -8% 0px', threshold: .06 });
  els.forEach(el => obs.observe(el));
}

/* 18. LOGO EN VUELO ======================================================= */
// El ave del logo está hecha de flechas. Cada trazo vuela a su lugar, el logo se arma,
// se sostiene y vuelve a desarmarse hacia adelante. Cada pieza (.vz) trae su orden de
// llegada (data-o) y de salida (data-x); set(a, e) recibe el avance global de armado
// (a) y de desarme (e), de 0 a 1.
const VZ_RUTA = {
  linea:  { de: [-560, 0],   a: [640, 0] },
  ala:    { de: [-540, -20], a: [660, -60] },
  cuello: { de: [-240, 230], a: [540, -220] },
  cabeza: { de: [-280, 250], a: [640, -200] },
  letra:  { de: [0, 70],     a: [70, 0] },
  tri:    { de: [0, 150],    a: [0, -260] }
};
const vzLim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const vzEntra = p => 1 - Math.pow(1 - p, 3);
const vzSale = p => p * p * p;

class Vuelo {
  constructor(svg) {
    this.svg = svg;
    this.piezas = $$('.vz', svg).map(el => ({
      el,
      k: el.dataset.k,
      o: +el.dataset.o,
      x: +el.dataset.x,
      trazos: $$('.vz-tr, .vz-hi', el)
    }));
    this.ultimo = '';
  }
  set(a, e = 0) {
    const clave = `${a.toFixed(4)}|${e.toFixed(4)}`;
    if (clave === this.ultimo) return;
    this.ultimo = clave;
    for (const p of this.piezas) {
      const r = VZ_RUTA[p.k];
      const la = vzEntra(vzLim((a - p.o * 0.66) / 0.34));
      const le = vzSale(vzLim((e - p.x * 0.6) / 0.4));
      const tx = r.de[0] * (1 - la) + r.a[0] * le;
      const ty = r.de[1] * (1 - la) + r.a[1] * le;
      p.el.setAttribute('transform', `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`);
      const esLetra = p.k === 'letra' || p.k === 'tri';
      p.el.style.opacity = (esLetra ? la : Math.min(1, la * 2.5)) * (1 - (esLetra ? le : le * le));
      const dash = le > 0 ? -le : 1 - la;
      for (const t of p.trazos) t.style.strokeDashoffset = dash;
    }
    const vida = vzLim((a - 0.9) * 10) * (1 - vzLim(e * 4));
    this.svg.style.setProperty('--vida', vida.toFixed(3));
  }
}

function iniciarVuelos() {
  const vuelos = new Map($$('svg.vuelo:not([data-motor])').map(svg => [svg, new Vuelo(svg)]));
  if (!vuelos.size) return;
  const v = el => vuelos.get(el);
  if (MOVIMIENTO_REDUCIDO) { vuelos.forEach(x => x.set(1, 0)); return; }


  const heroLogo = $('#inicio svg.vuelo');
  const haces = $('#haces');
  let luz = null;
  if (heroLogo && haces && heroLogo.classList.contains('vuelo--luz')) {
    luz = new VueloLuz(heroLogo, haces);
    vuelos.set(heroLogo, luz);
    window.addEventListener('resize', () => luz.medir());
  }
  const navLogo = $('.nav svg.vuelo');
  const contLogo = $('#contacto svg.vuelo');
  const hero = $('#inicio');
  // Por defecto todo armado; los motores de abajo toman el control de cada uno.
  vuelos.forEach(x => x.set(1, 0));

  // Avance del scroll sobre el logo del hero: 0 arriba, 1 cuando el logo ya salió de la
  // pantalla (en el teléfono el logo va arriba, así que se desarma antes).
  let fondoLogo = 600;
  const medirLogo = () => { if (heroLogo) fondoLogo = Math.max(240, (heroLogo.getBoundingClientRect().bottom + window.scrollY) * 0.72); };
  medirLogo();
  window.addEventListener('resize', medirLogo);
  window.addEventListener('load', medirLogo);
  const scrollHero = () => vzLim(window.scrollY / fondoLogo);

  // ---- hero: ciclo de 10 s (armar 3,2 s · sostener · desarmar 2 s · pausa) + scroll ----
  const CICLO = 10000;
  let reloj = 0, previo = performance.now(), heroVisible = true, raf = 0;
  function cuadro(ahora) {
    raf = 0;
    const dt = Math.min(64, ahora - previo); previo = ahora;
    const s = scrollHero();
    if (heroLogo && heroVisible) {
      if (s > 0.002) {
        // Al bajar, el logo se desarma con el scroll; al volver arriba se vuelve a armar.
        if (reloj < 3200 || reloj > 7400) reloj = 4400;
        v(heroLogo).set(1, s, 0);
      } else {
        reloj = (reloj + dt) % CICLO;
        const a = vzLim(reloj / 3200);
        const e = vzLim((reloj - 7400) / 2000);
        // La onda de luz sale justo cuando el logo termina de armarse.
        const destello = vzLim((reloj - 3150) / 1200);
        v(heroLogo).set(a, e, destello < 1 ? destello : 0);
      }
    }
    // El ave del menú llega volando cuando la del hero ya se fue (las letras quedan fijas).
    if (navLogo) v(navLogo).set(vzLim((s - 0.25) / 0.75) * 0.7, 0);
    if (heroVisible || s < 1) raf = requestAnimationFrame(cuadro);
  }
  const arrancar = () => { if (!raf) { previo = performance.now(); raf = requestAnimationFrame(cuadro); } };
  if (hero) mientrasVisible(hero, () => { heroVisible = true; arrancar(); }, () => { heroVisible = false; });
  arrancar();
  window.addEventListener('scroll', () => {
    arrancar();
    if (navLogo && !raf) v(navLogo).set(vzLim((scrollHero() - 0.25) / 0.75) * 0.7, 0);
  }, { passive: true });

  // ---- contacto: se arma mientras bajas y se desarma si vuelves a subir ----
  if (contLogo) {
    const pintar = () => {
      const r = contLogo.getBoundingClientRect();
      const vh = window.innerHeight;
      v(contLogo).set(vzLim((vh * 0.98 - r.top) / (vh * 0.62)), 0);
    };
    let pend = false;
    window.addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; pintar(); }); } }, { passive: true });
    window.addEventListener('resize', pintar);
    pintar();
  }
}

/* Arma un logo en vuelo en `dur` ms (pantalla de arranque). */
function armarVuelo(svg, dur) {
  if (!svg) return;
  const x = new Vuelo(svg);
  if (MOVIMIENTO_REDUCIDO) { x.set(1, 0); return; }
  const t0 = performance.now();
  (function paso(ahora) {
    const p = vzLim((ahora - t0) / dur);
    x.set(p, 0);
    if (p < 1) requestAnimationFrame(paso);
  })(t0);
}

/* 19. HACES DE LUZ (creación del logo en el inicio) ======================= */
// En el inicio, cada trazo del ave llega como un haz de luz que cruza toda la pantalla
// siguiendo la prolongación de su propia línea, dibuja el trazo y, al desarmarse, sale
// disparado por el otro extremo. Todo se calcula a partir del estado (a, e), así que
// funciona igual con el ciclo de 10 s que con el scroll.
class VueloLuz extends Vuelo {
  constructor(svg, lienzo) {
    super(svg);
    this.lienzo = lienzo;
    this.ctx = lienzo.getContext('2d');
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.destello = 0;
    this.trazos = this.piezas.filter(p => p.k === 'linea' || p.k === 'ala' || p.k === 'cuello').map(p => {
      const camino = $('.vz-tr', p.el);
      const largo = camino.getTotalLength();
      const N = 48;
      const muestras = Array.from({ length: N + 1 }, (_, i) => { const q = camino.getPointAtLength(largo * i / N); return [q.x, q.y]; });
      return { p, camino, muestras, ancho: +camino.getAttribute('stroke-width') };
    });
    this.cabeza = this.piezas.find(p => p.k === 'cabeza');
    this.letras = this.piezas.filter(p => p.k === 'letra' || p.k === 'tri');
    // Haces de ambiente con valores fijos (sin azar) para que cada ciclo se vea igual.
    this.ambiente = Array.from({ length: 26 }, (_, i) => {
      const r = (n) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
      return { ang: Math.PI * (0.62 + r(1) * 0.86) + (i % 3 === 0 ? Math.PI : 0), o: r(2), jx: r(3) - .5, jy: r(4) - .5, w: 1.2 + r(5) * 3, f: .6 + r(6) * .4 };
    });
    this.medir();
  }
  medir() {
    const r = this.lienzo.getBoundingClientRect();
    this.W = r.width; this.H = r.height;
    this.lienzo.width = Math.round(this.W * this.dpr);
    this.lienzo.height = Math.round(this.H * this.dpr);
    this.ultimo = '';
  }
  limpiar() { this.ctx.setTransform(1, 0, 0, 1, 0, 0); this.ctx.clearRect(0, 0, this.lienzo.width, this.lienzo.height); }
  // Estado por pieza: en modo luz los trazos no se trasladan, se dibujan detrás del haz.
  set(a, e = 0, destello = 0) {
    const clave = `${a.toFixed(4)}|${e.toFixed(4)}|${destello.toFixed(3)}`;
    if (clave === this.ultimo) return;
    this.ultimo = clave;
    const ctx = this.ctx, dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.W, this.H);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    const base = this.lienzo.getBoundingClientRect();
    const D = Math.hypot(this.W, this.H) * 1.05;

    for (const t of this.trazos) {
      const p = t.p;
      const la = vzLim((a - p.o * 0.66) / 0.34);
      const le = vzLim((e - p.x * 0.6) / 0.4);
      // Puntos del trazo en pantalla (relativos al lienzo).
      const m = t.camino.getScreenCTM();
      const pts = t.muestras.map(([x, y]) => [m.a * x + m.c * y + m.e - base.left, m.b * x + m.d * y + m.f - base.top]);
      let Lp = 0; const acum = [0];
      for (let i = 1; i < pts.length; i++) { Lp += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); acum.push(Lp); }
      const unit = (q, r) => { const dx = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
      const t0 = unit(pts[0], pts[2]), t1 = unit(pts[pts.length - 3], pts[pts.length - 1]);
      const P0 = pts[0], P1 = pts[pts.length - 1];
      const pos = s => {
        if (s <= 0) return [P0[0] + t0[0] * s, P0[1] + t0[1] * s];
        if (s >= Lp) return [P1[0] + t1[0] * (s - Lp), P1[1] + t1[1] * (s - Lp)];
        let i = 1; while (acum[i] < s) i++;
        const f = (s - acum[i - 1]) / (acum[i] - acum[i - 1] || 1);
        return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f];
      };
      // s = 0 es el inicio del trazo; negativo, el haz aún viene en camino.
      let cabeza, revela, borra;
      if (le > 0) {
        const q = le * le * (3 - 2 * le);
        cabeza = q * (Lp + D); revela = 1; borra = vzLim(cabeza / Lp);
      } else {
        const q = la * la * (3 - 2 * la);
        cabeza = -D + q * (D + Lp); revela = vzLim(cabeza / Lp); borra = 0;
      }
      p.el.setAttribute('transform', 'translate(0 0)');
      p.el.style.opacity = revela > 0 ? 1 : 0;
      const dash = borra > 0 ? -borra : 1 - revela;
      for (const c of p.trazos) c.style.strokeDashoffset = dash;
      // Haz: activo mientras viaja (no cuando ya está quieto en su lugar).
      const viaja = (la > 0 && la < 1 && le === 0) || (le > 0 && le < 1);
      if (!viaja) continue;
      const cola = Math.min(D * 0.7, 220 + Lp);
      const n = 18, puntos = [];
      for (let i = 0; i <= n; i++) puntos.push(pos(cabeza - cola * (1 - i / n)));
      const [hx, hy] = puntos[n], [cx, cy] = puntos[0];
      const g = ctx.createLinearGradient(cx, cy, hx, hy);
      g.addColorStop(0, 'rgba(82,208,106,0)');
      g.addColorStop(.6, 'rgba(90,225,120,.45)');
      g.addColorStop(1, 'rgba(225,255,232,1)');
      const w = Math.max(1.5, t.ancho * Math.hypot(m.a, m.b));
      ctx.beginPath(); puntos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = g; ctx.lineWidth = w * 5; ctx.globalAlpha = .18; ctx.stroke();
      ctx.lineWidth = w * 2.2; ctx.globalAlpha = .35; ctx.stroke();
      ctx.lineWidth = w * .9; ctx.globalAlpha = 1; ctx.stroke();
      const rg = ctx.createRadialGradient(hx, hy, 0, hx, hy, w * 5);
      rg.addColorStop(0, 'rgba(235,255,240,.95)'); rg.addColorStop(.35, 'rgba(120,235,145,.45)'); rg.addColorStop(1, 'rgba(82,208,106,0)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(hx, hy, w * 5, 0, Math.PI * 2); ctx.fill();
    }

    // Cabeza y letras: aparecen con un barrido de luz.
    const ruta0 = { de: [0, 0], a: [0, 0] };
    for (const p of [this.cabeza, ...this.letras]) {
      const r = p.k === 'tri' ? VZ_RUTA.tri : p.k === 'letra' ? { de: [0, 26], a: [0, -10] } : ruta0;
      const la = vzEntra(vzLim((a - p.o * 0.66) / 0.34));
      const le = vzSale(vzLim((e - p.x * 0.6) / 0.4));
      p.el.setAttribute('transform', `translate(${(r.de[0] * (1 - la) + r.a[0] * le).toFixed(1)} ${(r.de[1] * (1 - la) + r.a[1] * le).toFixed(1)})`);
      p.el.style.opacity = la * (1 - le);
    }
    const sw = vzLim((a - 0.62) / 0.36), swE = vzLim((e - 0.42) / 0.4);
    const k = e > 0 ? (swE > 0 && swE < 1 ? 1 - swE : -1) : (sw > 0 && sw < 1 ? sw : -1);
    if (k >= 0 && this.letras.length >= 3) {
      const caja = this.letras[0].el.getBoundingClientRect(), fin = this.letras[2].el.getBoundingClientRect();
      const x0 = caja.left - base.left - 20, x1 = fin.right - base.left + 20;
      const x = x0 + (x1 - x0) * k, y0 = Math.min(caja.top, fin.top) - base.top - 18, y1 = Math.max(caja.bottom, fin.bottom) - base.top + 18;
      const g = ctx.createLinearGradient(x - 60, 0, x + 18, 0);
      g.addColorStop(0, 'rgba(82,208,106,0)'); g.addColorStop(.8, 'rgba(160,245,180,.55)'); g.addColorStop(.86, 'rgba(235,255,240,.9)'); g.addColorStop(1, 'rgba(82,208,106,0)');
      ctx.globalAlpha = Math.sin(Math.PI * k); ctx.fillStyle = g; ctx.fillRect(x - 60, y0, 78, y1 - y0);
      ctx.globalAlpha = 1;
    }

    // Haces de ambiente: cruzan la pantalla hacia el logo mientras se arma y salen
    // desde él cuando se desarma.
    {
      const L = this.svg.getBoundingClientRect();
      const cx = L.left + L.width * .5 - base.left, cy = L.top + L.height * .4 - base.top;
      for (const h of this.ambiente) {
        let q, sale = false;
        if (e > 0) { q = vzLim((e - h.o * .5) / .5); sale = true; }
        else q = vzLim((a - h.o * .6) / .4);
        if (q <= 0 || q >= 1) continue;
        const R = Math.hypot(this.W, this.H) * .85;
        const ex = cx + Math.cos(h.ang) * R, ey = cy + Math.sin(h.ang) * R;
        const tx = cx + h.jx * L.width * .35, ty = cy + h.jy * L.height * .3;
        const qq = q * q * (3 - 2 * q);
        const [ax, ay, bx, by] = sale ? [tx, ty, ex, ey] : [ex, ey, tx, ty];
        const hx = ax + (bx - ax) * qq, hy = ay + (by - ay) * qq;
        const cl = .38;
        const qt = Math.max(0, qq - cl);
        const kx = ax + (bx - ax) * qt, ky = ay + (by - ay) * qt;
        const g = ctx.createLinearGradient(kx, ky, hx, hy);
        g.addColorStop(0, 'rgba(82,208,106,0)'); g.addColorStop(1, `rgba(170,250,190,${.55 * h.f})`);
        ctx.globalAlpha = Math.sin(Math.PI * q);
        ctx.strokeStyle = g; ctx.lineWidth = h.w * 4; ctx.globalAlpha *= .32;
        ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(hx, hy); ctx.stroke();
        ctx.globalAlpha = Math.sin(Math.PI * q); ctx.lineWidth = h.w;
        ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(hx, hy); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Destello final: una onda de luz que sale del logo y recorre toda la pantalla.
    if (destello > 0 && destello < 1) {
      const c = this.cabeza.el.getBoundingClientRect();
      const L = this.svg.getBoundingClientRect();
      const cx = L.left + L.width / 2 - base.left, cy = L.top + L.height * .42 - base.top;
      const R = Math.hypot(Math.max(cx, this.W - cx), Math.max(cy, this.H - cy)) * vzEntra(destello);
      ctx.globalAlpha = (1 - destello) * .8;
      ctx.strokeStyle = 'rgba(120,235,145,1)'; ctx.lineWidth = 2 + 10 * (1 - destello);
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(1, R * .6));
      rg.addColorStop(0, `rgba(82,208,106,${.3 * (1 - destello)})`); rg.addColorStop(1, 'rgba(82,208,106,0)');
      ctx.globalAlpha = 1; ctx.fillStyle = rg; ctx.fillRect(0, 0, this.W, this.H);
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    const vida = vzLim((a - 0.9) * 10) * (1 - vzLim(e * 4));
    this.svg.style.setProperty('--vida', vida.toFixed(3));
  }
}

/* 20. DATO ROTATIVO DEL INICIO ============================================ */
// Alterna liderazgo, certificaciones y especialización en la primera cifra del inicio.
function iniciarDatoRota() {
  const t = $('#dato-rota-t'), v = $('#dato-rota-v');
  if (!t || !v || MOVIMIENTO_REDUCIDO) return;
  const datos = [['liderazgo', '3 años'], ['certificación', 'AWS Cloud'], ['certificación', 'Ethical Hacking'], ['especialización', 'Arq. Cloud']];
  const caja = t.parentElement;
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    caja.classList.add('dato-rota--sale');
    setTimeout(() => {
      i = (i + 1) % datos.length;
      [t.textContent, v.textContent] = datos[i];
      caja.classList.remove('dato-rota--sale');
    }, 260);
  }, 3200);
}
document.addEventListener('DOMContentLoaded', iniciarDatoRota);
