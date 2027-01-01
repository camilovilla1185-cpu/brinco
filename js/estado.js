// Estado del dispositivo. Nada sale de aquí: solo localStorage.
import {AN} from './arte.js';
const KEY='brinco2',SET={calma:0,contraste:0,grande:0,ayuda:0,voz:1,sonido:1,musica:1,solo:1};
export const BANDAS=['1 año','2 años','3 a 4 años','5 a 6 años','7 a 9 años'];
export const AREAS={num:'Números',leer:'Lectura',mem:'Memoria y atención',log:'Lógica y espacio',emo:'Emociones y lenguaje',mano:'Manos y creatividad'};
export const COLAR={num:'#e8296c',leer:'#f08a00',mem:'#2f6fed',log:'#7a45c9',emo:'#d9480f',mano:'#148a72'};
export const hoy=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const st={cur:null,min:15,p:{}};
export const nuevo=(k,banda=2,foco=[])=>st.p[k]={banda,foco,set:{...SET},g:{},dias:{},ruta:null,album:0,hechos:0};
export const perfil=()=>st.p[st.cur]||{banda:2,foco:[],set:SET,g:{},dias:{},album:0,hechos:0};
Object.defineProperty(st,'set',{get:()=>perfil().set,enumerable:false});
export const rec=id=>perfil().g[id]??={lv:1,run:0,bad:0,n:0,ok:0};
export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const num=(x,a,b,d)=>Number.isFinite(+x)?Math.max(a,Math.min(b,+x)):d;
// Valida lo leído (también las copias de seguridad que alguien restaure)
export const cargar=o=>{if(!o||typeof o!=='object'||typeof o.p!=='object'||!o.p)return false;const p={};
 for(const k in o.p){if(!Object.hasOwn(AN,k))continue;const q=o.p[k]||{},g={},dias={},set={};for(const i in q.g||{}){if(!/^[a-z]+$/i.test(i))continue;const r=q.g[i]||{};g[i]={lv:Math.round(num(r.lv,1,9,1)),run:num(r.run,0,9,0),bad:num(r.bad,0,9,0),n:num(r.n,0,1e6,0),ok:num(r.ok,0,1e6,0),t:num(r.t,0,1e15,0)}}
  for(const d in q.dias||{})if(/^\d{4}-\d\d-\d\d$/.test(d))dias[d]=num(q.dias[d],0,86400,0);for(const s in SET)set[s]=q.set&&s in q.set?(q.set[s]?1:0):SET[s];
  p[k]={banda:Math.round(num(q.banda,0,4,2)),foco:(Array.isArray(q.foco)?q.foco:[]).filter(a=>a in AREAS),set,g,dias,album:Math.round(num(q.album,0,16,0)),hechos:num(q.hechos,0,1e6,0),ruta:q.ruta&&/^\d{4}-\d\d-\d\d$/.test(q.ruta.dia)&&Array.isArray(q.ruta.ids)?{dia:q.ruta.dia,ids:q.ruta.ids.filter(x=>/^[a-z]+$/i.test(x)),ok:Math.round(num(q.ruta.ok,0,9,0)),fin:!!q.ruta.fin}:null}}
 if(!Object.keys(p).length)return false;st.p=p;st.min=num(o.min,5,30,15);st.cur=Object.hasOwn(p,o.cur)?o.cur:Object.keys(p)[0];return true};
export const iniciar=()=>{try{cargar(JSON.parse(localStorage.getItem(KEY)))}catch(e){}};
