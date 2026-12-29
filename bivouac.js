/* Bivouac motard de nuit, à gauche après l'arrivée : feu de camp, tentes éclairées de l'intérieur, vans, motos garées, tables sous bâche, guirlandes.
   Aucune lumière ponctuelle : les matières calculent elles-mêmes la lueur du feu et des guirlandes. Repère : +x vers la route, +z vers la moto qui arrive. */
const PI=Math.PI,TAU=PI*2,UB=.957,LAT=29,RP=23,FX=-1,FZ=1;
export function bivPlan({SP,SD,N}){const i=Math.round(UB*N),p=SP[i],s=SD[i],x=p.x-s.x*LAT,z=p.z-s.z*LAT,y=p.y+.1;return{x,z,py:y,ry:Math.atan2(-s.z,s.x),ex:[{x,z,r:RP,y,flat:true}]}}

export function bivBuild(o){const {T,S,LM,QL,MOB,RM,emis,A,hAt}=o,V3=T.Vector3,g=new T.Group();g.position.set(A.x,A.py,A.z);g.rotation.y=A.ry;S.add(g);g.updateMatrixWorld();
 let sd=4711;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647,mx=(...a)=>LM.mx(...a).clone(),mul=(a,b)=>new T.Matrix4().multiplyMatrices(a,b),hi=QL>1?1:0,sg=QL?1:.6,n_=k=>Math.max(5,Math.round(k*sg));
 const fire=new V3(FX,.9,FZ).applyMatrix4(g.matrixWorld),G0={value:0},FK={value:1},TM={value:0};
 /* ---- matières ---- */
 const lit=(m,key,extra='')=>{m.onBeforeCompile=s=>{s.uniforms.uGw=G0;s.uniforms.uFk=FK;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vFw,vFn;varying vec2 vTu;').replace('#include <begin_vertex>','#include <begin_vertex>\nvFw=(modelMatrix*vec4(position,1.)).xyz;vFn=mat3(modelMatrix)*normal;vTu=uv;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vFw,vFn;varying vec2 vTu;uniform float uGw,uFk;').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{vec3 n=normalize(vFn)*(gl_FrontFacing?1.:-1.),d=vec3(${fire.x.toFixed(2)},${fire.y.toFixed(2)},${fire.z.toFixed(2)})-vFw;float r2=dot(d,d);vec3 l=d/sqrt(r2);
float f=(.12+.88*max(0.,dot(n,l)))*uFk*62./(16.+r2);float h=vFw.y-(${A.py.toFixed(2)});vec2 q=vFw.xz-vec2(${A.x.toFixed(2)},${A.z.toFixed(2)});
float b=(.4+.6*max(0.,n.y))*(1.-smoothstep(3.6,6.,h))*(1.-smoothstep(15.,26.,length(q)))*(.65+.35*sin(q.x*.55+1.)*sin(q.y*.6));
totalEmissiveRadiance+=diffuseColor.rgb*uGw*(vec3(1.,.42,.12)*f*1.5+vec3(1.,.66,.34)*b*.62);${extra}}`)};m.customProgramCacheKey=()=>'biv'+key;return m};
 const mP=lit(new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.05,envMapIntensity:.6}),'p'),mS=lit(new T.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.45,envMapIntensity:.9}),'s'),
  // toile : lanterne à l'intérieur, plus claire en bas, coutures et arceaux sombres
  mT=lit(new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide}),'t','float sx=abs(fract(vTu.x)-.5)*2.;float se=smoothstep(1.,.93,sx)*.75+.25;float up=exp(-pow((vTu.y-.22)*2.1,2.))*1.1+.16;up*=.82+.18*sin(vTu.x*5.+vTu.y*9.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.6,.3)*uGw*up*se*1.25;'),
  mB=new T.MeshStandardMaterial({vertexColors:true,color:0x1a1410,emissive:0xffffff,emissiveIntensity:1,roughness:.4});
 mB.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=vColor.rgb;')};mB.customProgramCacheKey=()=>'fairB';emis.push([mB,.25,2.3],[{set emissiveIntensity(e){G0.value=e}},.02,1]);
 const P=LM.mg(),C=LM.mg(),M=LM.mg(),B=LM.mg(),_u=new V3(0,1,0);
 const rod=(m,a,b,r,c,s=6,r2=r)=>{const p=new V3(...a),q=new V3(...b),d=q.clone().sub(p),l=d.length(),mt=new T.Matrix4().compose(p.addScaledVector(d,.5),new T.Quaternion().setFromUnitVectors(_u,d.normalize()),new V3(1,1,1));m.add(new T.CylinderGeometry(r2,r,l,s,1),c,m.M?mul(m.M,mt):mt,0)};
 // constructeur posé dans un repère local
 const at=(m,X)=>({M:X,add:(G,c,mt,j)=>m.add(G,c,mt,j),box:(w,h,d,x,y,z,c,rx=0,ry=0,rz=0)=>m.add(new T.BoxGeometry(w,h,d),c,mul(X,mx(x,y,z,rx,ry,rz))),geo:(G,c,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>m.add(G,c,mul(X,mx(x,y,z,rx,ry,rz)),0),rod(a,b,r,c,s,r2){rod(this,a,b,r,c,s,r2)}});
 const grid=(nu,nv,f)=>{const p=[],uv=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=f(i/nu,j/nv);p.push(q[0],q[1],q[2]);uv.push(q[3]??i/nu,q[4]??j/nv);if(i<nu&&j<nv){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();return G};

 /* ---- tentes ---- */
 const bell=(x,z,ry,k=1)=>{const X=mul(mx(x,0,z,0,ry),new T.Matrix4().makeScale(k,k,k)),c=at(C,X),p=at(P,X),n=12,R=2.55,H=3.25;
  c.geo(grid(n*(hi?4:2),hi?9:5,(u,v)=>{const a=u*TAU+PI/n,w=Math.abs(Math.sin(u*n*PI)),t=v<.2?0:(v-.2)/.8,r=v<.2?R-.03+.03*v/.2:R*(1-t)+.07*t,s=1-.05*w*Math.sin(t*PI),y=v<.2?v/.2*.72:.72+(H-.72)*t-.1*Math.sin(t*PI);return[Math.sin(a)*r*s,y,Math.cos(a)*r*s,u*n,y/H]}),0xe2cfa6);
  // porte relevée, intérieur chaud, mât, tapis, cordes et piquets
  const d=new T.Shape();d.moveTo(-.62,.05);d.lineTo(.62,.05);d.quadraticCurveTo(.42,1.4,0,2.05);d.quadraticCurveTo(-.42,1.4,-.62,.05);at(B,X).geo(new T.ShapeGeometry(d,5),0xffa24a,0,0,2.4,-.42);
  for(const s of[-1,1])c.geo(grid(3,5,(u,v)=>[s*(.55+u*.5-v*.42),.08+v*1.75,2.62-v*.72+Math.sin(u*PI)*.1,u*.8,.5]),0xd8c498);
  p.box(1.3,.03,.9,0,.02,3,0x7a4030);p.geo(new T.SphereGeometry(.09,8,6),0x8a6a3a,0,H+.05,0);
  for(let i=0;i<n;i++){const a=i/n*TAU+PI/n;if(Math.abs(Math.sin(a/2))<.2)continue;const q=[Math.sin(a)*R*.99,.74,Math.cos(a)*R*.99],e=[Math.sin(a)*3.7,.02,Math.cos(a)*3.7];p.rod(q,e,.008,0xcfc4a8,3);p.rod([e[0],.14,e[2]],[e[0],-.05,e[2]],.02,0x8a6a42,4)}};
 const dome=(x,z,ry,col,k=1)=>{const X=mul(mx(x,0,z,0,ry),new T.Matrix4().makeScale(k,k,k)),c=at(C,X),p=at(P,X);
  const f=(a,t)=>{const e=t*PI/2,q=Math.pow(Math.abs(Math.sin(2*a)),1.5),r=1.45*(1+.2*q)*Math.pow(Math.cos(e),.8),y=1.38*Math.pow(Math.sin(e),.85)*(1-.045*(1-q)*Math.sin(t*PI)),fr=Math.pow(Math.max(0,Math.cos(a)),3)*(1-t)*1.25;return[Math.sin(a)*r,y,Math.cos(a)*r+fr]};
  c.geo(grid(hi?32:16,hi?9:6,(u,v)=>{const a=u*TAU,q=f(a,v);return[...q,u*4+.5+.5*0,q[1]/1.38]}),col);
  // arceaux croisés, porte claire, haubans
  for(const a of[PI/4,-PI/4]){let l=null;for(let i=0;i<=10;i++){const t=i/5,q=t<=1?f(a,t):f(a+PI,2-t);q[1]+=.015;q[0]*=1.01;q[2]*=1.01;if(l)p.rod(l,q,.017,0x30343a,4);l=q}}
  const d=new T.Shape();d.moveTo(-.4,.04);d.lineTo(.4,.04);d.quadraticCurveTo(.34,.7,0,.86);d.quadraticCurveTo(-.34,.7,-.4,.04);at(B,X).geo(new T.ShapeGeometry(d,5),0xff9a48,0,0,2.42,-.7);
  for(let i=0;i<4;i++){const a=PI/4+i*PI/2,q=f(a,.45);p.rod(q,[Math.sin(a)*2.9,.02,Math.cos(a)*2.9],.007,0xe8b040,3)}};
 bell(-15.5,-5,.95);bell(-16,5.5,1.65,.95);bell(-9.5,-14.5,.5,1.05);
 dome(1.5,-14.5,.1,0xe0641c);dome(7.5,-13.2,-.35,0x1c8f8a,1.05);dome(-6.5,14.5,2.75,0xc92f24,1.1);dome(-13,13.2,2.3,0xd9a51e);dome(-19.5,.6,1.5,0x4f8a34,.95);if(QL)dome(12.8,-9.6,-.7,0x3c5fb8,.95);

 /* ---- vans aménagés ---- */
 const van=(x,z,ry,col,top)=>{const X=mx(x,0,z,0,ry),m=at(M,X),p=at(P,X),b=at(B,X),c=at(C,X),W2=.86;
  const ext=(pts,cl,bv=.1)=>{const s=new T.Shape();pts.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));m.geo(new T.ExtrudeGeometry(s,{depth:W2*2-bv*2,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:hi?3:1,steps:1}),cl,0,0,-W2+bv)};
  ext([[-2.15,.42],[2.12,.42],[2.24,.62],[2.2,1.06],[-2.2,1.06],[-2.22,.6]],col);ext([[-2.18,1.12],[2.14,1.12],[1.72,1.82],[1.45,1.94],[-1.95,1.94],[-2.12,1.78]],top);
  m.box(4.46,.05,1.79,0,1.09,0,0xe8e4da);
  for(const s of[-1,1]){const zz=s*(W2+.006);for(const [a,w] of[[-1.55,.92],[-.45,.98],[.68,.98]]){b.box(w,.5,.02,a,1.5,zz,0xffa850);p.box(w+.08,.04,.03,a,1.77,zz,0x24262a);p.box(w+.08,.04,.03,a,1.23,zz,0x24262a);for(const e of[-1,1])p.box(.04,.56,.03,a+e*(w/2+.02),1.5,zz,0x24262a);b.box(w*.3,.5,.024,a-w*.34,1.5,zz,0x9a4a20)}
   for(const a of[-1.4,1.38]){m.geo(new T.CylinderGeometry(.33,.33,.2,n_(18)),0x141416,a,.33,s*(W2-.08),PI/2);m.geo(new T.CylinderGeometry(.19,.19,.215,n_(14)),0xd6d8da,a,.33,s*(W2-.08),PI/2);m.geo(new T.TorusGeometry(.38,.035,5,n_(14),PI),col,a,.36,s*(W2+.0))}
   m.geo(new T.CylinderGeometry(.13,.13,.05,n_(14)),0xf4ead0,2.27,.82,s*.56,0,0,PI/2);p.box(.03,.62,.012,-1,.9,zz,0x15161a);p.box(.03,.62,.012,.12,.9,zz,0x15161a);p.box(.04,.12,.16,-2.3,.8,s*.62,0x8a1410)}
  b.box(.02,.52,1.42,1.965,1.47,0,0x6a4020,0,0,.54);b.box(.02,.42,1.2,-2.2,1.5,0,0xc87838);
  for(const s of[-1,1])m.box(.1,.12,1.85,s*2.32,.45,0,0xc8ccd0);m.box(3.1,.05,1.3,-.2,2.12,0,0x3a3d42);for(const a of[-1.4,-.2,1])for(const s of[-1,1])m.box(.04,.16,.04,a,2.04,s*.6,0x3a3d42);
  p.box(.9,.34,.55,-1,2.31,.2,0x6a4a2c);p.geo(new T.CylinderGeometry(.2,.2,1.1,10),0x3e5a3a,.4,2.35,-.1,0,0,PI/2);
  // auvent rayé, table et lanterne
  c.geo(grid(8,3,(u,v)=>[-1.7+u*3.1,2.02-v*.32-Math.sin(v*PI)*.05,W2+v*2.1,u*8,.75]),0xd9b070);for(const e of[-1.65,1.35])p.rod([e,0,W2+2.08],[e,1.72,W2+2.08],.02,0xb8bcc0,5);
  p.box(1.1,.04,.6,-.2,.7,2.1,0x8a6238);for(const [a,e] of[[-.65,1.85],[.25,1.85],[-.65,2.35],[.25,2.35]])p.box(.04,.7,.04,a,.35,e,0x3a3d42);b.geo(new T.CylinderGeometry(.07,.08,.2,8),0xffc070,-.2,.82,2.1);p.geo(new T.CylinderGeometry(.09,.09,.03,8),0x24262a,-.2,.94,2.1)};
 van(7,14.8,2.75,0xb8361f,0xf0e6d0);van(-2.5,-20,-.25,0x2f7f86,0xefe9da);

 /* ---- motos garées ---- */
 const bikeG=(X,col,k)=>{const m=at(M,mul(X,mx(0,0,0,0,0,-.2))),K=0x17181b,AL=0xaeb2b8;
  for(const a of[-.72,.74]){m.geo(new T.TorusGeometry(.255,.068,hi?7:5,n_(18)),0x101012,a,.32,0);m.geo(new T.TorusGeometry(.19,.016,4,n_(14)),k%2?0xb08a3a:AL,a,.32,0);m.geo(new T.CylinderGeometry(.12,.12,.02,n_(12)),AL,a,.32,.07,PI/2);for(let i=0;i<5;i++)m.box(.025,.38,.03,a,.32,0,K,0,0,i*PI/5)}
  for(const s of[-1,1]){m.rod([.74,.32,s*.1],[.45,.98,s*.09],.028,AL);m.rod([-.72,.32,s*.09],[-.12,.45,s*.09],.03,K);m.rod([-.05,.42,s*.1],[.42,.86,s*.06],.025,col);m.rod([-.55,.8,s*.1],[.02,.55,s*.1],.018,K);m.rod([.38,1.04,s*.08],[.24,1.08,s*.37],.016,K);m.rod([.3,1.0,s*.3],[.27,1.24,s*.36],.008,K);m.geo(new T.SphereGeometry(.06,7,5).scale(.4,.8,1.2),K,.26,1.27,s*.37)}
  m.geo(new T.SphereGeometry(.24,n_(14),n_(10)).scale(1.35,.72,.72),col,.12,.84,0,0,0,-.12);m.geo(new T.SphereGeometry(.2,n_(12),8).scale(1.9,.36,.72),0x121214,-.38,.8,0,0,0,.08);m.geo(new T.ConeGeometry(.11,.46,7).scale(1,1,.8),col,-.76,.88,0,0,0,1.25);
  m.geo(new T.BoxGeometry(.4,.34,.3),0x3a3c42,.08,.46,0);for(let i=0;i<4;i++)m.box(.24,.02,.34,.16,.56+i*.045,0,AL,0,0,.2);m.geo(new T.CylinderGeometry(.1,.1,.36,n_(12)),AL,-.02,.4,0,PI/2);
  m.rod([.25,.4,.14],[-.25,.24,.17],.028,0x9a7a5a);m.rod([-.25,.24,.17],[-.85,.42,.2],.05,k%3?0x26272b:AL,8,.058);m.geo(new T.SphereGeometry(.12,n_(12),8).scale(.7,1,1),K,.55,.92,0);m.geo(new T.CylinderGeometry(.09,.09,.02,n_(12)),0xdfe6ee,.63,.91,0,0,0,PI/2-.1);m.box(.12,.05,.1,-.93,.74,0,0x9a1410);
  if(k%2===0){for(const s of[-1,1])m.box(.46,.3,.18,-.62,.62,s*.25,k%4?0x2c2e33:0x5a4028)}if(k%3===1)m.geo(new T.CylinderGeometry(.12,.12,.55,8),0x51603a,-.55,.98,0,PI/2);
  m.rod([-.02,.3,-.12],[-.12,.0,-.36],.014,K);if(k%3!==2)m.geo(new T.SphereGeometry(.15,n_(12),9).scale(1.15,1,.95),[0xe8e8e8,0xc8200c,0x2060b0,0x101114][k%4],.12,1.12,0)};
 const CB=[0xb8200f,0x1f4f8c,0xd8d8d6,0x2c7a3c,0xd87a14,0x26282c,0x8a1f5a];for(let k=0;k<(QL?7:4);k++)bikeG(mx(14.6+Math.sin(k*2.1)*.12,0,8.2-k*1.75,0,.35+rr()*.08),CB[k],k);

 /* ---- feu, pierres, bûches, bancs, trépied ---- */
 {const X=mx(FX,0,FZ),p=at(P,X),m=at(M,X);for(let i=0;i<15;i++){const a=i/15*TAU,q=new T.IcosahedronGeometry(.2+rr()*.07,1);q.scale(1.1,.75,.9);p.geo(q,[0x6e6a64,0x5c5852,0x7d776c][i%3],Math.sin(a)*1.02,.1,Math.cos(a)*1.02,rr(),rr()*6)}
  for(let i=0;i<7;i++){const a=i/7*TAU+.2;p.rod([Math.sin(a)*.72,.1,Math.cos(a)*.72],[Math.sin(a+2.9)*.1,.85+rr()*.2,Math.cos(a+2.9)*.1],.075,0x2a1a10,7,.06);at(B,X).rod([Math.sin(a)*.45,.12,Math.cos(a)*.45],[Math.sin(a)*.16,.4,Math.cos(a)*.16],.05,0xff4a10,5)}
  at(B,X).geo(new T.CircleGeometry(.75,14).rotateX(-PI/2),0xff3a08,0,.09,0);
  for(let i=0;i<3;i++){const a=i/3*TAU+.6;m.rod([Math.sin(a)*1.35,0,Math.cos(a)*1.35],[Math.sin(a)*-.05,2.5,Math.cos(a)*-.05],.022,0x34363a,5)}m.rod([0,2.45,0],[0,1.62,0],.008,0x34363a,4);m.geo(new T.SphereGeometry(.24,12,8,0,TAU,PI*.35,PI*.65),0x1c1d20,0,1.5,0);m.geo(new T.TorusGeometry(.21,.018,5,14),0x34363a,0,1.6,0,PI/2);
  // tronçons fendus pour s'asseoir
  for(let i=0;i<6;i++){const a=i/6*TAU+.35;const Y=mul(X,mx(Math.sin(a)*3.7,0,Math.cos(a)*3.7,0,a)),q=at(P,Y);q.geo(new T.CylinderGeometry(.25,.27,2.1,n_(12)),0x5a3f28,0,.36,0,0,0,PI/2);for(const s of[-1,1]){q.geo(new T.CircleGeometry(.245,12),0xb08a58,s*1.056,.36,0,0,s*PI/2);q.box(.18,.2,.6,s*.7,.08,0,0x4a3422)}}}
 /* ---- motards autour du feu ---- */
 const man=(X,jk,pt,sit,hr)=>{const p=at(P,X),hy=sit?.62:.95,cap=(a,b,r,c)=>{p.rod(a,b,r,c,hi?8:6,r*.86);p.geo(new T.SphereGeometry(r*.95,7,5),c,...b)};
  for(const s of[-1,1]){if(sit){cap([s*.1,hy,0],[s*.16,hy+.03,.44],.085,pt);cap([s*.16,hy+.03,.44],[s*.17,.12,.52],.065,pt);p.box(.11,.12,.28,s*.17,.07,.59,0x15120f)}else{cap([s*.1,hy,0],[s*.12,.5,.03],.09,pt);cap([s*.12,.5,.03],[s*.13,.1,0],.068,pt);p.box(.11,.12,.28,s*.13,.06,.06,0x15120f)}
   const sy=hy+.5,e=sit?[s*.3,hy+.2,.16]:[s*.3,hy+.2,-.02],h=sit?[s*.12,hy+.17,.42]:[s*.2,hy+.18,.24];cap([s*.21,sy,0],e,.06,jk);cap(e,h,.05,jk);p.geo(new T.SphereGeometry(.05,6,5),0xc89474,...h)}
  p.geo(new T.SphereGeometry(.2,n_(12),9).scale(1.05,1.55,.7),jk,0,hy+.28,sit?.02:0,sit?.12:0);p.rod([0,hy+.52,.02],[0,hy+.66,.04],.055,0xc89474,7);p.geo(new T.SphereGeometry(.115,n_(12),9).scale(.92,1.15,1),0xc89474,0,hy+.76,.05);p.geo(new T.SphereGeometry(.125,n_(12),7,0,TAU,0,PI*.55).scale(.96,1.1,1.05),hr,0,hy+.785,.03,-.25)};
 for(const [i,t,j,p,h] of[[0,-.45,0x7a1a14,0x20242c,0x2a1c12],[0,.45,0x2a3a55,0x2c2a28,0x6a4a22],[1,0,0x2a2c30,0x22304a,0x14100e],[2,.3,0x9a6a24,0x20242c,0x3a2414],[3,-.4,0x3e5a34,0x2a2a2e,0x1a1410],[4,.1,0x8a8a86,0x22262e,0x8a6a3a]]){const a=i/6*TAU+.35;man(mul(mx(FX,0,FZ),mul(mx(Math.sin(a)*3.7,0,Math.cos(a)*3.7,0,a),mx(t,0,0,0,PI))),j,p,1,h)}
 man(mx(11.6,0,3.4,0,-2.1),0x20242a,0x2a3040,0,0x3a2616);man(mx(11.1,0,2.3,0,-.9),0x9a2a18,0x1c1e22,0,0x15100c);man(mx(5.2,0,-6.2,0,.8),0x4a5a3a,0x2a2a2e,0,0x6a4a2a);
 /* ---- tables sous une bâche tendue ---- */
 {const X=mx(5.6,0,-7.2,0,-.2),p=at(P,X),b=at(B,X);at(C,X).geo(grid(10,8,(u,v)=>{const a=u*2-1,c=v*2-1;return[a*3.4*(1-.09*c*c*0-.1*(1-c*c)*0),2.55+.5*a*c*.9+.28*(1-a*a)-.18*(1-c*c),c*2.6*(1-.08*(1-a*a)),u*4,.55]}),0xc78a42);
  for(const a of[-1,1])for(const c of[-1,1]){const h=2.55+.45*a*c;p.rod([a*3.4,0,c*2.6],[a*3.4,h+.08,c*2.6],.035,0x6a4c2e,6);p.rod([a*3.4,h,c*2.6],[a*4.7,.02,c*3.6],.008,0xe0c890,3)}
  for(const e of[-1.5,1.5]){for(let i=0;i<4;i++)p.box(.17,.045,2,e-.28+i*.19,.75,0,0x94693c);for(const s of[-1,1]){p.box(.26,.045,2,e+s*.68,.45,0,0x8a6036);for(const c of[-.7,.7]){p.rod([e+s*.62,0,c],[e+s*.16,.73,c],.04,0x6e4a2a,4)}}for(const c of[-.7,.7])p.box(1.5,.08,.05,e,.42,c,0x6e4a2a);b.geo(new T.CylinderGeometry(.06,.075,.19,8),0xffb868,e,.88,-.2);p.geo(new T.CylinderGeometry(.08,.08,.03,8),0x24262a,e,.99,-.2);for(let i=0;i<5;i++)p.geo(new T.CylinderGeometry(.036,.032,.11,7),[0xd8d4c8,0x3a6a8a,0xb03020][i%3],e-.2+rr()*.4,.83,-.8+i*.4)}}
 /* ---- bois, caisses, glacières, chaises, casques ---- */
 {const X=mx(-8,0,7.4,0,.9),p=at(P,X);for(let r=0;r<4;r++)for(let i=0;i<8-r%2;i++)p.geo(new T.CylinderGeometry(.13,.13,.8,7),r*i%3?0x6a4a30:0x7c5a3a,-1+i*.265+(r%2)*.13,.14+r*.225,0,PI/2);for(let r=0;r<4;r++)for(let i=0;i<8-r%2;i++)for(const s of[-1,1])p.geo(new T.CircleGeometry(.118,7),0xc49a62,-1+i*.265+(r%2)*.13,.14+r*.225,s*.402,0,s>0?0:PI);p.geo(new T.CylinderGeometry(.32,.36,.5,10),0x5a3f28,1.9,.25,.5);p.rod([1.9,.5,.5],[2.2,1.05,.6],.02,0xa8783e,5);p.box(.2,.12,.03,1.92,.55,.5,0x9aa0a6)}
 for(const [x,z,ry,c] of[[2.5,-10.8,.3,0xc8361c],[3.4,-10.6,-.2,0x2a6a9a],[-11,-9.8,.6,0x8a6238],[-10.2,-10.2,.1,0x8a6238],[9.5,11.2,.4,0x2c7a4a],[-12.6,8.6,1,0x8a6238]]){const p=at(P,mx(x,0,z,0,ry));p.box(.72,.4,.44,0,.22,0,c);p.box(.76,.07,.48,0,.45,0,0xe6e2d8)}
 for(const [x,z,ry] of[[3.6,12.2,2.3],[4.9,11.6,2.9],[-11.6,-2.6,1.2],[-11.8,2.4,1.7]]){const p=at(P,mx(x,0,z,0,ry)),k=0x3a3d42;p.box(.52,.04,.5,0,.42,0,0x3c6a4a,-.1);p.box(.52,.55,.04,0,.72,-.26,0x3c6a4a,-.25);for(const s of[-1,1]){p.rod([s*.26,0,.26],[s*.26,.95,-.32],.014,k,4);p.rod([s*.26,0,-.3],[s*.26,.62,.24],.014,k,4)}}

 /* ---- portique d'entrée en rondins ---- */
 {const X=mx(17.2,0,11.6,0,-.35),p=at(P,X);for(const s of[-1,1]){p.rod([s*2.3,-.2,0],[s*2.2,4.1,0],.17,0x5e4229,n_(10),.14);p.rod([s*2.24,2.9,0],[s*1.3,3.75,0],.08,0x5e4229,7);p.geo(new T.IcosahedronGeometry(.36,1),0x6e6a64,s*2.3,.1,.15)}p.rod([-2.9,3.85,0],[2.9,3.85,0],.14,0x664a2e,n_(10),.13);
  p.box(3.3,.86,.09,0,3.1,0,0x7a5632);for(const s of[-1,1])p.rod([s*1.4,3.55,0],[s*1.4,3.85,0],.014,0x2a2c30,4);
  const c=LM.cv(512,128),x=c.getContext('2d');x.fillStyle='#4a3018';x.fillRect(0,0,512,128);for(let i=0;i<60;i++){x.fillStyle=`rgba(${rr()<.5?'20,10,4':'130,92,52'},.25)`;x.fillRect(0,rr()*128,512,1+rr()*2)}x.fillStyle='#ffdca0';x.font='800 96px "Saira Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';if('letterSpacing'in x)x.letterSpacing='14px';x.fillText('BIVOUAC',262,70);
  const t=LM.tx(c,true),sm=new T.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0,roughness:.8}),q=new T.Mesh(new T.PlaneGeometry(3.2,.8),sm);q.applyMatrix4(mul(X,mx(0,3.1,.06)));g.add(q);emis.push([sm,.05,1.5])}

 /* ---- mâts, guirlandes guinguette, fanions ---- */
 const BU=[],W_=[],post=(x,z,h=4.6)=>{P.add(new T.CylinderGeometry(.045,.06,h,7),0x5e4229,mx(x,h/2,z),0);return[x,h-.06,z]};
 const Q=[[11.5,11],[2,10.2],[-8.5,10.6],[-12.2,.5],[-7.5,-9.5],[2,-10.2],[10.4,-4.8],[12,4]].map(q=>post(...q)),mid=post(4.6,2.2,6);
 const str=(a,b,sag)=>{const n=Math.round(Math.hypot(a[0]-b[0],a[2]-b[2])/.62);let l=null;for(let i=0;i<=n;i++){const t=i/n,q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*PI)*sag,a[2]+(b[2]-a[2])*t];if(l)W_.push(...l,...q);l=q;if(i&&i<n){BU.push([q[0],q[1]-.09,q[2]]);if(hi)B.add(new T.SphereGeometry(.045,6,4),0xffc070,mx(q[0],q[1]-.09,q[2]),0)}}};
 Q.forEach((a,i)=>str(a,Q[(i+1)%8],.75));for(const i of[0,2,5,6])str(mid,Q[i],.8);
 {const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(W_,3));g.add(new T.LineSegments(G,new T.LineBasicMaterial({color:0x0c0c0e})))}
 P.build(mP,g,true,true);M.build(mS,g,true,true);C.build(mT,g,true,true);B.build(mB,g,false,false);

 /* ---- halo des ampoules, étincelles : points ---- */
 const soft=(p=2.2,s=64)=>{const c=LM.cv(s,s),x=c.getContext('2d'),r=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);for(let k=0;k<=10;k++)r.addColorStop(k/10,`rgba(255,255,255,${Math.pow(1-k/10,p).toFixed(3)})`);x.fillStyle=r;x.fillRect(0,0,s,s);return LM.tx(c)},dot=soft(2.6);
 {const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(BU.flat(),3));const m=new T.PointsMaterial({size:.62,map:dot,color:0xffb060,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),q=new T.Points(G,m);q.renderOrder=8;g.add(q);emis.push([{set emissiveIntensity(e){m.opacity=e}},.25,1])}
 const ON={value:0};emis.push([{set emissiveIntensity(e){ON.value=e}},.35,1]);
 const inst=(n,geo)=>{const q=new T.InstancedBufferGeometry(),b=geo||new T.PlaneGeometry(1,1).translate(0,.5,0),a=new Float32Array(n*4);q.index=b.index;q.setAttribute('position',b.attributes.position);q.setAttribute('uv',b.attributes.uv);for(let i=0;i<n;i++)a.set([rr(),rr(),rr(),i/n],i*4);q.setAttribute('a',new T.InstancedBufferAttribute(a,4));q.instanceCount=n;q.boundingSphere=new T.Sphere(new V3(FX,6,FZ),12);return q};
 const sh=(n,vs,fs,bl,ro,geo)=>{const m=new T.ShaderMaterial({uniforms:{uT:TM,uK:ON},transparent:true,depthWrite:false,blending:bl,vertexShader:`attribute vec4 a;uniform float uT,uK;varying vec2 vU;varying vec4 vA;varying float vL;const vec3 F=vec3(${FX}.,.12,${FZ}.);void main(){vU=uv;vA=a;${vs}}`,fragmentShader:`uniform float uT,uK;varying vec2 vU;varying vec4 vA;varying float vL;void main(){${fs}}`}),q=new T.Mesh(inst(n,geo),m);q.renderOrder=ro;g.add(q);return q};
 // flammes
 sh(QL?9:5,`vL=a.w;vec4 p=modelViewMatrix*vec4(F+vec3((a.x-.5)*.95,0.,(a.y-.5)*.95),1.);p.xy+=position.xy*vec2(1.15,1.5+a.z*1.5);gl_Position=projectionMatrix*p;`,
  `float y=vU.y,x=(vU.x-.5)*2.,t=uT*1.5+vA.x*9.;x+=sin(y*5.-t*7.)*.24*y+sin(y*12.-t*13.)*.09*y;float w=mix(.8,.03,pow(y,.7))*(.85+.15*sin(t*9.+y*4.)),d=abs(x)/w;float k=(1.-smoothstep(.25,1.,d))*smoothstep(0.,.1,y)*(1.-smoothstep(.45,1.,y+.14*sin(t*5.3)));float c=(1.-smoothstep(0.,.6,d))*(1.-smoothstep(.05,.6,y));gl_FragColor=vec4(mix(vec3(1.,.24,.03),vec3(1.,.78,.36),c)*k*uK*1.25,1.);`,T.AdditiveBlending,9);
 // étincelles
 sh(QL?46:18,`float l=fract(uT*(.16+a.x*.12)+a.w);vL=1.-l;vec3 q=F+vec3(sin(a.y*40.+l*7.)*(.3+l*1.5)+l*l*2.4,.6+l*(4.+a.z*5.),cos(a.z*50.+l*6.)*(.3+l*1.3));vec4 p=modelViewMatrix*vec4(q,1.);p.xy+=(position.xy-vec2(0.,.5))*(.05+.05*a.x);gl_Position=projectionMatrix*p;`,
  `float r=length(vU-.5)*2.;gl_FragColor=vec4(vec3(1.,.45,.1)*(1.-smoothstep(.2,1.,r))*vL*vL*uK*3.,1.);`,T.AdditiveBlending,9);
 // fumée éclairée par dessous
 sh(QL?14:7,`float l=fract(uT*.045+a.w);vL=l;vec3 q=F+vec3(l*l*7.+sin(a.x*9.+l*5.)*l*1.4,2.2+l*15.,sin(a.y*20.+l*4.)*l*1.6-l*2.);vec4 p=modelViewMatrix*vec4(q,1.);float c=cos(a.z*6.+l*1.5),s=sin(a.z*6.+l*1.5);p.xy+=mat2(c,s,-s,c)*(position.xy-vec2(0.,.5))*(1.5+l*7.);gl_Position=projectionMatrix*p;`,
  `vec2 e=vU-.5;float r=length(e)*2.+.18*sin(e.x*13.+vA.x*20.)*sin(e.y*11.+vA.y*20.);float k=pow(max(0.,1.-r),1.6)*smoothstep(0.,.12,vL)*(1.-vL)*.2;vec3 c=mix(vec3(.85,.36,.12),vec3(.16,.19,.25),smoothstep(0.,.45,vL));gl_FragColor=vec4(c*(.3+.7*uK),k);`,T.NormalBlending,8);

 /* ---- sol foulé, puis lueur sur le pré ---- */
 {const c=LM.cv(512,512),x=c.getContext('2d');x.fillStyle='#5f5a3a';x.fillRect(0,0,512,512);for(let i=0;i<14000;i++){const v=rr();x.strokeStyle=v<.4?'rgba(44,44,22,.5)':v<.75?'rgba(120,112,66,.45)':'rgba(150,126,84,.5)';const X=rr()*512,Y=rr()*512,a=rr()*6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*7,Y+Math.sin(a)*7);x.stroke()}const t=LM.tx(c,true);t.wrapS=t.wrapT=T.RepeatWrapping;
  const G=new T.RingGeometry(.01,RP-1,48,6).rotateX(-PI/2),u=G.attributes.uv,p=G.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)*.24,p.getZ(i)*.24);const m=lit(new T.MeshStandardMaterial({map:t,roughness:.95,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),'sol'),b=m.onBeforeCompile;
  m.onBeforeCompile=s=>{b(s);s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>\n{vec2 e=vFw.xz-vec2(${A.x.toFixed(2)},${A.z.toFixed(2)}),f=vFw.xz-vec2(${fire.x.toFixed(2)},${fire.z.toFixed(2)});float w=sin(e.x*.7+sin(e.y*.5)*2.)*.9+sin(e.y*1.3+e.x*.4)*.7+sin(e.x*3.1)*sin(e.y*2.7)*.6;diffuseColor.a*=1.-smoothstep(${(RP-6).toFixed(1)},${(RP-1.6).toFixed(1)},length(e)+w);diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.15,.95,.8),diffuseColor.rgb,smoothstep(3.,8.,length(f)+w))*(.85+.1*w);}`)};
  const d=new T.Mesh(G,m);d.position.y=.05;d.receiveShadow=true;d.renderOrder=7;g.add(d);
  const nr=6,na=44,P2=[],C2=[],ix=[];for(let j=0;j<=nr;j++)for(let i=0;i<=na;i++){const a=i/na*TAU,t=j/nr,r=13+t*30,q=new V3(Math.sin(a)*r,0,Math.cos(a)*r).applyMatrix4(g.matrixWorld);P2.push(q.x,hAt(q.x,q.z)+.2,q.z);const k=Math.pow(1-t,1.8)*Math.min(1,t*4);C2.push(k,k*.55,k*.26);if(i<na&&j<nr){const v=j*(na+1)+i;ix.push(v,v+na+1,v+1,v+1,v+na+1,v+na+2)}}
  const H=new T.BufferGeometry();H.setAttribute('position',new T.Float32BufferAttribute(P2,3));H.setAttribute('color',new T.Float32BufferAttribute(C2,3));H.setIndex(ix);const hm=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,fog:false,toneMapped:false,side:T.DoubleSide,forceSinglePass:true,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}),hq=new T.Mesh(H,hm);hq.renderOrder=7;S.add(hq);emis.push([{set emissiveIntensity(e){hm.color.setScalar(e);hq.visible=e>.05}},0,6.5])}
 {const t=soft(3.2,128),mk=(col,a,sx,sy,X,Y,Z)=>{const m=new T.SpriteMaterial({map:t,color:col,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}),q=new T.Sprite(m);q.scale.set(sx,sy,1);q.position.set(X,Y,Z);q.renderOrder=8;g.add(q);emis.push([{set emissiveIntensity(e){m.opacity=e*a;q.visible=e>.03}},0,1])};mk(0xff7a30,.34,15,11,FX,2,FZ);mk(0xffa860,.07,46,20,0,3,0)}
 const far=new V3(A.x,A.py,A.z);return{upd(t,cam){if(far.distanceToSquared(cam)>90000)return;if(RM){TM.value=3;return}TM.value=t%2000;FK.value=.86+.1*Math.sin(t*9.1)+.07*Math.sin(t*15.7+1.3)+.05*Math.sin(t*4.3)}}}
