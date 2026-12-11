import { R } from './state.js';

let onIdle = null;
export const setIdleHandler = fn => { onIdle = fn; };
export function touch() {
  clearTimeout(R.idleTimer);
  if (R.mode === 'session' && !R.busy) R.idleTimer = setTimeout(() => onIdle && onIdle(), 75000);
}
