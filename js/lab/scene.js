import { DEF, DEFO, O, R, S } from '../state.js';
import { cables, fsvg, svg } from '../dom.js';
import { pulses } from '../anim.js';
import { setLims } from '../ui/chat.js';
import { refreshCard } from '../ui/info.js';

function resetScene() {
  Object.assign(S, DEF());
  const d = DEFO();
  for (const k in d) Object.assign(O[k], d[k]);
  R.held = null;
  pulses.forEach(p => p.c.remove()); pulses.length = 0;
  R.tweens = R.tweens.filter(t => t.group === 'cam');
  R.active = {}; R.alerts = {}; R.armed = {}; R.done = {}; R.running = false; R.everRan = false;
  document.querySelectorAll('#lab .alert').forEach(e => e.classList.remove('alert'));
  document.querySelectorAll('#lab .led').forEach(l => l.setAttribute('class', 'led'));
  Object.values(cables).forEach(p => p.classList.remove('hot'));
  setLims('Pendiente', 'st-wait');
  refreshCard();
}
export async function fadeReset(c) {
  svg.classList.add('fade'); fsvg.classList.add('fade');
  await c.wait(380);
  resetScene();
  svg.classList.remove('fade'); fsvg.classList.remove('fade');
  await c.wait(380);
}
