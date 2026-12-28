import {montana,escenaSvg,cuerpo} from './arte.js';
document.querySelectorAll('[data-m]').forEach(e=>e.innerHTML=montana());
document.querySelectorAll('.esc[data-e]').forEach(e=>e.innerHTML=escenaSvg(+e.dataset.e));
document.querySelectorAll('.v').forEach(e=>e.innerHTML=escenaSvg(+e.dataset.e)+cuerpo(e.dataset.c));
document.querySelectorAll('i[data-c]').forEach(e=>e.innerHTML=cuerpo(e.dataset.c));
const b=document.querySelector('#inst');let p;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();p=e;b.hidden=false});
b.onclick=()=>{p?.prompt();b.hidden=true};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
