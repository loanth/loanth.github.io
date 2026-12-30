/* Grande tribune du circuit, face aux stands : toit en toile tendue sur mâts haubanés, gradins et accès voûtés, loges vitrées,
   pignon ouvert (buvette, tour d'escalier), public en vraies silhouettes, bandeau LED, blocs de protection, écran géant.
   La ola suit la moto ; le klaxon fait lever la foule. Repère : +z vers la route, x dans le sens de la marche, origine au bord de la tribune. */
import {gens} from './gens.js';
import {shadowOnly} from './perf.js';
const PI=Math.PI,LEN=80,H2=LEN/2,ROWS=14,TR=.8,RI=.42,Y0=1.7,BAY=16;
// hauteur de la route au droit de x (la chaussée est en pente, la tribune est de niveau)
const roadY=({SP,TG,i},x)=>{const n=i+Math.round(x/SP[i].distanceTo(SP[i+1]));return SP[Math.max(0,Math.min(SP.length-1,n))].y};
export const standEx=o=>{const {SP,SD,TG,W,i}=o;return[-42,-28,-14,0,14,28,42].map(x=>({x:SP[i].x+TG[i].x*x-SD[i].x*(W+19),z:SP[i].z+TG[i].z*x-SD[i].z*(W+19),r:16.5,y:roadY(o,x)-.25,flat:true}))};

export function standBuild(o){const {T,S,R,ARCH,LM,QL,MOB,RM,emis,mergeGeometries,SP,SD,W,i,titles}=o,V3=T.Vector3,M4=T.Matrix4,V2=T.Vector2,root=new T.Group(),g=new T.Group(),K=ARCH.kit(1,1,1),{B,box}=K,I=new M4();let s0=57;const rr=()=>(s0=(s0*16807)%2147483647)/2147483647;
 const r=SD[i].clone().setY(0).normalize();root.add(g);root.userData.max=150;/* caché par le relief au-delà */root.position.copy(SP[i]).addScaledVector(r,-(W+10));root.position.y=Math.max(roadY(o,-44),roadY(o,0),roadY(o,44))-.05;root.rotation.y=Math.atan2(r.x,r.z);S.add(root);
 const GR=0x8d969c,DK=0x2b2f34,RD=0xb8281e,WH=0xe9ebea,U={value:0},v=(x,y,z)=>new V3(x,y,z),bx=(b,w,h,d,x,y,z,c,rz=0,rx=0)=>box(b,I,w,h,d,x,y,z,c,rz,rx),bar=(a,b,t,c)=>B.paint.bar(a,b,t,c),_u=v(0,1,0),
  tube=(a,b,r0,r1,c,n=8)=>{const d=b.clone().sub(a),l=d.length();B.paint.add(new T.CylinderGeometry(r1,r0,l,QL?n:Math.min(n,5),1),c,new M4().compose(a.clone().addScaledVector(d,.5),new T.Quaternion().setFromUnitVectors(_u,d.normalize()),v(1,1,1)),0)},
  D=ROWS*TR,yT=Y0+ROWS*RI,yk=z=>Y0+Math.max(0,-z/TR)*RI,VOM=[-24,-8,8,24],VW=1.05,K0=4,K1=9,ais=VOM;

 /* ---- gradins : marches en béton interrompues par les accès voûtés, escaliers, nez jaunes ---- */
 bx(B.conc,LEN,Y0+.6,.35,0,(Y0-.6)/2,0,0xffffff);bx(B.conc,LEN+10,3,D+6,-1,-1.55,-D/2-1.6,0xe8e6e0);
 for(let k=0;k<ROWS;k++){const cut=k>=K0&&k<K1,y=Y0+k*RI-.02,z=-(k+.5)*TR;if(!cut)bx(B.conc,LEN,RI+.14,TR+.1,0,y,z,k%2?0xfffdf6:0xf4f2ec);else for(let j=0;j<=VOM.length;j++){const a=j?VOM[j-1]+VW:-H2,b=j<VOM.length?VOM[j]-VW:H2;bx(B.conc,b-a,RI+.14,TR+.1,(a+b)/2,y,z,k%2?0xfffdf6:0xf4f2ec)}}
 for(const x of ais)for(let k=0;k<ROWS;k++){if(k>=K0&&k<K1)continue;bx(B.conc,1.25,.2,.4,x,Y0+k*RI+.13+RI/2,-(k+.2)*TR-.38,0xe8e4da);bx(B.paint,1.2,.012,.05,x,Y0+k*RI+.235+RI/2,-(k+.2)*TR-.2,0xd9a21c)}
 for(const x of VOM){const z0=-K0*TR,z1=-K1*TR,yf=Y0+(K0-1)*RI+RI/2+.05,yt=Y0+K1*RI+.5;for(const s of[-1,1]){const sh=new T.Shape([[-z0-.02,yf-.6],[-z0-.02,yk(z0)+1.02],[-z1,yt],[-z1+.5,yt],[-z1+.5,yf-.6]].map(q=>new V2(...q))),e=new T.ExtrudeGeometry(sh,{depth:.18,bevelEnabled:false}).rotateY(PI/2);B.conc.add(e,0xf4f2ec,new M4().makeTranslation(x+s*VW-(s>0?.0:.18),0,0),0);
   bar(v(x+s*(VW+.05),yk(z0)+1.2,z0),v(x+s*(VW+.05),yt+.32,z1-.4),.05,GR)}
  bx(B.conc,VW*2,.1,-z1+z0+1,x,yf-.05,(z0+z1)/2-.4,0xd8d5cc);bx(B.conc,VW*2+.36,.3,.7,x,yt-.15,z1-.2,0xf4f2ec);bx(B.dark,VW*2,yt-yf,.1,x,(yt+yf)/2,z1-.42,0x606468);bx(B.paint,VW*2+.3,.05,.05,x,yt+.62,z1-.02,GR);bx(B.paint,VW*2-.1,.34,.05,x,yt-.5,z1+.12,0x1f6a3c);for(const s of[-1,0,1])bar(v(x+s*VW,yt,z1-.02),v(x+s*VW,yt+.64,z1-.02),.045,GR)}
 // garde-corps du premier rang et rampes d'escalier
 for(const [y,t] of[[1.35,.07],[.95,.04],[.6,.04]])bx(B.paint,LEN,t,t,0,Y0+y,.1,GR);for(let x=-H2;x<=H2;x+=2)bx(B.paint,.06,1.1,.06,x,Y0+.8,.1,GR);

 /* ---- pignons : poutre crémaillère, poteaux, garde-corps plein, grande galerie ouverte dessous ---- */
 const rake=(b,x,w,c)=>{const p=[[-.25,-.05],[-.25,Y0+.6],[0,Y0+.6]];for(let k=0;k<ROWS;k++)p.push([k*TR,Y0+k*RI+.09],[(k+1)*TR,Y0+k*RI+.09]);p.push([D,yT+.05],[D+.7,yT+.05],[D+.7,yT-1.3],[D-.1,yT-1.35],[2.7,.95],[2.1,.6],[2.1,-.05]);const e=new T.ExtrudeGeometry(new T.Shape(p.map(q=>new V2(...q))),{depth:w,bevelEnabled:false}).rotateY(PI/2);b.add(e,c,new M4().makeTranslation(x-w/2,0,0),0)};
 for(const s of[-1,1]){const x=s*(H2+.2);rake(B.conc,x,.55,0xfbf9f2);rake(B.conc,s*(H2-7.6),.4,0xd8d5cc);
  for(const [xx,w] of[[x,.55],[s*(H2-7.6),.45]]){bx(B.conc,w,yk(-6.2)-1,w,xx,(yk(-6.2)-1)/2,-6.2,0xf4f2ec);bx(B.conc,w+.1,yT-.6,.7,xx,(yT-.6)/2,-D-.35,0xf4f2ec)}
  // bandeau plein du garde-corps, incliné comme les gradins
  {const a=Math.atan2(RI,TR),l=D/Math.cos(a),yc=yk(-D/2)+.72;bx(B.paint,.09,.92,l,x,yc,-D/2,RD,0,a);bx(B.paint,.2,.08,l+.1,x,yc+.52,-D/2,WH,0,a);bx(B.paint,.13,.05,l,x,yc-.45,-D/2,WH,0,a)}
  // mur du fond de la galerie, vitrine de la buvette
  const M=new M4().makeTranslation(s*(H2-3.9),0,-D-.95),u0=-3,u1=3;bx(B.dark,8.4,yT-.2,.2,s*(H2-3.9),yT/2-.1,-D-1.1,0xb0b4b8);{const q=[[2.4,0],[2.6,.9],[D+.2,yT-.9],[D+.2,0]].map(p=>new V2(...p));const e=new T.ExtrudeGeometry(new T.Shape(q),{depth:.2,bevelEnabled:false}).rotateY(PI/2);B.dark.add(e,0xb0b4b8,new M4().makeTranslation(s*(H2-7.5)-.1,0,0),0)}
  const f=(k)=>s>0?[-u1,-u0]:[u0,u1],[a,b]=f();box(B.paint,M,b-a+.3,.12,.5,(a+b)/2,2.72,.2,DK);K.frame(M,a,1.05,b,2.6,.03,DK,.07,4,1);K.glass(M,a,1.05,b,2.6,.0,[a,-.2,b,2.9],2,3.2);box(B.wood,M,b-a+.2,1.0,.3,(a+b)/2,.5,.12,0xffffff);box(B.conc,M,b-a+.4,.07,.62,(a+b)/2,1.04,.26,0xf4efe4);
  // store rayé
  for(let j=0;j<12;j++)box(B.paint,M,(b-a+.4)/12,.03,1.35,a-.2+(j+.5)*(b-a+.4)/12,2.86,.95,j%2?WH:RD,0,.3);
  // mange-debout
  for(const [dx,z] of[[2.2,-4.6],[3.6,-8.4],[1.9,-10.2],[4.6,-6.0]]){const xx=s*(H2-dx);B.paint.cyl(.36,.36,.04,xx,1.1,z,WH,QL?18:8);B.paint.cyl(.035,.035,1.08,xx,.55,z,DK,8);B.paint.cyl(.24,.26,.03,xx,.03,z,DK,QL?16:8)}}
 // mur arrière de la galerie
 bx(B.dark,LEN-16,yT,.3,0,yT/2-.4,-D-1.9,0xffffff);bx(B.conc,LEN,.3,3,0,yT-.1,-D-1.4,0xffffff);
 // emmarchement du parvis
 for(let k=0;k<5;k++)bx(B.conc,.42,3,6,-H2-6.2-k*.36,-1.55-(k+1)*.17,-6,0xf0ede4);for(const z of[-3.1,-8.9]){bar(v(-H2-6.2,.95,z),v(-H2-7.9,.1,z),.05,GR);bar(v(-H2-6.2,-.1,z),v(-H2-6.2,.95,z),.05,GR);bar(v(-H2-7.9,-1,z),v(-H2-7.9,.1,z),.05,GR)}

 /* ---- tour d'escalier vitrée, au fond du pignon ---- */
 const TX=-H2-3.1,TZ=-D-1.9,TW=4.6,TH=13.4;
 {bx(B.conc,.5,TH,.5,TX-TW/2,TH/2,TZ+TW/2,WH);bx(B.conc,.5,TH,.5,TX-TW/2,TH/2,TZ-TW/2,WH);bx(B.conc,.5,TH,.5,TX+TW/2,TH/2,TZ+TW/2,WH);bx(B.dark,TW,TH,.2,TX,TH/2,TZ-TW/2,0xb0b4b8);bx(B.dark,.2,TH,TW,TX+TW/2,TH/2,TZ,0xb0b4b8);bx(B.conc,TW+.9,.35,TW+.9,TX,TH+.1,TZ,WH);bx(B.paint,TW+1.1,.08,TW+1.1,TX,TH+.31,TZ,DK);
  // face tournée vers la moto qui arrive : cassettes rouges et texte à gauche, verre à droite ; face route : verre
  const A=new M4().makeRotationY(-PI/2).setPosition(TX-TW/2,0,TZ),F=new M4().makeTranslation(TX,0,TZ+TW/2),fl=[.2,3.4,6.6,9.8,13];
  for(let j=0;j<10;j++)box(B.paint,A,1.62,1.26,.12,-1.2,.85+j*1.285,.06,[0xb8281e,0xb02418,0xbe3024][j%3]);
  for(let j=0;j<4;j++){for(const [m,a,b,n] of[[A,-.32,2.05,2],[F,-2.05,2.05,4]]){K.frame(m,a,fl[j]+.3,b,fl[j+1]-.02,.04,DK,.08,n,2,.05,.1);for(let c=0;c<n;c++)K.glass(m,a+(b-a)*c/n,fl[j]+.3,a+(b-a)*(c+1)/n,fl[j+1]-.02,0,[-2.1,fl[j]-.1,2.1,fl[j+1]-.1],2,3.6);box(B.conc,m,b-a+.2,.34,.2,(a+b)/2,fl[j]+.12,.02,0xf4f2ec);
    // volée d'escalier vue à travers le verre
    bar(new V3(a+.2,fl[j]+.35,.09).applyMatrix4(m),new V3(b-.2,fl[j+1]-.1,.09).applyMatrix4(m),.13,GR)}}
  for(let c=0;c<=8;c++)box(B.paint,F,.05,TH-.6,.34,-2.05+c*4.1/8,TH/2,.2,GR);bx(B.conc,4.4,.3,2.2,-H2-.6,yT-.1,-D-1.6,0xffffff);bx(B.paint,2.4,.05,.05,-H2-.6,yT+1.1,-D-.6,GR)}

 /* ---- loges vitrées sur toute la longueur, en haut des gradins ---- */
 {const y=yT+.05,z=-D-1.3,f=new M4().makeTranslation(0,y,z),n=10,w=(LEN-8)/n;for(let k=0;k<n;k++){const a=-LEN/2+4+k*w;K.frame(f,a+.1,.25,a+w-.1,2.45,0,DK,.07,4,1);K.glass(f,a+.1,.25,a+w-.1,2.45,-.04,[a,0,a+w,2.65],2,3);box(B.paint,f,.16,2.75,.9,a,1.35,.3,WH)}box(B.paint,f,.16,2.75,.9,LEN/2-4,1.35,.3,WH);box(B.paint,f,LEN-7.8,.3,1.5,0,2.78,.35,RD);box(B.paint,f,LEN-7.8,.05,1.6,0,2.95,.35,WH);box(B.dark,f,LEN-8,2.8,.2,0,1.4,-3.1,0x909498);box(B.paint,f,LEN-8,.1,3.2,0,2.7,-1.55,0xb9bdc0);
  for(const t of[.55,.95])bx(B.paint,LEN,.045,.045,0,y+t,-D-.1,GR);for(let x=-H2;x<=H2;x+=2)bx(B.paint,.05,1,.05,x,y+.45,-D-.1,GR)}

 /* ---- toit : cinq voiles tendues entre poutres en treillis, arcs en tube, mâts et haubans ---- */
 const zF=2.4,zB=-D-3.2,yV=t=>11.1+1.3*t,mast=[],NV=5,flags=[];
 const surf=(u,t)=>{const c=Math.cos(PI*u),e=Math.pow(c,.9);return v(u*BAY,yV(t)+(1.2+2.3*t)*e-.55*Math.sin(PI*t)*(c*.7+.3),zB+(zF-zB)*t+(.2+1.25*t*t)*c-.2)};
 {const nx=QL>1?22:QL?14:8,nz=QL>1?12:QL?8:4,L=[];for(let k=0;k<NV;k++){const P=[],UV=[],ID=[];for(let a=0;a<=nz;a++)for(let b=0;b<=nx;b++){const u=b/nx-.5,t=a/nz,p=surf(u*.9999,t);P.push(p.x-H2+BAY*(k+.5),p.y,p.z);UV.push(u*BAY,t);if(a<nz&&b<nx){const q=a*(nx+1)+b;ID.push(q,q+nx+1,q+1,q+1,q+nx+1,q+nx+2)}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(UV,2));G.setIndex(ID);G.computeVertexNormals();L.push(G)}
  const nt={value:0},m=new T.MeshStandardMaterial({color:0xeeebe2,roughness:.62,envMapIntensity:.95,side:T.DoubleSide});m.onBeforeCompile=s=>{s.uniforms.uG=nt;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=uv;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;uniform float uG;').replace('#include <color_fragment>',`#include <color_fragment>
 // lés soudés tous les deux mètres, ourlets, ruissellement vers les noues
 float sx=abs(fract(vQ.x*.5+.5)-.5)*2.,sw=fwidth(vQ.x*.5)*2.,sm_=1.-smoothstep(.035,.035+sw+.01,sx);float ed=smoothstep(6.4,8.,abs(vQ.x)),st=fract(sin(floor(vQ.x*3.)*12.9)*43758.5);
 diffuseColor.rgb*=1.-.17*sm_;diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.7,.64),ed*(.35+.4*st));`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 // toile translucide : la lumière reçue de l'autre côté traverse
 #if NUM_DIR_LIGHTS>0
 {float b=max(dot(-normal,directionalLights[0].direction),0.);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.93,.82)*directionalLights[0].color*b*.13*(1.-.45*sm_);}
 #endif
 reflectedLight.indirectDiffuse*=1.12;`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {float a=exp(-pow((vQ.y-.52)*4.6,2.))+.5*exp(-pow((vQ.y-.9)*6.,2.))+.12;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.44)*uG*a*(gl_FrontFacing?.42:1.)*(1.-.35*sm_)*(.65+.35*cos(vQ.x*.196));}`)};m.customProgramCacheKey=()=>'voileLit1';
  const e=new T.Mesh(mergeGeometries(L),m);e.castShadow=QL>0;e.receiveShadow=true;g.add(e);emis.push([{set emissiveIntensity(x){nt.value=x}},.0,.62]);
  // arcs sous la toile, rampes lumineuses, câble de rive
  const lm=new T.MeshStandardMaterial({color:0x333333,emissive:0xfff0d4,emissiveIntensity:3}),LL=[];for(let k=0;k<NV;k++){const x=-H2+BAY*(k+.5),arc=(t,rad,dy,dz=0)=>new T.TubeGeometry(new T.CatmullRomCurve3([...Array(13)].map((_,j)=>{const p=surf(j/12*.998-.499,t);return v(p.x+x,p.y+dy,p.z+dz)})),QL>1?26:QL?16:10,rad,QL?7:4);
   for(const [t,q,d] of[[1,.17,-.08],[.72,.09,-.12],[.44,.09,-.12],[.18,.09,-.12],[0,.13,-.05]])B.paint.add(arc(t,q,d),WH,undefined,0);for(const t of[.98,.72,.44])for(let j=1;j<12;j++)if(t<.9||j%2)bar(surf(j/12-.5,t).add(v(x,-.1,0)),surf((j+(j<6?.6:-.6))/12-.5,t===.98?.8:t+.2).add(v(x,-.1,0)),.05,WH);LL.push(arc(.6,.055,-.34))}
  const lt=new T.Mesh(mergeGeometries(LL),lm);g.add(lt);emis.push([lm,1.6,6])}
 // poutres en treillis triangulaire, mâts fuselés, haubans, culées
 for(let k=0;k<=NV;k++){const x=-H2+k*BAY,a=v(x,yV(0)-.1,zB-.1),b=v(x,yV(1)+.02,zF-.05),at=t=>a.clone().lerp(b,t),hh=t=>.95*(1-t)+.12+.35*Math.sin(PI*t),ww=t=>.42*(1-t)+.06,N=QL?11:7,top=at,bl=(t,s)=>at(t).add(v(s*ww(t),-hh(t),0));
  for(let j=0;j<N;j++){const t=j/N,q=(j+1)/N;tube(top(t),top(q),.085,.085,WH,6);for(const s of[-1,1]){tube(bl(t,s),bl(q,s),.07,.07,WH,6);bar(top(t),bl(q,s),.06,WH)}bar(bl(q,-1),bl(q,1),.05,WH)}
  const mt=v(x,19.2,zB-1.9);mast.push(mt);tube(v(x,-.2,zB-.75),v(x,9.6,zB-1.25),.27,.36,WH,14);tube(v(x,9.6,zB-1.25),mt,.36,.13,WH,14);B.paint.cyl(.42,.42,.12,x,9.6,zB-1.25,GR,14);B.conc.box(1.5,.7,1.5,x,.1,zB-.75,0xffffff);bar(v(x,10.6,zB-1.3),v(x,yV(0)-.6,zB-.05),.26,WH);
  tube(mt.clone().add(v(0,-.4,.05)),at(.93).add(v(0,.05,0)),.032,.032,0x6d747a,5);tube(mt.clone().add(v(0,-.9,.08)),at(.48).add(v(0,.05,0)),.032,.032,0x6d747a,5);for(const s of[-1,1])tube(mt.clone().add(v(0,-.5,-.05)),v(x+s*1.1,.3,zB-7.2),.036,.036,0x6d747a,5);B.conc.box(3.2,.8,1.1,x,-.1,zB-7.2,0xffffff);tube(mt,v(x,22.4,mt.z),.05,.03,WH,6);flags.push([x,21.6,mt.z,k%4,1.25])}

 /* ---- textes : un seul dessin (rive, tour, buvette, sorties) ---- */
 {const c=LM.cv(1024,256),x=c.getContext('2d'),L=[],put=(t,px,X,Y)=>{x.font=`800 ${px}px "Saira Condensed",sans-serif`;x.fillText(t,X,Y)};x.textBaseline='middle';x.textAlign='center';x.fillStyle='#fff';put('LOAN THOMAS',92,300,62);put('BUVETTE',64,150,176);put('TRIBUNE',64,420,176);put('SORTIE',44,650,176);const t=LM.tx(c,true),m=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.1,polygonOffset:true,polygonOffsetFactor:-1});emis.push([m,.25,1.5]);
  const q=(u0,v0,u1,v1,w,h,M)=>{const G=new T.PlaneGeometry(w,h),u=G.attributes.uv;for(let k=0;k<4;k++)u.setXY(k,(u0+(u1-u0)*u.getX(k))/1024,1-(v1+(v0-v1)*u.getY(k))/256);G.applyMatrix4(M);L.push(G)};
  const LT=[60,8,540,116],A=new M4().makeRotationY(-PI/2).setPosition(TX-TW/2-.13,0,TZ);q(...LT,9.6,2.0*.72,A.clone().multiply(new M4().makeTranslation(-1.2,7.4,0)).multiply(new M4().makeRotationZ(PI/2)));
  const a=Math.atan2(RI,TR);for(const s of[-1,1]){q(...LT,5.4,.82,new M4().makeRotationY(s*PI/2).setPosition(s*(H2+.26),yk(-D/2)+.72,-D/2).multiply(new M4().makeRotationZ(s*a)));q(40,140,260,212,2.9,.95,new M4().makeTranslation(s*(H2-3.9),3.6,-D-.93))}
  for(const X of VOM)q(560,144,740,208,.95,.3,new M4().makeTranslation(X,Y0+K1*RI,-K1*TR+.16));
  for(let k=0;k<3;k++)q(...LT,4.6,.27*2,new M4().makeTranslation(-24+k*24,yT+2.83,-D-.18));
  const p=new T.Mesh(mergeGeometries(L),m);p.renderOrder=7;g.add(p)}
 /* ---- bandeau LED au pied des gradins : le texte défile ---- */
 const led=(()=>{const c=LM.cv(2048,64),x=c.getContext('2d');x.fillStyle='#0b0c0e';x.fillRect(0,0,2048,64);x.font='800 46px "Saira Condensed",sans-serif';x.textBaseline='middle';x.textAlign='center';['LOAN THOMAS','SITES WEB','APPLICATIONS','LOAN THOMAS','SEO','DESIGN'].forEach((t,k)=>{x.fillStyle=k%3===0?'#c8281c':k%3===1?'#f0eee8':'#0b0c0e';x.fillRect(k*341.33,0,341.4,64);x.fillStyle=k%3===1?'#17191c':'#fff';x.fillText(t,k*341.33+170,35)});if(QL){x.fillStyle='rgba(0,0,0,.2)';for(let a=0;a<2048;a+=4)x.fillRect(a,0,1,64);for(let a=0;a<64;a+=4)x.fillRect(0,a,2048,1)}
  const t=LM.tx(c,true,1);t.repeat.set(2,1);const m=new T.MeshStandardMaterial({color:0x16171a,roughness:.35,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.8});emis.push([m,.72,1.1]);const p=new T.Mesh(new T.PlaneGeometry(LEN,1.15),m);p.position.set(0,.92,.34);g.add(p);bx(B.paint,LEN+.1,1.3,.14,0,.92,.25,DK);return t})();

 /* ---- sièges moulés ---- */
 const seats=[];for(let k=0;k<ROWS;k++)for(let x=-H2+.55;x<H2-.4;x+=.56){if(ais.some(a=>Math.abs(a-x)<(k>=K0&&k<=K1?1.5:.95)))continue;seats.push([x,Y0+k*RI+RI/2+.05,-(k+.62)*TR,k])}
 {const pr=[[.27,.405],[.24,.435],[.06,.425],[-.1,.41],[-.17,.44],[-.2,.55],[-.225,.72],[-.25,.86],[-.275,.87]],nx=QL>1?4:2,P=[],ID=[];pr.forEach(([z,y],a)=>{for(let b=0;b<=nx;b++){const u=b/nx*2-1,e=a===0||a===8?.92:1;P.push(u*.225*e,y+(a>0&&a<4?.028*u*u:0),z+(a>4?.045*u*u:0));if(a<8&&b<nx){const q=a*(nx+1)+b;ID.push(q,q+nx+1,q+1,q+1,q+nx+1,q+nx+2)}}});const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(ID);G.computeVertexNormals();
  const m=new T.InstancedMesh(G,new T.MeshStandardMaterial({roughness:.42,envMapIntensity:.9,side:T.DoubleSide}),seats.length),q=new M4(),cl=new T.Color();seats.forEach((s,k)=>{m.setMatrixAt(k,q.makeTranslation(s[0],s[1],s[2]));const d=((s[0]+H2)/2.24+s[3]*.5)%6;cl.setHex(d<1?0xe2e3e2:d<1.5?0x24272b:0xa8221a);m.setColorAt(k,cl)});m.receiveShadow=true;m.userData.max=260;g.add(m);o.seatM=m}

 /* ---- public : poses, trois finesses redistribuées selon la distance, bras et sauts dans le shader ---- */
 const uB={value:0},uW={value:0},uH={value:0},GN=gens({T,LM}),PAL=[0x8e1d18,0xb9b6ae,0x1b1e22,0x24487c,0xd8d2c2,0x37594a,0xb8762a,0x5b4a72,0x7a94a6,0x9a221b, 0x24324a,0x1c1d21,0x4a5a72,0x6a5c48,0x2f3a34, 0x1c1410,0x4a2e1a,0x8a6a3e,0x2a1c14,0xa8281f,0xe6e2d8,0x1c1d21].map(c=>new T.Color(c)),
  pm=new T.MeshStandardMaterial({vertexColors:true,envMapIntensity:.9});pm.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:U,uB,uW,uH,uPal:{value:PAL}});s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
 uniform float uT,uB,uW,uH;uniform vec3 uPal[${PAL.length}];attribute float zn;attribute vec2 pk;attribute vec3 ar;attribute vec4 iK;varying float vPk;float gA,gJ;
 void gMove(){float h=fract(iK.w*7.31),px=instanceMatrix[3].x;gA=0.;gJ=0.;if(iK.w>1.)return;float d=(px-uB+h*2.)/8.5,o=exp(-d*d)*uW,q=uH*(.6+.4*sin(uT*(3.+h*2.)+h*40.));gA=clamp(max(o*step(h,.9),q*step(h,.95)),0.,1.);gJ=gA*(.2+.07*abs(sin(uT*(5.+h*2.)+h*40.)));}
 mat2 gRot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}`).replace('#include <color_vertex>',`float h_=fract(iK.w*13.7);
 vColor=zn>2.5?uPal[int(iK.z+.5)]:zn>1.5?uPal[int(iK.y+.5)]:zn>.5?uPal[int(iK.x+.5)]:zn<-.5?color*(h_<.6?vec3(1.):h_<.8?vec3(.78,.7,.64):h_<.93?vec3(.42,.34,.3):vec3(.2,.15,.13)):color;vPk=pk.x;gMove();`)
  .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nif(ar.z>0.&&gA>0.)objectNormal.yz=gRot(-2.5*gA*ar.z)*objectNormal.yz;')
  .replace('#include <begin_vertex>',`#include <begin_vertex>
 if(ar.z>0.&&gA>0.)transformed.yz=ar.xy+gRot(-2.5*gA*ar.z)*(transformed.yz-ar.xy);{float lv=smoothstep(.35,.9,position.y);transformed.y+=gJ*lv;transformed.x+=sin(uT*(.7+h_)+h_*20.)*.02*lv;transformed.z+=sin(uT*(.5+h_)+h_*31.)*.012*lv;}`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vPk;').replace('#include <roughnessmap_fragment>','float roughnessFactor=vPk;').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.13,.118,.1);')};pm.customProgramCacheKey=()=>'crowd2';
 const HM=[],q4=new T.Quaternion(),m4=new M4(),who=(x,y,z,ry,p,jump=1)=>{const f=.93+rr()*.13;m4.compose(v(x,y,z),q4.setFromAxisAngle(_u,ry),v(f,f,f));HM.push({m:m4.toArray(),p,x,y,z,k:[Math.floor(rr()*10),10+Math.floor(rr()*5),15+Math.floor(rr()*(p===3||p===5||!p?7:4)),jump?rr()*.999:1.001+rr()*.9]})};
 {const pr=QL>1?.6:QL?.5:MOB?.28:.36;for(const s of seats){if(rr()>pr*(.72+.55*Math.sin(s[0]*.21+s[3]*.4)**2))continue;const q=rr(),p=q<.42?4:q<.7?5:q<.8?2:q<.9?1:3;who(s[0]+(rr()-.5)*.06,s[1]+(p>3?-.02:0),s[2]+(p>3?.04:.3),(rr()-.5)*.6,p)}
  const n=QL?1:.5;for(let k=0;k<26*n;k++)who(-H2+3+rr()*(LEN-6),.05,1.2+rr()*1.6,(rr()-.5)*1.1,[1,2,3,0,1][Math.floor(rr()*5)]);
  for(const s of[-1,1])for(const [dx,z] of[[2.2,-4.6],[3.6,-8.4],[1.9,-10.2],[4.6,-6.0]])for(let j=0;j<(s<0?3:1)*n;j++){const a=j*2.2+z,R_=.78;who(s*(H2-dx)+Math.sin(a)*R_,.02,z+Math.cos(a)*R_,a+PI+(rr()-.5)*.5,[3,0,1][j%3],0)}
  for(let j=0;j<4*n;j++)who(-H2+1.8+j*1.15,.02,-D+.5+rr()*.5,PI+(rr()-.5)*.6,3,0);for(let j=0;j<5*n;j++)who(-H2-2-j*1.1,.02,-3.4-rr()*5,rr()*6,[3,0,1][j%3],0)}
 const HN=HM.length,ND=QL>1?17:QL?12:0,MD=QL>1?46:QL?30:22,hi=QL?1:0,LV=[...(ND?[4,5,2,1,3].map(p=>[hi,p,0]):[]),...[4,2,3].map(p=>[0,p,1]),...[4,3].map(p=>[-1,p,2])],MM={0:[3,1,2,3,4,5],1:[3,2,2,3,4,4],2:[3,3,3,3,4,4]},
  crowd=LV.map(([d,p,l])=>{const G=GN(d,p);G.setAttribute('iK',new T.InstancedBufferAttribute(new Float32Array(HN*4),4).setUsage(T.DynamicDrawUsage));const m=new T.InstancedMesh(G,pm,HN);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.receiveShadow=l<2;m.count=0;m.userData.net=1;m.boundingSphere=new T.Sphere(v(0,5,-4),H2+8);g.add(m);return m}),idx=new Map(LV.map(([d,p,l],k)=>[l*10+p,k])),last=v(1e9,0,0),lc=v(0,0,0);
 const deal=()=>{const n=crowd.map(()=>0);for(const h of HM){const d=Math.hypot(h.x-lc.x,h.y-lc.y,h.z-lc.z),l=d<ND?0:d<MD?1:2,j=idx.get(l*10+MM[l][h.p]),c=crowd[j],e=n[j]++;c.instanceMatrix.array.set(h.m,e*16);c.geometry.attributes.iK.array.set(h.k,e*4)}crowd.forEach((c,k)=>{c.count=n[k];c.visible=n[k]>0;for(const [a,z] of[[c.instanceMatrix,16],[c.geometry.attributes.iK,4]]){a.updateRange.count=n[k]*z;a.needsUpdate=true}})};

 /* ---- blocs de protection rouges et blancs, mur, grillage à poteaux courbés ---- */
 {const w=1.46,d=.66,p=[],n=QL?5:3,c=.1;const pt=(x,z)=>p.push(new V2(x,z));pt(-w/2+c,-d/2);pt(w/2-c,-d/2);pt(w/2,-d/2+c);pt(w/2,d/2-c);pt(w/2-c,d/2);if(QL)for(let k=0;k<n;k++){const x=w/2-c-(k+.5)*(w-2*c)/n;pt(x+.06,d/2);pt(x+.04,d/2-.045);pt(x-.04,d/2-.045);pt(x-.06,d/2)}pt(-w/2+c,d/2);pt(-w/2,d/2-c);pt(-w/2,-d/2+c);
  const G=new T.ExtrudeGeometry(new T.Shape(p),{depth:1.04,bevelEnabled:QL>0,bevelSize:.035,bevelThickness:.05,bevelSegments:1}).rotateX(-PI/2).rotateY(PI),N=Math.floor((LEN+4)/1.5);for(let j=0;j<N;j++){const x=-(LEN+4)/2+(j+.5)*(LEN+4)/N;B.paint.add(G.clone(),Math.floor(j/4)%2?0xb8281e:0xe2e2de,LM.mx(x,.06,5.15+(rr()-.5)*.03,0,(rr()-.5)*.02,0),.05);for(const y of[.34,.86])B.paint.box(.1,.16,.5,x+.75,y,5.15,0x15171a)}}
 {const c=LM.cv(128,128),x=c.getContext('2d');x.strokeStyle='#c4cace';x.lineWidth=4;for(const s of[-1,1])for(const e of[-128,0,128]){x.beginPath();x.moveTo(s>0?e:128-e,0);x.lineTo(s>0?e+128:-e,128);x.stroke()}const t=LM.tx(c,true,1);t.repeat.set((LEN+4)*4,12);const m=new T.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,side:T.DoubleSide,metalness:.6,roughness:.4,opacity:.6}),f=new T.Mesh(new T.PlaneGeometry(LEN+4,2.7),m);f.position.set(0,2.35,4.2);f.renderOrder=7;g.add(f);bx(B.conc,LEN+4,1.05,.3,0,.45,4.2,0xffffff);bx(B.paint,LEN+4,.05,.34,0,1.0,4.2,RD);
  for(let x=-H2-2;x<=H2+2.1;x+=4){bx(B.paint,.1,2.7,.16,x,2.3,4.1,GR);bar(v(x,3.62,4.1),v(x,4.05,4.32),.11,GR);bar(v(x,4.02,4.3),v(x,4.3,4.75),.1,GR)}for(const [y,z] of[[3.7,4.2],[4.05,4.4],[4.3,4.75],[2.9,4.2],[2.1,4.2]])bx(B.paint,LEN+4,.03,.03,0,y,z,GR)}
 bx(B.conc,LEN+10,3,6.6,-1,-1.55,2.6,0xe8e6e0);

 /* ---- écran géant au bout, tourné vers la moto qui arrive ---- */
 {const M=new M4().makeRotationY(-PI/2+.5).setPosition(H2+9.5,0,1.5),w=10.6,h=6,c=LM.cv(1024,580),x=c.getContext('2d');const gr=x.createLinearGradient(0,0,1024,580);gr.addColorStop(0,'#1b1f26');gr.addColorStop(1,'#0d0f13');x.fillStyle=gr;x.fillRect(0,0,1024,580);x.fillStyle='#c8281c';x.fillRect(0,0,1024,104);x.fillStyle='#fff';x.textBaseline='middle';x.font='800 72px "Saira Condensed",sans-serif';x.fillText('SERVICES',44,56);x.textAlign='right';x.font='600 40px "Saira Condensed",sans-serif';x.fillText('À DROITE, AUX STANDS',980,56);x.textAlign='left';titles.slice(0,6).forEach((t,k)=>{const y=150+k*70;x.fillStyle=k%2?'rgba(255,255,255,.05)':'rgba(255,255,255,.1)';x.fillRect(28,y-30,968,62);x.fillStyle='#ff4a34';x.font='800 44px "Saira Condensed",sans-serif';x.fillText(String(k+1),52,y+3);x.fillStyle='#f3f1ec';x.font='600 42px "Saira Condensed",sans-serif';x.fillText(t,112,y+3,860)});
  const t=LM.tx(c,true),m=new T.MeshStandardMaterial({color:0x111111,roughness:.35,emissive:0xffffff,emissiveMap:t,emissiveIntensity:1});emis.push([m,.95,1.5]);const p=new T.Mesh(new T.PlaneGeometry(w,h).translate(0,7.6,.36).applyMatrix4(M),m);g.add(p);const P=(...a)=>box(B.paint,M,...a);P(w+.5,h+.5,.6,0,7.6,0,0x1a1c1f);for(const s of[-1,1]){for(const z of[-.5,.3])P(.16,11,.16,s*4,5,z-.6,GR);for(let y=.4;y<10;y+=1)bar(v(s*4,y,-1.1).applyMatrix4(M),v(s*4,y+1,-.3).applyMatrix4(M),.07,GR);box(B.conc,M,1.4,.9,2,s*4,.2,-.7,0xffffff)}P(w+1,.12,1.2,0,4.3,-.2,GR)}

 /* ---- drapeaux des mâts et du public, confettis au klaxon ---- */
 {const c=LM.cv(384,64),x=c.getContext('2d');x.fillStyle='#c8281c';x.fillRect(0,0,96,64);x.fillStyle='#fff';x.font='800 34px "Saira Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('8S',48,34);for(let a=0;a<6;a++)for(let b=0;b<4;b++){x.fillStyle=(a+b)%2?'#111':'#f4f4f4';x.fillRect(96+a*16,b*16,16,16)}['#24408e','#f2f2f2','#d32a35'].forEach((k,j)=>{x.fillStyle=k;x.fillRect(192+j*32,0,32,64)});x.fillStyle='#17191c';x.fillRect(288,0,96,64);x.fillStyle='#c8281c';x.fillRect(288,24,96,16);
  const G=new T.PlaneGeometry(2.5,1.5,QL?14:7,3).translate(1.25,0,0),nc=(QL?15:8),L=[];if(!MOB)for(let k=0;k<(QL?11:5);k++){const s=seats[Math.floor(rr()*seats.length)];if(Math.abs(s[0])>37||s[3]>10)continue;flags.push([s[0]-.55,s[1]+2.6,s[2]+.3,k%4,.52,1]);B.paint.cyl(.012,.016,1.6,s[0]-.55,s[1]+2.1,s[2]+.3,WH,5)}
  for(const [X,Y,Z,j,sc,hd] of flags){const q=G.clone(),u=q.attributes.uv;for(let a=0;a<u.count;a++)u.setX(a,(j+.01+u.getX(a)*.98)/4);q.applyMatrix4(LM.mx(X,Y,Z,0,.5+rr()*.4,0).clone().multiply(new M4().makeScale(sc,sc,sc)));const w=new Float32Array(u.count);for(let a=0;a<u.count;a++)w[a]=(a%nc)/(nc-1)*sc;q.setAttribute('fw',new T.BufferAttribute(w,1));L.push(q)}
  const m=new T.MeshStandardMaterial({map:LM.tx(c,true),side:T.DoubleSide,roughness:.75});m.onBeforeCompile=s=>{s.uniforms.uT=U;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float fw;uniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\n{float a=uT*5.5+position.x*.7-fw*6.;transformed.z+=sin(a)*.3*fw;transformed.y-=fw*fw*.22+cos(a*.7)*.07*fw;}').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n{float a=uT*5.5+position.x*.7-fw*6.;objectNormal=normalize(objectNormal+vec3(cos(a)*.75*fw,0.,0.));}')};m.customProgramCacheKey=()=>'flagS1';const f=new T.Mesh(mergeGeometries(L),m);f.castShadow=QL>0;g.add(f)}
 const cT={value:99},conf=RM?null:(()=>{const n=QL>1?420:QL?240:120,G=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(.11,.07)),a=new Float32Array(n*4),c=new Float32Array(n*3),C=new T.Color();for(let k=0;k<n;k++){a.set([(rr()-.5)*34,rr(),rr(),rr()],k*4);C.set([RD,0xf0eee8,0xe0a020,0x1d4f9c][k%4]).toArray(c,k*3)}G.setAttribute('cf',new T.InstancedBufferAttribute(a,4));G.setAttribute('cc',new T.InstancedBufferAttribute(c,3));G.instanceCount=n;
  const m=new T.MeshBasicMaterial({side:T.DoubleSide});m.onBeforeCompile=s=>{s.uniforms.uC=cT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uC;attribute vec4 cf;attribute vec3 cc;varying vec3 vC;').replace('#include <begin_vertex>',`float t=max(uC-cf.y*.5,0.),a=t*(5.+cf.z*7.)+cf.w*6.,ca=cos(a),sa=sin(a);vec3 transformed=vec3(position.x*ca,position.y*cos(a*.7),position.x*sa+position.y*sin(a*.7));
 float e=1.-exp(-t*1.6);transformed+=vec3(cf.x+sin(t*2.+cf.w*9.)*.4,2.2+e*(4.+cf.z*4.5)-t*(.5+cf.w*.5),.2+e*(cf.w*7.-2.));transformed*=step(.001,t)*step(.4,transformed.y);vC=cc;`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vC;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=vC*.75;')};m.customProgramCacheKey=()=>'confS1';const f=new T.Mesh(G,m);f.frustumCulled=false;f.visible=false;f.userData.net=1;g.add(f);return f})();

 const e=K.finish(g,mergeGeometries);emis.push([e,1.4,2.4]); root.updateMatrixWorld(true);
 // pièces fines (treillis, câbles, rampes, grillage) : leur ombre vient d'une silhouette de quelques boîtes
 if(QL){const f=g.children.filter(c=>c.isMesh&&!c.isInstancedMesh&&c.castShadow&&c.material.customProgramCacheKey?.()==='lmdirt').sort((a,b)=>b.geometry.attributes.position.count-a.geometry.attributes.position.count)[0];if(f){f.castShadow=false;const P=LM.mg(),a=Math.atan2(RI,TR);P.box(LEN+4,1.1,.6,0,.6,5.15,WH);P.box(LEN-8,.3,1.5,0,yT+2.83,-D-.95,WH);for(const s of[-1,1])P.box(.1,.95,D/Math.cos(a),s*(H2+.2),yk(-D/2)+.72,-D/2,WH,0,a);mast.forEach(m=>{P.bar(v(m.x,-.2,zB-.75),m,.42,WH);P.bar(v(m.x,yV(0)-.5,zB),v(m.x,yV(1)-.1,zF),.42,WH)});P.box(.1,TH,1.7,TX-TW/2-.05,TH/2,TZ-1.2,WH);const q=P.build(new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),g,true,false);q.userData.net=1;q.userData.ombre=1;shadowOnly(R,q)}}
 let lt=0,hy=0;
 return{g,anim:crowd,horn(){if(lc.x>-H2-70&&lc.x<H2+40&&Math.abs(lc.z)<60&&!RM){hy=4.5;cT.value=0;conf.position.x=Math.max(-H2+12,Math.min(H2-12,lc.x+16));conf.visible=true}},
  upd(t,cam,side){/* vue de côté : la caméra est dans les gradins, la tribune s'efface */g.visible=!side;if(side)return;U.value=t;g.worldToLocal(lc.copy(cam));const d=cam.distanceTo(root.position),on=d<340,dt=Math.max(0,Math.min(.1,t-lt));lt=t;if(!on){if(last.x<1e8){last.x=1e9;for(const c of crowd)c.visible=false}return}
   if(last.distanceTo(lc)>2.5){last.copy(lc);deal()}if(RM)return;led.offset.x=(t*.012)%1;uB.value=lc.x+9;const w=lc.x>-H2-14&&lc.x<H2+4?1:0;uW.value+=(w-uW.value)*Math.min(1,dt*2);hy=Math.max(0,hy-dt);uH.value+=((hy>0?1:0)-uH.value)*Math.min(1,dt*4);if(conf.visible){cT.value+=dt;if(cT.value>9)conf.visible=false}}}}
