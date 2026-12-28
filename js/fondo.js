// Escenario animado detrás de cada pantalla: SVG con movimiento y partículas en canvas
import {escenaSvg,montana} from './arte.js';
import {st} from './estado.js';
let W=-9,ps=[],cv,x,raf=0,w,h,caja;
const quieto=()=>st.set.calma||st.set.contraste||matchMedia('(prefers-reduced-motion:reduce)').matches;
const T={'-1':{n:14,c:['#fff6c9'],s:3,vy:-12,vx:5,a:1},0:{n:16,c:['#ff9cc0','#ffd22e','#fff'],s:6,vy:22,vx:14},1:{n:14,c:['#fff'],s:5,vy:-20,vx:2,o:1},2:{n:26,c:['#ffe27a','#d6ff8f'],s:4,vy:-5,vx:7,a:1},3:{n:34,c:['#fff'],s:4,vy:26,vx:-16}};
const cero=(p={},ini)=>{const t=T[W];p.x=Math.random()*w;p.y=ini?Math.random()*h:t.vy>0?-10:h+10;if(W===2&&!ini)p.y=h*(.4+Math.random()*.6);p.s=t.s*(.5+Math.random());p.c=t.c[Math.floor(Math.random()*t.c.length)];p.f=Math.random()*6.3;return p};
const dib=(now)=>{raf=0;if(document.hidden||quieto()||!cv)return;const t=T[W],s=now/1000;x.clearRect(0,0,w,h);for(const p of ps){p.x+=(t.vx+Math.sin(s+p.f)*14)/60;p.y+=t.vy*(p.s/t.s)/60;if(p.y<-14||p.y>h+14||p.x<-20||p.x>w+20)cero(p);x.globalAlpha=t.a?.35+.65*Math.abs(Math.sin(s*1.4+p.f)):.8;x.fillStyle=x.strokeStyle=p.c;x.beginPath();if(W===0)x.ellipse(p.x,p.y,p.s,p.s*.55,s+p.f,0,7);else x.arc(p.x,p.y,p.s,0,7);if(t.o){x.lineWidth=2;x.stroke()}else x.fill()}raf=requestAnimationFrame(dib)};
const medir=()=>{w=innerWidth;h=innerHeight;if(cv){cv.width=w;cv.height=h}};
export const arranca=()=>{if(!raf)raf=requestAnimationFrame(dib)};
export const fondo=n=>{caja??=document.querySelector('#fondo');if(n!==W){W=n;caja.innerHTML=n<0?montana():escenaSvg(n);cv=document.createElement('canvas');caja.append(cv);x=cv.getContext('2d');medir();ps=Array.from({length:T[n].n},()=>cero({},1))}if(quieto())x.clearRect(0,0,w,h);arranca()};
addEventListener('resize',medir);document.addEventListener('visibilitychange',arranca);
