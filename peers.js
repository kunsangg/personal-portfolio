/* Collaborator cursors: they wander the page, select things and comment. Names come from content.js. */
(() => {
const list = window.SITE?.peers || [], calm = matchMedia('(prefers-reduced-motion: reduce)');
if (!list.length || calm.matches) return;
const COLORS = ['#c2512f', '#3f6f5a', '#5a5f8c', '#8a6a1f'], rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const layer = document.createElement('div'); layer.className = 'peers'; layer.setAttribute('aria-hidden', 'true'); document.body.append(layer);
const peers = list.slice(0, innerWidth < 760 ? 1 : 4).map((p, i) => {
  const c = document.createElement('div'), b = document.createElement('div'); c.className = 'peer'; b.className = 'pick';
  c.style.setProperty('--c', COLORS[i % 4]); b.style.setProperty('--c', COLORS[i % 4]);
  c.innerHTML = '<svg viewBox="0 0 22 24" width="20"><path d="M3.6 2.2 19 10.4q1.7 1-.2 1.7l-6.3 1.9-3.3 6.2q-1 1.7-1.7-.2L1.7 4q-.4-2.5 1.9-1.8z" fill="var(--c)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><span><b></b><em></em></span>';
  c.querySelector('b').textContent = p.name; b.innerHTML = '<i></i><i></i><i></i><i></i>'; layer.append(b, c);
  return { c, b, em: c.querySelector('em'), says: p.says || [], x: innerWidth * rnd(.2, .8), y: innerHeight + 60, from: null, to: null, el: null, t0: 0, ms: 1, wait: performance.now() + 1800 + i * 900, i };
});
// word boxes carry extra line height, so trim them to the letters
const rect = e => { const r = e.getBoundingClientRect(), c = e.classList.contains('w') ? r.height * .15 : 0; return { left: r.left, right: r.right, top: r.top + c, bottom: r.bottom - c, width: r.width, height: r.height - 2 * c } };
const inView = r => r.width && r.top > 40 && r.bottom < innerHeight - 70 && r.left >= 0 && r.right <= innerWidth;
function targets() {
  const taken = peers.map(p => p.el);
  return [...document.querySelectorAll('.headline .w, .lead, .card .meta b, .card .cover, .about h2 .w, .job, .tools li')].filter(e => !taken.includes(e) && !(e.closest('.hero') && e.closest('.hero').dataset.gone) && inView(rect(e)));
}
function next(p, now) {
  p.b.classList.remove('on'); p.em.textContent = ''; p.c.classList.remove('talk');
  const t = Math.random() < .62 ? targets() : []; p.el = t.length ? pick(t) : null;
  p.free = [rnd(20, innerWidth - 130), innerHeight * rnd(.14, .8)]; p.from = [p.x, p.y]; p.t0 = now; p.bend = rnd(-70, 70);
  const g = goal(p); p.ms = Math.max(700, Math.min(2300, Math.hypot(g[0] - p.x, g[1] - p.y) * 2.6)); p.moving = true;
}
function goal(p) { if (!p.el) return p.free; const r = rect(p.el); return [Math.min(r.right + 5, innerWidth - 130), r.bottom + 5] }
let mx = -999, my = -999; addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY }, { passive: true });
(function tick(now) {
  requestAnimationFrame(tick);
  const off = document.body.matches('.incase,.flying') || document.body.classList.contains('noting'); layer.classList.toggle('off', !!off); if (off) return;
  for (const p of peers) {
    if (p.el && !p.el.isConnected) { p.el = null; p.free = [p.x, p.y]; p.b.classList.remove('on') }
    if (p.moving) {
      const t = Math.min(1, (now - p.t0) / p.ms), k = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2, g = goal(p), arc = Math.sin(k * Math.PI) * p.bend;
      p.x = p.from[0] + (g[0] - p.from[0]) * k; p.y = p.from[1] + (g[1] - p.from[1]) * k + arc;
      if (t === 1) {
        p.moving = false; p.wait = now + (p.el ? rnd(1700, 3000) : rnd(500, 1500));
        if (p.el) { p.b.classList.add('on'); p.c.classList.add('tap'); setTimeout(() => p.c.classList.remove('tap'), 180); if (p.says.length && Math.random() < .5) { p.em.textContent = pick(p.says); p.c.classList.add('talk') } }
      }
    } else {
      if (p.el) { [p.x, p.y] = goal(p); if (!inView(rect(p.el))) p.wait = 0 }
      if (now > p.wait) next(p, now);
    }
    if (p.el && p.b.classList.contains('on')) { const r = rect(p.el); p.b.style.cssText += `;left:${r.left - 5}px;top:${r.top - 5}px;width:${r.width + 10}px;height:${r.height + 10}px` }
    // they politely step aside when your own cursor gets close
    const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy) || 1, push = Math.max(0, 80 - d) * .6; p.px = (p.px || 0) + (dx / d * push - (p.px || 0)) * .12; p.py = (p.py || 0) + (dy / d * push - (p.py || 0)) * .12;
    p.c.style.transform = `translate(${p.x + p.px + Math.sin(now / 900 + p.i * 2) * 2}px,${p.y + p.py + Math.cos(now / 1100 + p.i) * 2}px)`;
  }
})(performance.now());
})();
