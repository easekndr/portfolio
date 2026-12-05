// ====== EDIT YOUR NAME HERE ======
const NAME = 'Wan Idris';
const FULL_NAME = 'Wan Idris Iskandar';
const PAGES = [
  ['index.html', 'Home'],
  ['academic.html', 'Academic'],
  ['projects.html', 'Works'],
  ['qualities.html', 'Qualities'],
  ['volunteering.html', 'Volunteering'],
  ['contact.html', 'Contact']
];
const cur = location.pathname.split('/').pop() || 'index.html';
const idx = Math.max(0, PAGES.findIndex(p => p[0] === cur));

const SOCIALS_HTML = `
<div class="nav-socials" aria-label="Social links">
 <a href="https://github.com/easekndr" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
 </a>
 <a href="https://www.instagram.com/idris_iskndr/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm4.5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm4.75-3.25a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z"/></svg>
 </a>
 <a href="https://www.youtube.com/channel/UC9k6EDM2Hn_YznY2LlzIBBw" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>
 </a>
</div>`;

document.body.insertAdjacentHTML('afterbegin', `
<a class="skip" href="#main">Skip to content</a><div id="progress"></div>
<header><nav class="nav" aria-label="Main">
<a class="logo" href="index.html">${NAME}</a>
<ul id="menu">${PAGES.map(p => `<li><a class="link" href="${p[0]}" ${p[0]===cur?'aria-current="page"':''}>${p[1]}</a></li>`).join('')}</ul>
<div class="nav-right">${SOCIALS_HTML}<button class="icon-btn" id="theme" aria-label="Toggle light/dark theme" title="Toggle theme"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg></button>
<button class="menu-btn" id="mbtn" aria-label="Open menu" aria-expanded="false">☰</button></div></nav></header>`);

document.querySelector('main').id = 'main';
const prev = PAGES[idx - 1], next = PAGES[idx + 1];
document.querySelector('main').insertAdjacentHTML('beforeend', `<div class="pager">${prev?`<a class="btn ghost" href="${prev[0]}">← ${prev[1]}</a>`:'<span></span>'}${next?`<a class="btn" href="${next[0]}">${next[1]} →</a>`:'<span></span>'}</div>`);
document.body.insertAdjacentHTML('beforeend', `<footer>© ${new Date().getFullYear()} ${FULL_NAME} · Universiti Teknikal Malaysia Melaka · Built for BITI HCI</footer><div class="toast" id="toast" role="status"></div>`);

// theme
const root = document.documentElement;
root.dataset.theme = localStorage.getItem('theme') || 'light';
document.getElementById('theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
};

// mobile menu
const mbtn = document.getElementById('mbtn'), menu = document.getElementById('menu');
mbtn.onclick = () => {
  const o = menu.classList.toggle('open');
  mbtn.setAttribute('aria-expanded', o);
};

// scroll progress
addEventListener('scroll', () => {
  const h = document.body.scrollHeight - innerHeight;
  document.getElementById('progress').style.width = (h > 0 ? (scrollY / h * 100) : 0) + '%';
});

// reveal + skill bars + counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('.f').forEach(f => f.style.width = f.dataset.v + '%');
  if (e.target.dataset.count) {
    const n = +e.target.dataset.count;
    let i = 0;
    const t = setInterval(() => {
      i += Math.ceil(n / 30);
      if (i >= n) { i = n; clearInterval(t); }
      e.target.textContent = i;
    }, 40);
  }
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll('.reveal,[data-count]').forEach(el => io.observe(el));

// typed text
const ty = document.querySelector('.typed');
if (ty) {
  const w = ty.dataset.words.split('|');
  let a = 0, b = 0, del = false;
  (function tick() {
    const s = w[a];
    ty.textContent = s.slice(0, b);
    b += del ? -1 : 1;
    if (!del && b > s.length) { del = true; return setTimeout(tick, 1400); }
    if (del && b < 0) { del = false; a = (a + 1) % w.length; b = 0; }
    setTimeout(tick, del ? 40 : 90);
  })();
}

// toast
window.toast = m => {
  const t = document.getElementById('toast');
  t.textContent = m;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
};

// project filter + modal
const fb = document.querySelectorAll('.filters button[data-f]');
fb.forEach(b => b.onclick = () => {
  fb.forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.proj').forEach(p => p.hidden = !(b.dataset.f === 'all' || p.dataset.cat === b.dataset.f));
});
const dlg = document.getElementById('dlg');
document.querySelectorAll('.proj').forEach(p => p.onclick = () => {
  dlg.querySelector('h3').textContent = p.querySelector('h3').textContent;
  dlg.querySelector('.d').innerHTML = p.querySelector('.more').innerHTML;
  dlg.showModal();
});
if (dlg) dlg.addEventListener('click', e => { if (e.target === dlg || e.target.matches('[data-close]')) dlg.close(); });

// tabs
document.querySelectorAll('[role=tablist]').forEach(l => l.querySelectorAll('button').forEach(b => b.onclick = () => {
  l.querySelectorAll('button').forEach(x => {
    x.setAttribute('aria-selected', x === b);
    document.getElementById(x.getAttribute('aria-controls')).hidden = x !== b;
  });
}));

// flip cards
document.querySelectorAll('.flip').forEach(f => f.onclick = () => f.classList.toggle('on'));

// soft skills interactive detail
const softBtns = document.querySelectorAll('.soft-btn');
const softBox = document.getElementById('soft-detail');
if (softBtns.length && softBox) {
  softBtns.forEach(b => b.onclick = () => {
    softBtns.forEach(x => x.setAttribute('aria-expanded', x === b));
    softBox.innerHTML = `<b>${b.dataset.title}:</b> ${b.dataset.desc}`;
  });
}

// IT skills filter
const itBtns = document.querySelectorAll('[data-it]');
itBtns.forEach(b => b.onclick = () => {
  itBtns.forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.it-group').forEach(g => g.hidden = !(b.dataset.it === 'all' || g.dataset.group === b.dataset.it));
});

// Club & Society / Volunteering event filter + gallery lightbox
const evBtns = document.querySelectorAll('[data-ev]');
const filterEvents = key => {
  evBtns.forEach(x => {
    const match = x.dataset.ev === key;
    if (x.hasAttribute('aria-pressed')) x.setAttribute('aria-pressed', match);
    if (x.classList.contains('ev-card')) x.classList.toggle('active', match && key !== 'all');
  });
  document.querySelectorAll('.g-item').forEach(g => g.hidden = !(key === 'all' || g.dataset.cat === key));
};
evBtns.forEach(b => b.onclick = () => filterEvents(b.dataset.ev));

const lb = document.getElementById('lb');
if (lb) {
  const items = [...document.querySelectorAll('.g-item')];
  let lbIdx = 0;
  const showLb = i => {
    const visible = items.filter(x => !x.hidden);
    const list = visible.length ? visible : items;
    lbIdx = (i + list.length) % list.length;
    const el = list[lbIdx];
    lb.querySelector('img').src = el.querySelector('img').src;
    lb.querySelector('img').alt = el.querySelector('img').alt;
    lb.querySelector('h3').textContent = el.querySelector('h4').textContent;
    lb.querySelector('p').textContent = el.querySelector('p').textContent;
    lb.dataset.listCount = list.length;
    if (!lb.open) lb.showModal();
  };
  items.forEach(el => el.onclick = () => {
    const visible = items.filter(x => !x.hidden);
    showLb(Math.max(0, visible.indexOf(el)));
  });
  lb.querySelector('[data-prev]').onclick = () => showLb(lbIdx - 1);
  lb.querySelector('[data-next]').onclick = () => showLb(lbIdx + 1);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.matches('[data-close]')) lb.close(); });
}

// contact form validation
const form = document.getElementById('cf');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach(i => {
    const er = i.nextElementSibling;
    let m = '';
    if (!i.value.trim()) m = 'This field is required.';
    else if (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)) m = 'Enter a valid email.';
    er.textContent = m;
    if (m) ok = false;
  });
  if (ok) { form.reset(); toast('✔ Message ready! (connect a backend to send)'); }
});

// copy email
document.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => {
  navigator.clipboard?.writeText(b.dataset.copy);
  toast('Copied: ' + b.dataset.copy);
});

// keyboard shortcut: ← → to move between pages
addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.ctrlKey) return;
  if (e.key === 'ArrowRight' && next) location = next[0];
  if (e.key === 'ArrowLeft' && prev) location = prev[0];
});
