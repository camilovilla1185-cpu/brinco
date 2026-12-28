// Utilidades de interfaz: azar, creación de nodos y arrastrar o tocar
export const $=s=>document.querySelector(s);
export const R=n=>Math.floor(Math.random()*n);
export const pick=a=>a[R(a.length)];
export const rng=(a,b)=>a+R(b-a+1);
export const seq=n=>Array.from({length:n},(_,i)=>i);
export const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
export const mk=(t,c,html,fn)=>{const e=document.createElement(t);if(c)e.className=c;if(html!=null)e.innerHTML=html;if(fn)e.onclick=fn;return e};
let sel=null;
export const unsel=()=>{sel?.classList.remove('sel');sel=null};
export const drag=(el,drop)=>{let x,y,m=0,on=0;const tap=()=>{const same=sel===el;unsel();if(!same){sel=el;el.classList.add('sel')}};
 el.onpointerdown=e=>{on=1;m=0;x=e.clientX;y=e.clientY;el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(!on)return;const a=e.clientX-x,b=e.clientY-y;if(Math.hypot(a,b)>8)m=1;if(m){el.classList.add('dr');el.style.transform=`translate(${a}px,${b}px) scale(1.1)`}};
 const end=e=>{if(!on)return;on=0;el.classList.remove('dr');el.style.transform='';if(e.type==='pointercancel')return;if(!m)return tap();unsel();const z=[...document.querySelectorAll('.zone')].map(z=>{const r=z.getBoundingClientRect();return[z,Math.hypot(r.x+r.width/2-e.clientX,r.y+r.height/2-e.clientY),r.width]}).sort((a,b)=>a[1]-b[1])[0];if(z&&z[1]<z[2]*.8)drop(el,z[0])};
 el.onpointerup=end;el.onpointercancel=end;el.onclick=e=>{if(e.detail===0)tap()};el._drop=drop};
export const zone=el=>{el.classList.add('zone');el.addEventListener('click',()=>{if(sel){const s=sel;unsel();s._drop(s,el)}});return el};
