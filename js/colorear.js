// Estudio de pintura. Tocar rellena una zona; arrastrar pinta sin salirse de ella.
import {FIG,mini} from './figuras.js';
import {AK,AN,EX,S} from './arte.js';
const mk=(t,c,h,f)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(f)e.onclick=f;return e};
export const TINTAS=[['#f0324f','Rojo'],['#ff8a1f','Naranja'],['#ffd22e','Amarillo'],['#57c84d','Verde'],['#29b6c9','Turquesa'],['#2f6fed','Azul'],['#8a4fd0','Morado'],['#ff7fb5','Rosado'],['#8a5432','Café'],['#2b2140','Negro'],['arco','Arcoíris'],['puntos','Puntitos'],['brillo','Escarcha']];
/* ---- dibujos guardados en el equipo ---- */
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('brinco-dibujos',1);r.onupgradeneeded=()=>r.result.createObjectStore('d');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const op=async(m,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('d',m),q=f(t.objectStore('d'));t.oncomplete=()=>{ok(q.result);d.close()};t.onerror=()=>{no(t.error);d.close()}})};
export const obras=async()=>{try{const k=await op('readonly',s=>s.getAllKeys()),v=await op('readonly',s=>s.getAll());return k.map((x,i)=>({id:x,...v[i]})).sort((a,b)=>b.t-a.t)}catch(e){return[]}};
export const borraObra=id=>op('readwrite',s=>s.delete(id)).catch(()=>{});
const guarda=(id,pinta,vista)=>op('readwrite',s=>s.put({pinta,vista,t:Date.now()},id)).catch(()=>{});
const lee=id=>op('readonly',s=>s.get(id)).catch(()=>null);
const blob=c=>new Promise(r=>c.toBlob(r,'image/png'));
const SELLOS=['mariposa','colibri','delfin','orquidea','rana','pollo','jaguar','conejo'];
const ICO={pincel:'<path d="M58 8Q92 2 92 32L52 68 34 50Z" fill="#ffb02e"/><path d="M34 50 52 68 44 78 24 58Z" fill="#8a97a6"/><path d="M24 58 44 78Q36 96 8 92 20 84 18 74 18 62 24 58Z" fill="#e8296c"/>',borra:'<path d="M40 14H84L62 66H18Z" fill="#ff8fb4"/><path d="M18 66H62L56 84H12Z" fill="#fff"/><path d="M84 14 62 66 56 84 80 32Z" fill="#d85c88"/>',atras:'<path d="M40 18 14 42 40 66V50H60Q76 50 76 64T60 78H34V92H62Q92 90 92 64T62 34H40Z" fill="#2f6fed"/>',hoja:'<path d="M20 8H62L82 28V92H20Z" fill="#fff" stroke="#8a97a6" stroke-width="5"/><path d="M62 8V28H82Z" fill="#c9d3dc"/><path d="M50 42V74M34 58H66" stroke="#57b84d" stroke-width="10" stroke-linecap="round"/>',sello:'<path d="M50 6 62 36 95 38 69 58 78 90 50 72 22 90 31 58 5 38 38 36Z" fill="#ffd22e" stroke="#f08a00" stroke-width="5" stroke-linejoin="round"/>',sig:'<path d="M34 12 74 50 34 88" fill="none" stroke="currentColor" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>',ant:'<path d="M66 12 26 50 66 88" fill="none" stroke="currentColor" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>',todas:'<g fill="#e8296c"><rect x="10" y="10" width="34" height="34" rx="9"/><rect x="56" y="56" width="34" height="34" rx="9"/></g><g fill="#1aa39a"><rect x="56" y="10" width="34" height="34" rx="9"/><rect x="10" y="56" width="34" height="34" rx="9"/></g>'};
export function estudio(host,{blanco=false,inicio=0,say=()=>{},pop=()=>{},fiesta=()=>{},grande=false,alCambiar=()=>true}={}){
 let pend=null,i=inicio%FIG.length,vivo=true,N=800,H=800,tinta=TINTAS[0][0],modo='pincel',sello=0,hue=0,sucio=false,hist=[],ids,zonas=[],tocadas=new Set(),celebrada=false,cargando=0;
 const w=mk('div','estudio'+(blanco?' blanco':'')),mesa=mk('div','mesaP'),hojaE=mk('div','hojaP'),cv=mk('canvas'),ln=mk('div','lineas'),pal=mk('div','paleta'),he=mk('div','herr');
 hojaE.append(cv,ln);mesa.append(hojaE);w.append(he,mesa,pal);host.append(w);
 const x=cv.getContext('2d',{willReadFrequently:false});
 if(blanco){const r=mesa.getBoundingClientRect();H=Math.round(N*Math.max(.45,Math.min(1.7,(r.height||1)/(r.width||1))))}
 cv.width=N;cv.height=H;hojaE.style.aspectRatio=`${N}/${H}`;hojaE.style.setProperty('--r',N/H);
 const tmp=mk('canvas');tmp.width=N;tmp.height=H;const t=tmp.getContext('2d');
 const esc=N/424,tr=c=>c.setTransform(esc,0,0,esc,12*esc,12*esc);
 /* patrones */
 const pat={};for(const k of['puntos','brillo']){const c=mk('canvas');c.width=c.height=64;const g=c.getContext('2d');if(k==='puntos'){g.fillStyle='#ff7fb5';g.fillRect(0,0,64,64);g.fillStyle='#fff';for(const[a,b]of[[16,16],[48,48]]){g.beginPath();g.arc(a,b,10,0,7);g.fill()}}else{g.fillStyle='#b48cf0';g.fillRect(0,0,64,64);for(let j=0;j<46;j++){g.fillStyle=['#fff','#ffe27a','#8ef0e4','#ffb3d6'][j%4];g.beginPath();g.arc(Math.random()*64,Math.random()*64,1+Math.random()*2.4,0,7);g.fill()}}pat[k]=x.createPattern(c,'repeat')}
 const color=()=>tinta==='arco'?`hsl(${hue=(hue+5)%360} 92% 58%)`:pat[tinta]||tinta;
 const relleno=()=>{if(tinta!=='arco')return pat[tinta]||tinta;const g=x.createLinearGradient(0,0,N,H);['#f0324f','#ff8a1f','#ffd22e','#57c84d','#29b6c9','#2f6fed','#8a4fd0','#ff7fb5'].forEach((c,j)=>g.addColorStop(j/7,c));return g};
 /* mapa de zonas: cada píxel sabe a qué zona visible pertenece */
 const mapa=()=>{zonas=[];ids=null;if(blanco)return;const c=mk('canvas');c.width=N;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='rgb(1,0,0)';g.fillRect(0,0,N,H);tr(g);FIG[i].r.forEach((d,j)=>{g.fillStyle=`rgb(${(j+2)*6},0,0)`;g.fill(new Path2D(d))});const D=g.getImageData(0,0,N,H).data;ids=new Uint8Array(N*H);for(let k=0;k<ids.length;k++){const v=D[k*4];ids[k]=v<4?1:Math.min(FIG[i].r.length+1,Math.round(v/6))}};
 const mask=z=>zonas[z]??=(()=>{const c=mk('canvas');c.width=N;c.height=H;const g=c.getContext('2d'),I=g.createImageData(N,H),a=new Uint32Array(I.data.buffer);for(let k=0;k<a.length;k++)if(ids[k]===z)a[k]=0xff000000;g.putImageData(I,0,0);return c})();
 const acaba=()=>{pend?.();pend=null};
 const foto=()=>{acaba();const c=mk('canvas');c.width=N;c.height=H;c.getContext('2d').drawImage(cv,0,0);hist.push([c,new Set(tocadas)]);if(hist.length>8)hist.shift()};
 const limpio=()=>{x.globalCompositeOperation='source-over';x.fillStyle='#fff';x.fillRect(0,0,N,H)};
 const zona=(px,py)=>blanco?0:ids[Math.max(0,Math.min(H-1,py|0))*N+Math.max(0,Math.min(N-1,px|0))];
 const llena=(z,px,py)=>{if(blanco)return;const m=mask(z),fill=modo==='borra'?'#fff':relleno();t.globalCompositeOperation='source-over';t.clearRect(0,0,N,H);t.fillStyle=fill;t.fillRect(0,0,N,H);t.globalCompositeOperation='destination-in';t.drawImage(m,0,0);
  const c=mk('canvas');c.width=N;c.height=H;c.getContext('2d').drawImage(tmp,0,0);const t0=performance.now(),n=cargando,R=Math.hypot(N,H),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;const paso=a=>{if(!vivo||n!==cargando)return;const k=quieto?1:Math.min(1,(a-t0)/420);if(k<1){x.save();x.beginPath();x.arc(px,py,R*k*k+12,0,7);x.clip();x.drawImage(c,0,0);x.restore();requestAnimationFrame(paso)}else{x.drawImage(c,0,0);pend=null}};
  pend=()=>{cargando++;x.drawImage(c,0,0)};
  requestAnimationFrame(paso);marca(z)};
 const marca=z=>{if(modo==='borra')tocadas.delete(z);else if(z>1)tocadas.add(z);sucio=true;if(!blanco&&!celebrada&&FIG[i].r.every((_,j)=>tocadas.has(j+2)||!visible(j+2))){celebrada=true;setTimeout(()=>{if(!vivo)return;hojaE.classList.add('vive');fiesta();say('¡Qué lindo te quedó!');sg.classList.add('late');setTimeout(()=>hojaE.classList.remove('vive'),2600)},650)}};
 let vis={};const visible=z=>vis[z]??=(()=>{let n=0;for(let k=0;k<ids.length;k+=7)if(ids[k]===z&&++n>40)return true;return false})();
 const grosor=()=>(modo==='borra'?1.5:1)*(grande?62:46)*(blanco?.72:1);
 const trazo=(a,b,z)=>{const g=grosor(),x0=Math.max(0,Math.floor(Math.min(a[0],b[0])-g)),y0=Math.max(0,Math.floor(Math.min(a[1],b[1])-g)),x1=Math.min(N,Math.ceil(Math.max(a[0],b[0])+g)),y1=Math.min(H,Math.ceil(Math.max(a[1],b[1])+g)),bw=x1-x0,bh=y1-y0;if(bw<1||bh<1)return;const libre=blanco||modo==='borra',c=libre?x:t;if(!libre){t.globalCompositeOperation='source-over';t.clearRect(x0,y0,bw,bh)}c.strokeStyle=modo==='borra'?'#fff':color();c.lineWidth=g;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(...a);c.lineTo(b[0]+.1,b[1]);c.stroke();if(!libre){t.globalCompositeOperation='destination-in';t.beginPath();t.save();t.rect(x0,y0,bw,bh);t.clip();t.drawImage(mask(z),0,0);t.restore();x.drawImage(tmp,x0,y0,bw,bh,x0,y0,bw,bh)}sucio=true};
 const pisa=(px,py)=>{const k=SELLOS[sello],im=new Image();im.onload=()=>{if(!vivo)return;const s=N*.2;x.save();x.translate(px,py);x.rotate(Math.random()*.6-.3);x.drawImage(im,-s/2,-s/2,s,s);x.restore();sucio=true};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">${AN[k]||EX[k]}</svg>`)};
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.x)*N/r.width,(e.clientY-r.y)*H/r.height]};
 const pts=new Map();
 cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);if(!pts.size)foto();pop();if(modo==='sello'){pisa(...p);return}pts.set(e.pointerId,{p,o:p,z:zona(...p),m:0,l:0});if(blanco||modo==='borra')trazo(p,p,0)};
 cv.onpointermove=e=>{const q=pts.get(e.pointerId);if(!q)return;const ev=e.getCoalescedEvents?.()||[];for(const k of ev.length?ev:[e]){const b=pos(k);if(!q.m&&Math.hypot(b[0]-q.o[0],b[1]-q.o[1])<22)continue;q.m=1;q.l+=Math.hypot(b[0]-q.p[0],b[1]-q.p[1]);trazo(q.p,b,q.z);q.p=b}};
 const fin=e=>{const q=pts.get(e.pointerId);if(!q)return;pts.delete(e.pointerId);if(!q.m){if(!blanco)llena(q.z,...q.o)}else if(!blanco&&modo!=='borra'&&q.l>130)marca(q.z)};
 cv.onpointerup=fin;cv.onpointercancel=e=>pts.delete(e.pointerId);
 /* guardar y abrir */
 const clave=()=>blanco?'pizarra':'f-'+FIG[i].id;
 const vistaDe=async()=>{const c=mk('canvas');c.width=N;c.height=H;const g=c.getContext('2d');g.drawImage(cv,0,0);if(!blanco){const im=new Image();await new Promise(r=>{im.onload=im.onerror=r;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(mini(FIG[i]).replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}" `).replace('<g fill="#fff"','<g fill="none"'))});g.drawImage(im,0,0,N,N)}return blob(c)};
 const salva=async()=>{if(!sucio)return;acaba();sucio=false;const k=clave(),c=mk('canvas');c.width=N;c.height=H;c.getContext('2d').drawImage(cv,0,0);const v=await vistaDe();await guarda(k,await blob(c),v)};
 const pon=async(voz=true)=>{const n=++cargando;hist=[];tocadas=new Set();celebrada=false;vis={};sg?.classList.remove('late');limpio();mapa();ln.innerHTML=blanco?'':mini(FIG[i]).replace('<g fill="#fff"','<g fill="none"');hojaE.classList.remove('entraP');void hojaE.offsetWidth;hojaE.classList.add('entraP');if(voz&&!blanco)say(FIG[i].n[0].toUpperCase()+FIG[i].n.slice(1));const g=await lee(clave());if(g?.pinta&&n===cargando&&vivo&&!sucio){try{const b=await createImageBitmap(g.pinta);if(n===cargando&&!sucio){const k=Math.min(N/b.width,H/b.height);x.drawImage(b,(N-b.width*k)/2,(H-b.height*k)/2,b.width*k,b.height*k)}}catch(e){}}};
 const ir=async k=>{if(alCambiar()===false)return;await salva();i=(k+FIG.length)%FIG.length;pop();pon()};
 /* botones */
 const bot=(k,et,f)=>{const b=mk('button','hb',S(ICO[k]),f);b.setAttribute('aria-label',et);return b};
 const elige=m=>{modo=m;bp.classList.toggle('on',m==='pincel');be.classList.toggle('on',m==='borra');bs?.classList.toggle('on',m==='sello')};
 const bp=bot('pincel','Pintar',()=>{elige('pincel');say('Pintar')}),be=bot('borra','Borrar',()=>{elige('borra');say('Borrar')});
 const bs=blanco?bot('sello','Figuritas para pegar',()=>{if(modo==='sello'){sello=(sello+1)%SELLOS.length}elige('sello');bs.innerHTML=S(AN[SELLOS[sello]]||EX[SELLOS[sello]]);pop()}):null;
 const ba=bot('atras','Deshacer',()=>{const h=hist.pop();if(h){pend=null;cargando++;x.drawImage(h[0],0,0);tocadas=h[1];sucio=true;pop()}});
 const bh=bot('hoja','Hoja limpia',()=>{foto();limpio();tocadas=new Set();celebrada=false;sucio=true;pop();say('Hoja limpia')});
 let sg,an;
 if(blanco)he.append(bp,be,bs,ba,bh);else{an=bot('ant','Figura anterior',()=>ir(i-1));sg=bot('sig','Otra figura',()=>ir(i+1));an.classList.add('flecha');sg.classList.add('flecha');const td=bot('todas','Ver todas las figuras',()=>album());he.append(bp,be,ba,bh,td);mesa.prepend(an);mesa.append(sg)}
 const album=async()=>{await salva();const ya=Object.fromEntries((await obras()).map(o=>[o.id,o.vista])),d=mk('div','todasP'),urls=[];FIG.forEach((f,k)=>{let h=mini(f);const v=ya['f-'+f.id];if(v){const u=URL.createObjectURL(v);urls.push(u);h=`<img src="${u}" alt="">`}const b=mk('button','',h,()=>{d.remove();urls.forEach(URL.revokeObjectURL);ir(k)});b.setAttribute('aria-label',f.n);d.append(b)});w.append(d)};
 TINTAS.forEach(([c,n],k)=>{const b=mk('button','tinta'+(k?'':' on'),'',()=>{tinta=c;if(modo!=='pincel')elige('pincel');[...pal.children].forEach(z=>z.classList.toggle('on',z===b));say(n);pop()});b.style.background=c==='arco'?'conic-gradient(#f0324f,#ff8a1f,#ffd22e,#57c84d,#29b6c9,#2f6fed,#8a4fd0,#ff7fb5,#f0324f)':c==='puntos'?'radial-gradient(#fff 28%,#ff7fb5 32%) 0 0/16px 16px':c==='brillo'?'radial-gradient(#ffe27a 18%,transparent 22%) 0 0/11px 11px,radial-gradient(#fff 16%,transparent 20%) 5px 6px/13px 13px,#b48cf0':c;b.setAttribute('aria-label',n);pal.append(b)});
 elige('pincel');pon();
 const oculta=()=>{if(document.hidden)salva()};document.addEventListener('visibilitychange',oculta);
 return{i:()=>i,cerrar:async()=>{document.removeEventListener('visibilitychange',oculta);await salva();vivo=false}};
}
