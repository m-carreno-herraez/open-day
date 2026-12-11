/* ==========================================================================
   TEMAS A DEMANDA (1-8). Cada tema construye su lienzo una vez y expone
   paso(i, ámbitoDelPaso): pone la escena en el estado del paso i y anima
   lo nuevo. Así se puede avanzar y retroceder sin acumular nada.
   ========================================================================== */
(function () {
  'use strict';
  const { tween, contar, ease, numES, svgEl, pulso, curvaD } = N;
  const TX = CONTENIDO.temas;
  const L = CONTENIDO.lab;
  const R = CONTENIDO.real;
  const $ = (root, s) => root.querySelector(s);
  const $$ = (root, s) => Array.from(root.querySelectorAll(s));
  const on = (el, v) => el.classList.toggle('on', v !== false);
  const minus = s => s.charAt(0).toLowerCase() + s.slice(1);
  const cls = (el, c, v) => el.classList.toggle(c, v !== false);
  const marcaOk = (x, y) => `<g transform="translate(${x} ${y})"><g class="marca-ok"><circle r="30"/><path d="M-13 1 l9 9 l17 -18"/></g></g>`;
  const marcaMal = (x, y) => `<g class="mm" transform="translate(${x} ${y})"><g class="marca-mal"><circle r="30"/><path d="M-11 -11 l22 22 M11 -11 l-22 22"/></g></g>`;
  function chip(x, y, texto) {
    const w = texto.length * 21 + 56;
    return `<g class="chip-cap" transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-30" width="${w}" height="60" rx="30"/><text y="12" text-anchor="middle">${texto}</text></g>`;
  }
  /* Bucle de destellos ida y vuelta entre el núcleo y varios destinos. */
  function bucleDestellos(sc, g, desde, destinos, opts) {
    const o = opts || {};
    sc.run(async () => {
      for (;;) {
        const p = destinos[Math.floor(Math.random() * destinos.length)];
        pulso(sc, g, desde, p, { alto: o.alto || 40, dur: o.dur || 650 })
          .then(() => pulso(sc, g, p, desde, { alto: o.alto || 40, dur: o.dur || 650, vuelta: true }));
        await sc.wait(o.cada || 480);
      }
    });
  }

  /* ======================================================================
     1 · ¿Qué es un agente de IA?
     ====================================================================== */
  function tema1(lz) {
    const nombres = ['Interpreta', 'Planifica', 'Ejecuta', 'Verifica'];
    const cx = 450, cy = 455, Rr = 220;
    const P = [[cx, cy - Rr], [cx + Rr, cy], [cx, cy + Rr], [cx - Rr, cy]];
    const pt = a => [cx + Rr * Math.cos(a), cy + Rr * Math.sin(a)];
    const arcos = [0, 1, 2, 3].map(i => {
      const a0 = (-90 + i * 90 + 24) * Math.PI / 180, a1 = (-90 + i * 90 + 66) * Math.PI / 180;
      const [x0, y0] = pt(a0), [x1, y1] = pt(a1);
      return `<path class="ciclo-arco" d="M${x0} ${y0} A${Rr} ${Rr} 0 0 1 ${x1} ${y1}"/>`;
    }).join('');
    const cards = [['1', 'Pesar', 1060], ['2', 'Disolver', 1340], ['3', 'Medir', 1620]];
    const maqs = ['balanza', 'bano', 'medidor'];
    lz.innerHTML = `<svg class="lleno" viewBox="0 0 1920 1080">
      ${arcos}
      ${nombres.map((n, i) => `<g class="ciclo-nodo" transform="translate(${P[i][0]} ${P[i][1]})"><circle r="98"/><text y="11" text-anchor="middle">${n}</text></g>`).join('')}
      <circle class="ciclo-bola oculto" r="14" cx="${cx}" cy="${cy - Rr}"/>
      <g class="cables"></g>
      ${ICO.nucleo(1340, 300, 50, 'nuc')}
      ${ICO.persona(1760, 300, .5, 'per oculto')}
      <g class="msg oculto"><rect x="-260" y="-52" width="520" height="104" rx="52" fill="#f4f1f8"/><text y="15" text-anchor="middle" style="font:700 44px var(--font);fill:#16111d">Analiza esta muestra</text></g>
      ${cards.map(([n, t, x]) => `<g class="plan-card oculto" transform="translate(${x} 440)"><rect x="-125" y="-48" width="250" height="96" rx="22"/><text x="-92" y="15" class="pn">${n}</text><text x="-58" y="15">${t}</text></g>`).join('')}
      ${maqs.map((m, i) => ICO.maquina(m, cards[i][2] - 100, 560, .83, 'oculto')).join('')}
      <g class="marcas"></g>
      <g class="pulsos"></g>
    </svg>`;
    const nodos = $$(lz, '.ciclo-nodo'), arcosEl = $$(lz, '.ciclo-arco'), bola = $(lz, '.ciclo-bola');
    const msg = $(lz, '.msg'), per = $(lz, '.per'), nuc = $(lz, '.nuc');
    const cardEls = $$(lz, '.plan-card'), slots = $$(lz, '.slot');
    const gC = $(lz, '.cables'), gM = $(lz, '.marcas'), gP = $(lz, '.pulsos');
    const core = [1340, 350];
    function base(i) {
      nodos.forEach((n, k) => on(n, i === 4 || k === i));
      arcosEl.forEach((a, k) => on(a, i === 4 || k === i));
      cls(bola, 'oculto', i !== 4);
      cls(msg, 'oculto', true); cls(per, 'oculto', i !== 0);
      cardEls.forEach(c => cls(c, 'oculto', i < 1));
      slots.forEach(s => { cls(s, 'oculto', i < 2); s.classList.remove('activa', 'mal', 'bien', 'luz'); });
      gC.innerHTML = ''; gM.innerHTML = ''; gP.innerHTML = '';
      nuc.classList.remove('piensa', 'emite');
      if (i >= 1) cards.forEach(([, , x]) => gC.appendChild(svgEl('path', { class: 'cable', d: `M${core[0]} ${core[1]} Q${x} ${core[1] + 10} ${x} 392` })));
      if (i >= 2) cards.forEach(([, , x]) => gC.appendChild(svgEl('path', { class: 'cable', d: `M${x} 488 L${x} 590` })));
    }
    return {
      paso(i, sc) {
        base(i);
        if (i === 0) sc.run(async () => {
          const m = { x: 1560, y: 200, s: .2, o: 0 };
          const put = () => { msg.setAttribute('transform', `translate(${m.x} ${m.y}) scale(${m.s})`); msg.style.opacity = m.o; };
          put(); msg.classList.remove('oculto');
          await sc.wait(500);
          await tween(sc, m, { s: 1, o: 1 }, 600, ease.back, put);
          await sc.wait(1300);
          await tween(sc, m, { x: core[0], y: core[1] - 50, s: .1, o: 0 }, 900, ease.in, put);
          nuc.classList.add('piensa', 'emite');
          await sc.wait(1600); nuc.classList.remove('emite');
        });
        if (i === 1) sc.run(async () => {
          nuc.classList.add('piensa');
          cardEls.forEach(c => c.classList.add('oculto'));
          $$(gC, '.cable').forEach(c => c.classList.add('dibuja'));
          for (const c of cardEls) { await sc.wait(450); c.classList.remove('oculto'); }
          nuc.classList.remove('piensa');
        });
        if (i === 2) sc.run(async () => {
          slots.forEach(s => s.classList.add('oculto'));
          for (const s of slots) { await sc.wait(300); s.classList.remove('oculto'); }
          for (let k = 0; k < 3; k++) {
            const x = cards[k][2];
            await pulso(sc, gP, core, [x, 392], { alto: -20, dur: 600 });
            await pulso(sc, gP, [x, 488], [x, 590], { alto: 0, dur: 300 });
            slots[k].classList.add('activa', 'luz');
            await sc.wait(250);
          }
          bucleDestellos(sc, gP, core, cards.map(c => [c[2], 392]), { alto: -20, cada: 700 });
        });
        if (i === 3) sc.run(async () => {
          slots.forEach(s => s.classList.add('activa'));
          for (let k = 0; k < 3; k++) {
            const x = cards[k][2];
            await pulso(sc, gP, [x, 392], core, { alto: -20, dur: 550, vuelta: true });
            if (k < 2) { slots[k].classList.add('bien'); gM.insertAdjacentHTML('beforeend', marcaOk(x + 118, 396)); }
            else { slots[k].classList.add('mal'); gM.insertAdjacentHTML('beforeend', marcaMal(x + 118, 396)); }
            await sc.wait(350);
          }
          nuc.classList.add('piensa');
          await sc.wait(1300);
          await pulso(sc, gP, core, [cards[2][2], 392], { alto: -20, dur: 600 });
          await pulso(sc, gP, [cards[2][2], 488], [cards[2][2], 590], { alto: 0, dur: 300 });
          await sc.wait(1100);
          slots[2].classList.remove('mal'); slots[2].classList.add('bien');
          const mm = $(gM, '.mm'); if (mm) mm.remove();
          gM.insertAdjacentHTML('beforeend', marcaOk(cards[2][2] + 118, 396));
          nuc.classList.remove('piensa');
        });
        if (i === 4) {
          slots.forEach(s => s.classList.add('activa', 'bien'));
          cards.forEach(([, , x]) => gM.insertAdjacentHTML('beforeend', marcaOk(x + 118, 396)));
          nuc.classList.add('emite');
          const st = { a: -Math.PI / 2 };
          const put = () => { bola.setAttribute('cx', cx + Rr * Math.cos(st.a)); bola.setAttribute('cy', cy + Rr * Math.sin(st.a)); };
          sc.run(async () => { for (;;) { st.a = -Math.PI / 2; await tween(sc, st, { a: Math.PI * 1.5 }, 4000, ease.lin, put); } });
          bucleDestellos(sc, gP, core, cards.map(c => [c[2], 392]), { alto: -20, cada: 600 });
        }
      }
    };
  }

  /* ======================================================================
     2 · El problema
     ====================================================================== */
  function tema2(lz) {
    const maqs = ['balanza', 'centrifuga', 'camara', 'brazo'];
    const xs = [300, 640, 980, 1320], NX = 1660, MY = 520;
    const enredos = xs.map((x, i) => {
      const k = i * 37;
      return `M${x} ${MY + 40} C${x + 120 - k} ${MY - 120} ${700 + k} ${430} ${820 + i * 18} ${300}`;
    });
    const enredos2 = xs.map((x, i) => `M${x + 20} ${MY + 40} C${x - 90 + i * 40} ${MY - 160} ${900 - i * 30} ${470} ${840 + i * 14} ${300}`);
    lz.innerHTML = `<svg class="lleno" viewBox="0 0 1920 1080">
      <g class="enredos"></g>
      <g class="ordenador oculto" transform="translate(830 240)"><rect x="-120" y="-80" width="240" height="160" rx="16"/><rect class="scr" x="-100" y="-62" width="200" height="110" rx="6"/><rect x="-30" y="80" width="60" height="30"/><rect x="-80" y="108" width="160" height="16" rx="6"/></g>
      <g class="llave-g oculto" transform="translate(1010 200)"><g class="llave"><path d="M0 -40 a28 28 0 1 0 22 46 l70 70 l18 -18 l-70 -70 a28 28 0 0 0 -40 -28 l20 20 l-6 20 l-20 6z"/></g></g>
      ${maqs.map((m, i) => ICO.maquina(m, xs[i] - 108, MY, .9)).join('')}
      ${maqs.map((m, i) => ICO.bocadillo(xs[i], MY - 70, i)).join('')}
      ${ICO.maquina('lector', NX - 108, MY, .9, 'nueva oculto')}
      ${ICO.bocadillo(NX, MY - 70, 5, 'nueva-b oculto')}
      <g class="calendario oculto" transform="translate(1660 240)"><rect class="hoja" x="-150" y="-120" width="300" height="250" rx="24"/><rect class="cab" x="-150" y="-120" width="300" height="70" rx="24"/><rect class="cab" x="-150" y="-80" width="300" height="30"/>
        <text class="peq unidad" y="-74" text-anchor="middle">SEMANA</text><g class="paginas"></g></g>
    </svg>`;
    const bocas = $$(lz, '.bocadillo'), gE = $(lz, '.enredos'), pc = $(lz, '.ordenador'), llave = $(lz, '.llave-g');
    const nueva = $(lz, '.nueva'), nuevaB = $(lz, '.nueva-b'), cal = $(lz, '.calendario'), pags = $(lz, '.paginas'), uni = $(lz, '.unidad');
    function pagina(txt) {
      const old = $$(pags, '.pagina');
      old.forEach(o => { o.classList.add('vuela'); setTimeout(() => o.remove(), 400); });
      pags.insertAdjacentHTML('beforeend', `<g class="pagina"><rect class="hoja" x="-150" y="-50" width="300" height="180" rx="24"/><text y="70" text-anchor="middle">${txt}</text></g>`);
    }
    async function pasar(sc, lista, gap) {
      for (const [u, n] of lista) { uni.textContent = u; pagina(n); await sc.wait(gap); }
    }
    const SEC = [['SEMANA', '1'], ['SEMANA', '2'], ['SEMANA', '3'], ['SEMANA', '5'], ['SEMANA', '8'], ['MES', '3'], ['MES', '4'], ['MES', '6']];
    function base(i) {
      bocas.forEach(b => cls(b, 'callado', i >= 1 && !b.classList.contains('nueva-b')));
      cls(pc, 'oculto', i < 1); cls(llave, 'oculto', i < 1); cls(cal, 'oculto', i < 1);
      cls(nueva, 'oculto', i < 2); cls(nuevaB, 'oculto', i < 2);
      gE.innerHTML = '';
      pags.innerHTML = '';
      if (i >= 1) [...enredos, ...enredos2].forEach(d => gE.appendChild(svgEl('path', { class: 'enredo', d, style: 'animation:none;stroke-dashoffset:0' })));
    }
    return {
      paso(i, sc) {
        base(i);
        if (i === 1) sc.run(async () => {
          gE.innerHTML = '';
          [...enredos, ...enredos2].forEach((d, k) => sc.after(k * 260, () => gE.appendChild(svgEl('path', { class: 'enredo', d }))));
          uni.textContent = 'SEMANA'; pagina('1');
          await sc.wait(900);
          await pasar(sc, SEC.slice(1), 650);
        });
        if (i === 2) sc.run(async () => {
          uni.textContent = 'MES'; pagina('6');
          const p = { x: 2100 };
          const slot = nueva, b = nuevaB;
          const put = () => { slot.setAttribute('transform', `translate(${p.x - 108} ${MY}) scale(.9)`); b.setAttribute('transform', `translate(${p.x} ${MY - 70})`); };
          put();
          await tween(sc, p, { x: NX }, 1100, ease.out, put);
          await sc.wait(500);
          uni.textContent = 'SEMANA'; pagina('1');
          gE.appendChild(svgEl('path', { class: 'enredo', d: `M${NX} ${MY + 40} C${NX - 200} ${MY - 200} ${1100} ${420} ${900} ${300}` }));
          await sc.wait(900);
          await pasar(sc, SEC.slice(1, 6), 650);
        });
      }
    };
  }

  /* ======================================================================
     3 · La idea (MHS)
     ====================================================================== */
  function tema3(lz) {
    const maqs = ['balanza', 'centrifuga', 'pipeteador', 'camara', 'brazo'];
    const caps = ['Pesar', 'Centrifugar', 'Pipetear', 'Fotografiar', 'Mover'];
    const xs = [290, 625, 960, 1295, 1630], MY = 470;
    const core = [960, 205];
    lz.innerHTML = `<svg class="lleno" viewBox="0 0 1920 1080">
      <defs><linearGradient id="gBarrido" x1="0" x2="1"><stop offset="0" stop-color="#A100FF" stop-opacity="0"/><stop offset=".5" stop-color="#A100FF" stop-opacity=".45"/><stop offset="1" stop-color="#A100FF" stop-opacity="0"/></linearGradient></defs>
      <rect class="barrido" x="-400" y="150" width="400" height="640" fill="url(#gBarrido)" opacity="0"/>
      <g class="cables"></g>
      ${maqs.map((m, i) => ICO.maquina(m, xs[i] - 96, MY, .8)).join('')}
      ${maqs.map((m, i) => ICO.bocadillo(xs[i], MY - 50, i)).join('')}
      ${caps.map((c, i) => chip(xs[i], 712, c)).join('')}
      <circle class="radar" cx="${core[0]}" cy="${core[1]}" r="900"/><circle class="radar r2" cx="${core[0]}" cy="${core[1]}" r="900"/>
      ${ICO.nucleo(core[0], core[1], 50, 'nuc oculto')}
      <g class="pulsos"></g>
    </svg>
    <div class="mhs-big aparece"><div class="l">MHS</div><div class="n">Model Hardware Standard</div><div class="b">Research preview</div></div>`;
    const bocas = $$(lz, '.bocadillo'), slots = $$(lz, '.slot'), chips = $$(lz, '.chip-cap');
    const barr = $(lz, '.barrido'), nuc = $(lz, '.nuc'), radares = $$(lz, '.radar');
    const gC = $(lz, '.cables'), gP = $(lz, '.pulsos'), big = $(lz, '.mhs-big');
    const tops = xs.map(x => [x, MY + 30]);
    function base(i) {
      bocas.forEach(b => { cls(b, 'uni', i >= 1); cls(b, 'callado', i >= 1); });
      slots.forEach(s => { s.classList.remove('luz', 'activa', 'apagada'); if (i >= 2) s.classList.add('luz', 'activa'); if (i >= 3) s.classList.add('apagada'); });
      chips.forEach(c => { on(c, i >= 1 && i < 3); });
      cls(nuc, 'oculto', i < 1 || i >= 3); nuc.classList.remove('emite');
      radares.forEach(r => r.classList.remove('va'));
      gC.innerHTML = ''; gP.innerHTML = '';
      if (i === 2) tops.forEach(p => gC.appendChild(svgEl('path', { class: 'cable', d: curvaD([core[0], core[1] + 50], p, { alto: -30 }) })));
      on(big, i >= 3);
      barr.setAttribute('opacity', 0);
    }
    return {
      paso(i, sc) {
        base(i);
        if (i === 0) sc.run(async () => {
          await sc.wait(1200);
          const b = { x: -400 };
          barr.setAttribute('opacity', 1);
          const done = new Set();
          await tween(sc, b, { x: 1920 }, 2600, ease.inOut, () => {
            barr.setAttribute('x', b.x);
            xs.forEach((x, k) => { if (!done.has(k) && b.x + 200 > x) { done.add(k); bocas[k].classList.add('uni'); slots[k].classList.add('luz'); } });
          });
          barr.setAttribute('opacity', 0);
        });
        if (i === 1) sc.run(async () => {
          chips.forEach(c => on(c, false));
          await sc.wait(300);
          nuc.classList.add('emite');
          radares[0].classList.add('va'); sc.after(1300, () => radares[1].classList.add('va'));
          await sc.wait(900);
          for (let k = 0; k < 5; k++) { slots[k].classList.add('luz'); on(chips[k]); await sc.wait(480); }
        });
        if (i === 2) {
          nuc.classList.add('emite');
          $$(gC, '.cable').forEach(c => c.classList.add('dibuja'));
          bucleDestellos(sc, gP, [core[0], core[1] + 50], tops, { alto: -30, cada: 300, dur: 700 });
        }
      }
    };
  }

  /* ======================================================================
     2 · El problema y el MHS: encadena las dos escenas anteriores
     (los 3 primeros pasos son los del problema; el resto, los del MHS)
     ====================================================================== */
  function temaProblemaMhs(lz) {
    lz.innerHTML = '<div class="sub-escena lleno"></div><div class="sub-escena lleno fuera"></div>';
    const [a, b] = lz.children;
    const A = tema2(a), B = tema3(b), N_PROBLEMA = 3;
    return {
      paso(i, sc) {
        const mhs = i >= N_PROBLEMA;
        a.classList.toggle('fuera', mhs); b.classList.toggle('fuera', !mhs);
        if (mhs) B.paso(i - N_PROBLEMA, sc); else A.paso(i, sc);
      }
    };
  }

  /* ======================================================================
     3 · Más sobre el MHS: los seis experimentos publicados, con enlace
     ====================================================================== */
  function temaExperimentos(lz) {
    const T = TX.find(t => t.experimentos) || { experimentos: [] };
    const flecha = '<svg class="ir" viewBox="0 0 24 24"><path d="M7 17 L17 7 M9 7 H17 V15"/></svg>';
    lz.innerHTML = `<div class="exp-grid">${T.experimentos.map(e => `<a class="exp aparece" href="${T.url}#${e.id}" target="_blank" rel="noopener">${flecha}
        <div class="soc">${e.socio}</div><div class="tit">${e.titulo}</div><div class="res">${e.resumen}</div>
        ${e.dato ? `<div class="dato">${e.dato}</div>` : ''}</a>`).join('')}</div>
      <div class="exp-fuente aparece">${T.fuente || ''}</div>`;
    const partes = $$(lz, '.aparece');
    return { paso(i, sc) { sc.run(async () => { for (const p of partes) { await sc.wait(110); on(p); } }); } };
  }

  /* ======================================================================
     4 · El caso real (escena 3D + tarjetas)
     ====================================================================== */
  function tema4(lz, sc0, api) {
    const T = R.tarjetas;
    const puntos = Array.from({ length: 700 }, () => '<i></i>').join('');
    /* orden aleatorio fijo para que los pocillos rojos queden repartidos */
    const orden = Array.from({ length: 700 }, (_, k) => k);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let k = 699; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [orden[k], orden[j]] = [orden[j], orden[k]]; }
    const instr = Array.from({ length: 6 }, () => `<div><svg viewBox="0 0 120 120"><rect x="14" y="30" width="92" height="70" rx="14" fill="none" stroke="#e3d6f5" stroke-width="7"/><rect x="28" y="44" width="40" height="22" rx="5" fill="#c27cff"/><circle cx="88" cy="84" r="7" fill="#2fe3a2"/></svg></div>`).join('');
    lz.innerHTML = `<div class="banda-alta"></div><div class="banda-baja"></div>
      <div class="etqs"></div>
      <div class="carrera aparece">
        <div class="fila"><div class="lbl">${R.habitual}</div><div class="pista"><div class="barra gris"></div><div class="fin f1">${R.semanas}</div></div></div>
        <div class="fila"><div class="lbl acc">${R.conAgente}</div><div class="pista"><div class="barra mor"></div><div class="fin f2">${R.horas}</div></div></div>
      </div>
      <div class="panel-fallos aparece">${R.fallos.map(f => `<div class="pf"><i></i><div>${f}<small>&nbsp;</small></div></div>`).join('')}</div>
      <div class="socio-card aparece s3"><div><div class="soc">${T[0].socio}</div><div class="big"><span class="antes">${T[0].antes}</span><span class="d aparece" style="display:inline-block">${T[0].despues}</span></div><div class="que">${T[0].que}</div></div>
        <svg viewBox="0 0 820 520" style="width:820px;height:520px"><g class="cab">${ICO.maquina('camara', 60, 120, 1.25, 'cam')}</g>
          <path class="cable gris lin" d="M420 270 C520 270 560 270 640 270"/>${ICO.nucleo(700, 270, 54, 'nuc4')}<g class="ok4"></g></svg></div>
      <div class="socio-card aparece s4"><div><div class="soc">${T[1].socio}</div><div class="big n4">58 %</div><div class="que">${T[1].que}</div></div>
        <div><div class="puntos">${puntos}</div><div class="puntos-lbl"><span class="pl1">Sin el agente</span><span>${T[1].pruebas} pruebas</span></div></div></div>
      <div class="socio-card aparece s5"><div><div class="soc">${T[2].socio}</div><div class="big">${T[2].cifra}</div><div class="que">${T[2].que}</div><div class="extra">${T[2].extra}</div></div>
        <div class="semana"><div class="instr">${instr}</div><div class="dias"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span></div></div></div>
      <div class="tres-tarjetas"><div><div class="s">${T[0].socio}</div><div class="n">${T[0].antes} → ${T[0].despues}</div><div class="q">${T[0].que}</div></div>
        <div><div class="s">${T[1].socio}</div><div class="n">${T[1].desde} % → ${numES(T[1].hasta, 1)} %</div><div class="q">${T[1].que}, en ${T[1].pruebas} pruebas</div></div>
        <div><div class="s">${T[2].socio}</div><div class="n">${T[2].cifra} instrumentos</div><div class="q">en menos de una semana, ${T[2].extra}</div></div></div>`;
    const bandas = $$(lz, '.banda-alta, .banda-baja'), etqs = $(lz, '.etqs');
    const carrera = $(lz, '.carrera'), panel = $(lz, '.panel-fallos'), pfs = $$(lz, '.pf');
    const s3 = $(lz, '.s3'), s4 = $(lz, '.s4'), s5 = $(lz, '.s5'), tres = $(lz, '.tres-tarjetas');
    const dots = $$(lz, '.puntos i'), n4 = $(lz, '.n4'), pl1 = $(lz, '.pl1');
    /* etiquetas ancladas a la escena 3D */
    const etqEl = {};
    ['pipeteo', 'brazo', 'lector', 'camaras', 'f0', 'f1', 'f2', 'f3'].forEach(k => {
      const e = document.createElement('div'); e.className = 'etq'; etqs.appendChild(e); etqEl[k] = e;
      if (R.etiquetas[k]) e.textContent = R.etiquetas[k];
    });
    function hideEtqs() { for (const k in etqEl) on(etqEl[k], false); }
    function seguirEtiquetas(sc, modo) {
      sc.tick(() => {
        const A = Real.anchors(), sh = Real.shot();
        let want = [];
        if (modo === 'work') want = sh.labels || [];
        else { const f = Real.fault(); if (f.i >= 0 && f.local > .8) want = ['f' + f.i]; }
        for (const k in etqEl) {
          const a = A[k], e = etqEl[k];
          const vis = want.includes(k) && a && a.vis;
          on(e, !!vis);
          if (vis) { e.style.left = Math.min(1700, Math.max(220, a.x)).toFixed(0) + 'px'; e.style.top = Math.max(200, a.y).toFixed(0) + 'px'; }
        }
      });
    }
    function base(i) {
      const en3d = i <= 2;
      bandas.forEach(b => cls(b, 'oculto', !en3d));
      hideEtqs();
      on(carrera, i === 1); on(panel, i === 2);
      on(s3, i === 3); on(s4, i === 4); on(s5, i === 5);
      $$(tres, ':scope > div').forEach(d => on(d, false));
      api.rotuloSobreImagen(en3d);
      if (i === 0) api.capa('3d', { mode: 'work', dim: 0 });
      else if (i === 1) api.capa('3d', { mode: 'work', dim: .62 });
      else if (i === 2) api.capa('3d', { mode: 'faults', dim: 0 });
      else api.capa(null);
    }
    return {
      paso(i, sc) {
        base(i);
        if (i === 0) seguirEtiquetas(sc, 'work');
        if (i === 1) sc.run(async () => {
          const g = $(carrera, '.gris'), m = $(carrera, '.mor'), f1 = $(carrera, '.f1'), f2 = $(carrera, '.f2');
          [g, m].forEach(b => { b.style.transition = 'none'; b.style.width = '0'; });
          [f1, f2].forEach(f => { f.classList.remove('on'); f.style.transition = 'none'; f.style.left = '0'; });
          void g.offsetWidth;
          [g, m, f1, f2].forEach(e => { e.style.transition = ''; });
          await sc.wait(500);
          m.style.width = '150px'; f2.style.left = '150px';
          await sc.wait(900); on(f2);
          await sc.wait(400);
          g.style.width = '860px'; f1.style.left = '860px';
          await sc.wait(4000); on(f1);
        });
        if (i === 2) {
          seguirEtiquetas(sc, 'faults');
          sc.tick(() => {
            const f = Real.fault();
            pfs.forEach((p, k) => {
              const ahora = k === f.i;
              cls(p, 'ahora', ahora);
              const st = p.dataset.st || '';
              let nuevo = st;
              if (ahora && f.bad) nuevo = 'mal';
              else if (ahora && f.good) nuevo = 'bien';
              if (nuevo !== st) {
                p.dataset.st = nuevo;
                cls(p, 'mal', nuevo === 'mal'); cls(p, 'bien', nuevo === 'bien');
                $(p, 'small').textContent = nuevo === 'mal' ? R.detectado : nuevo === 'bien' ? R.gestionado + ' ✓' : ' ';
              }
              const e = etqEl['f' + k];
              const txt = R.fallos[k] + (ahora && f.bad ? `<span class="chip">${R.detectado}</span>` : ahora && f.good ? `<span class="chip bien">${R.gestionado} ✓</span>` : '');
              if (e.dataset.t !== txt) { e.dataset.t = txt; e.innerHTML = txt; cls(e, 'fallo', ahora && f.bad); cls(e, 'bien', ahora && f.good); }
            });
          });
        }
        if (i === 3) sc.run(async () => {
          const a = $(s3, '.antes'), d = $(s3, '.d'), lin = $(s3, '.lin'), nuc = $(s3, '.nuc4'), ok = $(s3, '.ok4'), cam = $(s3, '.cam');
          a.classList.remove('tachado'); on(d, false); lin.setAttribute('class', 'cable gris lin'); ok.innerHTML = ''; cam.classList.remove('luz', 'activa');
          await sc.wait(900); a.classList.add('tachado');
          await sc.wait(500); on(d);
          lin.setAttribute('class', 'cable lin dibuja'); nuc.classList.add('emite');
          await sc.wait(1000); cam.classList.add('luz', 'activa'); ok.innerHTML = marcaOk(560, 200);
        });
        if (i === 4) sc.run(async () => {
          dots.forEach(d => { d.className = ''; });
          n4.textContent = '58 %'; pl1.textContent = 'Sin el agente';
          await sc.wait(500);
          const n58 = Math.round(700 * .58);
          for (let k = 0; k < 700; k += 35) {
            for (let j = k; j < k + 35; j++) dots[orden[j]].className = j < n58 ? 'v' : 'r';
            await sc.wait(28);
          }
          await sc.wait(1600);
          pl1.textContent = 'Con el agente'; pl1.style.color = '#e2c3ff';
          const n993 = 695;
          contar(sc, n4, 58, 99.3, 2000, v => (v > 99.2 ? numES(v, 1) : Math.round(v)) + ' %');
          for (let j = n58; j < n993; j++) { dots[orden[j]].className = 'v'; if (j % 12 === 0) await sc.wait(16); }
        });
        if (i === 5) sc.run(async () => {
          const ins = $$(s5, '.instr div'), dias = $$(s5, '.dias span');
          ins.forEach(e => on(e, false)); dias.forEach(e => on(e, false));
          await sc.wait(500);
          const plan = [[0, 0], [1, 1], [1, 2], [2, 3], [3, 4], [4, 5]];
          let d = -1;
          for (const [dia, k] of plan) {
            while (d < dia) { d++; on(dias[d]); await sc.wait(500); }
            on(ins[k]); await sc.wait(350);
          }
        });
        if (i === 6) sc.run(async () => { for (const d of $$(tres, ':scope > div')) { await sc.wait(250); on(d); } });
      }
    };
  }

  /* ======================================================================
     5 · Un laboratorio farmacéutico en acción (escena interactiva)
     ====================================================================== */
  function tema5(lz, sc0, api) {
    lz.innerHTML = `<div class="banda-alta"></div><div class="franja"><div class="txt"><i></i><span></span></div></div>
      <div class="etq e-act"></div><div class="aviso">${L.aviso}</div>
      <div class="tip-lab" hidden></div><div class="avisos"></div>
      <div class="resultado"><h2>${L.resultado.titulo}</h2><p>${L.resultado.detalle}</p><p class="pide">${L.resultado.pide}</p>
        <button type="button">${L.resultado.boton}</button><div class="sello">✓ ${L.resultado.aprobado}</div></div>`;
    const franja = $(lz, '.franja'), txt = $(franja, 'span'), etq = $(lz, '.e-act'), tip = $(lz, '.tip-lab');
    const avisos = $(lz, '.avisos'), res = $(lz, '.resultado'), btn = $(res, 'button');
    const capaLab = document.getElementById('capaLab');
    let activa = null, pasoActual = 'lims', vuelveT = 0, aprobar = null, fase = 'corriendo';
    const decir = (t, c) => { franja.className = 'franja ' + (c || ''); txt.textContent = t; };
    function volverAlPaso(sc, ms) {
      clearTimeout(vuelveT);
      vuelveT = setTimeout(() => { if (sc.alive && fase === 'corriendo') decir(L.pasos[pasoActual]); }, ms);
    }
    function avisar(dev, texto) {
      const p = Lab.ancla(dev); if (!p) return;
      const d = document.createElement('div'); d.className = 'aviso-fallo'; d.textContent = texto;
      d.style.left = p[0] + 'px'; d.style.top = (p[1] - 70) + 'px';
      avisos.appendChild(d); setTimeout(() => d.remove(), 2700);
    }
    function provocar(dev) {
      if (fase !== 'corriendo') return false;
      if (Lab.waitingHuman()) { if (dev === 'brazo') { Lab.releaseHuman(); return true; } return false; }
      if (Lab.arm(dev)) { avisar(dev, 'Fallo provocado: ' + minus(L.fallos[dev].boton)); api.cambio(); return true; }
      return false;
    }
    let stepSc = null;
    function arrancar(sc) {
      stepSc = sc;
      fase = 'corriendo';
      on(res, false); res.classList.remove('aprobada');
      Lab.reset(); Lab.camTo(null);
      pasoActual = 'lims'; decir(L.pasos.lims);
      api.ocupado(true);
      Lab.setHooks({
        paso(k) { pasoActual = k; if (k !== 'fin') decir(L.pasos[k]); },
        activa(dev, v) { if (v) { activa = dev; etq.textContent = L.nombres[dev]; on(etq); } else if (activa === dev) { activa = null; on(etq, false); } },
        fallo(dev, f) {
          if (f === 'detecta') { decir(L.fallos[dev].detecta, 'fallo'); etq.classList.add('fallo'); }
          else if (f === 'corrige') decir(L.fallos[dev].corrige, dev === 'brazo' ? 'fallo' : '');
          else if (f === 'resuelto') { decir(L.resuelto, 'ok'); etq.classList.remove('fallo'); volverAlPaso(sc, 2600); }
          else if (f === 'liberada') { decir(L.liberada, 'ok'); etq.classList.remove('fallo'); volverAlPaso(sc, 2600); }
          api.cambio();
        },
        cambio() { api.cambio(); },
        frame() {
          if (!activa) return;
          const p = Lab.ancla(activa);
          if (p) { etq.style.left = p[0] + 'px'; etq.style.top = (p[1] - 14) + 'px'; }
        }
      });
      sc.add(() => { Lab.setHooks({}); clearTimeout(vuelveT); api.ocupado(false); });
      sc.run(async () => {
        await sc.wait(900);
        await Lab.run(sc);
        fase = 'resultado';
        api.ocupado(false);
        decir(L.pasos.fin, 'ok');
        await sc.wait(800);
        on(res);
        const sig = sc.signal(); aprobar = sig.fire;
        await sig.promise;
        aprobar = null; fase = 'aprobado';
        res.classList.add('aprobada');
        await sc.wait(3000);
      });
    }
    sc0.on(btn, 'click', e => { e.stopPropagation(); if (aprobar) aprobar(); });
    sc0.on(capaLab, 'click', e => {
      const dev = Lab.devAt(e.target);
      if (dev) { e.stopPropagation(); provocar(dev); }
      tip.hidden = true;
    });
    let tipT = 0;
    sc0.add(() => clearTimeout(tipT));
    sc0.on(capaLab, 'pointermove', e => {
      clearTimeout(tipT); tipT = setTimeout(() => { tip.hidden = true; }, 2500);
      const dev = Lab.devAt(e.target);
      if (!dev || !L.nombres[dev]) { tip.hidden = true; return; }
      const r = document.getElementById('stage').getBoundingClientRect(), k = r.width / 1920;
      let extra = '';
      if (L.fallos[dev]) extra = Lab.waitingHuman() && dev === 'brazo' ? 'Clic: liberar la parada' : Lab.canArm(dev) ? 'Clic: ' + minus(L.fallos[dev].boton) : '';
      tip.innerHTML = L.nombres[dev] + (extra ? `<small>${extra}</small>` : '');
      tip.hidden = false;
      tip.style.left = ((e.clientX - r.left) / k) + 'px'; tip.style.top = ((e.clientY - r.top) / k) + 'px';
    });
    sc0.on(capaLab, 'pointerleave', () => { tip.hidden = true; });
    api.capa('lab', { interactiva: true });
    sc0.add(() => capaLab.classList.remove('interactiva'));
    return {
      paso(i, sc) { arrancar(sc); },
      tecla(k) {
        if (k === 'sig') {
          if (Lab.waitingHuman()) { Lab.releaseHuman(); return true; }
          if (aprobar) { aprobar(); return true; }
          if (fase === 'aprobado') return true;
          return true;   /* durante el protocolo, avanzar no hace nada */
        }
        if (k === 'ant') { api.reiniciarPaso(); return true; }
        return false;
      },
      fallo: provocar,
      estado: () => ({ fallos: Lab.status(), esperaPersona: Lab.waitingHuman(), fase })
    };
  }

  /* ======================================================================
     6 · ¿Y la seguridad?
     ====================================================================== */
  function tema6(lz) {
    const regs = [
      ['10:02:14', 'orden', 'Orden', 'Agente → Balanza: pesar la muestra'],
      ['10:02:16', 'resp', 'Respuesta', 'Balanza: 0,6215 g'],
      ['10:05:41', 'fallo', 'Fallo', 'Centrífuga: desequilibrio'],
      ['10:05:52', 'corr', 'Corregido', 'Contrapeso colocado por el brazo'],
      ['10:09:03', 'apro', 'Aprobación', 'Resultado aprobado por una persona']
    ];
    lz.innerHTML = `<svg class="lleno" viewBox="0 0 1920 1080">
      <g class="g-jer">
        <path class="cable flujo" d="M960 330 L960 410"/><path class="cable flujo" d="M960 530 C960 580 420 560 420 620"/><path class="cable flujo" d="M960 530 C960 580 780 580 780 620"/>
        <path class="cable flujo" d="M960 530 C960 580 1140 580 1140 620"/><path class="cable flujo" d="M960 530 C960 580 1500 560 1500 620"/>
        ${ICO.persona(960, 230, .72)}
        ${ICO.nucleo(960, 470, 54, 'emite')}
        ${['balanza', 'centrifuga', 'pipeteador', 'brazo'].map((m, k) => ICO.maquina(m, [420, 780, 1140, 1500][k] - 80, 610, .66, 'activa')).join('')}
      </g>
      <g class="g-stop">
        <path class="cable flujo c-stop" d="M1290 300 C1000 280 820 330 760 380"/>
        <g class="candado" transform="translate(1010 290)"><rect x="-34" y="-6" width="68" height="56" rx="10"/><path d="M-20 -6 v-18 a20 20 0 0 1 40 0 v18"/></g>
        ${ICO.maquina('brazo', 390, 300, 1.7, 'b-stop activa luz')}
        ${ICO.nucleo(1350, 300, 54, 'n-stop emite')}
        <g class="seta" transform="translate(1350 640)"><rect class="s-caja" x="-110" y="-10" width="220" height="150" rx="22"/><g class="s-boton"><rect class="s-cuello" x="-34" y="-40" width="68" height="40"/><ellipse class="s-cab" cx="0" cy="-48" rx="92" ry="34"/></g></g>
        <g class="pulsos p-stop"></g>
      </g>
      <g class="g-apr">
        <path class="cable flujo" d="M480 600 C760 520 1180 520 1440 600"/>
        ${ICO.nucleo(360, 600, 66, 'emite')}
        ${ICO.persona(1610, 600, 1.25)}
        <g class="tc6">${ICO.tarjeta(0, 0)}</g>
        <g class="cur6">${ICO.cursor(0, 0)}</g>
      </g>
      <g class="g-zona">
        <rect class="zona" x="520" y="200" width="880" height="560" rx="60"/>
        <g class="b-zona">${ICO.maquina('brazo', 700, 260, 2.1)}</g>
      </g>
    </svg>
    <div class="registro">${regs.map(r => `<div class="fila"><time>${r[0]}</time><span class="tipo ${r[1]}">${r[2]}</span><span>${r[3]}</span></div>`).join('')}</div>`;
    const g = n => $(lz, '.g-' + n);
    const reg = $(lz, '.registro'), filas = $$(reg, '.fila');
    const seta = $(lz, '.seta'), bStop = $(lz, '.b-stop'), cStop = $(lz, '.c-stop'), cand = $(lz, '.candado'), nStop = $(lz, '.n-stop'), pStop = $(lz, '.p-stop');
    const tc = $(lz, '.tc6'), card = $(tc, '.tarjeta'), btn = $(tc, '.t-boton'), cur = $(lz, '.cur6');
    const zona = $(lz, '.zona'), bz = $(lz, '.g-zona .b1'), bz2 = $(lz, '.g-zona .b2');
    function base(i) {
      ['jer', 'stop', 'apr', 'zona'].forEach((n, k) => { g(n).style.opacity = ([0, 1, 2, 4][k] === i) ? 1 : 0; g(n).style.transition = 'opacity .6s'; });
      reg.style.opacity = i === 3 ? 1 : 0; reg.style.transition = 'opacity .6s';
      filas.forEach(f => on(f, false));
      seta.classList.remove('pulsada'); bStop.classList.remove('congelada'); bStop.classList.add('luz');
      cStop.setAttribute('class', 'cable flujo c-stop'); on(cand, false); nStop.style.opacity = 1; pStop.innerHTML = '';
      card.classList.remove('aprobada'); cur.style.opacity = 0;
      zona.classList.remove('toca');
    }
    return {
      paso(i, sc) {
        base(i);
        if (i === 1) sc.run(async () => {
          const s = sc.child();
          bucleDestellos(s, pStop, [1300, 300], [[770, 380]], { alto: 0, cada: 500, dur: 600 });
          await sc.wait(2200);
          s.dispose(); pStop.innerHTML = '';
          seta.classList.add('pulsada');
          await sc.wait(250);
          bStop.classList.add('congelada'); bStop.classList.remove('luz');
          cStop.setAttribute('class', 'cable gris c-stop'); on(cand); nStop.style.opacity = .45;
        });
        if (i === 2) sc.run(async () => {
          const pos = { x: 360, y: 600, s: .2 }, cp = { x: 1760, y: 1000 };
          const put = () => tc.setAttribute('transform', `translate(${pos.x} ${pos.y}) scale(${pos.s})`);
          const putC = () => cur.setAttribute('transform', `translate(${cp.x} ${cp.y})`);
          put(); putC();
          await sc.wait(400);
          await tween(sc, pos, { s: 1.4 }, 600, ease.back, put);
          await tween(sc, pos, { x: 990 }, 1600, ease.inOut, put);
          cur.style.opacity = 1;
          await tween(sc, cp, { x: 990 - 64 * 1.4 + 8, y: 600 + 81 * 1.4 + 4 }, 1200, ease.inOut, putC);
          btn.classList.add('pulsado'); await sc.wait(180); btn.classList.remove('pulsado');
          card.classList.add('aprobada');
        });
        if (i === 3) sc.run(async () => { for (const f of filas) { await sc.wait(650); on(f); } });
        if (i === 4) sc.run(async () => {
          const st = { a: -8 };
          const put = () => { bz.style.transform = `rotate(${st.a}deg)`; bz2.style.transform = `rotate(${-st.a * .6}deg)`; };
          for (;;) {
            await tween(sc, st, { a: 38 }, 1300, ease.inOut, put);
            zona.classList.add('toca');
            await tween(sc, st, { a: 30 }, 160, ease.out, put);
            await sc.wait(300);
            zona.classList.remove('toca');
            await tween(sc, st, { a: -10 }, 1400, ease.inOut, put);
            await sc.wait(300);
          }
        });
      }
    };
  }

  /* ======================================================================
     7 · Por qué Accenture
     ====================================================================== */
  function tema7(lz) {
    const nombres = TX[6].pilares;
    const icos = [
      `<svg class="ico" viewBox="0 0 130 130"><path d="M50 14 h30 M56 14 v34 l-30 50 a10 10 0 0 0 9 15 h60 a10 10 0 0 0 9 -15 l-30 -50 v-34" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 86 h54 l10 16 a6 6 0 0 1 -5 9 h-64 a6 6 0 0 1 -5 -9z" fill="#c27cff"/></svg>`,
      `<svg class="ico" viewBox="0 0 130 130"><circle cx="48" cy="65" r="32" fill="none" stroke="#fff" stroke-width="9"/><circle cx="82" cy="65" r="32" fill="none" stroke="#c27cff" stroke-width="9"/></svg>`,
      `<svg class="ico" viewBox="0 0 130 130"><path d="M46 20 v26 M84 20 v26 M32 46 h66 v18 a33 33 0 0 1 -66 0z M65 97 v22" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="65" cy="66" r="9" fill="#c27cff"/></svg>`,
      `<svg class="ico" viewBox="0 0 130 130"><path d="M65 12 L108 28 V62 Q108 100 65 118 Q22 100 22 62 V28 Z" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><path d="M44 64 l15 15 l29 -31" fill="none" stroke="#c27cff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    ];
    lz.innerHTML = `<div class="pilares">${nombres.map((n, k) => `<div class="pilar">${icos[k]}<div class="nom">${n}</div><div class="extra">${k === 2 ? '<span>LIMS</span><span>SiLA 2</span><span>OPC UA</span>' : k === 3 ? '<div class="mini-labs">' + '<i></i>'.repeat(9) + '</div>' : ''}</div></div>`).join('')}</div>`;
    const pil = $$(lz, '.pilar'), chips = $$(lz, '.extra span'), minis = $$(lz, '.mini-labs i');
    return {
      paso(i, sc) {
        pil.forEach((p, k) => { cls(p, 'sube', k <= i); on(p, i === 4 || k === i); });
        chips.forEach(c => on(c, i >= 2));
        minis.forEach(m => on(m, i > 3));
        if (i === 2) sc.run(async () => { chips.forEach(c => on(c, false)); await sc.wait(700); for (const c of chips) { on(c); await sc.wait(300); } });
        if (i === 3) sc.run(async () => { await sc.wait(700); for (const m of minis) { on(m); await sc.wait(160); } });
      }
    };
  }

  /* ======================================================================
     8 · Lo que estamos haciendo · contacto
     ====================================================================== */
  function tema8(lz) {
    const P = CONTENIDO.pendientes;
    const pend = s => /^\s*\[/.test(s);
    const K = CONTENIDO.contacto || {};
    const iniciales = (K.nombre || '').split(' ').filter(w => w.length > 2).slice(0, 2).map(w => w[0]).join('');
    lz.innerHTML = `<div class="contacto">
      <div class="bloque">
        <div class="mensaje aparece ${pend(P.mensaje) ? 'pendiente' : ''}">${P.mensaje}</div>
        ${(P.puntos || []).map(t => `<div class="punto aparece"><svg viewBox="0 0 24 24"><path d="M6 4 L18 12 L6 20"/></svg>${t}</div>`).join('')}
      </div>
      <div class="ficha aparece">
        <div class="foto"><span>${iniciales}</span>${K.foto ? `<img alt="" src="${K.foto}">` : ''}</div>
        <div class="nombre">${K.nombre || ''}</div>
        <div class="area">${K.area || ''}</div>
        <div class="email">${K.email || ''}</div>
      </div>
      <div class="preg aparece">Contáctanos.</div></div>`;
    /* si la foto no existe, se quedan las iniciales */
    const foto = $(lz, '.ficha img');
    if (foto) {
      foto.onerror = () => foto.remove();
      /* la foto puede ser un recorte transparente: sin las iniciales detrás */
      const ini = $(lz, '.ficha .foto span');
      if (foto.complete && foto.naturalWidth) ini.remove(); else foto.onload = () => ini.remove();
    }
    /* la ficha de contacto sale nada más entrar; el resto, uno tras otro */
    const ficha = $(lz, '.ficha'), partes = $$(lz, '.aparece').filter(p => p !== ficha);
    return { paso(i, sc) { on(ficha); sc.run(async () => { for (const p of partes) { await sc.wait(300); on(p); } }); } };
  }

  /* mismo orden que CONTENIDO.temas */
  window.TEMAS = [tema1, temaProblemaMhs, temaExperimentos, tema4, tema5, tema6, tema7, tema8];
})();
