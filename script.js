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
$('#boton').addEventListener('click', e => e.currentTarget.setAttribute('aria-expanded', menu.classList.toggle('nav__menu--activo')));
$$('.nav__link').forEach(l => l.addEventListener('click', () => menu.classList.remove('nav__menu--activo')));

/* ===== Pantalla de carga: el zoom sigue el trazo (S → Sinapis → árbol → Creativo → Mustard) y el logo vuela a la barra ===== */
const fill = $('#loader-fill'), num = $('#loader-num'), logo = $('#loader-logo'), body = document.body;
let pageReady = document.readyState === 'complete';
addEventListener('load', () => pageReady = true);
const endLoader = () => { body.classList.add('loaded', 'landed'); body.classList.remove('is-loading'); setTimeout(() => body.classList.add('done'), 300); };
(async function intro() {
  if (reduce || !logo) return endLoader();
  await Promise.race([document.fonts.load("67px 'Bowlby One'"), new Promise(r => setTimeout(r, 900))]).catch(() => {});
  $('.loader').insertBefore(logo, $('.loader__center'));
  $('.loader').appendChild($('#skip'));
  const K = 1;                       // velocidad: 1 normal · 1.3 más lento · 0.8 más rápido
  const FLY_AT = 9100, T_FLY = 900;
  const vw = innerWidth, vh = innerHeight, A = vw / vh;
  const P = $$('path', logo), txt = $('text', logo);
  P[0].style.display = P[1].style.display = 'none';
  const bb = e => { const b = e.getBBox(); return { x: b.x, y: b.y, w: b.width, h: b.height }; };
  const un = bs => { const x0 = Math.min(...bs.map(b => b.x)), y0 = Math.min(...bs.map(b => b.y)), x1 = Math.max(...bs.map(b => b.x + b.w)), y1 = Math.max(...bs.map(b => b.y + b.h)); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
  const reg = (b, pad) => ({ cx: b.x + b.w / 2, cy: b.y + b.h / 2, w: Math.max(b.w * pad, b.h * pad * A) });
  const tm = txt.transform.baseVal.consolidate().matrix, t0b = bb(txt), tb = { x: t0b.x + tm.e, y: t0b.y + tm.f, w: t0b.w, h: t0b.h };
  // Partes del logo: letras S-i-n-a-p-s, árbol y Mustard
  const L = [2, 3, 4, 5, 6, 7].map(i => P[i]), tree = P.slice(8, 40), mas = P.slice(40);
  const bL = L.map(bb), bTree = un(tree.map(bb)), bMas = un(mas.map(bb)), all = un([...bL, bTree, bMas, tb]);
  const rS = reg(bL[0], 1.4), rLet = [1, 2, 3, 4].map(i => reg(bL[i], 1.5)), rTree = reg(bTree, 1.15), rs = reg(bL[5], 1.5),
        rTxt = reg(tb, 1.35), rMas = reg(bMas, 1.4), rAll = reg(all, 1.12);
  const targetAt = T => T < 900 ? rS : T < 3100 ? rLet[Math.min(3, Math.floor((T - 900) / 520))] : T < 5100 ? rTree : T < 5800 ? rs : T < 6900 ? rTxt : T < 8100 ? rMas : rAll;

  function draw(p, delay, dur, sw, pop) {
    const len = p.getTotalLength() || 1, c = getComputedStyle(p).fill, m = c.match(/\d+/g) || [0, 0, 0];
    const light = (+m[0] + +m[1] + +m[2]) / 3 > 225;
    Object.assign(p.style, { stroke: light ? '#2A1710' : c, strokeWidth: sw, strokeLinejoin: 'round', strokeDasharray: len });
    const k = [{ strokeDashoffset: len, fillOpacity: 0 }, { strokeDashoffset: 0, fillOpacity: 0, offset: .7 }, { strokeDashoffset: 0, fillOpacity: 1 }];
    if (pop) { p.style.transformBox = 'fill-box'; p.style.transformOrigin = '50% 100%'; k[0].transform = 'scale(.2)'; k[1].transform = 'scale(1.08)'; k[2].transform = 'scale(1)'; }
    p.animate(k, { duration: dur * K, delay: delay * K, easing: 'ease-out', fill: 'both' });
  }
  draw(L[0], 0, 900, 2.2);                                              // S
  [1, 2, 3, 4].forEach((k, j) => draw(L[k], 900 + j * 520, 650, 2.2));  // i n a p
  draw(tree[0], 3100, 1500, 2.6);                                       // tronco y ramas
  const leaves = tree.slice(1).map(p => ({ p, y: bb(p).y })).sort((a, b) => b.y - a.y);
  leaves.forEach((o, j) => draw(o.p, 3500 + j / leaves.length * 1300, 450, 1.4, true));  // hojas, de abajo hacia arriba
  draw(L[5], 5100, 700, 2.2);                                           // s
  txt.innerHTML = [...txt.textContent].map(c => `<tspan>${c}</tspan>`).join('');
  $$('tspan', txt).forEach((s, j) => s.animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 300 * K, delay: (5900 + j * 120) * K, fill: 'both' }));  // CREATIV
  mas.forEach((p, j) => draw(p, 6900 + j / mas.length * 750, 450, .7)); // Mustard

  const setVB = (x, y, w) => { const h = w / A; logo.setAttribute('viewBox', `${x - w / 2} ${y - h / 2} ${w} ${h}`); };
  const r0 = targetAt(0), cam = { x: r0.cx, y: r0.cy, z: Math.log(r0.w) };
  setVB(r0.cx, r0.cy, r0.w); logo.style.opacity = 1;
  let skipped = false;
  $('#skip').addEventListener('click', () => { skipped = true; logo.getAnimations({ subtree: true }).forEach(a => a.finish()); });

  function fly() {
    setVB(rAll.cx, rAll.cy, rAll.w);
    const cw = all.w * vw / rAll.w, r = $('.nav__logo').getBoundingClientRect();
    logo.style.transition = `transform ${T_FLY}ms cubic-bezier(.7,0,.2,1)`;
    logo.style.transform = `translate(${r.left + r.width / 2 - vw / 2}px,${r.top + r.height / 2 - vh / 2}px) scale(${r.width / cw})`;
    body.classList.add('loaded'); body.classList.remove('is-loading');
    setTimeout(() => { body.classList.add('landed'); setTimeout(() => body.classList.add('done'), 250); }, T_FLY);
  }
  const t0 = performance.now(); let last = t0;
  (function frame(now) {
    const dt = now - last; last = now;
    const T = skipped ? FLY_AT : (now - t0) / K, pr = clamp(T / FLY_AT);
    fill.style.width = pr * 100 + '%'; num.textContent = Math.round(pr * 100);
    if (T >= FLY_AT && (pageReady || skipped || T > FLY_AT + 2500)) return fly();
    const tg = targetAt(T), a = 1 - Math.exp(-dt / 300);
    cam.x += (tg.cx - cam.x) * a; cam.y += (tg.cy - cam.y) * a; cam.z += (Math.log(tg.w) - cam.z) * a;
    setVB(cam.x, cam.y, Math.exp(cam.z));
    requestAnimationFrame(frame);
  })(t0);
})();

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

/* ===== Rama de árbol: crece con el scroll y brota una rama por paso ===== */
let trunk, brs = [], treeH = 1;
const NS = 'http://www.w3.org/2000/svg';
function buildTree() {
  const tree = $('#tree'), ol = $('.proceso__lista'), W = ol.clientWidth, H = ol.clientHeight, mob = innerWidth <= 820, x = mob ? 14 : W / 2;
  treeH = H; brs = [];
  let d = `M${x} 0`;
  for (let y = 0, k = 0; y < H; y += 140, k++) { const dx = k % 2 ? 10 : -10; d += ` C${x + dx} ${y + 46} ${x - dx} ${y + 93} ${x} ${Math.min(y + 140, H)}`; }
  let s = `<path class="trunk" pathLength="1" d="${d}"/>`;
  $$('li', ol).forEach((li, i) => {
    const left = !mob && i % 2 === 0, ex = left ? li.offsetLeft + li.offsetWidth : li.offsetLeft, cy = li.offsetTop + 34;
    const mx = (x + ex) / 2, ang = left ? -130 : -50;
    s += `<path class="br" data-y="${cy}" pathLength="1" d="M${x} ${cy + 26} Q${mx} ${cy + 22} ${ex} ${cy}"/>` +
         `<g transform="translate(${mx} ${cy + 17}) rotate(${ang})"><path class="leaf" data-y="${cy}" d="M0 0C8 -13 24 -13 32 0C24 13 8 13 0 0Z"/></g>`;
  });
  tree.innerHTML = s;
  trunk = $('.trunk', tree); brs = $$('[data-y]', tree);
  onScroll();
}
function growTree(p) {
  if (!trunk) return;
  trunk.style.strokeDashoffset = 1 - p;
  brs.forEach(b => b.classList.toggle('on', p * treeH >= b.dataset.y - 30));
}
/* ===== Parallax, progreso y animaciones ligadas al scroll ===== */
const fillBar = $('#prog-fill'), walker = $('#walker'), proc = $('#proc'),
      heroM = $('#hero-visual');
let lastY = scrollY, ticking = false;

function onScroll() {
  const y = scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
  const prog = max > 0 ? y / max : 0;

  // Barra y mascota caminante
  fillBar.style.width = prog * 100 + '%';
  const dir = y >= lastY ? 1 : -1;
  walker.style.transform = `translateX(${prog * (innerWidth - 56)}px) scaleX(${dir})`;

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
  growTree(clamp((vh * .6 - pr.top) / pr.height));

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
buildTree();
addEventListener('resize', buildTree);
addEventListener('load', buildTree);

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