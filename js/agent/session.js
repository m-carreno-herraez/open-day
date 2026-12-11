import { swallow } from '../util.js';
import { PLAN, RESULT, SUMMARY } from '../content.js';
import { R, S } from '../state.js';
import { E } from '../dom.js';
import { setIdleHandler, touch } from '../idle.js';
import { log } from '../ui/orders.js';
import { setHint, setLims, setOptions, setStatus, userSay } from '../ui/chat.js';
import { closeInfo } from '../ui/info.js';
import { setActive } from '../lab/status.js';
import { fadeReset } from '../lab/scene.js';
import { newCtx } from './context.js';
import { runSeq } from './protocol.js';

function introOpts(c, used) {
  const list = [{ icon:'▶', label:'Iniciar el protocolo', kind:'primary', on:() => go(c) }];
  if (!used.plan) list.push({ icon:'📋', label:'¿Qué pasos vas a seguir?', on:() => askPlan(c, used) });
  if (!used.mhs) list.push({ icon:'💬', label:'¿Cómo hablas con las máquinas?', on:() => askMhs(c, used) });
  setOptions(list);
}
export async function startSession() {
  R.mode = 'session'; R.busy = false;
  E.cta.hidden = true;
  closeInfo(true);
  const c = newCtx(false);
  E.chat.innerHTML = ''; E.log.innerHTML = ''; setOptions([]); setHint('');
  setStatus('En línea', 'ok');
  try {
    await fadeReset(c);
    await c.say('¡Hola! Soy el agente de este laboratorio de control de calidad.');
    await c.say('En el LIMS hay una orden pendiente: comprobar que los comprimidos del lote PCM-26-041 de paracetamol 500 mg llevan la cantidad correcta de principio activo.');
    await c.say('Es una de las pruebas que se hacen antes de que un medicamento pueda salir al mercado.');
    introOpts(c, {});
    setHint('Pasa el cursor por las máquinas para ver qué son, o tócalas para verlas de cerca.');
    touch();
  } catch (e) { swallow(e); }
}
async function askPlan(c, used) {
  setOptions([]);
  userSay('¿Qué pasos vas a seguir?');
  await c.say('Este es el protocolo:');
  await c.say(PLAN);
  introOpts(c, { ...used, plan:true });
  touch();
}
async function askMhs(c, used) {
  setOptions([]);
  userSay('¿Cómo hablas con las máquinas?');
  await c.say('Cada máquina es de un fabricante distinto y entiende su propio lenguaje. Cada una tiene un pequeño programa, llamado <b>driver</b>, que traduce mis órdenes a ese lenguaje.');
  await c.say('Así puedo pedirles cosas a todas de la misma forma. Esta manera común de conectarlas se llama <b>MHS</b> (Model Hardware Standard).');
  await c.say('Cuando trabaje verás destellos: los azules son mis órdenes y los verdes, las respuestas. Abajo, en «Órdenes del agente», queda la lista completa.');
  introOpts(c, { ...used, mhs:true });
  touch();
}
async function go(c, silentUser) {
  setOptions([]);
  if (!silentUser) userSay('Inicia el protocolo.');
  R.busy = true; clearTimeout(R.idleTimer);
  setStatus('Trabajando', 'work');
  await c.say('Empiezo. Mientras trabajo, puedes tocar cualquier máquina y provocarle un fallo para ver cómo reacciono.');
  setHint('Toca una máquina para verla de cerca o provocarle un fallo.');
  await runSeq(c);
  setHint('');
  R.busy = false;
  await results(c);
}
async function results(c) {
  setStatus('Esperando tu aprobación', 'amber');
  setLims('Por aprobar', 'st-amber');
  await c.say('Análisis terminado. Este es el resultado:');
  await c.say(RESULT);
  await c.say('Antes de enviarlo al LIMS, una persona tiene que revisarlo y aprobarlo. Yo propongo, pero decides tú.');
  setOptions(approvalOpts(c));
  touch();
}
const approvalOpts = c => [
  { icon:'✓', label:'Aprobar y enviar al LIMS', kind:'approve', on:() => approve(c) },
  { icon:'↻', label:'Repetir la inyección', on:() => repeat(c) }
];
async function repeat(c) {
  setOptions([]);
  userSay('Repite la inyección, por favor.');
  R.busy = true; clearTimeout(R.idleTimer);
  setStatus('Trabajando', 'work');
  await c.say('De acuerdo. Vuelvo a inyectar el mismo vial para confirmarlo.');
  setActive('hplc', 1);
  await c.send('hplc', 'inyectar 10 µL del vial');
  S.chrom = 0;
  await c.tw({ chrom:1 }, 3400);
  log('hplc', 'agente', 'pico de paracetamol a 3,4 min', 'reply');
  setActive('hplc', 0);
  R.busy = false;
  setStatus('Esperando tu aprobación', 'amber');
  await c.say('Confirmado: el resultado coincide, 99,2 % de lo declarado. ¿Lo apruebas?');
  setOptions(approvalOpts(c));
  touch();
}
async function approve(c) {
  setOptions([]);
  userSay('Apruebo el resultado.');
  log('visitante', 'lims', 'resultado aprobado', 'human');
  await c.send('lims', 'registrar el resultado aprobado del lote PCM-26-041');
  setLims('Aprobado', 'st-ok');
  setStatus('En línea', 'ok');
  await c.say('Registrado en el LIMS. Queda constancia de cada orden que he dado, de cada fallo que he resuelto y de quién ha aprobado el resultado.');
  await c.say(SUMMARY);
  setOptions([
    { icon:'↻', label:'Ver el protocolo otra vez', kind:'primary', on:() => again(c) },
    { icon:'👋', label:'Terminar la visita', on:() => finish(c) }
  ]);
  touch();
}
async function again(c) {
  setOptions([]);
  userSay('Quiero verlo otra vez.');
  closeInfo();
  await fadeReset(c);
  await c.say('Vuelvo a empezar con otra muestra del mismo lote.');
  await go(c, true);
}
async function finish(c) {
  setOptions([]);
  userSay('Terminar la visita.');
  await c.say('¡Gracias por pasarte! Si te ha quedado alguna duda, pregunta al equipo del puesto.');
  await c.wait(5000);
  attract();
}

/* ---------- Modo reposo ---------- */
export function attract() {
  R.mode = 'attract'; R.busy = false;
  clearTimeout(R.idleTimer);
  closeInfo(true);
  const c = newCtx(true);
  E.chat.innerHTML = ''; setOptions([]); setHint('');
  const d = document.createElement('div');
  d.className = 'welcome';
  d.innerHTML = '<p class="w-title">Hola, soy el agente de este laboratorio</p><p>Hoy toca comprobar un lote de paracetamol. Pídeme que empiece y verás cómo coordino todas las máquinas, incluso cuando algo falla.</p>';
  E.chat.appendChild(d);
  setOptions([{ icon:'👆', label:'Hablar con el agente', kind:'primary', on:() => startSession() }]);
  E.cta.hidden = false;
  setStatus('Trabajando por su cuenta', 'work');
  (async () => {
    for (;;) {
      await fadeReset(c);
      await runSeq(c);
      setLims('Por aprobar', 'st-amber');
      await c.wait(5000);
    }
  })().catch(swallow);
}

setIdleHandler(attract);
