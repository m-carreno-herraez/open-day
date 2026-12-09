import { O, S, TR } from '../state.js';
import { log, logFault } from '../ui/orders.js';
import { alertOff, alertOn, check, markDone, setActive } from './status.js';
import { armGo, armPark, baseFor, grab, pickObj, placeObj, release } from './arm.js';

export async function scanCode(c) {
  await c.send('entrada', 'leer el código de barras');
  await c.tw({ laser:1 }, 200);
  if (check(c, 'entrada')) {
    S.patch = 1;
    await c.wait(800); await c.tw({ laser:0 }, 150);
    logFault('entrada', 'código de barras no legible');
    alertOn('entrada', c);
    await c.say('No puedo leer la etiqueta del tubo: algo tapa el código de barras.');
    await c.say('Le pido al brazo que gire el tubo para leer el código por el otro lado.');
    await c.send('brazo', 'girar el tubo 180°');
    await armGo(c, O.tube.x, O.tube.y - 10);
    await grab(c, 'tube');
    await c.tw({ gy:O.tube.y - 24 }, 300);
    await c.tw({ flip:1 }, 700, O.tube);
    S.patch = 0; O.tube.flip = 0;
    await c.tw({ gy:578 }, 300);
    await release(c);
    await c.tw({ gy:TR }, 350);
    alertOff('entrada', c);
    await c.tw({ laser:1 }, 200);
  }
  await c.wait(700);
  await c.tw({ laser:0 }, 150);
  log('entrada', 'agente', 'código leído: PCM-26-041', 'reply');
}
export async function weigh(c) {
  setActive('balanza', 1);
  await c.send('balanza', 'pesar la muestra');
  if (check(c, 'balanza')) {
    S.balDoor = Math.max(S.balDoor, 1);
    S.balJitter = 1;
    await c.wait(1700);
    logFault('balanza', 'lectura inestable');
    alertOn('balanza', c);
    await c.say('La lectura de la balanza no se estabiliza: la puerta de la urna está abierta y las corrientes de aire alteran la pesada.');
    await c.say('Pido al brazo que la cierre y vuelvo a pesar.');
    await c.send('brazo', 'cerrar la puerta de la balanza');
    await armGo(c, 362, 556);
    await c.tw({ gx:412, armBase:baseFor(412), balDoor:0 }, 800);
    await c.tw({ gy:TR }, 380);
    await armPark(c, 560);
    S.balJitter = 0;
    alertOff('balanza', c);
    await c.send('balanza', 'pesar la muestra');
  }
  markDone('balanza');
  S.balRead = 0;
  await c.tw({ balRead:1 }, 1400);
  await c.wait(350);
  log('balanza', 'agente', 'peso estable: 0,6215 g', 'reply');
  setActive('balanza', 0);
}
export async function getTip(c, last) {
  const i = S.tipsLeft - 1, x = 517 + 6 * i;
  await c.send('pipeteador', 'coger una punta nueva');
  await c.tw({ pipX:x }, 600);
  await c.tw({ headY:604 }, 380);
  S.tipsLeft = i; S.hasTip = 1;
  const f = check(c, 'pipeteador');
  if (last && !f) markDone('pipeteador');
  if (f) {
    await c.tw({ headY:560 }, 260);
    S.hasTip = 0; S.fallen = 1; S.fallX = S.pipX; S.fallY = S.headY; S.fallRot = 0;
    await c.tw({ fallY:618, fallX:S.pipX + 34, fallRot:84 }, 450);
    logFault('pipeteador', 'sin punta: el sensor de presión no responde');
    alertOn('pipeteador', c);
    await c.say('La pipeta se ha quedado sin punta. Lo he notado porque el sensor de presión ha dejado de responder.');
    await c.say('No sigo sin punta, porque contaminaría la muestra. Cojo otra y continúo.');
    await c.wait(c.quiet ? 900 : 0);
    alertOff('pipeteador', c);
    await getTip(c, last);
    return;
  }
  await c.tw({ headY:470 }, 380);
}
export async function ejectTip(c) {
  await c.send('pipeteador', 'desechar la punta');
  await c.tw({ pipX:745 }, 500);
  await c.tw({ headY:598 }, 300);
  S.hasTip = 0; S.tipFill = 0;
  await c.tw({ headY:470, pipX:540 }, 650);
}
export async function sonicate(c) {
  setActive('ultrasonidos', 1);
  if (check(c, 'ultrasonidos')) {
    S.water = Math.min(S.water, 0);
    logFault('ultrasonidos', 'nivel de agua bajo');
    alertOn('ultrasonidos', c);
    await c.say('El sensor del baño marca poca agua. Así las vibraciones no llegarían bien a la muestra.');
    await c.say('Activo el rellenado automático antes de empezar.');
    await c.send('ultrasonidos', 'rellenar el baño');
    await c.tw({ water:1 }, 1600);
    alertOff('ultrasonidos', c);
  }
  markDone('ultrasonidos');
  await c.send('ultrasonidos', 'sonicar durante 5 minutos');
  S.usT = 300; S.ripple = 1;
  await c.tw({ usT:0 }, 3200);
  S.ripple = 0;
  log('ultrasonidos', 'agente', 'muestra disuelta', 'reply');
  setActive('ultrasonidos', 0);
  S.usT = 300;
}
export async function spin(c) {
  setActive('centrifuga', 1);
  await c.send('centrifuga', 'centrifugar a 4000 rpm durante 5 minutos');
  await c.tw({ spin:1 }, 1200);
  if (check(c, 'centrifuga')) {
    if (O.cw.x < 1040) { O.cw.x = 1047; O.cw.y = 600; }
    await c.tw({ shake:1 }, 300);
    logFault('centrifuga', 'vibración por desequilibrio');
    alertOn('centrifuga', c);
    await c.say('La centrífuga vibra demasiado: el rotor está desequilibrado porque falta el tubo de contrapeso.');
    await c.say('La paro, el brazo coloca el contrapeso y vuelvo a empezar.');
    await c.send('centrifuga', 'parada');
    await c.tw({ spin:0, shake:0 }, 1100);
    await c.send('centrifuga', 'abrir la tapa');
    await c.tw({ lid:1 }, 600);
    await c.send('brazo', 'colocar el tubo de contrapeso');
    await pickObj(c, 'cw');
    await placeObj(c, 985, 566);
    await armPark(c, 880);
    await c.send('centrifuga', 'cerrar la tapa');
    await c.tw({ lid:0 }, 600);
    alertOff('centrifuga', c);
    await c.send('centrifuga', 'centrifugar a 4000 rpm durante 5 minutos');
    await c.tw({ spin:1 }, 1200);
  }
  markDone('centrifuga');
  await c.wait(1900);
  O.tube.cloud = .1; O.tube.sed = 1;
  await c.tw({ spin:0 }, 1200);
  log('centrifuga', 'agente', 'separación completada', 'reply');
  setActive('centrifuga', 0);
}
export async function inject(c) {
  setActive('hplc', 1);
  S.pump = 1;
  await c.send('hplc', 'inyectar 10 µL del vial');
  if (check(c, 'hplc')) {
    S.air = 1;
    S.chrom = 0; S.noise = 1;
    await c.tw({ chrom:.5 }, 1700);
    logFault('hplc', 'presión inestable en la bomba');
    alertOn('hplc', c);
    await c.say('La presión de la bomba oscila y la línea base sale llena de picos: ha entrado aire en el sistema.');
    await c.say('Purgo la bomba, espero a que la presión se estabilice y repito la inyección.');
    await c.send('hplc', 'purgar la bomba');
    await c.wait(1600);
    S.air = 0;
    await c.tw({ chrom:0 }, 400);
    S.noise = 0;
    alertOff('hplc', c);
    await c.send('hplc', 'inyectar 10 µL del vial');
  }
  markDone('hplc');
  S.chrom = 0; S.noise = 0;
  await c.tw({ chrom:1 }, 3400);
  log('hplc', 'agente', 'pico de paracetamol a 3,4 min', 'reply');
  setActive('hplc', 0);
}
