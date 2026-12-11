import { O, R } from '../state.js';
import { setLims } from '../ui/chat.js';
import { refreshCard } from '../ui/info.js';
import { FAULTS, markDone, setActive } from '../lab/status.js';
import { armPark, pickObj, placeObj } from '../lab/arm.js';
import { ejectTip, getTip, inject, scanCode, sonicate, spin, weigh } from '../lab/routines.js';

export async function runSeq(c) {
  R.armed = {}; R.done = {};
  R.attractUsed = false;
  R.attractFault = null;
  if (c.quiet && Math.random() < .7) {
    const ks = Object.keys(FAULTS);
    R.attractFault = ks[Math.floor(Math.random() * ks.length)];
    if (FAULTS[R.attractFault].pre) FAULTS[R.attractFault].apply();
  }
  R.running = true; R.everRan = true; refreshCard();

  setActive('lims', 1);
  await Promise.all([c.say('Leo la orden de trabajo en el LIMS.'), c.send('lims', 'leer la orden PCM-26-041')]);
  setLims('En análisis', 'st-work');
  setActive('lims', 0);

  setActive('entrada', 1);
  await c.send('entrada', 'entregar la muestra del lote PCM-26-041');
  await Promise.all([c.say('La estación de entrada entrega el tubo con los comprimidos ya triturados.'), c.tw({ y:588, op:1 }, 1200, O.tube)]);
  await scanCode(c);
  markDone('entrada');
  setActive('entrada', 0);

  await Promise.all([c.say('El brazo lo lleva a la balanza para pesar la muestra.'), (async () => {
    await c.send('brazo', 'llevar el tubo a la balanza');
    await pickObj(c, 'tube');
    await c.send('balanza', 'abrir la puerta superior');
    await c.tw({ balTop:1 }, 500);
    await placeObj(c, 420, 566);
    await armPark(c, 560);
    await c.send('balanza', 'cerrar la puerta superior');
    await c.tw({ balTop:0 }, 500);
  })()]);
  await weigh(c);

  await Promise.all([c.say('Ahora el robot de pipeteo añade el disolvente.'), (async () => {
    await c.send('balanza', 'abrir la puerta superior');
    await c.tw({ balTop:1 }, 500);
    await c.send('brazo', 'llevar el tubo al robot de pipeteo');
    await pickObj(c, 'tube');
    await c.tw({ balTop:0 }, 400);
    await placeObj(c, 650, 586);
    await armPark(c, 820);
  })()]);
  setActive('pipeteador', 1);
  await getTip(c, false);
  await c.send('pipeteador', 'aspirar 1 mL de disolvente');
  await c.tw({ pipX:591 }, 500);
  await c.tw({ headY:612 }, 350);
  await c.tw({ tipFill:1, trough:.85 }, 600);
  await c.tw({ headY:470 }, 350);
  await c.send('pipeteador', 'dispensar en el tubo de muestra');
  await c.tw({ pipX:650 }, 500);
  await c.tw({ headY:584 }, 350);
  await Promise.all([c.tw({ tipFill:0 }, 900), c.tw({ liq:.7, cloud:1, powder:0 }, 900, O.tube)]);
  await c.tw({ headY:470 }, 350);
  await ejectTip(c);
  setActive('pipeteador', 0);

  await Promise.all([c.say('Al baño de ultrasonidos, para que el paracetamol se disuelva bien. Son 5 minutos; aquí lo verás acelerado.'), (async () => {
    await c.send('brazo', 'llevar el tubo al baño de ultrasonidos');
    await pickObj(c, 'tube');
    await placeObj(c, 837, 590);
    await armPark(c, 760);
  })()]);
  await sonicate(c);

  await Promise.all([c.say('Después, a la centrífuga, para separar los restos sólidos del comprimido.'), (async () => {
    await c.send('centrifuga', 'abrir la tapa');
    await c.tw({ lid:1 }, 600);
    await c.send('brazo', 'llevar el tubo a la centrífuga');
    await pickObj(c, 'tube');
    await placeObj(c, 955, 566);
    await armPark(c, 880);
    await c.send('centrifuga', 'cerrar la tapa');
    await c.tw({ lid:0 }, 600);
  })()]);
  await spin(c);

  await Promise.all([c.say('El robot de pipeteo toma el líquido limpio y prepara el vial para el HPLC.'), (async () => {
    await c.send('centrifuga', 'abrir la tapa');
    await c.tw({ lid:1 }, 600);
    await c.send('brazo', 'devolver el tubo al robot de pipeteo');
    await pickObj(c, 'tube');
    await c.send('centrifuga', 'cerrar la tapa');
    await Promise.all([c.tw({ lid:0 }, 600), placeObj(c, 650, 586)]);
    await armPark(c, 820);
  })()]);
  setActive('pipeteador', 1);
  await getTip(c, true);
  await c.send('pipeteador', 'tomar 200 µL del líquido limpio');
  await c.tw({ pipX:650 }, 500);
  await c.tw({ headY:592 }, 350);
  await Promise.all([c.tw({ tipFill:1 }, 700), c.tw({ liq:.45 }, 700, O.tube)]);
  await c.tw({ headY:470 }, 350);
  await c.send('pipeteador', 'dispensar en el vial del HPLC');
  await c.tw({ pipX:690 }, 400);
  await c.tw({ headY:588 }, 300);
  await Promise.all([c.tw({ tipFill:0 }, 700), c.tw({ liq:1 }, 700, O.vial)]);
  await c.tw({ headY:470 }, 300);
  await ejectTip(c);
  setActive('pipeteador', 0);

  await Promise.all([c.say('El brazo lleva el vial al HPLC, que separa y mide el paracetamol.'), (async () => {
    await c.send('brazo', 'llevar el vial al HPLC');
    await pickObj(c, 'vial');
    await placeObj(c, 1090, 514);
    markDone('brazo');
    await armPark(c, 900);
  })()]);
  await inject(c);
  R.running = false; refreshCard();
}
