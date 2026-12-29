/* Usine Iveco Bus : bus électrique urbain et car interurbain (caisse courbe, passages de roue découpés, intérieur calculé derrière
   les vitres), parc de livraison avec bornes de recharge. Un dessin par modèle de bus, un pour le parc, un pour les textes.
   Repère du bâtiment : +z vers la route, la moto roule vers +x. */
import {folk} from './relais.js';
const PI=Math.PI,TAU=PI*2;
export const PARK={x:-38,z:3.4,hw:14.6,b0:11.5,b1:17.2};
export function ivecoBuild(o){const {T,LM,QL,G:g,w,asph,emis,archM,mergeGeometries}=o,V3=T.Vector3,V2=T.Vector2,M4=T.Matrix4,hi=QL>1?2:QL,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
 const mx=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new M4().compose(new V3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new V3(1,1,1)),col=new T.Color();
 /* style : [couleur, rugosité, métal, vernis, rôle] ; rôle >0 lumière, -1 teinte de livrée, -2 teinte d'accent, -3 vitre */
 const A=[0xffffff,.3,.05,1,-1],A2=[0xffffff,.3,.05,1,-2],GZ=[0x0a0e12,.05,.1,1,-3],BK=[0x101114,.4,.1,.6,0],MB=[0x191a1d,.8,0,0,0],TY=[0x101011,.9,0,0,0],AL=[0xc4c8cc,.25,.9,.4,0],GR=[0x5a5e63,.5,.5,0,0],HL=[0xf4f8ff,.1,0,1,1.3],TL=[0xd0140a,.2,0,1,.7],AM=[0xe07010,.25,0,1,.35];
 const mk=()=>{const P=[],Q=[],C=[],K=[],I=[];return{
  add(G,[c,r,m,k,e],M){if(M)G.applyMatrix4(M);const p=G.attributes.position,n=G.attributes.normal,b=P.length/3;col.set(c);for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));Q.push(n.getX(i),n.getY(i),n.getZ(i));C.push(col.r,col.g,col.b);K.push(r,m,k,e)}if(G.index)for(let i=0;i<G.index.count;i++)I.push(b+G.index.getX(i));else for(let i=0;i<p.count;i++)I.push(b+i);G.dispose()},
  box(w,h,d,x,y,z,s,rx=0,ry=0,rz=0){this.add(new T.BoxGeometry(w,h,d),s,mx(x,y,z,rx,ry,rz))},
  rod(a,b,r,s,q=6){const p=new V3(...a),d=new V3(...b).sub(p),l=d.length();this.add(new T.CylinderGeometry(r,r,l,q),s,new M4().compose(p.addScaledVector(d,.5),new T.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()),new V3(1,1,1)))},
  geo(){const G=new T.BufferGeometry(),f=(n,a,k)=>G.setAttribute(n,new T.Float32BufferAttribute(a,k));f('position',P,3);f('normal',Q,3);f('color',C,3);f('pk',K,4);G.setIndex(I);return G}}};

 const busMat=p=>{const m=new T.MeshPhysicalMaterial({vertexColors:true,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.2});m.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 pk;attribute vec3 iA,iB;varying vec4 vPk;varying vec3 vO,vC;').replace('#include <color_vertex>','#include <color_vertex>\nif(pk.w<-.5&&pk.w>-1.5)vColor.rgb*=iA;else if(pk.w<-1.5&&pk.w>-2.5)vColor.rgb*=iB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPk=pk;vO=position;{mat4 bm=modelMatrix;\n#ifdef USE_INSTANCING\nbm=modelMatrix*instanceMatrix;\n#endif\nvC=transpose(mat3(bm))*(cameraPosition-bm[3].xyz);}');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vPk;varying vec3 vO,vC;').replace('#include <map_fragment>',`#include <map_fragment>
if(vPk.w<-.5&&vPk.w>-2.5&&abs(vO.x)>.95&&vO.y<1.25){vec2 q=vec2(vO.z,vO.y-.5);if(min(length(q-vec2(${p.zr.toFixed(2)},0.)),length(q-vec2(${p.zf.toFixed(2)},0.)))<.61)discard;}`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=vPk.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vPk.y;').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat=vPk.z;')
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*max(vPk.w,0.);`+(QL?`
if(vPk.w<-2.5){ // intérieur : rayon prolongé dans la boîte de l'habitacle
 vec3 d=normalize(vO-vC)+vec3(1e-5),bx=vec3(${(p.w-.12).toFixed(2)},${p.ce.toFixed(2)},${(p.L/2-.3).toFixed(2)}),bn=vec3(-bx.x,${p.fl.toFixed(2)},-bx.z),o=clamp(vO,bn+.01,bx-.01);vec3 t3=(mix(bn,bx,step(0.,d))-o)/d;float t=min(t3.x,min(t3.y,t3.z));vec3 h=o+d*t,c;
 if(t==t3.x){float wy=smoothstep(${(p.g0+.02).toFixed(2)},${(p.g0+.06).toFixed(2)},h.y)*(1.-smoothstep(${(p.g1-.2).toFixed(2)},${(p.g1-.16).toFixed(2)},h.y))*smoothstep(.05,.09,abs(fract(h.z/1.45)-.5)*1.45-.0);c=mix(vec3(.1,.1,.11),mix(vec3(.13,.17,.09),vec3(.5,.6,.72),smoothstep(1.2,2.1,h.y+d.y*2.)),wy);}
 else if(t==t3.y)c=d.y>0.?vec3(.2)+1.3*smoothstep(.09,.05,abs(abs(h.x)-.5)):vec3(.045);else c=vec3(.09);
 float sx=sign(o.x+.001*d.x);for(int i=0;i<3;i++){float px=i==0?.86:i==1?.32:-.5;px*=sx;float u=(px-o.x)/d.x;if(u>0.&&u<t){vec3 q=o+d*u;float z=mod(q.z+20.,.82),y=q.y-${p.fl.toFixed(2)};float bk=step(y,1.12)*step(.3,y)*step(abs(z-.2-(y-.4)*.12),.055),st=step(abs(y-.42),.07)*step(.2,z)*step(z,.66),po=step(abs(z-.05),.014)*step(float(i),1.5)*step(.5,float(i))*step(1.1,y);if(q.z<bx.z-1.6&&q.z>bn.z+.6){if(bk+st>.5){c=mix(vec3(.02,.05,.14),vec3(.05,.12,.3),step(.95,y)*bk+.25*step(.5,fract(y*9.+z*7.)));t=u;break;}if(po>.5){c=vec3(.75,.5,.03);t=u;break;}}}}
 float fr=1.-pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),3.);totalEmissiveRadiance+=c*fr*.42;}`:''))};m.customProgramCacheKey=()=>'ivb'+p.k+(QL?1:0);return m};

 /* ---- caisse : contour en plan parcouru par abscisse, levé en hauteur avec dévers et arrondi de toit ---- */
 const model=p=>{const {L,w:W,rf,rr:R,bow,H,rt,ln}=p,pts=[],n=hi>1?9:5;
  pts.push([0,-L/2]);for(let i=0;i<=n;i++){const a=i/n*PI/2;pts.push([W-R+Math.sin(a)*R,-L/2+R-Math.cos(a)*R])}
  const fx=W-rf,zb=L/2-bow;for(let i=0;i<=n;i++){const a=i/n*PI/2;pts.push([fx+Math.cos(a)*rf,zb-rf+Math.sin(a)*rf])}for(let i=1;i<=5;i++){const x=fx*(1-i/5);pts.push([x,L/2-bow*(x/fx)*(x/fx)])}
  const cs=[0];for(let i=1;i<pts.length;i++)cs.push(cs[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const S=cs[cs.length-1],sB=cs[n+1],sF=cs[n+2],zB=-L/2+R,zF=zb-rf;
  const O=s=>{s=cl(s,0,S);let i=1;while(i<pts.length-1&&cs[i]<s)i++;const a=pts[i-1],b=pts[i],t=(s-cs[i-1])/(cs[i]-cs[i-1]||1),x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;let nx,nz;
   if(s<=cs[1]){nx=0;nz=-1}else if(s<sB){nx=(x-(W-R))/R;nz=(z-(-L/2+R))/R}else if(s<=sF){nx=1;nz=0}else if(s<cs[2*n+2]){nx=(x-fx)/rf;nz=(z-zF)/rf}else{nx=2*bow*x/fx/fx;nz=1}const l=Math.hypot(nx,nz)||1;return[x,z,nx/l,nz/l]};
  const zs=z=>sB+(z-zB)/(zF-zB)*(sF-sB); // abscisse d'un point du flanc
  const at=(k,s,y,of=0)=>{const [x,z,nx,nz]=O(s),e=y>H-rt?rt-Math.sqrt(Math.max(0,rt*rt-(y-H+rt)*(y-H+rt))):y<.62?(.62-y)*.18:0,q=of-e,f=sm(zF-.2,L/2,z);return[k*Math.max(0,x+nx*q),y,z+nz*q-f*ln*Math.pow(Math.max(0,y-1.05),1.35)]};
  const b=mk(),grid=(nu,nv,f,st,c=[0,1.5])=>{const P=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){P.push(...f(i/nu,j/nv));if(i<nu&&j<nv){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}
   let s=0;for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,q=ix[i+1]*3,r=ix[i+2]*3,ux=P[q]-P[a],uy=P[q+1]-P[a+1],uz=P[q+2]-P[a+2],vx=P[r]-P[a],vy=P[r+1]-P[a+1],vz=P[r+2]-P[a+2],cz=cl(P[a+2],-L/2+1.3,L/2-1.6);s+=(uy*vz-uz*vy)*(P[a]-c[0])+(uz*vx-ux*vz)*(P[a+1]-c[1])+(ux*vy-uy*vx)*(P[a+2]-cz)}
   if(s<0)for(let i=0;i<ix.length;i+=3){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(ix);G.computeVertexNormals();b.add(G,st)};
  const patch=(k,s0,s1,y0,y1,st,of=.006,nu=1,nv=1)=>{const f=(v,s)=>typeof v==='function'?v(s):v;grid(nu,nv,(u,v)=>{const s=s0+(s1-s0)*u,a=f(y0,u),c=f(y1,u);return at(k,s,a+(c-a)*v,of)},st)};
  // abscisses utiles : resserrées dans les angles
  const ss=[...cs.slice(0,n+2),...[.2,.4,.6,.8].map(t=>sB+(sF-sB)*t),...cs.slice(n+2)],ys=[.3,.62,1.05,1.6,2.2,H-rt];for(let i=1;i<=(hi>1?6:3);i++)ys.push(H-rt+rt*Math.sin(i/(hi>1?6:3)*PI/2));
  const full=[...ss.map(s=>[-1,s]).reverse(),...ss.slice(1).map(s=>[1,s])];full.push([-1,S]);
  grid(full.length-1,ys.length-1,(u,v)=>{const [k,s]=full[Math.round(u*(full.length-1))];return at(k,s,ys[Math.round(v*(ys.length-1))])},A);
  grid(full.length-1,2,(u,v)=>{const [k,s]=full[Math.round(u*(full.length-1))],q=at(k,s,H);return[q[0]*(1-v),H+.05*Math.sin(v*PI/2),q[2]+(cl(q[2],-L/2+1,L/2-1.3)-q[2])*v]},A);
  // dessous, passages de roue, roues
  b.box(W*2-.5,.5,L-.7,0,.62,-.1,MB);b.box(W*2-.12,.3,L-.7,0,.42+.05,-.12,MB);
  const q=hi>1?26:14;for(const z of[p.zr,p.zf])for(const k of[-1,1]){const c=new T.CylinderGeometry(.615,.615,.42,q,1,true,PI/2,PI).rotateZ(PI/2).rotateX(0),i=c.index.array;for(let a=0;a<i.length;a+=3){const t=i[a];i[a]=i[a+1];i[a+1]=t}const nn=c.attributes.normal;for(let a=0;a<nn.count;a++)nn.setXYZ(a,-nn.getX(a),-nn.getY(a),-nn.getZ(a));c.rotateX(-PI/2);b.add(c,MB,mx(k*(W-.215),.5,z));
   const X=k*(W-.05);b.add(new T.TorusGeometry(.405,.085,hi>1?8:5,q).rotateY(PI/2),TY,mx(X-k*.06,.49,z));b.add(new T.CylinderGeometry(.47,.47,.2,q,1,true).rotateZ(PI/2),TY,mx(X-k*.13,.49,z));b.add(new T.CylinderGeometry(.35,.35,.02,q).rotateZ(PI/2),[0x3a3d41,.45,.7,0,0],mx(X-k*.05,.49,z));
   b.add(new T.TorusGeometry(.335,.022,5,q).rotateY(PI/2),AL,mx(X-k*.01,.49,z));b.add(new T.CylinderGeometry(.13,.2,.1,12).rotateZ(-k*PI/2),AL,mx(X-k*.02,.49,z));if(hi)for(let j=0;j<10;j++){const a=j/10*TAU;b.box(.03,.035,.035,X-k*.03,.49+Math.cos(a)*.235,z+Math.sin(a)*.235,AL,a);b.box(.012,.07,.05,X-k*.037,.49+Math.cos(a+.3)*.3,z+Math.sin(a+.3)*.3,[0x0c0c0d,.9,0,0,0],a+.3)}
   patch(k,zs(z-.61),zs(z+.61),u=>.5+Math.sqrt(Math.max(0,.372-Math.pow((u-.5)*1.22,2))),u=>.52+Math.sqrt(Math.max(0,.4225-Math.pow((u-.5)*1.22,2))),BK,.006,16,1)}
  // bas de caisse, bouclier
  for(const k of[-1,1]){const sg=[[zB+.02,p.zr-.63],[p.zr+.63,p.zf-.63],[p.zf+.63,zF]];for(const [a,c] of sg){patch(k,zs(a),zs(c),.3,.4,BK,.007);const m=Math.max(1,Math.round((c-a)/1.25));for(let i=1;i<m;i++){const z=a+(c-a)*i/m;patch(k,zs(z-.006),zs(z+.006),.4,p.g0-.06,BK,.004)}patch(k,zs(a),zs(c),p.g0-.075,p.g0-.06,BK,.004)}
   for(let i=0;i<4;i++){const z=-L/2+1+i*(L-2.2)/3;if(Math.abs(z-p.zr)>.75&&Math.abs(z-p.zf)>.75)patch(k,zs(z-.07),zs(z+.07),.5,.56,AM,.012)}
   patch(k,sF,S,.3,.46,BK,.012,10,1);patch(k,0,sB,.3,.44,BK,.012,8,1);
   // accent : bande qui monte vers l'arrière et enveloppe le toit
   const e0=zs(-L/2+R+.05),e1=zs(p.ac);patch(k,e0,e1,u=>.42+Math.pow(u,2.2)*1.0*(p.g0-.55),p.g0-.09,A2,.003,14,1);patch(k,0,e0,.46,p.g0-.09,A2,.003,8,1);patch(k,e0,e1,p.g1+.04,u=>p.g1+.04+(H-.04-p.g1)*Math.sqrt(1-u),A2,.003,12,5);
   // vitrage filant, montants sérigraphiés, vantaux
   const g0=zs(-L/2+.75),g1=sF+(S-sF)*.18;patch(k,g0,g1,p.g0,p.g1,GZ,.006,10,1);const N=p.np;for(let i=0;i<=N;i++){const z=-L/2+.75+(zF-(-L/2+.75))*i/N;patch(k,zs(z-.03),zs(z+.03),p.g0,p.g1,BK,.009);if(i<N&&i%2===0){patch(k,zs(z+.03),zs(z+(zF+L/2-.75)/N-.03),p.g1-.36,p.g1-.345,BK,.009)}}
   patch(k,g0,g1,p.g0-.03,p.g0+.03,BK,.008,10,1);patch(k,g0,g1,p.g1-.05,p.g1+.03,BK,.008,10,1)}
  // portes vitrées côté trottoir (-x) : deux vantaux, joints, poignées jaunes
  for(const z of p.dr){const k=-1,h0=.38,h1=p.g1-.02,d=p.dw/2;patch(k,zs(z-d),zs(z+d),h0,h1,GZ,.012);for(const [a,c] of[[-d,-d+.06],[d-.06,d],[-.035,.035]])patch(k,zs(z+a),zs(z+c),h0,h1,BK,.016);patch(k,zs(z-d),zs(z+d),h0,h0+.09,BK,.016);patch(k,zs(z-d),zs(z+d),h1-.05,h1+.05,BK,.016);for(const e of[-.13,.13]){const q=at(k,zs(z+e),1.25,.03);b.rod([q[0]-.01,.85,q[2]],[q[0]-.01,1.75,q[2]],.014,[0xe0a818,.4,0,.5,0],5)}}
  // pare-brise enveloppant, casquette noire (girouette), calandre, optiques
  const f0=sF+(S-sF)*.1;for(const k of[-1,1]){patch(k,f0,S,p.wb,p.g1-.02,GZ,.012,12,5);patch(k,f0,S,p.g1-.04,H-.16,BK,.012,12,4);patch(k,f0-.02,f0+.07,p.g0-.1,p.g1+.02,BK,.015,3,3);patch(k,f0,S,p.wb-.05,p.wb+.02,BK,.015,12,1);
   patch(k,sF+(S-sF)*.5,S,.62,p.wb-.05,BK,.014,8,2);for(let i=0;i<4;i++)patch(k,sF+(S-sF)*.62,S,.68+i*.055,.69+i*.055,GR,.02,6,1);
   patch(k,sF+(S-sF)*.16,sF+(S-sF)*.52,.6,.84,BK,.014,8,2);patch(k,sF+(S-sF)*.18,sF+(S-sF)*.5,.79,.825,HL,.02,8,1);for(const u of[.24,.36]){const q=at(k,sF+(S-sF)*u,.69,.012);b.add(new T.SphereGeometry(.052,10,6),HL,mx(q[0],q[1],q[2]))}patch(k,sF+(S-sF)*.3,sF+(S-sF)*.44,.47,.52,HL,.018,3,1);
   // essuie-glaces, rétroviseurs en antenne
   {const a=at(k,S-.12,p.wb+.03,.035),c=at(k,S-.95,p.wb+.42,.035);b.rod(a,c,.012,BK,5)}
   {const a=at(k,sF+(S-sF)*.3,H-.3,.0),e=[k*(W+.24),H-.42,a[2]+.32];b.rod(a,e,.03,BK,7);const G=new T.SphereGeometry(1,12,8).scale(.07,.21,.1);b.add(G,BK,mx(e[0],e[1]-.26,e[2]));b.box(.13,.4,.012,e[0],e[1]-.26,e[2]-.125,[0x9ab0c0,.05,1,1,0])}
   // arrière : feux en colonne, persiennes du compartiment technique
   const sr=cs[1];patch(k,sr-.16,sr+.05,.95,1.75,BK,.012,3,1);for(let i=0;i<3;i++)patch(k,sr-.13,sr+.03,1.0+i*.25,1.2+i*.25,i===1?AM:TL,.02,3,1);patch(k,0,sr-.22,p.g0+.55,p.g1,GZ,.01,3,1);for(let i=0;i<7;i++)patch(k,0,sr-.3,.68+i*.075,.7+i*.075,BK,.008,1,1);patch(k,0,sr-.1,H-.22,H-.18,TL,.012,1,1)}
  // toit : batteries carénées, climatisation, trappes
  for(const [z,l,h] of p.pod){const w=W*2-.75,s=new T.Shape(),r=.12;s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2-.08,h-r);s.quadraticCurveTo(w/2-.1,h,w/2-.25,h);s.lineTo(-w/2+.25,h);s.quadraticCurveTo(-w/2+.1,h,-w/2+.08,h-r);const G=new T.ExtrudeGeometry(s,{depth:l-.24,bevelEnabled:true,bevelThickness:.12,bevelSize:.07,bevelSegments:2,curveSegments:4});G.translate(0,H+.0,z-l/2+.12);b.add(G,A);for(let i=0;i<Math.round(l/.6);i++)b.box(w-.5,.02,.05,0,H+h+.075,z-l/2+.4+i*.6,GR);if(hi)for(const k of[-1,1])for(let i=0;i<Math.round(l/.9);i++)b.box(.03,.12,.6,k*(w/2+.045),H+.16,z-l/2+.6+i*.9,BK)}
  // prise de recharge ouverte, à l'avant gauche
  {const s=zs(p.zf+.98);patch(1,s-.13,s+.13,.72,.98,BK,.012);const q=at(1,s,.85,.03);b.add(new T.CylinderGeometry(.06,.06,.08,10).rotateZ(PI/2),[0x2a6ad0,.4,0,.5,0],mx(...q))}
  return{geo:b.geo(),at,S,sF,p}};
 const CITY=model({k:0,L:12.1,w:1.275,rf:.5,rr:.2,bow:.2,H:3.02,rt:.24,ln:.07,zr:-2.9,zf:3.45,g0:1.08,g1:2.66,wb:.98,fl:.55,ce:2.6,np:7,ac:-.6,dr:[4.75,.55,-4.55],dw:1.25,pod:[[-1.4,5.6,.32],[3.1,2,.24]]});
 const COACH=model({k:1,L:12.6,w:1.275,rf:.62,rr:.28,bow:.26,H:3.3,rt:.3,ln:.2,zr:-3.0,zf:3.75,g0:1.5,g1:2.86,wb:1.12,fl:1.05,ce:2.8,np:6,ac:.4,dr:[5.02,-.4],dw:1.0,pod:[[.4,2.6,.22]]});

 /* ---- mise en place : [modèle, x, z, orientation, livrée, accent, texte] ; avant du bus = +z ---- */
 const LV=[[0xf2f3f1,0x1c56b0],[0x1b4f9c,0xf0f1ee],[0xc3cbd0,0x2f8f5a],[0xf2f3f1,0xd23a1c],[0x2a8a86,0xf2f3f1],[0xe9b23a,0x26292e]],list=[[CITY,-11.4,14.75,-PI/2,LV[0],3],[COACH,10.4,14.7,-PI/2,LV[1],1]];
 const YP=-.04,np=QL?6:4,PX=k=>PARK.x-10.4+k*(QL?4.15:6);for(let k=0;k<np;k++)list.push([k%2?COACH:CITY,PX(k),4.6+(k%3)*.15,0,LV[(k+3)%6],[0,2,3,1,0,2][k],YP]);
 for(const M of[CITY,COACH]){const l=list.filter(q=>q[0]===M),n=l.length,G=M.geo,a=new Float32Array(n*3),c=new Float32Array(n*3);const im=new T.InstancedMesh(G,busMat(M.p),n);l.forEach((q,i)=>{im.setMatrixAt(i,mx(q[1],.03+(q[6]||0),q[2],0,q[3]));col.set(q[4][0]).toArray(a,i*3);col.set(q[4][1]).toArray(c,i*3)});G.setAttribute('iA',new T.InstancedBufferAttribute(a,3));G.setAttribute('iB',new T.InstancedBufferAttribute(c,3));im.receiveShadow=true;im.userData.net=1;im.computeBoundingSphere();g.add(im)}
 // ombre : silhouette simple commune aux deux modèles, dessinée seulement dans la carte d'ombres
 {const b=(w,h,d,y,z=0)=>new T.BoxGeometry(w,h,d).translate(0,y,z),G=mergeGeometries([b(2.5,2.55,11.9,1.62),b(2.1,.3,11.5,3.03),b(1.7,.3,5.4,3.2,-1),...[-2.95,3.6].map(z=>b(2.4,.9,.8,.45,z))]),m=new T.InstancedMesh(G,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,depthTest:false}),list.length);list.forEach((q,i)=>m.setMatrixAt(i,mx(q[1],.03+(q[6]||0),q[2],0,q[3])));m.castShadow=true;m.userData.net=1;m.computeBoundingSphere();o.shadowOnly(o.R,m);g.add(m)}
 /* ---- textes lumineux : girouettes, marque, plaques, bornes, oriflammes ---- */
 const TXT=['12   ANNONAY GARE','7   FÉLINES','NAVETTE USINE','100 % ÉLECTRIQUE'],t=o.tex(1024,512,(x,W,H)=>{x.fillStyle='#060607';x.fillRect(0,0,W,H);x.textBaseline='middle';x.textAlign='center';x.font='800 58px "Saira Condensed",sans-serif';x.fillStyle='#ffb428';TXT.forEach((s,i)=>x.fillText(s,256,i*64+35,480));x.fillStyle='rgba(6,6,7,.35)';for(let k=0;k<512;k+=4)x.fillRect(k,0,1,256);for(let k=0;k<256;k+=4)x.fillRect(0,k,512,1);
  x.fillStyle='#e8ecf0';x.font='800 64px "Saira Condensed",sans-serif';if('letterSpacing'in x)x.letterSpacing='8px';x.fillText('IVECO BUS',256,292);if('letterSpacing'in x)x.letterSpacing='0px';x.fillStyle='#f2f1ea';x.fillRect(0,320,512,64);x.fillStyle='#1d4fa0';x.fillRect(0,320,40,64);x.fillRect(472,320,40,64);x.fillStyle='#15161a';x.font='800 54px "Saira Condensed",sans-serif';x.fillText('E-BUS 80',256,354);
  x.fillStyle='#0c1a12';x.fillRect(512,0,256,256);x.fillStyle='#39d98a';x.font='800 96px "Saira Condensed",sans-serif';x.fillText('82 %',640,70);x.fillRect(548,130,184,44);x.fillStyle='#0c1a12';x.fillRect(698,136,28,32);x.fillStyle='#c8f5dd';x.font='600 40px "Saira Condensed",sans-serif';x.fillText('150 kW',640,216);
  x.save();x.translate(896,256);x.rotate(-PI/2);x.fillStyle='#1c56b0';x.fillRect(-256,-128,512,256);x.fillStyle='#f4f5f2';x.beginPath();x.moveTo(-256,128);x.lineTo(-256,70);x.lineTo(256,-20);x.lineTo(256,40);x.lineTo(-100,128);x.fill();x.font='800 104px "Saira Condensed",sans-serif';x.fillText('IVECO BUS',0,-56,440);x.restore();
  x.fillStyle='#1c56b0';x.fillRect(0,384,768,128);x.fillStyle='#f4f5f2';x.font='800 84px "Saira Condensed",sans-serif';x.fillText('PARC DE LIVRAISON',384,452,700)}),TP=[],pl=(w,h,uv,M)=>{const G=new T.PlaneGeometry(w,h),u=G.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,(uv[0]+u.getX(i)*uv[2])/1024,1-(uv[1]+(1-u.getY(i))*uv[3])/512);TP.push(G.applyMatrix4(M))},mul=(a,b)=>new M4().multiplyMatrices(a,b);
 for(const [M,x,z,ry,,tx,yp=0] of list){const B=mx(x,.03+yp,z,0,ry),q=M.at(1,M.S,M.p.g1+.13,.0),r=M.at(1,0,.55,0),lean=-Math.atan(M.p.ln*1.35*Math.pow(1.7,.35));pl(1.75,.22,[0,tx*64,512,64],mul(B,mx(0,q[1],q[2]+.03,lean)));const e=M.at(1,M.S,.93,0);pl(.62,.1,[60,260,392,60],mul(B,mx(0,M.p.wb-.13,e[2]+.03)));pl(.52,.11,[0,320,512,64],mul(B,mx(0,.4,M.at(1,M.S,.4,0)[2]+.03)));pl(.52,.11,[0,320,512,64],mul(B,mx(0,.55,r[2]-.03,0,PI)));
  for(const k of[-1,1])pl(1.5,.19,[60,260,392,60],mul(B,mx(k*(M.p.w+.012),M.p.g1+.13,-M.p.L/2+2.1,0,k*PI/2)))}

 /* ---- parc de livraison : dalle, bordures, marquage, bornes, mâts, clôture ---- */
 const gp=new T.Group();gp.position.y=YP;g.add(gp);
 const X0=PARK.x-PARK.hw,X1=PARK.x+PARK.hw,Z0=-7.8,Z1=16.6,P=LM.mg(),C=LM.mg(),plane=(a,b,x,y,z,s)=>{const q=new T.PlaneGeometry(a,b).rotateX(-PI/2),u=q.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)*a/s,u.getY(i)*b/s);return q.translate(x,y,z)};
 {const m=new T.Mesh(plane(X1-X0,Z1-Z0,(X0+X1)/2,.03,(Z0+Z1)/2,3),new T.MeshStandardMaterial({map:asph.map,normalMap:asph.nor,color:0xb4b4b6,roughness:.95,envMapIntensity:.8}));m.receiveShadow=true;gp.add(m)}
 const LW=0xdcdad2,line=(a,b,x,z,c=LW)=>P.add(plane(a,b,x,.045,z,1),c,undefined,0);for(let k=0;k<=np;k++){const x=PX(k)-(PX(1)-PX(0))/2;line(.12,13.4,x,4.4)}line(PX(np-1)-PX(0)+(PX(1)-PX(0)),.12,(PX(0)+PX(np-1))/2,-2.3);for(let k=0;k<np;k++){line(2.2,.5,PX(k),12.2,0x2f8f5a);line(.5,.5,PX(k)-.0,13.0,0x2f8f5a)}
 for(let x=X0;x<X1-.01;x+=1)for(const z of[Z0-.08,Z1+.08])C.box(.985,.9,.16,x+.5,-.34,z,0xc9c6bc);for(let z=Z0;z<Z1-.01;z+=1)for(const x of[X0-.08,X1+.08])C.box(.16,.9,.985,x,-.34,Math.min(z+.5,Z1),0xc9c6bc);
 const DK=0x2a2e33,WH=0xe6e8e8,BL=0x1c56b0;
 // bornes de recharge à l'avant de chaque place, câble jusqu'à la prise
 for(let k=0;k<np;k++){const x=PX(k)+1.98,z=11.3;C.box(.9,.24,.7,x,.1,z,0xb8b5aa);P.box(.62,1.95,.42,x,1.2,z,WH);P.box(.66,.1,.46,x,2.2,z,BL);P.box(.5,.55,.02,x,1.65,z+.215,DK);P.box(.14,.3,.1,x+.0,1.0,z+.25,DK);for(const s of[-1,1])P.cyl(.05,.05,.95,x+s*.55,.6,z+.5,0xe0a818,8);pl(.42,.42,[512,0,256,256],mx(x,1.66+YP,z+.228));
  const q=(k%2?COACH:CITY).p,a=new V3(x-.3,1.0,z+.1),e=new V3(PX(k)+q.w+.05,.9,4.6+(k%3)*.15+q.zf+.98),c=new T.CatmullRomCurve3([a,new V3(x-.42,.35,z-.1),new V3((x+e.x)/2-.05,.08,(z+e.z)/2),new V3(e.x+.18,.45,e.z+.1),e]);P.add(new T.TubeGeometry(c,QL?16:8,.03,6),0x17181a)}
 // mâts d'éclairage à deux crosses
 const lp=LM.mg();for(const x of[X0+2.2,X1-2.2]){const z=-5.6;C.cyl(.34,.38,.6,x,.2,z,0xb8b5aa,12);P.cyl(.07,.12,9,x,4.7,z,0x8b9198,10);P.box(2.8,.08,.1,x,9.1,z,0x8b9198);for(const s of[-1,1]){P.box(.8,.1,.34,x+s*1.2,9.12,z+.1,DK);lp.box(.7,.02,.26,x+s*1.2,9.06,z+.1,0xffffff)}}
 // clôture à panneaux soudés au fond et sur le côté
 {const f=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.round(l/2.5),a=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;P.box(.07,2.1,.07,x,1.05,z,0x2f3a35);if(i<n){const cx=x+(x1-x0)/n/2,cz=z+(z1-z0)/n/2;for(const y of[.15,.75,1.35,1.95])P.box(2.45,.025,.025,cx,y,cz,0x34433c,a);if(QL)for(let j=0;j<16;j++){const u=(j+.5)/16;P.box(.014,1.9,.014,x+(x1-x0)/n*u,1.05,z+(z1-z0)/n*u,0x34433c)}}}};f(X0+.3,Z0+.4,X1-.3,Z0+.4);f(X0+.3,Z0+.4,X0+.3,9)}
 // oriflammes, panneau d'entrée, bacs
 for(const x of[X1-1.0,X0+1.2]){const z=15.4;C.box(.8,.3,.8,x,.12,z,0x9a978d);P.cyl(.035,.05,6.2,x-.42,3.2,z,0xc4c8cc,8);P.box(.9,.05,.04,x,6.2,z,0xc4c8cc);for(const s of[1,-1])pl(.82,3.2,[768,0,256,512],mx(x+.02,4.5+YP,z+s*.012,0,s>0?0:PI))}
 {const x=X0+7.2,z=15.5;P.box(5.4,.95,.16,x,1.05,z,DK);for(const s of[-1,1])P.box(.16,1.5,.2,x+s*2.72,.75,z,0x8b9198);P.box(5.6,.07,.24,x,1.56,z,0x8b9198);pl(5.2,.84,[0,384,768,128],mx(x,1.05+YP,z+.09));C.box(5.9,.42,.8,x,.16,z,0xb8b5aa)}
 // équipe : livraison d'un bus, technicien à la borne
 {let s0=31;const rr=()=>(s0=(s0*16807)%2147483647)/2147483647,f=folk({T,LM},P,rr);f(PX(1)+2.05,13.1,2.9,0xd8781c);f(PX(3)+.4,13.6,-2.4,0x2c4a78);f(PX(3)+1.3,14.0,-1.2,0xd6d2c6);f(PX(5<np?5:3)-1.9,12.6,.6,0xd8781c);f(-3.6,14.4,1.2,0x2c4a78,0,-YP);f(-2.7,13.7,-1.4,0xd8781c,0,-YP)}
 P.build(archM,gp);C.build(archM,gp);lp.build(o.lampM,gp,false,false);
 const tm=new T.MeshBasicMaterial({map:t}),q=new T.Mesh(mergeGeometries(TP),tm);q.userData.net=1;g.add(q);emis.push([{set emissiveIntensity(e){tm.color.setScalar(e)}},.95,.7]);
}
