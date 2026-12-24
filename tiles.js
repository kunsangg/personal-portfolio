/* Floating tiles in the intro. Drag one and it springs back, tap one to open its case study. */
(() => {
const hero = document.getElementById('home'), list = window.SITE?.aiTools || [];
const SPOTS = [[20, 23], [49, 16], [80, 27]], PHONE = [[25, 21], [70, 27], [36, 35]];
const made = [];
list.slice(0, 3).forEach((t, i) => {
  const el = document.createElement('div'); el.className = 'tile'; el.style.setProperty('--i', i);
  [['x', SPOTS[i][0]], ['y', SPOTS[i][1]], ['px', PHONE[i][0]], ['py', PHONE[i][1]]].forEach(([k, v]) => el.style.setProperty('--' + k, v + '%'));
  const box = document.createElement('div'); box.className = 'tilebox';
  if (t.logo) { const m = document.createElement('img'); m.src = t.logo; m.alt = ''; m.draggable = false; if (t.rounded) m.style.borderRadius = '8px'; box.append(m) }
  const n = document.createElement('span'); n.textContent = t.name; box.append(n); el.append(box); made.push(el);
  el.addEventListener('pointerdown', e => {
    if (e.button || document.body.classList.contains('noting')) return;
    e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('held'); const x = e.clientX, y = e.clientY; let moved = false;
    el.onpointermove = m => { if (Math.hypot(m.clientX - x, m.clientY - y) > 6) moved = true; el.style.translate = `calc(var(--mid) + ${m.clientX - x}px) calc(var(--mid) + ${m.clientY - y}px)`; el.style.rotate = Math.max(-14, Math.min(14, (m.clientX - x) / 14)) + 'deg' };
    el.onpointerup = el.onpointercancel = u => { if (!moved && u.type === 'pointerup' && t.project) location.hash = '#/' + t.project; el.onpointermove = el.onpointerup = el.onpointercancel = null; el.classList.remove('held'); el.style.translate = el.style.rotate = '' };
  });
});
// Phones: the tiles take their own space above the headline, so they can never land on it or each other.
// Wider screens: they float freely over the intro.
const shelf = document.createElement('div'), phone = matchMedia('(max-width: 760px)'); shelf.className = 'shelf';
const place = () => { if (phone.matches && made.length) { document.querySelector('.headline').before(shelf); shelf.append(...made) } else { shelf.remove(); hero.append(...made) } dispatchEvent(new Event('resize')) };
place(); phone.addEventListener('change', place);
})();
