import confetti from 'canvas-confetti';
import { smallHeart } from './characters.js';

const COLORS = ['#FFD6E0', '#FFC9A8', '#E4D9FF', '#FF8FA3', '#FFE59A', '#A8E0C8', '#FF6B8B'];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let heartShape;
function hearts() {
  if (heartShape !== undefined) return heartShape;
  try {
    heartShape = confetti.shapeFromPath({ path: 'M 0 7 C -13 -2 -11 -13 0 -6 C 11 -13 13 -2 0 7 Z' });
  } catch {
    heartShape = null;
  }
  return heartShape;
}

function originOf(el) {
  if (!el) return { x: 0.5, y: 0.5 };
  const r = el.getBoundingClientRect();
  return { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight };
}

/** Small confetti pop from an element. */
export function burst(el) {
  confetti({
    particleCount: reduced() ? 25 : 90,
    spread: 75,
    startVelocity: reduced() ? 18 : 38,
    gravity: reduced() ? 1.4 : 1,
    origin: originOf(el),
    colors: COLORS,
    scalar: 0.95,
    zIndex: 60,
  });
}

/** Big celebration: confetti from both sides plus hearts. */
export function celebrate() {
  const h = hearts();
  if (reduced()) {
    confetti({ particleCount: 60, spread: 90, startVelocity: 25, origin: { y: 0.6 }, colors: COLORS, zIndex: 60 });
    return;
  }
  const base = { colors: COLORS, zIndex: 60, ticks: 260 };
  confetti({ ...base, particleCount: 140, spread: 100, startVelocity: 45, origin: { y: 0.65 } });
  const end = Date.now() + 1600;
  (function frame() {
    confetti({ ...base, particleCount: 4, angle: 60, spread: 60, origin: { x: 0, y: 0.75 } });
    confetti({ ...base, particleCount: 4, angle: 120, spread: 60, origin: { x: 1, y: 0.75 } });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  if (h) {
    setTimeout(() => {
      confetti({ ...base, shapes: [h], colors: ['#FF6B8B', '#FF8FA3', '#FFB3C6'], particleCount: 40, scalar: 2, spread: 120, startVelocity: 35, origin: { y: 0.5 } });
    }, 500);
  }
}

/** DOM hearts that float up from an element (used in the final hug). */
export function floatHearts(el, n = 10) {
  const r = el.getBoundingClientRect();
  const fills = ['#FF6B8B', '#FF8FA3', '#FFB3C6', '#E4D9FF'];
  for (let i = 0; i < n; i++) {
    const h = document.createElement('div');
    h.className = 'float-heart';
    h.innerHTML = smallHeart(fills[i % fills.length]);
    const size = 18 + Math.random() * 22;
    h.style.cssText = `left:${r.left + r.width * (0.2 + Math.random() * 0.6)}px;top:${r.top + r.height * 0.45}px;width:${size}px;height:${size}px;--dx:${(Math.random() - 0.5) * 120}px;--rot:${(Math.random() - 0.5) * 50}deg;animation-delay:${i * 0.18}s`;
    document.body.appendChild(h);
    h.addEventListener('animationend', () => h.remove());
  }
}

/** Little "poof" cloud at a point (No button disappearing). */
export function poof(x, y) {
  for (let i = 0; i < 9; i++) {
    const p = document.createElement('div');
    p.className = 'puff';
    const a = (i / 9) * Math.PI * 2;
    p.style.cssText = `left:${x}px;top:${y}px;--tx:${Math.cos(a) * 46}px;--ty:${Math.sin(a) * 46}px`;
    document.body.appendChild(p);
    p.addEventListener('animationend', () => p.remove());
  }
}
