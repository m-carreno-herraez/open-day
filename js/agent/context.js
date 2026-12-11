import { CANCEL, sleep } from '../util.js';
import { R, S } from '../state.js';
import { tween } from '../anim.js';
import { agentSay, waitHuman } from '../ui/chat.js';
import { send } from '../lab/bus.js';

export function newCtx(quiet) {
  const t = ++R.token;
  R.tweens = R.tweens.filter(x => x.group !== 'scene');
  R.thinking = false;
  const alive = () => t === R.token;
  const guard = p => p.then(v => { if (!alive()) throw CANCEL; return v; });
  return {
    quiet, alive,
    wait: ms => guard(sleep(ms)),
    tw: (to, ms, obj) => guard(tween(obj || S, to, ms, 'scene')),
    say: html => quiet ? guard(sleep(0)) : guard(agentSay(html, alive)),
    send: (d, cmd) => guard(send(d, cmd)),
    human: opts => quiet ? guard(sleep(2600)) : guard(waitHuman(opts, alive))
  };
}
