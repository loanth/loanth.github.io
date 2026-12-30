/* Place de Noël de la station : patinoire et patineurs, marché de chalets, grand sapin illuminé, guirlandes, portail, visiteurs.
   Aucune lumière ponctuelle : la lueur des guirlandes et des échoppes est calculée dans les matières (lit), les reflets de la glace aussi.
   Repère local : +z vers la route, +x dans le sens de la marche, origine au milieu de la place. */
import {gens} from './gens.js';
import {shadowOnly} from './perf.js';
const PI=Math.PI,TAU=PI*2,UC=.6992,LAT=30,RK={x:0,z:3.6,w:26,d:13,r:5.2},TX=1,TZ=-11.5,TH=13.5;
export function noelPlan({SP,SD,N}){const i=Math.round(UC*N),p=SP[i],s=SD[i].clone().setY(0).normalize(),x=p.x-s.x*LAT,z=p.z-s.z*LAT;return{x,z,py:p.y+.12,ry:Math.atan2(s.x,s.z),ex:[{x,z,r:23,y:p.y+.1,flat:true}]}}

export function noelBuild(o){const {T,S,R,ARCH,LM,QL,MOB,RM,emis,mergeGeometries,snowM,A}=o,V3=T.Vector3,M4=T.Matrix4,root=new T.Group(),g=new T.Group();root.position.set(A.x,A.py,A.z);root.rotation.y=A.ry;root.userData.max=235;root.add(g);S.add(root);root.updateMatrixWorld();
 let sd=1213;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647,mul=(a,b)=>new M4().multiplyMatrices(a,b),mx=(...a)=>LM.mx(...a).clone(),v=(x,y,z)=>new V3(x,y,z),I=new M4(),sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},
  K=ARCH.kit(1,1,1),{B,box}=K,P=LM.mg(),SN=LM.mg(),U={value:0},GL={value:.4},FL={value:0},seg=QL>1?1:QL?.7:.5,n_=k=>Math.max(4,Math.round(k*seg)),
  bx=(M,w,h,d,x,y,z,c,rx=0,ry=0,rz=0)=>P.add(new T.BoxGeometry(w,h,d),c,mul(M,LM.mx(x,y,z,rx,ry,rz)),.03),cy=(M,r0,r1,h,x,y,z,c,n=12,rx=0,rz=0)=>P.add(new T.CylinderGeometry(r0,r1,h,n_(n)),c,mul(M,LM.mx(x,y,z,rx,0,rz)),0),
  _u=v(0,1,0),rod=(a,b,r,c,n=6)=>{const d=b.clone().sub(a),l=d.length();P.add(new T.CylinderGeometry(r,r,l,n,1,true),c,new M4().compose(a.clone().addScaledVector(d,.5),new T.Quaternion().setFromUnitVectors(_u,d.normalize()),v(1,1,1)),0)},
  WD=0x8a5c3a,DK=0x3a2618,RD=0xb3231b,WH=0xf0ede6,GN=0x1f4a30;
 const GLOW=`vec3 noelG(vec3 p,vec3 n){vec3 d=vec3(${TX}.,4.5,(${TZ}))-p;float q=dot(d,d),t=(.35+.65*max(dot(n,d)/sqrt(q),0.))*34./(20.+q);
 float r2=dot(p.xz-vec2(0.,1.),p.xz-vec2(0.,1.)),f=(.32+.5*max(n.y,0.)+.28*max(n.z,0.))*exp(-r2/420.);
 float h=1.5/(1.+pow(p.z+10.2,2.)*.22+pow(p.y-1.8,2.)*.35)*smoothstep(21.,16.,abs(p.x))*(.5+.5*max(-n.z,abs(n.x)));return vec3(1.,.58,.25)*(t*1.1+f*.62+h);}`;
 /* ajoute la lueur à n'importe quelle matière, même déjà modifiée */
 const lit=(m,key,k=1)=>{const old=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{old.call(m,s,r);s.uniforms.uGw=GL;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vNp,vNn;').replace('#include <project_vertex>',`{vec4 q=vec4(transformed,1.);vec3 n=objectNormal;
#ifdef USE_INSTANCING
 q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
#endif
 vNp=q.xyz;vNn=n;}
#include <project_vertex>`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNp,vNn;uniform float uGw;'+GLOW).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*noelG(vNp,normalize(vNn)*(gl_FrontFacing?1.:-1.))*uGw*(${k.toFixed(2)});`)};m.customProgramCacheKey=()=>'noelLit'+key;return m};
 emis.push([{set emissiveIntensity(e){GL.value=e}},.62,1.2]);
 const snM=snowM.clone();snM.onBeforeCompile=snowM.onBeforeCompile;lit(snM,'S',.75);

 /* neige épaisse : dalle aux bords ronds, butte */
 const slab=(w,l,t)=>{const nx=QL>1?10:5,nz=QL>1?10:5,G=new T.PlaneGeometry(1,1,nx,nz).rotateX(-PI/2),p=G.attributes.position,a=rr()*9;for(let i=0;i<p.count;i++){const q=v=>Math.sign(v)*(1-Math.pow(1-Math.abs(v),1.7)),x=q(p.getX(i)*2),z=q(p.getZ(i)*2),e=Math.pow(1-Math.pow(Math.abs(x),8),.45)*Math.pow(1-Math.pow(Math.abs(z),8),.45),X=x*w/2,Z=z*l/2;p.setXYZ(i,X,t*e*(1+.16*Math.sin(X*2.1+a)*Math.cos(Z*1.7+a))-.05,Z)}G.computeVertexNormals();return G},
  bump=()=>{const q=[];for(let k=0;k<=8;k++){const r=k/8;q.push(new T.Vector2(r,Math.exp(-4.2*r*r)-Math.exp(-4.2)*r))}return new T.LatheGeometry(q.reverse(),QL>1?16:9)},heap=(x,z,a,h,b)=>SN.add(bump(),0xffffff,new M4().makeScale(a,h,b).setPosition(x,-.06,z),0);

 /* ---- textes ---- */
 const TC=LM.cv(1024,512),tx=TC.getContext('2d'),TL=[],SG=['VIN CHAUD','CRÊPES','MARRONS','JOUETS','CHOCOLAT','FROMAGES','PATINS','SAPINS'];tx.textAlign='center';tx.textBaseline='middle';
 SG.forEach((t,k)=>{const x=(k%4)*256,y=Math.floor(k/4)*80;tx.fillStyle=['#7a1f18','#1f4a30','#5a3418','#22426a'][k%4];tx.fillRect(x,y,256,80);tx.strokeStyle='#e8c878';tx.lineWidth=4;tx.strokeRect(x+7,y+7,242,66);tx.fillStyle='#fbeecb';tx.font='800 48px "Saira Condensed",sans-serif';tx.fillText(t,x+128,y+43)});
 tx.fillStyle='#4a2a18';tx.fillRect(0,170,1024,150);tx.fillStyle='#fbeecb';tx.font='800 104px "Saira Condensed",sans-serif';tx.fillText('PATINOIRE DE FÉLINES',512,250);
 tx.fillStyle='#f4f4f0';tx.fillRect(0,330,1024,120);['LOAN THOMAS','8S','FÉLINES SUR GLACE'].forEach((t,k)=>{tx.fillStyle=['#b3231b','#17191c','#1f4f8a'][k];tx.font='800 66px "Saira Condensed",sans-serif';tx.fillText(t,[185,440,755][k],393)});
 const lab=(x0,y0,x1,y1,w,h,M)=>{const G=new T.PlaneGeometry(w,h),u=G.attributes.uv;for(let k=0;k<4;k++)u.setXY(k,(x0+(x1-x0)*u.getX(k))/1024,1-(y1+(y0-y1)*u.getY(k))/512);TL.push(G.applyMatrix4(M))};

 /* ---- lumières : un seul dessin de points lumineux (ampoule et halo) ---- */
 const LP=[],bulb=(x,y,z,c,s=1)=>LP.push([x,y,z,c,s]),WA=0xffc070,string=(a,b,sag,n,c=WA,s=1)=>{let p=a;for(let k=1;k<=n;k++){const t=k/n,q=a.clone().lerp(b,t);q.y-=sag*4*t*(1-t);if(QL||k%2===0)rod(p,q,.012,0x1c1d1f,3),p=q;if(k<n)bulb(q.x,q.y-.06,q.z,c,s)}};

 /* ---- grand sapin : branches retombantes en éventail, neige, boules, étoile ---- */
 const BR=[],OR=[],fir=(x,z,H,rad,lv,deco)=>{cy(I,.02*H,.032*H,H*.9,x,H*.45,z,DK,9);P.add(new T.ConeGeometry(rad*.55,H*.9,n_(12),1,true),0x0d2114,mx(x,H*.52,z),0);
  for(let l=0;l<lv;l++){const f=l/(lv-1),y=H*(.09+.87*f),L=rad*(1-f)**.86+.05*H*(1-f)+.022*H,n=Math.max(5,Math.round((deco?17:9)*(1-f*.72)*(QL?1:.7)));for(let k=0;k<n;k++){const a=(k+rr()*.5+l*.37)/n*TAU,s=L*(.86+rr()*.24);BR.push([x,y+(rr()-.5)*.04*H,z,a,s,-.24+.62*f+(rr()-.5)*.16,rr(),Math.min(1.15,.55+.5/(1+s*.15))]);
    if(deco&&(k+l)%2===0&&f<.95){const r=s*(.8+rr()*.1);OR.push([x+Math.sin(a+.1)*r,y+Math.sin(-.24+.62*f)*r-.18-r*r*.03,z+Math.cos(a+.1)*r,.1+.07*(1-f)*(.6+rr()*.7),[0xc01a14,0xd9a032,0xe8e6e2,0xc01a14][Math.floor(rr()*4)]])}}}
  // guirlande en spirale
  const N=Math.round(deco?(QL?230:120):H*7);for(let k=0;k<N;k++){const f=1-Math.pow(1-k/N,.62),a=f*TAU*(deco?9:5),r=(rad*(1-f)**.86+.03*H*(1-f))*.93;bulb(x+Math.sin(a)*r,H*(.09+.87*f)-r*.12,z+Math.cos(a)*r,deco&&k%5===0?0xff5a3a:WA,deco?1:.7)}
  heap(x,z,rad*.8,.5,rad*.8)};
 fir(TX,TZ,TH,4.1,QL>1?24:QL?19:14,1);
 {const st=new T.Shape();for(let k=0;k<10;k++){const a=k/10*TAU+PI/2,r=k%2?.3:.72;st[k?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}P.add(new T.ExtrudeGeometry(st,{depth:.12,bevelEnabled:true,bevelSize:.05,bevelThickness:.06,bevelSegments:1}),0xffcf5a,mx(TX,TH+.35,TZ-.06),0);bulb(TX,TH+.35,TZ+.15,0xffd890,5)}
 for(const [x,z,h] of[[-13,-13.6,3.6],[-5.6,-13.8,4.2],[7.6,-13.8,4.0],[15.2,-13.2,3.4],[-17.6,9.5,2.5],[-3.4,15.8,2.4],[17.6,9.6,3.0]])fir(x,z,h,h*.34,QL>1?11:8,0);
 // cadeaux et barrière au pied
 for(let k=0;k<11;k++){const a=k/11*TAU*.6-.95,r=3.5+rr()*.7,s=.5+rr()*.5,M=mx(TX+Math.sin(a)*r,s*.4,TZ+Math.cos(a)*r,0,rr()*3),c=[RD,0xd9a032,GN,WH,0x22426a][k%5];bx(M,s,s*.8,s,0,0,0,c);bx(M,s*.16,s*.82,s*1.02,0,0,0,k%2?WH:0xd9a032);bx(M,s*1.02,s*.82,s*.16,0,0,0,k%2?WH:0xd9a032)}

 /* ---- chalets du marché ---- */
 const hut=(x,z,ry,k)=>{const M=mx(x,0,z,0,ry),w=3.5,d=2.5,h=2.35,W=(ww,hh,dd,X,Y,Z,c,rz=0,rx=0)=>box(B.wood,M,ww,hh,dd,X,Y,Z,c,rz,rx),c=[0xffffff,0xe8d2bc,0xf6e4d0][k%3];
  W(w+.3,.16,d+.3,0,.08,0,0x9a8878);W(w,h,.1,0,h/2,-d/2,c);for(const s of[-1,1]){W(.1,h,d,s*(w/2-.05),h/2,0,c);W(.16,h,.16,s*(w/2-.02),h/2,d/2,0x8a7460);// pignons
   }
  W(w,1.0,.1,0,.6,d/2,c);W(w+.34,.07,.62,0,1.12,d/2+.16,0xffffff);W(w,.34,.12,0,h-.1,d/2,c);
  {const s=new T.Shape([[-w/2-.05,0],[w/2+.05,0],[0,1.12]].map(q=>new T.Vector2(...q)));for(const zz of[-d/2,d/2-.02])B.wood.add(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}),c,mul(M,mx(0,h,zz-.03)),0)}
  // toit à deux pans, débord devant, neige, planches de rive
  const an=Math.atan2(1.12,w/2),L=Math.hypot(w/2,1.12)+.42;for(const s of[-1,1]){const X=mul(M,mx(s*(w/4+.14),h+.56-.09+.06,.28,0,0,-s*an));box(B.wood,X,L,.09,d+1.3,0,0,0,0x9a8878);SN.add(slab(L+.12,d+1.45,.3+rr()*.12),0xffffff,mul(X,mx(0,.05,0)),0);bx(X,L,.2,.06,0,-.04,d/2+.66,[RD,GN,WD,RD][k%4]);
   // glaçons
   if(QL)for(let j=0;j<7;j++){const q=v(s*(L/2),-.06,-d/2-.4+j*.55+rr()*.2).applyMatrix4(X),l=.12+rr()*.26;P.add(new T.ConeGeometry(.022,l,4).rotateX(PI),0xdcecf4,mx(q.x,q.y-l/2,q.z),0)}}
  // intérieur éclairé, étagères garnies
  bx(M,w-.2,1.3,.04,0,1.7,-d/2+.1,0xd89a5a);for(const y of[1.45,1.95]){bx(M,w-.3,.04,.3,0,y,-d/2+.26,WD);for(let j=0;j<(QL?13:7);j++){const X=-w/2+.32+j*(w-.64)/(QL?12:6),s=.1+rr()*.1,cc=[0xc0281e,0xe0b04a,0xf0e8d8,0x2f6a44,0x6a3a20,0x2a5a92][Math.floor(rr()*6)];rr()<.5?cy(M,s*.5,s*.5,s*1.5,X,y+.02+s*.75,-d/2+.27,cc,8):bx(M,s*1.2,s*1.3,s,X,y+.02+s*.65,-d/2+.27,cc)}}
  // comptoir garni, marmite ou caisses
  for(let j=0;j<6;j++){const X=-w/2+.4+j*.54;j%3===1?(cy(M,.17,.15,.26,X,1.29,d/2+.12,0xb86a34,12),cy(M,.15,.15,.02,X,1.43,d/2+.12,0x5a1420,12)):bx(M,.4,.12,.32,X,1.22,d/2+.14,[0xc89a60,0xe0c08a,0x9a5a30][j%3])}
  const ln=new T.PlaneGeometry(1,1);ln.dispose();lab((k%4)*256,Math.floor(k/4)*80,(k%4)*256+256,Math.floor(k/4)*80+80,2.0,.62,mul(M,mx(0,h+.42,d/2+.1)));bx(M,2.1,.72,.05,0,h+.42,d/2+.06,DK);
  // guirlandes en rive et sapinage
  for(const s of[-1,1]){const a=v(0,h+1.18,d/2+.98).applyMatrix4(M),b=v(s*(w/2+.42),h-.18,d/2+.98).applyMatrix4(M);for(let j=1;j<=9;j++){const q=a.clone().lerp(b,j/9);bulb(q.x,q.y,q.z,WA,.85)}}
  for(let j=0;j<8;j++){const q=v(-w/2+.25+j*(w-.5)/7,h-.34+.07*Math.cos(j*PI),d/2+.1).applyMatrix4(M);bulb(q.x,q.y,q.z,WA,.7)}{const q=v(0,1.95,.2).applyMatrix4(M);bulb(q.x,q.y,q.z,0xffb060,3.6)}
  heap(...[v(-w/2-.2,0,-.3).applyMatrix4(M)].flatMap(q=>[q.x,q.z]),1.1,.75,1.5);heap(...[v(w/2+.3,0,-.5).applyMatrix4(M)].flatMap(q=>[q.x,q.z]),1.0,.6,1.4)};
 [[-15.4,-10.6,.5],[-10.2,-12.6,.18],[-5.2,-12.9,.1],[7.4,-12.9,-.08],[12.3,-12.0,-.22],[16.6,-9.4,-.62],[-18.9,-3.6,PI/2-.1],[19.2,-3.2,-PI/2+.1]].forEach((q,k)=>hut(...q,k));

 /* ---- patinoire : bande de bois blanche, lisse rouge, glace ---- */
 const out=(e=0,n=9)=>{const p=[],w=RK.w/2+e,d=RK.d/2+e,r=RK.r+e;for(const [cx,cz,a0] of[[w-r,d-r,0],[-(w-r),d-r,1],[-(w-r),-(d-r),2],[w-r,-(d-r),3]])for(let k=0;k<=n;k++){const a=(a0+k/n)*PI/2;p.push([RK.x+cx+Math.cos(a)*r,RK.z+cz+Math.sin(a)*r])}return p};
 {const n=QL?9:5,a=out(0,n),b=out(.12,n),N=a.length,wall=(p,y0,y1,c,flip)=>{const V=[];for(let k=0;k<N;k++){const q=p[k],r=p[(k+1)%N],A_=[q[0],y0,q[1]],B_=[r[0],y0,r[1]],C=[r[0],y1,r[1]],D=[q[0],y1,q[1]];flip?V.push(...A_,...B_,...C,...A_,...C,...D):V.push(...A_,...C,...B_,...A_,...D,...C)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(V,3));G.computeVertexNormals();P.add(G,c,undefined,0)};
  for(const [p,f] of[[a,true],[b,false]]){wall(p,0,.2,0x1f4f8a,f);wall(p,.2,1.04,WH,f)}for(let k=0;k<N;k++){const q=a[k],r=b[k],q1=a[(k+1)%N],r1=b[(k+1)%N],m0=v((q[0]+r[0])/2,1.07,(q[1]+r[1])/2),m1=v((q1[0]+r1[0])/2,1.07,(q1[1]+r1[1])/2);rod(m0,m1,.075,RD,QL?8:5)}
  for(let x=-7;x<=7;x+=2)for(const s of[-1,1])bx(I,.05,.84,.02,x,.62,RK.z+s*(RK.d/2+.13),0xc8ccd0);
  lab(0,330,1024,450,7.2,.8,mx(-3.6,.62,RK.z+RK.d/2+.15));lab(0,330,1024,450,7.2,.8,mx(4.0,.62,RK.z+RK.d/2+.15));lab(0,330,1024,450,7.2,.8,mx(0,.62,RK.z-RK.d/2+.03));
  for(let k=0;k<(QL?26:14);k++){const q=b[Math.floor(rr()*N)],e=.5+rr()*.5,dx=q[0]-RK.x,dz=q[1]-RK.z,l=Math.hypot(dx,dz);heap(q[0]+dx/l*e*.4,q[1]+dz/l*e*.4,.9+rr()*1.2,.22+rr()*.24,.7+rr()*.5)}
  // glace : rayures de patins, reflets calculés du sapin, des échoppes et des guirlandes
  const sh=new T.Shape(a.map(q=>new T.Vector2(q[0],-q[1]))),G=new T.ShapeGeometry(sh).rotateX(-PI/2).translate(0,.1,0),c=LM.cv(512,512),x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,512,512);for(let k=0;k<(QL?260:130);k++){x.strokeStyle=`rgba(${rr()<.7?'255,255,255':'0,0,0'},${.08+rr()*.3})`;x.lineWidth=.6+rr()*1.3;x.beginPath();const X=rr()*512,Y=rr()*512,r=30+rr()*220,q=rr()*TAU;x.arc(X,Y,r,q,q+.3+rr()*1.1);x.stroke()}
  const st=LM.tx(c,false,true),m=new T.MeshStandardMaterial({color:0xb4cfdd,roughness:.16,metalness:0,envMapIntensity:1.25,emissive:0x000000});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uSt:{value:st},uGw:GL,uT:U});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vIp,vIv;').replace('#include <begin_vertex>','#include <begin_vertex>\nvIp=position;vIv=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vIp,vIv;uniform sampler2D uSt;uniform float uGw,uT;float iH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float iS;`+GLOW).replace('#include <color_fragment>','#include <color_fragment>\niS=texture2D(uSt,vIp.xz*.13).r*.6+texture2D(uSt,vIp.zx*.31).r*.4;diffuseColor.rgb*=.72+.56*iS;')
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(roughness+(iS-.5)*.9,.05,.6);').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {vec3 d=normalize(vIp-vIv);d.y=-d.y;d.xz+=(iS-.5)*.09;float fr=.12+.88*pow(1.-clamp(d.y,0.,1.),4.);totalEmissiveRadiance+=diffuseColor.rgb*noelG(vIp,vec3(0.,1.,0.))*uGw*.4;
 if(d.z<-.02){float t=((${TZ})+1.5-vIp.z)/d.z;vec3 h=vIp+d*t;float w=4.2*(1.-h.y/${TH}),e=smoothstep(w+.5,w-.5,abs(h.x-${TX}.))*step(h.y,${TH});
  vec2 c=vec2(h.x*1.5,h.y*1.5);float b=step(.72,iH(floor(c)))*smoothstep(.5,.1,length(fract(c)-.5));vec3 k=vec3(.02,.05,.03)+vec3(1.,.55,.2)*b*2.2*uGw;totalEmissiveRadiance=mix(totalEmissiveRadiance,k,e*fr*.85);
  float g=smoothstep(3.2,2.6,h.y)*smoothstep(20.,18.,abs(h.x))*(1.-e),s=step(.3,fract(h.x*.2+.1));totalEmissiveRadiance=mix(totalEmissiveRadiance,mix(vec3(.05,.03,.02),vec3(1.,.55,.22)*uGw*(.35+.9*smoothstep(1.,1.7,h.y)*smoothstep(2.3,1.9,h.y)),s),g*fr*.75);}}`)};m.customProgramCacheKey=()=>'noelLitG';const e=new T.Mesh(G,m);e.receiveShadow=true;e.userData.net=1;g.add(e)}

 /* ---- mâts de bois et guirlandes tendues depuis le sapin ---- */
 {const top=v(TX,TH-.9,TZ+.4),PO=[[-15.4,-1],[-15,11.6],[-7.6,12.2],[0,12.4],[7.6,12.2],[15,11.6],[15.6,-1]];PO.forEach(([x,z],k)=>{cy(I,.07,.1,5.6,x,2.8,z,WD,9);P.add(new T.SphereGeometry(.13,n_(10),n_(7)),0xd9a032,mx(x,5.66,z),0);heap(x,z,.8,.4,.8);for(let y=.6;y<5;y+=.55)P.add(new T.TorusGeometry(.105,.03,4,n_(9)).rotateX(PI/2+.4),y%1.1<.55?RD:WH,mx(x,y,z),0);
   const e=v(x,5.5,z);string(top,e,1.5,QL?22:14);if(k)string(v(PO[k-1][0],5.45,PO[k-1][1]),e,.75,k===1||k===6?18:12);
   // lanterne
   bx(I,.05,.05,.6,x,4.4,z+.3,DK);bx(I,.24,.34,.24,x,4.1,z+.55,DK);bulb(x,4.1,z+.7,0xffb868,2.6)})}
 /* ---- portail d'entrée tourné vers la moto qui arrive ---- */
 {const M=mx(-9.4,0,15.6,0,-.5),W=(...a)=>box(B.wood,M,...a);for(const s of[-1,1]){W(.34,4.2,.34,s*2.5,2.1,0,0xb89a80);W(.6,.4,.6,s*2.5,.2,0,0x9a8878);W(.18,1.6,.18,s*1.95,3.55,0,0x9a8878,s*.78)}W(6.2,.34,.4,0,4.25,0,0xb89a80);W(5.6,.16,.3,0,5.55,0,0x9a8878);SN.add(slab(6.3,.7,.3),0xffffff,mul(M,mx(0,4.42,0)),0);SN.add(slab(5.8,.7,.32),0xffffff,mul(M,mx(0,5.62,0)),0);bx(M,5.2,1.0,.1,0,4.95,0,DK);lab(0,170,1024,320,5.1,.9,mul(M,mx(0,4.95,.07)));lab(0,170,1024,320,5.1,.9,mul(M,mx(0,4.95,-.07,0,PI)));
  for(const y of[4.02,5.42])for(let j=0;j<17;j++){const q=v(-2.6+j*.325,y,.24).applyMatrix4(M);bulb(q.x,q.y,q.z,WA,.8)}for(const s of[-1,1])for(let j=0;j<9;j++){const q=v(s*2.5,.6+j*.38,.22).applyMatrix4(M);bulb(q.x,q.y,q.z,WA,.7)}}
 /* ---- bonshommes de neige, bancs de rondins, luges ---- */
 for(const [x,z,s,c] of[[-15.6,14.6,1.15,RD],[10.8,14.2,1.0,0x22426a]]){const b=(r,y,k=.92)=>SN.add(new T.SphereGeometry(r*s,n_(20),n_(14)).scale(1,k,1),0xffffff,mx(x,y*s,z),0);b(.72,.55);b(.5,1.42);b(.34,2.05,1);P.add(new T.TorusGeometry(.33*s,.09*s,n_(8),n_(18)).rotateX(PI/2),c,mx(x,1.78*s,z),0);bx(I,.14*s,.5*s,.06*s,x+.2*s,1.55*s,z+.42*s,c,.1);P.add(new T.ConeGeometry(.055*s,.42*s,8).rotateX(PI/2),0xe0701a,mx(x,2.05*s,z+.5*s),0);for(const e of[-1,1]){P.add(new T.SphereGeometry(.04*s,6,5),0x111111,mx(x+e*.12*s,2.16*s,z+.29*s),0);rod(v(x+e*.42*s,1.5*s,z),v(x+e*1.05*s,1.95*s,z+.1),.022*s,DK,5)}for(const y of[1.25,1.45,1.65])P.add(new T.SphereGeometry(.04*s,6,5),0x111111,mx(x,y*s,z+(.5-Math.abs(y-1.42)*.35)*s),0);cy(I,.27*s,.27*s,.4*s,x,2.5*s,z,0x15161a,14);cy(I,.42*s,.42*s,.04*s,x,2.32*s,z,0x15161a,16)}
 for(const [x,z,r] of[[-4.6,12.2,0],[4.2,12.2,0],[-16.6,4,PI/2]]){const M=mx(x,0,z,0,r);P.add(new T.CylinderGeometry(.24,.24,2.2,n_(12)).rotateZ(PI/2),WD,mul(M,mx(0,.42,0)),0);for(const s of[-1,1])P.add(new T.CylinderGeometry(.2,.2,.6,n_(10)).rotateX(PI/2),DK,mul(M,mx(s*.75,.18,0)),0);SN.add(slab(1.2,.4,.1),0xffffff,mul(M,mx(.4,.64,0)),0)}
 for(const [x,z,r] of[[-17.4,12.6,.4],[12.6,13.6,-.5]]){const M=mx(x,.0,z,0,r);for(const s of[-1,1])bx(M,.05,.05,1.3,s*.24,.05,0,0x9a9ea2);for(let j=0;j<4;j++)bx(M,.1,.03,1.1,-.21+j*.14,.26,0,0xb87a44);for(const zz of[-.35,.35])for(const s of[-1,1])bx(M,.04,.2,.04,s*.24,.15,zz,WD)}

 /* ---- assemblage ---- */
 const eK=K.finish(g,mergeGeometries);for(const c of g.children)if(c.isMesh&&c.material.customProgramCacheKey?.()==='caPh4'){const m=c.material.clone();m.onBeforeCompile=c.material.onBeforeCompile;c.material=lit(m,'W')}
 const pm=lit(new T.MeshStandardMaterial({vertexColors:true,roughness:.7,envMapIntensity:.85}),'P'),pM=P.build(pm,g),sM=SN.build(snM,g);if(sM)sM.castShadow=false;
 {const t=LM.tx(TC,true),m=lit(new T.MeshStandardMaterial({map:t,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.15,polygonOffset:true,polygonOffsetFactor:-2}),'T');emis.push([m,.16,.7]);const e=new T.Mesh(mergeGeometries(TL),m);g.add(e)}
 if(QL){pM.castShadow=false;const q=LM.mg();q.cyl(.1,4.2,TH-1,TX,TH/2+.6,TZ,WH,10);for(let k=0;k<7;k++){const [x,z]=[[-15.4,-1],[-15,11.6],[-7.6,12.2],[0,12.4],[7.6,12.2],[15,11.6],[15.6,-1]][k];q.box(.18,5.6,.18,x,2.8,z,WH)}for(const s of[-1,1]){q.box(RK.w-8,1.1,.14,0,.55,RK.z+s*RK.d/2,WH);q.box(.14,1.1,RK.d-7,s*RK.w/2,.55,RK.z,WH)}for(const [x,z] of[[-13,-13.6],[-5.6,-13.8],[7.6,-13.8],[15.2,-13.2],[-17.6,9.5],[-3.4,15.8],[17.6,9.6]])q.cyl(.05,1.1,3,x,1.6,z,WH,7);const e=q.build(new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),g,true,false);e.userData.net=1;e.userData.ombre=1;shadowOnly(R,e)}
 /* branches */
 {const c=LM.cv(256,256),x=c.getContext('2d');x.lineCap='round';const nd=(X,Y,a,l,g0)=>{x.strokeStyle=`rgb(${18+g0*26|0},${46+g0*48|0},${28+g0*24|0})`;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke()},tw=(X,Y,a,l,w)=>{x.strokeStyle='#3a2818';x.lineWidth=w;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke();x.lineWidth=2.1;for(let t=0;t<l;t+=2.1)for(const s of[-1,1])nd(X+Math.cos(a)*t,Y+Math.sin(a)*t,a+s*(.75+rr()*.4),11+rr()*7,rr())};tw(128,250,-PI/2,232,6);for(let k=0;k<11;k++){const y=232-k*20,l=(k<2?50:104)*(1-k/12.5)+14;for(const s of[-1,1])tw(128,y,-PI/2+s*(1.02-k*.03),l,3)}
  const t=LM.tx(c,true),G=new T.PlaneGeometry(.9,1,2,QL>1?3:2).translate(0,.5,0).rotateX(PI/2),p=G.attributes.position;/* +z = bout de la branche */for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i);p.setY(i,-.34*Z*Z-Math.abs(X)*.34)}G.computeVertexNormals();
  const m=lit(new T.MeshStandardMaterial({map:t,alphaTest:.42,side:T.DoubleSide,roughness:.9,envMapIntensity:.7}),'B',1.25),old=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{old(s,r);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float bs;varying float vBs;varying vec2 vBp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvBs=bs;vBp=position.xz;').replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(vec3(position.x*1.2,.9,.45));');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vBs;varying vec2 vBp;').replace('#include <map_fragment>',`#include <map_fragment>
 {float q=sin(vBp.x*23.+vBs*40.)*sin(vBp.y*17.+vBs*70.)*.5+.5,k=smoothstep(.62,.35,abs(vBp.x)*1.9+(1.-q)*.42+vBs*.16)*smoothstep(.12,.4,vBp.y);diffuseColor.rgb*=.75+.5*vBs+.35*vBp.y;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.95),k*(gl_FrontFacing?.88:.12));}`)};
  const e=new T.InstancedMesh(G,m,BR.length),q=new T.Quaternion(),eu=new T.Euler(0,0,0,'YXZ'),m4=new M4(),bs=new Float32Array(BR.length);BR.forEach(([X,Y,Z,a,s,tl,h,w],k)=>{eu.set(-tl,a,(h-.5)*.3);m4.compose(v(X,Y,Z),q.setFromEuler(eu),v(s*w,s,s));e.setMatrixAt(k,m4);bs[k]=h});G.setAttribute('bs',new T.InstancedBufferAttribute(bs,1));e.receiveShadow=true;e.userData.net=1;e.computeBoundingSphere();g.add(e);
  const om=lit(new T.MeshStandardMaterial({roughness:.16,metalness:.55,envMapIntensity:1.5}),'O',1.3),oI=new T.InstancedMesh(new T.SphereGeometry(1,n_(14),n_(10)),om,OR.length),cc=new T.Color();OR.forEach(([X,Y,Z,r,c],k)=>{oI.setMatrixAt(k,m4.makeScale(r,r,r).setPosition(X,Y,Z));oI.setColorAt(k,cc.setHex(c))});oI.userData.net=1;oI.computeBoundingSphere();g.add(oI)}
 /* points lumineux */
 {const G=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1)),n=LP.length,a=new Float32Array(n*4),c=new Float32Array(n*4),C=new T.Color();LP.forEach(([x,y,z,h,s],k)=>{a.set([x,y,z,s],k*4);C.set(h);c.set([C.r,C.g,C.b,rr()],k*4)});G.setAttribute('lp',new T.InstancedBufferAttribute(a,4));G.setAttribute('lc',new T.InstancedBufferAttribute(c,4));G.instanceCount=n;
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:U,uGw:GL,uF:FL},vertexShader:`attribute vec4 lp,lc;uniform float uT,uF;varying vec2 vU;varying vec3 vC;void main(){vU=uv*2.-1.;float t=.8+.2*sin(uT*(1.5+lc.w*3.)+lc.w*50.);t=mix(t,step(.45,fract(uT*2.4+lc.w*1.7))*1.7+.15,uF*step(lp.w,1.5));vC=lc.rgb*t;vec4 q=modelViewMatrix*vec4(lp.xyz,1.);q.z+=.12;float s=max(.42*sqrt(lp.w)*(lp.w>1.5?1.35:1.),-q.z*.0068);q.xy+=position.xy*s;gl_Position=projectionMatrix*q;}`,
   fragmentShader:`uniform float uGw;varying vec2 vU;varying vec3 vC;void main(){float r=length(vU);if(r>1.)discard;float k=smoothstep(.3,.14,r),h=pow(1.-r,3.);gl_FragColor=vec4((vC*h*.8+(vC*1.5+.7)*k)*(.7+uGw*.9),1.);
#include <colorspace_fragment>
}`});const e=new T.Mesh(G,m);e.frustumCulled=false;e.renderOrder=8;e.userData.net=1;e.userData.pres=1;G.boundingSphere=new T.Sphere(v(0,5,0),26);g.add(e)}

 /* ---- patineurs et visiteurs ---- */
 const MK=gens({T,LM}),PAL=[0xb3231b,0xe8e2d4,0x22426a,0x1f5a3a,0xd9902a,0x7a2a5a,0x2a2c30,0x5a8aa6,0xc4486a,0x8a5a34, 0x1f2a3e,0x1c1d21,0x3f4c60,0x54483a,0x2f3a34, 0xb3231b,0xf0ede6,0x22426a,0xd9a032,0x1f5a3a,0x2a1c14,0x7a94a6].map(c=>new T.Color(c)),
  HT=`uniform float uT,uH;uniform vec3 uPal[${PAL.length}];attribute float zn;attribute vec2 pk;attribute vec3 ar;attribute vec4 iK;varying float vPk;mat2 gRot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 float gAng(){float w=ar.z;if(w==0.)return 0.;if(iK.w<1.){float h=max(uH-.4*fract(iK.w*9.),0.)*step(iK.w,.6)*1.6;return -2.4*h*max(w,0.);}/* patineur : phase dans la partie fractionnaire */float p=fract(iK.w)*6.2832;return abs(w)>1.5?sin(p)*.5*sign(w):mix(-sin(p)*.55*w,-2.5,clamp(uH*step(fract(iK.w*3.3+iK.x*.37),.75),0.,1.));}`,
  hm=lit(new T.MeshStandardMaterial({vertexColors:true,envMapIntensity:.85}),'H'),oh=hm.onBeforeCompile,uH={value:0};hm.onBeforeCompile=(s,r)=>{oh(s,r);Object.assign(s.uniforms,{uT:U,uH,uPal:{value:PAL}});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+HT).replace('#include <color_vertex>',`float h_=fract(iK.x*.37+iK.y*.61+iK.z*.23);
 vColor=zn>2.5?uPal[int(iK.z+.5)]:zn>1.5?uPal[int(iK.y+.5)]:zn>.5?uPal[int(iK.x+.5)]:zn<-.5?color*(h_<.7?vec3(1.):h_<.88?vec3(.7,.6,.54):vec3(.3,.23,.2)):color;vPk=pk.x;float gA=gAng();`)
   .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nif(gA!=0.)objectNormal.yz=gRot(gA)*objectNormal.yz;').replace('#include <begin_vertex>',`#include <begin_vertex>
 if(gA!=0.)transformed.yz=ar.xy+gRot(gA)*(transformed.yz-ar.xy);if(abs(ar.z)>1.5)transformed.x+=sign(ar.z)*max(sin(fract(iK.w)*6.2832)*sign(ar.z),0.)*(.93-transformed.y)*.34;if(iK.w<1.){float l=smoothstep(.1,1.4,position.y);transformed.x+=sin(uT*(.6+iK.w)+iK.w*40.)*.03*l;}`);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vPk;').replace('#include <roughnessmap_fragment>','float roughnessFactor=vPk;')};hm.customProgramCacheKey=()=>'noelLitH2';
 const kit=()=>[Math.floor(rr()*10),10+Math.floor(rr()*5),15+Math.floor(rr()*7)],inst=(p,D,n)=>{const G=MK(D,p);G.setAttribute('iK',new T.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(T.DynamicDrawUsage));const m=new T.InstancedMesh(G,hm,n);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.receiveShadow=true;m.userData.net=1;m.boundingSphere=new T.Sphere(v(0,1,0),24);m.count=0;g.add(m);return m},m4=new M4(),q4=new T.Quaternion();
 const VI=[],who=(x,z,a,p,k=1)=>{const f=k*(.94+rr()*.12);VI.push({x,z,p,m:m4.compose(v(x,.02,z),q4.setFromAxisAngle(_u,a),v(f,f,f)).toArray(),k:[...kit(),rr()*.99]})};
 {const n=QL?1:.55,b=out(.75,3);for(let k=0;k<17*n;k++){const q=b[Math.floor(rr()*b.length)],t=rr(),q2=b[(b.indexOf(q)+1)%b.length],x=q[0]+(q2[0]-q[0])*t,z=q[1]+(q2[1]-q[1])*t;who(x,z,Math.atan2(RK.x-x,RK.z-z)+(rr()-.5)*.7,[0,1,3,1][k%4],k%5===4?.68:1)}
  for(const [x,z,a] of[[-14.6,-8.4,.5],[-10,-10.2,.18],[-5.2,-10.5,.1],[7.3,-10.5,-.08],[12,-9.7,-.22],[15.2,-7.6,-.6]])for(let j=0;j<4*n;j++)who(x+(j-1.5)*.75+rr()*.2,z+rr()*.9,a+PI+(rr()-.5)*.8,[3,0,3,1][j%4],j%4===3?.7:1);
  for(let k=0;k<9*n;k++)who(-13+rr()*6,12.6+rr()*4.5,rr()*6,[3,0,1][k%3],k%4===2?.7:1);for(let k=0;k<5*n;k++)who(TX-3+k*1.5,TZ+5.4+rr()*.5,PI+(rr()-.5)*.6,[1,3,0][k%3],k%2?.7:1)}
 const near=[0,1,3].map(p=>inst(p,QL?1:0,VI.length)),far=[0,3].map(p=>inst(p,QL?0:-1,VI.length)),lc=v(0,0,0),last=v(1e9,0,0),deal=()=>{const c=[0,0,0,0,0];for(const h of VI){const d=Math.hypot(h.x-lc.x,h.z-lc.z),j=d<(QL>1?30:20)?[0,1,2,2][h.p]:h.p===3?4:3,m=j<3?near[j]:far[j-3],e=c[j]++;m.instanceMatrix.array.set(h.m,e*16);m.geometry.attributes.iK.array.set(h.k,e*4)}[...near,...far].forEach((m,j)=>{m.count=c[j];m.visible=c[j]>0;m.instanceMatrix.needsUpdate=m.geometry.attributes.iK.needsUpdate=true})};
 // ovale de patinage : longueur, position, cap et courbure
 const NS=MOB?8:QL>1?19:QL?14:9,SK=[...Array(NS)].map((_,k)=>({e:-(1.0+rr()*3.4),v:(1.9+rr()*2.4)*(k%7===6?-1:1),s:rr()*70,ph:rr(),f:k%4===3?.68:.95+rr()*.1,k:kit()})),sI=inst(6,QL?1:0,NS),
  trk=(s,e)=>{const w=RK.w/2+e,d=RK.d/2+e,r=Math.max(.9,RK.r+e),a=2*(w-r),b=2*(d-r),c=PI/2*r,L=2*a+2*b+4*c;s=((s%L)+L)%L;let x=w-r,z=-(d-r),h=0;/* départ : bord droit, vers +z */const go=(l,t)=>{const q=Math.min(s,l);s-=q;if(t){const p=q/r,cx=x-Math.cos(h)*r,cz=z+Math.sin(h)*r;h+=p;return[cx,cz]}return q};
   const C=[[w-r,d-r],[-(w-r),d-r],[-(w-r),-(d-r)],[w-r,-(d-r)]],SG_=[b,a,b,a];for(let k=0;k<4;k++){const u=k*PI/2,ux=-Math.sin(u),uz=Math.cos(u);if(s<SG_[k]){const p=C[(k+3)%4],nx=Math.cos(u),nz=Math.sin(u);return[RK.x+p[0]+nx*r+ux*s,RK.z+p[1]+nz*r+uz*s,Math.atan2(ux,uz),0]}s-=SG_[k];if(s<c){const t=u+s/r,p=C[k];return[RK.x+p[0]+Math.cos(t)*r,RK.z+p[1]+Math.sin(t)*r,Math.atan2(-Math.sin(t),Math.cos(t)),1/r]}s-=c}return[RK.x,RK.z,0,0]};
 const eu=new T.Euler(0,0,0,'YXZ');let hy=0,lt=0;const skate=dt=>{SK.forEach((q,k)=>{const w=q.v*(1+uH.value*.5);q.s+=w*dt;q.ph+=dt*(.42+Math.abs(w)*.1);const [x,z,h,c]=trk(q.s,q.e+.35*Math.sin(q.s*.13+k)),dir=w<0?PI:0;eu.set(.05,h+dir+Math.sin(q.ph*TAU)*.13,(w<0?-1:1)*-c*w*w*.045+Math.sin(q.ph*TAU)*.05);m4.compose(v(x,.1,z),q4.setFromEuler(eu),v(q.f,q.f,q.f));sI.setMatrixAt(k,m4);sI.geometry.attributes.iK.setXYZW(k,...q.k,1+((q.ph%1)+1)%1*.999)});sI.count=NS;sI.instanceMatrix.needsUpdate=sI.geometry.attributes.iK.needsUpdate=true};skate(0);
 return{g,set:t=>skate(t),horn(){if(Math.hypot(lc.x,lc.z)<75&&!RM)hy=4.5},
  upd(t,cam,side){g.visible=!side;if(side)return;U.value=t%900;g.worldToLocal(lc.copy(cam));const d=Math.hypot(lc.x,lc.z),dt=Math.max(0,Math.min(.1,t-lt));lt=t;if(d>330)return;if(last.distanceTo(lc)>3){last.copy(lc);deal()}if(RM)return;hy=Math.max(0,hy-dt);uH.value+=((hy>0?1:0)-uH.value)*Math.min(1,dt*4);FL.value=uH.value;skate(dt)}}}
