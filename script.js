/* ===== Proyectos (edita aquí) ===== */
const proyectos = [
  { imagen:'Donde-Adrian.jpg', titulo:'Post gastronómico', descripcion:'Diseño provocativo para redes enfocado en antojo y conversiones rápidas.' },
  { imagen:'El-punto.jpg', titulo:'Post promocional', descripcion:'Composición dinámica y de alto contraste para destacar ofertas irresistibles.' },
  { imagen:'Free-masterclass-(trading).jpg', titulo:'Flyer para masterclass', descripcion:'Estructura corporativa enfocada en la captación de leads y autoridad en el nicho financiero.' },
  { imagen:'GYM.jpg', titulo:'Campaña fitness', descripcion:'Estética de alto impacto visual y energía para promoción de membresías.' },
  { imagen:'New-colletion-(urbano).jpg', titulo:'Lanzamiento streetwear', descripcion:'Estilo urbano y disruptivo para destacar el "drop" de nuevas colecciones de ropa.' },
  { imagen:'Spa-2.jpg', titulo:'Post de estética y salud', descripcion:'Diseño limpio, cálido y elegante que transmite confianza, higiene y profesionalismo.' }
];

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== Cartas del portafolio ===== */
const stack = $('#stack');
stack.innerHTML = proyectos.map((p, i) => `
  <article class="card" style="--i:${i}">
    <div class="card__img"><img src="${p.imagen}" alt="${p.titulo}" loading="lazy"></div>
    <div><span class="card__n">${String(i + 1).padStart(2, '0')}</span><h3>${p.titulo}</h3><p>${p.descripcion}</p></div>
  </article>`).join('');
const cards = $$('.card');

/* ===== Menú móvil ===== */
const menu = $('#menu');
$('#boton').addEventListener('click', () => menu.classList.toggle('nav__menu--activo'));
$$('.nav__link').forEach(l => l.addEventListener('click', () => menu.classList.remove('nav__menu--activo')));

/* ===== Pantalla de carga (~1.8 s) ===== */
const fill = $('#loader-fill'), num = $('#loader-num');
const dur = reduce ? 300 : 1800, t0 = performance.now();
let pageReady = document.readyState === 'complete';
addEventListener('load', () => pageReady = true);
(function tick(now) {
  const p = clamp((now - t0) / dur);
  const shown = pageReady || p < .9 ? p : .9;
  fill.style.width = shown * 100 + '%';
  num.textContent = Math.round(shown * 100);
  if (shown >= 1) return finish();
  requestAnimationFrame(tick);
})(t0);
function finish() {
  document.body.classList.add('loaded');
  document.body.classList.remove('is-loading');
  setTimeout(() => document.body.classList.add('done'), 1000);
}

/* ===== Revelado al entrar en pantalla ===== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
$$('[data-r]').forEach(el => io.observe(el));

/* ===== Texto del versículo que se ilumina con el scroll ===== */
const scrub = $('[data-scrub]');
scrub.innerHTML = scrub.textContent.trim().split(/\s+/)
  .map(w => `<span class="${/mostaza|semillas|árbol|aves/i.test(w) ? 'hl' : ''}">${w}</span>`).join(' ');
const words = $$('span', scrub);

/* ===== Parallax, progreso y animaciones ligadas al scroll ===== */
const fillBar = $('#prog-fill'), walker = $('#walker'), proc = $('#proc'),
      heroM = $('#hero-visual'), marquee = $('#marquee');
let lastY = scrollY, mq = 0, ticking = false;

function onScroll() {
  const y = scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
  const prog = max > 0 ? y / max : 0;

  // Barra y mascota caminante
  fillBar.style.width = prog * 100 + '%';
  const dir = y >= lastY ? 1 : -1;
  walker.style.transform = `translateX(${prog * (innerWidth - 56)}px) scaleX(${dir})`;

  // Marquee: avanza más rápido al hacer scroll
  mq -= 0.6 + Math.abs(y - lastY) * 0.35;
  const w = marquee.scrollWidth / 4;
  marquee.style.transform = `translateX(${(mq % w) - w}px)`;
  lastY = y;

  // Hero: rayos y mascota se alejan
  $$('[data-p]').forEach(el => el.style.translate = `0 ${y * el.dataset.p}px`);
  const hp = clamp(y / vh);
  heroM.style.transform = `translateY(${hp * 60}px) scale(${1 - hp * .15})`;
  heroM.style.opacity = 1 - hp * .6;

  // Versículo
  const r = scrub.getBoundingClientRect();
  const sp = clamp((vh * .85 - r.top) / (r.height + vh * .35));
  const n = Math.round(sp * words.length);
  words.forEach((s, i) => s.classList.toggle('on', i < n));

  // Línea del proceso
  const pr = proc.getBoundingClientRect();
  proc.style.setProperty('--p', clamp((vh * .6 - pr.top) / pr.height).toFixed(3));

  // Cartas apiladas: las de atrás se encogen al llegar la siguiente
  cards.forEach((c, i) => {
    const next = cards[i + 1];
    if (!next) return;
    const stickyTop = 96 + i * 16;
    const t = clamp(1 - (next.getBoundingClientRect().top - stickyTop) / (vh * .7));
    c.style.transform = `scale(${1 - t * .07}) rotate(${(i % 2 ? 1 : -1) * t * 1.2}deg)`;
    c.style.filter = `brightness(${1 - t * .12})`;
  });
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ===== Mustard interactivo: cambia de pose y lanza semillas ===== */
const mascot = $('#mascot'), mimg = $('img', mascot), bubble = $('#bubble');
const poses = [
  { img:'mustard_2.png', cls:'pose--2', txt:'¡Toca a Mustard!' },
  { img:'mustard_3.png', cls:'pose--3', txt:'¡Yo grabo, tú creces!' },
  { img:'mustard_1.png', cls:'pose--1', txt:'Mmm… ¿y si plantamos tu idea?' },
  { img:'mustard_4.png', cls:'pose--4', txt:'Editando tu próximo éxito' }
];
let pi = 0;
mascot.addEventListener('click', () => {
  mascot.classList.remove(poses[pi].cls);
  pi = (pi + 1) % poses.length;
  mimg.src = poses[pi].img;
  mascot.classList.add(poses[pi].cls);
  bubble.textContent = poses[pi].txt;
  mascot.classList.remove('pop'); void mascot.offsetWidth; mascot.classList.add('pop');
  setTimeout(() => mascot.classList.remove('pop'), 600);
  if (!reduce) burst();
});
function burst() {
  const box = heroM.getBoundingClientRect();
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('span');
    s.className = 'seed';
    s.style.left = box.width / 2 + 'px'; s.style.top = box.height / 2 + 'px';
    heroM.appendChild(s);
    const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 140;
    requestAnimationFrame(() => {
      s.style.transform = `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 60}px) rotate(${Math.random() * 360}deg)`;
      s.style.opacity = 0;
    });
    setTimeout(() => s.remove(), 900);
  }
}

/* ===== Stickers que siguen al mouse (solo escritorio) ===== */
if (matchMedia('(pointer:fine)').matches && !reduce) {
  addEventListener('mousemove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    $$('.sticker').forEach(s => s.style.transform = `translate(${x * s.dataset.m * 2}px,${y * s.dataset.m * 2}px) rotate(${x * 8}deg)`);
  });
}