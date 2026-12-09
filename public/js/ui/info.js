import { INFO } from '../content.js';
import { R, S, SHH, SW, cam, homeCam, winRatio } from '../state.js';
import { E } from '../dom.js';
import { tween } from '../anim.js';
import { touch } from '../idle.js';
import { log } from './orders.js';
import { FAULTS } from '../lab/status.js';

function zoomTo(b) {
  const [x, y, w, h] = b;
  const ratio = winRatio();
  let W = w * 1.6, H = h * 1.6;
  if (W / H > ratio) H = W / ratio; else W = H * ratio;
  if (H > SHH) { H = SHH; W = H * ratio; }
  if (W > SW) { W = SW; H = W / ratio; }
  const X = Math.max(0, Math.min(SW - W, x + w / 2 - W / 2));
  const Y = Math.max(0, Math.min(SHH - H, y + h / 2 - H / 2 + H * .14));
  R.tweens = R.tweens.filter(t => t.group !== 'cam');
  tween(cam, { x:X, y:Y, w:W, h:H }, 750, 'cam');
}
function statusOf(k) {
  if (INFO[k] && INFO[k].decor) return ['No participa en este análisis', ''];
  if (R.alerts[k]) return ['Fallo detectado', 'err'];
  if (R.active[k]) return ['Trabajando', 'work'];
  if (R.done[k] && R.running) return ['Ha terminado su parte', 'ok'];
  if (R.running) return ['Esperando su turno', ''];
  return ['En espera', ''];
}
export function refreshCard() {
  if (!R.infoKey) return;
  const k = R.infoKey;
  const [st, sk] = statusOf(k);
  E.infoSt.textContent = st; E.infoS.dataset.k = sk;
  const f = FAULTS[k];
  if (!f || R.mode !== 'session') { E.infoFault.hidden = true; E.infoFm.hidden = true; return; }
  E.infoFault.hidden = false;
  E.infoFaultL.textContent = f.label;
  let msg = '';
  if (!R.running) msg = R.everRan ? 'El análisis ya ha terminado.' : 'Inicia el protocolo para poder provocar fallos.';
  else if (R.armed[k]) msg = 'Fallo provocado. Fíjate en cómo reacciona el agente.';
  else if (R.done[k]) msg = 'Este equipo ya ha terminado su parte en este análisis.';
  else if (R.alerts[k]) msg = 'El agente está resolviendo un fallo en este equipo.';
  E.infoFault.disabled = !!msg;
  E.infoFm.hidden = !msg; E.infoFm.textContent = msg;
}
export function openInfo(key) {
  const inf = INFO[key];
  if (!inf) return;
  R.infoKey = key;
  E.infoT.textContent = inf.t;
  E.infoD.textContent = inf.d;
  E.infoM.hidden = inf.mhs === false;
  E.info.hidden = false;
  refreshCard();
  if (!inf.nozoom) zoomTo(key === 'brazo' ? [S.armBase - 130, 430, 260, 220] : inf.box);
  clearTimeout(R.infoTimer);
  R.infoTimer = setTimeout(() => closeInfo(), 20000);
}
export function closeInfo(instant) {
  clearTimeout(R.infoTimer);
  R.infoKey = null;
  E.info.hidden = true;
  R.tweens = R.tweens.filter(t => t.group !== 'cam');
  if (instant) Object.assign(cam, homeCam());
  else tween(cam, homeCam(), 650, 'cam');
}
E.infoFault.addEventListener('click', e => {
  e.stopPropagation(); touch();
  const k = R.infoKey;
  if (!k || !R.running || R.done[k] || R.armed[k] || R.alerts[k]) return;
  R.armed[k] = true;
  FAULTS[k].apply();
  log('visitante', k, 'fallo provocado: ' + FAULTS[k].label.toLowerCase(), 'human');
  refreshCard();
  clearTimeout(R.infoTimer);
  R.infoTimer = setTimeout(() => closeInfo(), 9000);
});
E.infoBack.addEventListener('click', e => { e.stopPropagation(); touch(); closeInfo(); });
E.info.addEventListener('click', e => { e.stopPropagation(); touch(); });
