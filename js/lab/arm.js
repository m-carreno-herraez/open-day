import { O, R, S, TR } from '../state.js';
import { log, logFault } from '../ui/orders.js';
import { alertOff, alertOn, check, setActive } from './status.js';

export const baseFor = x => Math.max(285, Math.min(1158, x + 45));
async function estopCheck(c) { if (check(c, 'brazo')) await estopFlow(c); }
export async function armGo(c, x, y) {
  await estopCheck(c);
  setActive('brazo', 1);
  if (S.gy > TR + 2) await c.tw({ gy:TR }, 380);
  const b = baseFor(x);
  await c.tw({ armBase:b, gx:x }, 450 + Math.abs(b - S.armBase) * 1.3);
  await c.tw({ gy:y }, 420);
}
export async function grab(c, key) { S.hold = key === 'vial' ? 6 : 6.5; await c.tw({ grip:0 }, 200); O[key].on = 1; R.held = key; }
export async function release(c) { if (R.held) { O[R.held].on = 0; R.held = null; } await c.tw({ grip:1 }, 200); }
export async function pickObj(c, key) { await armGo(c, O[key].x, O[key].y - 10); await grab(c, key); await c.tw({ gy:TR }, 420); }
export async function placeObj(c, x, top) { await armGo(c, x, top - 10); await release(c); await c.tw({ gy:TR }, 380); }
export async function armPark(c, x) { const b = baseFor(x); await c.tw({ armBase:b, gx:x, gy:TR }, 450 + Math.abs(b - S.armBase) * 1.1); setActive('brazo', 0); }

async function estopFlow(c) {
  if (c.quiet) S.estop = 1;
  logFault('brazo', 'parada de emergencia pulsada');
  alertOn('brazo', c);
  await c.say('Alguien ha pulsado la parada de emergencia del brazo. Por seguridad, no puedo moverlo.');
  await c.say('Tiene que liberarla una persona: las paradas de seguridad siempre mandan sobre mí.');
  await c.human([{ icon:'🔓', label:'Liberar la parada de emergencia', kind:'primary' }]);
  S.estop = 0;
  log('visitante', 'brazo', 'parada de emergencia liberada', 'human');
  alertOff('brazo', c);
  await c.say('Gracias. Compruebo que el brazo está en buen estado y continúo.');
  await c.send('brazo', 'comprobar posición y continuar');
}
