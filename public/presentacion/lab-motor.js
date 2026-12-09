/* ==========================================================================
   MOTOR DEL LABORATORIO SIMULADO
   Adaptado de «Laboratorio autónomo.html»: misma escena, mismas máquinas,
   mismos fallos. Sin chat ni paneles: en lugar de hablar, el motor avisa a la
   pantalla mediante «ganchos» (hooks) para que ponga rótulos grandes.
   ========================================================================== */
(function () {
  'use strict';
  const { CANCEL } = N;
  const NS = 'http://www.w3.org/2000/svg';
  const SW = 1600, SHH = 1080;
  const TR = 460;

  let root = null, svg = null, fsvg = null;
  const E = {};
  let tips = [];
  const cables = {};

  /* ---------- Estado de la escena ---------- */
  const DEF = () => ({
    pipX: 540, headY: 470, hasTip: 0, tipFill: 0, tipsLeft: 6, trough: 1,
    fallen: 0, fallX: 0, fallY: 0, fallRot: 0,
    armBase: 705, gx: 660, gy: 470, grip: 1, hold: 6.5,
    balTop: 0, balDoor: 0, balRead: 0, balJitter: 0,
    water: 1, ripple: 0, usT: 300,
    lid: 0, spin: 0, shake: 0,
    chrom: 0, noise: 0, air: 0, pump: 0,
    laser: 0, patch: 0, estop: 0
  });
  const DEFO = () => ({
    tube: { x: 300, y: 548, op: 0, on: 0, liq: 0, cloud: 0, sed: 0, powder: 1, flip: 0 },
    vial: { x: 690, y: 600, op: 1, on: 0, liq: 0 },
    cw: { x: 985, y: 566, op: 1, on: 0 }
  });
  const S = DEF();
  const O = DEFO();
  const cam = { x: 0, y: 48, w: 1600, h: 900 };
  const HOME = [0, 48, 1600, 900];
  let held = null, thinking = false;
  let armed = {}, done = {}, active = {}, alerts = {};
  let running = false, estopWaiter = null;
  let hooks = {};

  /* ---------- Fallos que se pueden provocar ---------- */
  const FAULTS = {
    entrada: { pre: true, apply() { S.patch = 1; } },
    balanza: { pre: true, apply() { tween(S, { balDoor: 1 }, 450, 'fx'); } },
    pipeteador: { pre: false, apply() {} },
    ultrasonidos: { pre: true, apply() { tween(S, { water: 0 }, 900, 'fx'); } },
    centrifuga: { pre: true, apply() { tween(O.cw, { x: 1047, y: 600 }, 700, 'fx'); } },
    hplc: { pre: true, apply() { S.air = 1; } },
    brazo: { pre: false, apply() { S.estop = 1; } }
  };

  /* Puntos sobre cada máquina donde va su nombre (coordenadas de la escena). */
  const ANCLA = {
    lims: [1400, 150], entrada: [297, 486], balanza: [420, 500], pipeteador: [630, 386],
    ultrasonidos: [837, 566], centrifuga: [970, 436], hplc: [1190, 412]
  };

  /* ---------- Animación ---------- */
  let tweens = [];
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function tween(obj, to, dur, group) {
    return new Promise(res => {
      const from = {};
      for (const k in to) from[k] = obj[k];
      tweens.push({ obj, from, to, dur: Math.max(1, dur), t0: performance.now(), res, group });
    });
  }
  const pulses = [];
  function pulse(dev, back) {
    const path = cables[dev];
    if (!path || !E.pulses) return;
    while (pulses.length > 16) { const p = pulses.shift(); p.c.remove(); }
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', '5'); c.setAttribute('cx', '800'); c.setAttribute('cy', '108');
    c.setAttribute('class', back ? 'pulse back' : 'pulse');
    E.pulses.appendChild(c);
    const o = { p: 0 };
    pulses.push({ c, dev, o, back, t0: performance.now() });
    path.classList.add('hot');
    tween(o, { p: 1 }, 650, 'fx').then(() => setTimeout(() => path.classList.remove('hot'), 160));
  }

  const L1 = 86, L2 = 80, SH = 600;
  function ik(sx, sy, tx, ty) {
    const dx = tx - sx, dy = ty - sy;
    let d = Math.hypot(dx, dy);
    d = Math.max(Math.abs(L1 - L2) + 1, Math.min(L1 + L2 - .5, d));
    const a = Math.atan2(dy, dx);
    const b = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
    const e1 = { x: sx + L1 * Math.cos(a - b), y: sy + L1 * Math.sin(a - b) };
    const e2 = { x: sx + L1 * Math.cos(a + b), y: sy + L1 * Math.sin(a + b) };
    return e1.y < e2.y ? e1 : e2;
  }
  const deg = r => r * 180 / Math.PI;
  const fmt2 = n => String(Math.max(0, Math.floor(n))).padStart(2, '0');
  let flickT = 0, flickBal = '', flickP = '';
  const cableD = (bx, by) => `M800 108 C800 ${Math.min(by, 150)} ${bx} ${Math.min(by - 40, 120)} ${bx} ${by}`;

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

  let lastVB = '';
  function render(now) {
    E.pipHead.setAttribute('transform', `translate(${S.pipX} 0)`);
    E.pipRod.setAttribute('y2', S.headY);
    E.pipTip.setAttribute('transform', `translate(0 ${S.headY})`);
    E.pipTip.style.opacity = S.hasTip;
    E.pipTipLiq.style.opacity = Math.max(0, S.tipFill);
    tips.forEach((t, i) => t.style.opacity = i < S.tipsLeft ? 1 : 0);
    E.trough.setAttribute('height', 12 * S.trough); E.trough.setAttribute('y', 631 - 12 * S.trough);
    E.fallTip.setAttribute('transform', `translate(${S.fallX} ${S.fallY}) rotate(${S.fallRot})`);
    E.fallTip.style.opacity = S.fallen;

    const sx = S.armBase, gx = S.gx, gy = S.gy;
    const el = ik(sx, SH, gx, gy);
    E.armCar.setAttribute('x', sx - 22); E.armCol.setAttribute('x', sx - 13);
    E.estop.setAttribute('cx', sx + 7); E.ledBrazo.setAttribute('cx', sx - 6);
    E.estop.setAttribute('fill', S.estop ? '#ff3344' : '#c7313f');
    E.estop.setAttribute('filter', S.estop ? 'url(#glow)' : '');
    E.estop.setAttribute('r', S.estop ? 5 : 3.2);
    E.L1g.setAttribute('transform', `translate(${sx} ${SH}) rotate(${deg(Math.atan2(el.y - SH, el.x - sx))})`);
    E.L2g.setAttribute('transform', `translate(${el.x} ${el.y}) rotate(${deg(Math.atan2(gy - el.y, gx - el.x))})`);
    E.j0.setAttribute('cx', sx); E.j0.setAttribute('cy', SH);
    E.j1.setAttribute('cx', el.x); E.j1.setAttribute('cy', el.y);
    E.gripG.setAttribute('transform', `translate(${gx} ${gy})`);
    const hw = S.hold + (11 - S.hold) * S.grip;
    E.palm.setAttribute('x', -hw - 2); E.palm.setAttribute('width', 2 * hw + 4);
    E.fL.setAttribute('x', -hw - 2.5); E.fR.setAttribute('x', hw - .5);
    cables.brazo.setAttribute('d', cableD(sx, 598));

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
    E.oVial.style.opacity = V.op;
    E.vialLiq.setAttribute('y', 21 - 14 * V.liq); E.vialLiq.setAttribute('height', 14 * V.liq);
    E.oCw.setAttribute('transform', `translate(${O.cw.x} ${O.cw.y})`);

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

    E.waterTop.setAttribute('cy', 612 - 16 * S.water);
    E.ripples.style.opacity = S.ripple * (.5 + .5 * Math.sin(now / 90));
    E.ripples.setAttribute('transform', `translate(${S.ripple ? Math.sin(now / 40) * .8 : 0} ${(16 * (1 - S.water)).toFixed(1)})`);
    if (S.water < .5 && !S.ripple) { E.usTxt.textContent = 'Nivel bajo'; E.usTxt.setAttribute('class', 'lcd bad'); }
    else { E.usTxt.textContent = fmt2(S.usT / 60) + ':' + fmt2(S.usT % 60); E.usTxt.setAttribute('class', 'lcd'); }

    E.cfLid.setAttribute('transform', `rotate(${S.lid * 78} 1030 572)`);
    const sh = S.shake * Math.sin(now / 18) * 1.8;
    E.cfShake.setAttribute('transform', `translate(${sh.toFixed(2)} 0)`);
    if (S.shake > .3) { E.cfTxt.textContent = 'Desequilibrio'; E.cfTxt.setAttribute('class', 'lcd bad'); }
    else { E.cfTxt.textContent = Math.round(S.spin * 4000) + ' rpm'; E.cfTxt.setAttribute('class', 'lcd'); }

    E.chromClipR.setAttribute('width', 120 * S.chrom);
    E.chromPath.style.opacity = 1 - S.noise;
    E.chromNoise.style.opacity = S.noise;
    E.peakLbl.style.opacity = S.noise ? 0 : Math.max(0, Math.min(1, (S.chrom - .62) * 6));
    if (S.pump && S.air) { if (flick) flickP = Math.round(120 + Math.random() * 110) + ' bar'; E.pTxt.textContent = flickP; E.pTxt.setAttribute('class', 'lcd bad'); }
    else { E.pTxt.textContent = S.pump ? '182 bar' : '0 bar'; E.pTxt.setAttribute('class', 'lcd'); }

    E.laser.style.opacity = S.laser * (.45 + .25 * Math.sin(now / 30));

    const r = thinking ? 14 + 2.5 * Math.sin(now / 110) : 13 + 1 * Math.sin(now / 700);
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
    if (hooks.frame) hooks.frame();
  }

  function frame(now) {
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i];
      const p = Math.min(1, (now - tw.t0) / tw.dur), e = ease(p);
      for (const k in tw.to) tw.obj[k] = tw.from[k] + (tw.to[k] - tw.from[k]) * e;
      if (p >= 1) { tweens.splice(i, 1); tw.res(); }
    }
    render(now);
  }

  /* ---------- Contexto cancelable ligado a un ámbito ---------- */
  function ctx(scope, quiet) {
    scope.add(() => { tweens = tweens.filter(t => t.group !== 'scene'); thinking = false; });
    return {
      quiet,
      wait: ms => scope.wait(ms),
      tw: (to, ms, obj) => scope.guard(tween(obj || S, to, ms, 'scene')),
      send: (d, cmd) => scope.guard(send(d, cmd, scope)),
      think: async ms => { thinking = true; await scope.wait(ms); thinking = false; },
      human: () => {
        if (quiet) return scope.wait(2600);
        const sig = scope.signal();
        estopWaiter = sig.fire;
        if (hooks.esperaPersona) hooks.esperaPersona(true);
        return sig.promise.then(() => { estopWaiter = null; if (hooks.esperaPersona) hooks.esperaPersona(false); });
      }
    };
  }
  function send(dev, cmd, scope) {
    pulse(dev, false);
    setTimeout(() => { if (!scope.alive || alerts[dev]) return; pulse(dev, true); }, 660);
    return new Promise(r => setTimeout(r, 320));
  }
  const paso = k => { if (hooks.paso) hooks.paso(k); };
  const fallo = (dev, fase) => { if (hooks.fallo) hooks.fallo(dev, fase); };

  /* ---------- Estado de cada equipo ---------- */
  function setLed(dev) {
    const l = document.getElementById('led-' + dev);
    if (!l) return;
    l.setAttribute('class', 'led' + (alerts[dev] ? ' err' : active[dev] ? ' on' : ''));
  }
  function setActive(dev, on) {
    active[dev] = !!on; setLed(dev);
    if (hooks.activa) hooks.activa(dev, !!on);
  }
  function markDone(dev) { done[dev] = true; if (hooks.cambio) hooks.cambio(); }
  function alertOn(dev) {
    alerts[dev] = true; setLed(dev);
    const g = document.getElementById('d-' + dev); if (g) g.classList.add('alert');
    if (hooks.cambio) hooks.cambio();
  }
  function alertOff(dev) {
    alerts[dev] = false; setLed(dev);
    const g = document.getElementById('d-' + dev); if (g) g.classList.remove('alert');
    if (hooks.cambio) hooks.cambio();
  }
  function check(dev) {
    if (armed[dev]) { armed[dev] = false; if (hooks.cambio) hooks.cambio(); return true; }
    return false;
  }
  function setLims(text, cls) { E.limsSt.textContent = text; E.limsSt.setAttribute('class', 'scr ' + cls); }

  /* ---------- Movimientos del brazo ---------- */
  const baseFor = x => Math.max(285, Math.min(1158, x + 45));
  async function estopCheck(c) { if (check('brazo')) await estopFlow(c); }
  async function armGo(c, x, y) {
    await estopCheck(c);
    setActive('brazo', 1);
    if (S.gy > TR + 2) await c.tw({ gy: TR }, 380);
    const b = baseFor(x);
    await c.tw({ armBase: b, gx: x }, 450 + Math.abs(b - S.armBase) * 1.3);
    await c.tw({ gy: y }, 420);
  }
  async function grab(c, key) { S.hold = key === 'vial' ? 6 : 6.5; await c.tw({ grip: 0 }, 200); O[key].on = 1; held = key; }
  async function release(c) { if (held) { O[held].on = 0; held = null; } await c.tw({ grip: 1 }, 200); }
  async function pickObj(c, key) { await armGo(c, O[key].x, O[key].y - 10); await grab(c, key); await c.tw({ gy: TR }, 420); }
  async function placeObj(c, x, top) { await armGo(c, x, top - 10); await release(c); await c.tw({ gy: TR }, 380); }
  async function armPark(c, x) { const b = baseFor(x); await c.tw({ armBase: b, gx: x, gy: TR }, 450 + Math.abs(b - S.armBase) * 1.1); setActive('brazo', 0); }

  /* ---------- Rutinas con su fallo ---------- */
  async function estopFlow(c) {
    S.estop = 1;
    alertOn('brazo');
    fallo('brazo', 'detecta');
    await c.wait(1800);
    fallo('brazo', 'corrige');
    await c.human();
    S.estop = 0;
    alertOff('brazo');
    fallo('brazo', 'liberada');
    await c.send('brazo', 'comprobar posición y continuar');
    await c.wait(600);
  }
  async function scanCode(c) {
    await c.send('entrada', 'leer el código de barras');
    await c.tw({ laser: 1 }, 200);
    if (check('entrada')) {
      S.patch = 1;
      await c.wait(800); await c.tw({ laser: 0 }, 150);
      alertOn('entrada');
      fallo('entrada', 'detecta');
      await c.think(1500);
      fallo('entrada', 'corrige');
      await c.send('brazo', 'girar el tubo 180°');
      await armGo(c, O.tube.x, O.tube.y - 10);
      await grab(c, 'tube');
      await c.tw({ gy: O.tube.y - 24 }, 300);
      await c.tw({ flip: 1 }, 700, O.tube);
      S.patch = 0; O.tube.flip = 0;
      await c.tw({ gy: 578 }, 300);
      await release(c);
      await c.tw({ gy: TR }, 350);
      alertOff('entrada');
      fallo('entrada', 'resuelto');
      await c.tw({ laser: 1 }, 200);
    }
    await c.wait(700);
    await c.tw({ laser: 0 }, 150);
  }
  async function weigh(c) {
    setActive('balanza', 1);
    await c.send('balanza', 'pesar la muestra');
    if (check('balanza')) {
      S.balDoor = Math.max(S.balDoor, 1);
      S.balJitter = 1;
      await c.wait(1500);
      alertOn('balanza');
      fallo('balanza', 'detecta');
      await c.think(1500);
      fallo('balanza', 'corrige');
      await c.send('brazo', 'cerrar la puerta de la balanza');
      await armGo(c, 362, 556);
      await c.tw({ gx: 412, armBase: baseFor(412), balDoor: 0 }, 800);
      await c.tw({ gy: TR }, 380);
      await armPark(c, 560);
      S.balJitter = 0;
      alertOff('balanza');
      fallo('balanza', 'resuelto');
      await c.send('balanza', 'pesar la muestra');
    }
    markDone('balanza');
    S.balRead = 0;
    await c.tw({ balRead: 1 }, 1400);
    await c.wait(350);
    setActive('balanza', 0);
  }
  async function getTip(c, last) {
    const i = S.tipsLeft - 1, x = 517 + 6 * i;
    await c.send('pipeteador', 'coger una punta nueva');
    await c.tw({ pipX: x }, 600);
    await c.tw({ headY: 604 }, 380);
    S.tipsLeft = i; S.hasTip = 1;
    const f = check('pipeteador');
    if (last && !f) markDone('pipeteador');
    if (f) {
      await c.tw({ headY: 560 }, 260);
      S.hasTip = 0; S.fallen = 1; S.fallX = S.pipX; S.fallY = S.headY; S.fallRot = 0;
      await c.tw({ fallY: 618, fallX: S.pipX + 34, fallRot: 84 }, 450);
      alertOn('pipeteador');
      fallo('pipeteador', 'detecta');
      await c.think(1500);
      fallo('pipeteador', 'corrige');
      await c.wait(400);
      alertOff('pipeteador');
      await getTip(c, last);
      fallo('pipeteador', 'resuelto');
      return;
    }
    await c.tw({ headY: 470 }, 380);
  }
  async function ejectTip(c) {
    await c.send('pipeteador', 'desechar la punta');
    await c.tw({ pipX: 745 }, 500);
    await c.tw({ headY: 598 }, 300);
    S.hasTip = 0; S.tipFill = 0;
    await c.tw({ headY: 470, pipX: 540 }, 650);
  }
  async function sonicate(c) {
    setActive('ultrasonidos', 1);
    if (check('ultrasonidos')) {
      S.water = Math.min(S.water, 0);
      alertOn('ultrasonidos');
      fallo('ultrasonidos', 'detecta');
      await c.think(1500);
      fallo('ultrasonidos', 'corrige');
      await c.send('ultrasonidos', 'rellenar el baño');
      await c.tw({ water: 1 }, 1600);
      alertOff('ultrasonidos');
      fallo('ultrasonidos', 'resuelto');
    }
    markDone('ultrasonidos');
    await c.send('ultrasonidos', 'sonicar durante 5 minutos');
    S.usT = 300; S.ripple = 1;
    await c.tw({ usT: 0 }, 3200);
    S.ripple = 0;
    setActive('ultrasonidos', 0);
    S.usT = 300;
  }
  async function spin(c) {
    setActive('centrifuga', 1);
    await c.send('centrifuga', 'centrifugar a 4000 rpm durante 5 minutos');
    await c.tw({ spin: 1 }, 1200);
    if (check('centrifuga')) {
      if (O.cw.x < 1040) { O.cw.x = 1047; O.cw.y = 600; }
      await c.tw({ shake: 1 }, 300);
      alertOn('centrifuga');
      fallo('centrifuga', 'detecta');
      await c.wait(1400);
      fallo('centrifuga', 'corrige');
      await c.send('centrifuga', 'parada');
      await c.tw({ spin: 0, shake: 0 }, 1100);
      await c.send('centrifuga', 'abrir la tapa');
      await c.tw({ lid: 1 }, 600);
      await c.send('brazo', 'colocar el tubo de contrapeso');
      await pickObj(c, 'cw');
      await placeObj(c, 985, 566);
      await armPark(c, 880);
      await c.send('centrifuga', 'cerrar la tapa');
      await c.tw({ lid: 0 }, 600);
      alertOff('centrifuga');
      fallo('centrifuga', 'resuelto');
      await c.send('centrifuga', 'centrifugar a 4000 rpm durante 5 minutos');
      await c.tw({ spin: 1 }, 1200);
    }
    markDone('centrifuga');
    await c.wait(1900);
    O.tube.cloud = .1; O.tube.sed = 1;
    await c.tw({ spin: 0 }, 1200);
    setActive('centrifuga', 0);
  }
  async function inject(c) {
    setActive('hplc', 1);
    S.pump = 1;
    await c.send('hplc', 'inyectar 10 µL del vial');
    if (check('hplc')) {
      S.air = 1;
      S.chrom = 0; S.noise = 1;
      await c.tw({ chrom: .5 }, 1700);
      alertOn('hplc');
      fallo('hplc', 'detecta');
      await c.think(1400);
      fallo('hplc', 'corrige');
      await c.send('hplc', 'purgar la bomba');
      await c.wait(1600);
      S.air = 0;
      await c.tw({ chrom: 0 }, 400);
      S.noise = 0;
      alertOff('hplc');
      fallo('hplc', 'resuelto');
      await c.send('hplc', 'inyectar 10 µL del vial');
    }
    markDone('hplc');
    S.chrom = 0; S.noise = 0;
    await c.tw({ chrom: 1 }, 3400);
    setActive('hplc', 0);
  }

  /* ---------- Protocolo completo (tema 5) ---------- */
  async function runSeq(c) {
    armed = {}; done = {};
    running = true; if (hooks.cambio) hooks.cambio();

    paso('lims');
    setActive('lims', 1);
    await c.send('lims', 'leer la orden PCM-26-041');
    await c.think(1400);
    setLims('En análisis', 'st-work');
    setActive('lims', 0);

    paso('entrada');
    setActive('entrada', 1);
    await c.send('entrada', 'entregar la muestra del lote PCM-26-041');
    await c.tw({ y: 588, op: 1 }, 1200, O.tube);
    paso('codigo');
    await scanCode(c);
    markDone('entrada');
    setActive('entrada', 0);

    paso('aBalanza');
    await c.send('brazo', 'llevar el tubo a la balanza');
    await pickObj(c, 'tube');
    await c.send('balanza', 'abrir la puerta superior');
    await c.tw({ balTop: 1 }, 500);
    await placeObj(c, 420, 566);
    await armPark(c, 560);
    await c.send('balanza', 'cerrar la puerta superior');
    await c.tw({ balTop: 0 }, 500);
    paso('pesar');
    await weigh(c);

    paso('pipetear');
    await c.send('balanza', 'abrir la puerta superior');
    await c.tw({ balTop: 1 }, 500);
    await c.send('brazo', 'llevar el tubo al robot de pipeteo');
    await pickObj(c, 'tube');
    await c.tw({ balTop: 0 }, 400);
    await placeObj(c, 650, 586);
    await armPark(c, 820);
    setActive('pipeteador', 1);
    await getTip(c, false);
    await c.send('pipeteador', 'aspirar 1 mL de disolvente');
    await c.tw({ pipX: 591 }, 500);
    await c.tw({ headY: 612 }, 350);
    await c.tw({ tipFill: 1, trough: .85 }, 600);
    await c.tw({ headY: 470 }, 350);
    await c.send('pipeteador', 'dispensar en el tubo de muestra');
    await c.tw({ pipX: 650 }, 500);
    await c.tw({ headY: 584 }, 350);
    await Promise.all([c.tw({ tipFill: 0 }, 900), c.tw({ liq: .7, cloud: 1, powder: 0 }, 900, O.tube)]);
    await c.tw({ headY: 470 }, 350);
    await ejectTip(c);
    setActive('pipeteador', 0);

    paso('ultrasonidos');
    await c.send('brazo', 'llevar el tubo al baño de ultrasonidos');
    await pickObj(c, 'tube');
    await placeObj(c, 837, 590);
    await armPark(c, 760);
    await sonicate(c);

    paso('centrifuga');
    await c.send('centrifuga', 'abrir la tapa');
    await c.tw({ lid: 1 }, 600);
    await c.send('brazo', 'llevar el tubo a la centrífuga');
    await pickObj(c, 'tube');
    await placeObj(c, 955, 566);
    await armPark(c, 880);
    await c.send('centrifuga', 'cerrar la tapa');
    await c.tw({ lid: 0 }, 600);
    await spin(c);

    paso('vial');
    await c.send('centrifuga', 'abrir la tapa');
    await c.tw({ lid: 1 }, 600);
    await c.send('brazo', 'devolver el tubo al robot de pipeteo');
    await pickObj(c, 'tube');
    await c.send('centrifuga', 'cerrar la tapa');
    await Promise.all([c.tw({ lid: 0 }, 600), placeObj(c, 650, 586)]);
    await armPark(c, 820);
    setActive('pipeteador', 1);
    await getTip(c, true);
    await c.send('pipeteador', 'tomar 200 µL del líquido limpio');
    await c.tw({ pipX: 650 }, 500);
    await c.tw({ headY: 592 }, 350);
    await Promise.all([c.tw({ tipFill: 1 }, 700), c.tw({ liq: .45 }, 700, O.tube)]);
    await c.tw({ headY: 470 }, 350);
    await c.send('pipeteador', 'dispensar en el vial del HPLC');
    await c.tw({ pipX: 690 }, 400);
    await c.tw({ headY: 588 }, 300);
    await Promise.all([c.tw({ tipFill: 0 }, 700), c.tw({ liq: 1 }, 700, O.vial)]);
    await c.tw({ headY: 470 }, 300);
    await ejectTip(c);
    setActive('pipeteador', 0);

    paso('hplc');
    await c.send('brazo', 'llevar el vial al HPLC');
    await pickObj(c, 'vial');
    await placeObj(c, 1090, 514);
    markDone('brazo');
    await armPark(c, 900);
    await inject(c);
    setLims('Por aprobar', 'st-amber');
    running = false; if (hooks.cambio) hooks.cambio();
    paso('fin');
  }

  /* ---------- Escenas cortas para el escaparate ---------- */
  const MINI = {
    centrifuga: {
      cam: [560, 300, 880, 495],
      preset() { Object.assign(O.tube, { x: 955, y: 566, op: 1, liq: .7, cloud: 1, powder: 0 }); armed.centrifuga = true; O.cw.x = 1047; O.cw.y = 600; },
      run: c => spin(c)
    },
    balanza: {
      cam: [190, 300, 880, 495],
      preset() { Object.assign(O.tube, { x: 420, y: 566, op: 1 }); armed.balanza = true; S.balDoor = 1; },
      run: async c => { await weigh(c); await c.send('brazo', 'llevar el tubo'); await pickObj(c, 'tube'); await placeObj(c, 650, 586); await armPark(c, 820); }
    },
    hplc: {
      cam: [720, 280, 880, 495],
      preset() { Object.assign(O.vial, { x: 690, y: 600, liq: 1 }); armed.hplc = true; S.air = 1; },
      run: async c => { await c.send('brazo', 'llevar el vial al HPLC'); await pickObj(c, 'vial'); await placeObj(c, 1090, 514); await armPark(c, 900); await inject(c); }
    }
  };
  async function mini(c, key) {
    const m = MINI[key];
    m.preset();
    running = true;
    await c.wait(2600);
    await m.run(c);
    running = false;
  }

  /* ---------- Reinicio ---------- */
  function resetScene() {
    Object.assign(S, DEF());
    const d = DEFO();
    for (const k in d) Object.assign(O[k], d[k]);
    held = null; thinking = false;
    pulses.forEach(p => p.c.remove()); pulses.length = 0;
    tweens = tweens.filter(t => t.group === 'cam');
    active = {}; alerts = {}; armed = {}; done = {}; running = false; estopWaiter = null;
    root.querySelectorAll('.alert').forEach(e => e.classList.remove('alert'));
    root.querySelectorAll('#lab .led').forEach(l => l.setAttribute('class', 'led'));
    Object.values(cables).forEach(p => p.classList.remove('hot'));
    setLims('Pendiente', 'st-wait');
    E.chromPath.setAttribute('d', chromD(false));
    E.chromNoise.setAttribute('d', chromD(true));
  }

  /* ---------- Primer plano desenfocado: se rasteriza una vez ---------- */
  async function bakeFront() {
    const fr = fsvg.querySelector('#frontRow');
    try {
      const defs = svg.querySelector('defs').outerHTML;
      const W = 2400, H = 1620;
      const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1080" width="${W}" height="${H}">${defs}<g filter="url(#dof)">${fr.innerHTML}</g></svg>`;
      const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
      const img = new Image();
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = src; });
      let href = src;
      try {
        const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
        cv.getContext('2d').drawImage(img, 0, 0, W, H);
        href = cv.toDataURL('image/png');
      } catch (e) { /* se usa la imagen SVG directamente */ }
      const im = document.createElementNS(NS, 'image');
      im.setAttribute('href', href); im.setAttribute('x', '0'); im.setAttribute('y', '0');
      im.setAttribute('width', '1600'); im.setAttribute('height', '1080');
      fr.parentNode.insertBefore(im, fr);
      fr.remove();
    } catch (e) { /* si falla, se mantiene el desenfoque en vivo */ }
  }

  /* ---------- API ---------- */
  let ticking = false;
  const Lab = {
    FAULTS,
    mount(container) {
      root = container;
      root.innerHTML = LAB_SVG.back + LAB_SVG.front;
      svg = root.querySelector('#lab');
      fsvg = root.querySelector('#front');
      const ids = ['pipHead', 'pipRod', 'pipTip', 'pipTipLiq', 'fallTip', 'oTube', 'tubeInner', 'tubeLiq', 'tubePowder', 'tubeSed', 'tubePatch', 'oVial', 'vialLiq', 'oCw',
        'armCar', 'armCol', 'estop', 'L1g', 'L2g', 'j0', 'j1', 'gripG', 'palm', 'fL', 'fR', 'balTxt', 'balTopDoor', 'balFront', 'waterTop', 'ripples', 'usTxt',
        'cfLid', 'cfShake', 'cfTxt', 'chromClipR', 'chromPath', 'chromNoise', 'peakLbl', 'pTxt', 'laser', 'limsSt', 'coreRing', 'clockH', 'clockM', 'clockS',
        'pulses', 'trough'];
      ids.forEach(id => { E[id] = root.querySelector('#' + id); });
      E.ledBrazo = root.querySelector('#led-brazo');
      tips = [0, 1, 2, 3, 4, 5].map(i => root.querySelector('#tip' + i));
      ['lims', 'entrada', 'balanza', 'pipeteador', 'ultrasonidos', 'centrifuga', 'hplc', 'brazo'].forEach(k => cables[k] = root.querySelector('#c-' + k));
      const ENDS = { lims: [1400, 166], entrada: [297, 498], balanza: [420, 510], pipeteador: [630, 398], ultrasonidos: [837, 586], centrifuga: [1000, 574], hplc: [1188, 432] };
      for (const k in ENDS) cables[k].setAttribute('d', cableD(ENDS[k][0], ENDS[k][1]));
      resetScene();
      render(performance.now());
      bakeFront();
    },
    start() { if (!ticking) { ticking = true; N.Ticker.add(frame); } },
    stop() { ticking = false; N.Ticker.remove(frame); },
    reset() { resetScene(); },
    setHooks(h) { hooks = h || {}; },
    camTo(box, dur) {
      tweens = tweens.filter(t => t.group !== 'cam');
      const [x, y, w, h] = box || HOME;
      if (!dur) { Object.assign(cam, { x, y, w, h }); return Promise.resolve(); }
      return tween(cam, { x, y, w, h }, dur, 'cam');
    },
    camDrift(box, dur) { /* acercamiento lento tipo cámara */
      tweens = tweens.filter(t => t.group !== 'cam');
      const [x, y, w, h] = box;
      return tween(cam, { x, y, w, h }, dur, 'cam');
    },
    miniBox: key => MINI[key].cam,
    async run(scope) { const c = ctx(scope, false); await runSeq(c); },
    async mini(scope, key) { const c = ctx(scope, true); await mini(c, key); },
    canArm(dev) {
      if (!running || !FAULTS[dev]) return false;
      if (dev === 'brazo') return !done.brazo && !armed.brazo && !alerts.brazo;
      return !done[dev] && !armed[dev] && !alerts[dev];
    },
    arm(dev) {
      if (!Lab.canArm(dev)) return false;
      armed[dev] = true;
      FAULTS[dev].apply();
      if (hooks.cambio) hooks.cambio();
      return true;
    },
    waitingHuman: () => !!estopWaiter,
    releaseHuman() { if (estopWaiter) { const f = estopWaiter; estopWaiter = null; f(); return true; } return false; },
    status() {
      return Object.keys(FAULTS).map(k => ({ dev: k, ok: Lab.canArm(k), armed: !!armed[k], alert: !!alerts[k], done: !!done[k] }));
    },
    get running() { return running; },
    devAt(target) {
      const g = target && target.closest ? target.closest('[data-dev]') : null;
      return g ? g.dataset.dev : null;
    },
    /* Coordenadas de pantalla (lienzo 1920×1080) de un punto de la escena. */
    toStage(x, y) { return [(x - cam.x) / cam.w * 1920, (y - cam.y) / cam.h * 1080]; },
    ancla(dev) {
      if (dev === 'brazo') return Lab.toStage(S.armBase, 552);
      const a = ANCLA[dev]; return a ? Lab.toStage(a[0], a[1]) : null;
    }
  };
  window.Lab = Lab;
})();
