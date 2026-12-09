import { $ } from './util.js';

export const svg = $('lab');
export const fsvg = $('front');
export const E = {};
['pipHead','pipRod','pipTip','pipTipLiq','fallTip','oTube','tubeInner','tubeLiq','tubePowder','tubeSed','tubePatch','oVial','vialLiq','oCw',
 'armCar','armCol','estop','L1g','L2g','j0','j1','gripG','palm','fL','fR','balTxt','balTopDoor','balFront','waterTop','ripples','usTxt',
 'cfLid','cfShake','cfTxt','chromClipR','chromPath','chromNoise','peakLbl','pTxt','laser','limsSt','coreRing','clockH','clockM','clockS',
 'pulses','trough','chat','opts','hint','status','statusT','log','cta','info','infoT','infoD','infoS','infoSt','infoM','infoFault','infoFaultL',
 'infoFm','infoBack','tip','win'].forEach(id => E[id] = $(id));
export const tips = [0,1,2,3,4,5].map(i => $('tip' + i));
export const cables = {};
['lims','entrada','balanza','pipeteador','ultrasonidos','centrifuga','hplc','brazo'].forEach(k => cables[k] = $('c-' + k));
const ENDS = { lims:[1400,166], entrada:[297,498], balanza:[420,510], pipeteador:[630,398], ultrasonidos:[837,586], centrifuga:[1000,574], hplc:[1188,432] };
export const cableD = (bx, by) => `M800 108 C800 ${Math.min(by, 150)} ${bx} ${Math.min(by - 40, 120)} ${bx} ${by}`;
for (const k in ENDS) cables[k].setAttribute('d', cableD(ENDS[k][0], ENDS[k][1]));

function chromD(noisy) {
  let d = '';
  for (let i = 0; i <= 236; i++) {
    const x = 1284 + i * 0.5;
    let y = 552 - 50 * Math.exp(-Math.pow((x - 1349.7) / 2.7, 2) / 2);
    y += 3 * Math.exp(-Math.pow((x - 1300) / 1.4, 2) / 2) - 2.4 * Math.exp(-Math.pow((x - 1303.5) / 1.4, 2) / 2);
    y += (Math.random() - .5) * .6;
    if (noisy) { y += (Math.random() - .5) * 5; if (Math.random() < .05) y -= 5 + Math.random() * 16; }
    d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d;
}
E.chromPath.setAttribute('d', chromD(false));
E.chromNoise.setAttribute('d', chromD(true));
