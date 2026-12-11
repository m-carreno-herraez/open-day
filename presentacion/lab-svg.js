/* Escena del laboratorio (SVG), extraída de «Laboratorio autónomo.html».
   El agente está recoloreado al morado. Generado automáticamente: no editar a mano. */
window.LAB_SVG = {
back: `<svg id="lab" viewBox="0 0 1600 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
  <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f6"/><stop offset="1" stop-color="#dbe1e8"/></linearGradient>
  <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c2c9d2"/><stop offset="1" stop-color="#9ea7b3"/></linearGradient>
  <linearGradient id="gWhite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e1e6ec"/></linearGradient>
  <linearGradient id="gWhiteSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef2f6"/><stop offset=".12" stop-color="#ffffff"/><stop offset=".85" stop-color="#f5f7fa"/><stop offset="1" stop-color="#d6dce4"/></linearGradient>
  <linearGradient id="gSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".5" stop-color="#c3cad3"/><stop offset="1" stop-color="#e4e8ed"/></linearGradient>
  <linearGradient id="gSteelH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3cad3"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#b6bec8"/></linearGradient>
  <linearGradient id="gEpoxy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6575"/><stop offset=".2" stop-color="#3b4451"/><stop offset="1" stop-color="#252c36"/></linearGradient>
  <linearGradient id="gScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14263f"/><stop offset="1" stop-color="#0a1627"/></linearGradient>
  <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaf6ff" stop-opacity=".55"/><stop offset=".45" stop-color="#cfe6f5" stop-opacity=".14"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".56" stop-color="#cfe6f5" stop-opacity=".12"/><stop offset="1" stop-color="#eaf6ff" stop-opacity=".35"/></linearGradient>
  <linearGradient id="gLink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#eef1f5"/><stop offset="1" stop-color="#b3bcc8"/></linearGradient>
  <linearGradient id="gCol" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d1db"/><stop offset=".4" stop-color="#ffffff"/><stop offset="1" stop-color="#aeb8c4"/></linearGradient>
  <radialGradient id="gJoint" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b4bec9"/></radialGradient>
  <radialGradient id="gShadow"><stop offset="0" stop-color="#0d1520" stop-opacity=".32"/><stop offset="1" stop-color="#0d1520" stop-opacity="0"/></radialGradient>
  <linearGradient id="gCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
  <linearGradient id="gBottle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".35" stop-color="#e3edf5" stop-opacity=".45"/><stop offset="1" stop-color="#c3d2df" stop-opacity=".85"/></linearGradient>
  <linearGradient id="gTube" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".3" stop-color="#eef5fa" stop-opacity=".5"/><stop offset="1" stop-color="#c7d5e1" stop-opacity=".9"/></linearGradient>
  <linearGradient id="gWin" x1="0" y1="0" x2="1" y2=".7">
    <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".2" stop-color="#fff" stop-opacity="0"/><stop offset=".21" stop-color="#fff" stop-opacity=".12"/>
    <stop offset=".28" stop-color="#fff" stop-opacity=".03"/><stop offset=".29" stop-color="#fff" stop-opacity="0"/><stop offset=".64" stop-color="#fff" stop-opacity="0"/>
    <stop offset=".65" stop-color="#fff" stop-opacity=".07"/><stop offset=".69" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>
  <filter id="glow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="soft" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#1b2533" flood-opacity=".16"/></filter>
  <filter id="dof" x="-2%" y="-10%" width="104%" height="120%"><feGaussianBlur stdDeviation="1.7"/></filter>
<symbol id="symHplc" viewBox="0 0 70 140">
  <rect x="5" y="4" width="16" height="22" rx="3" fill="url(#gBottle)" stroke="#aab6c3" stroke-width=".7"/><rect x="7" y="0" width="10" height="5" rx="1" fill="#2f6fd0"/>
  <rect x="27" y="4" width="16" height="22" rx="3" fill="url(#gBottle)" stroke="#aab6c3" stroke-width=".7"/><rect x="29" y="0" width="10" height="5" rx="1" fill="#e04b4b"/>
  <rect x="49" y="4" width="16" height="22" rx="3" fill="url(#gBottle)" stroke="#aab6c3" stroke-width=".7"/><rect x="51" y="0" width="10" height="5" rx="1" fill="#f2b21b"/>
  <rect x="0" y="26" width="70" height="5" rx="1" fill="#d2d9e1"/>
  <rect x="0" y="31" width="70" height="30" rx="3" fill="url(#gWhite)" stroke="#bcc6d1" stroke-width=".8"/><rect x="0" y="31" width="9" height="30" fill="#dde3ea"/><circle cx="4.5" cy="37" r="1.6" fill="#3ee0a8"/>
  <rect x="0" y="61" width="70" height="38" rx="3" fill="url(#gWhite)" stroke="#bcc6d1" stroke-width=".8"/><rect x="0" y="61" width="9" height="38" fill="#dde3ea"/><rect x="14" y="67" width="50" height="22" rx="2" fill="#1b2738"/><rect x="18" y="76" width="42" height="4" rx="2" fill="url(#gSteel)"/>
  <rect x="0" y="99" width="70" height="41" rx="3" fill="url(#gWhite)" stroke="#bcc6d1" stroke-width=".8"/><rect x="0" y="99" width="9" height="41" fill="#dde3ea"/><rect x="14" y="106" width="30" height="9" rx="1.5" fill="#12233a"/><circle cx="58" cy="118" r="4" fill="url(#gJoint)" stroke="#9aa6b4" stroke-width=".7"/>
</symbol>
<clipPath id="chromClip"><rect id="chromClipR" x="1282" y="478" width="0" height="82"/></clipPath>
  <clipPath id="tubeIn"><path d="M-4 1 H4 V33.5 L0 38.6 L-4 33.5 Z"/></clipPath>
  <clipPath id="vialIn"><rect x="-3" y="6" width="6" height="15" rx="1"/></clipPath>
</defs>

<!-- Sala -->
<rect width="1600" height="1080" fill="url(#gWall)"/>
<rect width="1600" height="54" fill="#dfe5ec"/><rect y="52" width="1600" height="4" fill="#cbd3dd"/>
<rect x="150" y="54" width="140" height="5" rx="2" fill="#ffffff"/><rect x="460" y="54" width="140" height="5" rx="2" fill="#ffffff"/>
<rect x="1010" y="54" width="140" height="5" rx="2" fill="#ffffff"/><rect x="1330" y="54" width="140" height="5" rx="2" fill="#ffffff"/>
<g opacity=".3"><polygon points="150,58 290,58 400,640 40,640" fill="url(#gCone)"/><polygon points="460,58 600,58 710,640 350,640" fill="url(#gCone)"/><polygon points="1010,58 1150,58 1260,640 900,640" fill="url(#gCone)"/><polygon points="1330,58 1470,58 1580,640 1220,640" fill="url(#gCone)"/></g>
<g id="farRoom" class="dev" data-dev="micro">
<rect x="480" y="86" width="770" height="250" fill="#e4eaf0"/>
<rect x="500" y="92" width="70" height="3" fill="#ffffff"/>
<rect x="620" y="92" width="70" height="3" fill="#ffffff"/>
<rect x="740" y="92" width="70" height="3" fill="#ffffff"/>
<rect x="860" y="92" width="70" height="3" fill="#ffffff"/>
<rect x="980" y="92" width="70" height="3" fill="#ffffff"/>
<rect x="1100" y="92" width="70" height="3" fill="#ffffff"/>
<rect x="1220" y="92" width="70" height="3" fill="#ffffff"/>
<rect x="480" y="266" width="770" height="5" fill="#b7c1cd"/><rect x="480" y="271" width="770" height="65" fill="#d5dce4"/>
<g fill="#c4cdd8">
<rect x="498" y="228" width="40" height="38" rx="3"/>
<rect x="546" y="236" width="30" height="30" rx="3"/>
<rect x="602" y="198" width="30" height="68" rx="3"/>
<rect x="636" y="198" width="30" height="68" rx="3"/>
<rect x="670" y="198" width="30" height="68" rx="3"/>
<rect x="712" y="222" width="42" height="30" rx="3"/>
<rect x="790" y="150" width="120" height="116" rx="3"/>
<rect x="930" y="232" width="46" height="34" rx="3"/>
<rect x="986" y="226" width="30" height="40" rx="3"/>
<rect x="1150" y="216" width="52" height="50" rx="3"/>
<rect x="1212" y="236" width="30" height="30" rx="3"/>
</g><rect x="798" y="160" width="104" height="70" fill="#dbe3eb"/>
<circle cx="1040" cy="204" r="9" fill="#c9d1da"/><path d="M1025 220 Q1040 213 1055 220 L1060 268 L1020 268 Z" fill="#f2f5f8" stroke="#ccd4dd"/><rect x="1032" y="196" width="16" height="6" rx="3" fill="#9fb4d6"/>
<circle cx="1110" cy="204" r="9" fill="#c9d1da"/><path d="M1095 220 Q1110 213 1125 220 L1130 268 L1090 268 Z" fill="#f2f5f8" stroke="#ccd4dd"/><rect x="1102" y="196" width="16" height="6" rx="3" fill="#9fb4d6"/>
<rect x="480" y="86" width="770" height="250" fill="#eaf0f5" opacity=".38"/>
<rect x="477" y="86" width="6" height="250" fill="url(#gSteelH)"/>
<rect x="587" y="86" width="6" height="250" fill="url(#gSteelH)"/>
<rect x="697" y="86" width="6" height="250" fill="url(#gSteelH)"/>
<rect x="807" y="86" width="6" height="250" fill="url(#gSteelH)"/>
<rect x="917" y="86" width="6" height="250" fill="url(#gSteelH)"/>
<rect x="1027" y="86" width="6" height="250" fill="url(#gSteelH)"/>
<rect x="1137" y="86" width="6" height="250" fill="url(#gSteelH)"/>
<rect x="1247" y="86" width="6" height="250" fill="url(#gSteelH)"/>
<rect x="477" y="82" width="776" height="6" fill="url(#gSteel)"/><rect x="477" y="334" width="776" height="6" fill="url(#gSteel)"/>
<rect x="480" y="86" width="770" height="250" fill="url(#gGlass)" opacity=".7" pointer-events="none"/></g>
<g id="d-estabilidad" class="dev" data-dev="estabilidad">
<rect x="8" y="120" width="218" height="820" fill="url(#gWhiteSide)" stroke="#bcc6d1"/>
<line x1="117" y1="120" x2="117" y2="940" stroke="#c6cfd9" stroke-width="2"/>
<rect x="20" y="130" width="56" height="26" rx="2" fill="#0f1d30"/>
<text x="48" y="141" class="lcd ok" text-anchor="middle">25,0 °C</text><text x="48" y="151" class="lcd" style="font-size:7px" text-anchor="middle">60 % HR</text>
<circle cx="94" cy="143" r="3" fill="#3ee0a8"/>
<rect x="16" y="166" width="92" height="540" rx="3" fill="#1b2738"/><rect x="19" y="169" width="86" height="3" fill="#dff3ff" opacity=".8"/>
<rect x="18" y="236" width="88" height="3" fill="#8da0b5"/>
<rect x="21" y="220" width="18" height="16" rx="1.5" fill="#dfe7ef"/><rect x="23" y="223" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="42" y="220" width="22" height="16" rx="1.5" fill="#eef2f6"/><rect x="44" y="223" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="67" y="220" width="22" height="16" rx="1.5" fill="#f4f6f8"/><rect x="69" y="223" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="18" y="306" width="88" height="3" fill="#8da0b5"/>
<rect x="21" y="290" width="22" height="16" rx="1.5" fill="#eef2f6"/><rect x="23" y="293" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="46" y="284" width="14" height="22" rx="1.5" fill="#dfe7ef"/><rect x="48" y="287" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="63" y="290" width="14" height="16" rx="1.5" fill="#eef2f6"/><rect x="65" y="293" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="80" y="284" width="22" height="22" rx="1.5" fill="#eef2f6"/><rect x="82" y="287" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="18" y="376" width="88" height="3" fill="#8da0b5"/>
<rect x="21" y="360" width="22" height="16" rx="1.5" fill="#e6ecf2"/><rect x="23" y="363" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="46" y="348" width="22" height="28" rx="1.5" fill="#cfe0f5"/><rect x="48" y="351" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="71" y="348" width="14" height="28" rx="1.5" fill="#cfe0f5"/><rect x="73" y="351" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="18" y="446" width="88" height="3" fill="#8da0b5"/>
<rect x="21" y="430" width="14" height="16" rx="1.5" fill="#cfe0f5"/><rect x="23" y="433" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="38" y="424" width="14" height="22" rx="1.5" fill="#dfe7ef"/><rect x="40" y="427" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="55" y="418" width="14" height="28" rx="1.5" fill="#eef2f6"/><rect x="57" y="421" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="72" y="424" width="22" height="22" rx="1.5" fill="#cfe0f5"/><rect x="74" y="427" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="18" y="516" width="88" height="3" fill="#8da0b5"/>
<rect x="21" y="500" width="22" height="16" rx="1.5" fill="#eef2f6"/><rect x="23" y="503" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="46" y="488" width="22" height="28" rx="1.5" fill="#e6ecf2"/><rect x="48" y="491" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="71" y="500" width="18" height="16" rx="1.5" fill="#cfe0f5"/><rect x="73" y="503" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="18" y="586" width="88" height="3" fill="#8da0b5"/>
<rect x="21" y="570" width="22" height="16" rx="1.5" fill="#cfe0f5"/><rect x="23" y="573" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="46" y="564" width="14" height="22" rx="1.5" fill="#cfe0f5"/><rect x="48" y="567" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="63" y="564" width="18" height="22" rx="1.5" fill="#dfe7ef"/><rect x="65" y="567" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="18" y="656" width="88" height="3" fill="#8da0b5"/>
<rect x="21" y="634" width="18" height="22" rx="1.5" fill="#e6ecf2"/><rect x="23" y="637" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="42" y="628" width="14" height="28" rx="1.5" fill="#e6ecf2"/><rect x="44" y="631" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="59" y="628" width="14" height="28" rx="1.5" fill="#f4f6f8"/><rect x="61" y="631" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="76" y="634" width="22" height="22" rx="1.5" fill="#f4f6f8"/><rect x="78" y="637" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="16" y="166" width="92" height="540" rx="3" fill="url(#gGlass)"/>
<rect x="98" y="380" width="5" height="90" rx="2.5" fill="url(#gSteelH)"/>
<rect x="16" y="716" width="92" height="214" rx="3" fill="#e3e8ee"/>
<line x1="26" y1="736" x2="98" y2="736" stroke="#c9d1db" stroke-width="2"/>
<line x1="26" y1="746" x2="98" y2="746" stroke="#c9d1db" stroke-width="2"/>
<line x1="26" y1="756" x2="98" y2="756" stroke="#c9d1db" stroke-width="2"/>
<line x1="26" y1="766" x2="98" y2="766" stroke="#c9d1db" stroke-width="2"/>
<line x1="26" y1="776" x2="98" y2="776" stroke="#c9d1db" stroke-width="2"/>
<line x1="26" y1="786" x2="98" y2="786" stroke="#c9d1db" stroke-width="2"/>
<line x1="26" y1="796" x2="98" y2="796" stroke="#c9d1db" stroke-width="2"/>
<rect x="129" y="130" width="56" height="26" rx="2" fill="#0f1d30"/>
<text x="157" y="141" class="lcd ok" text-anchor="middle">25,0 °C</text><text x="157" y="151" class="lcd" style="font-size:7px" text-anchor="middle">60 % HR</text>
<circle cx="203" cy="143" r="3" fill="#3ee0a8"/>
<rect x="125" y="166" width="92" height="540" rx="3" fill="#1b2738"/><rect x="128" y="169" width="86" height="3" fill="#dff3ff" opacity=".8"/>
<rect x="127" y="236" width="88" height="3" fill="#8da0b5"/>
<rect x="130" y="214" width="22" height="22" rx="1.5" fill="#f4f6f8"/><rect x="132" y="217" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="155" y="220" width="22" height="16" rx="1.5" fill="#eef2f6"/><rect x="157" y="223" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="180" y="214" width="22" height="22" rx="1.5" fill="#e6ecf2"/><rect x="182" y="217" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="127" y="306" width="88" height="3" fill="#8da0b5"/>
<rect x="130" y="290" width="18" height="16" rx="1.5" fill="#dfe7ef"/><rect x="132" y="293" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="151" y="290" width="18" height="16" rx="1.5" fill="#eef2f6"/><rect x="153" y="293" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="172" y="278" width="22" height="28" rx="1.5" fill="#f4f6f8"/><rect x="174" y="281" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="127" y="376" width="88" height="3" fill="#8da0b5"/>
<rect x="130" y="348" width="18" height="28" rx="1.5" fill="#dfe7ef"/><rect x="132" y="351" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="151" y="354" width="22" height="22" rx="1.5" fill="#eef2f6"/><rect x="153" y="357" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="176" y="354" width="14" height="22" rx="1.5" fill="#dfe7ef"/><rect x="178" y="357" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="127" y="446" width="88" height="3" fill="#8da0b5"/>
<rect x="130" y="430" width="14" height="16" rx="1.5" fill="#f4f6f8"/><rect x="132" y="433" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="147" y="418" width="22" height="28" rx="1.5" fill="#dfe7ef"/><rect x="149" y="421" width="18" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="172" y="418" width="18" height="28" rx="1.5" fill="#dfe7ef"/><rect x="174" y="421" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="127" y="516" width="88" height="3" fill="#8da0b5"/>
<rect x="130" y="494" width="14" height="22" rx="1.5" fill="#f4f6f8"/><rect x="132" y="497" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="147" y="488" width="14" height="28" rx="1.5" fill="#eef2f6"/><rect x="149" y="491" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="164" y="500" width="18" height="16" rx="1.5" fill="#e6ecf2"/><rect x="166" y="503" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="185" y="500" width="18" height="16" rx="1.5" fill="#e6ecf2"/><rect x="187" y="503" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="127" y="586" width="88" height="3" fill="#8da0b5"/>
<rect x="130" y="564" width="18" height="22" rx="1.5" fill="#dfe7ef"/><rect x="132" y="567" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="151" y="570" width="14" height="16" rx="1.5" fill="#dfe7ef"/><rect x="153" y="573" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="168" y="558" width="18" height="28" rx="1.5" fill="#f4f6f8"/><rect x="170" y="561" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="189" y="564" width="14" height="22" rx="1.5" fill="#cfe0f5"/><rect x="191" y="567" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="127" y="656" width="88" height="3" fill="#8da0b5"/>
<rect x="130" y="628" width="18" height="28" rx="1.5" fill="#dfe7ef"/><rect x="132" y="631" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="151" y="628" width="18" height="28" rx="1.5" fill="#dfe7ef"/><rect x="153" y="631" width="14" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="172" y="640" width="14" height="16" rx="1.5" fill="#eef2f6"/><rect x="174" y="643" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="189" y="640" width="14" height="16" rx="1.5" fill="#e6ecf2"/><rect x="191" y="643" width="10" height="3" fill="#3a7bd5" opacity=".6"/>
<rect x="125" y="166" width="92" height="540" rx="3" fill="url(#gGlass)"/>
<rect x="207" y="380" width="5" height="90" rx="2.5" fill="url(#gSteelH)"/>
<rect x="125" y="716" width="92" height="214" rx="3" fill="#e3e8ee"/>
<line x1="135" y1="736" x2="207" y2="736" stroke="#c9d1db" stroke-width="2"/>
<line x1="135" y1="746" x2="207" y2="746" stroke="#c9d1db" stroke-width="2"/>
<line x1="135" y1="756" x2="207" y2="756" stroke="#c9d1db" stroke-width="2"/>
<line x1="135" y1="766" x2="207" y2="766" stroke="#c9d1db" stroke-width="2"/>
<line x1="135" y1="776" x2="207" y2="776" stroke="#c9d1db" stroke-width="2"/>
<line x1="135" y1="786" x2="207" y2="786" stroke="#c9d1db" stroke-width="2"/>
<line x1="135" y1="796" x2="207" y2="796" stroke="#c9d1db" stroke-width="2"/>
</g>
<g id="d-campana" class="dev" data-dev="campana">
<rect x="234" y="104" width="236" height="484" fill="url(#gWhiteSide)" stroke="#bcc6d1"/>
<rect x="234" y="104" width="236" height="44" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="248" y="116" width="58" height="18" rx="2" fill="#12233a"/><text x="277" y="128.5" class="lcd ok" text-anchor="middle">0,50 m/s</text>
<circle cx="452" cy="125" r="3" fill="#3ee0a8"/>
<rect x="250" y="156" width="204" height="300" fill="#e9eef3"/>
<rect x="250" y="156" width="204" height="6" fill="#ffffff"/>
<rect x="250" y="430" width="204" height="26" fill="#cfd7e0"/>
<rect x="268" y="396" width="16" height="34" rx="3" fill="url(#gBottle)" stroke="#aab6c3"/><rect x="271" y="410" width="10" height="18" fill="#f6d9b0"/>
<path d="M300 430 L306 404 L306 392 L316 392 L316 404 L322 430 Z" fill="url(#gBottle)" stroke="#aab6c3"/>
<rect x="338" y="404" width="24" height="26" rx="2" fill="url(#gBottle)" stroke="#aab6c3"/><rect x="340" y="414" width="20" height="14" fill="#cfe7f6"/>
<rect x="380" y="380" width="12" height="50" rx="3" fill="url(#gBottle)" stroke="#aab6c3"/><rect x="398" y="408" width="34" height="22" rx="2" fill="#3a7bd5"/>
<rect x="248" y="156" width="208" height="200" fill="url(#gGlass)" stroke="#9fb2c4"/>
<rect x="248" y="350" width="208" height="8" rx="2" fill="url(#gSteel)"/>
<rect x="234" y="456" width="236" height="132" fill="url(#gWhite)" stroke="#bcc6d1"/>
</g>
<g id="backBench">
<rect x="470" y="464" width="1104" height="10" fill="#6f7a89"/>
<rect x="470" y="474" width="1104" height="114" fill="#e2e7ed"/>
<rect x="474" y="480" width="130" height="104" rx="2" fill="url(#gWhite)" stroke="#d0d7df"/><rect x="524" y="492" width="30" height="4" rx="2" fill="url(#gSteel)"/>
<rect x="612" y="480" width="130" height="104" rx="2" fill="url(#gWhite)" stroke="#d0d7df"/><rect x="662" y="492" width="30" height="4" rx="2" fill="url(#gSteel)"/>
<rect x="750" y="480" width="130" height="104" rx="2" fill="url(#gWhite)" stroke="#d0d7df"/><rect x="800" y="492" width="30" height="4" rx="2" fill="url(#gSteel)"/>
<rect x="888" y="480" width="130" height="104" rx="2" fill="url(#gWhite)" stroke="#d0d7df"/><rect x="938" y="492" width="30" height="4" rx="2" fill="url(#gSteel)"/>
<rect x="1026" y="480" width="130" height="104" rx="2" fill="url(#gWhite)" stroke="#d0d7df"/><rect x="1076" y="492" width="30" height="4" rx="2" fill="url(#gSteel)"/>
<rect x="1164" y="480" width="130" height="104" rx="2" fill="url(#gWhite)" stroke="#d0d7df"/><rect x="1214" y="492" width="30" height="4" rx="2" fill="url(#gSteel)"/>
<rect x="1302" y="480" width="130" height="104" rx="2" fill="url(#gWhite)" stroke="#d0d7df"/><rect x="1352" y="492" width="30" height="4" rx="2" fill="url(#gSteel)"/>
<rect x="1440" y="480" width="130" height="104" rx="2" fill="url(#gWhite)" stroke="#d0d7df"/><rect x="1490" y="492" width="30" height="4" rx="2" fill="url(#gSteel)"/>
</g>
<g id="d-hplcB" class="dev" data-dev="hplcB">
<use href="#symHplc" x="496" y="326" width="70" height="140"/>
<use href="#symHplc" x="572" y="326" width="70" height="140"/>
<use href="#symHplc" x="648" y="326" width="70" height="140"/>
</g>
<g id="d-uvvis" class="dev" data-dev="uvvis">
<rect x="786" y="420" width="112" height="44" rx="7" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="792" y="412" width="70" height="12" rx="5" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="800" y="432" width="40" height="14" rx="2" fill="#12233a"/><text x="836" y="442" class="lcd" text-anchor="end">0,412</text>
<circle cx="880" cy="440" r="3" fill="#3ee0a8"/></g>
<g id="d-disolutorB" class="dev" data-dev="disolutor">
<rect x="912" y="394" width="126" height="64" rx="5" fill="#cfe9f7" opacity=".55" stroke="#aab9c7"/>
<rect x="908" y="456" width="148" height="10" rx="3" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="1040" y="350" width="14" height="108" fill="url(#gSteelH)"/>
<rect x="908" y="348" width="148" height="22" rx="5" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="918" y="353" width="34" height="11" rx="2" fill="#12233a"/><text x="949" y="361.5" class="lcd" style="font-size:7px" text-anchor="end">37,0 °C</text>
<path d="M919 398 V438 Q919 452 930 452 Q941 452 941 438 V398 Z" fill="url(#gTube)" stroke="#9fb0c2" stroke-width=".8"/><rect x="920" y="418" width="20" height="28" fill="#f2f5f8" opacity=".7"/><line x1="930" y1="370" x2="930" y2="440" stroke="#8794a5" stroke-width="2"/><rect x="924" y="438" width="12" height="4" rx="1" fill="#8794a5"/>
<path d="M949 398 V438 Q949 452 960 452 Q971 452 971 438 V398 Z" fill="url(#gTube)" stroke="#9fb0c2" stroke-width=".8"/><rect x="950" y="418" width="20" height="28" fill="#f2f5f8" opacity=".7"/><line x1="960" y1="370" x2="960" y2="440" stroke="#8794a5" stroke-width="2"/><rect x="954" y="438" width="12" height="4" rx="1" fill="#8794a5"/>
<path d="M979 398 V438 Q979 452 990 452 Q1001 452 1001 438 V398 Z" fill="url(#gTube)" stroke="#9fb0c2" stroke-width=".8"/><rect x="980" y="418" width="20" height="28" fill="#f2f5f8" opacity=".7"/><line x1="990" y1="370" x2="990" y2="440" stroke="#8794a5" stroke-width="2"/><rect x="984" y="438" width="12" height="4" rx="1" fill="#8794a5"/>
<path d="M1009 398 V438 Q1009 452 1020 452 Q1031 452 1031 438 V398 Z" fill="url(#gTube)" stroke="#9fb0c2" stroke-width=".8"/><rect x="1010" y="418" width="20" height="28" fill="#f2f5f8" opacity=".7"/><line x1="1020" y1="370" x2="1020" y2="440" stroke="#8794a5" stroke-width="2"/><rect x="1014" y="438" width="12" height="4" rx="1" fill="#8794a5"/>
</g>
<g id="d-kf" class="dev" data-dev="kf">
<rect x="1072" y="410" width="66" height="56" rx="5" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="1080" y="418" width="36" height="14" rx="2" fill="#12233a"/><text x="1112" y="428" class="lcd" text-anchor="end">0,21 %</text>
<rect x="1124" y="330" width="7" height="100" rx="2" fill="url(#gTube)" stroke="#9fb0c2" stroke-width=".7"/><rect x="1125.5" y="350" width="4" height="70" fill="#f6d9b0"/>
<rect x="1140" y="436" width="26" height="28" rx="2" fill="url(#gTube)" stroke="#9fb0c2"/><rect x="1142" y="448" width="22" height="14" fill="#f2c94c" opacity=".55"/>
<rect x="1186" y="432" width="52" height="34" rx="5" fill="url(#gWhite)" stroke="#bcc6d1"/><rect x="1192" y="438" width="30" height="12" rx="2" fill="#12233a"/><text x="1219" y="447" class="lcd" text-anchor="end">7,02</text>
</g>
<g id="d-balanzaB" class="dev" data-dev="balanzaB">
<rect x="1282" y="448" width="86" height="18" rx="4" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="1288" y="392" width="74" height="56" fill="url(#gGlass)" stroke="#aebbc8"/>
<rect x="1296" y="453" width="34" height="9" rx="1.5" fill="#12233a"/>
<rect x="1384" y="436" width="78" height="30" rx="4" fill="url(#gWhite)" stroke="#bcc6d1"/><rect x="1392" y="430" width="62" height="8" rx="2" fill="#dfe5ec"/><rect x="1396" y="452" width="54" height="4" rx="1" fill="#2b3442"/>
<rect x="1480" y="460" width="82" height="6" rx="2" fill="#3a4350"/><path d="M1486 460 L1490 414 H1556 L1558 460 Z" fill="#1d2633"/><rect x="1494" y="420" width="58" height="34" fill="#20406e"/>
</g>
<g transform="translate(1430 384)">
  <circle r="22" fill="#ffffff" stroke="#9aa6b4" stroke-width="3.5"/>
  <g stroke="#56637a" stroke-width="1.4"><line y1="-18" y2="-15"/><line y1="18" y2="15"/><line x1="-18" x2="-15"/><line x1="18" x2="15"/></g>
  <line id="clockH" y2="-10" stroke="#26364d" stroke-width="2.6" stroke-linecap="round"/>
  <line id="clockM" y2="-15" stroke="#26364d" stroke-width="1.8" stroke-linecap="round"/>
  <line id="clockS" y2="-17" stroke="#e23e4c" stroke-width="1" stroke-linecap="round"/>
  <circle r="1.8" fill="#26364d"/>
</g>
<!-- LIMS -->
<g id="d-lims" class="dev" data-dev="lims" transform="translate(-20 0)">
  <rect class="halo" x="1280" y="160" width="280" height="180" rx="12"/>
  <rect x="1286" y="166" width="268" height="168" rx="8" fill="#1d2633" filter="url(#soft)"/>
  <rect x="1294" y="174" width="252" height="152" rx="3" fill="url(#gScreen)"/>
  <rect x="1294" y="174" width="252" height="22" fill="#1f3b66"/>
  <text class="scr h" x="1304" y="189">LIMS: órdenes de trabajo</text>
  <circle class="led" id="led-lims" cx="1536" cy="185" r="3"/>
  <rect id="limsRow" x="1296" y="202" width="248" height="20" rx="2" fill="#A100FF" opacity=".22"/>
  <text class="scr h" x="1304" y="215">PCM-26-041</text><text class="scr dim" x="1372" y="215">Paracetamol 500 mg</text><text id="limsSt" class="scr st-wait" x="1538" y="215" text-anchor="end">Pendiente</text>
  <text class="scr" x="1304" y="241">IBU-26-118</text><text class="scr dim" x="1366" y="241">Ibuprofeno 400 mg</text><text class="scr st-ok" x="1538" y="241" text-anchor="end">Aprobado</text>
  <text class="scr" x="1304" y="267">AMX-26-077</text><text class="scr dim" x="1366" y="267">Amoxicilina 500 mg</text><text class="scr st-ok" x="1538" y="267" text-anchor="end">Aprobado</text>
  <text class="scr" x="1304" y="293">OMP-26-203</text><text class="scr dim" x="1366" y="293">Omeprazol 20 mg</text><text class="scr st-wait" x="1538" y="293" text-anchor="end">En cola</text>
  <line x1="1296" y1="228" x2="1544" y2="228" stroke="#22395a"/><line x1="1296" y1="254" x2="1544" y2="254" stroke="#22395a"/><line x1="1296" y1="280" x2="1544" y2="280" stroke="#22395a"/>
</g>

<rect y="848" width="1600" height="12" fill="#cfd6df"/><rect y="860" width="1600" height="90" fill="url(#gFloor)"/>
<!-- Mesa de trabajo -->
<rect x="230" y="590" width="1340" height="50" fill="#d6dce4"/>
<rect x="230" y="586" width="1340" height="6" fill="#c3cbd5"/>
<g fill="#f4f6f9" stroke="#c7cfd9"><rect x="300" y="602" width="20" height="13" rx="2"/><rect x="560" y="602" width="20" height="13" rx="2"/><rect x="880" y="602" width="20" height="13" rx="2"/><rect x="1240" y="602" width="20" height="13" rx="2"/><rect x="1470" y="602" width="20" height="13" rx="2"/></g>
<rect x="236" y="652" width="1328" height="196" fill="#e6eaef"/>
<g fill="url(#gWhite)" stroke="#cfd6df">
  <rect x="242" y="658" width="160" height="46" rx="3"/><rect x="242" y="708" width="160" height="132" rx="3"/>
  <rect x="408" y="658" width="160" height="46" rx="3"/><rect x="408" y="708" width="160" height="132" rx="3"/>
  <rect x="574" y="658" width="160" height="46" rx="3"/><rect x="574" y="708" width="160" height="132" rx="3"/>
  <rect x="740" y="658" width="160" height="46" rx="3"/><rect x="740" y="708" width="160" height="132" rx="3"/>
  <rect x="906" y="658" width="160" height="46" rx="3"/><rect x="906" y="708" width="160" height="132" rx="3"/>
  <rect x="1072" y="658" width="160" height="46" rx="3"/><rect x="1072" y="708" width="160" height="132" rx="3"/>
  <rect x="1238" y="658" width="160" height="46" rx="3"/><rect x="1238" y="708" width="160" height="132" rx="3"/>
  <rect x="1404" y="658" width="154" height="46" rx="3"/><rect x="1404" y="708" width="154" height="132" rx="3"/>
</g>
<g fill="url(#gSteel)">
  <rect x="307" y="676" width="30" height="5" rx="2.5"/><rect x="473" y="676" width="30" height="5" rx="2.5"/><rect x="639" y="676" width="30" height="5" rx="2.5"/><rect x="805" y="676" width="30" height="5" rx="2.5"/>
  <rect x="971" y="676" width="30" height="5" rx="2.5"/><rect x="1137" y="676" width="30" height="5" rx="2.5"/><rect x="1303" y="676" width="30" height="5" rx="2.5"/><rect x="1466" y="676" width="30" height="5" rx="2.5"/>
  <rect x="386" y="726" width="5" height="34" rx="2.5"/><rect x="552" y="726" width="5" height="34" rx="2.5"/><rect x="718" y="726" width="5" height="34" rx="2.5"/><rect x="884" y="726" width="5" height="34" rx="2.5"/>
  <rect x="1050" y="726" width="5" height="34" rx="2.5"/><rect x="1216" y="726" width="5" height="34" rx="2.5"/><rect x="1382" y="726" width="5" height="34" rx="2.5"/><rect x="1542" y="726" width="5" height="34" rx="2.5"/>
</g>
<rect x="236" y="840" width="1328" height="10" fill="#b9c2cc"/>

<rect x="226" y="640" width="1348" height="14" rx="2" fill="url(#gEpoxy)"/>
<rect x="226" y="640" width="1348" height="1.5" fill="#7a8595"/>
<rect x="226" y="654" width="1348" height="6" fill="#000" opacity=".08"/>
<g fill="url(#gShadow)">
  <ellipse cx="298" cy="641" rx="58" ry="4"/><ellipse cx="420" cy="641" rx="62" ry="4"/><ellipse cx="630" cy="641" rx="146" ry="4"/>
  <ellipse cx="838" cy="641" rx="56" ry="4"/><ellipse cx="970" cy="641" rx="74" ry="4"/><ellipse cx="1160" cy="641" rx="110" ry="4"/><ellipse cx="1340" cy="641" rx="50" ry="3"/>
</g>

<!-- Conexiones del agente -->
<g id="cables">
  <path id="c-lims" class="cable"/><path id="c-entrada" class="cable"/><path id="c-balanza" class="cable"/><path id="c-pipeteador" class="cable"/>
  <path id="c-ultrasonidos" class="cable"/><path id="c-centrifuga" class="cable"/><path id="c-hplc" class="cable"/><path id="c-brazo" class="cable"/>
</g>

<!-- Agente -->
<g id="d-agente" class="dev" data-dev="agente">
  <rect x="797" y="54" width="6" height="16" fill="url(#gSteelH)"/>
  <rect x="752" y="68" width="96" height="40" rx="20" fill="url(#gWhite)" stroke="#bcc6d1" filter="url(#soft)"/>
  <circle cx="800" cy="88" r="13" fill="#f1e0ff"/>
  <circle id="coreRing" cx="800" cy="88" r="13" fill="none" stroke="#A100FF" stroke-width="2.5" filter="url(#glow)"/>
  <circle cx="800" cy="88" r="5" fill="#A100FF"/>
  <ellipse cx="800" cy="116" rx="34" ry="3" fill="#A100FF" opacity=".14"/>
</g>

<!-- Estación de entrada -->
<g id="d-entrada" class="dev" data-dev="entrada">
  <rect class="halo" x="244" y="492" width="108" height="154" rx="10"/>
  <rect x="250" y="498" width="95" height="142" rx="6" fill="url(#gWhiteSide)" stroke="#bcc6d1"/>
  <rect x="258" y="505" width="62" height="7" rx="3" fill="#dfe5ec"/>
  <circle class="led" id="led-entrada" cx="332" cy="508.5" r="3"/>
  <rect x="260" y="518" width="75" height="68" rx="4" fill="#1b2738"/>
  <g fill="#e9eef3"><rect x="266" y="530" width="4" height="18" rx="1.5"/><rect x="274" y="530" width="4" height="18" rx="1.5"/><rect x="282" y="530" width="4" height="18" rx="1.5"/><rect x="290" y="530" width="4" height="18" rx="1.5"/><rect x="298" y="530" width="4" height="18" rx="1.5"/><rect x="306" y="530" width="4" height="18" rx="1.5"/><rect x="314" y="530" width="4" height="18" rx="1.5"/><rect x="322" y="530" width="4" height="18" rx="1.5"/>
  <rect x="266" y="560" width="4" height="18" rx="1.5"/><rect x="274" y="560" width="4" height="18" rx="1.5"/><rect x="282" y="560" width="4" height="18" rx="1.5"/><rect x="290" y="560" width="4" height="18" rx="1.5"/><rect x="306" y="560" width="4" height="18" rx="1.5"/><rect x="314" y="560" width="4" height="18" rx="1.5"/></g>
  <g fill="#3a7bd5"><rect x="265.5" y="528" width="5" height="3"/><rect x="273.5" y="528" width="5" height="3"/><rect x="289.5" y="528" width="5" height="3"/><rect x="305.5" y="528" width="5" height="3"/><rect x="321.5" y="528" width="5" height="3"/><rect x="273.5" y="558" width="5" height="3"/><rect x="313.5" y="558" width="5" height="3"/></g>
  <g fill="#e04b4b"><rect x="281.5" y="528" width="5" height="3"/><rect x="297.5" y="528" width="5" height="3"/><rect x="313.5" y="528" width="5" height="3"/><rect x="265.5" y="558" width="5" height="3"/><rect x="281.5" y="558" width="5" height="3"/><rect x="289.5" y="558" width="5" height="3"/><rect x="305.5" y="558" width="5" height="3"/></g>
  <rect x="260" y="518" width="75" height="68" rx="4" fill="url(#gGlass)"/>
  <rect x="260" y="594" width="75" height="40" rx="3" fill="#eef2f6" stroke="#d3dae3"/>
  <rect x="282" y="626" width="36" height="4" rx="1.5" fill="#2b3442"/>
  <rect x="320" y="597" width="16" height="11" rx="2" fill="#2b3442"/>
  <rect x="317" y="600" width="4" height="5" rx="1" fill="#ff5d6a" opacity=".7"/>
  <polygon id="laser" points="318,602 304,596 304,612" fill="#ff3b4f" opacity="0"/>
</g>

<!-- Balanza (fondo) -->
<g id="d-balanza" class="dev" data-dev="balanza">
  <rect class="halo" x="358" y="504" width="124" height="142" rx="10"/>
  <rect x="372" y="518" width="96" height="92" fill="#dbe9f3" opacity=".3" stroke="#b5c1cd"/>
  <rect x="365" y="610" width="110" height="30" rx="6" fill="url(#gWhite)" stroke="#bcc6d1"/>
  <rect x="384" y="618" width="56" height="14" rx="2" fill="#12233a"/>
  <text id="balTxt" class="lcd" x="436" y="628" text-anchor="end">0,0000 g</text>
  <circle cx="450" cy="625" r="3" fill="#dfe5ec" stroke="#c3cbd5"/><circle cx="460" cy="625" r="3" fill="#dfe5ec" stroke="#c3cbd5"/>
  <circle class="led" id="led-balanza" cx="374" cy="625" r="2.5"/>
  <rect x="418" y="606" width="4" height="5" fill="#9aa6b4"/>
  <rect x="396" y="603" width="48" height="4" rx="2" fill="url(#gSteel)"/>
  <rect x="413" y="597" width="14" height="7" rx="1.5" fill="#d8dee6" stroke="#b8c2cd"/>
</g>

<!-- Robot de pipeteo -->
<g id="d-pipeteador" class="dev" data-dev="pipeteador">
  <rect class="halo" x="488" y="392" width="284" height="254" rx="12"/>
  <rect x="499" y="426" width="262" height="210" fill="#e8edf2"/>
  <rect x="495" y="400" width="8" height="240" fill="url(#gSteelH)"/><rect x="757" y="400" width="8" height="240" fill="url(#gSteelH)"/>
  <rect x="495" y="398" width="270" height="30" rx="6" fill="url(#gWhite)" stroke="#bcc6d1"/>
  <rect x="505" y="421" width="250" height="3" rx="1.5" fill="#cfd8e2"/>
  <circle class="led" id="led-pipeteador" cx="750" cy="410" r="3"/>
  <rect x="505" y="436" width="250" height="8" rx="3" fill="#5b6779"/><rect x="505" y="436" width="250" height="2" fill="#8794a5"/>
  <rect x="503" y="634" width="254" height="6" fill="#aeb8c4"/>
  <g fill="#eef3f7" stroke="#8796a8" stroke-width=".8">
    <path id="tip0" d="M514.5 604 L519.5 604 L517.6 622 L516.4 622 Z"/><path id="tip1" d="M520.5 604 L525.5 604 L523.6 622 L522.4 622 Z"/>
    <path id="tip2" d="M526.5 604 L531.5 604 L529.6 622 L528.4 622 Z"/><path id="tip3" d="M532.5 604 L537.5 604 L535.6 622 L534.4 622 Z"/>
    <path id="tip4" d="M538.5 604 L543.5 604 L541.6 622 L540.4 622 Z"/><path id="tip5" d="M544.5 604 L549.5 604 L547.6 622 L546.4 622 Z"/>
  </g>
  <rect x="511" y="614" width="42" height="20" rx="2" fill="#2f6fd0"/><rect x="511" y="614" width="42" height="3" fill="#5b8de0"/>
  <rect x="566" y="614" width="50" height="20" rx="3" fill="#eef2f6" stroke="#b5c0cc"/>
  <rect id="trough" x="569" y="619" width="44" height="12" rx="1.5" fill="#cfe7f6"/>
  <rect x="636" y="626" width="28" height="8" rx="2" fill="#c3ccd6"/>
  <rect x="680" y="622" width="50" height="12" rx="2" fill="#9fb0c2"/>
  <g><rect x="700.5" y="600" width="9" height="5" rx="1" fill="#2f6fd0"/><rect x="701" y="605" width="8" height="17" rx="1.5" fill="url(#gTube)" stroke="#9fb0c2" stroke-width=".8"/>
     <rect x="715.5" y="600" width="9" height="5" rx="1" fill="#2f6fd0"/><rect x="716" y="605" width="8" height="17" rx="1.5" fill="url(#gTube)" stroke="#9fb0c2" stroke-width=".8"/></g>
  <rect x="736" y="612" width="18" height="22" rx="2" fill="#3a4350"/><rect x="738" y="612" width="14" height="3" fill="#1d232c"/>
  <g id="pipHead" transform="translate(540 0)">
    <line id="pipRod" x1="0" y1="444" x2="0" y2="470" stroke="#707c8e" stroke-width="5" stroke-linecap="round"/>
    <rect x="-13" y="430" width="26" height="22" rx="4" fill="#2b3442"/>
    <circle cx="7" cy="436" r="2" fill="#5ce1ff"/>
    <g id="pipTip" transform="translate(0 470)" opacity="0">
      <path d="M-2.5 0 L2.5 0 L0.6 16 L-0.6 16 Z" fill="#eef3f7" stroke="#8796a8" stroke-width=".8"/>
      <path id="pipTipLiq" d="M-1.6 4 L1.6 4 L0.5 14 L-0.5 14 Z" fill="#d7ecf8" opacity="0"/>
    </g>
  </g>
  <rect x="503" y="428" width="254" height="206" fill="url(#gGlass)" opacity=".45" pointer-events="none"/>
</g>

<!-- Baño de ultrasonidos (fondo) -->
<g id="d-ultrasonidos" class="dev" data-dev="ultrasonidos">
  <rect class="halo" x="782" y="572" width="112" height="74" rx="10"/>
  <rect x="790" y="586" width="95" height="16" rx="2" fill="#aab4c0"/>
  <ellipse id="waterTop" cx="837.5" cy="596" rx="42" ry="3.5" fill="#a9d7f0"/>
  <g id="ripples" opacity="0" fill="none" stroke="#ffffff" stroke-width="1">
    <path d="M812 596 q4 -2 8 0 t8 0"/><path d="M846 595 q4 -2 8 0 t8 0"/><path d="M826 597.5 q3 -1.5 6 0 t6 0"/>
  </g>
</g>

<!-- Centrífuga (fondo) -->
<g id="d-centrifuga" class="dev" data-dev="centrifuga">
  <rect class="halo" x="898" y="440" width="146" height="206" rx="12"/>
  <ellipse cx="970" cy="576" rx="60" ry="5" fill="#2b3442"/>
</g>

<!-- HPLC (fondo) -->
<g id="d-hplc" class="dev" data-dev="hplc">
  <rect class="halo" x="1052" y="420" width="370" height="226" rx="12"/>
  <rect x="1080" y="516" width="20" height="6" rx="2" fill="#2b3442"/>
  <g>
    <path d="M1157 436 C1157 420 1200 420 1258 430 L1258 600" fill="none" stroke="#a3afbc" stroke-width="1.2"/>
    <path d="M1187 436 C1187 424 1215 424 1260 432 L1260 600" fill="none" stroke="#a3afbc" stroke-width="1.2"/>
    <path d="M1217 436 C1217 428 1235 428 1262 434 L1262 600" fill="none" stroke="#a3afbc" stroke-width="1.2"/>
    <rect x="1146" y="438" width="22" height="38" rx="5" fill="url(#gBottle)" stroke="#aab6c3"/><rect x="1149" y="450" width="16" height="24" rx="2" fill="#dceefa"/><rect x="1152" y="432" width="10" height="7" rx="1.5" fill="#2f6fd0"/>
    <rect x="1176" y="438" width="22" height="38" rx="5" fill="url(#gBottle)" stroke="#aab6c3"/><rect x="1179" y="454" width="16" height="20" rx="2" fill="#eef3f7"/><rect x="1182" y="432" width="10" height="7" rx="1.5" fill="#e04b4b"/>
    <rect x="1206" y="438" width="22" height="38" rx="5" fill="url(#gBottle)" stroke="#aab6c3"/><rect x="1209" y="448" width="16" height="26" rx="2" fill="#f4efe6"/><rect x="1212" y="432" width="10" height="7" rx="1.5" fill="#f2b21b"/>
    <rect x="1132" y="476" width="120" height="8" rx="2" fill="#d2d9e1" stroke="#bcc6d1"/>
    <rect x="1132" y="484" width="120" height="42" rx="4" fill="url(#gWhite)" stroke="#bcc6d1"/>
    <rect x="1132" y="484" width="14" height="42" rx="3" fill="#dde3ea"/><circle class="led" id="led-hplc" cx="1139" cy="492" r="2.5"/>
    <rect x="1160" y="496" width="40" height="8" rx="2" fill="#e6ebf0" stroke="#cbd3dc"/><rect x="1210" y="494" width="30" height="20" rx="3" fill="#eef2f6" stroke="#d3dae3"/>
    <rect x="1132" y="526" width="120" height="50" rx="4" fill="url(#gWhite)" stroke="#bcc6d1"/>
    <rect x="1132" y="526" width="14" height="50" rx="3" fill="#dde3ea"/>
    <rect x="1152" y="534" width="84" height="32" rx="2" fill="#1b2738"/>
    <rect x="1160" y="547" width="68" height="6" rx="3" fill="url(#gSteel)"/>
    <rect x="1152" y="534" width="84" height="32" rx="2" fill="url(#gGlass)"/>
    <text x="1242" y="572" class="scr xs" text-anchor="end" fill="#56637a" style="fill:#56637a">30,0 °C</text>
    <rect x="1132" y="576" width="120" height="64" rx="4" fill="url(#gWhite)" stroke="#bcc6d1"/>
    <rect x="1132" y="576" width="14" height="64" rx="3" fill="#dde3ea"/>
    <rect x="1152" y="586" width="54" height="14" rx="2" fill="#12233a"/><text id="pTxt" class="lcd" x="1202" y="596" text-anchor="end">0 bar</text>
    <circle cx="1228" cy="610" r="7" fill="url(#gJoint)" stroke="#9aa6b4"/><rect x="1152" y="612" width="54" height="18" rx="2" fill="#eef2f6" stroke="#d3dae3"/>
  </g>
  <path d="M1126 560 C1130 560 1129 552 1132 552" fill="none" stroke="#9aa6b4" stroke-width="1.5"/>
  <rect x="1334" y="572" width="10" height="64" fill="url(#gSteelH)"/>
  <rect x="1306" y="634" width="66" height="6" rx="3" fill="#3a4350"/>
  <rect x="1264" y="470" width="150" height="104" rx="6" fill="#1d2633" filter="url(#soft)"/>
  <rect x="1270" y="476" width="138" height="92" rx="2" fill="url(#gScreen)"/>
  <text class="scr xs" x="1276" y="486">Cromatograma</text>
  <line x1="1282" y1="556" x2="1402" y2="556" stroke="#3d5a80" stroke-width="1"/>
  <line x1="1282" y1="490" x2="1282" y2="556" stroke="#3d5a80" stroke-width="1"/>
  <text class="scr xs" x="1402" y="565" text-anchor="end">min</text>
  <g clip-path="url(#chromClip)">
    <path id="chromPath" fill="none" stroke="#5ce1ff" stroke-width="1.3"/>
    <path id="chromNoise" fill="none" stroke="#ff8a95" stroke-width="1.2" opacity="0"/>
  </g>
  <g id="peakLbl" opacity="0"><text class="scr xs" x="1355" y="502">Paracetamol</text><text class="scr xs" x="1355" y="511" style="fill:#8ea6c6">3,4 min</text></g>
  <rect x="1282" y="636" width="70" height="4" rx="1" fill="#4a5361"/>
</g>

<g id="fallTip" opacity="0"><path d="M-2.5 0 L2.5 0 L0.6 16 L-0.6 16 Z" fill="#eef3f7" stroke="#8796a8" stroke-width=".8"/></g>

<!-- Objetos que se mueven -->
<g id="oCw" transform="translate(985 566)">
  <rect x="-5" y="0" width="10" height="3" rx="1" fill="#8a96a6"/>
  <path d="M-5 2 H5 V34 L0 40 L-5 34 Z" fill="url(#gTube)" stroke="#9fb0c2" stroke-width=".8"/>
  <rect x="-4" y="14" width="8" height="22" fill="#d7ecf8" clip-path="url(#tubeIn)"/>
</g>
<g id="oTube" transform="translate(300 548)" opacity="0">
  <g id="tubeInner">
    <path d="M-5 0 H5 V34 L0 40 L-5 34 Z" fill="url(#gTube)" stroke="#94a6b8" stroke-width=".9"/>
    <g clip-path="url(#tubeIn)">
      <rect id="tubeLiq" x="-5" y="38" width="10" height="0"/>
      <rect id="tubePowder" x="-5" y="33" width="10" height="7" fill="#fbfbfb"/>
      <rect id="tubeSed" x="-5" y="34" width="10" height="6" fill="#f3f4f5" opacity="0"/>
    </g>
    <rect x="-5" y="9" width="10" height="13" fill="#ffffff" stroke="#d3dae3" stroke-width=".5"/>
    <g stroke="#26364d" stroke-width=".7"><line x1="-3.5" y1="11" x2="-3.5" y2="18"/><line x1="-2.2" y1="11" x2="-2.2" y2="18"/><line x1="-0.6" y1="11" x2="-0.6" y2="18"/><line x1="0.6" y1="11" x2="0.6" y2="18"/><line x1="2.3" y1="11" x2="2.3" y2="18"/><line x1="3.5" y1="11" x2="3.5" y2="18"/></g>
    <rect id="tubePatch" x="-6.5" y="11" width="13" height="8" rx="1" fill="#f4d35e" opacity="0" transform="rotate(-8)"/>
    <rect x="-5.5" y="-1" width="11" height="2" rx="1" fill="#c3d0dc"/>
  </g>
</g>
<g id="oVial" transform="translate(690 600)">
  <rect x="-4.5" y="0" width="9" height="5" rx="1" fill="#2f6fd0"/>
  <rect x="-4" y="5" width="8" height="17" rx="1.5" fill="url(#gTube)" stroke="#9fb0c2" stroke-width=".8"/>
  <g clip-path="url(#vialIn)"><rect id="vialLiq" x="-4" y="21" width="8" height="0" fill="#cfe7f6"/></g>
</g>

<!-- Frentes (por delante de los objetos) -->
<g id="f-balanza" class="dev" data-dev="balanza">
  <rect x="372" y="518" width="96" height="92" fill="url(#gGlass)" stroke="#aebbc8" stroke-width="1.5"/>
  <rect x="370" y="512" width="100" height="6" rx="2" fill="url(#gSteel)"/>
  <g id="balTopDoor"><rect x="374" y="508" width="92" height="4" rx="1" fill="#cfe3f2" opacity=".9" stroke="#9fb2c4" stroke-width=".7"/></g>
  <g id="balFront"><rect x="376" y="522" width="44" height="84" fill="#e6f3fb" opacity=".3" stroke="#9fb2c4" stroke-width=".8"/><rect x="413" y="556" width="3" height="18" rx="1.5" fill="url(#gSteelH)"/></g>
</g>
<g id="f-ultrasonidos" class="dev" data-dev="ultrasonidos">
  <rect x="790" y="600" width="95" height="24" fill="url(#gSteel)" stroke="#a7b2be" stroke-width=".8"/>
  <rect x="790" y="599" width="95" height="2" fill="#f8fafb"/>
  <rect x="788" y="622" width="99" height="18" rx="3" fill="url(#gWhite)" stroke="#bcc6d1"/>
  <rect x="798" y="626" width="40" height="10" rx="1.5" fill="#12233a"/><text id="usTxt" class="lcd" x="835" y="634" text-anchor="end">05:00</text>
  <circle cx="866" cy="631" r="5" fill="url(#gJoint)" stroke="#9aa6b4"/>
  <circle class="led" id="led-ultrasonidos" cx="848" cy="631" r="2.5"/>
</g>
<g id="f-centrifuga" class="dev" data-dev="centrifuga">
  <g id="cfShake">
    <path d="M905 640 V592 Q905 574 923 574 H1017 Q1035 574 1035 592 V640 Z" fill="url(#gWhite)" stroke="#bcc6d1"/>
    <rect x="920" y="598" width="100" height="32" rx="4" fill="#edf1f5" stroke="#d0d7df"/>
    <rect x="928" y="604" width="52" height="15" rx="2" fill="#12233a"/><text id="cfTxt" class="lcd" x="976" y="614.5" text-anchor="end">0 rpm</text>
    <circle cx="994" cy="612" r="4.5" fill="#3ec58f"/><circle cx="1008" cy="612" r="4.5" fill="#d7dde5" stroke="#bcc6d1"/>
    <circle class="led" id="led-centrifuga" cx="1012" cy="587" r="2.5"/>
    <g id="cfLid"><rect x="908" y="566" width="124" height="12" rx="6" fill="url(#gWhite)" stroke="#bcc6d1"/><ellipse cx="966" cy="571" rx="30" ry="2.6" fill="#1b2738" opacity=".75"/></g>
  </g>
</g>
<g id="f-hplc" class="dev" data-dev="hplc">
  <rect x="1060" y="520" width="66" height="120" rx="5" fill="url(#gWhiteSide)" stroke="#bcc6d1"/>
  <rect x="1068" y="538" width="50" height="40" rx="3" fill="#1b2738"/>
  <g fill="#2f6fd0"><circle cx="1076" cy="552" r="2"/><circle cx="1084" cy="552" r="2"/><circle cx="1092" cy="552" r="2"/><circle cx="1100" cy="552" r="2"/><circle cx="1108" cy="552" r="2"/><circle cx="1076" cy="564" r="2"/><circle cx="1084" cy="564" r="2"/></g>
  <rect x="1068" y="538" width="50" height="40" rx="3" fill="url(#gGlass)"/>
  <rect x="1068" y="590" width="50" height="40" rx="3" fill="#eef2f6" stroke="#d3dae3"/>
</g>

<!-- Brazo robótico -->
<rect x="268" y="632" width="904" height="8" rx="2" fill="url(#gSteel)" stroke="#9aa6b4" stroke-width=".8"/>
<g id="d-brazo" class="dev" data-dev="brazo">
  <rect id="armCar" x="680" y="624" width="44" height="10" rx="3" fill="#3a4350"/>
  <rect id="armCol" x="689" y="598" width="26" height="28" rx="4" fill="url(#gCol)" stroke="#aab4c0" stroke-width=".8"/>
  <circle id="estop" cx="711" cy="618" r="3.2" fill="#c7313f"/>
  <circle class="led" id="led-brazo" cx="694" cy="618" r="2.2"/>
  <g id="L1g"><rect x="-7" y="-8" width="100" height="16" rx="8" fill="url(#gLink)" stroke="#a9b3bf" stroke-width=".8"/></g>
  <g id="L2g"><rect x="-6" y="-6.5" width="92" height="13" rx="6.5" fill="url(#gLink)" stroke="#a9b3bf" stroke-width=".8"/></g>
  <circle id="j0" r="10" fill="url(#gJoint)" stroke="#5b6578" stroke-width="2.5"/>
  <circle id="j1" r="9" fill="url(#gJoint)" stroke="#5b6578" stroke-width="2.5"/>
  <g id="gripG">
    <circle r="6.5" fill="url(#gJoint)" stroke="#5b6578" stroke-width="2"/>
    <rect x="-4" y="3" width="8" height="6" fill="#2b3442"/>
    <rect id="palm" x="-13" y="8" width="26" height="4" rx="1.5" fill="#2b3442"/>
    <rect id="fL" x="-13.5" y="8" width="3" height="17" rx="1" fill="#3a4350"/>
    <rect id="fR" x="10.5" y="8" width="3" height="17" rx="1" fill="#3a4350"/>
  </g>
</g>

<g id="pulses" filter="url(#glow)"></g>
</svg>`,
front: `<svg id="front" viewBox="0 0 1600 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<g id="frontRow" filter="url(#dof)">
<rect x="-20" y="930" width="1640" height="18" rx="2" fill="url(#gEpoxy)"/>
<rect x="-20" y="948" width="1640" height="140" fill="#dde3e9"/>
<rect x="-15" y="956" width="195" height="124" rx="3" fill="url(#gWhite)" stroke="#cfd6df"/><rect x="60" y="972" width="44" height="6" rx="3" fill="url(#gSteel)"/>
<rect x="190" y="956" width="195" height="124" rx="3" fill="url(#gWhite)" stroke="#cfd6df"/><rect x="265" y="972" width="44" height="6" rx="3" fill="url(#gSteel)"/>
<rect x="395" y="956" width="195" height="124" rx="3" fill="url(#gWhite)" stroke="#cfd6df"/><rect x="470" y="972" width="44" height="6" rx="3" fill="url(#gSteel)"/>
<rect x="600" y="956" width="195" height="124" rx="3" fill="url(#gWhite)" stroke="#cfd6df"/><rect x="675" y="972" width="44" height="6" rx="3" fill="url(#gSteel)"/>
<rect x="805" y="956" width="195" height="124" rx="3" fill="url(#gWhite)" stroke="#cfd6df"/><rect x="880" y="972" width="44" height="6" rx="3" fill="url(#gSteel)"/>
<rect x="1010" y="956" width="195" height="124" rx="3" fill="url(#gWhite)" stroke="#cfd6df"/><rect x="1085" y="972" width="44" height="6" rx="3" fill="url(#gSteel)"/>
<rect x="1215" y="956" width="195" height="124" rx="3" fill="url(#gWhite)" stroke="#cfd6df"/><rect x="1290" y="972" width="44" height="6" rx="3" fill="url(#gSteel)"/>
<rect x="1420" y="956" width="195" height="124" rx="3" fill="url(#gWhite)" stroke="#cfd6df"/><rect x="1495" y="972" width="44" height="6" rx="3" fill="url(#gSteel)"/>
<g class="dev" data-dev="disolutor">
<rect x="22" y="852" width="300" height="78" rx="8" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="30" y="800" width="284" height="92" rx="6" fill="#cfe9f7" opacity=".55" stroke="#aab9c7"/>
<path d="M44 792 V858 Q44 884 68 884 Q92 884 92 858 V792 Z" fill="url(#gTube)" stroke="#9fb0c2"/><rect x="46" y="822" width="44" height="58" fill="#f2f5f8" opacity=".7"/><line x1="68" y1="778" x2="68" y2="866" stroke="#8794a5" stroke-width="4"/><rect x="55" y="862" width="26" height="7" rx="2" fill="#8794a5"/>
<path d="M110 792 V858 Q110 884 134 884 Q158 884 158 858 V792 Z" fill="url(#gTube)" stroke="#9fb0c2"/><rect x="112" y="822" width="44" height="58" fill="#f2f5f8" opacity=".7"/><line x1="134" y1="778" x2="134" y2="866" stroke="#8794a5" stroke-width="4"/><rect x="121" y="862" width="26" height="7" rx="2" fill="#8794a5"/>
<path d="M176 792 V858 Q176 884 200 884 Q224 884 224 858 V792 Z" fill="url(#gTube)" stroke="#9fb0c2"/><rect x="178" y="822" width="44" height="58" fill="#f2f5f8" opacity=".7"/><line x1="200" y1="778" x2="200" y2="866" stroke="#8794a5" stroke-width="4"/><rect x="187" y="862" width="26" height="7" rx="2" fill="#8794a5"/>
<path d="M242 792 V858 Q242 884 266 884 Q290 884 290 858 V792 Z" fill="url(#gTube)" stroke="#9fb0c2"/><rect x="244" y="822" width="44" height="58" fill="#f2f5f8" opacity=".7"/><line x1="266" y1="778" x2="266" y2="866" stroke="#8794a5" stroke-width="4"/><rect x="253" y="862" width="26" height="7" rx="2" fill="#8794a5"/>
<rect x="296" y="740" width="22" height="152" fill="url(#gSteelH)"/><rect x="20" y="738" width="300" height="40" rx="8" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="36" y="746" width="76" height="22" rx="3" fill="#12233a"/><text x="106" y="761" class="lcd" style="font-size:13px" text-anchor="end">37,0 °C</text>
<rect x="60" y="900" width="70" height="18" rx="3" fill="#12233a"/><circle cx="250" cy="909" r="7" fill="url(#gJoint)" stroke="#9aa6b4"/></g>
<g class="dev" data-dev="hplcB"><use href="#symHplc" x="390" y="654" width="138" height="276"/></g>
<g class="dev" data-dev="puesto">
<rect x="684" y="884" width="16" height="46" fill="url(#gSteelH)"/><rect x="640" y="924" width="104" height="8" rx="4" fill="#3a4350"/>
<rect x="580" y="760" width="224" height="128" rx="8" fill="#1d2633"/><rect x="588" y="768" width="208" height="112" rx="3" fill="url(#gScreen)"/>
<path d="M600 860 L640 846 L680 852 L720 822 L760 830 L790 806" fill="none" stroke="#5ce1ff" stroke-width="2.5"/>
<rect x="600" y="782" width="80" height="6" rx="3" fill="#3d5a80"/><rect x="600" y="794" width="56" height="6" rx="3" fill="#2b4466"/>
<rect x="600" y="918" width="150" height="10" rx="3" fill="#2e3540"/>
<rect x="1330" y="922" width="160" height="8" rx="3" fill="#3a4350"/><path d="M1340 922 L1348 838 H1478 L1482 922 Z" fill="#1d2633"/><rect x="1354" y="846" width="120" height="68" fill="#24497d"/>
</g>
<g class="dev" data-dev="vidrio">
<rect x="866" y="820" width="14" height="50" fill="url(#gTube)" stroke="#9fb0c2"/><circle cx="873" cy="894" r="34" fill="url(#gTube)" stroke="#9fb0c2"/><rect x="842" y="896" width="62" height="26" fill="#cfe7f6" opacity=".7"/>
<rect x="918" y="868" width="54" height="62" rx="4" fill="url(#gTube)" stroke="#9fb0c2"/><rect x="920" y="896" width="50" height="32" fill="#f6d9b0" opacity=".7"/>
<path d="M990 930 V876 Q990 864 1004 862 L1012 838 L1020 838 L1018 862 Q1032 866 1032 876 V930 Z" fill="#f4f7fa" stroke="#bcc6d1"/>
</g>
<g class="dev" data-dev="uvvis">
<rect x="1060" y="846" width="240" height="84" rx="12" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="1072" y="830" width="150" height="22" rx="8" fill="url(#gWhite)" stroke="#bcc6d1"/>
<rect x="1086" y="870" width="80" height="24" rx="3" fill="#12233a"/><text x="1160" y="887" class="lcd" style="font-size:13px" text-anchor="end">0,412</text>
<circle cx="1270" cy="882" r="6" fill="#3ee0a8"/></g>
<g class="dev" data-dev="kf">
<rect x="1514" y="862" width="110" height="68" rx="8" fill="url(#gWhite)" stroke="#bcc6d1"/><rect x="1530" y="760" width="12" height="104" rx="3" fill="url(#gTube)" stroke="#9fb0c2"/><rect x="1532" y="780" width="8" height="70" fill="#f6d9b0"/>
</g>
<rect x="-20" y="700" width="1640" height="400" fill="#1b2533" opacity=".05" pointer-events="none"/></g>
<rect width="1600" height="1080" fill="url(#gWin)" pointer-events="none"/>
</svg>`
};
