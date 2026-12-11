import { $ } from '../util.js';
import { O, R, S } from '../state.js';
import { tween } from '../anim.js';
import { setStatus } from '../ui/chat.js';
import { refreshCard } from '../ui/info.js';

export const FAULTS = {
  entrada:{ label:'Tapar el código de barras', pre:true, apply(){ S.patch = 1; } },
  balanza:{ label:'Abrir la puerta de la urna', pre:true, apply(){ tween(S, { balDoor:1 }, 450, 'fx'); } },
  pipeteador:{ label:'Quitarle la punta a la pipeta', pre:false, apply(){} },
  ultrasonidos:{ label:'Vaciar parte del agua del baño', pre:true, apply(){ tween(S, { water:0 }, 900, 'fx'); } },
  centrifuga:{ label:'Quitar el tubo de contrapeso', pre:true, apply(){ tween(O.cw, { x:1047, y:600 }, 700, 'fx'); } },
  hplc:{ label:'Meter aire en la bomba', pre:true, apply(){ S.air = 1; } },
  brazo:{ label:'Pulsar la parada de emergencia', pre:false, apply(){ S.estop = 1; } }
};

function setLed(dev) {
  const l = $('led-' + dev);
  if (!l) return;
  l.setAttribute('class', 'led' + (R.alerts[dev] ? ' err' : R.active[dev] ? ' on' : ''));
}
export function setActive(dev, on) { R.active[dev] = !!on; setLed(dev); refreshCard(); }
export function markDone(dev) { R.done[dev] = true; refreshCard(); }
export function alertOn(dev, c) {
  R.alerts[dev] = true; setLed(dev);
  const g = $('d-' + dev); if (g) g.classList.add('alert');
  if (!c.quiet) setStatus('Resolviendo un fallo', 'warn');
  refreshCard();
}
export function alertOff(dev, c) {
  R.alerts[dev] = false; setLed(dev);
  const g = $('d-' + dev); if (g) g.classList.remove('alert');
  if (!c.quiet) setStatus('Trabajando', 'work');
  refreshCard();
}
export function check(c, dev) {
  if (c.quiet) {
    if (dev === R.attractFault && !R.attractUsed) { R.attractUsed = true; if (!FAULTS[dev].pre) FAULTS[dev].apply(); return true; }
    return false;
  }
  if (R.armed[dev]) { R.armed[dev] = false; refreshCard(); return true; }
  return false;
}
