/* The hand: while you scroll through the projects with a mouse, it grabs the page and pulls it along. */
(() => {
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const finger = (x, y, n) => `<rect class="f" style="--n:${n}" x="${x}" y="${y}" width="9.4" height="32" rx="4.7"/>`;
const shape = `<rect class="thumb" x="9" y="22" width="11" height="32" rx="5.5"/>${finger(13, 8, 0)}${finger(22.6, 3, 1)}${finger(32.2, 5, 2)}${finger(41.8, 11, 3)}<path d="M13 32h38.2v14q0 16-16 16H29Q13 62 13 46z"/>`;
const shine = (x, y, n) => `<rect class="f" style="--n:${n}" x="${x}" y="${y}" width="2.6" height="9" rx="1.3"/>`;
const hand = document.createElement('div');
hand.className = 'hand'; hand.setAttribute('aria-hidden', 'true');
// gel: a pale rim so it shows on any colour, a lit body, then highlights that ride on each finger
hand.innerHTML = `<svg viewBox="-4 -2 68 70" width="38"><defs>
  <linearGradient id="gel" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="44" y2="64"><stop style="stop-color:var(--accent-hi)"/><stop offset=".4" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent-lo)"/></linearGradient>
  <radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="38" cy="54" r="20"><stop style="stop-color:var(--accent-hi)" stop-opacity=".95"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></radialGradient></defs>
  <g class="rim">${shape}</g><g class="skin">${shape}</g><ellipse cx="33" cy="49" rx="17" ry="12" fill="url(#glow)"/>
  <g class="shine">${shine(15.4, 11, 0)}${shine(25, 6, 1)}${shine(34.6, 8, 2)}${shine(44.2, 14, 3)}<path d="M18 38q-.5 9 4 14" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g></svg>`;
document.body.append(hand);

const STROKE = 260;  // pixels scrolled per pull
const REACH = 66;    // how far the hand travels each way
let x = null, y = 0, last = scrollY, phase = 0, dir = 1, off = 0, timer = 0, raf = 0, shown = false;

addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { x = e.clientX; y = e.clientY } else x = null }, { passive: true });
addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') x = null; hide() }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { x = null; hide() });

// only while the projects fill most of the screen
const work = document.getElementById('work');
const overWork = () => { const r = work.getBoundingClientRect(); return r.top < innerHeight * .25 && r.bottom > innerHeight * .6 };

function hide() { shown = false; hand.classList.remove('on', 'grip'); document.body.classList.remove('handling') }

addEventListener('scroll', () => {
  const d = scrollY - last; last = scrollY;
  const c = document.body.classList;
  if (!d || x === null || calm.matches || c.contains('noting') || document.documentElement.classList.contains('framing') || document.body.matches('.incase,.flying')) return;
  if (!overWork()) { if (shown) { clearTimeout(timer); hide() } return }
  if (Math.sign(d) !== dir) { dir = Math.sign(d); phase = 0 }
  if (!shown) { shown = true; phase = 0; off = 0; hand.classList.add('on'); c.add('handling') }
  phase = (phase + Math.min(Math.abs(d), 90) / STROKE) % 1;
  clearTimeout(timer); timer = setTimeout(hide, 260);
  if (!raf) raf = requestAnimationFrame(draw);
}, { passive: true });

function draw() {
  raf = 0;
  // first two thirds: closed and pulling with the page. last third: open, lifted, reaching back
  const pull = phase < .66, t = pull ? phase / .66 : (phase - .66) / .34, s = t * t * (3 - 2 * t);
  const want = shown ? dir * REACH * (pull ? 1 - 2 * t : 2 * s - 1) : 0;
  off += (want - off) * .4;
  hand.classList.toggle('grip', shown && pull);
  hand.style.transform = `translate(${x ?? -99}px,${y + off}px) rotate(${off * -.34}deg)`;
  if (shown || Math.abs(off) > .5) raf = requestAnimationFrame(draw);
}
})();
