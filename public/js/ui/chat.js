import { sleep, swallow } from '../util.js';
import { R } from '../state.js';
import { E } from '../dom.js';
import { touch } from '../idle.js';

function scrollChat() { E.chat.scrollTop = E.chat.scrollHeight; }
function bubble(cls, html) {
  const d = document.createElement('div');
  d.className = 'msg ' + cls;
  d.innerHTML = html;
  E.chat.appendChild(d);
  while (E.chat.children.length > 18) E.chat.firstElementChild.remove();
  requestAnimationFrame(() => d.classList.add('in'));
  scrollChat();
  return d;
}
export async function agentSay(html, alive) {
  R.thinking = true;
  const card = /class="(result|summary|plan)"/.test(html);
  const m = bubble('agent' + (card ? ' card' : ''), '<span class="dots" aria-label="Escribiendo"><i></i><i></i><i></i></span>');
  const len = html.replace(/<[^>]*>/g, '').length;
  await sleep(Math.min(1300, 380 + len * 11));
  R.thinking = false;
  if (!alive()) { m.remove(); return; }
  m.innerHTML = html;
  scrollChat();
  await sleep(200);
}
export const userSay = text => bubble('user', text);
export function setOptions(list) {
  E.opts.innerHTML = '';
  list.forEach(o => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt ' + (o.kind || '');
    b.innerHTML = (o.icon ? `<span class="ico" aria-hidden="true">${o.icon}</span>` : '') + `<span>${o.label}</span>`;
    b.addEventListener('click', ev => {
      ev.stopPropagation();
      touch();
      Promise.resolve().then(() => o.on(b)).catch(swallow);
    });
    E.opts.appendChild(b);
  });
}
export function waitHuman(opts, alive) {
  return new Promise(res => {
    const wasBusy = R.busy;
    R.busy = false; touch();
    setOptions(opts.map(o => ({ ...o, on: () => { if (!alive()) return; setOptions([]); R.busy = wasBusy; clearTimeout(R.idleTimer); res(); } })));
  });
}
export const setHint = t => { E.hint.textContent = t; };
export function setStatus(t, k) { E.status.dataset.k = k; E.statusT.textContent = t; }
export function setLims(text, cls) { R.limsStatus = text; E.limsSt.textContent = text; E.limsSt.setAttribute('class', 'scr ' + cls); }
