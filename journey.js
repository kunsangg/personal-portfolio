/* Case studies, and the camera flight that takes you there: pull back to a canvas of every project, glide across, dive in. */
(() => {
const S = window.SITE, P = S.projects, esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const calm = matchMedia('(prefers-reduced-motion: reduce)'), grid = document.getElementById('grid'), main = document.querySelector('main'), dock = document.querySelector('.dock');
const page = document.createElement('article'); page.className = 'case'; page.hidden = true; page.tabIndex = -1;
const world = document.createElement('div'); world.className = 'world'; world.hidden = true; world.setAttribute('aria-hidden', 'true'); world.innerHTML = '<div class="plane"></div>';
document.body.append(page, world);
const plane = world.firstChild, art = p => p.logo ? `<img src="${esc(p.logo)}" alt="" style="width:${esc(p.logoWidth || '50%')}">` : `<b>${esc(p.title)}</b>`;

// where each project sits on the canvas, in canvas units
const SPOTS = [[0, 0], [470, -190], [960, 20], [170, 420], [760, 440]];
const spots = P.map((p, i) => { const [x, y] = SPOTS[i % 5], h = 260, w = i < 3 ? 260 : 390; return { x, y: y + Math.floor(i / 5) * 900, w, h } });
plane.innerHTML = P.map((p, i) => { const s = spots[i]; return `<div class="spot" style="left:${s.x - s.w / 2}px;top:${s.y - s.h / 2}px;width:${s.w}px;height:${s.h}px;background:${esc(p.tile || '#fff')}">${art(p)}<i></i><i></i><i></i><i></i><span>${esc(p.title)}</span></div>` }).join('');
const tiles = [...plane.children];

const ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
let run = 0, now = -1, skip = null;
function look(c) { // c: canvas point at the centre of the screen, and zoom
  plane.style.transform = `translate(${innerWidth / 2 - c.x * c.z}px,${innerHeight / 2 - c.y * c.z}px) scale(${c.z})`; plane.style.setProperty('--line', 1 / c.z);
  const g = 60 * c.z * 2 ** Math.round(Math.log2(.5 / c.z)); world.style.backgroundSize = `${g}px ${g}px`; world.style.backgroundPosition = `${innerWidth / 2 - c.x * c.z}px ${innerHeight / 2 - c.y * c.z}px`;
}
const overview = () => { const L = Math.min(...spots.map(s => s.x - s.w / 2)), R = Math.max(...spots.map(s => s.x + s.w / 2)), T = Math.min(...spots.map(s => s.y - s.h / 2)), B = Math.max(...spots.map(s => s.y + s.h / 2)); return { x: (L + R) / 2, y: (T + B) / 2, z: Math.min(innerWidth * .8 / (R - L), innerHeight * .74 / (B - T)) } };
const fill = i => { const s = spots[i]; return { x: s.x, y: s.y, z: Math.max(innerWidth / s.w, innerHeight / s.h) * 1.04 } };
const near = i => ({ x: spots[i].x, y: spots[i].y, z: Math.min(innerWidth * .46 / spots[i].w, innerHeight * .4 / spots[i].h) });
const onCard = i => { const r = grid.children[i].querySelector('.cover').getBoundingClientRect(), z = r.width / spots[i].w; return { x: spots[i].x + (innerWidth / 2 - r.left - r.width / 2) / z, y: spots[i].y + (innerHeight / 2 - r.top - r.height / 2) / z, z } };
function fly(stops) { // [camera, ms, pause]; zoom changes at a constant rate so it feels like height
  const id = ++run; let cam = stops[0]; look(cam);
  return new Promise(done => {
    let k = 1, from = cam, t0 = performance.now(); skip = () => { if (id === run) { look(stops.at(-1)[0]); run++; skip = null; done() } };
    requestAnimationFrame(function step(t) {
      if (id !== run) return; const [to, ms, wait = 0] = stops[k], a = Math.max(0, Math.min(1, (t - t0) / ms)), e = ease(a);
      cam = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, z: from.z * (to.z / from.z) ** e }; look(cam);
      if (t - t0 >= ms + wait) { from = to; t0 = t; if (++k === stops.length) { skip = null; return done() } }
      requestAnimationFrame(step);
    });
  });
}
const aim = i => tiles.forEach((t, n) => t.classList.toggle('aim', n === i));

function write(i) {
  const p = P[i], c = (window.CASES || {})[p.id] || { facts: [], sections: [['About', p.text]] }, n = (i + 1) % P.length;
  const links = [p.url && ['Visit the site', p.url], p.code && ['View the code', p.code], ...(c.links || [])].filter(Boolean);
  page.innerHTML = `<header class="case-top" style="background:${esc(p.tile || '#fff')}">${art(p)}</header>
  <button class="back" type="button" data-back><svg viewBox="0 0 16 16" width="14" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>All work</button>
  <div class="case-body"><h1 tabindex="-1">${esc(p.title)}</h1><p class="case-lead">${esc(p.text)}</p>${p.award ? `<p class="case-award">${esc(p.award)}</p>` : ''}
  ${links.length ? `<div class="case-links">${links.map((l, k) => `<a class="btn${k ? '' : ' main'}" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}</div>` : ''}
  <dl>${c.facts.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl></div>
  ${p.image ? `<figure><span><i></i><img src="${esc(p.image)}" alt="${esc(p.title)} on screen"></span></figure>` : ''}
  <div class="case-body">${c.sections.map(([h, t]) => `<section><h2>${esc(h)}</h2>${Array.isArray(t) ? `<ul>${t.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(t)}</p>`}</section>`).join('')}</div>
  <button class="next" type="button" data-next="${n}" style="background:${esc(P[n].tile || '#fff')}"><span>Next project<b>${esc(P[n].title)}</b></span>${art(P[n])}</button>`;
}
const title = document.title;
function show(i) { write(i); page.hidden = false; page.scrollTop = 0; now = i; main.inert = true; document.title = `${P[i].title}, ${S.name}`; document.body.classList.add('incase'); page.querySelector('h1').focus({ preventScroll: true }) }
function takeoff() { world.hidden = false; world.getAnimations().forEach(a => a.cancel()); document.body.classList.add('flying') }
async function land() { document.body.classList.remove('flying'); const a = world.animate({ opacity: [1, 0] }, { duration: 260, fill: 'forwards' }); await a.finished.catch(() => {}); if (!document.body.classList.contains('flying')) { world.hidden = true; a.cancel() } }

async function open(i) {
  if (now === i) return;
  if (calm.matches) return show(i);
  const o = overview(), first = now < 0, start = first ? onCard(i) : fill(now), via = first ? (i + (i < 3 ? 1 : -2) + P.length) % P.length : null;
  aim(null); look(start); takeoff(); if (first) world.animate({ backgroundColor: ['transparent', getComputedStyle(document.body).backgroundColor] }, { duration: 420 }); if (!first) page.hidden = true;
  setTimeout(() => aim(i), first ? 820 : 640);
  await fly(first ? [start, [o, 850, 120], [{ ...near(via), z: near(via).z * .62 }, 560], [near(i), 620, 130], [fill(i), 620]] : [start, [o, 760, 90], [near(i), 720, 130], [fill(i), 620]].map((s, k) => k ? s : s));
  show(i); await land();
}
async function close() {
  if (now < 0) return; const i = now; now = -1; main.inert = false; document.title = title;
  const done = () => { page.hidden = true; document.body.classList.remove('incase'); grid.children[i].querySelector('button').focus({ preventScroll: true }) };
  if (calm.matches) return done();
  aim(i); look(fill(i)); takeoff(); done(); await new Promise(r => requestAnimationFrame(r));
  await fly([fill(i), [overview(), 760, 60], [onCard(i), 640]]); aim(null); await land();
}
// one flight at a time: a tap or a Back press mid-flight ends that flight, then goes to wherever the address points
let busy = false, again = false;
async function route() {
  if (busy) { again = true; skip?.(); return }
  busy = true;
  try { do { again = false; const m = location.hash.match(/^#\/(.+)/), i = m ? P.findIndex(p => p.id === m[1]) : -1; await (i >= 0 ? open(i) : close()) } while (again) } finally { busy = false }
}
const go = i => { history.pushState({ inside: true }, '', '#/' + P[i].id); route() };
grid.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !document.body.classList.contains('noting')) go(+b.dataset.i) });
const leave = () => { history.replaceState(null, '', '#grid'); route() };
page.addEventListener('click', e => { if (e.target.closest('[data-back]')) leave(); const n = e.target.closest('[data-next]'); if (n) go(+n.dataset.next) });
addEventListener('popstate', route);
addEventListener('keydown', e => { if (skip && ['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); return skip() } if (e.key === 'Escape' && now >= 0) leave() });
world.addEventListener('click', () => skip?.());
if (/^#\//.test(location.hash)) { const i = P.findIndex(p => '#/' + p.id === location.hash); if (i >= 0) show(i) }
})();
