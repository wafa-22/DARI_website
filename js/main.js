/* =========================================================
   DARI website — settings (edit here)
   ========================================================= */
const CONFIG = {
  theme: 'dark',            // default theme: 'dark' or 'light' (visitors can switch)
  appUrl: '',               // live web app, e.g. 'https://app.dari-bh.com'
  apkUrl: '',               // Android download, e.g. 'downloads/dari.apk'
  demoVideo: '',            // YouTube embed link or 'assets/demo.mp4'
  email: 'info@dari-bh.com',
  team: [
    { name: 'Wafa Alsoufi',   role: 'Project Manager · Backend Engineer · UI/UX Designer', linkedin: 'https://www.linkedin.com/in/wafa-alsoufi-1aaaa8364', photo: '' },
    { name: 'Shahad Yaser',   role: 'Mobile Developer · Customer App',                     linkedin: 'https://www.linkedin.com/in/shahad-s-03b07b317', photo: '' },
    { name: 'Rayan Mahmood',  role: 'Mobile Developer · Provider App',                     linkedin: 'https://www.linkedin.com/in/rayan-mahmood-222b16260', photo: '' },
    { name: 'Fatima Isa',     role: 'AI Engineer · Admin Dashboard',                       linkedin: 'https://www.linkedin.com/in/fatema-husain-52600b431', photo: '' }
  ]
};

/* ========================================================= */
const ICON = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  li: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>'
};
const PAGES = [
  ['index.html', 'Home'], ['about.html', 'About Us'], ['services.html', 'Services'],
  ['features.html', 'Features'], ['demo.html', 'Demo'], ['contact.html', 'Contact']
];
const here = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
window.btn = (label, href, kind = 'primary', extra = '') =>
  `<a class="btn btn-${kind} ${extra}" href="${href}"><span>${label}</span><span class="chip">${ICON.arrow}</span></a>`;

/* ---------- theme ---------- */
function getTheme() { try { return localStorage.getItem('dari_theme') || CONFIG.theme; } catch (e) { return CONFIG.theme; } }
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  const b = document.getElementById('themeBtn'); if (b) b.innerHTML = t === 'dark' ? ICON.sun : ICON.moon;
  try { localStorage.setItem('dari_theme', t); } catch (e) {}
}
const urlTheme = new URLSearchParams(location.search).get('theme');
document.documentElement.dataset.theme = urlTheme || getTheme();

/* ---------- shared layout ---------- */
function chrome() {
  document.body.insertAdjacentHTML('afterbegin', `
    <div class="ambient"><div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div></div>
    <div class="spot" id="spot"></div><div class="progress" id="progress"></div>
    <div class="nav-shell"><nav class="nav">
      <a class="brand brand-nav" href="index.html" aria-label="DARI home"><img class="logo-l" src="assets/logo-color.png" alt="DARI logo"><img class="logo-d" src="assets/logo-white.png" alt="DARI logo"></a>
      <ul class="menu" id="menu">${PAGES.map(([h, l]) => `<li><a href="${h}" class="${h.replace('.html', '') === here ? 'active' : ''}">${l}</a></li>`).join('')}</ul>
      <div class="nav-tools">
        <button class="icon-btn" id="themeBtn" type="button" aria-label="Switch theme"></button>
        ${window.btn('Get started', CONFIG.appUrl || 'demo.html', 'primary', 'btn-sm btn-cta')}
        <button class="icon-btn burger" type="button" aria-label="Menu" onclick="document.getElementById('menu').classList.toggle('open')">${ICON.menu}</button>
      </div>
    </nav></div>`);
  document.body.insertAdjacentHTML('beforeend', `
    <footer><div class="wrap">
      <div class="foot-grid">
        <div><a class="brand brand-foot" href="index.html" aria-label="DARI home"><img class="logo-l" src="assets/logo-color.png" alt="DARI"><img class="logo-d" src="assets/logo-white.png" alt="DARI"></a>
          <p>Home services, an AI home assistant and a community marketplace for Bahrain, in one app.</p></div>
        <div><h5>Company</h5><ul><li><a href="about.html">About us</a></li><li><a href="services.html">Services</a></li><li><a href="features.html">Features</a></li></ul></div>
        <div><h5>Product</h5><ul><li><a href="demo.html">Live demo</a></li><li><a href="services.html#providers">For providers</a></li><li><a href="services.html#marketplace">Marketplace</a></li></ul></div>
        <div><h5>Contact</h5><ul><li><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li><li><a href="contact.html">Contact form</a></li><li><a href="privacy.html">Privacy policy</a></li><li><a href="terms.html">Terms of use</a></li></ul></div>
      </div>
      <div class="giant">DARI</div>
      <div class="foot-bottom"><span>© 2026 DARI. Made in Bahrain.</span><span>A University of Bahrain senior project.</span></div>
    </div></footer>`);
  setTheme(document.documentElement.dataset.theme);
  document.getElementById('themeBtn').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
}

/* ---------- motion ---------- */
function motion() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // reveal
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
  // scroll progress
  const bar = document.getElementById('progress');
  addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%'; }, { passive: true });
  if (reduce) return;
  // spotlight + card glow
  const spot = document.getElementById('spot');
  addEventListener('pointermove', e => {
    spot.style.left = e.clientX + 'px'; spot.style.top = e.clientY + 'px';
  }, { passive: true });
  document.querySelectorAll('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));
  // 3D tilt of phone stages
  document.querySelectorAll('[data-tilt]').forEach(stage => {
    const inner = stage.querySelector('.stage-inner') || stage;
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      inner.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
    });
    stage.addEventListener('pointerleave', () => { inner.style.transform = ''; });
  });
  // count-up numbers
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, end = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .5 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
}

/* ---------- side dots (sections with id) ---------- */
function dots() {
  const secs = [...document.querySelectorAll('main section[id]')]; if (secs.length < 3) return;
  const nav = document.createElement('div'); nav.className = 'dots';
  nav.innerHTML = secs.map(s => `<a href="#${s.id}" aria-label="${s.id}"></a>`).join(''); document.body.appendChild(nav);
  const links = [...nav.children];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = secs.indexOf(e.target); links.forEach((a, j) => a.classList.toggle('on', i === j)); } }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => io.observe(s));
}


/* ---------- 3D phone ---------- */
function phone3d() {
  // thickness: stacked rounded layers between front and back
  document.querySelectorAll('.p3d-layers').forEach(l => {
    const n = 14; l.innerHTML = Array.from({ length: n }, (_, i) => `<i style="transform:translateZ(${(-7 + i * (14 / (n - 1))).toFixed(2)}px)"></i>`).join('');
  });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // hero: tilt with the mouse
  const stage = document.getElementById('heroStage'), tilt = document.getElementById('heroTilt');
  if (stage && tilt && !reduce) {
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      tilt.style.transform = `rotateY(${x * 34}deg) rotateX(${-y * 18}deg)`;
    });
    stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  }
  // journey: phone turns and the screen changes while scrolling
  const sec = document.getElementById('journey'); if (!sec) return;
  const ph = document.getElementById('jPhone'), scr = [...sec.querySelectorAll('.j-scr')], steps = [...sec.querySelectorAll('.j-step')], bar = document.getElementById('jBar');
  let cur = -1;
  const update = () => {
    const r = sec.getBoundingClientRect(), total = sec.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / total));
    const n = scr.length, seg = Math.min(n - 1, Math.floor(p * n));
    const local = p * n - seg;                       // 0..1 inside a step
    // a quick half turn between steps, calm in the middle of each step
    const turn = local < .15 ? (1 - local / .15) : local > .85 ? -((local - .85) / .15) : 0;
    const ry = reduce ? 0 : (-14 + Math.sin(p * Math.PI * 2) * 10 + turn * 70);
    ph.style.transform = `rotateY(${ry}deg) rotateX(${reduce ? 0 : 6 - p * 6}deg)`;
    if (seg !== cur) { cur = seg; scr.forEach((s, i) => s.classList.toggle('on', i === seg)); steps.forEach((s, i) => s.classList.toggle('on', i === seg)); }
    bar.style.width = (p * 100) + '%';
  };
  addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
}

/* ---------- page parts ---------- */
function team() {
  const g = document.getElementById('team'); if (!g) return;
  g.innerHTML = CONFIG.team.map((p, i) => {
    const initials = p.name.split(' ').map(w => w[0]).join('').slice(0, 2);
    const av = p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}">` : esc(initials);
    const li = p.linkedin ? `<a class="li-btn" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${ICON.li}LinkedIn</a>` : `<span class="li-btn" title="Coming soon">${ICON.li}LinkedIn</span>`;
    return `<div class="card person rv d${i % 4}"><div class="avatar">${av}</div><h3>${esc(p.name)}</h3><div class="role">${esc(p.role)}</div>${li}</div>`;
  }).join('');
}
function teamLinks() {
  const g = document.getElementById('teamLinks'); if (!g) return;
  g.innerHTML = CONFIG.team.map(p => `<div class="info-row"><div class="ico">${ICON.li}</div><div style="flex:1"><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div>${p.linkedin ? `<a class="link-arrow" href="${esc(p.linkedin)}" target="_blank" rel="noopener">Profile ${ICON.arrow}</a>` : '<span class="muted" style="font-size:13px">Soon</span>'}</div>`).join('');
}
function demoLinks() {
  document.querySelectorAll('[data-app]').forEach(el => { if (CONFIG.appUrl) { el.href = CONFIG.appUrl; el.target = '_blank'; } });
  document.querySelectorAll('[data-apk]').forEach(el => { if (CONFIG.apkUrl) { el.href = CONFIG.apkUrl; el.setAttribute('download', ''); el.classList.remove('hidden'); } else el.classList.add('hidden'); });
  document.querySelectorAll('[data-apk-fallback]').forEach(el => el.classList.toggle('hidden', !!CONFIG.apkUrl));
  document.querySelectorAll('[data-app-status]').forEach(el => { el.textContent = CONFIG.appUrl ? 'Live now' : 'Launching 1 December 2026'; });
  const v = document.getElementById('video');
  if (v) v.innerHTML = CONFIG.demoVideo
    ? (/\.(mp4|webm)$/i.test(CONFIG.demoVideo) ? `<video src="${esc(CONFIG.demoVideo)}" controls playsinline></video>` : `<iframe src="${esc(CONFIG.demoVideo)}" title="DARI demo video" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>`)
    : '<div class="soon"><b>Demo video</b><span>A full walkthrough of DARI is coming here.</span></div>';
}
function tour() {
  const items = [...document.querySelectorAll('.tour-item')]; if (!items.length) return;
  const img = document.getElementById('tourImg'); let i = 0, timer;
  const show = n => {
    i = (n + items.length) % items.length;
    items.forEach((it, j) => it.classList.toggle('on', j === i));
    img.style.opacity = 0; setTimeout(() => { img.src = items[i].dataset.src; img.alt = items[i].querySelector('h4').textContent; img.style.opacity = 1; }, 180);
    clearTimeout(timer); timer = setTimeout(() => show(i + 1), 5000);
  };
  items.forEach((it, j) => it.addEventListener('click', () => show(j)));
  show(0);
}
function form() {
  const f = document.getElementById('contactForm'); if (!f) return;
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = document.getElementById('formMsg'), b = f.querySelector('button');
    if (f._gotcha.value) return;
    b.disabled = true; msg.className = 'form-msg'; msg.textContent = 'Sending…';
    try {
      const data = Object.fromEntries(new FormData(f)); delete data._gotcha;
      const r = await fetch(`https://formsubmit.co/ajax/${CONFIG.email}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: `DARI website: ${data.topic || 'message'}`, _template: 'table', _captcha: 'false' })
      });
      if (!r.ok) throw new Error();
      f.reset(); msg.className = 'form-msg ok'; msg.textContent = 'Thank you! Your message was sent. We will reply to your email soon.';
    } catch (err) {
      msg.className = 'form-msg err'; msg.innerHTML = `Sorry, the message could not be sent. Please email us at <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.`;
    } finally { b.disabled = false; }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  chrome(); team(); teamLinks(); demoLinks(); tour(); form();
  document.querySelectorAll('[data-btn]').forEach(el => { el.outerHTML = window.btn(el.dataset.btn, el.dataset.href, el.dataset.kind || 'primary'); });
  motion(); dots(); phone3d();
});
