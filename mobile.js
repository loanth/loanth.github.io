/* Version téléphone : le portfolio en roadbook de rallye.
   Le contenu est lu dans la page (mêmes textes que la version 3D), rien n'est dupliqué. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const txt=e=>e?e.textContent.trim():'';
const WIDE=innerWidth>innerHeight&&innerWidth>900;
function el(t,a={},...c){const e=document.createElement(t);for(const k in a){const v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}for(const x of c.flat())if(x!=null&&x!==false)e.append(x);return e}
const ICO={
 go:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 ext:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'};

/* ---------- contenu, lu dans le HTML de la version 3D ---------- */
const KEYS=['ktube','osteo','syncup','kitar','wonders','gestimmo','cloud','plantes','jeux','bbow','gestuti','compte','echecs'];
const lite=$('#lite');
const D={
 lead:txt($('#lite header p'))||txt($('#p-intro .lead')),
 parcours:$$('section:first-of-type .tl li',lite).map(li=>{const sp=li.querySelector('span'),sm=sp&&sp.querySelector('small');return{y:txt(li.querySelector('b')),t:sp?[...sp.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim():'',s:txt(sm)}}),
 comp:$$('#p-comp .grp').map(g=>({h:txt(g.querySelector('h3')),c:(g.querySelector('.chips').dataset.c||'').split(',').filter(Boolean)})),
 proj:$$('.cards article',lite).map((a,i)=>{const l=a.querySelector('a');return{k:KEYS[i],t:txt(a.querySelector('h3')),d:txt(a.querySelector('p:not(.tech)')),tech:txt(a.querySelector('.tech')),href:l&&!/loan-thomas\.com\/portfolio\//.test(l.href)?l.href:null}}),
 svc:$$('#p-services .svc div').map(txt),svcD:$$('#p-services .svc div').map(d=>d.dataset.d||''),
 svcLead:txt($('#p-services p')),
 mail:($('#cf')&&$('#cf').dataset.to)||''};

/* ---------- tulipes : les petits schémas de carrefour d'un roadbook ---------- */
function rng(seed){let r=seed*9301+49297;return()=>(r=(r*16807)%2147483647)/2147483647}
const ANG=[-90,-45,0,45,90,-135,135];
function tulip(seed,big=true){const R=rng(seed+7),dir=ANG[Math.floor(R()*5)],stubs=new Set();const ns=1+Math.floor(R()*2.2);
 while(stubs.size<ns){const a=ANG[Math.floor(R()*ANG.length)];if(a!==dir&&a!==180)stubs.add(a)}
 const jx=50,jy=big?50:46,L=34,pt=a=>{const r=a*Math.PI/180;return[jx+Math.sin(r)*L,jy-Math.cos(r)*L]};
 const [ex,ey]=pt(dir),r=dir*Math.PI/180,ux=Math.sin(r),uy=-Math.cos(r);
 const hx=ex+ux*2,hy=ey+uy*2,bx=ex-ux*11,by=ey-uy*11,px=-uy*8,py=ux*8;
 const len=Math.round(38+L+6);
 let s=`<svg viewBox="0 0 100 100" aria-hidden="true">`;
 for(const a of stubs){const[x,y]=pt(a);s+=`<path d="M${jx} ${jy}L${(jx+(x-jx)*.62).toFixed(1)} ${(jy+(y-jy)*.62).toFixed(1)}" stroke="currentColor" stroke-opacity=".38" stroke-width="5" stroke-linecap="round"/>`}
 s+=`<path class="rt" style="--l:${len}" d="M50 90L${jx} ${jy}L${bx.toFixed(1)} ${by.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=`<path d="M${hx.toFixed(1)} ${hy.toFixed(1)}L${(bx+px).toFixed(1)} ${(by+py).toFixed(1)}L${(bx-px).toFixed(1)} ${(by-py).toFixed(1)}Z" fill="currentColor"/>`;
 s+=`<circle cx="50" cy="90" r="6" fill="currentColor"/></svg>`;return s}

/* ---------- kilométrage ---------- */
let KM=0,seed=3;const kmFmt=v=>v.toFixed(2).replace('.',',');
function nextKm(){const R=rng(seed++);const p=.6+R()*2.9;KM+=p;return{t:KM,p}}
const kmCell=k=>el('div',{class:'km'},el('b',{text:kmFmt(k.t)}),el('small',{text:'+'+kmFmt(k.p)}));
const ROWS=[];
const PF={bar:null};
function projOf(skill){const s=skill.toLowerCase().trim(),out=[];D.proj.forEach((p,j)=>{const ts=String(p.tech||'').toLowerCase().split('·').map(t=>t.trim());if(ts.some(t=>t===s||(s!=='react'&&(' '+t+' ').includes(' '+s+' '))))out.push(j)});return out}
function row(cls,tuSeed,notes,extra){const k=nextKm(),r=el('div',{class:'rw rv '+(cls||''),'data-km':k.t.toFixed(3)},kmCell(k),el('div',{class:'tu',html:tulip(tuSeed,cls!=='sv')}),el('div',{class:'nt'},notes),extra||null);ROWS.push(r);return r}

const FINE=matchMedia('(pointer:fine)').matches;
/* ---------- construction ---------- */
const m=el('div',{id:'m'});
const hero=el('header',{class:'mh'},
 el('img',{...(WIDE?{src:'assets/m/hero-w.webp',srcset:'assets/m/hero-w1600.webp 1600w, assets/m/hero-w.webp 2400w',sizes:'100vw'}:{src:'assets/m/hero.webp',srcset:'assets/m/hero-600.webp 600w, assets/m/hero.webp 900w',sizes:'100vw'}),alt:'Ma moto, une Suzuki GSX-8S noire, sur une route de montagne au coucher du soleil',fetchpriority:'high',decoding:'async'}),
 el('div',{class:'hx'},
  el('h1',{},el('span',{text:'Loan'}),el('span',{text:'Thomas'})),
  el('p',{class:'lead',text:D.lead}),
  el('div',{class:'bot'},
   el('div',{class:'lights',role:'img','aria-label':'Feux de départ'},...Array.from({length:5},()=>el('i'))),
   el('a',{class:'mgo',href:'#parcours',html:'<span>Prendre le départ</span>'+ICO.go}),
   el('div',{class:'alt'},el('button',{type:'button',class:'cvdl',text:'Télécharger mon CV'}),el('a',{href:fullURL(),class:'to3d',text:'Version 3D'})))));
m.append(hero);

const rb=el('main',{class:'rb'});
const SECTIONS=[];
function section(id,title,intro){const s=el('section',{class:'st',id,'aria-labelledby':id+'-h'});const cp=el('div',{class:'cp'});
 s.append(el('header',{},el('h2',{id:id+'-h',text:title}),cp));if(intro)s.append(el('p',{class:'ip',text:intro}));SECTIONS.push({id,title,el:s,cp,k0:KM});rb.append(s);return s}
const closeSec=()=>{const S=SECTIONS[SECTIONS.length-1];S.k1=KM;S.cp.append(el('b',{text:kmFmt(KM-S.k0)}),'km d’étape')};

// parcours
{const s=section('parcours','Parcours','Du bac technologique au master, toujours dans le développement.');
 D.parcours.forEach((p,i)=>s.append(row('',10+i,[el('div',{class:'yr',text:p.y==='Auj.'?'Aujourd’hui':p.y}),el('h3',{text:p.t}),p.s?el('p',{class:'s',text:p.s}):null])));closeSec()}
// compétences
{const s=section('competences','Compétences','Ce que j’utilise au quotidien, du front à la base de données. Touche une compétence pour voir les projets où je l’ai utilisée.');
 D.comp.forEach((g,i)=>s.append(row('',30+i,[el('h3',{text:g.h}),el('div',{class:'chips'},...g.c.map(c=>{const n=projOf(c).length;return n?el('button',{type:'button',class:'ck',text:c,'aria-label':c+' '+n+' projet'+(n>1?'s':'')+', filtrer',title:n>1?n+' projets':'1 projet',onclick:()=>filt(c)},' ',el('i',{text:String(n)})):el('span',{text:c})}))])));closeSec()}
// projets
const MAN=fetch('assets/proj/manifest.json').then(r=>r.json()).catch(()=>({}));
{const s=section('projets','Projets',`${D.proj.length} réalisations, écrans à l’appui. Fais glisser les captures, touche pour agrandir.`);
 const pf=el('div',{class:'pf',hidden:true,role:'status'},el('span'),el('button',{type:'button',class:'dv',text:'Tout afficher',onclick:()=>filt(null)}));s.append(pf);PF.bar=pf;
 D.proj.forEach((p,i)=>{const gal=el('div',{class:'gal',role:'group','aria-label':'Captures de '+p.t});
  const step=d=>()=>{const c=gal.querySelector('button');gal.scrollBy({left:d*((c?c.offsetWidth:400)+24),behavior:RM?'auto':'smooth'})};
  const gw=el('div',{class:'gw'},gal,el('button',{class:'ga pv',type:'button','aria-label':'Captures précédentes',html:ICO.go,onclick:step(-1)}),el('button',{class:'ga nx',type:'button','aria-label':'Captures suivantes',html:ICO.go,onclick:step(1)}));
  gal.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){step(1)();e.preventDefault()}if(e.key==='ArrowLeft'){step(-1)();e.preventDefault()}});
  const acts=el('div',{class:'acts'},p.href?el('a',{href:p.href,target:'_blank',rel:'noopener',html:'Ouvrir le site '+ICO.ext,'aria-label':'Ouvrir le site '+p.t+' (nouvel onglet)'}):null,FINE?el('a',{href:fullURL()+'#projet-'+(i+1),class:'to3d v3',text:'Visite en 3D','data-h':'#projet-'+(i+1),'aria-label':'Visite en 3D : '+p.t}):null);
  const r=row('pj',50+i,[el('h3',{text:p.t}),el('p',{text:p.d}),el('p',{class:'tech',text:p.tech}),acts],gw);r.dataset.k=p.k;r._p=p;r._gal=gal;s.append(r)});closeSec()}
// filtre des projets par compétence (comme les ballons de la version 3D)
function filt(c){const vt=document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches;if(!vt)return filt0(c);
 $$('.rw.pj').forEach((r,i)=>{r.style.viewTransitionName='pj'+i});const t=document.startViewTransition(()=>filt0(c,true));t.finished.finally(()=>{$$('.rw.pj').forEach(r=>{r.style.viewTransitionName=''});if(c)goEl(document.getElementById('projets'))})}
function filt0(c,late){const rows=$$('.rw.pj'),bar=PF.bar;let k=0;
 rows.forEach(r=>{const on=!c||projOf(c).includes(D.proj.indexOf(r._p));r.classList.toggle('off',!on);if(on)k++});
 $$('#m .ck').forEach(b=>b.setAttribute('aria-pressed',String(!!c&&b.firstChild.textContent===c)));
 if(c){bar.hidden=false;bar.firstChild.innerHTML='';bar.firstChild.append('Projets avec ',el('b',{text:c}),` · ${k} sur ${rows.length}`);if(!late)goEl(document.getElementById('projets'))}else bar.hidden=true}
// services
{const s=section('services','Services',D.svcLead);D.svc.forEach((v,i)=>s.append(row('sv',80+i,[el('h3',{text:v}),D.svcD[i]?el('p',{text:D.svcD[i]}):null,el('button',{type:'button',class:'dv',text:'Demander un devis',onclick:()=>devis(v)})].filter(Boolean))));closeSec()}
// arrivée
const fin=el('section',{class:'fin',id:'contact','aria-labelledby':'contact-h'},
 el('div',{class:'flag',role:'presentation'}),
 el('h2',{id:'contact-h',text:'Arrivée. On en parle ?'}),
 el('p',{text:'Un projet, une alternance, une balade ? Écris-moi, je réponds vite.'}));
const form=el('form',{class:'mf',novalidate:true},
 el('label',{},'Nom',el('input',{name:'n',autocomplete:'name',required:true,enterkeyhint:'next'})),
 el('label',{},'E-mail',el('input',{name:'e',type:'email',autocomplete:'email',inputmode:'email',required:true,enterkeyhint:'next'})),
 el('label',{},'Message',el('textarea',{name:'m',rows:'4',required:true})),
 el('p',{class:'msg',role:'status','aria-live':'polite'}),
 el('button',{class:'mbtn p',type:'submit',text:'Envoyer le message'}),
 el('div',{class:'mrow'},el('button',{class:'mbtn cvdl',type:'button',text:'Mon CV (PDF)'}),el('button',{class:'mbtn',type:'button',id:'mcp',text:'Copier l’e-mail'})));
fin.append(form,el('p',{class:'mail'},'Ou écris directement à ',el('a',{href:'mailto:'+D.mail,text:D.mail}),'.'));rb.append(fin);
rb.append(el('footer',{class:'mft'},el('p',{},'Ce portfolio existe aussi en 3D, à parcourir à moto. ',el('a',{href:fullURL(),class:'to3d',text:'Lancer la version 3D'}),' (plus à l’aise sur ordinateur).')));
// barre latérale (ordinateur) : la route, les étapes, le compteur
const stops=SECTIONS.concat([{id:'contact',title:'Arrivée',k0:KM}]);
const side=el('aside',{class:'rs','aria-label':'Progression'},
 el('div',{class:'rso'},el('b',{text:'0,00'}),el('small',{text:'km'})),
 el('div',{class:'rss',text:'0 km/h'}),
 el('nav',{class:'rsn','aria-label':'Étapes'},el('div',{class:'rsl'},el('i')),...stops.map(S=>el('a',{href:'#'+S.id,'data-k':String(S.k0),'data-t':S.title},el('span',{text:S.title}),el('small',{text:'km '+kmFmt(S.k0)})))),
 el('div',{class:'rsb'},el('button',{class:'mbtn p to3d',type:'button',text:'Passer en 3D'}),el('button',{class:'mbtn cvdl',type:'button',text:'Mon CV (PDF)'})));
m.append(el('div',{class:'lay'},side,rb));

// trip master
const tm=el('div',{class:'tm',role:'region','aria-label':'Trip master'},
 el('div',{class:'odo'},el('span',{text:'0,00'}),el('small',{text:'km'})),
 el('div',{class:'sec'},el('b',{text:'Parcours'}),el('span',{text:'0 km/h'})),
 el('div',{class:'tb'},el('button',{class:'mn to3d',type:'button','aria-label':'Passer à la version 3D',title:'Version 3D',text:'3D'}),el('button',{class:'mn mnu',type:'button','aria-label':'Ouvrir le menu',html:ICO.menu})),
 el('div',{class:'bar'},el('i')));
m.append(tm);
const sOdo=$('.rso b',side),sSpd=$('.rss',side),sLine=$('.rsl i',side),sLinks=$$('.rsn a',side);

const odoE=tm.querySelector('.odo span'),secE=tm.querySelector('.sec b'),spdE=tm.querySelector('.sec span'),barE=tm.querySelector('.bar i');

// menu
const nav=el('nav',{'aria-label':'Sections'},...SECTIONS.concat([{id:'contact',title:'Contact',k0:KM}]).map(S=>el('a',{href:'#'+S.id,html:`${S.title}<span>km ${kmFmt(S.k0)}</span>`})));
const sheet=el('div',{class:'sh',role:'dialog','aria-modal':'true','aria-label':'Menu',hidden:true},el('div',{class:'pn'},el('div',{class:'gr'}),nav,
 el('div',{class:'mrow'},el('button',{class:'mbtn p cvdl',type:'button',text:'Mon CV'}),el('a',{class:'mbtn to3d',href:fullURL(),text:'Version 3D'}))));
m.append(sheet);
// visionneuse
const mv=el('dialog',{class:'mv','aria-label':'Captures du projet'});
m.append(mv);
document.body.prepend(m);
// garde le contenu de la version 3D pour les moteurs de recherche, mais hors de la vue et du lecteur d'écran
for(const n of document.body.children)if(n!==m&&n.tagName!=='SCRIPT'&&n.tagName!=='DIALOG')n.setAttribute('aria-hidden','true');

function fullURL(){const u=new URL(location.href);u.searchParams.delete('m');u.searchParams.set('full','');return u.pathname+u.search.replace('full=','full')+u.hash.replace(/#.*/,'')}

// passer à la 3D : mémorisé pour la session (voir ltMode dans index.html)
m.addEventListener('click',e=>{const a=e.target.closest('.to3d');if(!a||!window.ltMode)return;e.preventDefault();if(a.dataset.h){const h=a.dataset.h;window.ltHash=()=>h}window.ltMode('3d')});

/* ---------- le nom tient toujours sur la largeur ---------- */
{const h=$('h1',hero);const fit=()=>{h.style.fontSize='';const W=h.clientWidth,f=parseFloat(getComputedStyle(h).fontSize);let mw=0;for(const sp of h.children){const st=getComputedStyle(sp);mw=Math.max(mw,sp.scrollWidth+parseFloat(st.marginLeft))}if(mw>W)h.style.fontSize=(f*W/mw*.97).toFixed(1)+'px'};
 fit();if(document.fonts)document.fonts.ready.then(fit);addEventListener('resize',fit)}

/* ---------- feux de départ ---------- */
{const L=$$('.lights i',hero),go=$('.mgo',hero),lg=$('.lights',hero);
 const done=()=>{lg.classList.add('go');go.classList.add('on');setTimeout(()=>{lg.classList.add('out');lg.classList.remove('go')},1400)};
 if(RM){L.forEach(i=>i.classList.add('on'));done()}else{L.forEach((i,k)=>setTimeout(()=>i.classList.add('on'),450+k*520));setTimeout(()=>{L.forEach(i=>i.classList.remove('on'));done();try{navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive)&&navigator.vibrate(25)}catch(e){}},450+5*520+380)}}

/* ---------- galeries : chargées à l'approche ---------- */
const SHOTS={};
async function shots(k){if(SHOTS[k])return SHOTS[k];const man=await MAN;let a=(man[k]||[]).map(([f,c])=>({src:'assets/proj/'+f,c}));
 if(!a.length&&k==='kitar')a=['Tes accords en un coup d’œil','Mes chansons et leurs accords','Sauvegarde tes chansons','Diagramme d’accord détaillé','Transposer et capo','Kitar · React · PostgreSQL'].map((c,i)=>({src:`assets/m/kitar-${i}.webp`,c}));return SHOTS[k]=a}
async function fillGal(r){if(r._done)return;r._done=true;const a=await shots(r.dataset.k);
 a.forEach((s,i)=>{const im=el('img',{alt:'',loading:i<2?'eager':'lazy',decoding:'async',srcset:s.src.replace(/^.*\//,'assets/proj/s/')+` 840w, ${s.src} 1280w`,sizes:'(max-width:760px) 65vw, 540px',src:s.src,width:'640',height:'400'});im.onerror=()=>{im.onerror=null;im.removeAttribute('srcset')};im.onload=()=>im.classList.add('ld');
  r._gal.append(el('button',{type:'button','aria-label':`${s.c} (agrandir la capture ${i+1})`,onclick:()=>openMV(r._p,a,i)},mock(im,r._p.href),el('span',{class:'cap',text:s.c})))});
 if(!a.length)r._gal.remove()}
const gio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fillGal(e.target);gio.unobserve(e.target)}}),{rootMargin:'900px 0px'});
$$('.rw.pj').forEach(r=>gio.observe(r));

/* ---------- mockup d'ordinateur portable autour d'une capture ---------- */
function mock(im,href){let host='';try{host=href?new URL(href).hostname.replace(/^www\./,''):''}catch(e){}
 return el('div',{class:'mk'},el('div',{class:'scr'},el('div',{class:'bz','aria-hidden':'true'},el('i'),el('i'),el('i'),el('b',{'data-h':host})),el('div',{class:'vp'},im)),el('div',{class:'base'}))}

/* ---------- visionneuse plein écran ---------- */
let mvSc=null;
function openMV(p,a,i){mv.textContent='';const cnt=el('span',{text:''}),sc=el('div',{class:'sc'});
 a.forEach(s=>sc.append(el('figure',{},mock(el('img',{src:s.src,alt:s.c,decoding:'async'}),p.href),el('figcaption',{text:s.c}))));
 const close=el('button',{class:'x',type:'button','aria-label':'Fermer',html:ICO.x,onclick:()=>mv.close()});
 mv.append(sc,el('div',{class:'tp'},el('h3',{text:p.t}),cnt,close));mvSc=sc;
 const upd=()=>{const k=Math.round(sc.scrollLeft/Math.max(1,sc.clientWidth));cnt.textContent=`${k+1} / ${a.length}`};sc.addEventListener('scroll',upd,{passive:true});
 mv.showModal();document.documentElement.style.overflow='hidden';sc.scrollLeft=i*sc.clientWidth;upd();close.focus()}
mv.addEventListener('close',()=>{document.documentElement.style.overflow='';mvSc=null});
mv.addEventListener('keydown',e=>{if(!mvSc)return;if(e.key==='ArrowRight')mvSc.scrollBy({left:mvSc.clientWidth,behavior:'smooth'});if(e.key==='ArrowLeft')mvSc.scrollBy({left:-mvSc.clientWidth,behavior:'smooth'})});

/* ---------- menu ---------- */
const mnB=$('.mnu',tm);
function sheetOn(on){if(on){sheet.hidden=false;requestAnimationFrame(()=>sheet.classList.add('on'));setTimeout(()=>nav.querySelector('a').focus(),60)}else{sheet.classList.remove('on');setTimeout(()=>{if(!sheet.classList.contains('on'))sheet.hidden=true},400);mnB.focus({preventScroll:true})}}
mnB.onclick=()=>sheetOn(true);
sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('nav a'))sheetOn(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)sheetOn(false)});
{let y0=null;const pn=$('.pn',sheet);pn.addEventListener('touchstart',e=>{y0=e.touches[0].clientY},{passive:true});pn.addEventListener('touchmove',e=>{if(y0==null)return;const d=e.touches[0].clientY-y0;if(d>0)pn.style.transform=`translateY(${d}px)`},{passive:true});pn.addEventListener('touchend',e=>{const d=(e.changedTouches[0].clientY-(y0??0));pn.style.transform='';y0=null;if(d>70)sheetOn(false)})}

/* ---------- apparition des cases ---------- */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(r=>rio.observe(r));

/* ---------- trip master : kilométrage, vitesse, section ---------- */
const img=$('img',hero);let lastY=scrollY,lastT=performance.now(),spd=0,shown=-1,odoShown=-1,lineS='',spdShown=-1;
const KMS=ROWS.map(r=>+r.dataset.km),TOT=KM;
function tick(){const y=scrollY,t=performance.now(),dt=Math.max(16,t-lastT),vh=innerHeight;
 // vitesse : défilement en px/s, ramené à des km/h plausibles
 const v0=Math.abs(y-lastY)/dt*1000,v=v0<40?0:v0;spd+=(Math.min(299,v*.11)-spd)*(v*.11>spd?.35:.08);lastY=y;lastT=t;
 const line=vh*.55;let km=0;
 for(let i=0;i<ROWS.length;i++){const b=ROWS[i].getBoundingClientRect();if(b.top<line){const prev=i?KMS[i-1]:0;km=prev+(KMS[i]-prev)*Math.min(1,Math.max(0,(line-b.top)/Math.max(1,b.height)))}else break}
 const fb=fin.getBoundingClientRect();if(fb.top<line)km=TOT;
 const k=Math.round(km*100);if(k!==odoShown){odoShown=k;odoE.textContent=sOdo.textContent=kmFmt(km);}
 {const sv=spd<1.5?0:Math.round(spd);if(sv!==spdShown){spdShown=sv;spdE.textContent=sSpd.textContent=sv+' km/h'}}barE.style.transform=`scaleX(${(km/TOT).toFixed(4)})`;
 // barre latérale : la ligne rouge va d'un point d'étape au suivant selon la position dans la section
 const L2=vh*.12,end=y+vh>=document.documentElement.scrollHeight-4,tops=SECTIONS.map(S=>S.el.getBoundingClientRect().top).concat([fb.top]);
 let cur=0;tops.forEach((tp,i)=>{if(i<SECTIONS.length&&tp<L2)cur=i});const isFin=fb.top<L2||end;
 if(sLinks.length===tops.length){const Lh=sLine.parentNode.offsetHeight||1,yy=sLinks.map(a=>(a.offsetTop+15-sLine.parentNode.offsetTop)/Lh);let f=0,ip=-1;
  if(isFin){f=yy[yy.length-1];ip=yy.length-1}else if(tops[0]<L2){ip=cur;f=yy[cur]+(yy[cur+1]-yy[cur])*Math.min(1,Math.max(0,-tops[cur]/Math.max(1,tops[cur+1]-tops[cur])))}
  const fs=f.toFixed(4);if(fs!==lineS){lineS=fs;sLine.style.transform=`scaleY(${fs})`;sLinks.forEach((a,i)=>a.classList.toggle('past',i<=ip))}}
 const lab=isFin?'Arrivée':SECTIONS[cur].title;if(lab!==shown){shown=lab;secE.textContent=lab;sLinks.forEach(a=>a.classList.toggle('cur',a.dataset.t===lab))}
 tm.classList.toggle('on',y>vh*.6);
 if(!RM&&y<vh*1.2)img.style.transform=`translate3d(0,${(y*.35).toFixed(1)}px,0) scale(${(1+y/vh*(WIDE?.04:.12)).toFixed(4)})`;
 if(y!==tkY||spd>=1.5){tkY=y;tkIdle=0}else tkIdle++;
 if(tkIdle<20)requestAnimationFrame(tick);else tkOn=false}
/* la boucle s'endort quand rien ne bouge (batterie) et repart au défilement */
let tkOn=true,tkIdle=0,tkY=-1;const wake=()=>{tkIdle=0;if(!tkOn){tkOn=true;lastT=performance.now();requestAnimationFrame(tick)}};
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake);
requestAnimationFrame(tick);

/* ---------- formulaire : mailto, comme sur la version 3D ---------- */
form.addEventListener('submit',e=>{e.preventDefault();const f=form.elements,msg=$('.msg',form);let bad=null;
 for(const k of['n','e','m']){const v=f[k].value.trim(),ok=v&&(k!=='e'||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));f[k].setAttribute('aria-invalid',ok?'false':'true');if(!ok&&!bad)bad=f[k]}
 if(bad){msg.textContent=bad.name==='e'?'Cette adresse e-mail semble incomplète.':'Il manque '+(bad.name==='n'?'ton nom.':'ton message.');bad.focus();return}
 msg.textContent='Ton application de messagerie va s’ouvrir avec le message prêt.';
 location.href=`mailto:${D.mail}?subject=${encodeURIComponent('Portfolio : message de '+f.n.value.trim())}&body=${encodeURIComponent(f.m.value.trim()+'\n\n'+f.n.value.trim()+' · '+f.e.value.trim())}`});
$('#mcp').onclick=async e=>{const b=e.currentTarget,t0=b.textContent;try{await navigator.clipboard.writeText(D.mail);b.textContent='Adresse copiée'}catch(_){b.textContent=D.mail}setTimeout(()=>b.textContent=t0,2500)};

/* ---------- CV ---------- */
async function cvBlob(){try{const r=await fetch('assets/cv.pdf');if(r.ok&&/pdf/.test(r.headers.get('content-type')||'')){const b=await r.blob();if(b.size>1000)return b}}catch(e){}
 const j=await (await fetch('assets/cv.json')).json();return new Blob([Uint8Array.from(atob(j.pdf),c=>c.charCodeAt(0))],{type:'application/pdf'})}
for(const b of $$('.cvdl',m))b.addEventListener('click',async()=>{const t0=b.textContent;b.textContent='Préparation…';b.disabled=true;
 try{const u=URL.createObjectURL(await cvBlob()),a=document.createElement('a');a.href=u;a.download='Loan_Thomas_CV.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);b.textContent='CV téléchargé'}
 catch(e){b.textContent='Échec, réessaie'}setTimeout(()=>{b.textContent=t0;b.disabled=false},2500)});

/* flèches des galeries : masquées en bout de course */
for(const gw of $$('.gw',m)){const g=$('.gal',gw),pv=$('.pv',gw),nx=$('.nx',gw);const u=()=>{pv.classList.toggle('off',g.scrollLeft<8);nx.classList.toggle('off',g.scrollLeft+g.clientWidth>=g.scrollWidth-8)};g.addEventListener('scroll',u,{passive:true});new ResizeObserver(u).observe(g);u()}

/* ---------- liens d'étape : le contenu se charge en route, on recale la cible jusqu'à l'arrivée ---------- */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;const id=a.getAttribute('href').slice(1);const tg=id&&document.getElementById(id);if(!tg)return;
 e.preventDefault();try{history.replaceState(null,'','#'+id)}catch(_){}goEl(tg)});
/* basculer 3D <-> roadbook garde la section : ltMode lit ltHash */
window.ltHash=()=>{const L2=innerHeight*.12;let id='';for(const S of SECTIONS)if(S.el.getBoundingClientRect().top<L2)id=S.id;const c=document.getElementById('contact');if(c&&c.getBoundingClientRect().top<L2)id='contact';return id?'#'+id:''};
{const h=location.hash.slice(1),t=h&&/^[a-z-]+$/.test(h)&&document.getElementById(h);if(t&&t.closest('#m'))requestAnimationFrame(()=>goEl(t))}
function goEl(tg,done){
 const top=()=>Math.round(tg.getBoundingClientRect().top+scrollY),bh=RM?'auto':'smooth';scrollTo({top:top(),behavior:bh});
 let last=-1,still=0,n=0;const iv=setInterval(()=>{n++;if(scrollY===last)still++;else still=0;last=scrollY;
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2,off=Math.abs(tg.getBoundingClientRect().top);
  if(still>=2){if(off>3&&!atEnd)scrollTo({top:top(),behavior:bh});else{clearInterval(iv);done&&done()}}if(n>40){clearInterval(iv);done&&done()}},120)}

/* ---------- devis : préremplit le message et file au formulaire ---------- */
function devis(v){const f=document.querySelector('#m form'),m=f&&f.querySelector('textarea[name=m]');if(!m)return;
 const l='Bonjour, je voudrais un devis pour : '+v+'.';if(!m.value.includes(v))m.value=m.value?m.value.trim()+'\n'+l:l+'\n\n';
 goEl(f.closest('section')||f,()=>{try{m.focus({preventScroll:true});m.setSelectionRange(m.value.length,m.value.length)}catch(_){}})}
