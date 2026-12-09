import { NS } from './util.js';
import { R } from './state.js';
import { E, cables } from './dom.js';

export const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
export function tween(obj, to, dur, group) {
  return new Promise(res => {
    const from = {};
    for (const k in to) from[k] = obj[k];
    R.tweens.push({ obj, from, to, dur:Math.max(1, dur), t0:performance.now(), res, group });
  });
}
export const pulses = [];
export function pulse(dev, back) {
  const path = cables[dev];
  if (!path) return;
  const c = document.createElementNS(NS, 'circle');
  c.setAttribute('r', '5'); c.setAttribute('cx', '800'); c.setAttribute('cy', '108');
  c.setAttribute('class', back ? 'pulse back' : 'pulse');
  E.pulses.appendChild(c);
  const o = { p:0 };
  pulses.push({ c, dev, o, back, t0:performance.now() });
  path.classList.add('hot');
  tween(o, { p:1 }, 650, 'fx').then(() => setTimeout(() => path.classList.remove('hot'), 160));
}

const L1 = 86, L2 = 80;
export const SH = 600;
export function ik(sx, sy, tx, ty) {
  const dx = tx - sx, dy = ty - sy;
  let d = Math.hypot(dx, dy);
  d = Math.max(Math.abs(L1 - L2) + 1, Math.min(L1 + L2 - .5, d));
  const a = Math.atan2(dy, dx);
  const b = Math.acos(Math.max(-1, Math.min(1, (L1*L1 + d*d - L2*L2) / (2*L1*d))));
  const e1 = { x:sx + L1*Math.cos(a - b), y:sy + L1*Math.sin(a - b) };
  const e2 = { x:sx + L1*Math.cos(a + b), y:sy + L1*Math.sin(a + b) };
  return e1.y < e2.y ? e1 : e2;
}
