/* ==========================================================================
   NÚCLEO: ámbitos cancelables, bucle de animación único y utilidades.
   Cada pantalla vive dentro de un «ámbito» (Scope). Al cambiar de pantalla
   el ámbito se destruye y con él todos sus temporizadores, esperas,
   animaciones y escuchas: así el bucle puede funcionar horas sin acumular nada.
   ========================================================================== */
(function () {
  'use strict';

  const CANCEL = { cancelado: true };

  /* ---------- Bucle de animación: un solo requestAnimationFrame ---------- */
  const Ticker = {
    fns: new Set(),
    raf: 0,
    add(fn) { this.fns.add(fn); if (!this.raf) this.raf = requestAnimationFrame(Ticker.loop); },
    remove(fn) { this.fns.delete(fn); },
    loop(now) {
      Ticker.raf = 0;
      if (!Ticker.fns.size) return;
      for (const f of Ticker.fns) { try { f(now); } catch (e) { console.error(e); } }
      if (Ticker.fns.size && !Ticker.raf) Ticker.raf = requestAnimationFrame(Ticker.loop);
    }
  };

  /* ---------- Ámbito cancelable ---------- */
  class Scope {
    constructor(parent) {
      this.alive = true;
      this.timers = new Set();
      this.rejects = new Set();
      this.cleanups = [];
      this.children = new Set();
      this.ticks = new Set();
      this.parent = parent || null;
      if (parent) parent.children.add(this);
    }
    child() { return new Scope(this); }
    after(ms, fn) {
      if (!this.alive) return 0;
      const id = setTimeout(() => { this.timers.delete(id); if (this.alive) fn(); }, ms);
      this.timers.add(id);
      return id;
    }
    every(ms, fn) {
      if (!this.alive) return 0;
      const id = setInterval(() => { if (this.alive) fn(); }, ms);
      this.timers.add(id);
      return id;
    }
    wait(ms) {
      return new Promise((res, rej) => {
        if (!this.alive) { rej(CANCEL); return; }
        this.rejects.add(rej);
        const id = setTimeout(() => { this.timers.delete(id); this.rejects.delete(rej); res(); }, ms);
        this.timers.add(id);
      });
    }
    guard(p) {
      return new Promise((res, rej) => {
        if (!this.alive) { rej(CANCEL); return; }
        this.rejects.add(rej);
        p.then(v => { this.rejects.delete(rej); if (this.alive) res(v); else rej(CANCEL); },
               e => { this.rejects.delete(rej); rej(e); });
      });
    }
    /* Promesa que se resuelve cuando alguien llama a la función devuelta. */
    signal() {
      let fire;
      const p = new Promise(r => { fire = r; });
      return { promise: this.guard(p), fire: v => fire(v) };
    }
    on(target, ev, fn, opts) {
      target.addEventListener(ev, fn, opts);
      this.cleanups.push(() => target.removeEventListener(ev, fn, opts));
    }
    tick(fn) { if (!this.alive) return; this.ticks.add(fn); Ticker.add(fn); }
    untick(fn) { this.ticks.delete(fn); Ticker.remove(fn); }
    add(fn) { this.cleanups.push(fn); }
    run(fn) {
      Promise.resolve().then(() => fn(this)).catch(e => { if (e !== CANCEL) console.error(e); });
    }
    dispose() {
      if (!this.alive) return;
      this.alive = false;
      for (const c of Array.from(this.children)) c.dispose();
      this.children.clear();
      for (const id of this.timers) clearTimeout(id);
      this.timers.clear();
      for (const f of this.ticks) Ticker.remove(f);
      this.ticks.clear();
      for (const r of this.rejects) r(CANCEL);
      this.rejects.clear();
      for (let i = this.cleanups.length - 1; i >= 0; i--) { try { this.cleanups[i](); } catch (e) { console.error(e); } }
      this.cleanups.length = 0;
      if (this.parent) this.parent.children.delete(this);
    }
  }

  /* ---------- Interpolaciones genéricas ---------- */
  const ease = {
    inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    out: t => 1 - Math.pow(1 - t, 3),
    in: t => t * t * t,
    lin: t => t,
    back: t => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  /* Anima propiedades numéricas de obj; devuelve promesa cancelable con el ámbito. */
  function tween(scope, obj, to, dur, fn, onUpdate) {
    const from = {};
    for (const k in to) from[k] = obj[k];
    const e = fn || ease.inOut;
    const t0 = performance.now();
    const sig = scope.signal();
    const step = now => {
      const p = clamp((now - t0) / Math.max(1, dur), 0, 1), v = e(p);
      for (const k in to) obj[k] = from[k] + (to[k] - from[k]) * v;
      if (onUpdate) onUpdate(obj);
      if (p >= 1) { scope.untick(step); sig.fire(); }
    };
    scope.tick(step);
    return sig.promise;
  }
  /* Contador numérico animado dentro de un elemento. */
  function contar(scope, el, desde, hasta, dur, fmt) {
    const o = { v: desde };
    el.textContent = fmt(desde);
    return tween(scope, o, { v: hasta }, dur, ease.out, () => { el.textContent = fmt(o.v); });
  }
  const numES = (v, dec) => v.toFixed(dec).replace('.', ',');

  /* ---------- DOM ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  function html(str) {
    const t = document.createElement('template');
    t.innerHTML = str.trim();
    return t.content.firstElementChild;
  }
  function svgEl(tag, attrs) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    return e;
  }
  /* Reinicia una animación CSS quitando y poniendo una clase. */
  function replay(el, cls) { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); }

  /* Destello que viaja por una curva cuadrática (órdenes y respuestas del agente). */
  function pulso(scope, g, p0, p1, opts) {
    const o = opts || {};
    const c = svgEl('circle', { r: o.r || 9, class: 'pulso ' + (o.vuelta ? 'vuelta' : '') });
    g.appendChild(c);
    const mx = (p0[0] + p1[0]) / 2 + (o.curva || 0), my = (p0[1] + p1[1]) / 2 - (o.alto || 60);
    const st = { t: 0 };
    const put = () => {
      const t = st.t, u = 1 - t;
      c.setAttribute('cx', (u * u * p0[0] + 2 * u * t * mx + t * t * p1[0]).toFixed(1));
      c.setAttribute('cy', (u * u * p0[1] + 2 * u * t * my + t * t * p1[1]).toFixed(1));
    };
    put();
    /* Si el ámbito se cancela, el círculo desaparece con la pantalla. */
    return tween(scope, st, { t: 1 }, o.dur || 700, ease.inOut, put).then(() => { c.remove(); });
  }
  /* Curva (para dibujar el cable por donde va el destello). */
  function curvaD(p0, p1, opts) {
    const o = opts || {};
    const mx = (p0[0] + p1[0]) / 2 + (o.curva || 0), my = (p0[1] + p1[1]) / 2 - (o.alto || 60);
    return `M${p0[0]} ${p0[1]} Q${mx} ${my} ${p1[0]} ${p1[1]}`;
  }

  /* ---------- Textos que se encogen para no salirse ni pisar a otros ----------
     <div data-ancho="1640" data-alto="260">…</div>: baja el tamaño de letra
     (en pasos del 7 %) hasta que el texto quepa en ese ancho y alto (px del lienzo). */
  function encajar(el) {
    const maxW = +el.dataset.ancho || Infinity, maxH = +el.dataset.alto || Infinity;
    if (el.dataset.fs0 == null) el.dataset.fs0 = el.style.fontSize || '';   /* tamaño escrito a mano, si lo hay */
    el.style.fontSize = el.dataset.fs0;
    let fs = parseFloat(getComputedStyle(el).fontSize), n = 0;
    const min = +el.dataset.min || 22;
    const sobra = () => Math.max(el.scrollWidth, el.offsetWidth) > maxW + 1 || el.scrollWidth > el.clientWidth + 1 || el.offsetHeight > maxH + 1;
    while (sobra() && fs > min && n++ < 40) { fs *= .93; el.style.fontSize = fs.toFixed(1) + 'px'; }
  }
  function encajarTodo(root) {
    const go = () => root.querySelectorAll('[data-ancho],[data-alto]').forEach(encajar);
    go();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (root.isConnected) go(); });
  }

  /* Las cancelaciones de un ámbito no son errores: no se avisan. */
  addEventListener('unhandledrejection', e => { if (e.reason === CANCEL) e.preventDefault(); });

  window.N = { Scope, Ticker, CANCEL, tween, contar, ease, clamp, lerp, numES, html, svgEl, replay, pulso, curvaD, NS, encajar, encajarTodo };
})();
