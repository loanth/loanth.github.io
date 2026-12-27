// Interactivité des compétences (ballons) et des services (pit lane). Chargé par app.js une fois le monde construit.
export default function init(G){
const {visit,VIS,T,S,cam,PI,ACT,ONF,BAL,PIT,PROJ,enterPR,goF,toast,RM,MOB,$,state,L,N}=G;
if(!T||!S||!BAL||!PIT||!ACT||!ONF)return;
const el=(tag,cls,txt,at)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(at)for(const k in at)e.setAttribute(k,at[k]);return e};
const NB=' ';
const coarse=matchMedia('(pointer:coarse)').matches;
const lerp=(a,b,k)=>a+(b-a)*k;
const stSafe=()=>{try{return state()}catch(e){return {u:0,view:0,pr:false,started:false}}};

/* ---------- styles ---------- */
const css=`
.ia-card{position:fixed;z-index:14;right:max(3vw,14px);top:78px;width:min(392px,calc(100vw - 28px));max-height:calc(100vh - 262px);overflow:auto;padding:22px 20px 18px;border-radius:20px;background:rgba(13,14,17,.84);backdrop-filter:blur(14px) saturate(1.3);-webkit-backdrop-filter:blur(14px) saturate(1.3);border:1px solid rgba(255,255,255,.14);box-shadow:0 18px 60px rgba(0,0,0,.5);color:var(--ink);pointer-events:auto;opacity:0;visibility:hidden;transform:translateX(24px) scale(.97);transition:opacity .3s,transform .45s cubic-bezier(.16,1,.3,1),visibility .45s;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.3) transparent;--c:#ff3b1f}
.ia-card.on{opacity:1;visibility:visible;transform:none}
.ia-card:focus{outline:none}
.ia-card:before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:var(--c);border-radius:20px 20px 0 0}
.ia-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);display:grid;place-items:center;padding:0;font-size:20px;line-height:1}
.ia-x:hover{background:rgba(255,255,255,.18)}
.ia-eb{font:600 12px Saira,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--c);padding-right:44px}
.ia-t{font:800 34px/1 'Saira Condensed',Impact,sans-serif;margin:4px 44px 0 0;text-wrap:balance}
.ia-p{margin:8px 0 0;color:var(--mute);font-size:15px}
.ia-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
.ia-chip{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:3px 12px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font-size:14px;transition:background .2s,border-color .2s,transform .2s}
.ia-chip:hover{background:rgba(255,255,255,.16);transform:translateY(-1px)}
.ia-chip[aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}
.ia-chip i,.chips span i.ia-n{font:700 11px/1 Saira,sans-serif;font-style:normal;min-width:18px;height:18px;padding:0 5px;border-radius:9px;display:inline-grid;place-items:center;background:rgba(255,59,31,.9);color:#fff;margin-left:6px}
.ia-chip i{margin-left:0}.ia-chip[aria-pressed=true] i{background:rgba(0,0,0,.35)}
.ia-sub{font:700 13px Saira,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--lime);margin:16px 0 6px}
.ia-list{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:5px}
.ia-list li{position:relative;padding-left:20px;font-size:15px}
.ia-list li:before{content:"";position:absolute;left:2px;top:.55em;width:9px;height:5px;border-left:2px solid var(--c);border-bottom:2px solid var(--c);transform:rotate(-45deg) translateY(-30%)}
.ia-pj{display:flex;align-items:center;gap:10px;padding:7px 8px 7px 12px;border-radius:12px;background:rgba(255,255,255,.06);margin-top:6px}
.ia-pj>div{flex:1;min-width:0}.ia-pj b{display:block;font-weight:600;font-size:15px}.ia-pj span{display:block;font-size:12.5px;color:var(--mute);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ia-b{display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.07);font:600 14px Saira,sans-serif;white-space:nowrap;transition:background .2s,transform .2s}
.ia-b:hover{background:rgba(255,255,255,.16);transform:translateY(-1px)}
.ia-b.go{background:#d42d12;border-color:#d42d12;color:#fff;min-height:44px;padding:8px 18px}.ia-b.go:hover{background:#b8240c;border-color:#b8240c}
.ia-note{margin:10px 0 0;font-size:14px;color:var(--mute)}
.ia-act{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.ia-act.st{flex-wrap:nowrap;position:sticky;bottom:-18px;margin:12px -20px -18px;padding:12px 20px 18px;background:linear-gradient(rgba(16,17,20,0),rgb(16,17,20) 16px)}
.ia-hint{margin:14px 0 0;font-size:12.5px;color:var(--mute);display:flex;gap:8px;align-items:center}
.ia-hint:before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--c);box-shadow:0 0 10px var(--c)}
.ia-tip{position:fixed;left:0;top:0;z-index:15;pointer-events:none;padding:5px 12px;border-radius:999px;background:rgba(13,14,17,.85);border:1px solid rgba(255,255,255,.18);font:600 13px Saira,sans-serif;white-space:nowrap;opacity:0;transition:opacity .15s;color:var(--ink)}
.ia-tip.on{opacity:1}.ia-tip b{color:var(--red);font-weight:600}
#p-comp .chips span[role=button],#p-services .svc div[role=button]{cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#p-comp .chips span[role=button]{transition:background .2s,border-color .2s,transform .2s}
#p-comp .chips span[role=button]:hover,#p-comp .chips span.ia-hl{background:rgba(255,59,31,.22);border-color:var(--red);transform:translateY(-1px)}
#p-services .svc div[role=button]{position:relative;transition:background .2s,transform .2s,box-shadow .2s}
#p-services .svc div[role=button]:hover,#p-services .svc div.ia-hl{background:rgba(255,255,255,.14);transform:translateY(-2px)}
#p-services .svc div.ia-sel{background:rgba(255,59,31,.2);box-shadow:inset 0 0 0 1px var(--red)}
#p-services .svc div.ia-sel:after{content:"";position:absolute;right:12px;top:13px;width:11px;height:6px;border-left:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:rotate(-45deg)}
.ia-sum{margin-top:12px;padding:12px 14px;border-radius:12px;background:rgba(255,59,31,.12);border:1px solid rgba(255,59,31,.4);font-size:14px}
.ia-sum[hidden]{display:none}.ia-sum b{color:var(--lime)}.ia-sum .row{margin-top:8px}
.ia-sum .btn{min-height:40px;padding:6px 16px}
.ia-mh{margin:12px 0 0;font-size:13px;color:var(--mute)}
@media(max-width:700px){
.ia-card{left:0;right:0;bottom:0;top:auto;width:auto;max-height:58vh;border-radius:20px 20px 0 0;padding:26px 18px calc(22px + env(safe-area-inset-bottom));transform:translateY(40px)}
.ia-card:before{border-radius:20px 20px 0 0}
.ia-card:after{content:"";position:absolute;left:50%;top:9px;width:42px;height:4px;margin-left:-21px;border-radius:2px;background:rgba(255,255,255,.28)}
.ia-x{width:44px;height:44px;top:12px;right:10px}.ia-t{font-size:30px}
.ia-chip{min-height:40px;padding:4px 14px;font-size:15px}.ia-b{min-height:44px}.ia-act.st{margin:12px -18px -22px;padding:12px 18px calc(18px + env(safe-area-inset-bottom));bottom:-22px}.ia-pj span{white-space:normal}
}
@media(prefers-reduced-motion:reduce){.ia-card,.ia-chip,.ia-b,.ia-tip{transition:none!important}}
`;
document.head.appendChild(el('style',null,css));

/* ---------- données ---------- */
const FAM=[
 {c:'#ff3b1f',p:"Du site à l'appli : le web, le mobile et le bureau."},
 {c:'#f0a323',p:"Modéliser, interroger et faire vivre les données."},
 {c:'#27b58f',p:"De bonnes bases pour protéger le site et ses utilisateurs."},
 {c:'#4a9bff',p:"Des échanges rapides et fiables entre le site et ses serveurs."}];
const techOf=j=>String(PROJ[j][2]).toLowerCase().split('·').map(s=>s.trim());
function projFor(skill){const s=skill.toLowerCase().trim(),out=[];
 PROJ.forEach((p,j)=>{if(techOf(j).some(t=>t===s||(s!=='react'&&(' '+t+' ').includes(' '+s+' '))))out.push(j)});return out}
const SVC=[
 {d:"Une vitrine claire pour présenter ton activité et te faire contacter.",inc:["Pages sur mesure, pensées pour le mobile","Formulaire de contact","Aide à la mise en ligne","Un design à ton image"],rel:['Site pour ostéopathe','Site cloud computing']},
 {d:"Un site qui vit : comptes, contenus modifiables, rendez-vous, données.",inc:["Base de données (MySQL, PostgreSQL)","Espace d'administration pour tes contenus","Comptes et rôles utilisateurs","Calendriers, formulaires, statistiques"],rel:['Site pour ostéopathe','Ktube','BB&OW','Kitar']},
 {d:"Ton site est vieux ou lent ? On garde l'utile et on refait le reste.",inc:["Regard rapide sur l'existant","Design remis au goût du jour, adapté au mobile","Code allégé, pages plus rapides","Tes contenus conservés"],rel:[],n:"Envoie-moi l'adresse de ton site : je te dis ce que je garderais."},
 {d:"Des outils sur mesure, sur le web, le mobile ou le bureau.",inc:["Application web ou de bureau","Appli mobile (React Native)","Gestion de données et d'utilisateurs","Interface simple à prendre en main"],rel:['Ktube','SyncUp','GestImmo','GestUti']},
 {d:"Un avis clair avant de te lancer, ou quand ça bloque.",inc:["Choix des technologies adaptées","Cadrage de ton besoin","Bonnes pratiques de sécurité","Conseils sur l'hébergement"],rel:[],n:"On en parle au téléphone ou par écrit, sans engagement."},
 {d:"Pour que ton site soit trouvé, en commençant par de bonnes bases.",inc:["Structure de page et balises propres","Vitesse de chargement","Affichage sur mobile","Contenus pensés pour ta recherche"],rel:[],n:"Pas de promesse de première place : un site sain, qui se fait trouver."}];

/* ---------- carte ---------- */
const card=el('div','ia-card',null,{role:'dialog','aria-modal':'false',tabindex:'-1','aria-label':'Détails'});
const body=el('div');const xb=el('button','ia-x','×',{type:'button','aria-label':'Fermer'});card.append(xb,body);document.body.appendChild(card);
for(const ev of['click','pointerdown','pointermove','wheel'])card.addEventListener(ev,e=>e.stopPropagation());
const tip=el('div','ia-tip',null,{'aria-hidden':'true'});document.body.appendChild(tip);
let cur=null,lastFocus=null,u0=0;
function close(){if(!cur)return;const c=cur;cur=null;card.classList.remove('on');if(c.k==='b')BAL[c.i]&&(BAL[c.i].sel=0);else PB[c.i]&&(PB[c.i].sel2=0);
 if(lastFocus&&document.contains(lastFocus)&&card.contains(document.activeElement))try{lastFocus.focus({preventScroll:true})}catch(e){}lastFocus=null}
xb.onclick=close;
addEventListener('keydown',e=>{if(e.key==='Escape'&&cur){close()}});
function openCard(k,i){if(cur&&cur.k===k&&cur.i===i)return;const same=!!cur;if(!same)lastFocus=document.activeElement;
 if(cur){if(cur.k==='b')BAL[cur.i].sel=0;else PB[cur.i].sel2=0}cur={k,i,sk:null};
 if(k==='b'){BAL[i].sel=1;u0=BAL[i].s/L;renderB()}else{PB[i].sel2=1;u0=PIT.i/N;renderP()}
 if(innerWidth<=700)document.querySelectorAll('.panel.sec.open').forEach(p=>p.classList.remove('open'));card.classList.add('on');setTimeout(()=>{try{if(!MOB||!coarse)card.focus({preventScroll:true})}catch(e){}},40)}
function head(eb,t,p,c){card.style.setProperty('--c',c);card.setAttribute('aria-label',eb+' : '+t);body.textContent='';body.append(el('div','ia-eb',eb),el('h3','ia-t',t));if(p)body.append(el('p','ia-p',p))}
function prRow(j,skill){const r=el('div','ia-pj'),d=el('div');d.append(el('b',null,PROJ[j][0]),el('span',null,PROJ[j][2]));
 const b=el('button','ia-b','Voir le projet',{type:'button','aria-label':'Voir le projet '+PROJ[j][0]});b.onclick=()=>{close();try{enterPR(j)}catch(e){console.warn(e)}};r.append(d,b);return r}
function toContact(text,focusMsg){close();const f=$('#cf'),m=f&&f.querySelector('[name=m]');
 if(m){const v=m.value.trim();if(!v||m.dataset.ia==='1'){m.value=text;m.dataset.ia='1'}else if(!v.includes(text.trim()))m.value=v+'\n\n'+text}
 try{goF(1)}catch(e){}
 if(!m)return;let tries=0,lastY=-1,still=0;const iv=setInterval(()=>{tries++;const y=scrollY,on=$('#p-contact')&&$('#p-contact').classList.contains('on');still=Math.abs(y-lastY)<1?still+1:0;lastY=y;
  if((on&&still>=2)||tries>34||(RM&&tries>2)){clearInterval(iv);try{m.focus({preventScroll:true});m.setSelectionRange(m.value.length,m.value.length)}catch(e){}if(focusMsg)toast(focusMsg,3.2)}},150)}
function renderB(){const q=BAL[cur.i],fam=FAM[q.gi]||FAM[0];head('Compétences',q.name,fam.p,fam.c);
 const chips=el('div','ia-chips',null,{role:'group','aria-label':'Compétences : '+q.name}),det=el('div',null,null,{'aria-live':'polite'});
 const show=sk=>{cur.sk=sk;chips.querySelectorAll('.ia-chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===sk?'true':'false'));det.textContent='';
  if(!sk){q.chipHot=0;det.append(el('p','ia-hint',coarse?'Touche une compétence pour voir mes projets. Garde le doigt sur le ballon pour le chauffer.':'Clique une compétence pour voir mes projets. Maintiens le clic sur le ballon pour le chauffer.'));return}
  const js=projFor(sk);det.append(el('div','ia-sub',js.length?(js.length>1?'Utilisée dans '+js.length+' projets':'Utilisée dans 1 projet'):'Projets'));
  if(js.length)js.forEach(j=>det.append(prRow(j,sk)));
  else{det.append(el('p','ia-note',"Pas de projet en ligne pour celle-ci. Demande-moi des détails, j'en parle volontiers."));const a=el('div','ia-act'),b=el('button','ia-b go','Poser une question',{type:'button'});b.onclick=()=>toContact('Bonjour Loan, j\'ai une question sur : '+sk+'.\n\n','Message prêt. Pose ta question.');a.append(b);det.append(a)}};
 q.sk.forEach(s=>{const n=projFor(s).length,b=el('button','ia-chip',s,{type:'button','aria-pressed':'false','data-s':s});if(n)b.append(el('i',null,String(n),{'aria-label':n+' projet'+(n>1?'s':'')}));b.onclick=()=>show(cur.sk===s?null:s);b.onmouseenter=()=>{q.chipHot=1};b.onmouseleave=()=>{q.chipHot=0};chips.append(b)});
 const fa=el('div','ia-act'),fb=el('button','ia-b','Monter dans le ballon',{type:'button'}),gi=cur.i;fb.onclick=()=>board(gi);fa.append(fb);body.append(chips,det,fa);show(cur.pre||null);cur.pre=null}
const sel=new Set();
function devisList(k){const ks=sel.size?new Set([...sel,k]):new Set([k]);return [...ks].sort((a,b)=>a-b).map(i=>PIT.boxes[i].name)}
function devisText(names){return 'Bonjour Loan, je voudrais un devis pour : '+names.join(', ')+'.\n\nMon projet : '}
function renderP(){const k=cur.i,bx=PIT.boxes[k],sv=SVC[k]||{d:'',inc:[],rel:[]};head('Pit lane · Stand 0'+(k+1),bx.name,sv.d,'#ff3b1f');
 if(sv.inc.length){body.append(el('div','ia-sub','Ce que ça comprend'));const ul=el('ul','ia-list');sv.inc.forEach(t=>ul.append(el('li',null,t)));body.append(ul)}
 const rel=sv.rel.map(t=>PROJ.findIndex(p=>p[0]===t)).filter(j=>j>=0);
 if(rel.length){body.append(el('div','ia-sub','Exemples de mes projets'));rel.forEach(j=>body.append(prRow(j)))}else if(sv.n)body.append(el('p','ia-note',sv.n));
 const a=el('div','ia-act st'),tg=el('button','ia-b',sel.has(k)?'Retirer de ma sélection':'+ Ma sélection',{type:'button','aria-pressed':sel.has(k)?'true':'false'});
 const n=devisList(k).length,go=el('button','ia-b go','Demander un devis'+(n>1?' ('+n+')':''),{type:'button'});
 tg.onclick=()=>{toggleSel(k);renderP();tg.focus()};go.onclick=()=>{const names=devisList(k);toContact(devisText(names),'Message prêt. Décris ton projet et envoie.')};
 a.append(go,tg);const en=el('button','ia-b','Entrer dans le stand',{type:'button'});en.onclick=()=>stand(k);const ea=el('div','ia-act');ea.append(en);body.append(ea,a);
 body.append(el('p','ia-mh',"Sans engagement, je te réponds vite."))}

/* ---------- ballons : chaleur, ressort, étincelles ---------- */
const sparkN=140,sPos=new Float32Array(sparkN*3),sCol=new Float32Array(sparkN*3),sVel=new Float32Array(sparkN*3),sLife=new Float32Array(sparkN),sMax=new Float32Array(sparkN),sRGB=new Float32Array(sparkN*3);
let sAlive=0,sIdx=0;const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sPos,3));sg.setAttribute('color',new T.BufferAttribute(sCol,3));
const sMat=new T.PointsMaterial({size:.8,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,sizeAttenuation:true});
const sPts=new T.Points(sg,sMat);sPts.frustumCulled=false;sPts.visible=false;sPts.raycast=()=>{};S.add(sPts);
const _c=new T.Color(),_v=new T.Vector3();
function spark(p,col,vx,vy,vz,life){const i=sIdx;sIdx=(sIdx+1)%sparkN;if(sLife[i]<=0)sAlive++;sPos[i*3]=p.x;sPos[i*3+1]=p.y;sPos[i*3+2]=p.z;sVel[i*3]=vx;sVel[i*3+1]=vy;sVel[i*3+2]=vz;sLife[i]=sMax[i]=life;_c.set(col);sRGB[i*3]=_c.r;sRGB[i*3+1]=_c.g;sRGB[i*3+2]=_c.b;sPts.visible=true}
function sparksUpd(dt){if(!sAlive){sPts.visible=false;return}let a=0;for(let i=0;i<sparkN;i++){if(sLife[i]<=0)continue;sLife[i]-=dt;const k=Math.max(0,sLife[i]/sMax[i]);if(sLife[i]<=0){sCol[i*3]=sCol[i*3+1]=sCol[i*3+2]=0;sPos[i*3+1]=-1e4;continue}a++;
  sVel[i*3+1]-=7*dt;sVel[i*3]*=1-dt*.6;sVel[i*3+2]*=1-dt*.6;sPos[i*3]+=sVel[i*3]*dt;sPos[i*3+1]+=sVel[i*3+1]*dt;sPos[i*3+2]+=sVel[i*3+2]*dt;const f=Math.min(1,k*1.6);sCol[i*3]=sRGB[i*3]*f;sCol[i*3+1]=sRGB[i*3+1]*f;sCol[i*3+2]=sRGB[i*3+2]*f}
 sAlive=a;sg.attributes.position.needsUpdate=true;sg.attributes.color.needsUpdate=true}
const rnd=()=>Math.random()*2-1;
function basketPos(q,out){q.fl.localToWorld(out.set(0,-2.4,0));return out}
BAL.forEach((q,gi)=>{
 // levier : groupe intermédiaire pour monter sans toucher à ce que fait app.js sur fl
 const lift=new T.Group();q.g.add(lift);lift.add(q.fl);q.lift=lift;
 const fm=new T.MeshBasicMaterial({color:0xffd58a,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false});
 const flare=new T.Mesh(new T.ConeGeometry(.34,1.9,12,1,true),fm);flare.position.copy(q.flame.position);flare.position.y+=.35;flare.scale.set(1,.01,1);flare.visible=false;flare.raycast=()=>{};q.fl.add(flare);q.flare=flare;
 let bonus=0,base=q.em.emissiveIntensity;Object.defineProperty(q.em,'emissiveIntensity',{get:()=>base+bonus,set:v=>{base=v},configurable:true,enumerable:true});q.setBonus=v=>{bonus=v};
 Object.assign(q,{hot:0,hv:0,hov:0,held:0,chipHot:0,sel:0,ly:0,lv:0,hold:0,ph2:Math.random()*6});
 q.g.userData.onPick=()=>pickBal(gi);q.g.userData.onHover=(o,on)=>hoverBal(gi,on);ACT.push(q.g)});
function hoverBal(k,on,silent){const q=BAL[k];if(!q)return;if(on&&!q.hov&&!RM)q.lv+=1.8;q.hov=on?1:0;if(!silent)showTip(on?'<b>'+q.name+'</b> · '+(coarse?'touche':'clique')+' pour monter à bord':null)}
let noClick=0;
/* clic sur un ballon : on monte dans la nacelle (visite/nacelle.js). Une puce de compétence ouvre la fiche rapide. */
function pickBal(k,pre){if(performance.now()<noClick)return;const q=BAL[k];if(!q)return;if(!RM)q.lv+=2.4;if(!pre&&stSafe().started){board(k);return}cardBal(k,pre)}
function cardBal(k,pre){openCard('b',k);if(pre&&cur&&cur.k==='b'){cur.pre=pre;renderB()}}
function board(k){const q=BAL[k];if(!q||!visit||VIS.f)return;close();showTip(null);q.hov=0;const p=q.fl.getWorldPosition(new T.Vector3()),d=new T.Vector3().subVectors(p,cam.position).setY(0).normalize();p.y-=1.6;visit().then(v=>v.flight(k,{door:{p:p.clone().addScaledVector(d,-1.9).setY(p.y+.8),l:p.clone().addScaledVector(d,6),arc:2.5}})).catch(e=>{console.warn('vol',e);cardBal(k)})}
function stand(k){const bx=PIT.boxes[k],sv=SVC[k];if(!bx||!sv||!visit||VIS.f)return;close();showTip(null);PB[k].hov=0;PIT.g.updateMatrixWorld();const at=(z,y)=>PIT.g.localToWorld(new T.Vector3(bx.x0,y,z));
 visit().then(v=>v.enter('stand',{k,door:{p:at(PIT.D/2+1.4,1.8),l:at(-PIT.D/2,1.6),arc:.8},sv:{name:bx.name,d:sv.d,inc:sv.inc,n:sv.n,msg:devisText([bx.name]),rel:sv.rel.map(t=>[PROJ.findIndex(p=>p[0]===t),t]).filter(r=>r[0]>=0)}})).catch(e=>{console.warn('stand',e);openCard('p',k)})}
function balUpd(dt,t){for(let k=0;k<BAL.length;k++){const q=BAL[k];if(!q.lift)continue;
  const tg=Math.max(q.held?1:0,q.chipHot?1:0,q.hov?.75:0,q.sel?.45:0);q.hot+=(tg-q.hot)*(1-Math.exp(-dt*(tg>q.hot?9:3.5)));
  const h=q.hot;q.setBonus(h*1.1*(.85+.15*Math.sin(t*19+q.ph2)));
  const fv=h>.02;q.flare.visible=fv;if(fv){const w=1+h*.5;q.flare.scale.set(w,.2+h*1.7*(.8+.2*Math.sin(t*27+q.ph2)),w);q.flare.material.opacity=Math.min(.95,h*.95)}
  if(!RM){const tgt=q.held?Math.min(7,q.hold*5):0;q.lv+=(40*(tgt-q.ly)-(q.held?8:4.2)*q.lv)*dt;q.ly+=q.lv*dt;if(Math.abs(q.ly)<.002&&Math.abs(q.lv)<.002){q.ly=0;q.lv=0}q.lift.position.y=q.ly}
  if(q.held){q.hold+=dt;if(!RM&&sAlive<sparkN-8){basketPos(q,_v);for(let n=0;n<2;n++)spark(_v,Math.random()<.5?0xffb347:q.c1,rnd()*1.2,2.5+Math.random()*2.5,rnd()*1.2,.9+Math.random()*.6)}}
 }}
function burst(q){if(RM)return;q.fl.localToWorld(_v.set(0,5.5,0));const cs=[q.c1,q.c2,0xffd27a];for(let n=0;n<48;n++){const a=Math.random()*PI*2,b=Math.acos(rnd()),sp=5+Math.random()*7;spark(_v,cs[n%3],Math.sin(b)*Math.cos(a)*sp,Math.sin(b)*Math.sin(a)*sp*.8+3,Math.cos(b)*sp,1.1+Math.random()*.9)}}

/* maintenir le clic (ou le doigt) sur un ballon pour le chauffer */
const ray=new T.Raycaster(),pv=new T.Vector2();let holdQ=null,holdT=0,holdXY=null;
const onUI=e=>e.target&&e.target.closest&&e.target.closest('.panel,button,a,input,textarea,.map,#start,#pr,#lb,.ia-card');
function hitBal(e){pv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(pv,cam);const g=BAL.filter(q=>q.lift).map(q=>q.g),h=ray.intersectObjects(g,true)[0];if(!h||h.distance>140)return -1;let o=h.object;while(o&&!g.includes(o))o=o.parent;return BAL.findIndex(q=>q.g===o)}
addEventListener('pointerdown',e=>{if(e.button>0||(VIS&&VIS.f)||onUI(e)||!stSafe().started||stSafe().pr||stSafe().view===2)return;const k=hitBal(e);if(k<0)return;holdXY=[e.clientX,e.clientY];holdQ=BAL[k];clearTimeout(holdT);holdT=setTimeout(()=>{if(!holdQ)return;holdQ.held=1;holdQ.hold=0;holdQ.lv+=1;toast('<b>'+holdQ.name+'</b> chauffe… relâche pour le feu d\'artifice.',2)},320)},true);
addEventListener('pointermove',e=>{if(holdXY&&!holdQ.held&&Math.hypot(e.clientX-holdXY[0],e.clientY-holdXY[1])>12){clearTimeout(holdT);holdQ=null;holdXY=null}},true);
function rel(){clearTimeout(holdT);const q=holdQ;holdQ=null;holdXY=null;if(q&&q.held){q.held=0;noClick=performance.now()+450;if(q.hold>.5)burst(q);q.lv-=1.5}}
for(const ev of['pointerup','pointercancel','blur'])addEventListener(ev,rel,true);
addEventListener('contextmenu',e=>{if(holdQ&&holdQ.held)e.preventDefault()});

/* ---------- garages ---------- */
const PB=[];
{const g=PIT.g,glowT=G.tex(128,128,(x,w,h)=>{const r=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);r.addColorStop(0,'rgba(255,225,170,1)');r.addColorStop(.55,'rgba(255,170,90,.45)');r.addColorStop(1,'rgba(255,140,60,0)');x.fillStyle=r;x.fillRect(0,0,w,h)});
 PIT.boxes.forEach((bx,k)=>{
  const hit=new T.Mesh(new T.BoxGeometry(PIT.bw-.2,PIT.H,PIT.D+3),new T.MeshBasicMaterial({visible:false}));hit.position.set(bx.x0,PIT.H/2,1.4);hit.userData.onPick=()=>pickPit(k);hit.userData.onHover=(o,on)=>hoverPit(k,on);g.add(hit);ACT.push(hit);
  const gm=new T.MeshBasicMaterial({map:glowT,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  const glow=new T.Mesh(new T.PlaneGeometry(PIT.bw*1.05,PIT.D+4),gm);glow.rotation.x=-PI/2;glow.position.set(bx.x0,.3,1.3);glow.visible=false;glow.raycast=()=>{};g.add(glow);
  let bonus=0,base=bx.head.emissiveIntensity;Object.defineProperty(bx.head,'emissiveIntensity',{get:()=>base+bonus,set:v=>{base=v},configurable:true,enumerable:true});
  const dy=bx.door.position.y,dsy=bx.door.scale.y,top=dy+.55*dsy;
  PB[k]={open:0,hov:0,sel2:0,glow,gm,setB:v=>{bonus=v},top,ds:dsy,t:Math.random()*6}})}
function hoverPit(k,on,silent){const p=PB[k];if(!p)return;p.hov=on?1:0;if(!silent)showTip(on?'<b>'+PIT.boxes[k].name+'</b> · '+(coarse?'touche':'clique')+' pour entrer dans le stand':null)}
function pickPit(k){if(!PB[k])return;stSafe().started?stand(k):openCard('p',k)}
function pitUpd(dt,t){for(let k=0;k<PB.length;k++){const p=PB[k],bx=PIT.boxes[k];const tg=p.hov||p.sel2?1:sel.has(k)?.6:0;
  if(RM)p.open=tg;else p.open+=(tg-p.open)*(1-Math.exp(-dt*(tg>p.open?7:3)));const o=p.open;if(o<.003&&!p.on)continue;p.on=o>=.003;
  const e=o*o*(3-2*o),s=lerp(p.ds,.22,e);bx.door.scale.y=s;bx.door.position.y=p.top-.55*s;
  const fl=1+(RM?0:.04*Math.sin(t*31+p.t));p.setB(e*1.7*fl);bx.backM.emissiveIntensity=.35+e*1.1;
  p.glow.visible=p.on;p.gm.opacity=e*.5*fl}}

/* ---------- panneaux HTML ---------- */
function bindChips(){const root=$('#p-comp');if(!root)return;const grps=[...root.querySelectorAll('.grp')];
 grps.forEach((gp,gi)=>{const q=BAL[gi];gp.querySelectorAll('.chips span').forEach(sp=>{const name=sp.textContent.trim(),n=projFor(name).length;
  sp.setAttribute('role','button');sp.tabIndex=0;sp.setAttribute('aria-label',name+(n?' '+n+' projet'+(n>1?'s':''):''));if(n)sp.append(' ',el('i','ia-n',String(n)));
  const on=v=>{if(q){q.chipHot=v?1:0}sp.classList.toggle('ia-hl',false)};
  sp.addEventListener('pointerenter',()=>on(1));sp.addEventListener('pointerleave',()=>on(0));sp.addEventListener('focus',()=>on(1));sp.addEventListener('blur',()=>on(0));
  const act=e=>{e.stopPropagation();if(q)pickBal(gi,name)};sp.addEventListener('click',act);sp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(e)}})})});
 root.appendChild(el('p','ia-mh',(coarse?'Touche':'Clique')+' une compétence : je te montre où je l\'ai utilisée.'))}
let sumE=null;
function toggleSel(k){sel.has(k)?sel.delete(k):sel.add(k);updSel()}
function updSel(){const root=$('#p-services');if(!root)return;root.querySelectorAll('.svc div').forEach((d,k)=>{d.classList.toggle('ia-sel',sel.has(k));d.setAttribute('aria-pressed',sel.has(k)?'true':'false')});
 if(!sumE)return;sumE.hidden=!sel.size;if(!sel.size)return;const names=[...sel].sort((a,b)=>a-b).map(i=>PIT.boxes[i].name);
 sumE.firstChild.textContent='';const b=el('b',null,'Ton projet : ');sumE.firstChild.append(b,document.createTextNode(names.join(' + ')))}
function bindServices(){const root=$('#p-services');if(!root)return;
 root.querySelectorAll('.svc div').forEach((d,k)=>{const name=d.textContent.trim();d.setAttribute('role','button');d.tabIndex=0;d.setAttribute('aria-label',name+' : voir le détail');d.setAttribute('aria-pressed','false');
  d.addEventListener('pointerenter',()=>hoverPit(k,1,1));d.addEventListener('pointerleave',()=>hoverPit(k,0,1));d.addEventListener('focus',()=>hoverPit(k,1,1));d.addEventListener('blur',()=>hoverPit(k,0,1));
  const act=e=>{e.stopPropagation();openCard('p',k)};d.addEventListener('click',act);d.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(e)}})});
 root.appendChild(el('p','ia-mh',(coarse?'Touche':'Clique')+' un service pour le détail. Ajoute-en plusieurs à ta sélection, je prépare ton devis.'));
 sumE=el('div','ia-sum');sumE.hidden=true;const t=el('div'),r=el('div','row'),go=el('button','btn go','Demander un devis',{type:'button'}),clr=el('button','btn','Vider',{type:'button'});
 go.onclick=e=>{e.stopPropagation();const names=[...sel].sort((a,b)=>a-b).map(i=>PIT.boxes[i].name);toContact(devisText(names),'Message prêt. Décris ton projet et envoie.')};clr.onclick=e=>{e.stopPropagation();sel.clear();updSel();if(cur&&cur.k==='p')renderP()};
 r.append(go,clr);sumE.append(t,r);sumE.addEventListener('click',e=>e.stopPropagation());root.appendChild(sumE)}
bindChips();bindServices();

/* ---------- infobulle ---------- */
let tx=0,ty=0;addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.clientX;ty=e.clientY;if(tip.classList.contains('on'))tip.style.transform='translate('+Math.min(innerWidth-tip.offsetWidth-8,tx+16)+'px,'+(ty+18)+'px)'},true);
function showTip(h){if(coarse)return;if(h==null){tip.classList.remove('on');return}tip.innerHTML=h;tip.style.transform='translate('+Math.min(innerWidth-tip.offsetWidth-8,tx+16)+'px,'+(ty+18)+'px)';tip.classList.add('on')}

/* ---------- boucle ---------- */
let hintB=0,hintP=0,chk=0;
ONF.push((dt,t)=>{balUpd(dt,t);pitUpd(dt,t);sparksUpd(dt);chk+=dt;if(chk<.4)return;chk=0;const st=stSafe();if(!st.started||st.pr)return;
 if(!hintB&&Math.abs(st.u-BAL[1].s/L)<.03){hintB=1;toast('<b>Ballons</b> : '+(coarse?'touche':'clique')+' un ballon pour monter à bord.',3.4)}
 else if(!hintP&&Math.abs(st.u-PIT.i/N)<.02){hintP=1;toast('<b>Pit lane</b> : '+(coarse?'touche':'clique')+' un garage pour entrer dans le stand.',3.4)}
 if(cur&&Math.abs(st.u-u0)>.07)close()});

window.__iaContact=m=>m?toContact(m,'Message prêt. Complète et envoie.'):goF(1);
window.__ia={card:(k,i)=>openCard(k,i),pickBal:k=>pickBal(k),hoverBal:(k,on)=>hoverBal(k,on),pickPit:k=>pickPit(k),hoverPit:(k,on)=>hoverPit(k,on),hold:(k,on)=>{const q=BAL[k];if(on){q.held=1;q.hold=0}else{q.held=0;if(q.hold>.5)burst(q)}},chip:s=>{if(cur&&cur.k==='b'){const b=[...card.querySelectorAll('.ia-chip')].find(x=>x.dataset.s===s);b&&b.click()}},sel:k=>toggleSel(k),close,projFor};
}
