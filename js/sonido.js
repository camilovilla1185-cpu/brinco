// Efectos, música generada y voz del dispositivo
import {st} from './estado.js';
let ac,mus;
const ctx=()=>{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();mus??=(()=>{const g=ac.createGain();g.gain.value=0;g.connect(ac.destination);return g})();return ac};
const nota=(f,d,t,v,tipo,out)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)};
const marimba=(f,d,t,v,out)=>{nota(f,d,t,v,'sine',out);nota(f*4,d*.25,t,v*.28,'sine',out)};
export const tone=(f,d=.18,w=0,t='triangle',v=.16)=>{if(!st.set.sonido)return;try{ctx();nota(f,d,ac.currentTime+w,st.set.calma?v/2:v,t,ac.destination)}catch(e){}};
export const tecla=f=>{if(!st.set.sonido)return;try{ctx();marimba(f,.9,ac.currentTime,.24,ac.destination)}catch(e){}};
export const good=()=>[523,659,784,1047].forEach((f,i)=>tone(f,.24,i*.08));
export const oops=()=>{tone(260,.16,0,'sine',.12);tone(208,.24,.13,'sine',.12)};
export const pop=()=>tone(500+Math.random()*400,.12,0,'sine');
export const fanfarria=()=>[523,523,659,784,659,784,1047].forEach((f,i)=>tone(f,.3,i*.13));
// Música: escala pentatónica; un motivo por mundo
const E5=[0,2,4,7,9],MOT=[{r:262,t:.42,m:[0,2,4,2,3,2,1,-1,0,1,2,4,3,1,0,-1]},{r:294,t:.3,m:[0,-1,2,3,4,-1,3,2,1,-1,2,4,5,4,2,-1]},{r:220,t:.4,m:[0,2,-1,4,5,-1,4,2,1,3,-1,5,4,-1,2,-1]},{r:262,t:.28,m:[0,2,4,5,4,2,3,1,0,2,4,7,5,4,2,-1]}];
const hz=(r,i)=>r*2**(Math.floor(i/5)+E5[(i%5+5)%5]/12);
let paso=0,prox=0,mundo=1,reloj;
const bucle=()=>{if(!ac||ac.state!=='running')return;const m=MOT[mundo],ds=m.t*(st.set.calma?1.5:1);if(prox<ac.currentTime)prox=ac.currentTime+.05;while(prox<ac.currentTime+.6){const i=m.m[paso%16],v=Math.floor(paso/16)%4;if(i>=0&&!(v===3&&paso%2))marimba(hz(m.r,i+(v===2?2:0)),.7,prox,.09,mus);if(paso%8===0)nota(hz(m.r/2,[0,3,1,2][v]),ds*7,prox,.1,'triangle',mus);if(paso%4===2)nota(hz(m.r,[2,4,3,4][v]),.3,prox,.035,'sine',mus);paso++;prox+=ds}};
export const musica=(w,on=true)=>{if(w!=null&&w!==mundo){mundo=w;paso=0}try{if(!on||!st.set.musica||document.hidden){if(ac&&mus)mus.gain.setTargetAtTime(0,ac.currentTime,.2);clearInterval(reloj);reloj=0;return}ctx();mus.gain.setTargetAtTime(st.set.calma?.3:.55,ac.currentTime,.4);reloj||=setInterval(bucle,200)}catch(e){}};
export const callar=()=>{try{speechSynthesis.cancel()}catch(e){}};
export const hayVoz=()=>{try{return speechSynthesis.getVoices().some(v=>v.lang.startsWith('es'))}catch(e){return false}};
export const say=t=>{if(!st.set.voz||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices(),w=['es-CO','es-419','es-MX','es-US','es'].map(l=>v.find(x=>x.lang.replace('_','-').startsWith(l))).find(Boolean);if(w)u.voice=w;u.lang=w?w.lang:'es-MX';u.rate=.9;u.pitch=1.12;if(mus&&reloj){mus.gain.setTargetAtTime(.15,ac.currentTime,.1);u.onend=()=>mus.gain.setTargetAtTime(reloj?(st.set.calma?.3:.55):0,ac.currentTime,.4)}speechSynthesis.speak(u)}catch(e){}};
