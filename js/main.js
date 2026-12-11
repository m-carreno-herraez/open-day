import { $, NS } from './util.js';
import { TIPS } from './content.js';
import { R, cam, homeCam } from './state.js';
import { E, fsvg, svg } from './dom.js';
import { frame } from './render.js';
import { touch } from './idle.js';
import { closeInfo, openInfo } from './ui/info.js';
import { attract, startSession } from './agent/session.js';

document.addEventListener('click', () => {
  if (R.mode === 'attract') { startSession(); return; }
  touch();
});
function onSceneClick(e) {
  if (R.mode === 'attract') return;
  const dev = e.target.closest('[data-dev]');
  if (dev) openInfo(dev.dataset.dev);
  else if (R.infoKey) closeInfo();
}
function onSceneMove(e) {
  if (e.pointerType !== 'mouse') return;
  const dev = e.target.closest('[data-dev]');
  if (!dev) { E.tip.hidden = true; return; }
  const r = E.win.getBoundingClientRect();
  E.tip.textContent = TIPS[dev.dataset.dev] || '';
  E.tip.hidden = false;
  const x = Math.min(e.clientX - r.left, r.width - E.tip.offsetWidth - 20);
  E.tip.style.left = x + 'px';
  E.tip.style.top = (e.clientY - r.top) + 'px';
}
[svg, fsvg].forEach(el => {
  el.addEventListener('click', onSceneClick);
  el.addEventListener('pointermove', onSceneMove);
  el.addEventListener('pointerleave', () => { E.tip.hidden = true; });
});
fsvg.addEventListener('pointerout', e => { if (!e.relatedTarget || !fsvg.contains(e.relatedTarget)) E.tip.hidden = true; });

async function bakeFront() {
  const fr = $('frontRow');
  try {
    const defs = document.querySelector('#lab defs').outerHTML;
    const W = 2400, H = 1620;
    const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1080" width="${W}" height="${H}">${defs}<g filter="url(#dof)">${fr.innerHTML}</g></svg>`;
    const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = src; });
    let href = src;
    try {
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      cv.getContext('2d').drawImage(img, 0, 0, W, H);
      href = cv.toDataURL('image/png');
    } catch (e) { /* se usa la imagen SVG directamente */ }
    const im = document.createElementNS(NS, 'image');
    im.setAttribute('href', href); im.setAttribute('x', '0'); im.setAttribute('y', '0');
    im.setAttribute('width', '1600'); im.setAttribute('height', '1080'); im.setAttribute('pointer-events', 'none');
    fr.parentNode.insertBefore(im, fr);
    fr.removeAttribute('filter');
    fr.style.opacity = '0';
  } catch (e) { /* si falla, se mantiene el desenfoque en vivo */ }
}
bakeFront();
window.addEventListener('resize', () => { if (!R.infoKey) { R.tweens = R.tweens.filter(t => t.group !== 'cam'); Object.assign(cam, homeCam()); } });
requestAnimationFrame(frame);
attract();
