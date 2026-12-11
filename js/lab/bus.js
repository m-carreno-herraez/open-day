import { sleep } from '../util.js';
import { R } from '../state.js';
import { pulse } from '../anim.js';
import { log } from '../ui/orders.js';

export function send(dev, cmd) {
  log('agente', dev, cmd, 'cmd');
  pulse(dev, false);
  const t = R.token;
  setTimeout(() => { if (t !== R.token || R.alerts[dev]) return; pulse(dev, true); log(dev, 'agente', 'hecho', 'reply'); }, 660);
  return sleep(320);
}
