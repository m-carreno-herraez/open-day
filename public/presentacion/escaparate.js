/* ==========================================================================
   MODO ESCAPARATE: cinco postales en bucle, pensadas para entenderse solas.
   Cada postal recibe (root, ámbito, api) y llama a api.fin() al acabar.
   ========================================================================== */
(function () {
  'use strict';
  const { tween, contar, ease, numES, svgEl, pulso, curvaD, encajarTodo } = N;
  const C = CONTENIDO.escaparate;
  const L = CONTENIDO.lab;

  /* Fotos de máquinas (la balanza es una ilustración propia en SVG) */
  const FOTO = m => 'img/maquinas/' + (m === 'balanza' ? 'balanza.svg' : m + '.png');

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
    const xs = [350, 655, 960, 1265, 1570], BY = 716, BTOP = BY - 46;
    root.innerHTML = `<svg class="lleno" viewBox="0 0 1920 1080">
        <g class="cables"></g>
        ${maqs.map((m, i) => `<g class="slot foto oculto" transform="translate(${xs[i]} 895)"><g class="foto-in" style="animation-delay:-${(i * .45).toFixed(2)}s">
          <image href="${FOTO(m)}" x="-115" y="-115" width="230" height="230" preserveAspectRatio="xMidYMid meet"/></g></g>`).join('')}
        ${maqs.map((m, i) => ICO.bocadillo(xs[i], BY, i, 'oculto')).join('')}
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
      xs.forEach(x => gCables.appendChild(svgEl('path', { class: 'cable dibuja', d: curvaD([960, 580], [x, BTOP], { alto: -10 }) })));
      await sc.wait(500);
      const orden = [2, 1, 3, 0, 4];
      for (const i of orden) { bocas[i].classList.add('uni'); slots[i].classList.add('luz'); await sc.wait(150); }
      await sc.wait(300);
      for (const i of orden) { slots[i].classList.add('activa'); await sc.wait(120); }
      for (;;) {
        const i = Math.floor(Math.random() * 5);
        pulso(sc, gPul, [960, 580], [xs[i], BTOP], { alto: -10, dur: 600 }).then(() => pulso(sc, gPul, [xs[i], BTOP], [960, 580], { alto: -10, dur: 600, vuelta: true }));
        await sc.wait(420);
      }
    });
  }

  /* ---------- 2 · Cifras del caso real ---------- */
  function cifras(root, sc, api) {
    api.capa('3d', { mode: 'work', dim: .58 });
    const G = C.cifras.golpes;
    const numerica = g => g.desde != null && g.hasta != null;
    const fin = g => g.despues || (numerica(g) ? numES(g.hasta, g.hasta % 1 ? 1 : 0) + ' %' : '');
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
    sc.after(60000, api.fin);   /* por si acaso: normalmente acaba sola tras el resumen */
    sc.run(async () => {
      await sc.wait(300); on(tit); await sc.wait(400); on(pil);
      await sc.wait(3800); on(tit, false); on(pil, false);
      for (let i = 0; i < 3; i++) {
        const g = golpes[i], ant = g.querySelector('.antes'), des = g.querySelector('.despues');
        await sc.wait(600);
        on(g);
        if (ant) {
          await sc.wait(1100); ant.classList.add('tachado');
          await sc.wait(800); on(des);
        } else if (numerica(G[i])) {
          on(des);
          const d = G[i].hasta % 1 ? 1 : 0;
          await contar(sc, des, G[i].desde, G[i].hasta, 2200, v => numES(v, v >= G[i].hasta - .05 ? d : 0) + ' %');
        } else on(des);
        await sc.wait(6000);   /* tiempo para leer cada cifra */
        on(g, false);
      }
      await sc.wait(500);
      api.capa3d({ dim: .68 });
      on(tres);
      await sc.wait(9000);    /* tiempo para leer el resumen */
      api.fin();
    });
  }

  /* ---------- 2 · El problema: la línea de tiempo de un fármaco ---------- */
  function problema(root, sc, api) {
    const P = C.problema;
    const X0 = 200, X1 = 1500, Y = 700;
    const total = P.fases.reduce((t, f) => t + f[1], 0);
    const xa = v => X0 + (X1 - X0) * v / total;
    let acc = 0;
    const segs = P.fases.map(([n, d]) => { const g = { n, a: acc, b: acc + d }; acc += d; return g; });
    const [r0, r1] = P.rango || [0, total];
    let ticks = '';
    for (let k = 0; k <= total; k++) {
      ticks += `<line class="lt-tick" x1="${xa(k)}" x2="${xa(k)}" y1="${Y + 18}" y2="${Y + (k % 5 ? 28 : 38)}"/>`;
      if (k % 5 === 0) ticks += `<text class="lt-anio" x="${xa(k)}" y="${Y + 130}" text-anchor="middle">${k}</text>`;
    }
    root.innerHTML = `<div class="postal-texto t-xl" data-alto="330" style="top:96px"></div>
      <svg class="lleno linea-tiempo" viewBox="0 0 1920 1080">
        <g class="lt-linea">
          ${segs.map((g, i) => `<rect class="lt-seg lt-s${i % 2}" x="${xa(g.a) + 3}" y="${Y - 11}" width="${xa(g.b) - xa(g.a) - 6}" height="22" rx="11"/>`).join('')}
          <rect class="lt-relleno" x="${X0}" y="${Y - 11}" width="0" height="22" rx="11"/>
          ${ticks}
          ${segs.map(g => `<text class="lt-fase" x="${(xa(g.a) + xa(g.b)) / 2}" y="${Y + 82}" text-anchor="middle">${g.n}</text>`).join('')}
        </g>
        <g class="lt-rango oculto"><path d="M${xa(r0)} ${Y - 46} v-18 H${xa(r1)} v18"/><text x="${(xa(r0) + xa(r1)) / 2}" y="${Y - 84}" text-anchor="middle">${P.rangoTexto || ''}</text></g>
        <g class="lt-meta oculto">${ICO.persona(X1 + 130, Y - 6, .5)}<text class="lt-fase on" x="${X1 + 130}" y="${Y + 82}" text-anchor="middle">${P.meta || ''}</text></g>
        <g class="lt-cursor oculto" transform="translate(${X0} ${Y})"><circle r="19"/><text class="lt-cuenta" y="-46" text-anchor="middle">0</text></g>
      </svg>`;
    const spans = palabras(root.querySelector('.postal-texto'), P.texto, P.morado);
    encajarTodo(root);
    const linea = root.querySelector('.lt-linea'), relleno = root.querySelector('.lt-relleno');
    const cursor = root.querySelector('.lt-cursor'), cuenta = root.querySelector('.lt-cuenta');
    const fases = Array.from(root.querySelectorAll('.lt-linea .lt-fase'));
    const rango = root.querySelector('.lt-rango'), meta = root.querySelector('.lt-meta');
    const st = { v: 0 };
    const put = () => {
      const x = xa(st.v);
      cursor.setAttribute('transform', `translate(${x.toFixed(1)} ${Y})`);
      relleno.setAttribute('width', Math.max(0, x - X0).toFixed(1));
      const n = Math.floor(st.v + .001);
      cuenta.textContent = n + (n === 1 ? ' año' : ' años');
      segs.forEach((g, i) => fases[i].classList.toggle('on', st.v >= g.a));
    };
    linea.style.opacity = 0;
    sc.after(32000, api.fin);
    sc.run(async () => {
      await sc.wait(300);
      await revelar(sc, spans, 100);
      await sc.wait(500);
      linea.style.transition = 'opacity .7s'; linea.style.opacity = 1;
      await sc.wait(600);
      cursor.classList.remove('oculto'); put();
      await tween(sc, st, { v: total }, 9000, ease.inOut, put);
      meta.classList.remove('oculto'); meta.classList.add('llega');
      await sc.wait(500);
      cuenta.classList.add('oculto');
      rango.classList.remove('oculto');
      await sc.wait(4200);
      api.fin();
    });
  }

  /* ---------- 3 · La IA maneja el laboratorio (visto desde arriba) ----------
     Planta sencilla: cinco puestos, el agente en el centro y una muestra que va
     de puesto en puesto. En cada vuelta falla uno (rojo) y el agente lo arregla (verde). */
  const ICONOS_PLANTA = {
    microscopio: '<circle r="44"/><circle r="18"/><g class="rotor"><circle class="hueco" r="34"/><circle class="pz" cx="0" cy="-30" r="7"/><circle class="pz" cx="26" cy="15" r="7"/><circle class="pz" cx="-26" cy="15" r="7"/></g>',
    pipeteador: '<rect x="-50" y="-34" width="100" height="68" rx="10"/>' + [-30, -10, 10, 30].map(x => [-16, 0, 16].map(y => `<circle class="pz" cx="${x}" cy="${y}" r="5"/>`).join('')).join(''),
    brazo: '<circle r="20"/><g class="brazo-g"><circle class="hueco" r="58"/><path d="M0 0 L34 -28 L54 10"/><circle class="pz" cx="34" cy="-28" r="7"/><path d="M48 18 l12 -4 M50 4 l12 4"/></g>',
    centrifuga: '<circle r="44"/><g class="rotor"><circle class="hueco" r="36"/>' + [0, 60, 120, 180, 240, 300].map(g => `<circle class="pz" cx="${(28 * Math.cos(g * Math.PI / 180)).toFixed(1)}" cy="${(28 * Math.sin(g * Math.PI / 180)).toFixed(1)}" r="7"/>`).join('') + '</g>',
    lector: '<rect x="-52" y="-38" width="104" height="76" rx="12"/><rect x="-36" y="-22" width="72" height="44" rx="6"/><path d="M-22 -8 h44 M-22 8 h30"/>'
  };
  let vuelta = 0;
  function fronteras(root, sc, api) {
    const F = C.fronteras;
    const xs = [354, 622, 890, 1158, 1426], Y = 640, core = [890, 900];
    const fallo = [3, 1, 4][vuelta++ % 3];
    root.innerHTML = `<div class="postal-arriba">
        <div class="t-xl" data-alto="125"></div>
        <div class="postal-sub2 aparece" data-alto="140">${F.sub}</div>
      </div>
      <svg class="lleno planta" viewBox="0 0 1920 1080">
        <rect class="pl-sala" x="140" y="470" width="1500" height="560" rx="44"/>
        <rect class="pl-mesa" x="220" y="545" width="1340" height="190" rx="28"/>
        <g class="pl-cables">${xs.map(x => `<path class="pl-cable" d="${curvaD(core, [x, Y + 132], { alto: 40 })}"/>`).join('')}</g>
        ${F.puestos.map((p, i) => `<g class="pl-puesto oculto" transform="translate(${xs[i]} ${Y})"><rect class="pl-base" x="-72" y="-72" width="144" height="144" rx="26"/><g class="pl-ico">${ICONOS_PLANTA[p.k] || ''}</g></g>`).join('')}
        ${F.puestos.map((p, i) => `<text class="pl-nombre oculto" x="${xs[i]}" y="${Y + 112}" text-anchor="middle">${p.nombre}</text>`).join('')}
        <circle class="pl-muestra oculto" r="15" cx="${xs[0] - 130}" cy="${Y}"/>
        ${ICO.nucleo(core[0], core[1], 44, 'pl-nuc oculto')}
        <g class="pulsos"></g>
      </svg>`;
    const spans = palabras(root.querySelector('.postal-arriba .t-xl'), F.titulo, F.morado);
    const sub = root.querySelector('.postal-sub2');
    encajarTodo(root);
    const puestos = Array.from(root.querySelectorAll('.pl-puesto')), nombres = Array.from(root.querySelectorAll('.pl-nombre'));
    const muestra = root.querySelector('.pl-muestra'), nuc = root.querySelector('.pl-nuc');
    const cables = Array.from(root.querySelectorAll('.pl-cable')), gP = root.querySelector('.pulsos');
    const m = { x: xs[0] - 130 };
    const putM = () => muestra.setAttribute('cx', m.x.toFixed(1));
    sc.after(40000, api.fin);
    sc.run(async () => {
      await sc.wait(300);
      await revelar(sc, spans, 100);
      await sc.wait(300); on(sub);
      await sc.wait(700);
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
          await sc.wait(800);
          p.classList.add('mal'); nuc.classList.add('piensa');
          await sc.wait(1300);
          for (let k = 0; k < 3; k++) await pulso(sc, gP, core, [xs[i], Y + 132], { alto: 40, dur: 420 });
          p.classList.remove('mal'); p.classList.add('bien'); nuc.classList.remove('piensa');
          await sc.wait(1400);
        } else await sc.wait(1200);
        pulso(sc, gP, [xs[i], Y + 132], core, { alto: 40, dur: 520, vuelta: true });
        p.classList.remove('activa'); p.classList.add('hecho');
      }
      await tween(sc, m, { x: xs[4] + 130 }, 700, ease.inOut, putM);
      muestra.classList.add('oculto');
      await sc.wait(2600);
      api.fin();
    });
  }

  /* ---------- 4 · MHS: la IA se enchufa a las máquinas ---------- */
  function mhs(root, sc, api) {
    const M = C.mhs;
    const maqs = ['balanza', 'centrifuga', 'pipeteador', 'camara', 'brazo'];
    const S = [960, 760], core = [330, 760];
    const pos = [-32, -16, 0, 16, 32].map(g => [S[0] + 420 * Math.cos(g * Math.PI / 180), S[1] + 420 * Math.sin(g * Math.PI / 180)]);
    const P0 = 690, P1 = 906;            /* clavija: suelta → enchufada */
    root.innerHTML = `<div class="postal-arriba">
        <div class="t-xl" data-alto="250"></div>
        <div class="postal-letra aparece" data-alto="110">${M.letra}</div>
      </div>
      <svg class="lleno mhs-enchufe" viewBox="0 0 1920 1080">
        <g class="me-cables">${pos.map(p => `<path class="me-cable" d="M${S[0] + 60} ${S[1]} L${(p[0] - 64).toFixed(0)} ${p[1].toFixed(0)}"/>`).join('')}</g>
        <path class="me-cable-ia" d=""/>
        <circle class="me-chispa" cx="${S[0] - 40}" cy="${S[1]}" r="160"/>
        <g class="me-toma" transform="translate(${S[0]} ${S[1]})"><rect class="caja" x="-60" y="-84" width="120" height="168" rx="26"/>
          <rect class="agujero" x="-60" y="-36" width="28" height="16" rx="4"/><rect class="agujero" x="-60" y="20" width="28" height="16" rx="4"/></g>
        <g class="me-clavija"><rect class="cuerpo" x="-112" y="-46" width="92" height="92" rx="20"/><rect class="pata" x="-22" y="-32" width="48" height="12" rx="3"/><rect class="pata" x="-22" y="20" width="48" height="12" rx="3"/></g>
        ${pos.map((p, i) => `<g class="me-maq" transform="translate(${p[0].toFixed(0)} ${p[1].toFixed(0)})"><image href="${FOTO(maqs[i])}" x="-60" y="-60" width="120" height="120" preserveAspectRatio="xMidYMid meet"/></g>`).join('')}
        ${ICO.nucleo(core[0], core[1], 56, 'me-nuc emite')}
        <g class="pulsos"></g>
      </svg>`;
    const spans = palabras(root.querySelector('.postal-arriba .t-xl'), M.titulo, M.morado);
    const letra = root.querySelector('.postal-letra');
    encajarTodo(root);
    const clav = root.querySelector('.me-clavija'), cableIA = root.querySelector('.me-cable-ia'), toma = root.querySelector('.me-toma');
    const chispa = root.querySelector('.me-chispa'), cables = Array.from(root.querySelectorAll('.me-cable'));
    const maqEls = Array.from(root.querySelectorAll('.me-maq')), gP = root.querySelector('.pulsos');
    const st = { x: P0 };
    const put = () => { clav.setAttribute('transform', `translate(${st.x.toFixed(1)} ${S[1]})`); cableIA.setAttribute('d', `M${core[0] + 56} ${S[1]} H${(st.x - 112).toFixed(1)}`); };
    put();
    sc.after(30000, api.fin);
    sc.run(async () => {
      await sc.wait(300);
      await revelar(sc, spans, 100);
      await sc.wait(300); on(letra);
      await sc.wait(1200);
      await tween(sc, st, { x: P1 }, 900, ease.in, put);
      toma.classList.add('on'); chispa.classList.add('va');
      await sc.wait(350);
      for (let i = 0; i < 5; i++) { cables[i].classList.add('on'); maqEls[i].classList.add('on'); await sc.wait(160); }
      await sc.wait(400);
      sc.after(11000, api.fin);
      for (;;) {
        const i = Math.floor(Math.random() * 5);
        await pulso(sc, gP, [core[0] + 56, S[1]], [S[0] - 60, S[1]], { alto: 0, dur: 380 });
        pulso(sc, gP, [S[0] + 60, S[1]], [pos[i][0] - 64, pos[i][1]], { alto: 0, dur: 420 })
          .then(() => pulso(sc, gP, [pos[i][0] - 64, pos[i][1]], [S[0] + 60, S[1]], { alto: 0, dur: 420, vuelta: true }));
        await sc.wait(160);
      }
    });
  }

  /* ---------- 6 · Accenture: pregúntanos ---------- */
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
    { id: 'problema', build: problema, nombre: '10 a 15 años por fármaco' },
    { id: 'fronteras', build: fronteras, nombre: 'La IA maneja el laboratorio' },
    { id: 'mhs', build: mhs, nombre: 'MHS: el enchufe universal' },
    { id: 'cifras', build: cifras, nombre: 'Datos reales' },
    { id: 'accenture', build: accenture, nombre: 'Accenture · Pregúntanos' }
  ];
})();
