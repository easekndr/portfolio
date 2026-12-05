// ====== EDIT YOUR NAME HERE ======
const NAME = 'Iskandar';
const PAGES = [['index.html','🏠','Home'],['academic.html','🎓','Academic'],['projects.html','💼','Works'],['qualities.html','⭐','Qualities'],['volunteering.html','🌏','Volunteering'],['contact.html','✉️','Contact']];
const cur = location.pathname.split('/').pop() || 'index.html';
const idx = Math.max(0, PAGES.findIndex(p => p[0] === cur));

document.body.insertAdjacentHTML('afterbegin', `
<a class="skip" href="#main">Skip to content</a><div id="progress"></div>
<header><nav class="nav" aria-label="Main">
<a class="logo" href="index.html">${NAME.split(' ')[0]}<span>.</span>portfolio</a>
<ul id="menu">${PAGES.map(p => `<li><a class="link" href="${p[0]}" ${p[0]===cur?'aria-current="page"':''}><span aria-hidden="true">${p[1]}</span>${p[2]}</a></li>`).join('')}</ul>
<div style="display:flex;gap:.5rem"><button class="icon-btn" id="theme" aria-label="Toggle light/dark theme" title="Toggle theme">🌓</button>
<button class="menu-btn" id="mbtn" aria-label="Open menu" aria-expanded="false">☰</button></div></nav></header>`);
document.querySelector('main').id = 'main';
const prev = PAGES[idx-1], next = PAGES[idx+1];
document.querySelector('main').insertAdjacentHTML('beforeend', `<div class="pager">${prev?`<a class="btn ghost" href="${prev[0]}">← ${prev[2]}</a>`:'<span></span>'}${next?`<a class="btn" href="${next[0]}">${next[2]} →</a>`:'<span></span>'}</div>`);
document.body.insertAdjacentHTML('beforeend', `<footer>© ${new Date().getFullYear()} ${NAME} · Universiti Teknikal Malaysia Melaka · Built for BITI HCI</footer><div class="toast" id="toast" role="status"></div>`);

// theme
const root = document.documentElement;
root.dataset.theme = localStorage.getItem('theme') || 'light';
document.getElementById('theme').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', root.dataset.theme); };
// mobile menu
const mbtn = document.getElementById('mbtn'), menu = document.getElementById('menu');
mbtn.onclick = () => { const o = menu.classList.toggle('open'); mbtn.setAttribute('aria-expanded', o); };
// scroll progress
addEventListener('scroll', () => { document.getElementById('progress').style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + '%'; });
// reveal + skill bars + counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; e.target.classList.add('in');
  e.target.querySelectorAll('.f').forEach(f => f.style.width = f.dataset.v + '%');
  if (e.target.dataset.count) { const n = +e.target.dataset.count; let i = 0; const t = setInterval(() => { i += Math.ceil(n/30); if (i >= n) { i = n; clearInterval(t); } e.target.textContent = i; }, 40); }
  io.unobserve(e.target);
}), { threshold: .2 });
document.querySelectorAll('.reveal,[data-count]').forEach(el => io.observe(el));
// typed text
const ty = document.querySelector('.typed');
if (ty) { const w = ty.dataset.words.split('|'); let a = 0, b = 0, del = false;
  (function tick(){ const s = w[a]; ty.textContent = s.slice(0, b); b += del ? -1 : 1;
    if (!del && b > s.length) { del = true; return setTimeout(tick, 1400); }
    if (del && b < 0) { del = false; a = (a+1) % w.length; b = 0; }
    setTimeout(tick, del ? 40 : 90); })(); }
// toast
window.toast = m => { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2800); };
// project filter + modal
const fb = document.querySelectorAll('.filters button[data-f]');
fb.forEach(b => b.onclick = () => { fb.forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.proj').forEach(p => p.hidden = !(b.dataset.f === 'all' || p.dataset.cat === b.dataset.f)); });
const dlg = document.getElementById('dlg');
document.querySelectorAll('.proj').forEach(p => p.onclick = () => {
  dlg.querySelector('h3').textContent = p.querySelector('h3').textContent;
  dlg.querySelector('.d').innerHTML = p.querySelector('.more').innerHTML; dlg.showModal(); });
if (dlg) dlg.addEventListener('click', e => { if (e.target === dlg || e.target.matches('[data-close]')) dlg.close(); });
// tabs
document.querySelectorAll('[role=tablist]').forEach(l => l.querySelectorAll('button').forEach(b => b.onclick = () => {
  l.querySelectorAll('button').forEach(x => { x.setAttribute('aria-selected', x === b); document.getElementById(x.getAttribute('aria-controls')).hidden = x !== b; }); }));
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
// Club & Society event filter + gallery lightbox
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
if (form) form.addEventListener('submit', e => { e.preventDefault(); let ok = true;
  form.querySelectorAll('[required]').forEach(i => { const er = i.nextElementSibling; let m = '';
    if (!i.value.trim()) m = 'This field is required.'; else if (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)) m = 'Enter a valid email.';
    er.textContent = m; if (m) ok = false; });
  if (ok) { form.reset(); toast('✔ Message ready! (connect a backend to send)'); } });
// copy email
document.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => { navigator.clipboard?.writeText(b.dataset.copy); toast('Copied: ' + b.dataset.copy); });
// keyboard shortcut: ← → to move between pages
addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.ctrlKey) return;
  if (e.key === 'ArrowRight' && next) location = next[0]; if (e.key === 'ArrowLeft' && prev) location = prev[0]; });
