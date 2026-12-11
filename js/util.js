export const NS = 'http://www.w3.org/2000/svg';
export const $ = id => document.getElementById(id);
export const CANCEL = Symbol('cancel');
export const swallow = e => { if (e !== CANCEL) console.error(e); };
export const sleep = ms => new Promise(r => setTimeout(r, ms));
