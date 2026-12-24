(() => {
const S = window.SITE, $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} } };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const mail = `mailto:${esc(S.email)}`;
document.title = `${S.name}, portfolio`;
$('meta[name=description]').content = `${S.name}. ${S.headline}`;

/* Hero */
const initials = S.name.split(/\s+/).map(w => w[0]).slice(0, 2).join('');
const cur = S.currently || {};
$('#intro').innerHTML = `
  ${S.photo ? `<img class="face" src="${esc(S.photo)}" alt="${esc(S.name)}">` : `<div class="face" aria-hidden="true">${esc(initials)}</div>`}
  <div class="hello"><span>I’m</span><div class="sel"><h1>${esc(S.name)}</h1><i></i><i></i><i></i><i></i></div></div>
  ${cur.name ? `<p class="now">${esc(cur.label)} <b>${cur.url ? `<a href="${esc(cur.url)}">${esc(cur.name)}</a>` : esc(cur.name)}</b></p>` : '<p class="now"></p>'}
  <p class="headline">${esc(S.headline)}</p>
  ${S.intro.map(t => `<p class="lead">${esc(t)}</p>`).join('')}
  <div class="cta">${S.email ? `<a class="btn" href="${mail}">Get in touch</a>` : ''}<a class="btn main" href="#grid">See my work</a></div>
  <p class="hint">Press <kbd>C</kbd> to leave a comment anywhere</p>`;

/* Headline words rise out of a mask, one word at a time */
const head = $('.headline');
const words = s => s.split(' ').map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
const lines = [S.headline, ...(S.moreHeadlines || [])]; let line = 0;
const roomFor = () => { // hold the tallest line's height so nothing below jumps
  const g = head.cloneNode(); g.style.cssText = `position:absolute;visibility:hidden;width:${head.clientWidth}px`; head.after(g);
  head.style.minHeight = Math.max(...lines.map(l => { g.innerHTML = words(l); return g.offsetHeight; })) + 'px'; g.remove();
};
head.innerHTML = words(lines[0]); roomFor(); document.fonts?.ready.then(roomFor); addEventListener('resize', roomFor);
if (lines.length > 1) setInterval(async () => {
  if (calm.matches || document.hidden || scrollY > innerHeight * .6 || head.matches(':hover')) return;
  await Promise.all([...head.querySelectorAll('.w>span')].map((w, i) => w.animate({ transform: ['none', 'translateY(-115%) rotate(-6deg)'] }, { duration: 420, delay: i * 45, easing: 'cubic-bezier(.7,0,.84,0)', fill: 'forwards' }).finished));
  line = (line + 1) % lines.length; head.classList.add('roll'); head.innerHTML = words(lines[line]);
}, 5000);

/* The name's corner handles really work: pull one and the name stretches, let go and it snaps back */
const sel = $('.sel');
sel.querySelectorAll('i').forEach((h, n) => {
  h.addEventListener('pointerdown', e => {
    if (document.body.classList.contains('noting')) return;
    e.preventDefault(); e.stopPropagation(); h.setPointerCapture(e.pointerId);
    const right = n % 2, low = n > 1, w = sel.offsetWidth, t = sel.offsetHeight, x0 = e.clientX, y0 = e.clientY;
    sel.style.transition = 'none'; sel.style.transformOrigin = `${right ? 0 : 100}% ${low ? 0 : 100}%`; sel.classList.add('pull');
    const soft = v => v < 1 ? Math.max(.6, v) : 1 + Math.log1p((v - 1) * 1.6) / 1.6;
    h.onpointermove = m => { const dx = (m.clientX - x0) * (right ? 1 : -1), dy = (m.clientY - y0) * (low ? 1 : -1); sel.style.transform = `scale(${soft(1 + dx / w)},${soft(1 + dy / t)}) skewX(${(right === low ? -1 : 1) * Math.max(-8, Math.min(8, dy / 12))}deg)`; };
    h.onpointerup = h.onpointercancel = () => { h.onpointermove = h.onpointerup = h.onpointercancel = null; sel.classList.remove('pull'); sel.style.transition = 'transform .8s var(--boing)'; sel.style.transform = ''; };
  });
});

/* Placeholder artwork, used until a project has an image */
const ART = [['#2a0d12','#ff5a45','#ffc9a3'],['#0b1a2b','#2f8fd8','#c9f0ff'],['#0d211a','#23a57a','#e0ffc4'],['#241033','#a44fe0','#ffc4ec'],['#2b1a08','#ee9322','#fff0b8'],['#1a1a22','#73738c','#f3f1ff']];
const MONO = [['#0d0d0d', '#3a3a38', '#b9b9b4'], ['#8b8b85', '#cfcfc9', '#ffffff'], ['#1f1f1e', '#5c5c58', '#d8d8d2'], ['#6e6e69', '#b4b4ad', '#f6f6f2'], ['#141413', '#484845', '#c6c6c0'], ['#9b9b95', '#dcdcd6', '#ffffff']];
const wide = () => false;
/* Stand-in artwork: little product scenes, drawn around the centre so they crop to any shape */
const art = i => {
  const [d, m, l] = (S.palette === 'founder' ? MONO : ART)[i % ART.length], g = `g${i}${Math.random().toString(36).slice(2, 7)}`;
  const b = (x, y, w, h, r, f, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" opacity="${o}"/>`;
  const I = '#161615', G = '#d9d9d3', P = '#fbfbf9', Q = '#efefea';
  const win = (x, y, w, h, inner) => `<g filter="url(#${g}s)">${b(x, y, w, h, 14, P)}</g>${[0, 1, 2].map(n => `<circle cx="${x + 20 + n * 14}" cy="${y + 18}" r="4" fill="${G}"/>`).join('')}${b(x + w / 2 - 70, y + 11, 140, 14, 7, Q)}${inner(x, y + 36, w, h - 36)}`;
  const phone = (x, y, inner) => `<g filter="url(#${g}s)">${b(x, y, 190, 390, 34, I)}</g>${b(x + 8, y + 8, 174, 374, 27, P)}${b(x + 68, y + 17, 54, 13, 6.5, I)}${inner(x + 8, y + 8)}`;
  const line = (x, y, w, o = 1, h = 9) => b(x, y, w, h, h / 2, I, o);
  const feed = (x, y) => b(x + 16, y + 44, 142, 120, 16, `url(#${g}b)`) + line(x + 16, y + 182, 104, 1, 13) + line(x + 16, y + 206, 132, .2) + line(x + 16, y + 222, 92, .2) + b(x + 16, y + 250, 67, 60, 12, Q) + b(x + 91, y + 250, 67, 60, 12, Q) + b(x + 16, y + 324, 142, 32, 16, I);
  const stats = (x, y) => line(x + 16, y + 48, 60, .3) + line(x + 16, y + 66, 112, 1, 20) + [46, 70, 58, 96, 82, 122].map((h, n) => b(x + 17 + n * 24, y + 240 - h, 16, h, 6, n === 5 ? I : G)).join('') + [0, 1, 2].map(n => b(x + 16, y + 262 + n * 34, 26, 26, 9, Q) + line(x + 52, y + 270 + n * 34, 84 - n * 14, .3)).join('');
  const scenes = [
    () => win(-390, -205, 780, 470, (x, y, w) => line(x + 34, y + 26, 54, 1, 11) + [0, 1, 2].map(n => line(x + w - 250 + n * 56, y + 28, 36, .25, 8)).join('') + b(x + w - 78, y + 19, 48, 25, 12, I) + line(x + 34, y + 104, 270, 1, 32) + line(x + 34, y + 150, 200, 1, 32) + line(x + 34, y + 208, 236, .22) + line(x + 34, y + 226, 180, .22) + b(x + 34, y + 262, 112, 38, 12, I) + b(x + 156, y + 262, 92, 38, 12, Q) + b(x + 372, y + 78, 376, 326, 20, `url(#${g}b)`) + `<circle cx="${x + 560}" cy="${y + 241}" r="86" fill="${P}" opacity=".9"/>` + `<path d="M${x + 538} ${y + 205}l62 36-62 36z" fill="${I}"/>`),
    () => `<g transform="rotate(-7)">${phone(-200, -175, feed)}</g><g transform="rotate(6)">${phone(18, -205, stats)}</g>`,
    () => win(-235, -170, 640, 460, (x, y) => b(x, y, 120, 424, 0, Q) + [0, 1, 2, 3, 4].map(n => line(x + 20, y + 28 + n * 30, n ? 66 : 80, n ? .22 : 1)).join('') + line(x + 146, y + 26, 130, 1, 18) + [0, 1, 2].map(n => b(x + 146 + n * 112, y + 64, 100, 66, 12, n ? Q : I) + line(x + 160 + n * 112, y + 80, 34, .3, 7) + b(x + 160 + n * 112, y + 98, 56, 14, 7, n ? I : P)).join('') + b(x + 146, y + 146, 324, 196, 14, Q) + `<path d="M${x + 166} ${y + 306}c50-10 60-66 108-62s52 34 92 6 40-78 84-82" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`),
    () => win(-470, -165, 640, 400, (x, y) => [0, 1, 2, 3, 4, 5].map(n => b(x + 28 + n % 3 * 200, y + 30 + (n / 3 | 0) * 172, 184, 124, 14, n === 1 ? `url(#${g}b)` : Q) + line(x + 28 + n % 3 * 200, y + 164 + (n / 3 | 0) * 172, 90, .6)).join('')) + `<g transform="rotate(5 300 0)">${phone(210, -200, feed)}</g>`,
    () => `<g filter="url(#${g}s)">${b(-215, -190, 430, 380, 28, P)}</g>` + line(-185, -160, 90, 1, 13) + b(-185, -118, 230, 62, 20, Q) + line(-165, -100, 180, .3) + line(-165, -82, 120, .3) + b(-15, -40, 200, 46, 20, I) + b(4, -22, 140, 9, 4.5, P, .8) + b(-185, 24, 270, 80, 20, Q) + line(-165, 44, 222, .3) + line(-165, 62, 190, .3) + line(-165, 80, 110, .3) + b(-185, 130, 370, 40, 20, Q) + `<circle cx="163" cy="150" r="14" fill="${I}"/>`,
    () => [[-14, 42, G], [-6, 8, P], [5, -34, I]].map(([r, y, f], n) => `<g transform="translate(0 ${y}) rotate(${r})"><g filter="url(#${g}s)">${b(-190, -120, 380, 236, 24, f)}</g>${n === 2 ? `<circle cx="-142" cy="-74" r="18" fill="${P}"/>` + b(-160, 28, 150, 16, 8, P) + b(-160, 58, 96, 10, 5, P, .5) + b(104, 48, 54, 34, 9, `url(#${g}b)`) : ''}</g>`).join(''),
  ];
  return `<svg viewBox="${wide(i) ? '-600 -300 1200 600' : '-300 -300 600 600'}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${g}a" cx=".72" cy=".05" r="1.15"><stop stop-color="${l}"/><stop offset=".45" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></radialGradient><linearGradient id="${g}b" x2=".8" y2="1"><stop stop-color="${l}"/><stop offset=".55" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></linearGradient><filter id="${g}s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dy="22" stdDeviation="22" flood-opacity=".32"/></filter></defs><rect x="-700" y="-700" width="1400" height="1400" fill="url(#${g}a)"/><g class="lift">${scenes[i % 6]()}</g></svg>`;
};
const cover = (p, i, open) => `<span class="cover">${p.logo && !(open && p.image) ? `<span class="logo" style="background:${esc(p.tile || '#fff')}"><img class="lift" src="${esc(p.logo)}" alt="" style="width:${esc(p.logoWidth || '50%')}"></span>` : p.image ? `<span class="stage"><span class="lift win"><i></i><img src="${esc(p.image)}" alt=""></span></span>` : art(i)}<span class="view">Read case study</span></span>`;
const grid = $('#grid');
grid.innerHTML = S.projects.map((p, i) => `<li class="card${i < 3 ? ' trio' : ''}"><button type="button" data-i="${i}">${cover(p, i)}<span class="meta"><b>${esc(p.title)}</b><span class="year">${esc(p.year)}</span><span class="kind">${esc(p.type)}</span>${p.award ? `<span class="award">${esc(p.award)}</span>` : ''}</span></button></li>`).join('');

const sheet = { get open() { return document.body.classList.contains('incase') || document.body.classList.contains('flying') } }; // case studies live in journey.js

/* Cards tip toward the cursor and catch the light */
grid.addEventListener('pointermove', e => {
  const b = e.target.closest('button'); if (!b || e.pointerType !== 'mouse' || calm.matches) return;
  const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  b.style.cssText = `--rx:${(.5 - y) * 9}deg;--ry:${(x - .5) * 11}deg;--gx:${x * 100}%;--gy:${y * 100}%;--ax:${(.5 - x) * 14}px;--ay:${(.5 - y) * 14}px`;
});
grid.addEventListener('pointerout', e => { const b = e.target.closest('button'); if (b && !b.contains(e.relatedTarget)) b.style.cssText = ''; });

/* Buttons lean toward the cursor */
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || calm.matches) return;
  document.querySelectorAll('.btn').forEach(b => {
    const r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, on = Math.abs(x) < r.width / 2 + 18 && Math.abs(y) < r.height / 2 + 18;
    b.style.translate = on ? `${x * .12}px ${y * .2}px` : '';
  });
}, { passive: true });

/* About */
const A = S.about;
/* Small line icons drawn for this site. A row can use one of these, or an image of its own */
const ICON = {
  network: '<circle cx="5.5" cy="7" r="2"/><circle cx="5.5" cy="17" r="2"/><circle cx="12.5" cy="12" r="2.4"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7.3 8.2 10.500 10.500M7.300 15.800 10.500 13.500M14.400 10.500 17.500 7.500M14.400 13.500 17.500 16.500"/>',
  chat: '<path d="M5 5.500h14A1.500 1.500 0 0 1 20.500 7v8a1.500 1.500 0 0 1-1.500 1.500h-7.500L7 20.500v-4H5A1.500 1.500 0 0 1 3.500 15V7A1.500 1.500 0 0 1 5 5.500zM8 9.500h8M8 12.500h5"/>',
  search: '<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5M8 12.500V11M10.500 12.500v-4M13 12.500v-2.700"/>',
  pen: '<path d="m4 20 1.200-5L16 4.200a1.700 1.700 0 0 1 2.400 0l1.400 1.400a1.700 1.700 0 0 1 0 2.400L9 18.800zM14 6.200l3.800 3.800"/>',
  shield: '<path d="M12 3.500 19 6v5.500c0 4.300-2.700 7.300-7 9-4.300-1.700-7-4.700-7-9V6z"/><path d="m9 12 2.200 2.200 4-4.200"/>',
  lock: '<rect x="5" y="10.500" width="14" height="9.500" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500M12 14.300v2"/>',
  press: '<path d="M4 5h12v14H6a2 2 0 0 1-2-2zM16 9h4v8a2 2 0 0 1-2 2M7.5 9h5M7.5 12.500h5M7.5 16h3"/>',
  accepted: '<circle cx="12" cy="12" r="8.5"/><path d="m8.3 12.3 2.5 2.5 5-5.4"/>',
  trophy: '<path d="M8 4h8v5.500a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.3 4.7 3.7 5M16 6h3.500c0 3-1.3 4.7-3.7 5M12 13.500V17M8.5 20h7M10 17h4v3h-4z"/>',
  people: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.3-3.6 2.4-5.5 5.5-5.500s5.2 1.9 5.5 5.500M15.5 5.700a3.2 3.2 0 0 1 0 5.600M17 14c2.2.6 3.4 2.3 3.6 5"/>',
  seal: '<path d="M12 3.200l2.3 1.7 2.9-.1.8 2.7 2.4 1.6-1 2.7 1 2.7-2.4 1.6-.8 2.7-2.9-.1L12 20.400l-2.3-1.7-2.9.1-.8-2.7-2.4-1.6 1-2.7-1-2.700L6 7.500l.8-2.7 2.9.1z"/><path d="m9 12 2.1 2.100L15 10"/>',
  school: '<path d="M2.5 9.5 12 5l9.5 4.500L12 14zM6.5 11.500V16c1.5 1.5 3.3 2.2 5.5 2.200s4-.7 5.5-2.200v-4.500M21.5 9.500V15"/>',
  code: '<path d="m8.5 7.5-4.5 4.5 4.5 4.500M15.5 7.500l4.5 4.5-4.5 4.500M13.3 5.500l-2.6 13"/>',
  idea: '<path d="M9 17.500c0-2-3-3.3-3-7a6 6 0 0 1 12 0c0 3.7-3 5-3 7zM9.5 20.500h5"/>',
  voice: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.500a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  camera: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><circle cx="12" cy="13.2" r="3.4"/><path d="M8.5 7l1.3-2.500h4.400L15.5 7"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.500c2.6 2.5 3.7 5.2 3.7 8.500s-1.1 6-3.7 8.500c-2.6-2.5-3.7-5.2-3.7-8.500s1.1-6 3.7-8.500z"/>',
  place: '<path d="M12 21c4.5-4.7 6.7-8 6.7-11a6.7 6.7 0 0 0-13.4 0c0 3 2.2 6.3 6.7 11z"/><circle cx="12" cy="10" r="2.4"/>',
};
const badge = (x, fallback) => { const k = x.icon || fallback; return `<span class="badge${x.mark ? ' own' : ''}"${x.tile ? ` style="background:${esc(x.tile)}${x.mark ? '' : ';color:#fff'}"` : ''}>${x.mark ? `<img src="${esc(x.mark)}" alt=""${x.fit ? ` style="width:${esc(x.fit)};height:${esc(x.fit)}"` : ''}>` : ICON[k] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>` : esc(k)}</span>`; };
const star = '<em class="pinned"><svg viewBox="0 0 16 16" width="12" aria-hidden="true"><path d="M8 1.2l2 4.3 4.7.6-3.5 3.2.9 4.700L8 11.7 3.9 14l.9-4.700L1.3 6.100l4.7-.6z" fill="currentColor"/></svg>Pinned</em>';
const row = (x, icon, name, side, sub, text) => { const tag = x.url ? 'a' : 'div'; return `<${tag} class="line"${x.url ? ` href="${esc(x.url)}" target="_blank" rel="noopener"` : ''}>${badge(x, icon)}<span class="what"><b>${esc(name)}</b>${x.pinned ? star : ''}${sub ? `<span class="sub">${esc(sub)}</span>` : ''}${text ? `<span class="txt">${esc(text)}</span>` : ''}</span>${side ? `<span class="side">${esc(side)}</span>` : ''}</${tag}>`; };
const block = (title, items, make) => items?.length ? `<div class="block"><h3>${title}</h3><div class="lines">${items.map(make).join('')}</div></div>` : '';
const jobs = (title, items, icon) => block(title, items, j => row(j, icon, j.place, j.years, j.role, j.text));
const list = (title, items, icon) => block(title, items, x => row(x, icon, x.title, x.chip, '', x.text));
const BASE = { GitHub: 'https://github.com/', Instagram: 'https://www.instagram.com/', X: 'https://x.com/', LinkedIn: 'https://www.linkedin.com/in/' };
const social = s => {
  const full = /^https?:/.test(s.handle), id = full ? s.handle.replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop() : s.handle.replace(/^@/, '');
  const icon = s.logo ? `<span class="mark"><img src="${esc(s.logo)}" alt=""${s.fit ? ` style="width:${esc(s.fit)};height:${esc(s.fit)}"` : ''}></span>` : '';
  const text = `<span><b>${esc(s.site)}</b><small>${id ? (s.site === 'LinkedIn' ? '' : '@') + esc(id) : 'Add your handle'}</small></span>`;
  return id ? `<a class="social" href="${esc(full ? s.handle : (BASE[s.site] || '') + id)}" target="_blank" rel="noopener me">${icon}${text}</a>` : `<div class="social empty">${icon}${text}</div>`;
};
$('#about').innerHTML = `<div class="bio"><h2>${esc(A.title)}</h2>${A.text.map(t => `<p>${esc(t)}</p>`).join('')}
  ${S.email ? `<a class="btn main" href="${mail}">${esc(S.email)}</a>` : ''}</div>
  ${list('Highlights', A.highlights, 'accepted')}${jobs('Experience', A.experience)}${list('More builds', A.builds, 'code')}${block('Team', A.team, t => row(t, 'people', t.name, t.role, t.job, t.text)).replace('class="block"', 'class="block team"')}${jobs('Education', A.education, 'school')}${list('Certificates', A.certificates, 'seal')}
  ${A.tools?.length ? `<div class="block"><h3>Tools</h3><ul class="tools">${A.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
  ${A.offTheClock ? `<div class="block"><h3>Off the clock</h3><p>${esc(A.offTheClock)}</p></div>` : ''}
  ${S.socials?.some(s => s.handle) ? `<div class="block"><h3>Find me</h3><div class="socials">${S.socials.filter(s => s.handle).map(social).join('')}</div></div>` : ''}`;

/* Cards sit in a plain grid and rise into place, one row at a time */
const cards = [...grid.children]; let gridTop = 0, queued = false;
const clamp = v => Math.min(1, Math.max(0, v));
const docTop = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent } return y };
const measure = () => { $('#home').style.top = Math.min(0, innerHeight - $('#home').offsetHeight) + 'px'; gridTop = docTop(grid); deal(); };
function deal() { queued = false; spy(); recede(); }

/* Home to work: home shrinks back into a framed canvas while the work slides over it like a sheet */
const hero = $('#home'), frame = document.createElement('div'); frame.className = 'heroframe'; frame.innerHTML = '<i></i><i></i><i></i><i></i>'; hero.append(frame);
function recede() {
  const p = calm.matches ? 0 : clamp(scrollY / innerHeight), e = 1 - (1 - p) ** 2;
  hero.style.setProperty('--p', e.toFixed(4)); hero.classList.toggle('back', p > .004); hero.dataset.gone = p > .45 ? '1' : '';
}
const arrive = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, n) => { e.target.style.transitionDelay = n * 70 + 'ms'; e.target.classList.add('in'); arrive.unobserve(e.target); }), { rootMargin: '0px 0px -6% 0px' });
cards.forEach(c => arrive.observe(c));
const links = [...document.querySelectorAll('.dock a')], pill = document.createElement('span');
pill.className = 'pill'; $('.dock').prepend(pill);
function spy() {
  const y = scrollY + innerHeight * .5, at = y >= docTop($('#about')) ? 'about' : y >= gridTop ? 'work' : 'home';
  links.forEach(a => (a.dataset.for || a.hash.slice(1)) === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const on = links.find(a => a.hasAttribute('aria-current')); if (on) { pill.style.left = on.offsetLeft + 'px'; pill.style.width = on.offsetWidth + 'px'; }
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(deal) } }, { passive: true });
addEventListener('resize', measure); calm.addEventListener('change', measure);
document.fonts?.ready.then(measure); addEventListener('load', measure); measure();

/* Weighted scrolling: the wheel sets a destination and the page glides to it */
let goal = 0, at = 0, gliding = false, then = 0;
const limit = () => document.documentElement.scrollHeight - innerHeight;
function glide(now) {
  if (!gliding) return;
  if (Math.abs(scrollY - at) > 3) { gliding = false; return; } // something else moved the page (scrollbar, keys)
  const dt = Math.max(0, Math.min(.05, (now - then) / 1000)); then = now;
  at += (goal - at) * (1 - Math.exp(-7 * dt));
  if (Math.abs(goal - at) < .5) { at = goal; gliding = false; }
  scrollTo({ top: at, behavior: 'instant' });
  if (gliding) requestAnimationFrame(glide);
}
function glideTo(y) {
  goal = Math.max(0, Math.min(limit(), y));
  if (!gliding) { at = scrollY; gliding = true; then = performance.now(); requestAnimationFrame(glide); }
}
addEventListener('wheel', e => {
  if (calm.matches || e.ctrlKey || e.shiftKey || sheet.open || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.target.closest?.('textarea')) return;
  e.preventDefault();
  glideTo((gliding ? goal : scrollY) + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1));
}, { passive: false });
['touchstart', 'pointerdown', 'keydown'].forEach(t => addEventListener(t, () => gliding = false, { passive: true }));

/* Links travel at a steady, eased pace however far they go */
let trip = 0;
function travel(y) {
  gliding = false; const from = scrollY, to = Math.max(0, Math.min(limit(), y)), id = ++trip, t0 = performance.now(), ms = Math.min(1900, 700 + Math.abs(to - from) * .45);
  let last = from;
  requestAnimationFrame(function step(now) {
    if (id !== trip || Math.abs(scrollY - last) > 3) return;
    const t = clamp((now - t0) / ms), k = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
    last = from + (to - from) * k; scrollTo({ top: last, behavior: 'instant' }); if (t < 1) requestAnimationFrame(step);
  });
}
['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(t => addEventListener(t, () => trip++, { passive: true, capture: true }));
document.addEventListener('click', e => {
  const l = e.target.closest('.dock a, .cta a[href^="#"]'); if (!l || calm.matches || e.ctrlKey || e.metaKey) return;
  const el = document.querySelector(l.hash); if (!el) return;
  e.preventDefault(); history.replaceState(null, '', l.hash);
  const y = Math.max(0, Math.min(limit(), l.hash === '#home' ? 0 : docTop(el) - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)));
  if (!l.closest('.dock') || Math.abs(y - scrollY) < 40) return travel(y);
  gliding = false; openFrame(l, l.textContent, () => { scrollTo({ top: y, behavior: 'instant' }); deal(); });
});

/* Frame switch: a selection frame grows out of the button you pressed, and the next view opens inside it */
let frames = 0;
function openFrame(from, label, change) {
  if (!document.startViewTransition || calm.matches) return change();
  const root = document.documentElement, id = ++frames, r = from.getBoundingClientRect(), W = root.clientWidth, H = innerHeight;
  const f = document.createElement('div'); f.className = 'frame'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = '<i></i><i></i><i></i><i></i><b></b>';
  root.classList.add('framing');
  const v = document.startViewTransition(() => { document.querySelectorAll('.frame').forEach(x => x.remove()); change(); document.body.append(f); });
  v.ready.then(() => {
    const o = { duration: 900, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'both' };
    f.animate({ left: [r.left + 'px', '0px'], top: [r.top + 'px', '0px'], width: [r.width + 'px', W + 'px'], height: [r.height + 'px', H + 'px'] }, o);
    f.animate({ opacity: [1, 1, 0], offset: [0, 0.85, 1] }, { duration: 900, fill: 'both' });
    root.animate({ clipPath: [`inset(${r.top}px ${innerWidth - r.right}px ${H - r.bottom}px ${r.left}px round 11px)`, `inset(0px ${innerWidth - W}px 0px 0px round 0px)`] }, { ...o, pseudoElement: '::view-transition-new(root)' });
    root.animate({ transform: ['none', 'scale(.94)'], opacity: [1, .35] }, { ...o, pseudoElement: '::view-transition-old(root)' });
    const tag = f.querySelector('b');
    (function size() { if (!f.isConnected) return; tag.style.opacity = f.offsetWidth > 170 ? 1 : 0; tag.textContent = `${label} ${Math.round(f.offsetWidth)} × ${Math.round(f.offsetHeight)}`; requestAnimationFrame(size); })();
  }).catch(() => {});
  v.finished.finally(() => { f.remove(); if (id === frames) root.classList.remove('framing'); });
}

/* Theme */
$('#theme').onclick = () => {
  const root = document.documentElement, t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  openFrame($('#theme'), t === 'dark' ? 'Dark' : 'Light', () => { root.dataset.theme = t; try { localStorage.setItem('theme', t) } catch {} dispatchEvent(new Event('themechange')); });
};

/* About text comes up out of its mask the first time you reach it */
const seenOnce = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seenOnce.unobserve(e.target); } }), { threshold: .2 });
document.querySelectorAll('.about h2').forEach(h => { h.innerHTML = esc(A.title).split(' ').map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' '); seenOnce.observe(h); });

/* Comments: kept in the visitor's browser, with a button to email them to you */
const layer = $('#pins'); let notes = store.get('notes', []), openNote = null;
const tool = on => { document.body.classList.toggle('noting', on); $('#noteTool').setAttribute('aria-pressed', on); $('#moveTool').setAttribute('aria-pressed', !on); };
$('#noteTool').onclick = () => tool(!document.body.classList.contains('noting')); $('#moveTool').onclick = () => tool(false);
addEventListener('keydown', e => {
  if (e.key === 'Escape') { tool(false); closeNote(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey || sheet.open || e.target.closest?.('input,textarea')) return;
  if (e.key.toLowerCase() === 'c') { e.preventDefault(); tool(true); } if (e.key.toLowerCase() === 'v') tool(false);
});
function closeNote() { openNote?.remove(); openNote = null; }
function box(n, html) {
  closeNote(); const d = document.createElement('div'); d.className = 'note'; d.innerHTML = html;
  const half = document.documentElement.clientWidth / 2;
  d.style.left = Math.max(-half + 12, Math.min(n.x + 10, half - 292)) + 'px'; d.style.top = n.y + 10 + 'px';
  layer.append(d); return openNote = d;
}
function drawPins() {
  layer.querySelectorAll('.pin').forEach(p => p.remove());
  notes.forEach((n, i) => {
    const half = document.documentElement.clientWidth / 2, b = document.createElement('button');
    b.className = 'pin'; b.type = 'button'; b.textContent = i + 1; b.setAttribute('aria-label', `Comment ${i + 1}`);
    b.style.left = Math.max(-half + 6, Math.min(n.x, half - 44)) + 'px'; b.style.top = n.y + 'px';
    b.onclick = () => {
      const d = box(n, `<p>${esc(n.text)}</p><div class="row">${S.email ? `<a class="go" href="${mail}?subject=${encodeURIComponent('Comment on your site')}&body=${encodeURIComponent(n.text)}">Email it</a>` : ''}<button type="button">Delete</button></div>`);
      d.querySelector('button').onclick = () => { notes.splice(i, 1); store.set('notes', notes); closeNote(); drawPins(); };
    };
    layer.append(b);
  });
}
$('main').addEventListener('click', e => {
  if (!document.body.classList.contains('noting')) { closeNote(); return; }
  e.preventDefault(); e.stopPropagation();
  const n = { x: e.clientX - document.documentElement.clientWidth / 2, y: e.pageY, text: '' };
  const d = box(n, `<form><textarea aria-label="Your comment" placeholder="Write a comment"></textarea><small>Saved in this browser only. Open the pin to email it.</small><div class="row"><button class="go">Save comment</button><button type="button">Cancel</button></div></form>`);
  const area = d.querySelector('textarea'); area.focus({ preventScroll: true }); tool(false);
  area.onkeydown = ev => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); d.querySelector('form').requestSubmit(); } };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); n.text = area.value.trim(); if (!n.text) return area.focus(); notes.push(n); store.set('notes', notes); closeNote(); drawPins(); };
  d.querySelector('[type=button]').onclick = closeNote;
}, true);
addEventListener('resize', drawPins); drawPins();
})();
