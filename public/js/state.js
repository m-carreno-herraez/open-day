import { $ } from './util.js';

export const TR = 460;
export const DEF = () => ({
  pipX:540, headY:470, hasTip:0, tipFill:0, tipsLeft:6, trough:1,
  fallen:0, fallX:0, fallY:0, fallRot:0,
  armBase:705, gx:660, gy:470, grip:1, hold:6.5,
  balTop:0, balDoor:0, balRead:0, balJitter:0,
  water:1, ripple:0, usT:300,
  lid:0, spin:0, shake:0,
  chrom:0, noise:0, air:0, pump:0,
  laser:0, patch:0, estop:0
});
export const DEFO = () => ({
  tube:{ x:300, y:548, op:0, on:0, liq:0, cloud:0, sed:0, powder:1, flip:0 },
  vial:{ x:690, y:600, op:1, on:0, liq:0 },
  cw:{ x:985, y:566, op:1, on:0 }
});
export const S = DEF();
export const O = DEFO();
export const SW = 1600, SHH = 1080;
export const winRatio = () => { const w = $('win'); return Math.max(.6, w.clientWidth / Math.max(1, w.clientHeight)); };
export function homeCam() {
  const r = winRatio();
  let w = SW, h = SW / r;
  if (h > SHH) { h = SHH; w = SHH * r; }
  return { x:(SW - w) / 2, y:Math.max(0, (SHH - h) * .65), w, h };
}
export const cam = homeCam();
/* Estado de ejecución compartido entre módulos (un módulo ES no puede reasignar el `let` de otro) */
export const R = {
  held:null, thinking:false,
  mode:'attract', busy:false, running:false, idleTimer:null, token:0,
  armed:{}, done:{}, active:{}, alerts:{},
  attractFault:null, attractUsed:false,
  limsStatus:'Pendiente', everRan:false,
  infoKey:null, infoTimer:null,
  tweens:[]
};
