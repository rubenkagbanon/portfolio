/* ═══════════════════════════════════════════════
   PORTFOLIO SCRIPT — editorial version
   ═══════════════════════════════════════════════ */

const body = document.body;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const isDesktop = () => window.innerWidth > 820;

/* ═════════ PROJECT DATA (grid + modal) ═════════ */
const PROJECTS = [
  { id: 'fripy', cat: 'dev', vis: 'phone', meta: 'Mobile & Web · USG Tremplin', tag: 'React Native · Expo',
    title: 'Fripy', sub: 'a fashion marketplace app',
    desc: 'A mobile and web app to buy and sell clothes, customise T-shirts and book providers (photographers, delivery) in one place instead of on social networks. Built solo from concept to code (v2 in progress) and entered in the USG Tremplin competition.',
    chips: ['Mobile', 'React Native', 'Expo'], link: 'fripy-demo.mp4', linkLabel: 'Watch the demo ↗', video: 'fripy-demo.mp4', tall: true },
  { id: 'planex', cat: 'dev', vis: 'planex', meta: 'Web app · Live', tag: 'Scheduling · Constraints',
    title: 'Planex', sub: 'a school timetable generator',
    desc: 'Generates conflict-free timetables for Ivorian middle and high schools, following the official MENA hour grid. Live and online.',
    chips: ['Web App', 'Scheduling'], link: 'https://planexci.netlify.app/', linkLabel: 'Open Planex ↗', video: 'planex-demo.mp4' },
  { id: 'econglobe', cat: 'dev', vis: 'globe', meta: 'Web platform · Bilingual', tag: 'Supabase · Google OAuth',
    title: 'EconGlobe', sub: 'a research publishing platform',
    desc: 'A bilingual platform for publishing research and ideas, with Google OAuth via Supabase and email integration.',
    chips: ['HTML / CSS / JS', 'Supabase', 'Google OAuth', 'EmailJS'], link: 'https://www.econglobe.com', linkLabel: 'Visit econglobe.com ↗', video: 'econglobe-demo.mp4' },
  { id: 'churn', cat: 'ml', vis: 'cluster', meta: 'Machine learning', tag: 'Ensemble methods · 97% accuracy',
    title: 'Churn prediction', sub: 'ensemble model',
    desc: 'A customer churn prediction system using ensemble methods, reaching 97% accuracy, integrated with a real-time dashboard for business teams.',
    chips: ['ML', 'Python', 'Scikit-learn'], link: 'https://github.com/rubenkagbanon?tab=repositories', linkLabel: 'GitHub ↗' },
  { id: 'sentiment', cat: 'ml', vis: 'network', meta: 'NLP · API', tag: 'BERT · FastAPI · 1,000+ req/min',
    title: 'Sentiment analysis', sub: 'a French BERT API',
    desc: 'A BERT model fine-tuned for French sentiment analysis on social media data, deployed as a REST API with FastAPI and serving 1,000+ requests a minute.',
    chips: ['NLP', 'Transformers', 'HuggingFace', 'FastAPI'], link: 'https://github.com/rubenkagbanon?tab=repositories', linkLabel: 'GitHub ↗' },
  { id: 'medical', cat: 'ml', vis: 'cnn', meta: 'Deep learning', tag: 'CNN · 94% sensitivity',
    title: 'Medical imaging', sub: 'a CNN classifier',
    desc: 'A convolutional neural network for chest X-ray classification (pneumonia detection) with 94% sensitivity. Built with TensorFlow & Keras.',
    chips: ['ML', 'Deep Learning', 'CNN'], link: 'https://github.com/rubenkagbanon?tab=repositories', linkLabel: 'GitHub ↗' },
  { id: 'sales', cat: 'analytics', vis: 'dashboard', meta: 'Analytics · Dashboards', tag: 'SQL · Power BI · −80% reporting time',
    title: 'Sales intelligence', sub: 'a Power BI dashboard',
    desc: 'An end-to-end analytics pipeline from raw CRM data to interactive Power BI dashboards, cutting reporting time by 80%.',
    chips: ['Analytics', 'SQL', 'Power BI'], link: 'https://github.com/rubenkagbanon?tab=repositories', linkLabel: 'GitHub ↗' },
  { id: 'africa', cat: 'analytics', vis: 'dotmap', meta: 'Visualisation', tag: 'Plotly Dash · Heroku',
    title: 'Africa economic data', sub: 'an explorer',
    desc: 'An interactive geospatial dashboard exploring economic indicators across African countries. Built with Plotly Dash and deployed on Heroku.',
    chips: ['Visualization', 'Plotly', 'Dash'], link: 'https://github.com/rubenkagbanon?tab=repositories', linkLabel: 'GitHub ↗' },
  { id: 'stock', cat: 'analytics', vis: 'stock', meta: 'Time series', tag: 'LSTM · MAPE 2.3%',
    title: 'Stock prices', sub: 'LSTM forecasting',
    desc: 'An LSTM time-series model forecasting stock prices with a MAPE of 2.3%. Integrated with live market data via an API, with a Streamlit frontend.',
    chips: ['Python', 'Time Series', 'Streamlit'], link: 'https://github.com/rubenkagbanon?tab=repositories', linkLabel: 'GitHub ↗' },
];

/* ═════════ ANIMATED VISUALS (SVG, 320 × 220) ═════════ */
const svg = inner => `<svg viewBox="0 0 320 220" aria-hidden="true">${inner}</svg>`;
const rand = (a, b) => a + Math.random() * (b - a);

const VIS = {
  planex() {
    const cells = [[80,60],[136,96],[192,60],[248,132],[80,168],[24,96],[192,132],[136,24],[248,24],[24,168],[136,168],[192,96]];
    return svg(`
      <rect class="ln" x="20" y="20" width="280" height="180" pathLength="1"/>
      <path class="ln soft" pathLength="1" d="M76 20V200M132 20V200M188 20V200M244 20V200M20 56H300M20 92H300M20 128H300M20 164H300"/>
      ${cells.map(([x, y], i) => `<rect class="hl-f pop" style="--i:${i}" x="${x}" y="${y}" width="48" height="28" fill-opacity=".85"/>`).join('')}`);
  },
  globe() {
    return svg(`
      <circle class="ln" cx="160" cy="110" r="88" pathLength="1"/>
      <ellipse class="ln soft" cx="160" cy="110" rx="60" ry="88"><animate attributeName="rx" values="88;2;88" dur="7s" repeatCount="indefinite"/></ellipse>
      <ellipse class="ln soft" cx="160" cy="110" rx="30" ry="88"><animate attributeName="rx" values="2;88;2" dur="7s" repeatCount="indefinite"/></ellipse>
      <path class="ln soft" pathLength="1" d="M72 110H248M84 66H236M84 154H236"/>
      ${[[128,78],[200,96],[150,150],[212,140],[176,64]].map(([x, y], i) => `<circle class="hl-f pop" style="--i:${i}" cx="${x}" cy="${y}" r="4"/>`).join('')}`);
  },
  pipeline() {
    const xs = [40, 120, 200, 280];
    const lbl = ['CRM EXPORT', 'SQL CLEANING', 'KPI MODEL', 'POWER BI'];
    const sub = ['raw data', 'pandas · sql', 'python', 'dashboards'];
    return svg(`
      <path class="ln" pathLength="1" d="M40 110H280"/>
      ${xs.map((x, i) => `
        <circle class="ln bg-f" cx="${x}" cy="110" r="15" pathLength="1"/>
        <circle class="pop" style="--i:${i}" cx="${x}" cy="110" r="4" fill="currentColor"/>
        <text class="lbl pop" style="--i:${i}" x="${x}" y="${i % 2 ? 152 : 76}">${lbl[i]}</text>
        <text class="lbl pop" style="--i:${i}" fill-opacity=".55" x="${x}" y="${i % 2 ? 164 : 64}">${sub[i]}</text>`).join('')}
      ${[0, 1, 2, 3].map(k => `<circle class="hl-f" r="2.8"><animateMotion dur="3.6s" begin="${-k * 0.9}s" repeatCount="indefinite" path="M40 110H280"/></circle>`).join('')}`);
  },
  cluster() {
    const centers = [[105, 95], [225, 120]];
    let pts = '';
    for (let i = 0; i < 46; i++) {
      const c = i % 2;
      const a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random()) * 34;
      const cx = centers[c][0] + Math.cos(a) * r, cy = centers[c][1] + Math.sin(a) * r * .8;
      const mx = rand(30, 290), my = rand(30, 190);
      pts += `<circle class="c${c}" r="3.2" data-m="${mx.toFixed(1)},${my.toFixed(1)}" data-c="${cx.toFixed(1)},${cy.toFixed(1)}" style="transform:translate(${mx.toFixed(1)}px,${my.toFixed(1)}px)"/>`;
    }
    return svg(`
      <circle class="ln soft" cx="105" cy="95" r="48" pathLength="1"/>
      <circle class="ln soft" cx="225" cy="120" r="48" pathLength="1"/>
      <g class="cl mixed">${pts}</g>
      <text class="centroid" x="105" y="95">+</text><text class="centroid" x="225" y="120">+</text>
      <text class="lbl pop" x="105" y="168">RETAINED</text><text class="lbl pop" x="225" y="190">AT RISK</text>`);
  },
  network() {
    const L = [[60, [50, 110, 170]], [160, [70, 110, 150]], [260, [110]]];
    let edges = '', nodes = '', paths = [];
    for (let l = 0; l < 2; l++) {
      L[l][1].forEach(y1 => L[l + 1][1].forEach(y2 => {
        const d = `M${L[l][0]} ${y1}L${L[l + 1][0]} ${y2}`;
        paths.push(d);
        edges += `<path class="ln soft" pathLength="1" d="${d}"/>`;
      }));
    }
    L.forEach(([x, ys], l) => ys.forEach(y => {
      nodes += l === 2 ? `<circle class="hl-f pop" cx="${x}" cy="${y}" r="12"/>` : `<circle class="ln bg-f" cx="${x}" cy="${y}" r="9" pathLength="1"/>`;
    }));
    const pulses = [0, 4, 7, 9, 11].map((p, k) => `<circle class="hl-f" r="2.4"><animateMotion dur="1.8s" begin="${-k * .35}s" repeatCount="indefinite" path="${paths[p % paths.length]}"/></circle>`).join('');
    return svg(edges + pulses + nodes + `<text class="lbl pop" x="60" y="200">TOKENS</text><text class="lbl pop" x="160" y="200">BERT</text><text class="lbl pop" x="260" y="150">SENTIMENT</text>`);
  },
  cnn() {
    return svg(`
      <rect class="ln" x="24" y="50" width="104" height="120" pathLength="1"/>
      <rect class="ln soft" x="34" y="60" width="104" height="120" pathLength="1"/>
      <rect class="ln" x="160" y="72" width="56" height="64" pathLength="1"/>
      <rect class="ln soft" x="168" y="80" width="56" height="64" pathLength="1"/>
      <rect class="ln soft" x="176" y="88" width="56" height="64" pathLength="1"/>
      <path class="ln" pathLength="1" d="M138 118L160 104M232 120L268 110"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect class="hl-f pop" style="--i:${i}" x="${44 + (i % 3) * 28}" y="${74 + Math.floor(i / 3) * 40}" width="18" height="18" fill-opacity="${.35 + i * .1}"/>`).join('')}
      <circle class="hl-f pop" style="--i:6" cx="282" cy="110" r="12"/>
      <text class="lbl pop" x="80" y="196">X-RAY</text><text class="lbl pop" x="196" y="176">FEATURE MAPS</text><text class="lbl pop" x="282" y="140">P(PNEUMONIA)</text>`);
  },
  dashboard() {
    const bars = [30, 46, 38, 58, 50];
    return svg(`
      <rect class="ln soft" x="16" y="16" width="140" height="88" pathLength="1"/>
      <rect class="ln soft" x="164" y="16" width="140" height="88" pathLength="1"/>
      <rect class="ln soft" x="16" y="112" width="288" height="92" pathLength="1"/>
      ${bars.map((h, i) => `<rect class="hl-f pop" style="--i:${i}" x="${34 + i * 20}" y="${92 - h}" width="12" height="${h}"/>`).join('')}
      <circle cx="234" cy="60" r="28" fill="none" stroke="currentColor" stroke-width="8" opacity=".18"/>
      <circle class="hl-s" cx="234" cy="60" r="28" fill="none" stroke-width="8" pathLength="1" style="stroke-dasharray:.72 1" transform="rotate(-90 234 60)"/>
      <path class="ln" stroke-width="1.5" pathLength="1" d="M30 180C70 130 100 190 140 160S210 130 250 150 290 140 292 136"/>`);
  },
  dotmap() {
    const poly = [[20,5],[40,0],[70,3],[78,8],[85,28],[100,40],[92,52],[82,68],[80,80],[76,92],[60,108],[50,106],[46,92],[42,72],[40,58],[30,52],[18,50],[2,38],[0,25],[8,12]];
    const inside = (x, y) => {
      let c = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
      }
      return c;
    };
    const S = 1.85, OX = 160 - 50 * S, OY = 8;
    const hi = ['20,48', '28,48', '60,24', '72,60', '52,88', '36,20', '84,40', '44,64', '68,80', '12,32'];
    let out = '';
    for (let y = 0; y <= 110; y += 4) for (let x = 0; x <= 100; x += 4) {
      if (!inside(x, y)) continue;
      const k = hi.indexOf(`${x},${y}`);
      out += k >= 0
        ? `<circle class="hl-f pop" style="--i:${k}" cx="${(OX + x * S).toFixed(1)}" cy="${(OY + y * S * .92).toFixed(1)}" r="3.6"/>`
        : `<circle fill="currentColor" opacity=".22" cx="${(OX + x * S).toFixed(1)}" cy="${(OY + y * S * .92).toFixed(1)}" r="1.8"/>`;
    }
    return svg(out);
  },
  stock() {
    return svg(`
      <path class="ln soft" pathLength="1" d="M20 190H300M20 30V190"/>
      <path class="ln" stroke-width="1.6" pathLength="1" d="M20 150L45 140L65 152L90 120L110 128L135 100L155 112L180 90L200 96"/>
      <path class="hl-f pop" style="--i:6" fill-opacity=".15" d="M200 96L225 66L250 66L275 44L300 46L300 94L275 86L250 104L225 96Z"/>
      <path class="hl-s pop" style="--i:8" fill="none" stroke-width="1.6" stroke-dasharray="5 5" d="M200 96L225 80L250 86L275 64L300 70"/>
      <path class="ln pop" style="--i:5" stroke-opacity=".4" stroke-dasharray="3 4" d="M200 30V190"/>
      <text class="lbl pop" style="--i:5" x="200" y="22">TODAY</text>
      <text class="lbl pop" style="--i:8" x="262" y="34">FORECAST</text>`);
  },
  phone() {
    return svg(`
      <rect class="ln" x="112" y="10" width="96" height="200" rx="16" pathLength="1"/>
      <rect class="ln soft" x="122" y="34" width="76" height="40" pathLength="1"/>
      <rect class="hl-f pop" x="122" y="82" width="36" height="46" fill-opacity=".85"/>
      <rect class="hl-f pop" style="--i:1" x="162" y="82" width="36" height="46" fill-opacity=".5"/>
      <rect class="hl-f pop" style="--i:2" x="122" y="134" width="36" height="46" fill-opacity=".5"/>
      <rect class="hl-f pop" style="--i:3" x="162" y="134" width="36" height="46" fill-opacity=".85"/>
      <path class="ln soft" pathLength="1" d="M144 196H176"/>
      <text class="lbl pop" style="--i:4" x="160" y="58">FRIPY</text>`);
  },
};

/* drives the clustering animation of every visible cluster visual */
function setCluster(root, clustered) {
  const g = $('.cl', root);
  if (!g) return;
  g.classList.toggle('mixed', !clustered);
  $$('circle', g).forEach(c => {
    const [x, y] = c.dataset[clustered ? 'c' : 'm'].split(',');
    c.style.transform = `translate(${x}px,${y}px)`;
  });
}
const clusterRoots = new Set();
let clusterState = false;
setInterval(() => {
  if (!clusterRoots.size) return;
  clusterState = !clusterState;
  clusterRoots.forEach(r => setCluster(r, clusterState));
}, 3400);

function renderVis(el, name) {
  const cap = $('.vis-cap', el);
  el.innerHTML = VIS[name] ? VIS[name]() : '';
  $$('[pathLength]', el).forEach(p => p.classList.add('dr'));   // strokes that draw themselves
  if (cap) el.appendChild(cap);
}

function activateVis(el, on = true) {
  el.classList.toggle('on', on);
  if ($('.cl', el)) {
    if (on) { clusterRoots.add(el); setTimeout(() => setCluster(el, true), 400); }
    else clusterRoots.delete(el);
  }
}

$$('.slide-visual.vis').forEach(el => renderVis(el, el.dataset.vis));

/* ═════════ SMOOTH SCROLL (Lenis) ═════════ */
let lenis = null;
if (!reduceMotion && window.Lenis) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  lenis.stop();
}

/* ═════════ SPLIT TEXT INTO WORDS ═════════ */
function splitWords(el) {
  let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'w';
          const wi = document.createElement('span');
          wi.className = 'wi';
          wi.style.setProperty('--i', i++);
          wi.textContent = part;
          w.appendChild(wi);
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) walk(child);
    });
  };
  walk(el);
}
$$('.split').forEach(splitWords);
$$('.hero-last span').forEach((s, i) => s.style.setProperty('--i', i));
$$('.intro-line').forEach(line => $$('span', line).forEach((s, i) => s.style.setProperty('--i', i)));

/* ═════════ REVEAL ON SCROLL ═════════ */
$$('.rv').forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains('rv'));
  el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 0.08}s`);
});
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    revealIO.unobserve(e.target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
const startReveals = () => $$('.rv, .split, .arch').forEach(el => revealIO.observe(el));

/* ═════════ INTRO ═════════ */
const intro = $('#intro');
const introCount = $('#introCount');

function finishIntro() {
  body.classList.remove('is-loading');
  body.classList.add('ready');
  lenis?.start();
  startReveals();
}

if (reduceMotion || !intro) {
  intro?.classList.add('gone');
  finishIntro();
} else {
  let left = false;
  const leave = () => {
    if (left) return;
    left = true;
    intro.classList.add('leaving');                 // letters drop back down
    setTimeout(() => {
      intro.classList.add('out');                   // then the whole screen fades
      finishIntro();                                // hero animates in underneath
    }, 450);
    setTimeout(() => intro.classList.add('gone'), 1500);
  };
  const start = performance.now();
  const DURATION = 2600;
  const tick = now => {
    const p = clamp((now - start) / DURATION, 0, 1);
    if (introCount) introCount.textContent = String(Math.round(p * 100)).padStart(2, '0');
    if (p < 1 && !left) requestAnimationFrame(tick);
    else setTimeout(leave, 250);
  };
  requestAnimationFrame(tick);
  intro.addEventListener('click', leave);
  setTimeout(leave, 5000); // safety net
}

/* ═════════ HEADER: tone, progress, active link ═════════ */
const header = $('#header');
const progress = $('#progress');
const toneEls = $$('section[data-tone], .slide');
const toneBg = { 'tone-light': '#f2efe8', 'tone-dark': '#0d1736', 'tone-blue': '#2742c8' };

function updateHeader() {
  const y = header.offsetHeight / 2;
  let current = null;
  toneEls.forEach(el => {            // last match wins: stacked slides sit on top
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) current = el;
  });
  if (current) {
    const tone = ['tone-light', 'tone-dark', 'tone-blue'].find(t => current.classList.contains(t)) || 'tone-dark';
    header.classList.toggle('on-dark', tone !== 'tone-light');
    header.style.setProperty('--hbg', toneBg[tone]);
  }
  header.classList.toggle('scrolled', window.scrollY > 40);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.setProperty('--p', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
}

const navLinks = $$('.nav a');
const navSections = navLinks.map(a => document.getElementById(a.dataset.section)).filter(Boolean);
function updateNav() {
  const mid = window.innerHeight * 0.45;
  let active = null;
  navSections.forEach(s => {
    const r = s.getBoundingClientRect();
    if (r.top <= mid && r.bottom > mid) active = s.id;
  });
  if (!active && $('#shipped').getBoundingClientRect().top <= mid && $('#shipped').getBoundingClientRect().bottom > mid) active = 'projects';
  navLinks.forEach(a => a.classList.toggle('active', a.dataset.section === active));
}

/* ═════════ INDEX MENU ═════════ */
const indexBtn = $('#indexBtn');
const indexMenu = $('#indexMenu');
function setMenu(open) {
  body.classList.toggle('menu-open', open);
  indexBtn.setAttribute('aria-expanded', open);
  indexMenu.setAttribute('aria-hidden', !open);
  if (open) { lenis?.stop(); header.classList.add('on-dark'); }
  else { lenis?.start(); updateHeader(); }
}
indexBtn?.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));

/* ═════════ ANCHOR LINKS ═════════ */
function scrollToEl(target, offset = 0) {
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.4 });
  else window.scrollTo({ top: (typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY) + offset, behavior: reduceMotion ? 'auto' : 'smooth' });
}
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = id.length > 1 ? $(id) : null;
    if (!target) return;
    e.preventDefault();
    if (body.classList.contains('menu-open')) setMenu(false);
    scrollToEl(target);
  });
});

/* ═════════ LIVE CLOCK (Abidjan = GMT) ═════════ */
const clock = $('#clock');
function updateClock() {
  const d = new Date();
  if (clock) clock.textContent = `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
}
updateClock();
setInterval(updateClock, 20000);

/* ═════════ HERO: animated data lines ═════════ */
const heroCanvas = $('#heroLines');
if (heroCanvas) {
  const ctx = heroCanvas.getContext('2d');
  let W = 0, H = 0, t = 0, visible = true;
  const lines = Array.from({ length: 13 }, (_, i) => ({
    y: 0.14 + i * 0.062, amp: 8 + Math.random() * 22, freq: 1.2 + Math.random() * 1.6,
    speed: 0.15 + Math.random() * 0.25, phase: Math.random() * 10, accent: i === 7,
  }));
  const cols = [0.12, 0.28, 0.44, 0.6, 0.76, 0.92];   // faint verticals, so the bubble reads in both directions

  // ── the "bubble": lines bulge away from the cursor, like seen through a lens
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };
  const hero = $('#home');
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = heroCanvas.getBoundingClientRect();
    mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top;
    if (mouse.ts === 0) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
    mouse.ts = 1;
  });
  hero.addEventListener('pointerleave', () => { mouse.ts = 0; });
  let R = 200;
  const warp = (x, y) => {
    if (mouse.s < 0.01) return [x, y];
    const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy);
    if (d >= R || d < 0.001) return [x, y];
    const f = R * 0.42 * Math.pow(1 - d / R, 2) * mouse.s;
    return [x + dx / d * f, y + dy / d * f];
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = heroCanvas.offsetWidth; H = heroCanvas.offsetHeight;
    heroCanvas.width = W * dpr; heroCanvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = clamp(Math.min(W, H) * 0.3, 140, 280);
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    // soft glow under the bubble
    if (mouse.s > 0.01) {
      const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, R);
      g.addColorStop(0, `rgba(39,66,200,${(0.07 * mouse.s).toFixed(3)})`);
      g.addColorStop(1, 'rgba(39,66,200,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(mouse.x, mouse.y, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(39,66,200,${(0.12 * mouse.s).toFixed(3)})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(mouse.x, mouse.y, R * 0.62, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(16,27,61,.05)';
    ctx.lineWidth = 0.8;
    cols.forEach(c => {
      ctx.beginPath();
      for (let y = 0; y <= H; y += 10) {
        const [px, py] = warp(c * W, y);
        y === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
    });
    lines.forEach(l => {
      ctx.beginPath();
      ctx.strokeStyle = l.accent ? 'rgba(39,66,200,.35)' : 'rgba(16,27,61,.08)';
      ctx.lineWidth = l.accent ? 1 : 0.8;
      const pts = [];
      for (let x = 0; x <= W; x += 8) {
        const k = x / W;
        const y = l.y * H + Math.sin(k * Math.PI * l.freq + l.phase + t * l.speed) * l.amp + Math.sin(k * 17 + l.phase * 2 + t * 0.4) * 3;
        const [px, py] = warp(x, y);
        pts.push([px, py]);
        x === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
      if (l.accent) {
        ctx.fillStyle = 'rgba(39,66,200,.6)';
        pts.forEach((p, i) => { if (i % 14 === 6) { ctx.beginPath(); ctx.arc(p[0], p[1], 2.2, 0, Math.PI * 2); ctx.fill(); } });
      }
    });
  };
  const loop = () => {
    if (visible) {
      t += 0.012;
      mouse.x += (mouse.tx - mouse.x) * 0.12;     // the bubble trails the cursor
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      mouse.s += (mouse.ts - mouse.s) * 0.08;     // and swells / deflates smoothly
      draw();
    }
    if (!reduceMotion) requestAnimationFrame(loop);
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(heroCanvas);
  resize(); draw(); loop();
  window.addEventListener('resize', () => { resize(); draw(); }, { passive: true });
}
const heroName = $('#heroName');

/* ═════════ STAT COUNTERS ═════════ */
const stats = $('#stats');
if (stats) {
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    $$('b[data-to]', stats).forEach(b => {
      const to = +b.dataset.to, t0 = performance.now(), dur = reduceMotion ? 1 : 1800;
      const step = now => {
        const p = clamp((now - t0) / dur, 0, 1);
        b.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 }).observe(stats);
}

/* ═════════ EDUCATION: pinned timeline ═════════ */
const edu = $('#education');
const eduItems = $$('.edu-item');
const eduCursor = $('.edu-cursor');
const eduArrows = $$('.edu-arrow');
let eduIdx = 0;
// The last entry only gets a short share of the scroll, so the section
// releases soon after its text is shown instead of lingering on it.
const EDU_LAST = 0.35;
let eduDragging = false;
const eduSpan = () => eduItems.length - 1 + EDU_LAST;
// scrollable distance of the pinned section (sticky height, not innerHeight: they differ on iOS)
const eduTotal = () => edu.offsetHeight - ($('.edu-sticky', edu)?.offsetHeight || window.innerHeight);
// (entry index, 0..1 within it) -> section progress 0..1
const eduProgress = (i, local) => (i + local * (i === eduItems.length - 1 ? EDU_LAST : 1)) / eduSpan();
function updateEdu() {
  if (!edu) return;
  const r = edu.getBoundingClientRect();
  const p = clamp(-r.top / eduTotal(), 0, 1);
  const f = p * eduSpan();
  eduIdx = Math.min(eduItems.length - 1, Math.floor(f));
  eduItems.forEach((it, i) => { it.classList.toggle('active', i === eduIdx); it.classList.toggle('past', i < eduIdx); });
  const it = eduItems[eduIdx];
  const local = clamp((f - eduIdx) / (eduIdx === eduItems.length - 1 ? EDU_LAST : 1), 0, 1);
  const year = +it.dataset.from + (+it.dataset.to - +it.dataset.from) * local;
  // while the finger drags it, the cursor follows the finger, not the scroll
  if (eduCursor && !eduDragging) eduCursor.style.left = `${((year - 2020) / 7) * 100}%`;
  eduArrows[0].disabled = eduIdx === 0;
  eduArrows[1].disabled = eduIdx === eduItems.length - 1;
  if (eduCursor) {
    eduCursor.setAttribute('aria-valuenow', Math.floor(year));
    eduCursor.setAttribute('aria-valuetext', `${it.querySelector('h3').textContent} — ${it.querySelector('.edu-degree').textContent.trim()}`);
  }
}
// scroll position (px) of the education section for a progress 0..1
function eduScrollFor(p) {
  const top = edu.getBoundingClientRect().top + window.scrollY;
  return top + eduTotal() * clamp(p, 0, 0.9999);
}
function eduGoTo(idx) {
  const next = clamp(idx, 0, eduItems.length - 1);
  scrollToEl(eduScrollFor(eduProgress(next, 0.5)));
}
eduArrows.forEach(btn => btn.addEventListener('click', () => eduGoTo(eduIdx + +btn.dataset.dir)));

/* drag the ruler cursor (finger or mouse) to scrub through the timeline */
const eduRuler = $('.edu-ruler');
if (edu && eduRuler && eduCursor) {
  // year (2020–2027) -> section progress, inverse of the mapping in updateEdu
  const yearToProgress = year => {
    const n = eduItems.length;
    for (let i = 0; i < n; i++) {
      const from = +eduItems[i].dataset.from, to = +eduItems[i].dataset.to;
      if (year <= to || i === n - 1) return eduProgress(i, clamp((year - from) / (to - from), 0, 1));
    }
    return 1;
  };
  let pendingX = null, rafId = 0;
  const applyScrub = () => {
    rafId = 0;
    if (pendingX === null) return;
    const r = eduRuler.getBoundingClientRect();
    const t = clamp((pendingX - r.left) / r.width, 0, 1);
    pendingX = null;
    // cursor moves 1:1 with the finger, instantly
    eduCursor.style.left = `${t * 100}%`;
    // the page (and the shown entry) follows underneath
    const y = eduScrollFor(yearToProgress(2020 + t * 7));
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  };
  const scrubTo = clientX => {
    pendingX = clientX;
    if (!rafId) rafId = requestAnimationFrame(applyScrub);
  };
  eduRuler.addEventListener('pointerdown', e => {
    eduDragging = true;
    eduRuler.setPointerCapture(e.pointerId);
    eduRuler.classList.add('dragging');
    scrubTo(e.clientX);
    e.preventDefault();
  });
  eduRuler.addEventListener('pointermove', e => {
    if (!eduDragging) return;
    e.preventDefault();
    // use every intermediate touch point for a smoother track
    const evs = e.getCoalescedEvents?.() || [];
    scrubTo(evs.length ? evs[evs.length - 1].clientX : e.clientX);
  });
  const endDrag = () => {
    if (!eduDragging) return;
    eduDragging = false;
    eduRuler.classList.remove('dragging');
    // the cursor stays where the finger left it
  };
  // iOS Safari: make sure the page itself never pans while the finger is on the ruler
  eduRuler.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  eduRuler.addEventListener('pointerup', endDrag);
  eduRuler.addEventListener('pointercancel', endDrag);

  /* keyboard: arrows / Home / End on the focused cursor */
  eduCursor.addEventListener('keydown', e => {
    const map = { ArrowRight: eduIdx + 1, ArrowDown: eduIdx + 1, PageDown: eduIdx + 1,
                  ArrowLeft: eduIdx - 1, ArrowUp: eduIdx - 1, PageUp: eduIdx - 1,
                  Home: 0, End: eduItems.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    eduGoTo(map[e.key]);
  });
}

/* ═════════ EXPERIENCE: scroll-linked progress ═════════ */
const flows = $$('.flow');
function updateFlows() {
  const vh = window.innerHeight;
  flows.forEach(f => {
    const r = f.getBoundingClientRect();
    const p = clamp((vh * 0.85 - r.top) / (vh * 0.45), 0, 1);
    f.style.setProperty('--p', p.toFixed(3));
    const lis = $$('li', f);
    lis.forEach((li, i) => li.classList.toggle('on', p > 0 && p >= i / (lis.length - 1) - 0.001));
  });
}

/* ═════════ EXPERTISE: animated accordion ═════════ */
$$('.acc-item').forEach(d => {
  if (d.open) d.classList.add('is-open');
  $('summary', d).addEventListener('click', e => {
    e.preventDefault();
    if (d.classList.contains('is-open')) {
      d.classList.remove('is-open');
      setTimeout(() => { if (!d.classList.contains('is-open')) d.open = false; }, 700);
    } else {
      d.open = true;
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-open')));
    }
  });
});

/* ═════════ TOOLBOX: curves from tools to areas ═════════ */
const tb = $('#toolboxMap');
const tbSvg = $('#tbSvg');
const tools = $$('.tb-group b');
const domains = $$('.tb-domains li');

function offsetIn(el, ancestor) {
  let x = 0, y = 0, n = el;
  while (n && n !== ancestor) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
  return { x, y };
}
function drawToolbox() {
  if (!tb || !isDesktop()) return;
  const domPos = {};
  domains.forEach(d => { const o = offsetIn(d, tb); domPos[d.dataset.id] = { x: o.x + 4, y: o.y + d.offsetHeight / 2 }; });
  let html = '';
  tools.forEach((b, i) => {
    const o = offsetIn(b, tb);
    const x1 = o.x + b.offsetWidth, y1 = o.y + b.offsetHeight / 2;
    b.dataset.to.split(' ').forEach(id => {
      const d = domPos[id];
      if (!d) return;
      const mx = x1 + (d.x - x1) * 0.55;
      html += `<path pathLength="1" data-tool="${i}" data-dom="${id}" d="M${x1},${y1} C${mx},${y1} ${mx},${d.y} ${d.x},${d.y}"/>`;
    });
  });
  tbSvg.setAttribute('viewBox', `0 0 ${tb.offsetWidth} ${tb.offsetHeight}`);
  tbSvg.innerHTML = html;
}
function highlight({ tool = null, dom = null } = {}) {
  const any = tool !== null || dom !== null;
  tb.classList.toggle('focus', any);
  const paths = $$('path', tbSvg);
  paths.forEach(p => p.classList.toggle('hot', any && (p.dataset.tool == tool || p.dataset.dom === dom)));
  const hot = paths.filter(p => p.classList.contains('hot'));
  const hotDoms = new Set(hot.map(p => p.dataset.dom));
  const hotTools = new Set(hot.map(p => +p.dataset.tool));
  if (tool !== null) hotTools.add(tool);
  domains.forEach(d => d.classList.toggle('hot', hotDoms.has(d.dataset.id)));
  tools.forEach((b, i) => b.classList.toggle('hot', hotTools.has(i)));
}
tools.forEach((b, i) => {
  b.addEventListener('mouseenter', () => highlight({ tool: i }));
  b.addEventListener('mouseleave', () => highlight());
});
domains.forEach(d => {
  d.addEventListener('mouseenter', () => highlight({ dom: d.dataset.id }));
  d.addEventListener('mouseleave', () => highlight());
});
drawToolbox();
document.fonts?.ready.then(drawToolbox);
window.addEventListener('load', drawToolbox);

/* ═════════ FEATURED PROJECTS: stacking + visuals ═════════ */
const slides = $$('.slide');
const slideIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const v = $('.vis', e.target);
    if (e.isIntersecting) { e.target.classList.add('seen'); if (v) activateVis(v, true); }
    else if (v && $('.cl', v)) clusterRoots.delete(v);
  });
}, { threshold: 0.35 });
slides.forEach(s => slideIO.observe(s));

function updateSlides() {
  if (!isDesktop()) return;
  const vh = window.innerHeight;
  slides.forEach((s, i) => {
    const next = slides[i + 1];
    if (!next) return;
    const k = clamp(1 - next.getBoundingClientRect().top / vh, 0, 1);
    s.style.setProperty('--cover', (k * 0.45).toFixed(3));
  });
}

/* ═════════ EVERYTHING I'VE BUILT: grid + filters ═════════ */
const cardsEl = $('#cards');
cardsEl.innerHTML = PROJECTS.map((p, i) => `
  <button class="card" data-cat="${p.cat}" data-idx="${i}" style="--k:${i % 3}">
    <div class="card-vis t${i % 3}"><div class="vis" data-vis="${p.vis}"></div></div>
    <span class="mono card-meta">${p.meta}</span>
    <span class="card-title">${p.title} — <em>${p.sub}</em></span>
  </button>`).join('');
$$('.card .vis').forEach(v => renderVis(v, v.dataset.vis));
const cards = $$('.card');
const cardIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const v = $('.vis', e.target);
    if (e.isIntersecting) activateVis(v, true);
    else if ($('.cl', v)) clusterRoots.delete(v);
  });
}, { threshold: 0.3 });
cards.forEach(c => cardIO.observe(c));

$$('#filters button').forEach(btn => btn.addEventListener('click', () => {
  $$('#filters button').forEach(b => b.classList.toggle('active', b === btn));
  let k = 0;
  cards.forEach(c => {
    const show = btn.dataset.f === 'all' || c.dataset.cat === btn.dataset.f;
    c.hidden = !show;
    if (show) {
      c.style.setProperty('--k', k++);
      c.style.animation = 'none';
      void c.offsetWidth;            // restart the entrance animation
      c.style.animation = '';
    }
  });
}));

/* ═════════ PROJECT MODAL ═════════ */
const modal = $('#modal');
const modalInfo = $('.modal-info', modal);
const modalVis = $('#modalVis');
let modalIdx = 0, swapFlip = false;
$$(':scope > *', modalInfo).forEach((el, j) => el.style.setProperty('--j', j));

function visibleIndexes() {
  return cards.filter(c => !c.hidden).map(c => +c.dataset.idx);
}
function fillModal(i) {
  const p = PROJECTS[i];
  const list = visibleIndexes();
  $('#modalMeta').textContent = p.meta;
  $('#modalTitle').innerHTML = `${p.title} — <em>${p.sub}</em>`;
  $('#modalTag').textContent = p.tag;
  $('#modalDesc').textContent = p.desc;
  $('#modalChips').innerHTML = p.chips.map(c => `<span>${c}</span>`).join('');
  const link = $('#modalLink');
  link.href = p.link;
  link.textContent = p.linkLabel;
  $('#modalCount').textContent = `${String(list.indexOf(i) + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  activateVis(modalVis, false);
  if (p.video) {
    modalVis.innerHTML = `<video src="${p.video}" class="${p.tall ? 'tall' : ''}" autoplay muted loop playsinline preload="metadata" aria-label="${p.title} demo"></video>`;
  } else {
    renderVis(modalVis, p.vis);
  }
}
function openModal(i) {
  modalIdx = i;
  modalInfo.classList.remove('swapA', 'swapB');
  fillModal(i);
  modal.classList.remove('closing', 'opened');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  lenis?.stop();
  setTimeout(() => activateVis(modalVis, true), 750);
  // once unfolded, drop the clip animation so the visuals inside can transition freely
  clearTimeout(openModal.t);
  openModal.t = setTimeout(() => modal.classList.contains('open') && modal.classList.add('opened'), 1150);
}
function closeModal() {
  if (!modal.classList.contains('open')) return;
  clearTimeout(openModal.t);
  modal.classList.remove('open', 'opened');
  modal.classList.add('closing');
  modal.setAttribute('aria-hidden', 'true');
  activateVis(modalVis, false);
  setTimeout(() => {
    modal.classList.remove('closing');
    $('video', modalVis)?.pause();               // stop the demo once the modal is gone
  }, 600);
  lenis?.start();
}
function stepModal(dir) {
  const list = visibleIndexes();
  modalIdx = list[(list.indexOf(modalIdx) + dir + list.length) % list.length];
  swapFlip = !swapFlip;
  modalInfo.classList.remove('swapA', 'swapB');
  modalInfo.classList.add(swapFlip ? 'swapA' : 'swapB');
  fillModal(modalIdx);
  setTimeout(() => activateVis(modalVis, true), 60);
}
cards.forEach(c => c.addEventListener('click', () => openModal(+c.dataset.idx)));
$$('[data-close]', modal).forEach(el => el.addEventListener('click', closeModal));
$('#modalPrev').addEventListener('click', () => stepModal(-1));
$('#modalNext').addEventListener('click', () => stepModal(1));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); setMenu(false); }
  if (modal.classList.contains('open') && e.key === 'ArrowRight') stepModal(1);
  if (modal.classList.contains('open') && e.key === 'ArrowLeft') stepModal(-1);
});

/* ═════════ CONTACT: rotating dotted globe ═════════ */
const globe = $('#globe');
if (globe) {
  const ctx = globe.getContext('2d');
  const N = 900, pts = [];
  for (let i = 0; i < N; i++) {           // evenly spread points (Fibonacci sphere)
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
    pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
  }
  const lat = 5.35 * Math.PI / 180, lon = -4.0 * Math.PI / 180;
  const city = [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
  const tilt = 0.32;
  let S = 0, dpr = 1, rot = -0.4, visible = false, t = 0;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    S = globe.offsetWidth;
    globe.width = S * dpr; globe.height = S * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const project = ([x, y, z]) => {
    const x1 = x * Math.cos(rot) + z * Math.sin(rot);
    const z1 = -x * Math.sin(rot) + z * Math.cos(rot);
    const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
    const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
    return [S / 2 + x1 * S * 0.44, S / 2 - y2 * S * 0.44, z2];
  };
  const draw = () => {
    ctx.clearRect(0, 0, S, S);
    ctx.strokeStyle = 'rgba(255,255,255,.08)';
    ctx.beginPath(); ctx.arc(S / 2, S / 2, S * 0.44, 0, Math.PI * 2); ctx.stroke();
    pts.forEach(p => {
      const [x, y, z] = project(p);
      const a = z > 0 ? 0.12 + z * 0.4 : 0.05;
      ctx.fillStyle = `rgba(220,226,245,${a.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, y, z > 0 ? 1.3 : 0.9, 0, Math.PI * 2); ctx.fill();
    });
    const [cx, cy, cz] = project(city);
    if (cz > 0) {
      const ping = (t % 1.6) / 1.6;
      ctx.strokeStyle = `rgba(201,163,95,${(1 - ping).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(cx, cy, 4 + ping * 18, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#c9a35f';
      ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(238,240,247,.75)';
      ctx.fillText('ABIDJAN · 5°N 4°W', cx + 14, cy - 8);
    }
  };
  const loop = () => {
    if (visible) { rot += 0.0022; t += 1 / 60; draw(); }
    requestAnimationFrame(loop);
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) globe.classList.add('on');
  }, { threshold: 0.05 }).observe(globe);
  resize(); draw();
  if (!reduceMotion) loop();
  window.addEventListener('resize', () => { resize(); draw(); }, { passive: true });
}

/* ═════════ SCROLL / RESIZE LOOP ═════════ */
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateHeader();
    updateNav();
    updateEdu();
    updateFlows();
    updateSlides();
    if (heroName && !reduceMotion && window.scrollY < window.innerHeight) {
      heroName.style.transform = `translateY(${window.scrollY * 0.18}px)`;
    }
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => { drawToolbox(); onScroll(); }, { passive: true });
onScroll();

/* ═════════ CONTACT FORM (EmailJS) ═════════ */
const contactForm = $('#contactForm');
if (window.emailjs) emailjs.init({ publicKey: 'zNY6DfPspNqEMTqdu' });

contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  if (!window.emailjs) {
    alert('Error: EmailJS did not load. Check your internet connection.');
    return;
  }
  let timeInput = contactForm.querySelector('input[name="time"]');   // fills {{time}} in the template
  if (!timeInput) {
    timeInput = document.createElement('input');
    timeInput.type = 'hidden';
    timeInput.name = 'time';
    contactForm.appendChild(timeInput);
  }
  timeInput.value = new Date().toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });

  const btn = contactForm.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = 'Sending…';
  emailjs.sendForm('service_q6dctvo', 'template_46s53zc', contactForm)
    .then(() => { btn.innerHTML = 'Message sent <span>✓</span>'; contactForm.reset(); })
    .catch(err => { console.error('EmailJS error:', err); btn.innerHTML = 'Failed, try again'; })
    .finally(() => setTimeout(() => { btn.disabled = false; btn.innerHTML = original; }, 3000));
});
