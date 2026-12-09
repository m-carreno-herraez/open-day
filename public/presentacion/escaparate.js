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
    const xs = [350, 655, 960, 1265, 1570];
    root.innerHTML = `<svg class="lleno" viewBox="0 0 1920 1080">
        <g class="cables"></g>
        ${maqs.map((m, i) => `<g class="slot foto oculto" transform="translate(${xs[i]} 885)"><g class="foto-in" style="animation-delay:-${(i * .45).toFixed(2)}s">
          <rect class="foto-fondo" x="-120" y="-120" width="240" height="240" rx="34"/>
          <image href="img/maquinas/${m}.png" x="-104" y="-104" width="208" height="208" preserveAspectRatio="xMidYMid meet"/></g></g>`).join('')}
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

  /* ---------- 3 · El laboratorio trabaja solo (visto desde arriba) ----------
     Planta sencilla: cinco puestos en la mesa, el agente en el centro y una
     muestra que va de puesto en puesto. En una vuelta falla un puesto y el
     agente lo corrige. El texto grande de arriba cuenta cada momento. */
  const PUESTOS = [
    { k: 'entrada', ico: '<rect x="-46" y="-20" width="92" height="40" rx="10"/><circle cx="-24" cy="0" r="9"/><circle cx="0" cy="0" r="9"/><circle cx="24" cy="0" r="9"/>' },
    { k: 'balanza', ico: '<rect x="-38" y="-38" width="76" height="76" rx="12"/><circle r="22"/>' },
    { k: 'pipeteador', ico: '<rect x="-50" y="-34" width="100" height="68" rx="10"/>' + [-30, -10, 10, 30].map(x => [-16, 0, 16].map(y => `<circle class="pz" cx="${x}" cy="${y}" r="5"/>`).join('')).join('') },
    { k: 'centrifuga', ico: '<circle r="44"/><g class="rotor">' + [0, 60, 120, 180, 240, 300].map(g => `<circle class="pz" cx="${(28 * Math.cos(g * Math.PI / 180)).toFixed(1)}" cy="${(28 * Math.sin(g * Math.PI / 180)).toFixed(1)}" r="7"/>`).join('') + '</g>' },
    { k: 'hplc', ico: '<rect x="-50" y="-36" width="100" height="72" rx="10"/><path d="M-34 -14 h68 M-34 0 h68 M-34 14 h40"/>' }
  ];
  let vuelta = 0;
  function laboratorio(root, sc, api) {
    const xs = [354, 622, 890, 1158, 1426], Y = 640, core = [890, 900];
    const fallo = [3, 1, 4][vuelta++ % 3];
    root.innerHTML = `<div class="postal-texto t-xl lab-txt" data-alto="300" style="top:96px"></div>
      <svg class="lleno planta" viewBox="0 0 1920 1080">
        <rect class="pl-sala" x="140" y="470" width="1500" height="560" rx="44"/>
        <rect class="pl-mesa" x="220" y="545" width="1340" height="190" rx="28"/>
        <g class="pl-cables">${xs.map(x => `<path class="pl-cable" d="${curvaD(core, [x, Y + 132], { alto: 40 })}"/>`).join('')}</g>
        ${PUESTOS.map((p, i) => `<g class="pl-puesto oculto" transform="translate(${xs[i]} ${Y})"><rect class="pl-base" x="-72" y="-72" width="144" height="144" rx="26"/><g class="pl-ico">${p.ico}</g></g>`).join('')}
        ${PUESTOS.map((p, i) => `<text class="pl-nombre oculto" x="${xs[i]}" y="${Y + 112}" text-anchor="middle">${L.nombres[p.k]}</text>`).join('')}
        <circle class="pl-muestra oculto" r="15" cx="${xs[0] - 130}" cy="${Y}"/>
        ${ICO.nucleo(core[0], core[1], 44, 'pl-nuc oculto')}
        <g class="pulsos"></g>
      </svg>`;
    const txt = root.querySelector('.lab-txt');
    const puestos = Array.from(root.querySelectorAll('.pl-puesto')), nombres = Array.from(root.querySelectorAll('.pl-nombre'));
    const muestra = root.querySelector('.pl-muestra'), nuc = root.querySelector('.pl-nuc');
    const cables = Array.from(root.querySelectorAll('.pl-cable')), gP = root.querySelector('.pulsos');
    const m = { x: xs[0] - 130 };
    const putM = () => muestra.setAttribute('cx', m.x.toFixed(1));
    async function decir(t, cls) {
      txt.classList.add('sale', 'off');
      await sc.wait(350);
      txt.className = 'postal-texto t-xl lab-txt sale off ' + (cls || '');
      txt.textContent = t;
      N.encajar(txt);
      void txt.offsetWidth;
      txt.classList.remove('off');
    }
    txt.textContent = C.laboratorio.inicio;
    N.encajar(txt);
    txt.classList.add('sale', 'off');
    sc.after(40000, api.fin);
    sc.run(async () => {
      await sc.wait(200); txt.classList.remove('off');
      await sc.wait(500);
      for (let i = 0; i < 5; i++) { puestos[i].classList.remove('oculto'); nombres[i].classList.remove('oculto'); await sc.wait(120); }
      nuc.classList.remove('oculto'); nuc.classList.add('emite');
      cables.forEach(cb => cb.classList.add('on'));
      await sc.wait(500);
      muestra.classList.remove('oculto');
      for (let i = 0; i < 5; i++) {
        const p = puestos[i];
        await pulso(sc, gP, core, [xs[i], Y + 132], { alto: 40, dur: 520 });
        await tween(sc, m, { x: xs[i] }, 700, ease.inOut, putM);
        p.classList.add('activa');
        if (i === fallo) {
          await sc.wait(700);
          p.classList.add('mal'); nuc.classList.add('piensa');
          await decir(C.laboratorio.detecta, 'fallo');
          await sc.wait(1200);
          for (let k = 0; k < 3; k++) { await pulso(sc, gP, core, [xs[i], Y + 132], { alto: 40, dur: 420 }); }
          p.classList.remove('mal'); p.classList.add('bien'); nuc.classList.remove('piensa');
          await decir(C.laboratorio.fin, 'ok');
          await sc.wait(1600);
        } else await sc.wait(1100);
        pulso(sc, gP, [xs[i], Y + 132], core, { alto: 40, dur: 520, vuelta: true });
        p.classList.remove('activa'); p.classList.add('hecho');
      }
      await tween(sc, m, { x: xs[4] + 130 }, 700, ease.inOut, putM);
      muestra.classList.add('oculto');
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
