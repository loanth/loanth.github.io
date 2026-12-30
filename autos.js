/* Véhicules croisés sur la route : berline, SUV, break, petite ancienne, fourgon, tracteur de camion.
   Une carrosserie = une seule peau tendue (bas de caisse, flancs, vitrage, pavillon, boucliers arrondis) ; vitres, joints de portes, feux, calandre
   viennent d'un atlas de masques dessiné au démarrage (R vitre, V peinture, B chrome puis optique) et lu dans le shader ; passages de roue découpés au pixel.
   Chaque modèle existe en deux finesses : complète, et légère (loin, ciné-parc) ; le fourgon en a une troisième, masques cuits dans les sommets, pour les matières simples. */
const PI=Math.PI,TAU=PI*2;
export const AUTO_VS=['attribute vec3 at;attribute vec2 wa;varying vec3 vAt;varying vec2 vWa;','vAt=at;vWa=wa;'];
export const AUTO_FS={
 head:'uniform sampler2D uAt;varying vec3 vAt;varying vec2 vWa;',
 // aPk : rugosité, métal, vernis, lumière ; à placer dans color_fragment
 color:`vec4 aPk=vPk;vec3 aCo=vec3(-1.);
 if(vAt.z>.5){if(dot(vWa,vWa)<1.)discard;vec3 k=texture2D(uAt,vAt.xy).rgb;float gl=smoothstep(.35,.65,k.r),lp=smoothstep(.6,.72,k.b)*(1.-gl),ch=(1.-gl)*smoothstep(.12,.28,k.b)*(1.-smoothstep(.52,.6,k.b)),pa=smoothstep(.25,.75,k.g);
  vec3 c=mix(vec3(.018)+.05*k.g,diffuseColor.rgb*(.4+.6*smoothstep(.5,1.,k.g)),pa);aPk=mix(vec4(.62,0.,.0,0.),vPk,pa);
  c=mix(c,vec3(.72,.74,.76),ch);aPk=mix(aPk,vec4(.14,1.,.6,0.),ch);
  float dl=smoothstep(.84,.98,k.b);vec3 lc=vAt.z<1.5?mix(vec3(.34,.36,.39),vec3(1.),dl):mix(vec3(.2,.004,.004),vec3(.8,.02,.012),dl);c=mix(c,lc,lp);aPk=mix(aPk,vec4(.12,vAt.z<1.5?.55*(1.-dl):0.,1.,vAt.z<1.5?.06+.94*dl:.12+.5*dl),lp);
  c=mix(c,vec3(.006,.008,.01)+vec3(.2,.23,.26)*k.g*k.g,gl);aPk=mix(aPk,vec4(.04,0.,1.,0.),gl);diffuseColor.rgb=c;}`};

export function autos({T,QL,MOB,mk,mx}){const V3=T.Vector3,V2=T.Vector2,AW=1600,AH=3400,K=(QL>1?1:.6)*(MOB?.7:1),cv=document.createElement('canvas');cv.width=Math.round(AW*K);cv.height=Math.round(AH*K);const X=cv.getContext('2d',{willReadFrequently:true});X.scale(K,K);X.fillStyle='#0f0';X.fillRect(0,0,AW,AH);let rowY=0;
 const BK=[0x141517,.7,0,0],TY=[0x0d0d0e,.9,0,0],AL=[0xb4b8bd,.26,.92,.4],DG=[0x2c2f33,.35,.7,.5],CH=[0xe0e3e6,.1,1,.5],HL=[0xf2f6ff,.15,0,1,1],TL=[0xc4120a,.25,0,1,.55],PL=[0xe8e8e0,.45,0,0,.1],GR=[0x6e7278,.45,.6,0],DK=[0x07080a,.95,0,0];
 const cr=(P,z)=>{const n=P.length-1;if(z<=P[0][0])return P[0][1];if(z>=P[n][0])return P[n][1];let i=0;while(P[i+1][0]<z)i++;const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)],h=c[0]-b[0],t=(z-b[0])/h,s=(c[1]-b[1])/h;
   // tangentes limitées : la courbe ne dépasse jamais ses points
   let m0=i?(c[1]-a[1])/(c[0]-a[0]):s,m1=i<n-1?(d[1]-b[1])/(d[0]-b[0]):s;const lim=m=>s===0?0:Math.sign(m)!==Math.sign(s)?0:Math.sign(s)*Math.min(Math.abs(m),3*Math.abs(s));m0=lim(m0);m1=lim(m1);const t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b[1]+(t3-2*t2+t)*h*m0+(3*t2-2*t3)*c[1]+(t3-t2)*h*m1};
 const LOW=[[.88,0],[.955,.03],[.985,.1],[.976,.2],[.982,.3],[.996,.5],[1,.66],[.998,.745],[.978,.79],[.972,.88],[.955,.955],[.925,1]];

 /* ---- une carrosserie : fonctions de forme, puis maillage et coordonnées dans l'atlas ---- */
 const shape=p=>{const hm=Math.max(...p.top.map(q=>q[1]))-cr(p.belt,p.mid||0),zF=p.top.at(-1)[0],zR=p.top[0][0],W=z=>cr(p.w,z),B=z=>cr(p.belt,z),Y=z=>cr(p.top,z),O=z=>cr(p.bot,z),gb=p.gb||.915,
   xe=(z,y)=>{const w=W(z)*gb;return w-(w-p.wr)*Math.max(0,y-B(z))/hm},
   sec=(z,j,nT)=>{const w=W(z),b=B(z),o=O(z),y=Y(z),H=Math.max(.012,y-b),cw=Math.min(p.crown||.05,H*.5),dc=Math.min(p.dc||.085,H*.45),nl=LOW.length;if(j<nl){const q=LOW[j];return[q[0]*w,o+(b-o)*q[1]]}j-=nl;const ys=y-cw-dc;if(j<4){const Y_=b+.01+(ys-b-.01)*j/3;return[xe(z,Y_),Y_]}j-=4;const x1=xe(z,ys),rx=Math.min(.11,dc*1.25);if(j<4){const a=(j+1)/4*PI/2;return[x1-rx*(1-Math.cos(a)),ys+dc*Math.sin(a)]}j-=4;const x2=x1-rx,t=1-(j+1)/nT;return[x2*t,y-cw*t*t]};
  // abscisse du flanc à une hauteur donnée
  const side=(z,y)=>{const b=B(z),o=O(z);if(y>b)return xe(z,y);const t=(y-o)/(b-o);let i=0;while(i<LOW.length-2&&LOW[i+1][1]<t)i++;const f=(t-LOW[i][1])/(LOW[i+1][1]-LOW[i][1]);return(LOW[i][0]+(LOW[i+1][0]-LOW[i][0])*f)*W(z)};
  return{W,B,Y,O,xe,sec,side,zF,zR}};
 const cell=(p,s)=>{const S=p.S||200,F=S*1.35,zm=(s.zF+s.zR)/2,sl=(s.zF-s.zR)+.12,hS=(p.h+.06)*S,hT=1.28*S*(p.tw||.75),y0=rowY,x1=Math.ceil(sl*S)+8,hF=(p.h+.06)*F,wF=(p.fw||1)*F+10;rowY+=Math.ceil(Math.max(hS+hT+14,hF))+8;
  return{S,F,side:(z,y)=>[(z-zm+sl/2)*S,y0+hS-y*S],top:(z,x)=>[(z-zm+sl/2)*S,y0+hS+12+(x===0?-.025:x)*S],front:(x,y)=>[x1+8+(x===0?-.025:x)*F,y0+hF-y*F],rear:(x,y)=>[x1+wF+8+(x===0?-.025:x)*F,y0+hF-y*F],
   box:{side:[0,y0,x1-4,hS+2],top:[0,y0+hS+5,x1-4,hT+6],front:[x1-1,y0,wF-2,hF+2],rear:[x1+wF-1,y0,wF-2,hF+2]}}};
 const skin=(m,p,s,C,P,fine,baked)=>{const nT=fine?6:3,nl=LOW.length,nH=nl+8+nT,rF=p.rf||.34,rR=p.rr||.24,zs=[],n1=fine?(QL?54:34):24,kr=fine?7:4,a0=s.zR+rR,a1=s.zF-rF;
  for(let k=0;k<=kr;k++){const a=PI/2*(1-k/kr);zs.push([a0-rR*Math.sin(a),-a])}{const Z=[];for(let k=1;k<n1;k++)Z.push(a0+(a1-a0)*k/n1);for(const q of p.top)if(q[0]>a0+.02&&q[0]<a1-.02)Z.push(q[0]);Z.sort((a,b)=>a-b).forEach((z,i)=>{if(!i||z-Z[i-1]>.012)zs.push([z,0])})}for(let k=0;k<=kr;k++){const a=PI/2*k/kr;zs.push([a1+rF*Math.sin(a),a])}
  const pos=[],tri=[],vy=(y,f)=>cr(f?p.ff:p.fr,y),pt=([z,a],j,sg)=>{const [x,y]=s.sec(z,j,nT),w=s.W(z),r=a<0?rR:rF,k=1-(r*(1-Math.cos(a)))/w,q=Math.sin(Math.abs(a)),X_=x*k,xs=Math.max(.05,s.side(z,Math.min(y,s.B(z)))*k),bow=(a<0?-(p.br||.07):p.bf||.11)*Math.max(0,1-(X_/xs)**2)*q,l=vy(y,a>=0)*q*q;return[sg*X_,y,z+bow+(a<0?-l:l)]};
  const R=2*nH-1,V=[];zs.forEach(q=>{for(let i=0;i<R;i++){const j=i<nH?i:R-1-i;V.push(pt(q,j,i<nH?1:-1))}});for(let i=0;i<zs.length-1;i++)for(let k=0;k<R-1;k++){const a=i*R+k;tri.push([a,a+R,a+1],[a+1,a+R,a+R+1])}
  // boucliers : la dernière section est refermée rang par rang, avec le même bombé
  for(const e of[0,zs.length-1]){const q=zs[e],M=fine?12:5,b=V.length,z=q[0],a=q[1];for(let j=0;j<nH;j++){const c=pt(q,j,1),y=c[1],[x]=s.sec(z,j,nT),r=a<0?rR:rF,k=1-r/s.W(z),xs=Math.max(.05,s.side(z,Math.min(y,s.B(z)))*k);for(let i=0;i<=M;i++){const x_=c[0]*(1-2*i/M),l=vy(y,a>=0);V.push([x_,y,z+(a<0?-(p.br||.07):p.bf||.11)*Math.max(0,1-(x_/xs)**2)+(a<0?-l:l)])}}for(let j=0;j<nH-1;j++)for(let i=0;i<M;i++){const u=b+j*(M+1)+i;e?tri.push([u,u+1,u+M+1],[u+1,u+M+2,u+M+1]):tri.push([u,u+M+1,u+1],[u+1,u+M+1,u+M+2])}}
  for(const t of tri){const q=t[1];t[1]=t[2];t[2]=q}
  // normales lissées en soudant les points confondus
  const A=new V3(),D=new V3(),E=new V3(),key=v=>`${Math.round(v[0]*4e3)},${Math.round(v[1]*4e3)},${Math.round(v[2]*4e3)}`,N=new Map(),ks=V.map(key),fn=[];
  for(const t of tri){const [a,b,c]=t.map(i=>V[i]);A.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);D.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]);E.crossVectors(A,D);const l=E.length();fn.push(l<1e-9?null:[E.x/l,E.y/l,E.z/l]);if(l>1e-9)for(const i of t){const n=N.get(ks[i])||[0,0,0];n[0]+=E.x;n[1]+=E.y;n[2]+=E.z;N.set(ks[i],n)}}
  const map=new Map(),O={p:[],n:[],a:[],w:[],i:[],f:[]};tri.forEach((t,ti)=>{const f=fn[ti];if(!f)return;const cz=(V[t[0]][2]+V[t[1]][2]+V[t[2]][2])/3,cy=(V[t[0]][1]+V[t[1]][1]+V[t[2]][1])/3,c=f[1]>(p.ny||.6)?1:Math.abs(f[2])>.7?(f[2]>0?2:3):0,wz=c===0||c>1?(Math.abs(cz-p.za)<Math.abs(cz-p.zb)?p.za:p.zb):0;
   for(const i of t){const k=i+'|'+c+'|'+wz;let q=map.get(k);if(q===undefined){q=O.p.length/3;map.set(k,q);const v=V[i],n=N.get(ks[i]),l=Math.hypot(...n)||1,uv=c===0?C.side(v[2],v[1]):c===1?C.top(v[2],Math.abs(v[0])||1e-6):c===2?C.front(Math.abs(v[0])||1e-6,v[1]):C.rear(Math.abs(v[0])||1e-6,v[1]);O.p.push(...v);O.n.push(n[0]/l,n[1]/l,n[2]/l);O.a.push(uv[0]/AW,1-uv[1]/AH,cz>p.mid?1:2);c===1?O.w.push(9,9):O.w.push((v[2]-wz)/p.ra,(v[1]-p.R)/p.ra)}O.i.push(q)}});
  if(!baked){m.skin(O,P);return}
  // version légère : un masque par facette, cuit dans les sommets
  const cl=new T.Color(P[0]),px=(u,v)=>{const x=Math.min(cv.width-1,Math.max(0,u*cv.width|0)),y=Math.min(cv.height-1,Math.max(0,(1-v)*cv.height|0)),i=(y*cv.width+x)*4;return[DATA[i],DATA[i+1],DATA[i+2]]};const G={};for(let i=0;i<O.i.length;i+=3){const t=[O.i[i],O.i[i+1],O.i[i+2]],m_=(A_,k,d)=>(A_[t[0]*d+k]+A_[t[1]*d+k]+A_[t[2]*d+k])/3;if(Math.hypot(m_(O.w,0,2),m_(O.w,1,2))<1)continue;const k=px(m_(O.a,0,3),m_(O.a,1,3)),r=O.a[t[0]*3+2]>1.5,id=k[0]>128?'g':k[2]>170?(r?'t':'h'):k[2]>60?'c':k[1]<128?'b':'p';(G[id]=G[id]||[]).push(...t)}
  const MT={g:[0x0a0e12,.06,.15,1],t:TL,h:HL,c:CH,b:BK,p:P};for(const id in G){const g=new T.BufferGeometry(),re=new Map(),a=[],n=[],ix=G[id].map(i=>{let q=re.get(i);if(q===undefined){q=a.length/3;re.set(i,q);a.push(O.p[i*3],O.p[i*3+1],O.p[i*3+2]);n.push(O.n[i*3],O.n[i*3+1],O.n[i*3+2])}return q});g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(ix);m.add(g,MT[id])}};
 let DATA=null;

 /* ---- dessin des masques, en mètres ---- */
 const gl=g=>`rgb(255,${g|0},0)`,PT='#0f0',PK='rgb(0,20,0)',CR='rgb(0,40,95)',L1='rgb(0,0,205)',L2='rgb(0,0,255)';
 const pen=(C,k)=>{const f=C[k],B=C.box[k],S=k==='front'||k==='rear'?C.F:C.S;const o={S,clip(fn){X.save();X.beginPath();X.rect(...B);X.clip();fn(o);X.restore()},path(P,close=1){X.beginPath();P.forEach((q,i)=>{const [a,b]=f(...q);i?X.lineTo(a,b):X.moveTo(a,b)});close&&X.closePath();return o},fill(c){X.fillStyle=c;X.fill();return o},line(c,w){X.strokeStyle=c;X.lineWidth=Math.max(1.2,w*S);X.lineJoin='round';X.lineCap='round';X.stroke();return o},
   // courbe douce passant par des points
   soft(P,close=1){const c=new T.CatmullRomCurve3(P.map(q=>new V3(q[0],q[1],0)),!!close,'centripetal').getPoints(P.length*8).map(q=>[q.x,q.y]);return o.path(c,close)},
   dot(a,b,r,c){const [x,y]=f(a,b);X.beginPath();X.arc(x,y,r*S,0,TAU);X.fillStyle=c;X.fill();return o},ring(a,b,r,c,w){const [x,y]=f(a,b);X.beginPath();X.arc(x,y,r*S,0,TAU);return o.line(c,w)}};return o};
 const paint=(p,s,C)=>{const rg=(a,b,n,f)=>[...Array(n+1)].map((_,i)=>f(a+(b-a)*i/n)),d=p.dc||.085,cw=p.crown||.05;
  // vitres latérales : bande noire continue, puis carreaux entre les montants
  pen(C,'side').clip(q=>{const hi=z=>s.Y(z)-cw-d*.8-(p.rail||.035),lo=z=>s.B(z)+.03,[z0,z1]=p.dlo,ok=rg(z0,z1,60,z=>z).filter(z=>hi(z)>lo(z)+.015),A=ok[0],B=ok.at(-1);
   if(p.clad){q.path([...rg(s.zR-.1,s.zF+.1,2,z=>[z,.05]),...rg(s.zF+.1,s.zR-.1,20,z=>[z,s.O(z)+.17])]).fill(PK);for(const z of[p.za,p.zb])q.dot(z,p.R,p.ra+.07,PK)}else q.path([...rg(s.zR-.1,s.zF+.1,2,z=>[z,.02]),...rg(s.zF+.1,s.zR-.1,20,z=>[z,s.O(z)+(p.sill||.075)])]).fill(PK);
   const dlo=(a,b,e,r=.0)=>{const Z=rg(a,b,26,z=>z);return[...Z.map(z=>[z,lo(z)+e]),...Z.reverse().map(z=>[z+r,Math.max(lo(z)+e,hi(z)-e)])]};
   q.path(dlo(A,B,0)).fill(PK);if(p.trim)q.line(CR,.018);const cuts=[A+.03,...p.pil.flatMap(z=>[z-.028,z+.028]),B-.05];
   for(let i=0;i<cuts.length;i+=2){const a=cuts[i],b=cuts[i+1];if(b-a<.08)continue;q.path(dlo(a,b,.022));const [x0,yT]=C.side(a,hi((a+b)/2)),[,yB]=C.side(a,lo((a+b)/2)),g=X.createLinearGradient(0,yT,0,yB);g.addColorStop(0,gl(200));g.addColorStop(.45,gl(150));g.addColorStop(1,gl(30));q.fill(p.dark&&(a+b)/2<p.dark?gl(35):g);
    // dossiers et appuie-tête vus à travers le vitrage
    X.save();X.clip();for(const h of p.seat||[]){const y=lo(h);q.path([[h-.2,y-.1],[h+.13,y-.1],[h+.02,y+.24],[h-.16,y+.24]]).fill(gl(20));const [hx,hy]=C.side(h-.1,y+.32);X.beginPath();X.ellipse(hx,hy,.09*C.S,.085*C.S,0,0,TAU);X.fillStyle=gl(20);X.fill()}X.restore()}
   // joints de portes, trappe, moulures
   for(const D of p.doors||[]){q.soft(D,0).line('rgb(0,8,0)',.0085)}if(p.flap)q.ring(p.flap[0],p.flap[1],.075,'rgb(0,60,0)',.006);
   if(p.mold)q.path(rg(p.mold[0],p.mold[1],12,z=>[z,s.O(z)+(s.B(z)-s.O(z))*.27]),0).line(p.mold[2]?CR:PK,p.mold[2]?.016:.05);
   for(const L of p.sl||[])q.soft(L[0]).fill(L[1]).line(CR,.008)});
  // pare-brise, lunette, capot, malle : projection de dessus
  const pane=(k,F,cr_)=>pen(C,k).clip(F);
  pane('top',q=>{const W=(a,b,e)=>{const Z=rg(a,b,14,z=>z);return[...Z.map(z=>[z,Math.max(0,s.xe(z,s.Y(z)-cw-d)-e)]),[b,0],[a,0]]};for(const [a,b] of[p.ws||[],p.rw||[]]){if(a===undefined)continue;q.path(W(a,b,.045)).fill(PK);const e=.05*Math.sign(b-a),A=a+e*.7,B=b-e*.9;q.path(W(A,B,.09));const g=X.createLinearGradient(C.top(A,0)[0],0,C.top(B,0)[0],0);g.addColorStop(0,gl(25));g.addColorStop(.5,gl(60));g.addColorStop(1,gl(130));q.fill(g)}
   if(p.hood){q.soft(p.hood,0).line('rgb(0,8,0)',.009)}if(p.boot)q.soft(p.boot,0).line('rgb(0,8,0)',.009);for(const L of p.tl||[])q.soft(L[0]).fill(L[1]).line(CR,.008);if(p.roofg){const [a,b]=p.roofg;q.path([[a,0],[a,p.wr*.66],[b,p.wr*.7],[b,0]]).fill(PK).path([[a+.03,0],[a+.03,p.wr*.63],[b-.03,p.wr*.66],[b-.03,0]]).fill(gl(18))}});
  for(const k of['front','rear'])pane(k,q=>{const z=k==='front'?p.ws:p.rw;if(z&&(k==='front'?p.wsf:p.rwf)){const Z=rg(z[0],z[1],12,z=>z),e=x=>Z.map(z=>[Math.max(0,s.xe(z,s.Y(z)-cw-d)-x),s.Y(z)-(x>.05?.04:0)]);const O_=e(.05);q.path([...O_,[0,O_.at(-1)[1]],[0,O_[0][1]]]).fill(PK);const I_=e(.1);q.path([...I_,[0,I_.at(-1)[1]],[0,I_[0][1]]]).fill(gl(70))}(p[k]||[]).forEach(([P,c,w,op])=>{const r=op?q.path(P,op!==1):q.soft(P);c&&r.fill(c);w&&r.line(w[0],w[1])});
   if(k==='front')q.path([[0,.02],[1.4,.02],[1.4,s.O(s.zF)+.05],[0,s.O(s.zF)+.05]]).fill(PK);else q.path([[0,.02],[1.4,.02],[1.4,s.O(s.zR)+.13],[0,s.O(s.zR)+.13]]).fill(PK)})};

 /* ---- roues : pneu, jante creuse, branches, disque et étrier ---- */
 const wheel=(m,x,y,z,r,w,fine,al=AL,n=5,sty=0)=>{const wh=[y,z],s=Math.sign(x),q=fine?(QL?26:18):12,M=mx(x-s*w/2,y,z,0,0,-s*PI/2),la=(P,c)=>m.add(new T.LatheGeometry(P.map(a=>new V2(a[0]*r,a[1]*w)),q),c,M,wh);
  la(fine?[[.68,.42],[.74,.5],[.9,.52],[.975,.44],[1,.3],[1,-.3],[.975,-.46],[.7,-.5]]:[[.68,.45],[.93,.5],[1,.3],[1,-.4]],TY);la((fine?[[.63,.02],[.62,.2],[.64,.36],[.66,.45],[.695,.46]]:[[.62,.1],[.695,.46]]).reverse(),al);la([[.64,.02],[0,.02]],[0x101113,.8,.2]);
  if(!fine){m.add(new T.CylinderGeometry(r*.55,r*.55,.01,8),al,mx(x-s*w*.16,y,z,0,0,PI/2),wh);return}
  if(sty){la([[.0,.62],[.2,.6],[.3,.5],[.45,.47],[.6,.36],[.66,.42]].reverse(),al);return}
  la([[.5,.1],[.12,.1]],[0x8d9196,.35,.9,0]);for(let k=0;k<n;k++)for(const e of n<7?[-.13,.13]:[0]){const a=k/n*TAU,sh=new T.Shape();const w0=n<7?.05:.07,w1=n<7?.045:.09;sh.moveTo(-w0*r+e*r*.5,.1*r);sh.lineTo(w0*r+e*r*.5,.1*r);sh.lineTo(w1*r+e*r,.645*r);sh.lineTo(-w1*r+e*r,.645*r);const G=new T.ExtrudeGeometry(sh,{depth:w*.12,bevelEnabled:true,bevelSize:.006,bevelThickness:.008,bevelSegments:1});G.translate(0,0,w*.22).rotateX(0);G.rotateZ(a).rotateY(s*PI/2);m.add(G,al,mx(x-s*w/2,y,z),wh)}
  la([[.16,.2],[.15,.34],[.1,.4],[0,.4]],al);for(let k=0;k<5;k++){const a=(k+.5)/5*TAU;m.add(new T.CylinderGeometry(.009,.009,.012,6),BK,mx(x-s*w*.12,y+Math.cos(a)*r*.11,z+Math.sin(a)*r*.11,0,0,PI/2),wh)}m.box(.05,.13,.07,x-s*w*.42,y+r*.3,z-r*.32,[0x33363a,.5,.6],.7)};
 const liner=(m,x,y,z,r,fine)=>{const s=Math.sign(x),G=new T.CylinderGeometry(r*1.02,r*1.02,.42,fine?14:7,1,true,-.12,PI+.24);const i=G.index.array;for(let k=0;k<i.length;k+=3){const t=i[k];i[k]=i[k+1];i[k+1]=t}m.add(G,DK,mx(x-s*.23,y,z,0,0,PI/2));m.add(new T.CircleGeometry(r*1.02,fine?14:7,-.12,PI+.24),DK,mx(x-s*.43,y,z,0,s*PI/2,0))};
 const plate=(m,x,y,z,ry=0,rx=0)=>{m.box(.53,.12,.014,x,y,z,PL,rx,ry);const s=Math.cos(ry)>0?1:-1;for(const k of[-1,1])m.box(.038,.112,.016,x+k*.242,y,z+s*.001,[0x1c3f9c,.4,0,0],rx,ry);for(let i=0;i<9;i++)if(i!==2&&i!==6)m.box(.022,.062,.016,x-.18+i*.045,y,z+s*.0015,BK,rx,ry)};

 const OUT=[],JOB=[];
 const make=(p,extra)=>{const s=shape(p);p.mid=p.mid||0;const C=cell(p,s);paint(p,s,C);const P=p.P;JOB.push(()=>{const G=(p.id===4?[1,0,2]:[1,0]).map(f_=>{const fine=f_===1,m=mk();skin(m,p,s,C,P,fine,f_===2);
   for(const z of[p.za,p.zb])for(const k of[-1,1]){const x=k*(s.side(z,p.R+.1)-.012);wheel(m,x,p.R,z,p.R,p.tw_||.225,fine,p.rim,p.sp||5,p.sty);if(!p.open)liner(m,k*(s.side(z,p.R+.2)-.004),p.R,z,p.ra,fine);if(fine)m.add(new T.TorusGeometry(p.ra+.006,.012,5,QL?26:16,PI),p.clad?BK:P,mx(k*(s.side(z,p.R+p.ra*.6)-.006),p.R,z,0,k*PI/2,0))}
   extra(m,s,fine);return m.geo()});OUT[p.id]={G,len:p.len||s.zF-s.zR,wide:s.W(0),wr:p.R,fr:p.fr_}})};
 const mirror=(m,s,z,y,c,q=1)=>{for(const k of[-1,1]){const x=s.side(z,y-.06);m.ell(.09*q,.075*q,.1,k*(x+.13*q),y,z,c);m.box(.1,.026,.06,k*(x+.045),y-.055,z,BK);m.box(.13*q,.1*q,.01,k*(x+.13*q),y,z-.082,[0x9fb0bd,.05,1,1])}},
  handles=(m,s,Z,y,c)=>{for(const k of[-1,1])for(const z of Z){const Y_=y+(s.B(z)-s.B(0)),x=s.side(z,Y_);m.box(.022,.024,.17,k*(x+.016),Y_,z,c);m.ell(.012,.03,.07,k*(x-.002),Y_,z,DK)}},
  wipers=(m,s,z0,z1,w)=>{for(const x of[-w,.12]){const a=[x,s.Y(z0)-.01,z0],b=[x+w*.92,s.Y(z1)-.005,z1];m.rod(a,b,.009,BK,.007,4)}},
  fin=(m,s,z,c)=>m.add(new T.ConeGeometry(.03,.09,6).scale(.7,1,2.2),c,mx(0,s.Y(z)+.035,z,-.5)),driver=(m,y)=>{};

 /* ---- berline ---- */
 const lampF=(x0,x1,y0,y1,dy=.03)=>[[x0,y0+dy*.3],[x0+.02,y1-dy],[(x0+x1)/2,y1],[x1,y1+dy*.6],[x1+.03,y0+dy],[(x0+x1)/2,y0]];
 make({id:0,P:[0x1d4a86,.32,.4,1],h:1.5,mid:0,wr:.565,R:.335,ra:.385,za:1.42,zb:-1.42,rim:AL,
  top:[[-2.34,.95],[-2.24,1.03],[-1.86,1.085],[-1.55,1.17],[-1.05,1.365],[-.6,1.435],[-.1,1.452],[.28,1.415],[.62,1.27],[1.12,1.01],[1.24,.985],[1.75,.915],[2.15,.815],[2.38,.725]],belt:[[-2.34,.9],[-1.6,.965],[0,.925],[1.1,.905],[1.7,.85],[2.15,.765],[2.38,.685]],
  w:[[-2.34,.875],[-1.5,.915],[-.2,.905],[1.4,.912],[2,.885],[2.38,.845]],bot:[[-2.34,.34],[-1.95,.26],[1.75,.22],[2.1,.27],[2.38,.3]],ff:[[.15,-.1],[.3,0],[.55,.0],[.68,-.03],[.8,-.13]],fr:[[.2,-.08],[.45,0],[.7,-.01],[.88,-.03],[1,-.0]],
  dlo:[-1.75,1.0],pil:[-.3],seat:[.12,-.82],dark:-.3,ws:[1.12,.24],rw:[-1.82,-.86],doors:[[[.86,.9],[.93,.7],[.9,.42],[.82,.27]],[[-.3,.93],[-.31,.5],[-.31,.27]],[[-1.12,.95],[-1.2,.78],[-1.08,.62],[-1.05,.45],[-1.0,.27]]],flap:[-1.72,.78],trim:1,mold:[-.95,.8,1],
  hood:[[1.2,.8],[1.7,.74],[2.12,.66],[2.3,.5],[2.38,.2],[2.4,0]],boot:[[-1.83,.0],[-1.84,.68],[-2.0,.73],[-2.3,.7]],
  front:[[[[0,.36],[.55,.38],[.72,.48],[.6,.32],[0,.3]],PK],[[[0,.43],[.36,.43],[.42,.58],[.38,.665],[0,.675]],PK,[CR,.014],2],...[0,1,2,3].map(i=>[[[0,.47+i*.05],[.39,.47+i*.05]],0,[CR,.008],1]),[lampF(.44,.86,.565,.665),L1,[CR,.008]],[[[.47,.585],[.62,.578],[.86,.592]],0,[L2,.026],1],[[[.55,.63],[.57,.65],[.6,.63],[.57,.612]],L2],[[[.7,.64],[.72,.66],[.75,.64],[.72,.622]],L2],[[[0,.7],[.4,.695],[.7,.7]],0,['rgb(0,8,0)',.008],1]],
  sl:[[[[2.02,.6],[2.0,.665],[2.14,.7],[2.5,.69],[2.5,.58],[2.2,.578]],L1],[[[-2.5,.72],[-2.5,.88],[-2.14,.885],[-1.98,.83],[-2.12,.74]],L1]],
  rear:[[[[.36,.75],[.36,.86],[.6,.875],[1,.87],[1,.73],[.6,.735]],L1,[CR,.006]],[[[.4,.84],[.9,.845]],0,[L2,.022],1],[[[.4,.765],[.62,.765],[.62,.83]],0,[L2,.02],1],[[[0,.81],[.36,.81]],0,[CR,.014],1],[[[.34,.9],[.35,.62],[.3,.55],[0,.55]],0,['rgb(0,8,0)',.008],1],[[[.55,.42],[.82,.43],[.82,.46],[.55,.45]],L1]],
  fr_:[[.66,.62,2.3],[-.66,.62,2.3]],len:4.7},(m,s,f)=>{plate(m,0,.42,2.503);plate(m,0,.66,-2.415,PI);mirror(m,s,.74,1.0,[0x1d4a86,.32,.4,1]);if(!f)return;handles(m,s,[-.12,-1.0],.79,[0x1d4a86,.32,.4,1]);wipers(m,s,1.1,.98,.62);fin(m,s,-.95,[0x1d4a86,.32,.4,1]);for(const k of[-1,1])m.rod([k*.55,.32,-2.2],[k*.55,.32,-2.41],.04,CH,.04,10);m.ell(.04,.04,.015,0,.7,2.43,[0x8a8e92,.42,.8,.2])});

 /* ---- SUV ---- */
 const SU=[0xa3a8ad,.3,.55,1];
 make({id:1,P:SU,h:1.76,mid:0,wr:.6,R:.37,ra:.425,za:1.38,zb:-1.36,rim:DG,clad:1,dc:.09,
  top:[[-2.26,1.12],[-2.2,1.2],[-1.95,1.46],[-1.72,1.62],[-1.1,1.69],[-.4,1.705],[.05,1.675],[.42,1.52],[.98,1.16],[1.1,1.13],[1.6,1.08],[2.1,.98],[2.3,.86]],belt:[[-2.26,1.06],[-1.4,1.13],[0,1.08],[1.0,1.05],[1.7,.99],[2.1,.92],[2.3,.8]],
  w:[[-2.26,.9],[-1.4,.94],[-.2,.93],[1.35,.94],[2,.915],[2.3,.87]],bot:[[-2.26,.38],[-1.9,.28],[1.9,.27],[2.3,.3]],ff:[[.25,-.08],[.45,0],[.75,.0],[.85,-.03],[.98,-.1]],fr:[[.3,-.06],[.55,.0],[.95,-.04],[1.2,-.06]],rr:.2,
  dlo:[-2.0,.86],pil:[-.32,-1.22],seat:[.05,-.85],dark:-.35,rail:.03,ws:[.98,.02],rw:[-2.22,-1.76],rwf:1,doors:[[[.76,1.05],[.86,.85],[.84,.55],[.76,.42]],[[-.32,1.08],[-.33,.6],[-.33,.42]],[[-1.18,1.12],[-1.16,.9],[-1.0,.72],[-.93,.42]]],flap:[-1.72,.92],
  hood:[[1.08,.84],[1.6,.79],[2.02,.7],[2.22,.52],[2.3,.2],[2.31,0]],roofg:[-1.0,-.1],
  front:[[[[0,.4],[.6,.4],[.8,.55],[.72,.32],[0,.3]],PK],[[[0,.58],[.4,.58],[.5,.72],[.46,.83],[0,.835]],PK,[CR,.018],2],...[0,1,2].map(i=>[[[0,.64+i*.065],[.45,.64+i*.065]],0,[CR,.016],1]),[lampF(.53,.9,.74,.84),L1,[CR,.008]],[[[.55,.755],[.9,.765]],0,[L2,.028],1],[[[.55,.755],[.56,.825]],0,[L2,.026],1],[[[.66,.805],[.69,.825],[.72,.805],[.69,.785]],L2],[[[.62,.5],[.78,.52],[.8,.6],[.64,.57]],PK],[[[.66,.54],[.7,.565],[.74,.55],[.7,.525]],L2],[[[0,.865],[.5,.86],[.75,.87]],0,['rgb(0,8,0)',.008],1]],
  sl:[[[[1.94,.78],[1.92,.84],[2.06,.875],[2.5,.87],[2.5,.755],[2.1,.75]],L1],[[[-2.5,.92],[-2.5,1.08],[-2.1,1.09],[-1.9,1.03],[-2.05,.94]],L1]],
  rear:[[[[.42,.93],[.42,1.05],[.65,1.07],[1,1.07],[1,.9],[.65,.91]],L1,[CR,.006]],[[[.45,1.03],[.95,1.04]],0,[L2,.022],1],[[[.45,.95],[.7,.95],[.7,1.03]],0,[L2,.02],1],[[[0,1.0],[.42,1.0]],0,[CR,.02],1],[[[.6,1.12],[.62,.74],[.5,.66],[0,.66]],0,['rgb(0,8,0)',.008],1],[[[0,.4],[.9,.4],[.86,.6],[.5,.55],[0,.55]],PK,0,2],[[[.6,.5],[.8,.51],[.8,.54],[.6,.53]],L1]],
  fr_:[[.72,.79,2.2],[-.72,.79,2.2]],len:4.55},(m,s,f)=>{plate(m,0,.52,2.428);plate(m,0,.82,-2.3,PI);mirror(m,s,.6,1.18,SU,1.1);if(!f)return;handles(m,s,[-.15,-1.02],.95,SU);wipers(m,s,.96,.84,.62);fin(m,s,-1.4,SU);for(const k of[-1,1]){m.rod([k*.62,1.695,.0],[k*.6,1.68,-1.6],.018,AL,.018,7);for(const z of[-.05,-.8,-1.6])m.box(.03,.05,.08,k*.61,1.66,z,AL);m.rod([k*.6,.36,-2.1],[k*.6,.36,-2.3],.045,CH,.045,10)}m.box(1.0,.07,.16,0,.36,2.32,AL);m.box(1.1,.03,.16,0,1.575,-1.86,SU,.2)});

 /* ---- break ---- */
 const BR=[0x7c1814,.32,.35,1];
 make({id:2,P:BR,h:1.54,mid:0,wr:.575,R:.335,ra:.385,za:1.42,zb:-1.42,rim:AL,sp:7,
  top:[[-2.42,.98],[-2.36,1.06],[-2.12,1.3],[-1.92,1.41],[-1.3,1.465],[-.5,1.485],[0,1.47],[.32,1.42],[.66,1.27],[1.14,1.02],[1.26,.99],[1.75,.925],[2.15,.825],[2.38,.735]],belt:[[-2.42,.92],[-1.5,.965],[0,.93],[1.1,.91],[1.7,.855],[2.15,.775],[2.38,.695]],
  w:[[-2.42,.87],[-1.5,.91],[-.2,.905],[1.4,.91],[2,.885],[2.38,.845]],bot:[[-2.42,.35],[-2,.27],[1.75,.23],[2.1,.28],[2.38,.3]],ff:[[.15,-.1],[.3,0],[.55,.0],[.68,-.03],[.8,-.13]],fr:[[.2,-.08],[.45,0],[.7,-.01],[1.06,-.04]],rr:.2,
  dlo:[-2.2,1.02],pil:[-.3,-1.24],seat:[.12,-.82],dark:-.3,ws:[1.14,.27],rw:[-2.38,-1.97],rwf:1,doors:[[[.86,.9],[.93,.7],[.9,.42],[.82,.28]],[[-.3,.93],[-.31,.5],[-.31,.28]],[[-1.18,.95],[-1.22,.78],[-1.08,.62],[-1.05,.45],[-1.0,.28]]],flap:[-1.8,.78],trim:1,
  hood:[[1.22,.8],[1.7,.74],[2.12,.66],[2.3,.5],[2.38,.2],[2.4,0]],roofg:[-1.2,.05],
  front:[[[[0,.36],[.55,.38],[.78,.5],[.66,.32],[0,.3]],PK],[[[0,.42],[.42,.45],[.5,.62],[.44,.675],[0,.68]],PK,[CR,.01],2],...[0,1,2,3,4,5,6].map(i=>[[[.03+i*.06,.46],[.04+i*.063,.66]],0,[CR,.007],1]),[lampF(.52,.86,.59,.675),L1,[CR,.008]],[[[.54,.6],[.88,.62]],0,[L2,.026],1],[[[.8,.6],[.8,.42]],0,[L2,.014],1],[[[.6,.645],[.63,.665],[.66,.645],[.63,.625]],L2],[[[0,.705],[.4,.7],[.7,.705]],0,['rgb(0,8,0)',.008],1]],
  sl:[[[[2.04,.615],[2.02,.67],[2.16,.7],[2.5,.695],[2.5,.59],[2.2,.59]],L1],[[[-2.6,.8],[-2.6,.95],[-2.2,.95],[-2.05,.9],[-2.2,.82]],L1]],
  rear:[[[[.4,.8],[.4,.92],[.65,.94],[1,.94],[1,.79],[.65,.79]],L1,[CR,.006]],[[[.44,.905],[.95,.915]],0,[L2,.028],1],[[[.44,.86],[.95,.87]],0,[L2,.028],1],[[[.44,.82],[.95,.825]],0,[L2,.014],1],[[[.56,1.0],[.56,.62],[.46,.55],[0,.55]],0,['rgb(0,8,0)',.008],1],[[[.55,.42],[.82,.43],[.82,.46],[.55,.45]],L1]],
  fr_:[[.68,.63,2.3],[-.68,.63,2.3]],len:4.8},(m,s,f)=>{plate(m,0,.42,2.503);plate(m,0,.72,-2.48,PI);mirror(m,s,.76,1.01,BR);if(!f)return;handles(m,s,[-.12,-1.02],.79,CH);wipers(m,s,1.12,1.0,.62);fin(m,s,-1.6,BR);for(const k of[-1,1]){m.rod([k*.575,1.475,.0],[k*.565,1.455,-1.8],.015,AL,.015,7);for(const z of[0,-.9,-1.8])m.box(.028,.05,.07,k*.57,1.44,z,AL)}m.box(1.02,.028,.16,0,1.355,-2.08,BR,.25);m.box(.5,.05,.03,0,.3,-2.45,BK)});

 /* ---- petite ancienne des années 60 ---- */
 const CL=[0x8fbfb2,.35,.05,1];
 make({id:3,P:CL,h:1.46,mid:0,wr:.5,R:.3,ra:.335,za:1.15,zb:-1.14,rim:CH,sty:1,dc:.12,crown:.07,gb:.9,sill:.03,tw_:.16,
  top:[[-1.95,.62],[-1.85,.76],[-1.55,.9],[-1.2,1.0],[-.95,1.17],[-.62,1.34],[-.2,1.415],[.2,1.39],[.42,1.29],[.68,1.05],[.8,.98],[1.25,.92],[1.65,.8],[1.88,.66]],belt:[[-1.95,.56],[-1.6,.76],[-1,.89],[0,.9],[.8,.88],[1.3,.8],[1.7,.68],[1.88,.58]],
  w:[[-1.95,.62],[-1.5,.73],[-.6,.77],[.6,.77],[1.3,.745],[1.88,.63]],bot:[[-1.95,.34],[-1.5,.25],[1.5,.24],[1.88,.32]],ff:[[.3,-.05],[.45,0],[.62,-.02],[.7,-.05]],fr:[[.3,-.05],[.45,0],[.65,-.04]],rf:.42,rr:.42,bf:.09,br:.09,
  dlo:[-1.0,.62],pil:[-.3],seat:[.02,-.65],rail:.05,ws:[.7,.3],rw:[-1.17,-.72],doors:[[[.6,.88],[.62,.6],[.55,.32]],[[-.3,.9],[-.31,.55],[-.3,.32]],[[-1.0,.88],[-.93,.7],[-.8,.5],[-.78,.32]]],trim:1,mold:[-1.5,1.55,1],
  hood:[[.78,.62],[1.3,.56],[1.7,.4],[1.86,.18],[1.88,0]],boot:[[-1.22,0],[-1.24,.45],[-1.6,.42],[-1.88,.28]],
  front:[[[[0,.44],[.24,.45],[.26,.53],[0,.55]],PK,[CR,.012],2],...[0,1,2].map(i=>[[[0,.46+i*.028],[.24,.46+i*.028]],0,[CR,.008],1])],rear:[...[0,1,2,3].map(i=>[[[.05,.62+i*.03],[.24,.62+i*.03]],0,['rgb(0,8,0)',.01],1])],fr_:[[.5,.63,1.86],[-.5,.63,1.86]],len:3.9},(m,s,f)=>{plate(m,0,.37,2.02);plate(m,0,.52,-2.07,PI);
   for(const k of[-1,1]){m.add(new T.CylinderGeometry(.1,.12,.16,f?20:10),CL,mx(k*.5,.64,1.72,PI/2));m.add(new T.TorusGeometry(.1,.014,6,f?22:10),CH,mx(k*.5,.64,1.81));m.ell(.094,.094,.035,k*.5,.64,1.805,HL);m.ell(.045,.07,.04,k*.52,.66,-1.88,TL);m.ell(.032,.032,.03,k*.55,.47,1.86,[0xd86a10,.3,0,1,.12])}
   for(const [z,e] of[[1.97,1],[-2.03,-1]]){const P_=[];for(let i=0;i<=10;i++){const t=i/10*2-1;P_.push(new V3(t*.74,.43,z-e*.3*Math.pow(Math.abs(t),3.2)))}m.add(new T.TubeGeometry(new T.CatmullRomCurve3(P_),f?24:10,.038,f?8:5).scale(1,1,1),CH);if(f)for(const x of[-.34,.34])m.rod([x,.35,z+e*.012],[x,.55,z+e*.012],.022,CH,.018,8)}
   if(!f)return;for(const k of[-1,1]){m.rod([k*.72,.9,.55],[k*.82,1.0,.62],.01,CH,.01,5);m.add(new T.CylinderGeometry(.06,.06,.015,14),CH,mx(k*.84,1.02,.62,PI/2))}handles(m,s,[-.18,-.86],.72,CH);wipers(m,s,.7,.58,.42);m.ell(.03,.03,.02,0,.76,1.88,CH);m.rod([0,.99,.86],[0,.9,1.4],.007,CH,.007,5)});

 /* ---- fourgon d'artisan ---- */
 const VA=[0xe4e5e3,.38,.05,1];
 make({id:4,P:VA,h:2.5,S:168,mid:.4,wr:.86,gb:.965,R:.35,ra:.42,za:1.82,zb:-1.72,rim:GR,sp:8,dc:.1,crown:.04,fw:1.02,ny:.55,tw:.95,sill:.05,
  top:[[-2.86,2.36],[-2.8,2.42],[-1.5,2.46],[.6,2.46],[1.0,2.42],[1.22,2.3],[1.5,1.98],[2.0,1.42],[2.12,1.33],[2.5,1.18],[2.76,1.02],[2.86,.92]],belt:[[-2.86,1.24],[1.2,1.24],[2.0,1.2],[2.5,1.06],[2.86,.84]],
  w:[[-2.86,.96],[-1.5,.985],[1.8,.985],[2.4,.95],[2.86,.88]],bot:[[-2.86,.4],[-2.3,.33],[2.2,.28],[2.86,.3]],ff:[[.2,-.05],[.45,0],[.8,-.02],[1.0,-.08]],fr:[[.4,0],[.6,0],[2.4,-.03]],rf:.3,rr:.1,br:.02,
  dlo:[.62,1.86],pil:[],seat:[.95],rail:.36,ws:[2.02,1.12],doors:[[[1.72,1.24],[1.62,.95],[1.35,.78],[1.32,.4]],[[.5,2.05],[.5,1.2],[.5,.4]],[[.5,2.05],[.9,2.12],[1.3,1.98]],[[-.78,2.3],[-.78,1.2],[-.78,.4]],[[-.78,2.3],[-.1,2.32],[.5,2.3]]],mold:[-2.8,2.6,0],flap:[.72,1.0],
  hood:[[2.1,.8],[2.5,.76],[2.75,.62],[2.84,.3],[2.86,0]],
  front:[[[[0,.4],[.78,.4],[.86,.54],[.8,.34],[0,.32]],PK],[[[0,.62],[.42,.62],[.5,.8],[.46,.87],[0,.88]],PK,[CR,.012],2],...[0,1,2].map(i=>[[[0,.68+i*.065],[.46,.68+i*.065]],0,[CR,.012],1]),[[[.54,.66],[.55,.84],[.7,.95],[.92,1.0],[.95,.72],[.72,.66]],L1,[CR,.008]],[[[.56,.68],[.72,.69],[.92,.75]],0,[L2,.02],1],[[[.66,.82],[.7,.86],[.74,.82],[.7,.78]],L2]],
  sl:[[[[2.52,.72],[2.44,.86],[2.5,1.0],[3,.96],[3,.68]],L1],[[[-2.9,1.0],[-2.9,1.55],[-2.78,1.55],[-2.78,1.0]],L1]],
  rear:[[[[.05,1.55],[.05,2.12],[.78,2.12],[.8,1.55]],PK,0,2],[[[.09,1.59],[.09,2.08],[.74,2.08],[.76,1.59]],gl(60),0,2],[[[.86,1.0],[.86,1.55],[1,1.55],[1,1.0]],L1,0,2],[[[.91,1.05],[.91,1.3]],0,[L2,.04],1],[[[0,.5],[0,2.4]],0,['rgb(0,8,0)',.01],1],[[[.82,2.3],[.82,.5],[0,.5]],0,['rgb(0,8,0)',.009],1],[[[0,.34],[1,.34],[1,.52],[0,.52]],PK,0,2]],
  fr_:[[.72,.8,2.78],[-.72,.8,2.78]],len:5.8},(m,s,f)=>{plate(m,0,.5,2.985);plate(m,-.45,.74,-2.89,PI);for(const k of[-1,1]){m.box(.13,.32,.2,k*1.17,1.5,1.5,BK);m.box(.11,.26,.01,k*1.17,1.5,1.395,[0x9fb0bd,.05,1,1]);m.box(.14,.04,.06,k*1.03,1.38,1.5,BK)}for(const z of[-2.2,-1.1,.1])m.box(1.62,.035,.05,0,2.54,z,AL);for(const k of[-1,1])m.box(.035,.05,3.0,k*.78,2.52,-1.05,AL);
   m.rod([-.32,2.6,-2.3],[-.32,2.6,1.0],.022,AL,.022,6);m.rod([-.62,2.6,-2.3],[-.62,2.6,1.0],.022,AL,.022,6);if(!f)return;for(let i=0;i<11;i++)m.rod([-.32,2.6,-2.2+i*.31],[-.62,2.6,-2.2+i*.31],.014,AL,.014,5);m.rod([.35,2.63,-2.4],[.35,2.63,.9],.055,[0xc8742a,.6],.055,10);handles(m,s,[.68,-.62],1.02,BK);wipers(m,s,2.0,1.86,.68);m.box(.02,.14,.05,-.06,1.2,-2.9,BK);for(const k of[-1,1])for(const y of[.75,1.4,2.15])m.box(.05,.09,.05,k*.85,y,-2.875,BK)});

 /* ---- camion : cabine avancée ---- */
 const TR=[0xa82418,.32,.2,1];
 make({id:5,P:TR,h:3.3,S:170,mid:3,wr:1.12,gb:.985,R:.5,ra:.6,za:3.35,zb:-2.6,rim:AL,sp:8,tw_:.3,dc:.14,crown:.05,fw:1.28,tw:1,sill:.02,
  top:[[2.3,3.12],[2.5,3.2],[3.4,3.24],[3.95,3.18],[4.2,3.1],[4.3,3.05]],belt:[[2.3,1.66],[4.3,1.62]],w:[[2.3,1.2],[2.6,1.235],[4.0,1.235],[4.3,1.22]],bot:[[2.3,.62],[4.3,.42]],ff:[[.4,-.05],[.6,.03],[1.2,.02],[1.62,0],[2.4,-.12],[3.1,-.34]],fr:[[.5,0],[3.2,0]],rf:.26,rr:.08,br:.01,bf:.09,
  dlo:[2.94,4.12],pil:[],seat:[3.3],rail:.42,doors:[[[4.1,1.62],[4.08,1.3],[3.98,1.18]],[[2.88,2.95],[2.88,1.7],[2.88,.95]],[[2.88,2.95],[3.5,3.02],[4.0,2.9],[4.12,2.2],[4.1,1.6]]],
  front:[[[[0,1.68],[1.14,1.7],[1.08,2.78],[0,2.82]],PK,0,2],[[[0,1.74],[1.08,1.76],[1.02,2.7],[0,2.74]],gl(75),0,2],[[[0,1.0],[.72,1.0],[.86,1.46],[0,1.5]],PK,[CR,.014],2],...[0,1,2,3,4].map(i=>[[[0,1.08+i*.085],[.76+i*.02,1.08+i*.085]],0,[CR,.022],1]),[[[0,.62],[.5,.62],[.56,.88],[0,.9]],PK,0,2],[[[.72,.62],[.72,.8],[1.0,.86],[1.3,.88],[1.3,.62]],L1,[CR,.012]],[[[.74,.64],[1.28,.65]],0,[L2,.022],1],[[[.85,.75],[.9,.8],[.95,.75],[.9,.7]],L2],[[[0,1.56],[1.2,1.55]],0,['rgb(0,8,0)',.012],1]],
  sl:[[[[4.12,.64],[4.12,.84],[4.5,.86],[4.5,.62]],L1]],rear:[],fr_:[[.9,.74,4.4],[-.9,.74,4.4]],len:8.95},(m,s,f)=>{plate(m,0,.54,4.42);
   m.add(new T.CylinderGeometry(.07,.07,2.3,8).rotateZ(PI/2),BK,mx(0,2.98,4.2));m.box(2.3,.05,.34,0,2.96,4.24,[0x141517,.3,0,1],.5);for(const k of[-1,1]){m.box(.16,.52,.2,k*1.44,2.35,4.12,BK);m.box(.14,.46,.01,k*1.44,2.35,4.015,[0x9fb0bd,.05,1,1]);m.box(.26,.035,.05,k*1.32,2.64,4.12,BK);m.box(.12,.05,.05,k*.9,3.2,4.02,HL);for(let i=0;i<3;i++)m.box(.12,.035,.46,k*1.19,.6+i*.3,3.0-.1,AL);
    m.box(.04,.78,.05,k*1.2,1.95,2.84,CH);liner(m,k*1.2,.55,-2.6,.62,f);
    m.rod([k*.45,.95,2.3],[k*.45,.95,-4.4],.1,BK,.1,4);m.box(.03,.62,2.9,k*1.22,.72,-.2,[0xb8bcc0,.35,.5]);m.box(.03,.05,2.92,k*1.225,.5,-.2,BK);for(let i=0;i<3;i++)m.box(.035,.06,.16,k*1.225,.95,-1.1+i*.9,[0xd86a10,.3,0,1,.3]);m.add(new T.CylinderGeometry(.3,.3,.95,f?18:9).rotateX(PI/2),[0xc4c8cc,.25,.9],mx(k*.95,.72,1.72));m.box(.42,.2,.05,k*.92,.86,-4.55,TL);m.box(.44,.22,.04,k*.92,.86,-4.53,BK);m.box(.08,.08,.04,k*1.18,3.62,-4.55,TL);m.box(.5,.6,.02,k*.95,.42,-3.35,BK)}
   // caisse frigorifique à cadres alu, bandes réfléchissantes, groupe froid
   const W_=[0xe9ebec,.32,.05,.6];m.box(2.5,2.52,6.72,0,2.36,-1.14,W_);for(const k of[-1,1]){for(const y of[1.12,3.6])m.box(.05,.1,6.76,k*1.245,y,-1.14,AL);for(const z of[-4.49,2.21])m.box(.09,2.56,.09,k*1.225,2.36,z,AL);if(f)for(let i=1;i<9;i++)m.box(.008,2.36,.012,k*1.2525,2.36,-4.49+i*.745,[0xb4b8bb,.5]);m.box(.008,.42,6.6,k*1.2535,1.62,-1.14,[0x1f6a4a,.35,0,.6]);m.box(.009,.08,6.6,k*1.254,1.92,-1.14,[0xe0a020,.4,0,.6]);m.box(.01,.05,6.6,k*1.255,1.2,-1.14,[0xe8e4d0,.3,0,0,.08])}
   m.box(1.7,.9,.36,0,2.75,2.38,[0xdadcde,.45]);m.box(1.4,.5,.02,0,2.8,2.57,BK);m.box(2.42,2.36,.03,0,2.36,-4.51,W_);m.box(.02,2.36,.04,0,2.36,-4.52,BK);if(f)for(const x of[-.75,-.3,.3,.75]){m.rod([x,1.15,-4.56],[x,3.55,-4.56],.018,CH,.018,6);m.box(.07,.16,.05,x,1.75,-4.56,CH)}m.box(2.4,.14,.1,0,.52,-4.52,BK);plate(m,0,.7,-4.56,PI);if(f)wipers(m,{Y:z=>z>4.4?1.76:1.9},4.41,4.36,.9)});

 DATA=X.getImageData(0,0,cv.width,cv.height).data;JOB.forEach(j=>j());DATA=null;const map=new T.CanvasTexture(cv);map.colorSpace=T.NoColorSpace;map.anisotropy=8;map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.onUpdate=()=>{map.onUpdate=null};
 return{L:OUT,map,cv,rows:rowY}}
