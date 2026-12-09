/* ==========================================================================
   MODO ESCAPARATE: cinco postales en bucle, pensadas para entenderse solas.
   Cada postal recibe (root, ámbito, api) y llama a api.fin() al acabar.
   ========================================================================== */
(function () {
  'use strict';
  const { tween, contar, ease, numES, svgEl, pulso, curvaD, encajarTodo } = N;
  const C = CONTENIDO.escaparate;
  const L = CONTENIDO.lab;

  /* Texto palabra a palabra. marca = índices de palabras en morado. */
  function palabras(el, texto, marca) {
    el.innerHTML = texto.split(' ').map((w, i) => `<span class="palabra${(marca || []).includes(i) ? ' acc' : ''}">${w}</span>`).join(' ');
    return Array.from(el.querySelectorAll('.palabra'));
  }
  async function revelar(sc, spans, gap) { for (const s of spans) { s.classList.add('on'); await sc.wait(gap); } }
  const on = (el, v) => el.classList.toggle('on', v !== false);

  /* ---------- 1 · Gancho ---------- */
  function gancho(root, sc, api) {
    const maqs = ['balanza', 'centrifuga', 'pipeteador', 'camara', 'brazo'];
    const xs = [290, 625, 960, 1295, 1630];
    root.innerHTML = `<svg class="lleno" viewBox="0 0 1920 1080">
        <g class="cables"></g>
        ${maqs.map((m, i) => ICO.maquina(m, xs[i] - 120, 770, 1, 'oculto')).join('')}
        ${maqs.map((m, i) => ICO.bocadillo(xs[i], 668, i, 'oculto')).join('')}
        <circle class="ola-grande" cx="960" cy="530" r="1150"/>
        ${ICO.nucleo(960, 530, 50, 'oculto')}
        <g class="pulsos"></g>
      </svg>
      <div class="postal-texto t-xl" data-alto="440" style="top:96px;text-align:center;left:180px;right:180px"></div>`;
    const slots = root.querySelectorAll('.slot'), bocas = root.querySelectorAll('.bocadillo');
    const nuc = root.querySelector('.nucleo'), ola = root.querySelector('.ola-grande');
    const gCables = root.querySelector('.cables'), gPul = root.querySelector('.pulsos');
    const spans = palabras(root.querySelector('.postal-texto'), C.gancho, C.ganchoMorado);
    encajarTodo(root);
    sc.after(15000, api.fin);
    sc.run(async () => {
      for (const s of slots) { s.classList.remove('oculto'); await sc.wait(110); }
      for (const b of bocas) { b.classList.remove('oculto'); await sc.wait(90); }
      await sc.wait(300);
      await revelar(sc, spans, 90);
      await sc.wait(3400);
      nuc.classList.remove('oculto'); nuc.classList.add('emite');
      await sc.wait(700);
      ola.classList.add('va');
      xs.forEach(x => gCables.appendChild(svgEl('path', { class: 'cable dibuja', d: curvaD([960, 580], [x, 620], { alto: -10 }) })));
      await sc.wait(500);
      const orden = [2, 1, 3, 0, 4];
      for (const i of orden) { bocas[i].classList.add('uni'); slots[i].classList.add('luz'); await sc.wait(150); }
      await sc.wait(300);
      for (const i of orden) { slots[i].classList.add('activa'); await sc.wait(120); }
      for (;;) {
        const i = Math.floor(Math.random() * 5);
        pulso(sc, gPul, [960, 580], [xs[i], 620], { alto: -10, dur: 600 }).then(() => pulso(sc, gPul, [xs[i], 620], [960, 580], { alto: -10, dur: 600, vuelta: true }));
        await sc.wait(420);
      }
    });
  }

  /* ---------- 2 · Cifras del caso real ---------- */
  function cifras(root, sc, api) {
    api.capa('3d', { mode: 'work', dim: .58 });
    const G = C.cifras.golpes;
    const numerica = g => g.desde != null && g.hasta != null;
    const fin = g => g.despues || (numerica(g) ? numES(g.hasta, 1) + ' %' : '');
    root.innerHTML = `<div class="banda-alta"></div><div class="banda-baja"></div>
      <div class="postal-bloque">
        <div class="t-xl aparece sombra" data-alto="250">${C.cifras.titulo}</div>
        <div class="postal-sub aparece sombra" data-alto="120">${C.cifras.subtitulo}</div>
      </div>
      ${G.map((g, i) => `<div class="cifra-golpe aparece g${i}">
        ${g.antes ? `<span class="antes" data-ancho="1500">${g.antes}</span>` : ''}
        <div class="despues aparece" data-ancho="1640">${numerica(g) ? g.desde + ' %' : fin(g)}</div>
        <div class="que" data-alto="150">${g.etiqueta}</div><div class="socio">${g.socio}</div></div>`).join('')}
      <div class="tres aparece">${G.map(g => `<div><div class="n" data-ancho="440">${fin(g)}</div><div class="q" data-alto="200">${g.etiqueta}</div><div class="s">${g.socio}</div></div>`).join('')}</div>
      ${C.cifras.letraPequena ? `<div class="letra">${C.cifras.letraPequena}</div>` : ''}`;
    encajarTodo(root);
    const [tit, pil] = root.querySelectorAll('.postal-bloque > div');
    const golpes = root.querySelectorAll('.cifra-golpe'), tres = root.querySelector('.tres');
    sc.after(18000, api.fin);
    sc.run(async () => {
      await sc.wait(300); on(tit); await sc.wait(400); on(pil);
      await sc.wait(1600); on(tit, false); on(pil, false);
      for (let i = 0; i < 3; i++) {
        const g = golpes[i], ant = g.querySelector('.antes'), des = g.querySelector('.despues');
        await sc.wait(450);
        on(g);
        if (ant) {
          await sc.wait(700); ant.classList.add('tachado');
          await sc.wait(500); on(des);
        } else if (numerica(G[i])) {
          on(des);
          const d = G[i].hasta % 1 ? 1 : 0;
          await contar(sc, des, G[i].desde, G[i].hasta, 2200, v => numES(v, v >= G[i].hasta - .05 ? d : 0) + ' %');
        } else on(des);
        await sc.wait(i === 2 ? 1300 : 2700);
        on(g, false);
      }
      await sc.wait(500);
      api.capa3d({ dim: .68 });
      on(tres);
    });
  }

  /* ---------- 3 · El laboratorio trabaja solo ---------- */
  let vuelta = 0;
  function laboratorio(root, sc, api) {
    const claves = ['centrifuga', 'balanza', 'hplc'];
    const k = claves[vuelta++ % claves.length];
    root.innerHTML = `<div class="franja"><div class="txt"><i></i><span></span></div></div>
      <div class="etq"></div><div class="aviso">${L.aviso}</div>`;
    const franja = root.querySelector('.franja'), txt = franja.querySelector('span'), etq = root.querySelector('.etq');
    let activa = null;
    const decir = (t, cls) => { franja.className = 'franja ' + (cls || ''); txt.textContent = t; };
    Lab.reset();
    const box = Lab.miniBox(k);
    Lab.camTo(box);
    Lab.camDrift([box[0] + 40, box[1] + 22, box[2] - 80, box[3] - 45], 24000);
    Lab.setHooks({
      activa(dev, v) { if (v) { activa = dev; etq.textContent = L.nombres[dev]; on(etq); } else if (activa === dev) { activa = null; on(etq, false); } },
      fallo(dev, fase) {
        if (fase === 'detecta') { decir(L.fallos[dev].detecta, 'fallo'); etq.classList.add('fallo'); }
        else if (fase === 'corrige') decir(C.laboratorio.detecta);
        else if (fase === 'resuelto') { decir(C.laboratorio.fin, 'ok'); etq.classList.remove('fallo'); }
      },
      frame() {
        if (!activa) return;
        const p = Lab.ancla(activa);
        if (p) { etq.style.left = p[0] + 'px'; etq.style.top = (p[1] - 14) + 'px'; }
      }
    });
    sc.add(() => Lab.setHooks({}));
    api.capa('lab');
    decir(C.laboratorio.inicio);
    sc.after(32000, api.fin);
    sc.run(async () => {
      await Lab.mini(sc, k);
      await sc.wait(2600);
      api.fin();
    });
  }

  /* ---------- 4 · Las personas deciden ---------- */
  function personas(root, sc, api) {
    root.innerHTML = `<div class="postal-texto t-xl" data-alto="300" style="top:96px"></div>
      <svg class="lleno" viewBox="0 0 1920 1080">
        <g class="cables"><path class="cable flujo" d="M480 640 C760 560 1180 560 1440 640"/></g>
        ${ICO.nucleo(360, 640, 70, 'emite piensa')}
        ${ICO.persona(1610, 640, 1.3)}
        <g class="tc oculto">${ICO.tarjeta(0, 0)}</g>
        <g class="cur oculto">${ICO.cursor(0, 0)}</g>
      </svg>
      <div class="postal-texto aparece" data-alto="130" style="top:880px;text-align:center;font-size:50px;font-weight:700;color:#5ff2c0">✓ ${C.personas.registro}</div>`;
    const tit = root.querySelector('.postal-texto');
    tit.innerHTML = `<div>${C.personas.a.split(' ').map(w => `<span class="palabra">${w}</span>`).join(' ')}</div>
      <div class="acc">${C.personas.b.split(' ').map(w => `<span class="palabra">${w}</span>`).join(' ')}</div>`;
    encajarTodo(root);
    const spans = Array.from(tit.querySelectorAll('.palabra'));
    const tc = root.querySelector('.tc'), card = tc.querySelector('.tarjeta'), btn = tc.querySelector('.t-boton');
    const cur = root.querySelector('.cur'), reg = root.querySelectorAll('.postal-texto')[1];
    const pos = { x: 360, y: 640, s: .2 }, cp = { x: 1760, y: 1000 };
    const put = () => tc.setAttribute('transform', `translate(${pos.x} ${pos.y}) scale(${pos.s})`);
    const putC = () => cur.setAttribute('transform', `translate(${cp.x} ${cp.y})`);
    put(); putC();
    sc.after(15000, api.fin);
    sc.run(async () => {
      await sc.wait(300);
      await revelar(sc, spans, 110);
      await sc.wait(900);
      tc.classList.remove('oculto');
      await tween(sc, pos, { s: 1.4 }, 700, ease.back, put);
      await sc.wait(500);
      await tween(sc, pos, { x: 990 }, 1800, ease.inOut, put);
      cur.classList.remove('oculto');
      await tween(sc, cp, { x: 990 - 64 * 1.4 + 8, y: 640 + 81 * 1.4 + 4 }, 1300, ease.inOut, putC);
      btn.classList.add('pulsado'); await sc.wait(180); btn.classList.remove('pulsado');
      card.classList.add('aprobada');
      await sc.wait(700);
      on(reg);
    });
  }

  /* ---------- 5 · Accenture: pregúntanos ---------- */
  function accenture(root, sc, api) {
    const cols = 12, filas = 3;
    let icos = '';
    for (let r = 0; r < filas; r++) for (let c = 0; c < cols; c++) icos += ICO.matraz(200 + c * 138, 480 + r * 122);
    root.innerHTML = `<div class="postal-texto t-xl" data-alto="330" style="top:110px"></div>
      <svg class="lleno" viewBox="0 0 1920 1080">${icos}</svg>
      <div class="postal-texto aparece" style="top:760px;display:flex;align-items:center;gap:60px">
        <span class="t-xxl acc" data-ancho="1380" style="display:inline-block">${C.accenture.invitacion}</span>
        <svg class="flecha-abajo" width="150" height="170" viewBox="0 0 150 170"><path d="M75 10 V140 M25 95 L75 145 L125 95" fill="none" stroke="#c27cff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>`;
    const tit = root.querySelector('.postal-texto');
    tit.innerHTML = (C.accenture.marca ? `<span class="palabra" style="font-weight:800">${C.accenture.marca}</span> ` : '') + C.accenture.linea.split(' ').map(w => `<span class="palabra" style="font-weight:600">${w}</span>`).join(' ');
    encajarTodo(root);
    const spans = Array.from(tit.querySelectorAll('.palabra'));
    const labs = Array.from(root.querySelectorAll('.lab-ico'));
    const preg = root.querySelectorAll('.postal-texto')[1];
    sc.after(15000, api.fin);
    sc.run(async () => {
      await sc.wait(300);
      await revelar(sc, spans, 120);
      await sc.wait(500);
      const c0 = 1 * cols + 5;
      labs[c0].classList.add('on');
      await sc.wait(900);
      labs.forEach((el, i) => {
        const d = Math.hypot((i % cols) - 5, Math.floor(i / cols) - 1);
        if (i !== c0) sc.after(d * 230, () => el.classList.add('on'));
      });
      await sc.wait(3300);
      on(preg);
    });
  }

  window.POSTALES = [
    { id: 'gancho', build: gancho, nombre: 'Gancho' },
    { id: 'cifras', build: cifras, nombre: 'Cifras del caso real' },
    { id: 'laboratorio', build: laboratorio, nombre: 'El laboratorio trabaja solo' },
    { id: 'personas', build: personas, nombre: 'Las personas deciden' },
    { id: 'accenture', build: accenture, nombre: 'Accenture · Pregúntanos' }
  ];
})();
