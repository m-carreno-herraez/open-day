import { $ } from './util.js';
import { O, R, S, cam } from './state.js';
import { E, cableD, cables, fsvg, svg, tips } from './dom.js';
import { SH, ease, ik, pulses } from './anim.js';

let lastVB = '';
const deg = r => r * 180 / Math.PI;
const fmt2 = n => String(Math.max(0, Math.floor(n))).padStart(2, '0');
let flickT = 0, flickBal = '', flickP = '';

function render(now) {
  // Robot de pipeteo
  E.pipHead.setAttribute('transform', `translate(${S.pipX} 0)`);
  E.pipRod.setAttribute('y2', S.headY);
  E.pipTip.setAttribute('transform', `translate(0 ${S.headY})`);
  E.pipTip.style.opacity = S.hasTip;
  E.pipTipLiq.style.opacity = Math.max(0, S.tipFill);
  tips.forEach((t, i) => t.style.opacity = i < S.tipsLeft ? 1 : 0);
  E.trough.setAttribute('height', 12 * S.trough); E.trough.setAttribute('y', 631 - 12 * S.trough);
  E.fallTip.setAttribute('transform', `translate(${S.fallX} ${S.fallY}) rotate(${S.fallRot})`);
  E.fallTip.style.opacity = S.fallen;

  // Brazo
  const sx = S.armBase, gx = S.gx, gy = S.gy;
  const el = ik(sx, SH, gx, gy);
  E.armCar.setAttribute('x', sx - 22); E.armCol.setAttribute('x', sx - 13);
  E.estop.setAttribute('cx', sx + 7); $('led-brazo').setAttribute('cx', sx - 6);
  E.estop.setAttribute('fill', S.estop ? '#ff3344' : '#c7313f');
  E.estop.setAttribute('filter', S.estop ? 'url(#glow)' : '');
  E.L1g.setAttribute('transform', `translate(${sx} ${SH}) rotate(${deg(Math.atan2(el.y - SH, el.x - sx))})`);
  E.L2g.setAttribute('transform', `translate(${el.x} ${el.y}) rotate(${deg(Math.atan2(gy - el.y, gx - el.x))})`);
  E.j0.setAttribute('cx', sx); E.j0.setAttribute('cy', SH);
  E.j1.setAttribute('cx', el.x); E.j1.setAttribute('cy', el.y);
  E.gripG.setAttribute('transform', `translate(${gx} ${gy})`);
  const hw = S.hold + (11 - S.hold) * S.grip;
  E.palm.setAttribute('x', -hw - 2); E.palm.setAttribute('width', 2 * hw + 4);
  E.fL.setAttribute('x', -hw - 2.5); E.fR.setAttribute('x', hw - .5);
  cables.brazo.setAttribute('d', cableD(sx, 598));

  // Objetos
  for (const k in O) { const o = O[k]; if (o.on) { o.x = gx; o.y = gy + 10; } }
  const T = O.tube;
  E.oTube.setAttribute('transform', `translate(${T.x} ${T.y})`);
  E.oTube.style.opacity = T.op;
  const fs = Math.cos(T.flip * Math.PI);
  E.tubeInner.setAttribute('transform', `scale(${Math.abs(fs) < .05 ? .05 : Math.abs(fs)} 1)`);
  const lh = 30 * T.liq;
  E.tubeLiq.setAttribute('y', 38.6 - lh); E.tubeLiq.setAttribute('height', lh);
  E.tubeLiq.setAttribute('fill', `rgba(236,240,244,${(.35 + .6 * T.cloud).toFixed(2)})`);
  E.tubePowder.style.opacity = T.powder;
  E.tubeSed.style.opacity = T.sed;
  E.tubePatch.style.opacity = (S.patch && T.flip < .5) ? 1 : 0;
  const V = O.vial;
  E.oVial.setAttribute('transform', `translate(${V.x} ${V.y})`);
  E.vialLiq.setAttribute('y', 21 - 14 * V.liq); E.vialLiq.setAttribute('height', 14 * V.liq);
  E.oCw.setAttribute('transform', `translate(${O.cw.x} ${O.cw.y})`);

  // Balanza
  E.balTopDoor.setAttribute('transform', `translate(${-70 * S.balTop} 0)`);
  E.balFront.setAttribute('transform', `translate(${-50 * S.balDoor} 0)`);
  const flick = now - flickT > 130;
  if (flick) flickT = now;
  if (S.balJitter) {
    if (flick) flickBal = (0.6215 + (Math.random() - .5) * .02).toFixed(4).replace('.', ',') + ' g';
    E.balTxt.textContent = flickBal; E.balTxt.setAttribute('class', 'lcd bad');
  } else {
    E.balTxt.textContent = (0.6215 * S.balRead).toFixed(4).replace('.', ',') + ' g';
    E.balTxt.setAttribute('class', S.balRead > .999 ? 'lcd ok' : 'lcd');
  }

  // Ultrasonidos
  E.waterTop.setAttribute('cy', 612 - 16 * S.water);
  E.ripples.style.opacity = S.ripple * (.5 + .5 * Math.sin(now / 90));
  E.ripples.setAttribute('transform', `translate(${S.ripple ? Math.sin(now / 40) * .8 : 0} ${(16 * (1 - S.water)).toFixed(1)})`);
  if (S.water < .5 && !S.ripple) { E.usTxt.textContent = 'Nivel bajo'; E.usTxt.setAttribute('class', 'lcd bad'); }
  else { E.usTxt.textContent = fmt2(S.usT / 60) + ':' + fmt2(S.usT % 60); E.usTxt.setAttribute('class', 'lcd'); }

  // Centrífuga
  E.cfLid.setAttribute('transform', `rotate(${S.lid * 78} 1030 572)`);
  const sh = S.shake * Math.sin(now / 18) * 1.8;
  E.cfShake.setAttribute('transform', `translate(${sh.toFixed(2)} 0)`);
  if (S.shake > .3) { E.cfTxt.textContent = 'Desequilibrio'; E.cfTxt.setAttribute('class', 'lcd bad'); }
  else { E.cfTxt.textContent = Math.round(S.spin * 4000) + ' rpm'; E.cfTxt.setAttribute('class', 'lcd'); }

  // HPLC
  E.chromClipR.setAttribute('width', 120 * S.chrom);
  E.chromPath.style.opacity = 1 - S.noise;
  E.chromNoise.style.opacity = S.noise;
  E.peakLbl.style.opacity = S.noise ? 0 : Math.max(0, Math.min(1, (S.chrom - .62) * 6));
  if (S.pump && S.air) { if (flick) flickP = Math.round(120 + Math.random() * 110) + ' bar'; E.pTxt.textContent = flickP; E.pTxt.setAttribute('class', 'lcd bad'); }
  else { E.pTxt.textContent = S.pump ? '182 bar' : '0 bar'; E.pTxt.setAttribute('class', 'lcd'); }

  // Entrada
  E.laser.style.opacity = S.laser * (.45 + .25 * Math.sin(now / 30));

  // Agente y reloj
  const r = R.thinking ? 14 + 2.5 * Math.sin(now / 110) : 13 + 1 * Math.sin(now / 700);
  E.coreRing.setAttribute('r', r.toFixed(2));
  const d = new Date();
  const sec = d.getSeconds() + d.getMilliseconds() / 1000, min = d.getMinutes() + sec / 60, hr = (d.getHours() % 12) + min / 60;
  E.clockS.setAttribute('transform', `rotate(${sec * 6})`);
  E.clockM.setAttribute('transform', `rotate(${min * 6})`);
  E.clockH.setAttribute('transform', `rotate(${hr * 30})`);

  for (let i = pulses.length - 1; i >= 0; i--) {
    const p = pulses[i], path = cables[p.dev];
    const len = path.getTotalLength();
    const pt = path.getPointAtLength((p.back ? 1 - p.o.p : p.o.p) * len);
    p.c.setAttribute('cx', pt.x); p.c.setAttribute('cy', pt.y);
    if (p.o.p >= 1 || now - p.t0 > 1500) { p.c.remove(); pulses.splice(i, 1); }
  }
  const vb = `${cam.x.toFixed(1)} ${cam.y.toFixed(1)} ${cam.w.toFixed(1)} ${cam.h.toFixed(1)}`;
  if (vb !== lastVB) { lastVB = vb; svg.setAttribute('viewBox', vb); fsvg.setAttribute('viewBox', vb); }
}

export function frame(now) {
  for (let i = R.tweens.length - 1; i >= 0; i--) {
    const tw = R.tweens[i];
    const p = Math.min(1, (now - tw.t0) / tw.dur), e = ease(p);
    for (const k in tw.to) tw.obj[k] = tw.from[k] + (tw.to[k] - tw.from[k]) * e;
    if (p >= 1) { R.tweens.splice(i, 1); tw.res(); }
  }
  render(now);
  requestAnimationFrame(frame);
}
