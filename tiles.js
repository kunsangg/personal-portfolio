/* AI tool tiles: they float in the intro. Drag one and it springs back. */
(() => {
const hero = document.getElementById('home'), list = window.SITE?.aiTools || [];
const SPOTS = [[20, 25], [49, 18], [79, 34]], PHONE = [[25, 21], [70, 27], [36, 35]];
list.slice(0, 3).forEach((t, i) => {
  const el = document.createElement('div'); el.className = 'tile'; el.style.setProperty('--i', i);
  [['x', SPOTS[i][0]], ['y', SPOTS[i][1]], ['px', PHONE[i][0]], ['py', PHONE[i][1]]].forEach(([k, v]) => el.style.setProperty('--' + k, v + '%'));
  const box = document.createElement('div'); box.className = 'tilebox';
  if (t.logo) { const m = document.createElement('img'); m.src = t.logo; m.alt = ''; m.draggable = false; if (t.rounded) m.style.borderRadius = '8px'; box.append(m) }
  const n = document.createElement('span'); n.textContent = t.name; box.append(n); el.append(box); hero.append(el);
  el.addEventListener('pointerdown', e => {
    if (e.button || document.body.classList.contains('noting')) return;
    e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('held'); const x = e.clientX, y = e.clientY;
    el.onpointermove = m => { el.style.translate = `calc(-50% + ${m.clientX - x}px) calc(-50% + ${m.clientY - y}px)`; el.style.rotate = Math.max(-14, Math.min(14, (m.clientX - x) / 14)) + 'deg' };
    el.onpointerup = el.onpointercancel = () => { el.onpointermove = el.onpointerup = el.onpointercancel = null; el.classList.remove('held'); el.style.translate = el.style.rotate = '' };
  });
});
})();
