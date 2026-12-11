/* ==========================================================================
   CONTROL DEL PUESTO: escaparate ⇄ menú ⇄ temas, teclado, ratón,
   inactividad (90 s), pantalla en negro y sincronía con el presentador.
   En movil.html (<html class="movil">) arranca en el menú de 8 temas, con
   el texto fuera del lienzo y botones/deslizar para avanzar.
   ========================================================================== */
(function () {
  'use strict';
  const { Scope, tween, ease } = N;
  const C = CONTENIDO;
  const IDLE_MS = 90000;
  const stage = document.getElementById('stage');
  const vistas = document.getElementById('vistas');
  const capaLab = document.getElementById('capaLab'), capa3d = document.getElementById('capa3d');
  const appSc = new Scope();
  const MOVIL = document.documentElement.classList.contains('movil');
  const marco = document.getElementById('marco') || null;

  /* ---------- Escalado del lienzo 1920×1080 ---------- */
  function escalar() {
    const W = marco ? marco.clientWidth : innerWidth, H = marco ? marco.clientHeight : innerHeight;
    if (!W || !H) return;
    const s = Math.min(W / 1920, H / 1080);
    stage.style.transform = `translate(${(W - 1920 * s) / 2}px, ${(H - 1080 * s) / 2}px) scale(${s})`;
  }
  addEventListener('resize', escalar);
  if (marco && 'ResizeObserver' in window) new ResizeObserver(escalar).observe(marco);
  escalar();

  /* Puntos del escaparate (se ven al pasar diapositivas a mano) */
  const indice = document.createElement('div');
  indice.id = 'indice';
  stage.appendChild(indice);

  /* QR fijo en la esquina (todas las diapositivas salvo el menú y el tema 8, que ya lo llevan en grande) */
  if (!MOVIL && C.qr && C.qr.imagen) {
    const q = document.createElement('div');
    q.id = 'qrEsquina';
    q.innerHTML = `<span>${C.qr.texto || ''}</span><img alt="" src="${C.qr.imagen}">`;
    q.querySelector('img').onerror = () => { q.remove(); document.body.classList.remove('con-qr'); };
    stage.appendChild(q);
    document.body.classList.add('con-qr');
  }
  function verQr() { document.body.classList.toggle('sin-qr', modo === 'menu' || (modo === 'tema' && C.temas[tema] && C.temas[tema].tecla === '8')); }

  /* ---------- Motores ---------- */
  Lab.mount(capaLab);
  Real.mount(capa3d.querySelector('canvas'));
  let hay3d = !!Real.ok;
  setTimeout(() => { hay3d = Real.prepare(); if (!hay3d) document.body.classList.add('sin-webgl'); }, 1500);

  /* ---------- Capas de fondo (laboratorio SVG / escena 3D) ---------- */
  let capaActual = null, paraT = 0;
  const look3d = { dim: 0 };
  let dimSc = null;
  function fundir3d(dim, ms) {
    if (dimSc) dimSc.dispose();
    dimSc = appSc.child();
    tween(dimSc, look3d, { dim }, ms == null ? 600 : ms, ease.inOut, () => Real.set({ dim: look3d.dim })).catch(() => {});
  }
  function capa(nombre, o) {
    o = o || {};
    clearTimeout(paraT);
    capaLab.classList.toggle('on', nombre === 'lab');
    capaLab.classList.toggle('interactiva', nombre === 'lab' && !!o.interactiva);
    if (nombre === 'lab') Lab.start();
    if (nombre === '3d') {
      const ok = hay3d && Real.start(o.mode || 'work');
      capa3d.classList.toggle('on', !!ok);
      if (!ok) document.body.classList.add('sin-webgl');
      if (capaActual !== '3d') { look3d.dim = 1; Real.set({ dim: 1 }); }
      fundir3d(o.dim || 0, 700);
    } else capa3d.classList.remove('on');
    capaActual = nombre;
    paraT = setTimeout(() => { if (capaActual !== 'lab') Lab.stop(); if (capaActual !== '3d') Real.stop(); }, 1000);
  }

  /* ---------- Vistas con fundido ---------- */
  let vistaSc = null, vistaEl = null;
  function mostrar(build) {
    if (vistaSc) vistaSc.dispose();
    if (vistaEl) { const old = vistaEl; old.classList.remove('in'); old.classList.add('out'); setTimeout(() => old.remove(), 800); }
    const el = document.createElement('div');
    el.className = 'vista';
    vistas.appendChild(el);
    vistaEl = el;
    vistaSc = new Scope();
    build(el, vistaSc);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  }

  /* ---------- Estado ---------- */
  let modo = 'escaparate', tema = -1, paso = 0, postal = 0, ocupado = false, negro = false, manual = false;
  let temaObj = null, temaSc = null, pasoSc = null, rotuloEl = null, ultimo = Date.now();

  /* ---------- Escaparate ---------- */
  /* aMano = true: se ha pasado con → / ←. El bucle se detiene en esa diapositiva
     hasta que vuelva a pulsarse una flecha (o pasen 90 s sin tocar nada). */
  function escaparate(desde, aMano) {
    if (MOVIL) return menu();
    modo = 'escaparate'; tema = -1; temaObj = null; ocupado = false;
    postal = (((desde || 0) % POSTALES.length) + POSTALES.length) % POSTALES.length;
    ponerManual(!!aMano);
    mostrarPostal();
  }
  function ponerManual(v) {
    manual = v;
    document.body.classList.toggle('esc-manual', v && modo === 'escaparate');
  }
  function mostrarPostal() {
    const P = POSTALES[postal];
    indice.innerHTML = POSTALES.map((_, i) => `<i class="${i === postal ? 'on' : ''}"></i>`).join('');
    capa(null);
    mostrar((el, sc) => {
      let hecho = false;
      const api = {
        fin() {
          if (hecho || !sc.alive) return;
          hecho = true;
          if (manual) return;
          Promise.resolve().then(() => { if (modo === 'escaparate' && !manual && vistaSc === sc) { postal = (postal + 1) % POSTALES.length; mostrarPostal(); } });
        },
        capa, capa3d: o => fundir3d(o.dim || 0, 900)
      };
      try { P.build(el, sc, api); } catch (e) { console.error(e); sc.after(3000, api.fin); }
    });
    sync();
  }

  /* ---------- Menú ---------- */
  function menu() {
    modo = 'menu'; tema = -1; temaObj = null; ocupado = false;
    ponerManual(false);
    capa(null);
    if (MOVIL) { mostrar(() => {}); M.menu(); sync(); return; }
    const Q = C.qr || {};
    mostrar((el, sc) => {
      el.innerHTML = `<div class="menu-tit"><div class="t-xl">${C.menu.titulo}</div>${C.menu.sub ? `<div class="sub">${C.menu.sub}</div>` : ''}</div>
        ${Q.imagen ? `<div class="menu-qr"><div class="txt">${Q.texto || ''}<small>${Q.sub || ''}</small></div><img alt="" src="${Q.imagen}"></div>` : ''}
        <div class="mosaico">${C.temas.map((t, i) => `<div class="baldosa ${t.destacado ? 'destacada' : ''}" data-i="${i}">
          <div class="num">${t.tecla}</div>
          <svg viewBox="0 0 120 120">${ICO.MENU[t.icono]}</svg><div class="pie"><div class="tit">${t.corto}</div>${t.desc ? `<div class="desc">${t.desc}</div>` : ''}</div></div>`).join('')}</div>`;
      el.querySelectorAll('.baldosa').forEach((b, k) => sc.after(100 + k * 70, () => b.classList.add('on')));
      const qrImg = el.querySelector('.menu-qr img');
      if (qrImg) qrImg.onerror = () => qrImg.parentNode.remove();
      sc.on(el, 'click', e => {
        const b = e.target.closest('.baldosa');
        if (b) { e.stopPropagation(); abrirTema(+b.dataset.i); }
      });
    });
    sync();
  }

  /* ---------- Temas ---------- */
  const apiTema = {
    capa, capa3d: o => fundir3d(o.dim || 0, 700),
    rotuloSobreImagen(v) { if (rotuloEl) rotuloEl.classList.toggle('sobre-imagen', !!v); },
    ocupado(v) { ocupado = !!v; ultimo = Date.now(); sync(); },
    menu: () => Promise.resolve().then(menu),
    cambio: () => sync(),
    reiniciarPaso: () => irPaso(paso)
  };

  /* ---------- «Saber más»: contenido ampliado de un tema (def.mas) ----------
     En el puesto es un panel que sube con la rueda del ratón, ↓ o un clic en la pista;
     en el móvil se lee debajo del tema, deslizando hacia abajo. */
  function htmlMas(mas) {
    if (!mas) return '';
    return `<h2>${mas.titulo || ''}</h2>${(mas.secciones || []).map(s => `<section><h3>${s.t}</h3>
      ${s.p ? `<p>${s.p}</p>` : ''}${s.lista ? `<dl>${s.lista.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>` : ''}</section>`).join('')}`;
  }
  let masCtl = null;
  function montarMas(el, def, sc) {
    masCtl = null;
    if (MOVIL || !def.mas) return;
    const etiqueta = (C.movil && C.movil.saberMas) || 'Saber más';
    el.insertAdjacentHTML('beforeend', `<button type="button" class="mas-pista">${etiqueta}<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="mas-panel"><div class="mas-cont">${htmlMas(def.mas)}
        <button type="button" class="mas-volver"><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>Volver a la animación</button></div></div>`);
    const panel = el.querySelector('.mas-panel');
    const abierto = () => el.classList.contains('mas-abierto');
    const abrir = v => { el.classList.toggle('mas-abierto', v); if (v) panel.scrollTop = 0; ultimo = Date.now(); };
    el.querySelector('.mas-pista').addEventListener('click', e => { e.stopPropagation(); abrir(true); });
    el.querySelector('.mas-volver').addEventListener('click', e => { e.stopPropagation(); abrir(false); });
    panel.addEventListener('click', e => e.stopPropagation());
    panel.addEventListener('scroll', () => { ultimo = Date.now(); }, { passive: true });
    el.addEventListener('wheel', e => {
      ultimo = Date.now();
      if (!abierto() && e.deltaY > 20) abrir(true);
      else if (abierto() && panel.scrollTop <= 0 && e.deltaY < -20) abrir(false);
    }, { passive: true });
    masCtl = {
      /* ↓ abre o baja; ↑ sube o, arriba del todo, cierra; Esc cierra */
      tecla(k) {
        if (k === 'ArrowDown') { if (!abierto()) abrir(true); else panel.scrollBy({ top: 320, behavior: 'smooth' }); return true; }
        if (!abierto()) return false;
        if (k === 'ArrowUp') { if (panel.scrollTop > 0) panel.scrollBy({ top: -320, behavior: 'smooth' }); else abrir(false); return true; }
        if (k === 'Escape') { abrir(false); return true; }
        return false;
      }
    };
    sc.add(() => { masCtl = null; });
  }

  function abrirTema(i) {
    const def = C.temas[i];
    if (!def) return;
    modo = 'tema'; tema = i; paso = 0; ocupado = false;
    ponerManual(false);
    capa(null);
    if (M) M.tema(def);
    mostrar((el, sc) => {
      temaSc = sc;
      if (def.lab) el.classList.add('vista-lab');
      const sinRotulo = def.lab || def.sinRotulo || def.tecla === '8';
      el.innerHTML = `<div class="lienzo lleno"></div>
        <div class="cabecera"><b>${def.tecla}</b>${def.titulo}</div>
        <div class="progreso">${def.pasos.length > 1 ? def.pasos.map(() => '<i></i>').join('') : ''}</div>
        <div class="rotulo ${sinRotulo ? 'oculto' : ''}"><span></span><span></span></div>
        ${def.letraPequena ? `<div class="letra">${C.letraPequena}</div>` : ''}`;
      rotuloEl = el.querySelector('.rotulo');
      try { temaObj = TEMAS[i](el.querySelector('.lienzo'), sc, apiTema); } catch (e) { console.error(e); temaObj = { paso() {} }; }
      if (M) M.seguirEstado(el, sc);
      montarMas(el, def, sc);
      irPaso(0);
    });
  }
  let rotAlt = 0;
  function ponerRotulo(texto) {
    if (!rotuloEl) return;
    const spans = rotuloEl.querySelectorAll('span');
    const actual = spans[rotAlt], otro = spans[1 - rotAlt];
    if (actual.textContent === texto && actual.classList.contains('on')) return;
    actual.classList.remove('on');
    otro.textContent = texto;
    if (texto) otro.classList.add('on'); else otro.classList.remove('on');
    rotAlt = 1 - rotAlt;
  }
  function irPaso(k) {
    const def = C.temas[tema];
    paso = k;
    if (pasoSc) pasoSc.dispose();
    pasoSc = temaSc.child();
    const dots = vistaEl.querySelectorAll('.progreso i');
    dots.forEach((d, j) => { d.classList.toggle('on', j === k); d.classList.toggle('hecho', j < k); });
    ponerRotulo(def.pasos[k] || '');
    if (M) M.paso(def, k);
    try { temaObj.paso(k, pasoSc); } catch (e) { console.error(e); }
    if (MOVIL) autoAvance(def, k, pasoSc);
    sync();
  }
  /* Móvil: los pasos avanzan solos (tocar o deslizar sigue funcionando y reinicia la cuenta).
     Se para en el último paso y en el laboratorio interactivo; espera mientras la escena está
     ocupada, si la página no se ve o si se ha bajado a leer «Saber más».
     def.autoSeg fija los segundos por paso de un tema; si no, depende de lo largo del texto. */
  function autoAvance(def, k, sc) {
    if (def.lab || k >= def.pasos.length - 1) return;
    const txt = (def.pasosMovil || def.pasos)[k] || '';
    const ms = def.autoSeg ? def.autoSeg * 1000 : Math.min(10000, Math.max(6500, 2500 + txt.length * 65));
    const intentar = () => {
      if (ocupado || document.hidden || scrollY > 60) { sc.after(1000, intentar); return; }
      siguiente();
    };
    sc.after(ms, intentar);
  }
  function siguiente() {
    if (modo === 'escaparate') return escaparate(postal + 1, true);
    if (modo !== 'tema') return;
    if (temaObj && temaObj.tecla && temaObj.tecla('sig')) return;
    if (paso < C.temas[tema].pasos.length - 1) irPaso(paso + 1); else if (MOVIL) menu();
  }
  function anterior() {
    if (modo === 'escaparate') return escaparate(postal - 1, true);
    if (modo !== 'tema') return;
    if (temaObj && temaObj.tecla && temaObj.tecla('ant')) return;
    if (paso > 0) irPaso(paso - 1); else if (MOVIL) menu();
  }

  /* ---------- Pantalla en negro, ayuda, pantalla completa ---------- */
  function ponerNegro(v) { negro = v; document.body.classList.toggle('negro', v); sync(); }
  const ayudaEl = document.getElementById('ayuda');
  ayudaEl.innerHTML = `<h2>Teclas</h2><table>${C.teclas.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>
    <p>Al menú solo se va con M o el botón de las tres rayas. En el tema 5: clic en una máquina para provocar un fallo; → libera la parada de emergencia y aprueba el resultado; ← reinicia.</p>`;
  const ayuda = v => { ayudaEl.hidden = !v; };
  function pantallaCompleta() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen().catch(() => {});
  }

  /* ---------- Teclado ---------- */
  addEventListener('keydown', e => {
    ultimo = Date.now();
    const k = e.key;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (negro) { e.preventDefault(); ponerNegro(false); return; }
    if (!ayudaEl.hidden && (k === 'Escape' || k === 'h' || k === 'H' || k === '?')) { ayuda(false); return; }
    if (e.repeat && !['ArrowRight', 'ArrowLeft'].includes(k)) return;
    if (modo === 'tema' && masCtl && masCtl.tecla(k)) { e.preventDefault(); return; }
    if (/^[1-8]$/.test(k)) { abrirTema(+k - 1); return; }
    switch (k) {
      case 'ArrowRight': case ' ': case 'PageDown': case 'Enter': e.preventDefault(); siguiente(); return;
      case 'ArrowLeft': case 'PageUp': case 'Backspace': e.preventDefault(); anterior(); return;
      case 'm': case 'M': menu(); return;
      case 'e': case 'E': escaparate(0); return;
      case 'b': case 'B': case '.': ponerNegro(true); return;
      case 'f': case 'F': pantallaCompleta(); return;
      case 'p': case 'P': abrirPresentador(); return;
      case 'h': case 'H': case '?': ayuda(ayudaEl.hidden); return;
    }
  });

  /* ---------- Ratón ---------- */
  let ratonT = 0;
  addEventListener('mousemove', () => {
    ultimo = Date.now();
    document.body.classList.add('raton'); document.body.classList.remove('sin-cursor');
    clearTimeout(ratonT);
    ratonT = setTimeout(() => { document.body.classList.remove('raton'); document.body.classList.add('sin-cursor'); }, 2500);
  });
  if (!MOVIL) document.body.classList.add('sin-cursor');
  stage.addEventListener('click', e => {
    ultimo = Date.now();
    if (negro) { ponerNegro(false); return; }
    if (e.target.closest('#controles') || e.target.closest('#ayuda') || e.target.closest('a')) return;
    if (modo === 'escaparate') { siguiente(); return; }
    if (modo === 'tema' && !(C.temas[tema] && C.temas[tema].lab)) siguiente();
  });
  document.getElementById('controles').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    e.stopPropagation();
    ({ ant: anterior, sig: siguiente, menu, esc: () => escaparate(0) })[b.dataset.a]();
  });

  /* ---------- Inactividad: 90 s sin tocar nada → escaparate ----------
     (en el escaparate a mano, 90 s sin tocar nada → vuelve el bucle solo) */
  setInterval(() => {
    if (MOVIL) return;
    if (modo === 'escaparate' && manual && !negro && Date.now() - ultimo > IDLE_MS) escaparate(postal + 1);
    else if (modo !== 'escaparate' && !negro) {
      if (ocupado) ultimo = Date.now();
      else if (Date.now() - ultimo > IDLE_MS) escaparate(0);
    }
    sync();
  }, 1000);

  /* ---------- Vista de presentador ---------- */
  let presentador = null;
  const canal = ('BroadcastChannel' in window) ? (() => { try { return new BroadcastChannel('puesto-ia'); } catch (e) { return null; } })() : null;
  function abrirPresentador() {
    try { presentador = window.open('presentador.html', 'presentador-puesto', 'width=1440,height=900'); } catch (e) { presentador = null; }
    setTimeout(sync, 800);
  }
  function estado() {
    const def = tema >= 0 ? C.temas[tema] : null;
    const restante = (modo === 'escaparate' || negro || ocupado) ? null : Math.max(0, Math.ceil((IDLE_MS - (Date.now() - ultimo)) / 1000));
    let lab = null;
    try { lab = temaObj && temaObj.estado ? temaObj.estado() : null; } catch (e) { lab = null; }
    return {
      app: 'puesto', tipo: 'estado', modo, tema, paso, manual,
      pasos: def ? def.pasos.length : 0,
      postal, postalNombre: modo === 'escaparate' ? POSTALES[postal].nombre : '',
      texto: def ? def.pasos[paso] : '', siguiente: def ? (def.pasos[paso + 1] || '(vuelve al menú)') : '',
      restante, negro, ocupado, lab
    };
  }
  let ultimoEnvio = '';
  function sync() {
    verQr();
    if (MOVIL) return;
    const msg = estado(), s = JSON.stringify(msg);
    if (s === ultimoEnvio) return;
    ultimoEnvio = s;
    try { if (presentador && !presentador.closed) presentador.postMessage(msg, '*'); } catch (e) { /* ventana cerrada */ }
    try { if (canal) canal.postMessage(msg); } catch (e) { /* sin canal */ }
  }
  const DEVS = ['entrada', 'balanza', 'pipeteador', 'ultrasonidos', 'centrifuga', 'hplc', 'brazo'];
  function ejecutar(d) {
    ultimo = Date.now();
    switch (d.cmd) {
      case 'tema': { const n = d.n | 0; if (n >= 0 && n < C.temas.length) abrirTema(n); break; }
      case 'sig': siguiente(); break;
      case 'ant': anterior(); break;
      case 'menu': menu(); break;
      case 'escaparate': escaparate(0); break;
      case 'negro': ponerNegro(!negro); break;
      case 'fallo': if (DEVS.includes(d.dev) && temaObj && temaObj.fallo) temaObj.fallo(d.dev); break;
      case 'hola': ultimoEnvio = ''; break;
    }
    sync();
  }
  const vistos = [];
  function recibir(d, src) {
    if (!d || typeof d !== 'object' || d.app !== 'puesto') return;
    if (d.id) { if (vistos.includes(d.id)) return; vistos.push(d.id); if (vistos.length > 40) vistos.shift(); }
    if (d.tipo === 'hola') { if (src) presentador = src; ultimoEnvio = ''; sync(); return; }
    if (d.tipo === 'cmd' && typeof d.cmd === 'string') ejecutar(d);
  }
  addEventListener('message', e => recibir(e.data, e.source));
  if (canal) canal.onmessage = e => recibir(e.data, null);

  /* ---------- Versión móvil: menú de 8 botones, texto bajo el lienzo, deslizar ---------- */
  function crearMovil() {
    const $ = id => document.getElementById(id);
    const menuEl = $('mMenu'), titulo = $('mTitulo'), texto = $('mTexto'), estadoEl = $('mEstado');
    const puntos = $('mPuntos'), letra = $('mLetra'), sig = $('mSig');
    const MV = C.movil || {};
    menuEl.innerHTML = `<header class="m-intro"><h1>${MV.titulo || C.menu.titulo}</h1><p>${MV.sub || ''}</p></header>
      <div class="m-grid">${C.temas.map((t, i) => `<button type="button" class="m-bal${t.destacado ? ' destacada' : ''}" data-i="${i}">
        <span class="num">${t.tecla}</span><svg viewBox="0 0 120 120" aria-hidden="true">${ICO.MENU[t.icono]}</svg><span class="tit">${t.corto}</span>${t.desc ? `<span class="desc">${t.desc}</span>` : ''}</button>`).join('')}</div>`;
    menuEl.addEventListener('click', e => { const b = e.target.closest('.m-bal'); if (b) abrirTema(+b.dataset.i); });
    $('mVolver').addEventListener('click', menu);
    $('mVolver').setAttribute('aria-label', MV.volver || 'Temas');
    $('mAnt').addEventListener('click', anterior);
    sig.addEventListener('click', siguiente);
    $('mGira').textContent = MV.gira || '';
    $('mGiro').querySelector('span').textContent = MV.giraFuerte || MV.gira || '';
    const masEl = $('mMas'), masAviso = $('mMasAviso');
    masAviso.querySelector('span').textContent = MV.saberMas || 'Saber más';
    masAviso.addEventListener('click', () => masEl.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    /* Contenido ampliado del tema: «mas» (texto) y «experimentos» (tarjetas con enlace) */
    function htmlMasMovil(def) {
      let h = htmlMas(def.mas);
      /* Tema 8: ficha de contacto y mensaje, en grande y legibles */
      if (def.tecla === '8' && C.contacto) {
        const K = C.contacto, P = C.pendientes || {};
        h += `<div class="m-ficha">${K.foto ? `<div class="foto"><img alt="" src="${K.foto}"></div>` : ''}
            <div class="nombre">${K.nombre || ''}</div><div class="area">${K.area || ''}</div>
            ${K.email ? `<a class="email" href="mailto:${K.email}">${K.email}</a>` : ''}</div>
          ${P.mensaje && !/^\s*\[/.test(P.mensaje) ? `<section><h2>${P.mensaje}</h2>${(P.puntos || []).map(t => `<p class="m-punto">${t}</p>`).join('')}</section>` : ''}`;
      }
      if (def.experimentos) h += `<div class="m-exps">${def.experimentos.map(e => `<a class="m-exp" href="${def.url}#${e.id}" target="_blank" rel="noopener">
          <span class="soc">${e.socio}</span><span class="tit">${e.titulo}</span><span class="res">${e.resumen}</span>
          ${e.dato ? `<span class="dato">${e.dato}</span>` : ''}<span class="ir">${def.leer || 'Leer'} ↗</span></a>`).join('')}</div>
        ${def.fuente ? `<p class="m-fuente">${def.fuente}</p>` : ''}`;
      return h;
    }
    /* deslizar a izquierda/derecha sobre el tema = siguiente/anterior */
    let x0 = null, y0 = 0;
    const zona = $('mTema');
    zona.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    zona.addEventListener('touchend', e => {
      if (x0 == null) return;
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      x0 = null;
      if (e.target.closest('button')) return;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? siguiente : anterior)();
    }, { passive: true });
    return {
      menu() {
        document.body.classList.add('m-en-menu'); document.body.classList.remove('m-en-tema');
        scrollTo(0, 0);
      },
      tema(def) {
        document.body.classList.remove('m-en-menu'); document.body.classList.add('m-en-tema');
        titulo.innerHTML = `<b>${def.tecla}</b><span>${def.titulo}</span>`;
        letra.textContent = def.letraPequena ? C.letraPequena : def.lab ? C.lab.aviso : '';
        estadoEl.textContent = ''; estadoEl.className = '';
        document.body.classList.toggle('m-girar', !!def.girar);
        const mas = htmlMasMovil(def);
        masEl.innerHTML = mas;
        document.body.classList.toggle('m-con-mas', !!mas);
        /* temas que en el móvil se leen como página (sin la animación reducida) */
        document.body.classList.toggle('m-sin-lienzo', !!def.movilSinLienzo);
        scrollTo(0, 0);
        requestAnimationFrame(escalar);
      },
      paso(def, k) {
        const p = def.pasosMovil || def.pasos;
        texto.textContent = p[k] || '';
        texto.classList.remove('entra'); void texto.offsetWidth; texto.classList.add('entra');
        puntos.innerHTML = def.pasos.length > 1 ? def.pasos.map((_, j) => `<i class="${j === k ? 'on' : j < k ? 'hecho' : ''}"></i>`).join('') : '';
        sig.classList.toggle('fin', k >= def.pasos.length - 1 && !def.lab);
      },
      /* El laboratorio cuenta lo que pasa en una franja dentro del lienzo: se copia fuera, en grande */
      seguirEstado(el, sc) {
        const fr = el.querySelector('.franja');
        if (!fr || !('MutationObserver' in window)) return;
        const span = fr.querySelector('.txt span');
        const copiar = () => { estadoEl.textContent = span.textContent; estadoEl.className = fr.classList.contains('fallo') ? 'fallo' : fr.classList.contains('ok') ? 'ok' : ''; };
        const mo = new MutationObserver(copiar);
        mo.observe(fr, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] });
        sc.add(() => { mo.disconnect(); estadoEl.textContent = ''; });
        copiar();
      }
    };
  }
  const M = MOVIL ? crearMovil() : null;

  window.APP = { estado, ejecutar, escaparate, menu, abrirTema, siguiente, anterior };
  if (MOVIL) menu(); else escaparate(0);
})();
