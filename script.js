/* ═══════════════════════════════════════════════
   PORTFOLIO SCRIPT — editorial version
   ═══════════════════════════════════════════════ */

const body = document.body;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ── SMOOTH SCROLL (Lenis) ── */
let lenis = null;
if (!reduceMotion && window.Lenis) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  lenis.stop();
}

/* ── SPLIT TEXT INTO WORDS ── */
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
      } else if (child.nodeType === 1) {
        walk(child);
      }
    });
  };
  walk(el);
}
$$('.split').forEach(splitWords);
$$('.hero-last span').forEach((s, i) => s.style.setProperty('--i', i));

/* ── REVEAL ON SCROLL ── */
// stagger siblings that appear together
$$('.rv').forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains('rv'));
  const idx = sibs.indexOf(el);
  el.style.setProperty('--d', `${Math.min(idx, 6) * 0.08}s`);
});

const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    revealIO.unobserve(e.target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

function startReveals() {
  $$('.rv, .split').forEach(el => revealIO.observe(el));
}

/* ── INTRO ── */
const intro = $('#intro');
const introCount = $('#introCount');

function finishIntro() {
  body.classList.remove('is-loading');
  body.classList.add('ready');
  lenis?.start();
  startReveals();
}

if (reduceMotion || sessionStorage.getItem('introSeen')) {
  intro?.classList.add('gone');
  finishIntro();
} else {
  const start = performance.now();
  const DURATION = 1700;
  const tick = now => {
    const p = clamp((now - start) / DURATION, 0, 1);
    if (introCount) introCount.textContent = String(Math.round(p * 100)).padStart(2, '0');
    if (p < 1) requestAnimationFrame(tick);
    else leave();
  };
  let left = false;
  const leave = () => {
    if (left) return;
    left = true;
    sessionStorage.setItem('introSeen', '1');
    intro.classList.add('out');
    setTimeout(finishIntro, 350);
    intro.addEventListener('transitionend', () => intro.classList.add('gone'), { once: true });
  };
  intro?.addEventListener('click', leave);
  // never wait more than 1.2 s for the fonts, and never stay on the intro more than 5 s
  Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 1200))])
    .then(() => requestAnimationFrame(tick));
  setTimeout(leave, 5000);
}

/* ── HEADER: adapt to the section underneath ── */
const header = $('#header');
const toneEls = $$('section[data-tone], .slide, .proj-intro');
const toneBg = { 'tone-light': '#f2efe8', 'tone-dark': '#0d1736', 'tone-blue': '#2742c8' };

function updateHeader() {
  const y = header.offsetHeight / 2;
  let current = null;
  // last match wins: sticky slides stack on top of earlier ones
  toneEls.forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) current = el;
  });
  if (!current) return;
  const tone = ['tone-light', 'tone-dark', 'tone-blue'].find(t => current.classList.contains(t)) || 'tone-dark';
  header.classList.toggle('on-dark', tone !== 'tone-light');
  header.style.setProperty('--hbg', toneBg[tone]);
  header.classList.toggle('scrolled', window.scrollY > 40);
}

/* ── ACTIVE NAV LINK ── */
const navLinks = $$('.nav a');
const navSections = navLinks.map(a => document.getElementById(a.dataset.section)).filter(Boolean);
function updateNav() {
  const mid = window.innerHeight * 0.45;
  let active = null;
  navSections.forEach(s => {
    const r = s.getBoundingClientRect();
    if (r.top <= mid && r.bottom > mid) active = s.id;
  });
  navLinks.forEach(a => a.classList.toggle('active', a.dataset.section === active));
}

/* ── INDEX MENU ── */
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
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ── ANCHOR LINKS ── */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = id === '#' ? null : $(id);
    if (!target) return;
    e.preventDefault();
    const wasOpen = body.classList.contains('menu-open');
    if (wasOpen) setMenu(false);
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4, immediate: false });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });
});

/* ── LIVE CLOCK (Abidjan = GMT) ── */
const clock = $('#clock');
function updateClock() {
  if (!clock) return;
  const d = new Date();
  clock.textContent = `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
}
updateClock();
setInterval(updateClock, 20000);

/* ── HERO: animated data lines ── */
const canvas = $('#heroLines');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, t = 0, visible = true;
  const lines = Array.from({ length: 7 }, (_, i) => ({
    y: 0.28 + i * 0.085,
    amp: 10 + Math.random() * 26,
    freq: 1.2 + Math.random() * 1.6,
    speed: 0.15 + Math.random() * 0.25,
    phase: Math.random() * 10,
    accent: i === 4,
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.offsetWidth; H = canvas.offsetHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    lines.forEach(l => {
      ctx.beginPath();
      ctx.strokeStyle = l.accent ? 'rgba(39,66,200,.35)' : 'rgba(16,27,61,.08)';
      ctx.lineWidth = l.accent ? 1 : 0.8;
      const pts = [];
      for (let x = 0; x <= W; x += 12) {
        const k = x / W;
        const y = l.y * H
          + Math.sin(k * Math.PI * l.freq + l.phase + t * l.speed) * l.amp
          + Math.sin(k * 17 + l.phase * 2 + t * 0.4) * 3;
        pts.push([x, y]);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      if (l.accent) {
        ctx.fillStyle = 'rgba(39,66,200,.6)';
        pts.forEach((p, i) => { if (i % 9 === 4) { ctx.beginPath(); ctx.arc(p[0], p[1], 2.2, 0, Math.PI * 2); ctx.fill(); } });
      }
    });
  }

  function loop() {
    if (visible) { t += 0.012; draw(); }
    if (!reduceMotion) requestAnimationFrame(loop);
  }

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  resize();
  draw();
  loop();
  window.addEventListener('resize', () => { resize(); draw(); }, { passive: true });
}

/* ── HERO NAME parallax ── */
const heroName = $('#heroName');

/* ── STAT COUNTERS ── */
const stats = $('#stats');
if (stats) {
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    $$('b[data-to]', stats).forEach(b => {
      const to = +b.dataset.to;
      const t0 = performance.now();
      const dur = reduceMotion ? 1 : 1800;
      const step = now => {
        const p = clamp((now - t0) / dur, 0, 1);
        b.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 }).observe(stats);
}

/* ── EDUCATION: sticky scroll timeline ── */
const edu = $('#education');
const eduItems = $$('.edu-item');
const eduCursor = $('.edu-cursor');
function updateEdu() {
  if (!edu) return;
  const r = edu.getBoundingClientRect();
  const total = r.height - window.innerHeight;
  const p = clamp(-r.top / total, 0, 1);
  const idx = Math.min(eduItems.length - 1, Math.floor(p * eduItems.length));
  eduItems.forEach((it, i) => {
    it.classList.toggle('active', i === idx);
    it.classList.toggle('past', i < idx);
  });
  // cursor follows the years of the active item on the 2020–2026 ruler
  const it = eduItems[idx];
  const from = +it.dataset.from, to = +it.dataset.to;
  const local = clamp(p * eduItems.length - idx, 0, 1);
  const year = from + (to - from) * local;
  if (eduCursor) eduCursor.style.left = `${((year - 2020) / 6) * 100}%`;
}

/* ── EXPERIENCE flow + PROJECT slides: "seen" state ── */
const seenIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add(e.target.classList.contains('slide') ? 'seen' : 'in');
    seenIO.unobserve(e.target);
  });
}, { threshold: 0.35 });
$$('.slide').forEach(s => seenIO.observe(s));

/* ── PROJECTS: stacked cards shrink as the next one covers them ── */
const slides = $$('.slide');
function updateSlides() {
  if (window.innerWidth <= 820) return;
  const vh = window.innerHeight;
  slides.forEach((s, i) => {
    const next = slides[i + 1];
    const grid = s.firstElementChild;
    if (!next) return;
    const k = clamp(1 - next.getBoundingClientRect().top / vh, 0, 1);
    grid.style.setProperty('--s', (1 - k * 0.08).toFixed(4));
    grid.style.setProperty('--o', (1 - k * 0.7).toFixed(4));
  });
}

/* ── AFRICA dot map ── */
const dotmap = $('#dotmap');
if (dotmap) {
  // rough outline of the continent, in a 100 × 110 box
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
  const hi = new Set(['20,48', '28,48', '60,24', '72,60', '52,88', '36,20', '84,40', '44,64', '68,80', '12,32']);
  let html = '';
  for (let y = 0; y <= 110; y += 4) {
    for (let x = 0; x <= 100; x += 4) {
      if (!inside(x, y)) continue;
      const key = `${x},${y}`;
      html += `<circle cx="${(OX + x * S).toFixed(1)}" cy="${(OY + y * S * .92).toFixed(1)}" r="${hi.has(key) ? 3.4 : 1.8}"${hi.has(key) ? ' class="hi"' : ''}/>`;
    }
  }
  dotmap.innerHTML = html;
}

/* ── TOOLBOX: curves from tools to domains ── */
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
  if (!tb || window.innerWidth <= 820) return;
  const domPos = {};
  domains.forEach(d => {
    const o = offsetIn(d, tb);
    domPos[d.dataset.id] = { x: o.x + 4, y: o.y + d.offsetHeight / 2 };
  });
  let html = '';
  tools.forEach((b, i) => {
    const o = offsetIn(b, tb);
    const x1 = o.x + b.offsetWidth, y1 = o.y + b.offsetHeight / 2;
    b.dataset.to.split(' ').forEach(id => {
      const d = domPos[id];
      if (!d) return;
      const mx = x1 + (d.x - x1) * 0.55;
      html += `<path data-tool="${i}" data-dom="${id}" d="M${x1},${y1} C${mx},${y1} ${mx},${d.y} ${d.x},${d.y}"/>`;
    });
  });
  tbSvg.setAttribute('viewBox', `0 0 ${tb.offsetWidth} ${tb.offsetHeight}`);
  tbSvg.innerHTML = html;
}

function highlight({ tool = null, dom = null } = {}) {
  const paths = $$('path', tbSvg);
  paths.forEach(p => p.classList.toggle('hot', (tool !== null && p.dataset.tool == tool) || (dom && p.dataset.dom === dom)));
  const hotDoms = new Set(paths.filter(p => p.classList.contains('hot')).map(p => p.dataset.dom));
  const hotTools = new Set(paths.filter(p => p.classList.contains('hot')).map(p => p.dataset.tool));
  domains.forEach(d => d.classList.toggle('hot', hotDoms.has(d.dataset.id)));
  tools.forEach((b, i) => b.classList.toggle('hot', dom !== null && hotTools.has(String(i))));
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

/* ── SCROLL / RESIZE LOOP ── */
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateHeader();
    updateNav();
    updateEdu();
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

/* ── CONTACT FORM (EmailJS) ── */
const contactForm = $('#contactForm');
if (window.emailjs) emailjs.init({ publicKey: 'zNY6DfPspNqEMTqdu' });

contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  if (!window.emailjs) {
    alert('Error: EmailJS did not load. Check your internet connection.');
    return;
  }

  // fills the {{time}} variable of the template
  let timeInput = contactForm.querySelector('input[name="time"]');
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
    .then(() => {
      btn.innerHTML = 'Message sent <span>✓</span>';
      contactForm.reset();
    })
    .catch(err => {
      console.error('EmailJS error:', err);
      btn.innerHTML = 'Failed, try again';
    })
    .finally(() => {
      setTimeout(() => { btn.disabled = false; btn.innerHTML = original; }, 3000);
    });
});
