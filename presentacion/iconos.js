/* ==========================================================================
   ILUSTRACIONES SVG compartidas: máquinas, núcleo del agente, bocadillos,
   persona, tarjeta de resultado e iconos del menú.
   Cada máquina se dibuja en una caja de 240×240 (origen arriba a la izquierda).
   ========================================================================== */
(function () {
  'use strict';

  const M = {
    balanza: () => `
      <g class="maq m-balanza">
        <rect class="cuerpo" x="18" y="168" width="204" height="54" rx="12"/>
        <rect class="pantalla" x="36" y="182" width="104" height="26" rx="5"/>
        <text class="lcd" x="132" y="202" text-anchor="end">0,6215</text>
        <circle class="boton" cx="170" cy="195" r="8"/><circle class="boton" cx="196" cy="195" r="8"/>
        <rect class="vidrio" x="42" y="54" width="156" height="114" rx="6"/>
        <line class="vidrio-l" x1="120" y1="54" x2="120" y2="168"/>
        <rect class="plato" x="92" y="150" width="56" height="9" rx="3"/>
        <rect class="muestra" x="108" y="122" width="24" height="28" rx="4"/>
      </g>`,
    centrifuga: () => `
      <g class="maq m-centrifuga">
        <path class="cuerpo" d="M18 222 V118 Q18 86 50 86 H190 Q222 86 222 118 V222 Z"/>
        <path class="tapa" d="M30 98 Q120 58 210 98"/>
        <circle class="ventana" cx="120" cy="150" r="46"/>
        <g class="rotor"><line x1="120" y1="112" x2="120" y2="188"/><line x1="82" y1="150" x2="158" y2="150"/><circle cx="120" cy="150" r="9"/>
          <circle class="tubo" cx="120" cy="118" r="7"/><circle class="tubo" cx="120" cy="182" r="7"/></g>
        <rect class="pantalla" x="40" y="200" width="64" height="14" rx="3"/>
        <circle class="led" cx="196" cy="207" r="6"/>
      </g>`,
    pipeteador: () => `
      <g class="maq m-pipeteador">
        <rect class="cuerpo" x="16" y="196" width="208" height="26" rx="8"/>
        <rect class="poste" x="24" y="40" width="18" height="160" rx="5"/><rect class="poste" x="198" y="40" width="18" height="160" rx="5"/>
        <rect class="cuerpo" x="16" y="30" width="208" height="26" rx="8"/>
        <g class="cabezal"><rect class="vastago" x="113" y="56" width="14" height="40" rx="3"/><rect class="cuerpo" x="92" y="92" width="56" height="40" rx="8"/>
          <path class="punta" d="M114 132 L126 132 L121 162 L119 162 Z"/></g>
        <rect class="placa" x="62" y="176" width="116" height="20" rx="4"/>
        <g class="pocillos"><circle cx="80" cy="186" r="4"/><circle cx="98" cy="186" r="4"/><circle cx="116" cy="186" r="4"/><circle cx="134" cy="186" r="4"/><circle cx="152" cy="186" r="4"/><circle cx="168" cy="186" r="3"/></g>
      </g>`,
    camara: () => `
      <g class="maq m-camara">
        <rect class="cuerpo" x="96" y="200" width="48" height="22" rx="6"/>
        <rect class="poste" x="113" y="120" width="14" height="84" rx="5"/>
        <g class="cabeza"><rect class="cuerpo" x="44" y="62" width="132" height="70" rx="16"/>
          <circle class="lente" cx="150" cy="97" r="26"/><circle class="lente-i" cx="150" cy="97" r="12"/>
          <circle class="led" cx="66" cy="80" r="7"/></g>
        <circle class="flash" cx="150" cy="97" r="30"/>
      </g>`,
    brazo: () => `
      <g class="maq m-brazo">
        <rect class="cuerpo" x="54" y="196" width="92" height="26" rx="8"/>
        <rect class="cuerpo" x="78" y="162" width="44" height="40" rx="10"/>
        <g class="b1" style="transform-origin:100px 166px">
          <rect class="eslabon" x="88" y="70" width="24" height="100" rx="12"/>
          <circle class="junta" cx="100" cy="166" r="16"/>
          <g class="b2" style="transform-origin:100px 76px">
            <rect class="eslabon" x="96" y="64" width="98" height="22" rx="11"/>
            <circle class="junta" cx="100" cy="76" r="14"/>
            <g class="pinza"><rect class="cuerpo" x="182" y="78" width="22" height="22" rx="4"/><rect class="dedo" x="180" y="98" width="7" height="24" rx="2"/><rect class="dedo" x="199" y="98" width="7" height="24" rx="2"/></g>
          </g>
        </g>
      </g>`,
    bano: () => `
      <g class="maq m-bano">
        <rect class="cuerpo" x="22" y="110" width="196" height="112" rx="14"/>
        <rect class="agua-c" x="36" y="122" width="168" height="50" rx="6"/>
        <path class="ola" d="M36 136 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0"/>
        <rect class="muestra" x="106" y="98" width="28" height="54" rx="5"/>
        <rect class="pantalla" x="40" y="188" width="70" height="18" rx="4"/>
        <circle class="boton" cx="190" cy="197" r="9"/>
      </g>`,
    medidor: () => `
      <g class="maq m-medidor">
        <rect class="cuerpo" x="40" y="26" width="160" height="196" rx="12"/>
        <rect class="pantalla grande" x="58" y="44" width="124" height="82" rx="6"/>
        <polyline class="pico" points="66,114 92,114 104,112 112,70 120,112 132,114 174,114"/>
        <rect class="cajon" x="58" y="142" width="124" height="26" rx="5"/>
        <rect class="cajon" x="58" y="178" width="124" height="26" rx="5"/>
        <circle class="led" cx="176" cy="191" r="5"/>
      </g>`,
    lector: () => `
      <g class="maq m-lector">
        <rect class="cuerpo" x="22" y="96" width="196" height="126" rx="16"/>
        <rect class="pantalla" x="40" y="112" width="160" height="60" rx="8"/>
        <rect class="cajon" x="40" y="186" width="96" height="16" rx="4"/>
        <rect class="led-barra" x="152" y="190" width="44" height="8" rx="4"/>
      </g>`
  };

  /* Bocadillos: cada máquina «habla» su propio idioma (formas, ritmos, colores). */
  const IDIOMAS = [
    `<g class="idi idi-0"><path d="M-62 14 l14 -26 l14 26z"/><rect x="-22" y="-12" width="24" height="24" rx="3"/><circle cx="26" cy="2" r="13"/><path d="M48 14 l12 -26 l12 26z"/></g>`,
    `<g class="idi idi-1"><rect x="-64" y="-6" width="9" height="20"/><rect x="-48" y="-18" width="9" height="32"/><rect x="-32" y="-2" width="9" height="16"/><rect x="-16" y="-20" width="9" height="34"/><rect x="0" y="-10" width="9" height="24"/><rect x="16" y="-18" width="9" height="32"/><rect x="32" y="-4" width="9" height="18"/><rect x="48" y="-14" width="9" height="28"/></g>`,
    `<g class="idi idi-2"><path d="M-66 8 l12 -20 l12 20 l12 -20 l12 20 l12 -20 l12 20 l12 -20 l12 20 l12 -20 l12 20"/></g>`,
    `<g class="idi idi-3"><circle cx="-56" cy="0" r="8"/><rect x="-40" y="-6" width="30" height="12" rx="6"/><circle cx="6" cy="0" r="8"/><circle cx="28" cy="0" r="8"/><rect x="44" y="-6" width="24" height="12" rx="6"/></g>`,
    `<g class="idi idi-4"><path d="M-64 6 c10 -26 20 26 30 0 s20 26 30 0 s20 -26 30 0 s20 26 30 0"/></g>`,
    `<g class="idi idi-5"><path d="M-60 -12 h22 v24 h-22z M-26 12 l12 -24 l12 24 M14 -12 v24 M14 0 h18 M44 -12 l20 24 M64 -12 l-20 24"/></g>`
  ];
  /* Idioma común: un garabato morado, como una escritura que no se puede leer */
  const UNIFICADO = `<g class="idi idi-u" transform="translate(26 -5) scale(1.22)"><path pathLength="100" d="M-68 6 c4 -16 12 -20 14 -8 c2 10 -6 14 -2 2 c4 -12 12 -12 12 0 c0 10 6 10 10 -2 c3 -10 10 -12 10 -2 c0 6 -4 10 -2 4 c6 -16 16 -18 14 -2 c-1 8 6 8 10 -2 c4 -10 12 -10 10 2 c-1 8 6 6 8 -4 c2 -8 8 -10 10 -4"/><path pathLength="100" d="M-58 20 h22 M-10 20 h34"/></g>`;
  function bocadillo(cx, cy, idioma, extra) {
    return `<g class="bocadillo ${extra || ''}" transform="translate(${cx} ${cy})">
      <g class="bc-in"><path class="bc-forma" d="M-96 -46 h192 a18 18 0 0 1 18 18 v56 a18 18 0 0 1 -18 18 h-80 l-16 22 l-16 -22 h-80 a18 18 0 0 1 -18 -18 v-56 a18 18 0 0 1 18 -18z"/>
      <g class="bc-txt">${IDIOMAS[idioma % IDIOMAS.length]}</g><g class="bc-uni">${UNIFICADO}</g></g></g>`;
  }

  function nucleo(cx, cy, r, extra) {
    r = r || 56;
    return `<g class="nucleo ${extra || ''}" transform="translate(${cx} ${cy})">
      <circle class="n-halo" r="${r * 1.9}"/>
      <circle class="n-onda" r="${r}"/>
      <circle class="n-anillo" r="${r}"/>
      <circle class="n-punto" r="${r * .42}"/>
    </g>`;
  }

  function persona(cx, cy, s, extra) {
    s = s || 1;
    return `<g class="persona ${extra || ''}" transform="translate(${cx} ${cy}) scale(${s})">
      <circle class="p-halo" r="150" cy="20"/>
      <circle class="p-cabeza" cy="-52" r="46"/>
      <path class="p-cuerpo" d="M-92 110 v-26 q0 -66 92 -66 q92 0 92 66 v26 z"/>
    </g>`;
  }

  /* Tarjeta de resultado con botón «Aprobar» (para la aprobación humana). */
  function tarjeta(x, y, opts) {
    const o = opts || {};
    return `<g class="tarjeta" transform="translate(${x} ${y})">
      <rect class="t-fondo" x="-200" y="-140" width="400" height="280" rx="26"/>
      <text class="t-tit" x="-164" y="-82">${o.titulo || 'Resultado listo'}</text>
      <rect class="t-linea" x="-164" y="-50" width="250" height="16" rx="8"/>
      <rect class="t-linea" x="-164" y="-20" width="200" height="16" rx="8"/>
      <rect class="t-linea" x="-164" y="10" width="290" height="16" rx="8"/>
      <g class="t-boton"><rect x="-164" y="50" width="200" height="62" rx="31"/><text x="-64" y="92" text-anchor="middle">${o.boton || 'Aprobar'}</text></g>
      <g class="t-sello" transform="translate(92 0) rotate(-12)"><rect x="-96" y="-34" width="192" height="68" rx="14"/><text x="0" y="13" text-anchor="middle">${o.sello || 'Aprobado'}</text></g>
    </g>`;
  }
  const cursor = (x, y) => `<g class="cursor" transform="translate(${x} ${y})"><path d="M0 0 L0 44 L11 33 L19 52 L27 48 L19 30 L34 30 Z"/></g>`;

  /* Iconos del menú (caja de 120×120). */
  const MENU = {
    agente: `<g class="mi"><circle class="mi-acc" cx="60" cy="60" r="18"/><circle class="mi-l" cx="60" cy="60" r="40"/>
      <circle class="mi-f" cx="60" cy="20" r="9"/><circle class="mi-f" cx="100" cy="60" r="9"/><circle class="mi-f" cx="60" cy="100" r="9"/><circle class="mi-f" cx="20" cy="60" r="9"/></g>`,
    problema: `<g class="mi"><path class="mi-l" d="M10 20 h56 a8 8 0 0 1 8 8 v26 a8 8 0 0 1 -8 8 h-30 l-10 12 v-12 h-16 a8 8 0 0 1 -8 -8 v-26 a8 8 0 0 1 8 -8z"/>
      <path class="mi-f" d="M22 50 l8 -14 l8 14z M44 36 h14 v14 h-14z"/>
      <path class="mi-l" d="M54 56 h56 a8 8 0 0 1 8 8 v26 a8 8 0 0 1 -8 8 h-16 v12 l-10 -12 h-30 a8 8 0 0 1 -8 -8 v-26 a8 8 0 0 1 8 -8z"/>
      <path class="mi-l2" d="M66 82 q6 -10 12 0 t12 0 t12 0"/></g>`,
    idea: `<g class="mi"><circle class="mi-f" cx="18" cy="96" r="12"/><circle class="mi-f" cx="102" cy="96" r="12"/><path class="mi-l" d="M18 84 Q60 36 102 84"/>
      <rect class="mi-acc" x="30" y="14" width="60" height="38" rx="12"/><circle class="mi-k" cx="46" cy="33" r="5"/><circle class="mi-k" cx="60" cy="33" r="5"/><circle class="mi-k" cx="74" cy="33" r="5"/></g>`,
    caso: `<g class="mi"><rect class="mi-l" x="8" y="26" width="104" height="70" rx="10"/>
      ${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5].map(c => `<circle class="${c < 3 ? 'mi-acc' : 'mi-f'}" cx="${24 + c * 14.5}" cy="${42 + r * 13}" r="4.5"/>`).join('')).join('')}</g>`,
    laboratorio: `<g class="mi"><rect class="mi-f" x="20" y="98" width="50" height="12" rx="4"/><rect class="mi-l" x="36" y="60" width="16" height="40" rx="8"/>
      <rect class="mi-l" x="36" y="44" width="62" height="16" rx="8" transform="rotate(-22 44 52)"/><circle class="mi-acc" cx="44" cy="58" r="9"/><path class="mi-l" d="M92 22 v14 M84 36 h16 M86 36 v12 M98 36 v12"/></g>`,
    seguridad: `<g class="mi"><path class="mi-l" d="M60 10 L100 24 V56 Q100 92 60 110 Q20 92 20 56 V24 Z"/><path class="mi-acc-l" d="M40 60 l14 14 l28 -30"/></g>`,
    accenture: `<g class="mi"><rect class="mi-f" x="12" y="50" width="18" height="58" rx="5"/><rect class="mi-f" x="38" y="34" width="18" height="74" rx="5"/>
      <rect class="mi-acc" x="64" y="20" width="18" height="88" rx="5"/><rect class="mi-f" x="90" y="42" width="18" height="66" rx="5"/></g>`,
    experimentos: `<g class="mi"><rect class="mi-l" x="12" y="10" width="66" height="88" rx="10"/>
      <rect class="mi-f" x="26" y="28" width="38" height="8" rx="4"/><rect class="mi-f" x="26" y="46" width="38" height="8" rx="4"/><rect class="mi-f" x="26" y="64" width="22" height="8" rx="4"/>
      <circle class="mi-acc" cx="88" cy="88" r="25"/><path d="M79 97 L97 79 M84 79 H97 V92" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    contacto: `<g class="mi"><path class="mi-l" d="M14 20 h92 a10 10 0 0 1 10 10 v50 a10 10 0 0 1 -10 10 h-50 l-20 18 v-18 h-22 a10 10 0 0 1 -10 -10 v-50 a10 10 0 0 1 10 -10z"/>
      <text class="mi-txt" x="60" y="72" text-anchor="middle">?</text></g>`
  };

  /* Matraz pequeño (postal de Accenture: de un laboratorio a muchos). */
  const matraz = (x, y) => `<g class="lab-ico" transform="translate(${x} ${y})"><rect class="li-f" x="-46" y="-46" width="92" height="92" rx="20"/>
    <path class="li-l" d="M-10 -26 h20 M-6 -26 v18 l-18 30 a6 6 0 0 0 5 9 h38 a6 6 0 0 0 5 -9 l-18 -30 v-18"/><path class="li-liq" d="M-17 12 h34 l6 10 a4 4 0 0 1 -3 6 h-40 a4 4 0 0 1 -3 -6z"/></g>`;

  function maquina(tipo, x, y, s, extra) {
    return `<g class="slot ${extra || ''}" transform="translate(${x} ${y}) scale(${s || 1})">${M[tipo]()}</g>`;
  }

  window.ICO = { M, maquina, bocadillo, nucleo, persona, tarjeta, cursor, MENU, matraz };
})();
