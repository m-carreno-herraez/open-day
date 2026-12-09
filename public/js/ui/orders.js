import { NAMES } from '../content.js';
import { E } from '../dom.js';

export function log(from, to, what, kind) {
  const li = document.createElement('li');
  li.className = kind || '';
  const t = new Date().toLocaleTimeString('es-ES', { hour12:false });
  li.innerHTML = `<time>${t}</time><div><span class="who">${NAMES[from]} → ${NAMES[to]}</span><br><span class="what">${what}</span></div>`;
  E.log.appendChild(li);
  while (E.log.children.length > 80) E.log.firstElementChild.remove();
  E.log.scrollTop = E.log.scrollHeight;
}
export const logFault = (dev, what) => log(dev, 'agente', what, 'fault');
