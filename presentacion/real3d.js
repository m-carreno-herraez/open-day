/* ==========================================================================
   ESCENA 3D DEL CASO REAL (tema 4 y postal de cifras)
   Recreación del montaje del piloto de Carnegie Mellon: un robot de pipeteo,
   un lector de placas, un brazo robótico y cámaras de vigilancia, repartidos
   en tres ordenadores. Equipos genéricos, sin marcas.
   Render con three.js (copia local en vendor/) y un posprocesado propio:
   profundidad de campo, tono fílmico, viñeta y grano, para que parezca vídeo.
   Todo el movimiento es una función pura del tiempo: el bucle no acumula estado.
   ========================================================================== */
(function () {
  'use strict';
  const T = window.THREE;
  const Real = { ok: false };
  window.Real = Real;
  if (!T) return;

  const W = 1920, H = 1080;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const sm = t => t * t * (3 - 2 * t);
  const seg = (t, a, b) => sm(clamp((t - a) / (b - a), 0, 1));
  const V = (x, y, z) => new T.Vector3(x, y, z);

  let renderer = null, scene, cam, feedCam;
  let rtMain, rtDepth, rtA, rtB, feedRT;
  let qScene, qCam, qMesh, matDepth, matBlur, matComp;
  let canvasEl = null, built = false, running = false;
  let mode = 'work', t0 = 0, resScale = 1;
  const look = { dim: 0, fade: 1 };
  const P = {};
  let anchorsOut = {}, shotOut = { id: '', labels: [] }, faultOut = { i: -1, local: 0 };
  let slowFrames = 0, frameCount = 0, lastNow = 0;

  /* ======================= Geometría ======================= */
  /* Caja con aristas redondeadas (las esquinas se proyectan sobre una esfera). */
  function rbox(w, h, d, r, k) {
    k = k || 3;
    r = Math.max(.0004, Math.min(r, w / 2 * .98, h / 2 * .98, d / 2 * .98));
    const n = 2 * k + 1, g = new T.BoxGeometry(1, 1, 1, n, n, n);
    const Pp = g.attributes.position, Nn = g.attributes.normal;
    const inn = [w / 2 - r, h / 2 - r, d / 2 - r];
    const remap = (u, ax) => {
      const i = Math.round((u + .5) * n);
      if (i <= k) return -(inn[ax] + r * Math.tan((k - i) / k * Math.PI / 4));
      return inn[ax] + r * Math.tan((i - k - 1) / k * Math.PI / 4);
    };
    const p = new T.Vector3(), q = new T.Vector3(), dv = new T.Vector3();
    for (let i = 0; i < Pp.count; i++) {
      p.set(remap(Pp.getX(i), 0), remap(Pp.getY(i), 1), remap(Pp.getZ(i), 2));
      q.set(clamp(p.x, -inn[0], inn[0]), clamp(p.y, -inn[1], inn[1]), clamp(p.z, -inn[2], inn[2]));
      dv.subVectors(p, q);
      const L = dv.length();
      if (L > 1e-9) { dv.multiplyScalar(1 / L); p.copy(q).addScaledVector(dv, r); Nn.setXYZ(i, dv.x, dv.y, dv.z); }
      Pp.setXYZ(i, p.x, p.y, p.z);
    }
    return g;
  }
  const cyl = (rt, rb, h, s, open) => new T.CylinderGeometry(rt, rb, h, s || 32, 1, !!open);
  function add(parent, geo, mat, x, y, z, o) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    o = o || {};
    if (o.rx) m.rotation.x = o.rx;
    if (o.ry) m.rotation.y = o.ry;
    if (o.rz) m.rotation.z = o.rz;
    m.castShadow = o.cast !== false;
    m.receiveShadow = o.recv !== false;
    if (mat && mat.transparent) TRANSP.push(m);
    parent.add(m);
    return m;
  }
  const TRANSP = [];
  const group = (parent, x, y, z) => { const g = new T.Group(); g.position.set(x || 0, y || 0, z || 0); parent.add(g); return g; };

  /* ======================= Materiales ======================= */
  let M;
  function makeMaterials() {
    const ph = o => new T.MeshPhysicalMaterial(o);
    const st = o => new T.MeshStandardMaterial(o);
    M = {
      white: ph({ color: '#e3e6e9', roughness: .34, clearcoat: .45, clearcoatRoughness: .2, envMapIntensity: .75 }),
      whiteMatte: st({ color: '#d9dce0', roughness: .72, envMapIntensity: .7 }),
      panel: st({ color: '#b9bec5', roughness: .62, envMapIntensity: .7 }),
      dark: ph({ color: '#2a2e35', roughness: .42, clearcoat: .25 }),
      mid: ph({ color: '#5b616b', roughness: .45, clearcoat: .2 }),
      black: st({ color: '#111316', roughness: .5 }),
      rubber: st({ color: '#0b0c0e', roughness: .9 }),
      alu: st({ color: '#cdd1d6', metalness: 1, roughness: .28 }),
      steel: st({ color: '#9aa0a8', metalness: 1, roughness: .4 }),
      epoxy: ph({ color: '#131416', roughness: .3, clearcoat: .7, clearcoatRoughness: .28 }),
      wall: st({ color: '#a9aeb5', roughness: .94, envMapIntensity: .6 }),
      splash: ph({ color: '#c4c9ce', roughness: .32, clearcoat: .35, envMapIntensity: .7 }),
      cabinet: ph({ color: '#cdd1d5', roughness: .45, clearcoat: .2, envMapIntensity: .6 }),
      tint: ph({ color: '#1a1f25', roughness: .05, transparent: true, opacity: .3, depthWrite: false, envMapIntensity: 1.6 }),
      clear: ph({ color: '#ffffff', roughness: .04, transparent: true, opacity: .1, depthWrite: false, envMapIntensity: 1.8 }),
      plate: ph({ color: '#f3f3ef', roughness: .48, clearcoat: .25 }),
      well: st({ color: '#7f868e', roughness: .55 }),
      liquid: ph({ color: '#ffffff', roughness: .06, clearcoat: 1, clearcoatRoughness: .04 }),
      tip: ph({ color: '#f3f5f5', roughness: .22, transparent: true, opacity: .85 }),
      yellow: ph({ color: '#f0bf00', roughness: .4, clearcoat: .35 }),
      red: ph({ color: '#c3121a', roughness: .3, clearcoat: .7 }),
      blueLid: ph({ color: '#2b62c8', roughness: .22, transparent: true, opacity: .8 }),
      amber: ph({ color: '#6e3608', roughness: .1, clearcoat: 1, transparent: true, opacity: .9 }),
      bottle: ph({ color: '#e9eef2', roughness: .08, clearcoat: 1, transparent: true, opacity: .55 }),
      cap: ph({ color: '#1f4fb0', roughness: .4 }),
      capRed: ph({ color: '#b3262b', roughness: .4 }),
      label: st({ color: '#f7f7f4', roughness: .8 }),
      card: st({ color: '#b98d5d', roughness: .92 }),
      screenOff: ph({ color: '#040506', roughness: .12, clearcoat: 1 }),
      bezel: st({ color: '#15171a', roughness: .5 }),
      cable: st({ color: '#141518', roughness: .6 }),
      cableGray: st({ color: '#8a9099', roughness: .55 })
    };
  }
  const glow = (hex, k) => new T.MeshBasicMaterial({ color: new T.Color(hex).multiplyScalar(k), toneMapped: false });

  /* ======================= Entorno (reflejos) ======================= */
  function envScene() {
    const s = new T.Scene();
    const room = new T.Mesh(new T.BoxGeometry(12, 5, 12), new T.MeshStandardMaterial({ color: '#80858b', side: T.BackSide, roughness: 1 }));
    room.position.set(0, 1.6, 0); s.add(room);
    const lm = (r, g, b) => new T.MeshBasicMaterial({ color: new T.Color().setRGB(r, g, b) });
    for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) {
      const m = new T.Mesh(new T.PlaneGeometry(1.5, .45), lm(10, 10, 10.5));
      m.rotation.x = Math.PI / 2; m.position.set(i * 2.2, 4.05, j * 2.3); s.add(m);
    }
    const w = new T.Mesh(new T.PlaneGeometry(5, 2.2), lm(5.5, 6.2, 7.2));
    w.rotation.y = Math.PI / 2; w.position.set(-5.95, 1.9, 1.5); s.add(w);
    const f = new T.Mesh(new T.PlaneGeometry(12, 12), new T.MeshStandardMaterial({ color: '#55585d', roughness: 1 }));
    f.rotation.x = -Math.PI / 2; f.position.y = -.88; s.add(f);
    const pl = new T.PointLight(0xffffff, 1.6, 0, 1); pl.position.set(0, 3, 0); s.add(pl);
    return s;
  }

  /* ======================= Pantallas (canvas) ======================= */
  function screen(parent, w, h, cw, ch, x, y, z, ry, rx) {
    const c = document.createElement('canvas'); c.width = cw; c.height = ch;
    const tex = new T.CanvasTexture(c);
    tex.encoding = T.sRGBEncoding; tex.anisotropy = 4;
    const mat = new T.MeshBasicMaterial({ map: tex, toneMapped: false });
    mat.color.setRGB(1.25, 1.25, 1.25);
    const m = new T.Mesh(new T.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); m.rotation.y = ry || 0; if (rx) m.rotation.x = rx;
    parent.add(m);
    return { mesh: m, c, g: c.getContext('2d'), tex, mat };
  }
  function monitor(parent, x, z, ry, w, h, opts) {
    const o = opts || {};
    const gM = group(parent, x, 0, z); gM.rotation.y = ry;
    const H0 = o.lift || .12;
    add(gM, rbox(.2, .012, .16, .004), M.dark, 0, .006, .02);
    add(gM, rbox(.05, H0 + h * .3, .022, .006), M.dark, 0, (H0 + h * .3) / 2, -.03);
    const head = group(gM, 0, H0 + h / 2 + .01, -.01);
    add(head, rbox(w + .022, h + .022, .022, .006), M.bezel, 0, 0, -.012);
    add(head, rbox(w * .6, h * .5, .03, .01), M.dark, 0, 0, -.035);
    const scr = screen(head, w, h, o.cw || 768, o.ch || Math.round(768 * h / w), 0, 0, .0005);
    return { g: gM, head, scr };
  }

  /* ======================= Placa de 96 pocillos ======================= */
  const PW = .0855, PL = .1278, PH = .0144;
  function plate(parent) {
    const g = group(parent);
    const body = add(g, rbox(PW, PH, PL, .0025), M.plate, 0, PH / 2, 0);
    const discG = new T.CircleGeometry(.0034, 18); discG.rotateX(-Math.PI / 2);
    const liqG = new T.CircleGeometry(.0031, 18); liqG.rotateX(-Math.PI / 2);
    const wells = new T.InstancedMesh(discG, M.well, 96);
    const liq = new T.InstancedMesh(liqG, M.liquid, 96);
    wells.receiveShadow = true; liq.receiveShadow = true;
    const m4 = new T.Matrix4(), col = new T.Color('#ffffff');
    for (let r = 0; r < 8; r++) for (let c = 0; c < 12; c++) {
      const i = r * 12 + c;
      m4.makeTranslation((r - 3.5) * .009, PH + .0002, (c - 5.5) * .009);
      wells.setMatrixAt(i, m4);
      m4.makeTranslation((r - 3.5) * .009, PH + .0004, (c - 5.5) * .009);
      liq.setMatrixAt(i, m4);
      liq.setColorAt(i, col);
    }
    g.add(wells); g.add(liq);
    /* Marca de la esquina A1 (esquina achaflanada) */
    const mk = new T.Mesh(new T.CircleGeometry(.004, 3), M.dark);
    mk.rotation.x = -Math.PI / 2; mk.position.set(-PW / 2 + .006, PH + .0003, -PL / 2 + .0045); g.add(mk);
    const st = { filled: -1 };
    const zero = new T.Matrix4().makeScale(0, 0, 0);
    return {
      g, body, liq,
      /* Rellena las columnas 0..n-1 con la dilución seriada (azul que se aclara). */
      fill(n) {
        if (st.filled === n) return;
        st.filled = n;
        for (let r = 0; r < 8; r++) for (let c = 0; c < 12; c++) {
          const i = r * 12 + c;
          if (c < n) {
            m4.makeTranslation((r - 3.5) * .009, PH + .0004, (c - 5.5) * .009);
            liq.setMatrixAt(i, m4);
            const k = Math.pow(.8, c);
            col.setRGB(lerp(.86, .02, k), lerp(.9, .08, k), lerp(.97, .55, k));
            liq.setColorAt(i, col);
          } else liq.setMatrixAt(i, zero);
        }
        liq.instanceMatrix.needsUpdate = true;
        if (liq.instanceColor) liq.instanceColor.needsUpdate = true;
      }
    };
  }

  /* Contorno luminoso (para señalar fallos). */
  function outline(parent, w, d, y) {
    const g = group(parent, 0, y, 0);
    const mat = glow('#ff3344', 3);
    const t = .0035;
    add(g, new T.BoxGeometry(w, t, t), mat, 0, 0, d / 2, { cast: false });
    add(g, new T.BoxGeometry(w, t, t), mat, 0, 0, -d / 2, { cast: false });
    add(g, new T.BoxGeometry(t, t, d), mat, w / 2, 0, 0, { cast: false });
    add(g, new T.BoxGeometry(t, t, d), mat, -w / 2, 0, 0, { cast: false });
    g.visible = false;
    return { g, mat };
  }

  /* ======================= Construcción de la escena ======================= */
  const HX = -.85, HZ = -.14;          /* robot de pipeteo */
  const RX = .30, RZ = -.17;           /* lector de placas */
  const AB = V(-.40, 0, .32);          /* base del brazo */
  const DECK_Y = .075;

  function buildRoom() {
    add(scene, rbox(3.6, .036, .88, .006), M.epoxy, 0, -.018, 0);
    add(scene, new T.BoxGeometry(3.6, .9, .02), M.cabinet, 0, -.47, .43, { cast: false });
    for (let i = 0; i < 4; i++) {
      add(scene, rbox(.86, .78, .018, .004), M.cabinet, -1.32 + i * .88, -.47, .445);
      add(scene, rbox(.16, .012, .016, .005), M.alu, -1.32 + i * .88, -.12, .462);
    }
    const wall = add(scene, new T.PlaneGeometry(8, 3.2), M.wall, 0, .7, -.46, { cast: false });
    wall.receiveShadow = true;
    add(scene, rbox(3.6, .5, .012, .003), M.splash, 0, .25, -.452, { cast: false });
    /* Canaleta técnica con enchufes */
    add(scene, rbox(3.6, .09, .05, .008), M.alu, 0, .58, -.43);
    for (let i = 0; i < 9; i++) {
      const sx = -1.6 + i * .4;
      add(scene, rbox(.07, .06, .012, .006), M.whiteMatte, sx, .58, -.402, { cast: false });
      add(scene, cyl(.004, .004, .006, 10), M.black, sx - .012, .58, -.396, { rx: Math.PI / 2, cast: false });
      add(scene, cyl(.004, .004, .006, 10), M.black, sx + .012, .58, -.396, { rx: Math.PI / 2, cast: false });
    }
    /* Cajas de puntas apiladas */
    for (let i = 0; i < 3; i++) {
      add(scene, rbox(.125, .055, .085, .004), M.whiteMatte, -1.42, .028 + i * .062, -.3);
      add(scene, rbox(.127, .01, .087, .003), M.blueLid, -1.42, .058 + i * .062, -.3);
    }
    /* Soporte de pipetas manuales */
    const ps = group(scene, 1.62, 0, -.22);
    add(ps, rbox(.16, .012, .1, .004), M.dark, 0, .006, 0);
    add(ps, rbox(.012, .3, .012, .003), M.dark, 0, .15, -.02);
    add(ps, rbox(.15, .012, .04, .003), M.dark, 0, .28, -.01);
    for (let i = 0; i < 3; i++) {
      add(ps, cyl(.011, .009, .19), M.whiteMatte, -.05 + i * .05, .2, .02);
      add(ps, cyl(.003, .0012, .07), M.panel, -.05 + i * .05, .07, .02);
    }
  }

  function buildHandler() {
    const h = group(scene, HX, 0, HZ);
    P.handler = h;
    add(h, rbox(.65, .055, .45, .012), M.dark, 0, .0275, 0);
    add(h, rbox(.6, .01, .004, .002), M.mid, 0, .035, .226, { cast: false });
    [-1, 1].forEach(s => add(h, rbox(.07, .62, .45, .022), M.white, s * .29, .055 + .31, 0));
    add(h, rbox(.65, .07, .45, .028), M.white, 0, .665, 0);
    add(h, rbox(.4, .018, .004, .002), M.dark, -.08, .67, .226, { cast: false });
    add(h, rbox(.6, .016, .43, .008), M.clear, 0, .708, 0, { cast: false });
    add(h, new T.BoxGeometry(.51, .6, .01), M.panel, 0, .36, -.215, { cast: false });
    /* Cubierta del interior y dos niveles */
    add(h, rbox(.51, .02, .4, .004), M.mid, 0, .065, -.01);
    add(h, rbox(.5, .012, .14, .003), M.mid, 0, .33, -.16);
    for (let i = 0; i < 2; i++) {
      add(h, rbox(.125, .055, .085, .004), M.whiteMatte, -.17 + i * .34, .366, -.16);
      add(h, rbox(.127, .01, .087, .003), M.blueLid, -.17 + i * .34, .396, -.16);
    }
    /* Nidos de la cubierta */
    [-.14, 0, .14].forEach(x => add(h, rbox(.095, .006, .136, .002), M.steel, x, DECK_Y + .001, 0, { cast: false }));
    /* Depósito con el compuesto (azul) */
    add(h, rbox(.0855, .03, .1278, .004), M.whiteMatte, -.14, DECK_Y + .015, 0);
    add(h, new T.BoxGeometry(.075, .002, .116), (() => { const m = M.liquid.clone(); m.color = new T.Color('#1d3fae'); return m; })(), -.14, DECK_Y + .026, 0, { cast: false });
    /* Placa de ensayo y placa terminada */
    P.plateA = plate(h); P.plateA.g.position.set(0, DECK_Y + .004, 0);
    P.plateB = plate(h); P.plateB.g.position.set(.14, DECK_Y + .004, 0); P.plateB.fill(12);
    P.plateOutline = outline(h, PW + .016, PL + .016, DECK_Y + .025);
    /* Pórtico: viga (se mueve en Z), carro (X) y cabezal (Y) */
    P.beam = group(h, 0, .61, 0);
    add(P.beam, rbox(.52, .035, .045, .006), M.alu, 0, 0, 0);
    P.carriage = group(P.beam, 0, 0, 0);
    add(P.carriage, rbox(.08, .06, .06, .008), M.dark, 0, -.01, .02);
    P.zrod = add(P.carriage, new T.BoxGeometry(.03, 1, .03), M.alu, 0, -.2, .02);
    P.head = group(P.carriage, 0, 0, .02);
    add(P.head, rbox(.11, .12, .09, .012), M.white, 0, .1, 0);
    add(P.head, rbox(.1, .04, .004, .004), M.dark, 0, .11, .046, { cast: false });
    add(P.head, rbox(.085, .025, .03, .004), M.dark, 0, .0525, 0);
    for (let i = 0; i < 8; i++) add(P.head, cyl(.0029, .0009, .05, 12), M.tip, (i - 3.5) * .009, .025, 0);
    const led = add(P.head, new T.BoxGeometry(.02, .004, .002), glow('#3da9ff', 3), .03, .14, .046, { cast: false });
    P.headLed = led;
    /* Puerta delantera (se eleva para dejar entrar al brazo) */
    P.door = group(h, 0, 0, .228);
    const bars = [.07, .225, .37, .52, .645];
    bars.slice(1).forEach(y => add(P.door, rbox(.53, .018, .012, .004), M.dark, 0, y, 0));
    for (let i = 1; i < 4; i++) add(P.door, new T.BoxGeometry(.51, bars[i + 1] - bars[i] - .018, .006), M.tint, 0, (bars[i] + bars[i + 1]) / 2, 0, { cast: false });
    /* Cámara 1, dentro del robot, mirando la cubierta */
    P.cam1 = group(h, .2, .56, .12);
    const c1 = group(P.cam1);
    add(c1, rbox(.05, .035, .06, .008), M.black, 0, 0, 0);
    add(c1, cyl(.012, .012, .018), M.black, 0, 0, .036, { rx: Math.PI / 2 });
    add(c1, new T.CircleGeometry(.009, 24), M.screenOff, 0, 0, .0455);
    P.cam1Led = add(c1, new T.SphereGeometry(.0025, 10, 8), glow('#26ff8c', 4), .017, .011, .03, { cast: false });
    h.updateMatrixWorld(true);
    c1.lookAt(V(HX, DECK_Y, HZ));
    add(h, rbox(.012, .04, .012, .003), M.dark, .2, .61, .12);
  }

  function buildReader() {
    const r = group(scene, RX, 0, RZ);
    P.reader = r;
    [[-.18, -.2], [.18, -.2], [-.18, .2], [.18, .2]].forEach(([x, z]) => add(r, cyl(.012, .014, .008), M.rubber, x, .004, z));
    add(r, rbox(.42, .27, .5, .03), M.white, 0, .143, 0);
    add(r, rbox(.405, .16, .02, .012), M.dark, 0, .17, .245);
    add(r, rbox(.18, .03, .02, .004), M.black, -.09, .057, .246, { cast: false });
    for (let i = 0; i < 8; i++) add(r, rbox(.003, .1, .2, .001), M.panel, .212, .16, -.12 + i * .028, { cast: false });
    add(r, rbox(.43, .006, .5, .002), M.panel, 0, .255, 0, { cast: false });
    P.readerLed = add(r, new T.BoxGeometry(.06, .006, .003), glow('#26ff8c', 3), .12, .2, .256, { cast: false });
    P.drawer = group(r, -.09, .05, .17);
    add(P.drawer, rbox(.16, .012, .17, .003), M.dark, 0, 0, 0);
    add(P.drawer, rbox(.165, .028, .012, .004), M.dark, 0, .006, .085);
    add(P.drawer, rbox(.094, .004, .132, .002), M.steel, 0, .008, -.005, { cast: false });
    P.drawerOutline = outline(P.drawer, PW + .016, PL + .016, .02);
    P.plateR = null;
  }

  function buildArm() {
    const A = { L1: .4, L2: .36, shoulderY: .17, tcpLen: .185 };
    P.arm = A;
    const base = group(scene, AB.x, 0, AB.z);
    A.base = base;
    add(base, cyl(.08, .085, .016), M.dark, 0, .008, 0);
    add(base, cyl(.06, .062, .085), M.white, 0, .058, 0);
    add(base, cyl(.063, .063, .012), M.mid, 0, .098, 0);
    A.j0 = group(base, 0, .1, 0);
    const jointH = (parent, r, len, x) => {
      add(parent, cyl(r, r, len, 40), M.white, x || 0, 0, 0, { rx: Math.PI / 2 });
      add(parent, cyl(r * .86, r * .86, .012, 40), M.mid, x || 0, 0, len / 2 + .004, { rx: Math.PI / 2 });
      add(parent, cyl(r * .86, r * .86, .012, 40), M.mid, x || 0, 0, -len / 2 - .004, { rx: Math.PI / 2 });
    };
    add(A.j0, cyl(.056, .056, .07, 40), M.white, 0, .03, 0);
    A.j1 = group(A.j0, 0, .07, 0);
    jointH(A.j1, .056, .13);
    add(A.j1, cyl(.041, .041, A.L1 - .06, 32), M.white, A.L1 / 2, 0, 0, { rz: Math.PI / 2 });
    add(A.j1, cyl(.043, .043, .012, 32), M.alu, .055, 0, 0, { rz: Math.PI / 2 });
    A.j2 = group(A.j1, A.L1, 0, 0);
    jointH(A.j2, .047, .11);
    add(A.j2, cyl(.033, .033, A.L2 - .05, 32), M.white, A.L2 / 2, 0, 0, { rz: Math.PI / 2 });
    add(A.j2, cyl(.035, .035, .01, 32), M.alu, .05, 0, 0, { rz: Math.PI / 2 });
    A.j3 = group(A.j2, A.L2, 0, 0);
    jointH(A.j3, .037, .085);
    add(A.j3, cyl(.032, .032, .05, 32), M.white, .035, 0, 0, { rz: Math.PI / 2 });
    A.j4 = group(A.j3, .07, 0, 0);
    add(A.j4, cyl(.034, .034, .012, 32), M.mid, .004, 0, 0, { rz: Math.PI / 2 });
    add(A.j4, rbox(.07, .052, .05, .008), M.dark, .045, 0, 0);
    add(A.j4, rbox(.01, .03, .12, .003), M.steel, .083, 0, 0);
    A.fL = add(A.j4, rbox(.05, .02, .006, .002), M.alu, .11, 0, .05);
    A.fR = add(A.j4, rbox(.05, .02, .006, .002), M.alu, .11, 0, -.05);
    A.led = add(A.j4, new T.BoxGeometry(.003, .012, .03), glow('#3da9ff', 3), .045, .027, 0, { cast: false });
    /* Cable del brazo a la seta de emergencia */
    const curve = new T.CatmullRomCurve3([V(AB.x + .06, .02, AB.z - .04), V(AB.x + .12, .006, AB.z - .02), V(-.16, .006, .36), V(-.12, .012, .38)]);
    add(scene, new T.TubeGeometry(curve, 30, .004, 8), M.cable, 0, 0, 0);
  }
  const tcpV = V(0, 0, 0);
  function armSolve(tcp, open) {
    const A = P.arm;
    const wy = tcp.y + A.tcpLen;
    const dx = tcp.x - AB.x, dz = tcp.z - AB.z;
    const yaw = Math.atan2(-dz, dx);
    const r = Math.hypot(dx, dz), hg = wy - A.shoulderY;
    const d = clamp(Math.hypot(r, hg), .1, A.L1 + A.L2 - .003);
    const a1 = Math.atan2(hg, r) + Math.acos(clamp((A.L1 * A.L1 + d * d - A.L2 * A.L2) / (2 * A.L1 * d), -1, 1));
    const g = Math.acos(clamp((A.L1 * A.L1 + A.L2 * A.L2 - d * d) / (2 * A.L1 * A.L2), -1, 1));
    A.j0.rotation.y = yaw;
    A.j1.rotation.z = a1;
    A.j2.rotation.z = -(Math.PI - g);
    A.j3.rotation.z = -Math.PI / 2 - (a1 - (Math.PI - g));
    A.j4.rotation.x = yaw - Math.PI / 2;
    const o = open / 2 + .003;
    A.fL.position.z = o; A.fR.position.z = -o;
  }

  function buildCamera2() {
    const s = group(scene, .56, 0, -.36);
    add(s, cyl(.05, .055, .012), M.dark, 0, .006, 0);
    add(s, cyl(.006, .006, .52), M.alu, 0, .26, 0);
    add(s, new T.SphereGeometry(.011, 16, 12), M.dark, 0, .525, 0);
    const c = group(s, 0, .55, 0);
    add(c, rbox(.06, .04, .07, .01), M.black, 0, 0, 0);
    add(c, cyl(.014, .014, .02), M.black, 0, 0, .042, { rx: Math.PI / 2 });
    add(c, new T.CircleGeometry(.011, 24), M.screenOff, 0, 0, .0525);
    add(c, new T.SphereGeometry(.0028, 10, 8), glow('#26ff8c', 4), .02, .013, .036, { cast: false });
    s.updateMatrixWorld(true);
    c.lookAt(V(RX - .09, .06, .22));
    P.cam2 = s;
    const curve = new T.CatmullRomCurve3([V(.56, .3, -.38), V(.58, .01, -.42), V(.8, .006, -.42), V(1.1, .006, -.36)]);
    add(scene, new T.TubeGeometry(curve, 30, .003, 8), M.cable, 0, 0, 0);
  }

  function buildEstop() {
    const e = group(scene, -.12, 0, .38);
    add(e, rbox(.075, .065, .075, .008), M.yellow, 0, .0325, 0);
    add(e, cyl(.017, .017, .012), M.mid, 0, .07, 0);
    P.mush = group(e, 0, .074, 0);
    const prof = [new T.Vector2(0, 0), new T.Vector2(.012, 0), new T.Vector2(.012, .006), new T.Vector2(.026, .01), new T.Vector2(.027, .016), new T.Vector2(.022, .022), new T.Vector2(0, .024)];
    add(P.mush, new T.LatheGeometry(prof, 40), M.red, 0, 0, 0);
    P.estopRing = add(e, new T.TorusGeometry(.03, .002, 8, 48), glow('#ff2d3d', 0), 0, .071, 0, { rx: Math.PI / 2, cast: false });
  }

  function buildStack() {
    const s = group(scene, -.06, 0, -.33);
    add(s, cyl(.03, .034, .014), M.dark, 0, .007, 0);
    add(s, cyl(.008, .008, .2), M.alu, 0, .11, 0);
    const mk = (hex, y) => {
      const off = new T.MeshPhysicalMaterial({ color: new T.Color(hex).multiplyScalar(.1), roughness: .2, transparent: true, opacity: .7, clearcoat: 1 });
      const m = add(s, cyl(.024, .024, .04, 32), off, 0, y, 0);
      return { m, off, on: glow(hex, 4) };
    };
    P.stack = { g: mk('#21e07a', .235), a: mk('#ffb21a', .277), r: mk('#ff2a2a', .319) };
    add(s, cyl(.024, .02, .012, 32), M.dark, 0, .345, 0);
  }
  function setStack(which) {
    for (const k of ['g', 'a', 'r']) { const L = P.stack[k]; L.m.material = (k === which) ? L.on : L.off; }
  }

  function buildProps() {
    const cab = pts => add(scene, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(p[0], p[1], p[2]))), 40, .0045, 8), M.cable, 0, 0, 0);
    cab([[HX + .2, .05, HZ - .22], [HX + .24, .02, -.4], [-.6, .3, -.42], [-.45, .56, -.42]]);
    cab([[RX + .12, .05, RZ - .25], [RX + .1, .01, -.43], [.15, .3, -.43], [.05, .56, -.42]]);
    cab([[RX - .1, .05, RZ - .25], [RX - .14, .01, -.43], [-.1, .2, -.43], [-.25, .56, -.42]]);
    cab([[1.28, .1, -.44], [1.2, .3, -.44], [1.05, .56, -.42]]);
    /* cuaderno de laboratorio con bolígrafo */
    const nb = group(scene, .62, 0, .3); nb.rotation.y = .25;
    add(nb, rbox(.15, .012, .21, .003), (() => { const m = M.whiteMatte.clone(); m.color = new T.Color('#2d4f8f'); return m; })(), 0, .006, 0);
    add(nb, rbox(.142, .004, .2, .002), M.label, .002, .014, 0, { cast: false });
    add(nb, cyl(.0045, .0045, .14, 12), M.dark, .03, .02, .02, { rz: Math.PI / 2, ry: .4 });
    /* contenedor de residuos con tapa amarilla */
    add(scene, cyl(.07, .062, .2, 32), M.whiteMatte, 1.6, .1, .14);
    add(scene, cyl(.074, .074, .03, 32), M.yellow, 1.6, .215, .14);
    /* etiquetas de inventario en los equipos */
    add(P.reader, rbox(.06, .03, .002, .001), M.label, .15, .09, .252, { cast: false });
    add(P.handler, rbox(.05, .025, .002, .001), M.label, .29, .12, .226, { cast: false });
    /* vaso de precipitados con líquido */
    add(scene, cyl(.032, .03, .08, 32, true), M.bottle, 1.12, .04, .22);
    add(scene, cyl(.029, .028, .035, 32), (() => { const m = M.liquid.clone(); m.color = new T.Color('#9fc2ff'); m.transparent = true; m.opacity = .7; return m; })(), 1.12, .02, .22);
  }

  function buildComputers() {
    /* Ordenador A: software del lector (interfaz gráfica antigua) */
    const mA = monitor(scene, .98, -.2, -.35, .53, .3, { cw: 1024, ch: 580 });
    P.scrA = mA.scr;
    const kb = group(scene, .92, 0, .1); kb.rotation.y = -.3;
    add(kb, rbox(.44, .018, .14, .006), M.dark, 0, .009, 0);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 15; c++) add(kb, rbox(.022, .008, .022, .003), M.black, -.19 + c * .027, .021, -.045 + r * .028, { cast: false });
    add(scene, rbox(.06, .03, .1, .025), M.dark, 1.2, .015, .14);
    add(scene, rbox(.18, .38, .4, .01), M.dark, 1.28, .19, -.24);
    add(scene, new T.BoxGeometry(.004, .01, .02), glow('#3da9ff', 3), 1.188, .34, -.08, { cast: false });
    /* Ordenador B: portátil con la consola del agente */
    const lp = group(scene, 1.42, 0, .1); lp.rotation.y = -.55;
    add(lp, rbox(.33, .016, .23, .006), M.steel, 0, .008, 0);
    add(lp, rbox(.29, .002, .1, .002), M.black, 0, .0165, -.03, { cast: false });
    const lid = group(lp, 0, .016, -.115); lid.rotation.x = -.32;
    add(lid, rbox(.33, .22, .008, .006), M.steel, 0, .11, -.004);
    P.scrB = screen(lid, .3, .19, 768, 486, 0, .11, .0005);
    /* Ordenador C: monitor de las cámaras */
    const mC = monitor(scene, -1.46, -.2, .45, .42, .24, { cw: 800, ch: 457, lift: .1 });
    P.scrC = mC.scr;
    P.scrC.mat.transparent = true;
    P.scrC.mesh.position.z = .0014;
    P.feedPlane = add(mC.head, new T.PlaneGeometry(.42, .24), new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), 0, 0, .0006, { cast: false, recv: false });
    P.monC = mC.head;
    add(scene, rbox(.16, .05, .16, .008), M.dark, -1.62, .025, .05);
    P.monCOutline = outline(mC.head, .45, .27, 0);
    P.monCOutline.g.rotation.x = Math.PI / 2; P.monCOutline.g.position.z = .002;
    /* Cable de la cámara 1 (sale por arriba del robot) */
    const curve = new T.CatmullRomCurve3([V(HX + .2, .69, HZ + .1), V(HX + .17, .716, HZ - .05), V(HX + .05, .716, HZ - .2), V(HX - .2, .7, HZ - .27), V(-1.42, .45, -.43), V(-1.6, .1, -.2), V(-1.58, .05, .05)]);
    add(scene, new T.TubeGeometry(curve, 60, .003, 8), M.cable, 0, 0, 0);
    P.cam1Plug = add(scene, rbox(.018, .01, .012, .002), M.cableGray, -1.62 + .05, .05, .05);
  }

  /* ---------- Textos de las pantallas ---------- */
  let lastR = '';
  function drawReader(ph, k) {
    const key = ph + ':' + ((ph === 'leer' || ph === 'curva') ? Math.floor(k * 30) : 0);
    if (key === lastR) return; lastR = key;
    const S = P.scrA, g = S.g, w = S.c.width, h = S.c.height;
    g.fillStyle = '#d4d0c8'; g.fillRect(0, 0, w, h);
    const grd = g.createLinearGradient(0, 0, w, 0); grd.addColorStop(0, '#0a246a'); grd.addColorStop(1, '#a6caf0');
    g.fillStyle = grd; g.fillRect(0, 0, w, 34);
    g.fillStyle = '#fff'; g.font = 'bold 18px Segoe UI, Arial'; g.fillText('Lector de microplacas · Control', 12, 23);
    g.fillStyle = '#ece9d8'; g.fillRect(0, 34, w, 30);
    g.fillStyle = '#000'; g.font = '15px Segoe UI, Arial';
    ['Archivo', 'Protocolo', 'Placa', 'Medida', 'Ayuda'].forEach((s, i) => g.fillText(s, 14 + i * 92, 54));
    /* Rejilla 8×12 */
    const ox = 30, oy = 92, cs = 34;
    g.fillStyle = '#fff'; g.fillRect(ox - 10, oy - 18, cs * 12 + 20, cs * 8 + 28);
    g.strokeStyle = '#808080'; g.strokeRect(ox - 10, oy - 18, cs * 12 + 20, cs * 8 + 28);
    g.font = '11px Segoe UI, Arial'; g.fillStyle = '#333';
    for (let c = 0; c < 12; c++) g.fillText(String(c + 1), ox + c * cs + 12, oy - 5);
    const readCols = ph === 'leer' ? Math.floor(k * 12.99) : (ph === 'curva' || ph === 'fin') ? 12 : 0;
    for (let r = 0; r < 8; r++) {
      g.fillStyle = '#333'; g.fillText('ABCDEFGH'[r], ox - 8, oy + r * cs + 21);
      for (let c = 0; c < 12; c++) {
        let fill = '#f4f4f4';
        if (c < readCols) {
          const v = 1 / (1 + Math.exp((c - 5.5) * 1.1)) + (Math.sin(r * 7.3 + c * 3.1) * .03);
          const hue = 220 - v * 60, li = 88 - v * 52;
          fill = `hsl(${hue},70%,${li}%)`;
        }
        g.beginPath(); g.arc(ox + c * cs + 17, oy + r * cs + 17, 13, 0, Math.PI * 2);
        g.fillStyle = fill; g.fill(); g.strokeStyle = '#9a9a9a'; g.stroke();
      }
    }
    /* Curva dosis-respuesta */
    const px = 470, py = 80, pw = 520, phh = 320;
    g.fillStyle = '#fff'; g.fillRect(px, py, pw, phh); g.strokeStyle = '#808080'; g.strokeRect(px, py, pw, phh);
    g.fillStyle = '#000'; g.font = 'bold 15px Segoe UI, Arial'; g.fillText('Curva dosis-respuesta', px + 12, py + 22);
    g.strokeStyle = '#444'; g.beginPath(); g.moveTo(px + 50, py + 40); g.lineTo(px + 50, py + phh - 40); g.lineTo(px + pw - 20, py + phh - 40); g.stroke();
    g.font = '12px Segoe UI, Arial'; g.fillText('log [compuesto]', px + pw / 2 - 30, py + phh - 14);
    g.save(); g.translate(px + 22, py + phh / 2 + 30); g.rotate(-Math.PI / 2); g.fillText('respuesta', 0, 0); g.restore();
    const X = c => px + 60 + c / 11 * (pw - 100), Y = v => py + phh - 50 - v * (phh - 110);
    const nPts = ph === 'curva' ? Math.floor(k * 12.99) : ph === 'fin' ? 12 : 0;
    g.fillStyle = '#0a246a';
    for (let c = 0; c < nPts; c++) { const v = 1 / (1 + Math.exp((5.5 - c) * 1.1)) + Math.sin(c * 4.7) * .035; g.beginPath(); g.arc(X(c), Y(v), 5, 0, 7); g.fill(); }
    const lineK = ph === 'curva' ? clamp((k - .5) * 2, 0, 1) : ph === 'fin' ? 1 : 0;
    if (lineK > 0) {
      g.strokeStyle = '#c0392b'; g.lineWidth = 3; g.beginPath();
      for (let i = 0; i <= 100 * lineK; i++) { const c = i / 100 * 11; const v = 1 / (1 + Math.exp((5.5 - c) * 1.1)); i ? g.lineTo(X(c), Y(v)) : g.moveTo(X(c), Y(v)); }
      g.stroke(); g.lineWidth = 1;
    }
    /* Botones */
    const btn = (x, y, label, hot) => {
      g.fillStyle = hot ? '#bcd3f2' : '#ece9d8'; g.fillRect(x, y, 130, 34);
      g.strokeStyle = hot ? '#0a246a' : '#808080'; g.strokeRect(x, y, 130, 34);
      g.fillStyle = '#000'; g.font = '15px Segoe UI, Arial'; g.fillText(label, x + 22, y + 22);
    };
    const hot = ph === 'clic';
    btn(30, 470, 'Leer placa', hot); btn(175, 470, 'Exportar', false); btn(320, 470, 'Parar', false);
    g.fillStyle = '#ece9d8'; g.fillRect(0, h - 28, w, 28);
    g.fillStyle = '#000'; g.font = '13px Segoe UI, Arial';
    g.fillText(ph === 'leer' ? 'Leyendo placa…' : ph === 'curva' || ph === 'fin' ? 'Lectura completada · 96 pocillos' : 'Preparado', 10, h - 9);
    if (hot) { /* el agente pulsa el botón: cursor */
      g.fillStyle = '#fff'; g.strokeStyle = '#000';
      g.beginPath(); g.moveTo(95, 482); g.lineTo(95, 506); g.lineTo(101, 500); g.lineTo(106, 511); g.lineTo(110, 509); g.lineTo(105, 498); g.lineTo(113, 498); g.closePath(); g.fill(); g.stroke();
    }
    S.tex.needsUpdate = true;
  }
  const LOG = ['> lector.estado()', '< preparado', '> robot_pipeteo.aspirar(compuesto, 8 canales)', '< ok', '> robot_pipeteo.dilución_seriada(columnas 1–12)',
    '< ok · 12 columnas', '> cámara_1.comprobar(placa en posición)', '< placa detectada · orientación correcta', '> brazo.mover(placa → lector)', '< ok',
    '> lector.leer_placa(absorbancia)', '< 96 valores', '> analizar(curva dosis-respuesta)', '< ajuste correcto', '> siguiente placa'];
  let lastLog = -1;
  function drawLog(n) {
    if (n === lastLog) return; lastLog = n;
    const S = P.scrB, g = S.g, w = S.c.width, h = S.c.height;
    g.fillStyle = '#0d1117'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#161b22'; g.fillRect(0, 0, w, 36);
    g.fillStyle = '#8b949e'; g.font = '17px Consolas, monospace'; g.fillText('agente — orquestación del experimento', 14, 24);
    g.font = '20px Consolas, monospace';
    const lines = []; for (let i = 0; i < n; i++) lines.push(LOG[i % LOG.length]);
    const vis = lines.slice(-15);
    vis.forEach((s, i) => { g.fillStyle = s[0] === '>' ? '#d2a8ff' : '#7ee787'; g.fillText(s, 16, 70 + i * 27); });
    g.fillStyle = '#e6edf3'; g.fillRect(16, 70 + vis.length * 27 - 18, 11, 22);
    S.tex.needsUpdate = true;
  }
  let lastC = '', noiseImg = null;
  function drawCams(state, now) {
    const S = P.scrC, g = S.g, w = S.c.width, h = S.c.height;
    if (state === 'static') {
      if (!noiseImg) noiseImg = g.createImageData(200, 115);
      const d = noiseImg.data;
      for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 200; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
      const tmp = drawCams.tmp || (drawCams.tmp = document.createElement('canvas'));
      tmp.width = 200; tmp.height = 115; tmp.getContext('2d').putImageData(noiseImg, 0, 0);
      g.imageSmoothingEnabled = false; g.drawImage(tmp, 0, 0, w, h);
      g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(w / 2 - 190, h / 2 - 44, 380, 88);
      g.fillStyle = '#ff5a64'; g.font = 'bold 44px Segoe UI, Arial'; g.textAlign = 'center'; g.fillText('SIN SEÑAL', w / 2, h / 2 + 15); g.textAlign = 'left';
      g.fillStyle = '#fff'; g.font = '20px Segoe UI, Arial'; g.fillText('CÁMARA 1', 16, 30);
      S.tex.needsUpdate = true; lastC = '';
      return;
    }
    const sec = Math.floor(now / 1000);
    const key = state + sec;
    if (key === lastC) return; lastC = key;
    g.clearRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, w, 40);
    g.fillStyle = '#fff'; g.font = '20px Segoe UI, Arial'; g.fillText('CÁMARA 1 · CUBIERTA', 16, 27);
    g.fillStyle = '#ff3b3b'; g.beginPath(); g.arc(w - 150, 20, 7, 0, 7); g.fill();
    const d = new Date();
    g.fillStyle = '#fff'; g.fillText(d.toLocaleTimeString('es-ES', { hour12: false }), w - 134, 27);
    S.tex.needsUpdate = true;
  }

  /* ======================= Posprocesado ======================= */
  const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  const COC = `
    #include <packing>
    uniform sampler2D tDepth; uniform float uNear, uFar, uFocus, uAperture, uBlurAll;
    float cocAt(vec2 uv){
      float d = unpackRGBAToDepth(texture2D(tDepth, uv));
      float z = -perspectiveDepthToViewZ(d, uNear, uFar);
      float diff = z - uFocus;
      float c = diff > 0.0 ? diff / (uFocus * 1.6) : -diff / (uFocus * 0.8);
      return clamp(max(c * uAperture, uBlurAll), 0.0, 1.0);
    }`;
  function makePost() {
    matDepth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
    const common = { tDepth: { value: null }, uNear: { value: .05 }, uFar: { value: 20 }, uFocus: { value: 1 }, uAperture: { value: 1 }, uBlurAll: { value: 0 } };
    matBlur = new T.ShaderMaterial({
      uniforms: Object.assign({ tColor: { value: null }, uDir: { value: new T.Vector2(1, 0) }, uTexel: { value: new T.Vector2(2 / W, 2 / H) }, uMaxR: { value: 9 }, uFirst: { value: 1 } }, T.UniformsUtils.clone(common)),
      vertexShader: VS,
      fragmentShader: COC + `
        uniform sampler2D tColor; uniform vec2 uDir, uTexel; uniform float uMaxR, uFirst; varying vec2 vUv;
        void main(){
          float c0 = uFirst > 0.5 ? cocAt(vUv) : texture2D(tColor, vUv).a;
          vec3 sum = vec3(0.0); float ws = 0.0;
          for (int i = -7; i <= 7; i++) {
            float t = float(i) / 7.0;
            vec2 uv = vUv + uDir * uTexel * t * uMaxR * c0;
            vec4 s = texture2D(tColor, uv);
            float ci = uFirst > 0.5 ? cocAt(uv) : s.a;
            float w = exp(-t * t * 2.2) * (0.08 + ci);
            sum += s.rgb * w; ws += w;
          }
          gl_FragColor = vec4(sum / ws, c0);
        }`,
      depthTest: false, depthWrite: false
    });
    matComp = new T.ShaderMaterial({
      uniforms: Object.assign({ tMain: { value: null }, tBlur: { value: null }, uTime: { value: 0 }, uExposure: { value: .82 }, uDim: { value: 0 }, uFade: { value: 1 }, uGrain: { value: .038 }, uVig: { value: .42 } }, T.UniformsUtils.clone(common)),
      vertexShader: VS,
      fragmentShader: COC + `
        uniform sampler2D tMain, tBlur; uniform float uTime, uExposure, uDim, uFade, uGrain, uVig; varying vec2 vUv;
        vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
        float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        void main(){
          vec3 sharp = texture2D(tMain, vUv).rgb;
          vec3 bl = texture2D(tBlur, vUv).rgb;
          float c = cocAt(vUv);
          vec3 col = mix(sharp, bl, smoothstep(0.04, 0.42, c));
          col *= uExposure;
          col = aces(col);
          col = mix(col, col * vec3(1.02, 1.0, 0.97), 0.6);
          vec2 q = vUv - 0.5;
          col *= mix(1.0, smoothstep(0.95, 0.15, length(q * vec2(1.0, 1.15))), uVig);
          col = pow(col, vec3(1.0 / 2.2));
          col += (hash(vUv * vec2(1920.0, 1080.0) + fract(uTime) * 91.7) - 0.5) * uGrain;
          col *= (1.0 - uDim) * uFade;
          gl_FragColor = vec4(col, 1.0);
        }`,
      depthTest: false, depthWrite: false
    });
    qScene = new T.Scene();
    qCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    qMesh = new T.Mesh(new T.PlaneGeometry(2, 2), matComp);
    qMesh.frustumCulled = false;
    qScene.add(qMesh);
  }
  /* Color HDR si la GPU puede pintar en coma flotante; si no, 8 bits. */
  function hdrType() {
    const ex = renderer.extensions;
    const ok = renderer.capabilities.isWebGL2 ? (ex.has('EXT_color_buffer_float') || ex.has('EXT_color_buffer_half_float')) : ex.has('OES_texture_half_float') && ex.has('EXT_color_buffer_half_float');
    return ok ? T.HalfFloatType : T.UnsignedByteType;
  }
  function makeTargets() {
    [rtMain, rtDepth, rtA, rtB].forEach(r => r && r.dispose());
    const w = Math.round(W * resScale), h = Math.round(H * resScale);
    const isGL2 = renderer.capabilities.isWebGL2;
    rtMain = new T.WebGLRenderTarget(w, h, { type: hdrType(), samples: isGL2 ? 4 : 0 });
    rtDepth = new T.WebGLRenderTarget(w >> 1, h >> 1, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    rtA = new T.WebGLRenderTarget(w >> 1, h >> 1, { type: hdrType() });
    rtB = new T.WebGLRenderTarget(w >> 1, h >> 1, { type: hdrType() });
    matBlur.uniforms.uTexel.value.set(1 / (w >> 1), 1 / (h >> 1));
  }

  /* ======================= Planos (como un montaje de vídeo) ======================= */
  const SHOTS_WORK = [
    { id: 'A', t: [0, 5.6], p0: V(.62, .98, 2.05), p1: V(.36, .95, 1.98), q0: V(-.3, .2, -.1), q1: V(-.18, .2, -.1), fov: 40, focus: 'q', ap: .7, labels: ['pipeteo', 'brazo', 'lector', 'camaras'] },
    { id: 'B', t: [5.6, 11.2], p0: V(-.66, .3, .06), p1: V(-.69, .28, .05), q0: V(-.86, .12, -.13), q1: V(-.86, .11, -.13), fov: 46, focus: 'q', ap: 1.3, labels: ['pipeteo'] },
    { id: 'C', t: [11.2, 18.6], p0: V(.5, .8, 1.42), p1: V(.34, .78, 1.36), q0: V(-.42, .3, 0), q1: V(-.18, .28, .04), fov: 46, focus: 'tcp', ap: .9, labels: ['brazo'] },
    { id: 'D', t: [18.6, 27], p0: V(.36, .36, .9), p1: V(.44, .35, .84), q0: V(.5, .17, -.06), q1: V(.58, .2, -.1), fov: 36, focus: 'rack', ap: 1.3, labels: ['lector'] }
  ];
  const WORK_LEN = 27;
  const SHOTS_FAULT = [
    { id: 'F1', t: [0, 6.5], p0: V(.5, .4, .74), p1: V(.47, .38, .7), q0: V(.21, .07, .19), q1: V(.21, .07, .19), fov: 36, focus: 'q', ap: 1.5 },
    { id: 'F2', t: [6.5, 13], p0: V(-.62, .37, .46), p1: V(-.66, .35, .42), q0: V(-.85, .09, -.14), q1: V(-.85, .09, -.14), fov: 32, focus: 'q', ap: 1.6 },
    { id: 'F3', t: [13, 19.5], p0: V(-.98, .44, .78), p1: V(-1.03, .43, .72), q0: V(-1.4, .29, -.18), q1: V(-1.4, .29, -.18), fov: 34, focus: 'q', ap: 1.4 },
    { id: 'F4', t: [19.5, 26], p0: V(.08, .17, .86), p1: V(.04, .16, .82), q0: V(-.12, .07, .38), q1: V(-.2, .14, .3), fov: 34, focus: 'rack4', ap: 1.8 }
  ];
  const FAULT_LEN = 26;

  /* Puntos de la trayectoria del brazo */
  const ARM_HOME = V(-.24, .42, .3);
  const PICK = V(HX, DECK_Y + .004 + PH / 2, HZ), PICK_UP = V(HX, .34, HZ);
  const DROP = V(RX - .09, .06 + PH / 2, RZ + .365), DROP_UP = V(RX - .09, .34, RZ + .365);
  function arc(a, b, u, lift, out) {
    out.lerpVectors(a, b, u);
    out.y += Math.sin(Math.PI * u) * lift;
    return out;
  }

  /* Estado del montaje en el instante t (modo trabajo). */
  const tmp = V(0, 0, 0);
  function stateWork(t) {
    /* Cabezal: aspirar, ir a la placa y dilución seriada columna a columna */
    let hx = -.14, hy = .42, hz = 0, cols = 0;
    if (t < 3.3) {
      hx = -.14;
      hy = t < .5 ? .42 : t < 1.5 ? lerp(.42, .09, seg(t, .5, 1.4)) : lerp(.09, .42, seg(t, 1.5, 2.3));
      if (t > 2.3) hx = lerp(-.14, 0, seg(t, 2.3, 3.3));
      hz = 0;
    } else if (t < 9.9) {
      hx = 0;
      const k = (t - 3.3) / .55, c = Math.min(11, Math.floor(k)), f = k - Math.floor(k);
      hz = (c - 5.5) * .009;
      hy = f < .22 ? lerp(.2, .088, seg(f, 0, .22)) : f < .5 ? .088 : lerp(.088, .2, seg(f, .5, .75));
      if (t < 3.5) hy = lerp(.42, .2, seg(t, 3.3, 3.5));
      cols = c + (f > .3 ? 1 : 0);
    } else {
      cols = 12;
      hy = lerp(.2, .42, seg(t, 9.9, 10.5));
      hx = lerp(0, -.14, seg(t, 10.4, 11.2));
      hz = lerp(.0495, 0, seg(t, 10.4, 11.2));
    }
    setHead(hx, hy, hz);
    P.headLed.material.color.setRGB(.2, .9, 3).multiplyScalar(t < 10 ? 1 : .4);

    /* Puerta */
    const door = seg(t, 10.6, 11.4) * (1 - seg(t, 14.8, 15.8));
    P.door.position.y = door * .47;

    /* Brazo */
    let grip = .11, carry = false;
    if (t < 11) tcpV.copy(ARM_HOME);
    else if (t < 12.4) arc(ARM_HOME, PICK_UP, seg(t, 11, 12.4), .04, tcpV);
    else if (t < 13.2) tcpV.lerpVectors(PICK_UP, PICK, seg(t, 12.4, 13.2));
    else if (t < 13.5) { tcpV.copy(PICK); grip = lerp(.11, .084, seg(t, 13.2, 13.5)); }
    else if (t < 14.3) { tcpV.lerpVectors(PICK, PICK_UP, seg(t, 13.5, 14.3)); grip = .084; carry = true; }
    else if (t < 16.3) { arc(PICK_UP, DROP_UP, seg(t, 14.3, 16.3), .06, tcpV); grip = .084; carry = true; }
    else if (t < 17.1) { tcpV.lerpVectors(DROP_UP, DROP, seg(t, 16.3, 17.1)); grip = .084; carry = true; }
    else if (t < 17.4) { tcpV.copy(DROP); grip = lerp(.084, .11, seg(t, 17.1, 17.4)); carry = t < 17.25; }
    else if (t < 18) tcpV.lerpVectors(DROP, DROP_UP, seg(t, 17.4, 18));
    else arc(DROP_UP, ARM_HOME, seg(t, 18, 19.4), .02, tcpV);
    armSolve(tcpV, grip);
    if (carry && t > 13.35) {
      placePlateAt(P.plateA, tcpV.x, tcpV.y - PH / 2, tcpV.z);
    } else if (t >= 17.25) {
      putPlateInDrawer(P.plateA);
    } else {
      putPlateOnDeck(P.plateA, 0, 0);
    }
    P.plateA.fill(cols);

    /* Cajón del lector */
    const dr = seg(t, 14.6, 15.6) * (1 - seg(t, 18.1, 19.1));
    P.drawer.position.z = .17 + dr * .2;
    const meas = t > 19.2 && t < 23;
    P.readerLed.material.color.setRGB(.15, 3, .9).multiplyScalar(meas ? (.6 + .4 * Math.sin(t * 12)) : .7);

    /* Pantallas */
    let ph = 'listo', k = 0;
    if (t > 18.8 && t < 19.5) ph = 'clic';
    else if (t >= 19.5 && t < 21.2) { ph = 'leer'; k = (t - 19.5) / 1.7; }
    else if (t >= 21.2 && t < 24.5) { ph = 'curva'; k = (t - 21.2) / 3.3; }
    else if (t >= 24.5) ph = 'fin';
    return { ph, k, log: 1 + Math.floor(t / 1.8) };
  }
  /* Cabezal: hx/hz en la cubierta, hy = altura de la punta de las puntas. */
  function setHead(hx, hy, hz) {
    P.carriage.position.x = hx;
    P.beam.position.z = hz;
    P.head.position.y = hy - .61;
    const L = Math.max(.01, (.61 - .03) - (hy + .16));
    P.zrod.scale.y = L;
    P.zrod.position.y = -.03 - L / 2;
  }
  function placePlateAt(pl, x, y, z) {
    if (pl.g.parent !== scene) scene.attach(pl.g);
    pl.g.position.set(x, y, z); pl.g.rotation.set(0, 0, 0);
  }
  function putPlateOnDeck(pl, x, yaw) {
    if (pl.g.parent !== P.handler) P.handler.add(pl.g);
    pl.g.position.set(x, DECK_Y + .004, 0); pl.g.rotation.set(0, yaw || 0, 0);
  }
  function putPlateInDrawer(pl) {
    if (pl.g.parent !== P.drawer) P.drawer.add(pl.g);
    pl.g.position.set(0, .006 + .004, -.005); pl.g.rotation.set(0, 0, 0);
  }

  /* Estado en el modo fallos: cuatro escenas provocadas a propósito. */
  function stateFault(t) {
    const i = Math.min(3, Math.floor(t / 6.5)), lt = t - i * 6.5;
    const bad = lt > 1.4 && lt < 4.2, good = lt >= 4.2;
    const pulse = .55 + .45 * Math.sin(t * 9);
    const setOut = (o, on) => {
      o.g.visible = on && (bad || good);
      if (bad) o.mat.color.setRGB(3.5 * pulse + .5, .25, .35); else o.mat.color.setRGB(.2, 2.6, 1.1);
    };
    /* valores por defecto */
    setHead(-.14, .42, 0);
    P.door.position.y = 0; P.drawer.position.z = .17;
    P.mush.position.y = .074; P.estopRing.material.color.setRGB(0, 0, 0);
    P.cam1Led.visible = true; P.cam1Plug.position.set(-1.57, .05, .05); P.cam1Plug.rotation.set(0, 0, 0);
    setStack('g');
    setOut(P.plateOutline, false); setOut(P.drawerOutline, false); setOut(P.monCOutline, false);
    P.plateA.fill(12); putPlateOnDeck(P.plateA, 0, 0);
    let camState = 'live';
    if (i === 0) {          /* placa ausente: el cajón se abre vacío, el brazo no baja */
      P.drawer.position.z = .37;
      armSolve(tmp.set(DROP_UP.x, DROP_UP.y + .03, DROP_UP.z), .11);
      setOut(P.drawerOutline, true);
      if (bad) setStack('a');
    } else if (i === 1) {   /* placa girada 180° */
      P.door.position.y = .47;
      putPlateOnDeck(P.plateA, 0, Math.PI);
      armSolve(tmp.set(-.5, .36, .22), .11);
      setOut(P.plateOutline, true);
      if (bad) setStack('a');
    } else if (i === 2) {   /* cámara desconectada */
      armSolve(ARM_HOME, .11);
      P.cam1Led.visible = false;
      P.cam1Plug.position.set(-1.5, .012, .12); P.cam1Plug.rotation.set(0, .6, 0);
      camState = 'static';
      setOut(P.monCOutline, true);
      if (bad) setStack('a');
    } else {                /* parada de emergencia: todo quieto */
      arc(PICK_UP, DROP_UP, .42, .06, tmp);
      armSolve(tmp, .084);
      placePlateAt(P.plateA, tmp.x, tmp.y - PH / 2, tmp.z);
      P.mush.position.y = .066;
      P.estopRing.material.color.setRGB(3 * pulse, .1, .15);
      setStack('r');
    }
    faultOut = { i, local: lt, bad, good };
    return { camState };
  }

  /* ======================= Bucle ======================= */
  const camPos = V(0, 0, 0), camTgt = V(0, 0, 0), focusP = V(0, 0, 0);
  function shotAt(list, t) {
    for (const s of list) if (t >= s.t[0] && t < s.t[1]) return s;
    return list[list.length - 1];
  }
  function applyShot(s, t, now) {
    const u = clamp((t - s.t[0]) / (s.t[1] - s.t[0]), 0, 1), e = u;
    camPos.lerpVectors(s.p0, s.p1, e);
    camTgt.lerpVectors(s.q0, s.q1, e);
    /* cámara en mano: vaivén muy leve */
    const n = now / 1000;
    camPos.x += Math.sin(n * .9) * .0035 + Math.sin(n * 2.3) * .0012;
    camPos.y += Math.sin(n * 1.3 + 1) * .0028;
    camTgt.x += Math.sin(n * .7 + 2) * .002;
    cam.fov = s.fov; cam.updateProjectionMatrix();
    cam.position.copy(camPos); cam.lookAt(camTgt);
    if (s.focus === 'tcp') focusP.copy(tcpV);
    else if (s.focus === 'rack') focusP.lerpVectors(V(RX - .09, .08, RZ + .3), V(.98, .32, -.2), seg(t, 22, 23.2));
    else if (s.focus === 'rack4') focusP.lerpVectors(V(-.12, .08, .38), V(-.3, .25, .1), seg(t - s.t[0], 3, 4.2));
    else focusP.copy(camTgt);
    const dist = focusP.distanceTo(cam.position);
    [matBlur, matComp].forEach(m => { m.uniforms.uFocus.value = dist; m.uniforms.uAperture.value = s.ap; });
    shotOut = { id: s.id, labels: s.labels || [] };
  }

  const ANCH = {
    pipeteo: () => V(HX, .76, HZ + .1),
    lector: () => V(RX, .33, RZ + .1),
    brazo: () => { const p = V(0, 0, 0); P.arm.j2.getWorldPosition(p); p.y += .08; return p; },
    camaras: () => V(.56, .63, -.36),
    f0: () => V(RX - .09, .1, RZ + .37),
    f1: () => V(HX, .14, HZ),
    f2: () => { const p = V(0, 0, 0); P.monC.getWorldPosition(p); p.y += .17; return p; },
    f3: () => V(-.12, .13, .38)
  };
  const proj = V(0, 0, 0);
  function computeAnchors() {
    const out = {};
    for (const k in ANCH) {
      proj.copy(ANCH[k]()).project(cam);
      out[k] = { x: (proj.x + 1) / 2 * 1920, y: (1 - proj.y) / 2 * 1080, vis: proj.z < 1 && Math.abs(proj.x) < 1.05 && Math.abs(proj.y) < 1.05 };
    }
    anchorsOut = out;
  }

  let feedTick = 0;
  function frame(now) {
    if (!running) return;
    frameCount++;
    const dtF = lastNow ? now - lastNow : 16; lastNow = now;
    if (dtF > 45) slowFrames++; else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames > 90 && resScale > .7) { resScale = .75; makeTargets(); slowFrames = 0; }
    const t = (now - t0) / 1000;
    let st;
    if (mode === 'faults') {
      const lt = t % FAULT_LEN;
      st = stateFault(lt);
      applyShot(shotAt(SHOTS_FAULT, lt), lt, now);
      drawReader('fin', 1); drawLog(12);
      if (st.camState === 'static') { if (frameCount % 4 === 0) drawCams('static', now); }
      else drawCams('live', now);
    } else {
      const lt = t % WORK_LEN;
      st = stateWork(lt);
      setStack('g');
      P.plateOutline.g.visible = P.drawerOutline.g.visible = P.monCOutline.g.visible = false;
      P.cam1Led.visible = true; P.mush.position.y = .074; P.estopRing.material.color.setRGB(0, 0, 0);
      P.cam1Plug.position.set(-1.57, .05, .05);
      applyShot(shotAt(SHOTS_WORK, lt), lt, now);
      drawReader(st.ph, st.k);
      drawLog(st.log);
      drawCams('live', now);
    }
    /* imagen de la cámara 1 para su monitor */
    if ((feedTick++ % 3) === 0 && P.feedPlane.visible) {
      P.feedPlane.visible = false; P.scrC.mesh.visible = false;
      renderer.setRenderTarget(feedRT); renderer.render(scene, feedCam);
      P.feedPlane.visible = true; P.scrC.mesh.visible = true;
    }
    /* render principal + profundidad + desenfoque + composición */
    renderer.setRenderTarget(rtMain); renderer.render(scene, cam);
    scene.overrideMaterial = matDepth;
    for (const m of TRANSP) { m.userData.v = m.visible; m.visible = false; }
    renderer.setRenderTarget(rtDepth); renderer.render(scene, cam);
    for (const m of TRANSP) m.visible = m.userData.v;
    scene.overrideMaterial = null;
    [matBlur, matComp].forEach(m => { m.uniforms.tDepth.value = rtDepth.texture; m.uniforms.uNear.value = cam.near; m.uniforms.uFar.value = cam.far; });
    qMesh.material = matBlur;
    matBlur.uniforms.tColor.value = rtMain.texture; matBlur.uniforms.uDir.value.set(1, 0); matBlur.uniforms.uFirst.value = 1;
    renderer.setRenderTarget(rtA); renderer.render(qScene, qCam);
    matBlur.uniforms.tColor.value = rtA.texture; matBlur.uniforms.uDir.value.set(0, 1); matBlur.uniforms.uFirst.value = 0;
    renderer.setRenderTarget(rtB); renderer.render(qScene, qCam);
    qMesh.material = matComp;
    matComp.uniforms.tMain.value = rtMain.texture; matComp.uniforms.tBlur.value = rtB.texture;
    matComp.uniforms.uTime.value = now / 1000; matComp.uniforms.uDim.value = look.dim; matComp.uniforms.uFade.value = look.fade;
    renderer.setRenderTarget(null); renderer.render(qScene, qCam);
    computeAnchors();
  }

  /* ======================= Montaje ======================= */
  function build() {
    renderer = new T.WebGLRenderer({ canvas: canvasEl, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);
    renderer.outputEncoding = T.LinearEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    T.ColorManagement.legacyMode = false;
    makeMaterials();
    scene = new T.Scene();
    scene.background = new T.Color('#24272c');
    const pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(envScene(), .035).texture;
    pm.dispose();
    const hemi = new T.HemisphereLight('#eef2ff', '#2e3034', .22); scene.add(hemi);
    const key = new T.DirectionalLight('#fff3e2', 2.1);
    key.position.set(-1.6, 3.2, 2.6); key.target.position.set(0, 0, -.1);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -2.1, right: 2.1, top: 1.6, bottom: -1.2, near: .5, far: 8 });
    key.shadow.bias = -.0004; key.shadow.normalBias = .015;
    scene.add(key); scene.add(key.target);
    const fill = new T.DirectionalLight('#cfdcff', .22); fill.position.set(2.5, 1.5, 1.5); scene.add(fill);
    buildRoom(); buildHandler(); buildReader(); buildArm(); buildCamera2(); buildEstop(); buildStack(); buildComputers(); buildProps();
    cam = new T.PerspectiveCamera(38, W / H, .05, 20);
    feedCam = new T.PerspectiveCamera(58, 16 / 9, .02, 5);
    feedCam.position.set(HX + .2, .55, HZ + .12); feedCam.lookAt(V(HX - .02, DECK_Y, HZ));
    feedRT = new T.WebGLRenderTarget(480, 270, { type: hdrType() });
    P.feedPlane.material.map = feedRT.texture;
    makePost(); makeTargets();
    drawReader('listo', 0); drawLog(1);
    stateWork(0); applyShot(SHOTS_WORK[0], 0, 0);
    renderer.compile(scene, cam);
    canvasEl.addEventListener('webglcontextlost', e => { e.preventDefault(); Real.lost = true; }, false);
    built = true;
  }

  Object.assign(Real, {
    ok: true,
    mount(canvas) { canvasEl = canvas; },
    prepare() {
      if (built || !canvasEl) return built;
      try { build(); } catch (e) { console.error(e); Real.ok = false; }
      return built;
    },
    start(m) {
      if (!Real.prepare()) return false;
      if (m !== mode || !running) { mode = m || 'work'; t0 = performance.now(); }
      if (!running) { running = true; lastNow = 0; N.Ticker.add(frame); }
      return true;
    },
    stop() { running = false; N.Ticker.remove(frame); },
    setMode(m) { mode = m; t0 = performance.now(); },
    seek(t) { t0 = performance.now() - t * 1000; },
    set(o) { Object.assign(look, o); },
    anchors: () => anchorsOut,
    shot: () => shotOut,
    fault: () => faultOut,
    FAULT_SEG: 6.5,
    get running() { return running; }
  });
})();
