// Visites : on entre dans les bâtiments de la balade, et on monte dans les montgolfières. Chargé à la première visite seulement.
import mkKit from './kit.js';
const ROOM={college:()=>import('./college.js'),lycee:()=>import('./lycee.js'),iveco:()=>import('./iveco.js'),irup:()=>import('./irup.js'),stand:()=>import('./stand.js')};
export const KEYS=['college','lycee','iveco','irup'];
export default function init(G){
const {T,R,cam,PI,RM,VIS,$}=G,K=mkKit(G),V=K.V;
const el=(t,c,x,at)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;for(const k in at||{})e.setAttribute(k,at[k]);return e};
document.head.appendChild(el('style',null,`
#vi{position:fixed;inset:0;z-index:20;pointer-events:none;color:var(--ink)}#vi[hidden]{display:none}
#vi>*{pointer-events:auto}
#vi .vt{position:absolute;left:max(3vw,14px);top:14px;display:flex;align-items:center;gap:14px;pointer-events:none}
#vi .vt>button{pointer-events:auto}
#vi .vt p{margin:0;font-size:13px;line-height:1.3;color:#e8e1d3;text-shadow:0 1px 6px rgba(0,0,0,.8)}#vi .vt h2{font-size:26px;text-shadow:0 1px 10px rgba(0,0,0,.7)}
#vi .b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.24);background:rgba(13,14,17,.78);font:600 15px Saira,sans-serif;white-space:nowrap;transition:background .2s,border-color .2s}
#vi .b:hover{background:rgba(48,49,54,.92)}#vi .b.go{background:#d42d12;border-color:#d42d12;color:#fff}#vi .b.go:hover{background:#b8240c}
#vi .vb{position:absolute;left:0;right:0;bottom:max(18px,env(safe-area-inset-bottom));display:grid;justify-items:center;gap:10px;pointer-events:none;padding:0 14px}
#vi .vb>*{pointer-events:auto}
#vi .va{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}#vi .va:empty{display:none}
#vi .vn{display:flex;gap:4px;padding:5px;border-radius:999px;background:rgba(13,14,17,.78);border:1px solid rgba(255,255,255,.14);max-width:100%;overflow-x:auto;scrollbar-width:none}#vi .vn::-webkit-scrollbar{display:none}
#vi .vn button{flex:none;min-height:44px;padding:6px 16px;border:0;border-radius:999px;background:none;font:600 15px Saira,sans-serif;color:#d9d2c5;white-space:nowrap;transition:background .2s,color .2s}
#vi .vn button:hover{background:rgba(255,255,255,.1)}#vi .vn button[aria-current=true]{background:var(--ink);color:#16161a}
#vi .vc{margin:0;max-width:62ch;padding:10px 16px;border-radius:14px;background:rgba(13,14,17,.8);font-size:15px;line-height:1.45;text-align:center;text-wrap:pretty}#vi .vc:empty{display:none}@media(min-aspect-ratio:1/1){#vi .vc.q{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip:rect(0 0 0 0)}}
#vi .tip{position:absolute;left:0;top:0;padding:5px 12px;border-radius:999px;background:rgba(13,14,17,.88);font:600 13px Saira,sans-serif;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .15s}#vi .tip.on{opacity:1}
body.vis-on :is(.panel,.map,#mm,.egg,#goto-b,#lite-b,#vw,.goto,.gauge,.ghd,.radp,.pcard,.achp,.ia-card,.ia-tip){display:none!important}
body.vis-load #fade::after{content:"On ouvre la porte…";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:600 15px Saira,sans-serif;color:#bdb6aa}
html.vis-lock{overflow:hidden}
@media(max-width:700px),(max-height:480px){#vi .vt h2{font-size:21px}#vi .vt p{font-size:12px}#vi .vt .b span{display:none}#vi .vt .b{min-width:44px;padding:8px 14px}#vi .vc{font-size:14px}}
@media(max-height:480px){#vi .vc{display:none}}
@media(prefers-reduced-motion:reduce){#vi *{transition:none!important}}`));
const ui=el('div',null,null,{id:'vi',role:'dialog','aria-modal':'true','aria-label':'Visite'});ui.hidden=true;
const vt=el('div','vt'),xb=el('button','b',null,{type:'button','aria-label':'Sortir'});xb.append('←',el('span',null,'Sortir'));const tb=el('div'),h2=el('h2'),sub=el('p');tb.append(h2,sub);vt.append(xb,tb);
const vb=el('div','vb'),cap=el('p','vc',null,{'aria-live':'polite'}),acts=el('div','va'),nav=el('div','vn',null,{role:'group','aria-label':'Points à voir'}),tip=el('div','tip',null,{'aria-hidden':'true'});vb.append(cap,acts,nav);ui.append(vt,vb,tip);document.body.appendChild(ui);
const fade=$('#fade'),slp=ms=>new Promise(r=>setTimeout(r,ms)),ease=k=>k*k*(3-2*k);
const coarse=matchMedia('(pointer:coarse)').matches;
let cur=null,busy=false,save=null,spot=0,mv=null,back=null;
const P0=V(),L0=V(),P1=V(),L1=V(),pos=V(),look=V(),tmp=V(),dirv=V();
let yaw=0,pit=0,yT=0,pT=0,drag=null,moved=0,hov=null,mx=0,my=0,hits=0,wheelT=0;
const cache={};

/* cadrage : un point de vue {pos,look} ou une surface à remplir {c,n,w,h} selon la forme de l'écran */
function frameOf(s,p,l){if(s.c){const a=cam.aspect,f=Math.tan(fovOf()*PI/360),room=a<1?.62:.7,d=Math.min(s.max||99,Math.max(s.h/2/f/room,s.w/2/(f*a)/(a<1?.93:.86)));l.set(...s.c);dirv.set(...s.n).normalize();p.copy(l).addScaledVector(dirv,d);const dy=(a<1?.1:.045)*d*f*2;l.y-=dy;p.y-=dy*(s.lift==null?.4:s.lift)}else{const q=cam.aspect<1&&s.posP?s:null;p.set(...(q?s.posP:s.pos));l.set(...(q&&s.lookP?s.lookP:s.look))}}
const fovOf=()=>cam.aspect<1?66:52;
function go(i,cut){const sp=cur.spots;if(i<0||i>=sp.length)return;const s=sp[i];if(spot!==i&&sp[spot].leave)sp[spot].leave();spot=i;P0.copy(pos);L0.copy(look);frameOf(s,P1,L1);const D=P0.distanceTo(P1);mv=cut||RM?null:{k:0,d:Math.min(2.1,.8+D*.16)};if(!mv){pos.copy(P1);look.copy(L1)}yT=pT=0;
 [...nav.children].forEach((b,k)=>b.setAttribute('aria-current',k===i?'true':'false'));const nb=nav.children[i];if(nb&&nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:nb.offsetLeft-nav.clientWidth/2+nb.offsetWidth/2,behavior:RM?'auto':'smooth'});
 setCap(s.text||'');setActs(s.acts);if(s.enter)s.enter()}
function setCap(t){cap.textContent=t;cap.classList.toggle('q',!!((spot>0||cur.quiet)&&!cur.spots[spot].say))}
function setActs(a){const had=acts.contains(document.activeElement);acts.textContent='';(typeof a==='function'?a():a||[]).forEach(o=>{const b=el('button','b'+(o.go?' go':''),o.t,{type:'button'});b.onclick=()=>{o.f();if(o.re)setActs(cur&&cur.spots[spot].acts)};acts.append(b)});if(had){const f=acts.querySelector('button')||nav.children[spot];f&&f.focus({preventScroll:true})}}
const api={go:i=>go(i),next:()=>go((spot+1)%cur.spots.length),setCap,refresh:()=>setActs(cur.spots[spot].acts),enter,exit,project:j=>leave(()=>G.enterPR(j),1),contact:m=>leave(()=>G.contact(m)),sfx:G.sfx,beep:G.beep,RM,toast:G.toast};
function hud(){h2.textContent=cur.title;sub.textContent=cur.sub;ui.setAttribute('aria-label','Visite : '+cur.title);nav.textContent='';cur.spots.forEach((s,i)=>{const b=el('button',null,s.t,{type:'button'});b.onclick=()=>go(i);nav.append(b)});ui.hidden=false}

/* post-traitement neutre pour l'intérieur */
function post(t){const u=G.finM.uniforms;u.night.value=0;u.gold.value=0;u.dayK.value=0;u.ex.value=cur.ex*1.16;u.grK.value=0;u.flK.value=0;u.spd.value=0;u.time.value=t;G.brightM.uniforms.th.value=1.7;G.WU.value=RM?0:t}
function camera(dt,t){if(mv){mv.k=Math.min(1,mv.k+dt/mv.d);const k=ease(mv.k);pos.lerpVectors(P0,P1,k);look.lerpVectors(L0,L1,k);if(mv.k>=1)mv=null}
 yaw+=(yT-yaw)*Math.min(1,dt*7);pit+=(pT-pit)*Math.min(1,dt*7);const fine=coarse||RM?0:1;
 cam.position.copy(pos);dirv.subVectors(look,pos);const d=dirv.length();const a=Math.atan2(dirv.x,dirv.z)+yaw-mx*.035*fine,e=Math.max(-1.35,Math.min(1.35,Math.asin(dirv.y/d)+pit-my*.02*fine));if(!RM&&!mv)cam.position.y+=Math.sin(t*1.1)*.006;
 tmp.set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)).multiplyScalar(d).add(cam.position);cam.up.set(0,1,0);cam.lookAt(tmp);
 const f=fovOf();if(Math.abs(cam.fov-f)>.01||cam.near!==.05){cam.fov=f;cam.near=.05;cam.updateProjectionMatrix()}}
function inside(dt,rdt,t){camera(Math.min(rdt,.1),t);if(cur.upd)cur.upd(dt,t);post(t);G.render()}

/* le monde reste figé pendant qu'on marche vers la porte */
function fly(from,to,sec,out){return new Promise(res=>{if(RM||!to){res();return}let k=0;const t0=performance.now(),p0=from.p.clone(),l0=from.l.clone(),q=new T.Vector3(),l=new T.Vector3();VIS.f=(dt,rdt,t)=>{k=Math.min(1,Math.max(k+Math.min(rdt,.1)/sec,(performance.now()-t0)/sec/1e3-.35));const e=out?1-Math.pow(1-k,3):k*k*(3-2*k);q.lerpVectors(p0,to.p,e);q.y+=Math.sin(e*PI)*(to.arc||0);l.lerpVectors(l0,to.l,Math.min(1,e*1.35));cam.position.copy(q);cam.lookAt(l);G.outdoor(t,l);G.render();if(k>=1){VIS.f=hold;res()}}})}
const hold=()=>{};// écran noir : rien à dessiner, le processeur charge la pièce
function camPose(){const l=V();cam.getWorldDirection(l).multiplyScalar(12).add(cam.position);return{p:cam.position.clone(),l,q:cam.quaternion.clone(),fov:cam.fov,near:cam.near}}
async function get(id,o){const k=id+(o&&o.k!=null?o.k:'');if(cache[k])return cache[k];const m=await ROOM[id]();const r=await m.default(K,api,o||{});r.P.traverse(q=>{if(q.isMesh&&q.geometry&&!q.geometry.boundingSphere)q.geometry.computeBoundingSphere()});return cache[k]=r}
async function compile(P){const r0=R.getRenderTarget();try{G.toRT();const c=R.compileAsync(P,cam);await Promise.race([c,slp(4000)])}catch(e){}R.setRenderTarget(r0)}
/* rend la mémoire vidéo ; three renverra tout si on revient */
function free(P){P.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)o.geometry.dispose();for(const m of[].concat(o.material||[]))for(const k of['map','normalMap','roughnessMap','metalnessMap','emissiveMap'])if(m[k]&&!G.keep(m[k]))m[k].dispose();if(o.isLight&&o.shadow&&o.shadow.map){o.shadow.map.dispose();o.shadow.map=null}})}

async function enter(id,o={}){if(busy||(cur&&cur.id===id+(o.k!=null?o.k:'')))return;busy=true;const first=!cur;if(first){save=camPose();back=document.activeElement;G.begin();document.body.classList.add('vis-on');document.documentElement.classList.add('vis-lock');VIS.f=hold}
 try{const rp=get(id,o);rp.catch(()=>{});
  if(first&&o.door){const f=fly(save,o.door,1.5);await slp(RM?0:1050);fade.classList.add('on');await Promise.all([f,slp(RM?350:450)])}else{fade.classList.add('on');await slp(380)}
  const lt=setTimeout(()=>document.body.classList.add('vis-load'),350);let r;try{r=await rp}finally{clearTimeout(lt)}
  if(cur){if(cur.leave)cur.leave();const old=cur.P;G.scene(null);free(old)}
  cur=r;cur.id=id+(o.k!=null?o.k:'');if(o.u!=null)save.u=o.u;G.scene(r.P);r.P.traverse(q=>{if(q.isDirectionalLight)q.shadow.needsUpdate=true});R.shadowMap.needsUpdate=true;spot=0;yaw=pit=yT=pT=0;
  if(r.enter)r.enter();frameOf(r.from||r.spots[0],pos,look);cam.position.copy(pos);cam.lookAt(look);cam.fov=fovOf();cam.near=.05;cam.updateProjectionMatrix();cam.updateMatrixWorld();await compile(r.P);
  document.body.classList.remove('vis-load');hud();VIS.f=inside;go(0);if(mv)mv.d=2.2;fade.classList.remove('on');G.sfx('door',.35);xb.focus({preventScroll:true});seen(id)}
 catch(e){console.warn('visite',e);document.body.classList.remove('vis-load');if(first||!cur){end();fade.classList.remove('on');G.fail&&G.fail(o)}else fade.classList.remove('on')}
 busy=false}
function end(){if(cur){if(cur.leave)cur.leave();const P=cur.P;if(P){G.scene(null);free(P)}}cur=null;ui.hidden=true;hov=null;tip.classList.remove('on');document.body.style.cursor='';document.body.classList.remove('vis-on','vis-load');document.documentElement.classList.remove('vis-lock');cam.fov=save.fov;cam.near=save.near;cam.position.copy(save.p);cam.quaternion.copy(save.q);cam.updateProjectionMatrix();VIS.f=null;G.end(save.u);if(back&&document.contains(back))try{back.focus({preventScroll:true})}catch(e){}back=null}
async function exit(){if(busy||!cur)return;busy=true;G.sfx('door',.3);const out=cur.out;ui.hidden=true;if(out)await out();else{fade.classList.add('on');await slp(380)}end();setTimeout(()=>fade.classList.remove('on'),RM?0:120);busy=false}
async function leave(f,keepDark){if(busy||!cur)return;busy=true;ui.hidden=true;fade.classList.add('on');await slp(380);end();busy=false;f();if(!keepDark)fade.classList.remove('on')}
const SEEN=new Set();function seen(id){SEEN.add(id);if(KEYS.every(k=>SEEN.has(k)))G.ach('visit')}

/* souris, doigt, molette, clavier */
const ray=new T.Raycaster(),pv=new T.Vector2();
function pick(e){if(!cur||!cur.hot||!cur.hot.length)return null;pv.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(pv,cam);const h=ray.intersectObjects(cur.hot,true)[0];if(!h)return null;let o=h.object;while(o&&!o.userData.hit)o=o.parent;return o?{o,uv:h.uv,h}:null}
const mine=e=>VIS.f&&cur&&!busy&&!(e.target.closest&&e.target.closest('#vi button,.vn'));
addEventListener('pointerdown',e=>{if(!mine(e)||e.button>0)return;moved=0;const s=cur.spots[spot],p=s.draw&&!mv?pick(e):null;if(p&&p.o===s.draw){drag={d:p.o,x:e.clientX,y:e.clientY};s.onDraw(p.uv,true);return}drag={x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(!VIS.f||!cur)return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved+=Math.abs(dx)+Math.abs(dy);if(drag.d){const p=pick(e),s=cur.spots[spot];if(p&&p.o===drag.d&&s.onDraw)s.onDraw(p.uv,false)}else{const lim=cur.spin||1.25;yT=Math.max(-lim,Math.min(lim,yT+dx*.0042));pT=Math.max(-.6,Math.min(.6,pT+dy*.0032))}drag.x=e.clientX;drag.y=e.clientY;return}
 const n=performance.now();if(n-hits<70||e.pointerType==='touch')return;hits=n;const p=mine(e)?pick(e):null,o=p&&p.o;if(o!==hov){if(hov&&hov.userData.hover)hov.userData.hover(false);hov=o;if(o&&o.userData.hover)o.userData.hover(true);document.body.style.cursor=o?'pointer':'';if(o&&o.userData.tip&&cur.spots[spot].draw!==o){tip.textContent=o.userData.tip;tip.classList.add('on')}else tip.classList.remove('on')}
 if(hov)tip.style.transform=`translate(${Math.min(innerWidth-tip.offsetWidth-8,e.clientX+16)}px,${e.clientY+18}px)`});
for(const ev of['pointerup','pointercancel','blur'])addEventListener(ev,()=>{drag=null});
addEventListener('click',e=>{if(!mine(e)||moved>10)return;const p=pick(e);if(p&&!(cur.spots[spot].draw===p.o))p.o.userData.hit(p.uv)});
addEventListener('wheel',e=>{if(!VIS.f||!cur||busy)return;const n=performance.now();if(n-wheelT<750||Math.abs(e.deltaY)<12)return;wheelT=n;const i=spot+(e.deltaY>0?1:-1);if(i>=0&&i<cur.spots.length)go(i)},{passive:true});
addEventListener('resize',()=>{if(VIS.f&&cur&&!mv){frameOf(cur.spots[spot],pos,look)}});
addEventListener('keydown',e=>{if(!VIS.f)return;const k=e.key;if(k==='Tab'){const f=[...ui.querySelectorAll('button')];if(f.length&&!ui.hidden){const a=f.indexOf(document.activeElement);if(a<0||(e.shiftKey&&a===0)||(!e.shiftKey&&a===f.length-1)){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}e.stopImmediatePropagation();return}
 if(k==='Enter'||k===' '||k==='p'||k==='P'){return}if(k==='Escape'){exit()}else if(cur&&!busy&&(k==='ArrowRight'||k==='ArrowDown'||k==='PageDown'))go(Math.min(spot+1,cur.spots.length-1));else if(cur&&!busy&&(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'))go(Math.max(0,spot-1));else if(k.length>1&&!/^(Arrow|Page)/.test(k))return;
 if(!e.ctrlKey&&!e.metaKey)e.preventDefault();e.stopImmediatePropagation()},true);
xb.onclick=exit;

/* montgolfière : même tableau de bord, mais dans le vrai paysage */
async function flight(i,o={}){if(busy||cur)return;busy=true;save=camPose();back=document.activeElement;G.begin();document.body.classList.add('vis-on');document.documentElement.classList.add('vis-lock');VIS.f=hold;let r=null;
 try{const mp=import('./nacelle.js');mp.catch(()=>{});const f=fly(save,o.door,1.7);await slp(RM?0:1250);fade.classList.add('on');await Promise.all([f,slp(RM?350:450)]);const lt=setTimeout(()=>document.body.classList.add('vis-load'),350);
  try{r=await (await mp).default(K,api,{i,save,cam,camera:(dt,t)=>camera(dt,t),post:G.outdoor,view:(p,l)=>{pos.copy(p);look.copy(l)}})}finally{clearTimeout(lt)}
  cur=r;cur.id='bal'+i;spot=0;yaw=pit=yT=pT=0;hud();r.place(0);frameOf(r.spots[0],pos,look);cam.position.copy(pos);cam.lookAt(look);cam.fov=fovOf();cam.near=.05;cam.updateProjectionMatrix();await compile(G.S);document.body.classList.remove('vis-load');
  let k=0;VIS.f=(dt,rdt,t)=>{const d=Math.min(rdt,.1);r.fly(d,t);camera(d,t);G.outdoor(t,null);r.after&&r.after(t);G.render()};go(o.pre!=null?o.pre:0,1);fade.classList.remove('on');G.sfx('whoosh',.8);xb.focus({preventScroll:true});G.ach('fly')}
 catch(e){console.warn('vol',e);cur=null;if(r&&r.leave)r.leave();document.body.classList.remove('vis-load');end();fade.classList.remove('on');G.fail&&G.fail({bal:i})}
 busy=false}
window.__vi={enter,exit,flight,go:i=>go(i),get cur(){return cur},get busy(){return busy},pick};
return{enter,exit,flight,pre:id=>ROOM[id]?get(id).catch(()=>{}):0}}
