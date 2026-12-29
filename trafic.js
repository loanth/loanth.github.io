/* Circulation en face : berline, SUV, break, petite voiture ancienne, van, camion, motards qui saluent.
   Carrosseries en sections lissées ; tout un véhicule = un seul dessin (réglages de matière et roues dans les sommets). */
const PI=Math.PI,TAU=PI*2;
export function traficBuild(o){const {T,S,QL,MOB,SP,TG,N,L,W,emis,dot}=o,V3=T.Vector3,hi=QL>1?1:0,g=new T.Group();g.userData.loin=1;S.add(g);
 const LIT={value:.8},mx=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new T.Matrix4().compose(new V3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new V3(sx,sy,sz)),col=new T.Color();
 /* ---- matière unique : rugosité, métal, vernis, lumière par sommet ; roues tournées dans le shader ---- */
 const mat=()=>{const m=new T.MeshPhysicalMaterial({vertexColors:true,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.25}),a={value:0};m.userData.a=a;m.onBeforeCompile=s=>{s.uniforms.uA=a;s.uniforms.uL=LIT;
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 pk;attribute vec3 wc;varying vec4 vPk;uniform float uA;vec3 rW(vec3 p){float c=cos(uA),k=sin(uA);return vec3(p.x,p.y*c-p.z*k,p.y*k+p.z*c);}').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nif(wc.z>.5)objectNormal=rW(objectNormal);').replace('#include <begin_vertex>','#include <begin_vertex>\nvPk=pk;if(wc.z>.5){vec3 q=vec3(0.,wc.xy);transformed=rW(transformed-q)+q;}');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vPk;uniform float uL;').replace('#include <roughnessmap_fragment>','float roughnessFactor=vPk.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vPk.y;').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat=vPk.z;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*vPk.w*uL;')};m.customProgramCacheKey=()=>'traf1';return m};
 const mk=()=>{const P=[],Q=[],C=[],K=[],R=[],I=[];return{
  add(G,[c,r=.5,m=0,k=0,e=0],M,wh){if(M)G.applyMatrix4(M);const p=G.attributes.position,n=G.attributes.normal,b=P.length/3;col.set(c);for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));Q.push(n.getX(i),n.getY(i),n.getZ(i));C.push(col.r,col.g,col.b);K.push(r,m,k,e);wh?R.push(wh[0],wh[1],1):R.push(0,0,0)}if(G.index)for(let i=0;i<G.index.count;i++)I.push(b+G.index.getX(i));else for(let i=0;i<p.count;i++)I.push(b+i);G.dispose()},
  box(w,h,d,x,y,z,s,rx=0,ry=0,rz=0,B){const m=mx(x,y,z,rx,ry,rz);this.add(new T.BoxGeometry(w,h,d),s,B?B.clone().multiply(m):m)},
  ell(a,b,c,x,y,z,s,B,q=12){const m=mx(x,y,z);this.add(new T.SphereGeometry(1,hi?q:8,hi?9:6).scale(a,b,c),s,B?B.clone().multiply(m):m)},
  rod(a,b,r,s,r2=r,q=7,B){const p=new V3(...a),e=new V3(...b),d=e.clone().sub(p),l=d.length(),m=new T.Matrix4().compose(p.addScaledVector(d,.5),new T.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()),new V3(1,1,1));this.add(new T.CylinderGeometry(r2,r,l,q),s,B?B.clone().multiply(m):m)},
  mesh(){const G=new T.BufferGeometry(),f=(n,a,k)=>G.setAttribute(n,new T.Float32BufferAttribute(a,k));f('position',P,3);f('normal',Q,3);f('color',C,3);f('pk',K,4);f('wc',R,3);G.setIndex(I);const m=new T.Mesh(G,mat());m.castShadow=true;m.receiveShadow=true;m.visible=false;m.userData.net=1;g.add(m);return m}}};
 const GL=[0x0b0f13,.06,.15,1],BK=[0x16171a,.72,0,0],TY=[0x0e0e0f,.88,0,0],AL=[0xb9bdc2,.28,.9,.4],CH=[0xe2e5e8,.12,1,.5],HL=[0xf2f6ff,.15,0,1,1],TL=[0xc4120a,.25,0,1,.55],AM=[0xd86a10,.3,0,1,.12],PL=[0xeeeee6,.5,0,0,.12],GR=[0x6e7278,.45,.6,0];
 const grid=(nu,nv,f,want=1)=>{const p=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){p.push(...f(i/nu,j/nv));if(i<nu&&j<nv){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(ix);
  // sens des faces : vers l'extérieur (loin de l'axe du véhicule)
  let s=0;const c=want.length?want:[0,.8,0];for(let i=0;i<ix.length;i+=3){const [a,b,d]=[ix[i]*3,ix[i+1]*3,ix[i+2]*3],ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[d]-p[a],vy=p[d+1]-p[a+1],vz=p[d+2]-p[a+2];s+=(uy*vz-uz*vy)*(p[a]-c[0])+(uz*vx-ux*vz)*(p[a+1]-c[1])+(ux*vy-uy*vx)*(p[a+2]-c[2])*.35}
  if(s<0)for(let i=0;i<ix.length;i+=3){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}G.setIndex(ix);G.computeVertexNormals();return G};
 const SEC=[[.86,0,0],[.95,.05,0],[.985,.22,0],[1,.48,0],[.99,.72,0],[.965,.88,0],[.915,.965,0],[.82,1,.12],[.5,1,.72],[0,1,1]];
 /* caisse : stations [z, demi-largeur, bas, haut, bombé] */
 const loft=(m,st,s)=>{const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),n=st.length-1,z0=st[0][0],z1=st[n][0];
  const S_=z=>{let i=0;while(i<n-1&&st[i+1][0]<z)i++;const a=st[Math.max(0,i-1)],b=st[i],c=st[i+1],d=st[Math.min(n,i+2)],t=Math.min(1,Math.max(0,(z-b[0])/(c[0]-b[0]||1)));return[1,2,3,4].map(k=>{const lo=Math.min(b[k],c[k]),h=Math.max(b[k],c[k]);return Math.min(h+.02,Math.max(lo-.02,cr(a[k],b[k],c[k],d[k],t)))})};
  const at=(z,q,of=0)=>{const [w,yb,yt,cw]=S_(z),a=Math.abs(q)*(SEC.length-1),j=Math.min(SEC.length-2,a|0),f=a-j,A=SEC[j],B=SEC[j+1],x=(A[0]+(B[0]-A[0])*f)*w,y=yb+(A[1]+(B[1]-A[1])*f)*(yt-yb)+(A[2]+(B[2]-A[2])*f)*cw,sx=q<0?-1:1,top=Math.min(1,Math.max(0,(a-5)/2));return[sx*(x+of*(1-top)),y+of*top,z]};
  const nz=hi?34:18,nq=hi?36:18;m.add(grid(nq,nz,(u,v)=>at(z0+(z1-z0)*(.5-.5*Math.cos(v*PI)),u<.5?-u*2:2-u*2)),s);
  for(const z of[z0,z1]){const p=[],ix=[];const [w,yb,yt]=S_(z);p.push(0,(yb+yt)/2,z);for(let i=0;i<=nq;i++){const q=i/nq*2-1;p.push(...at(z,q>0?1-q:-(1+q)))}for(let i=1;i<=nq;i++)z===z1?ix.push(0,i,i+1):ix.push(0,i+1,i);const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(ix);G.computeVertexNormals();if((G.attributes.normal.getZ(0)>0)!==(z===z1)){for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}G.setIndex(ix);G.computeVertexNormals()}m.add(G,s)}
  /* morceau de surface repeint, décollé de quelques millimètres */
  const patch=(za,zb,q0,q1,s2,of=.007,nu=6,nv=6)=>m.add(grid(nu,nv,(u,v)=>at(typeof za==='function'?za(u)+(zb(u)-za(u))*v:za+(zb-za)*v,q0+(q1-q0)*u,of)),s2);
  const seam=(z,q0=.12,q1=.62)=>{for(const k of[-1,1])patch(z-.006,z+.006,k*q0,k*q1,BK,.012,8,1)};return{at,patch,seam,S_}};
 const wheel=(m,x,y,z,r,w,al=AL,n=5,sty=0)=>{const wh=[y,z],q=hi?22:14,s=Math.sign(x);
  m.add(new T.TorusGeometry(r-.055,.06,hi?8:5,q),TY,mx(x-s*w*.3,y,z,0,PI/2,0,1,1,1),wh);m.add(new T.CylinderGeometry(r-.03,r-.03,w,q,1,true),TY,mx(x-s*w/2,y,z,0,0,PI/2),wh);m.add(new T.CylinderGeometry(r*.7,r*.7,.02,q),[0x1b1c1f,.6,.3],mx(x-s*.06,y,z,0,0,PI/2),wh);m.add(new T.TorusGeometry(r*.69,.018,5,q),al,mx(x-s*.005,y,z,0,PI/2,0),wh);
  if(sty)m.add(new T.SphereGeometry(r*.6,14,6,0,TAU,0,PI/2).scale(1,.22,1),al,mx(x-s*.03,y,z,0,0,-s*PI/2),wh);else for(let k=0;k<n;k++){const a=k/n*TAU;m.add(new T.BoxGeometry(.03,r*.66,r*.17),al,mx(x-s*.02,y+Math.cos(a)*r*.35,z+Math.sin(a)*r*.35,a),wh)}m.add(new T.CylinderGeometry(r*.16,r*.16,.04,8),al,mx(x-s*.01,y,z,0,0,PI/2),wh)};
 const arch=(m,x,y,z,r,s)=>{const k=Math.sign(x);m.add(new T.CylinderGeometry(r,r,.12,hi?26:16),[0x08080a,.95],mx(x-k*.055,y,z,0,0,PI/2));m.add(new T.TorusGeometry(r,.022,6,hi?24:14,PI*1.12),s,mx(x-k*.004,y,z,0,PI/2,0).multiply(mx(0,0,0,0,0,-PI*.06)))};
 /* habitacle vitré, pavillon et montants */
 const se=v=>Math.sign(v)*Math.pow(Math.abs(v),.36),cabin=(m,p,s,{pil=[],bars=0}={})=>{const f=(a,t,of=0)=>{const w=p.wb+(p.wr-p.wb)*t,e=t*t*(3-2*t)*.5+t*.5,z0=p.zb[0]+(p.zr[0]-p.zb[0])*e,z1=p.zb[1]+(p.zr[1]-p.zb[1])*e;return[se(Math.sin(a))*(w+of),p.yb+(p.yr-p.yb)*t,(z0+z1)/2+se(Math.cos(a))*((z1-z0)/2+of)]},c=[0,p.yb,(p.zb[0]+p.zb[1])/2];
  m.add(grid(hi?56:32,5,(u,t)=>f(u*TAU,t),c),GL);
  m.add(grid(hi?48:28,6,(u,v)=>{const a=u*TAU;if(v<.34)return f(a,.93+.07*v/.34,.012);const k=(v-.34)/.66,q=f(a,1,.012),cz=(p.zr[0]+p.zr[1])/2;return[q[0]*(1-k),p.yr+.055*Math.sin(k*PI/2),cz+(q[2]-cz)*(1-k)]},c),s);
  for(const k of[1,-1]){m.add(grid(3,5,(u,t)=>f(k*(.62+u*.3),t,.012),c),s);m.add(grid(3,5,(u,t)=>f(k*(PI-.62-u*.36),t,.012),c),s);
   for(const z of pil)m.add(grid(1,5,(u,t)=>[k*(p.wb+(p.wr-p.wb)*t+.014),p.yb+(p.yr-p.yb)*t*.97,z+(u-.5)*.09],[0,p.yb,z]),BK);
   m.add(grid(10,1,(u,v)=>{const z=p.zb[0]+.35+(p.zb[1]-p.zb[0]-.75)*u;return[k*(p.wb+.012),p.yb+.05+v*.03,z]},[0,p.yb,0]),CH);
   if(bars)m.rod([k*(p.wr-.08),p.yr+.09,p.zr[0]+.15],[k*(p.wr-.08),p.yr+.09,p.zr[1]-.1],.018,AL)}
  // essuie-glaces, antenne
  for(const x of[-.35,.25])m.rod([x,p.yb+.06,p.zb[1]-.02],[x+.42,p.yb+.12,p.zb[1]-.06],.008,BK,.008,4);m.box(.05,.06,.14,0,p.yr+.08,p.zr[0]+.12,s,.3)};
 const front=(m,z,y,w,{gy=.0,lamp=1,gw=.62,gh=.13}={})=>{for(const k of[-1,1])if(lamp){m.ell(.2,.075,.13,k*(w-.2),y,z-.09,[0x0c0d10,.1,.2,1]);m.ell(.14,.052,.12,k*(w-.22),y,z-.055,HL);m.box(.24,.014,.05,k*(w-.23),y-.075,z-.02,HL,0,k*.35)}
  m.box(gw*2,gh,.05,0,y-.01+gy,z,BK);for(let i=0;i<4;i++)m.box(gw*2-.04,.012,.06,0,y-.05+gy+i*gh/4,z+.004,CH);m.box(w*1.35,.15,.06,0,y-.33,z+.01,BK);m.box(.52,.11,.02,0,y-.2,z+.05,PL);m.ell(.05,.05,.02,0,y+.02+gy,z+.03,CH)};
 const rear=(m,z,y,w,s)=>{for(const k of[-1,1]){m.ell(.2,.09,.1,k*(w-.17),y,z+.07,TL);m.ell(.07,.04,.1,k*(w-.26),y-.09,z+.05,AM)}m.box(w*1.2,.025,.03,0,y+.01,z,TL);m.box(.52,.11,.02,0,y-.17,z-.02,PL);m.box(w*1.5,.16,.08,0,y-.5,z+.01,BK);m.rod([-w*.55,y-.55,z+.1],[-w*.55,y-.55,z-.05],.035,CH)};
 const mirrors=(m,x,y,z,s)=>{for(const k of[-1,1]){m.ell(.075,.085,.11,k*(x+.13),y,z,s);m.box(.1,.03,.05,k*(x+.04),y-.05,z,BK);m.box(.11,.12,.01,k*(x+.13),y,z-.09,CH)}};
 const V=[],add=(m,len,wide,wr,fr)=>{const me=m.mesh();V.push({m:me,len,wide,wr,fr,a:me.material.userData.a,on:0,s:0,v:0,lat:-2.6,h:0})};

 const saloon=({c,w=.89,h=0,L2=2.08,est=0,suv=0,cl=0})=>{const m=mk(),P=[c,.3,.45,1],y=.02+h,R=suv?.37:.33,za=1.3,zr=-1.32;
  const b=loft(m,cl?[[-1.95,.5,.34,.62,.02],[-1.8,.72,.28,.78,.05],[-1.25,.8,.24,.93,.1],[-.5,.82,.22,.98,.05],[.6,.82,.22,.97,.05],[1.1,.8,.24,.9,.09],[1.6,.72,.28,.76,.08],[1.86,.5,.34,.58,.02]]:[[-L2,w*.8,.36+y,.8+y,.01],[-L2+.1,w*.95,.3+y,.94+y,.02],[-1.45,w,.22+y,1.0+y,.03],[-.4,w,.2+y,.99+y,.03],[.75,w,.2+y,.96+y,.04],[1.3,w,.22+y,.89+y,.06],[1.8,w*.96,.26+y,.79+y,.05],[L2-.02,w*.86,.32+y,.68+y,.02],[L2+.05,w*.74,.38+y,.6+y,.01]],P);
  cabin(m,cl?{yb:.93,yr:1.42,wb:.72,wr:.5,zb:[-1.42,.88],zr:[-.72,.3]}:{yb:.95+y,yr:(suv?1.55:1.42)+y,wb:w*.92,wr:w*.7,zb:[est?-1.98:-1.86,1.18],zr:[est?-1.72:-1.2,.28]},P,{pil:cl?[-.2]:est||suv?[-.32,-1.18]:[-.3],bars:est||suv});
  const wx=cl?.8:w-.0;for(const k of[-1,1])for(const z of[zr,za]){arch(m,k*(wx+.012),R+.02,z,R+.055,suv?BK:P);wheel(m,k*(wx+.02),R,z,R,.2,cl?CH:suv?GR:AL,suv?6:5,cl)}
  for(const z of cl?[-.42,.62]:[-1.0+.12,-.28,.74])b.seam(z);for(const k of[-1,1])for(const z of cl?[-.25]:[-.72,.16]){const q=b.at(z,k*.5,.012);m.box(.02,.025,.16,q[0],q[1]+.08,z,cl?CH:P)}
  if(suv)for(const k of[-1,1])b.patch(-L2+.15,L2-.15,k*.02,k*.27,BK,.006,3,12);else if(!cl)for(const k of[-1,1])b.patch(-1,1,k*.02,k*.13,BK,.006,2,6);
  if(cl){for(const z of[-1.92,1.86]){const e=Math.sign(z);m.rod([-.72,.46,z],[.72,.46,z],.045,CH);for(const x of[-.35,.35])m.rod([x,.38,z+e*.03],[x,.62,z+e*.03],.025,CH)}for(const k of[-1,1]){m.ell(.13,.13,.13,k*.55,.68,1.7,CH);m.ell(.105,.105,.05,k*.55,.68,1.8,HL);m.ell(.06,.09,.05,k*.58,.7,-1.82,TL)}for(let i=0;i<5;i++)m.box(.5,.012,.02,0,.52+i*.03,1.87,CH);m.box(.42,.1,.02,0,.34,1.92,PL);m.box(.42,.1,.02,0,.56,-1.97,PL);b.patch(-1.7,1.6,-.04,.04,[0xf0ead8,.35,0,1],.004,2,10);mirrors(m,.72,1.0,.72,CH)}
  else{front(m,L2+.05,.62+y,w,{gh:suv?.2:.12});rear(m,-L2-.01,.82+y,w,P);mirrors(m,w*.92,1.0+y,.78,P);b.patch(1.02,L2-.35,-.93,-.924,BK,.012,1,10);b.patch(1.02,L2-.35,.924,.93,BK,.012,1,10)}
  // conducteur
  for(const k of[-1])m.ell(.1,.13,.11,-.34*(k),1.2+(cl?0:y),.02,[0x3a2a22,.8]);
  add(m,4.2,cl?.8:w,R,cl?[[.55,.68,1.85],[-.55,.68,1.85]]:[[w-.22,.62+y,L2+.05],[.22-w,.62+y,L2+.05]])};
 saloon({c:0x1c4f8e});saloon({c:0xa9adb2,h:.12,suv:1,w:.93,L2:2.2});saloon({c:0x9b1b16,est:1,L2:2.2});saloon({c:0x8fc0b4,cl:1});
 /* van blanc d'artisan */
 {const m=mk(),P=[0xe9e9e6,.35,.1,1],b=loft(m,[[-2.85,.92,.4,2.3,.03],[-2.78,.97,.36,2.4,.05],[-1.5,.99,.32,2.46,.06],[.6,.99,.32,2.46,.06],[1.15,.98,.32,2.4,.06],[1.55,.97,.32,1.95,.05],[1.95,.96,.32,1.32,.05],[2.45,.93,.34,1.08,.06],[2.72,.84,.38,.86,.03],[2.8,.72,.42,.72,.01]],P);
  b.patch(1.2,1.9,-1,-.72,GL,.035,10,14);b.patch(1.2,1.9,.72,1,GL,.035,10,14);for(const k of[-1,1]){b.patch(u=>.42,u=>1.62-u*.42,k*.5,k*.63,GL,.028,4,10);for(const z of[.34,-1.15,-2.62])b.seam(z,.06,.66);b.patch(-1.1,.3,k*.36,k*.372,BK,.006,1,6);b.patch(-2.7,2.3,k*.01,k*.14,BK,.006,2,10);for(const z of[-1.75,1.75]){arch(m,k*1.0,.37,z,.42,BK);wheel(m,k*1.01,.35,z,.35,.22,GR,6)}m.box(.06,.34,.2,k*1.2,1.42,1.42,BK);m.box(.16,.04,.05,k*1.08,1.35,1.42,BK);m.box(.05,.5,.13,k*.9,1.2,-2.84,TL);
   for(const e of[-.5,.4])m.box(.06,.05,2.2,k*.72,2.58,-.6+e*0,AL)}
  front(m,2.8,.82,.9,{gw:.4,gh:.16});m.box(.52,.11,.02,0,.72,-2.88,PL);m.box(1.7,.18,.12,0,.42,-2.86,BK);m.box(.012,1.75,.012,0,1.4,-2.87,BK);for(const x of[-.44,.44])m.box(.6,.55,.015,x,1.85,-2.865,GL);for(const z of[-1.7,-.6,.4])m.box(1.5,.04,.05,0,2.6,z,AL);m.rod([-.3,2.68,-2],[-.3,2.68,.7],.05,[0x8a5a30,.7]);m.rod([-.12,2.68,-1.9],[-.12,2.68,.6],.05,[0xb0b4b8,.4,.6]);
  add(m,5.7,1,.35,[[.68,.82,2.8],[-.68,.82,2.8]])}
 /* camion porteur bâché */
 {const m=mk(),P=[0xb5281c,.32,.2,1],b=loft(m,[[2.35,1.2,.75,3.0,.04],[2.5,1.23,.7,3.15,.1],[3.3,1.24,.62,3.2,.12],[3.95,1.23,.6,3.02,.1],[4.18,1.19,.6,2.5,.05],[4.3,1.15,.58,1.5,.03],[4.33,1.1,.56,1.0,.01]],P);
  m.add(grid(10,6,(u,v)=>{const q=(u*2-1);return[q*1.08,1.72+v*.98,4.335-v*v*.16-q*q*.05]},[0,2,3]),GL);m.box(2.1,.09,.3,0,2.86,4.2,BK,.35);m.box(1.7,.62,.05,0,1.22,4.32,BK);for(let i=0;i<5;i++)m.box(1.64,.03,.06,0,1.0+i*.11,4.34,GR);m.box(2.4,.42,.26,0,.62,4.26,[0xc9cbce,.5,.1,.3]);m.box(.52,.11,.02,0,.6,4.4,PL);
  for(const k of[-1,1]){b.patch(u=>2.95,u=>3.92-u*.12,k*.5,k*.63,GL,.012,4,6);b.seam(2.82,.08,.66);m.ell(.2,.1,.08,k*.86,.72,4.36,HL);m.box(.14,.62,.2,k*1.42,2.35,4.02,BK);m.box(.3,.05,.05,k*1.3,2.68,4.02,BK);m.box(.06,.45,.5,k*1.2,.72,2.75,GR);m.box(.05,.03,.5,k*1.24,1.0,2.75,AL);arch(m,k*1.24,.55,3.35,.6,BK);wheel(m,k*1.24,.5,3.35,.5,.3,GR,8);wheel(m,k*1.24,.5,-2.6,.5,.5,GR,8);arch(m,k*1.235,.58,-2.6,.62,BK);
   m.rod([k*1.1,.95,2.2],[k*1.1,.95,-4.4],.09,BK,.09,4);m.box(.05,.5,3.6,k*1.2,.68,-.1,GR);m.box(.7,.55,1.1,k*.85,.75,1.3,[0xb9bdc2,.3,.8]);m.box(.36,.18,.06,k*.92,.85,-4.52,TL);m.box(.09,.09,.04,k*1.2,3.62,-4.5,TL);m.box(.12,.05,.05,k*1.0,3.32,4.05,HL)}
  // caisse bâchée : plis entre les sangles, montants alu
  for(const k of[-1,1])m.add(grid(hi?60:30,5,(u,v)=>{const z=-4.45+u*6.65,t=Math.abs(Math.sin(u*PI*11));return[k*(1.24+.018*t*Math.sin(v*PI)),1.15+v*2.42,z]},[0,2,-1]),[0x24476b,.62,0,.2]);
  m.box(2.46,.06,6.7,0,3.6,-1.12,[0xd8d9da,.6]);m.box(2.5,.2,6.7,0,1.05,-1.12,GR);for(const k of[-1,1]){m.box(.06,.12,6.72,k*1.25,3.58,-1.12,AL);for(let i=0;i<12;i++)m.box(.012,2.3,.05,k*1.272,2.3,-4.45+i*.605,[0xe0a020,.7]);for(const z of[-4.45,2.2])m.box(.1,2.5,.1,k*1.22,2.35,z,AL)}
  m.box(2.44,2.45,.05,0,2.35,-4.47,[0xd8d9da,.5]);m.box(.03,2.4,.03,0,2.35,-4.51,BK);for(const x of[-.8,-.35,.35,.8])m.rod([x,1.2,-4.53],[x,3.5,-4.53],.018,CH,.018,5);m.box(2.44,2.4,.05,0,2.35,2.22,[0xd8d9da,.5]);m.box(2.3,.14,.1,0,.5,-4.5,BK);m.box(.52,.11,.02,0,.62,-4.56,PL);
  m.rod([-.95,.9,2.28],[-.95,3.3,2.28],.06,CH);add(m,8.9,1.25,.5,[[.86,.72,4.36],[-.86,.72,4.36]])}
 /* deux motards de front décalé, main gauche tendue : le salut */
 {const m=mk(),bike=(B,c,jk,k)=>{const P=[c,.25,.45,1],K=[0x17181b,.5,.4,.3],r=.31,b=(...a)=>m.rod(a[0],a[1],a[2],a[3],a[4]??a[2],a[5]??7,B),e=(...a)=>m.ell(a[0],a[1],a[2],a[3],a[4],a[5],a[6],B,12),off=new V3().setFromMatrixPosition(B);
   for(const z of[-.7,.72]){const wh=[r,z+off.z],w=mx(0,r,z,0,PI/2,0);m.add(new T.TorusGeometry(r-.065,.068,hi?9:6,hi?24:14),TY,B.clone().multiply(w),wh);m.add(new T.TorusGeometry(r-.12,.018,5,hi?20:12),k?[0xb98a2e,.3,.9]:AL,B.clone().multiply(w),wh);for(let i=0;i<5;i++)m.add(new T.BoxGeometry(.03,.36,.03),K,B.clone().multiply(mx(0,r,z,i*PI/5)),wh);m.add(new T.CylinderGeometry(.11,.11,.012,14),AL,B.clone().multiply(mx(.07,r,z,0,0,PI/2)),wh)}
   for(const s of[-1,1]){b([s*.1,r,.72],[s*.09,.95,.46],.028,AL);b([s*.09,r,-.7],[s*.09,.46,-.12],.03,K);b([s*.1,.45,-.05],[s*.06,.84,.4],.024,P);e(.045,.17,.3,s*.17,.72,.32,P);b([s*.08,1.02,.4],[s*.33,1.04,.28],.015,K);b([s*.27,1.02,.32],[s*.33,1.22,.36],.007,K);e(.075,.05,.02,s*.34,1.24,.36,K)}
   e(.17,.17,.3,0,.86,.14,P);e(.13,.07,.36,0,.79,-.36,[0x121214,.8]);e(.08,.07,.22,0,.9,-.72,P);e(.17,.2,.2,0,.95,.55,P);e(.12,.075,.05,0,.9,.72,HL);e(.13,.16,.03,0,1.14,.5,[0x20252b,.08,.1,1]);m.box(.3,.34,.4,0,.46,.08,[0x33353a,.45,.7,.2],0,0,0,B);b([.13,.36,.2],[.17,.34,-.3],.03,[0x8a6a4a,.35,.9]);b([.17,.34,-.3],[.2,.44,-.78],.055,AL,.06);m.box(.14,.05,.04,0,.84,-.95,TL,0,0,0,B);m.box(.19,.15,.01,0,.62,-.98,PL,.3,0,0,B);
   // pilote
   const J=[jk,.55,0,.15],N_=[0x15161a,.6,0,.1],G=[0x0c0c0e,.6];e(.19,.29,.15,0,1.2,-.1,J);e(.17,.14,.17,0,.94,-.24,N_);for(const s of[-1,1]){b([s*.12,.93,-.22],[s*.24,.8,.2],.085,N_,.07);b([s*.24,.8,.2],[s*.2,.42,-.1],.065,N_,.055);e(.055,.05,.14,s*.21,.37,-.04,G);e(.08,.08,.08,s*.19,1.4,-.05,J)}
   b([-.2,1.4,-.05],[-.31,1.18,.12],.06,J);b([-.31,1.18,.12],[-.31,1.06,.3],.05,J);e(.05,.045,.07,-.31,1.05,.31,G);
   b([.2,1.4,-.05],[.44,1.22,.0],.06,J);b([.44,1.22,0],[.66,1.06,.1],.05,J);e(.05,.05,.05,.69,1.04,.11,G);for(const q of[-.03,.03])b([.71,1.03,.11+q],[.8,.97,.13+q*2],.013,G);
   e(.135,.15,.165,0,1.6,.02,k?[0xe6e6e4,.2,0,1]:[c,.2,.1,1]);e(.115,.06,.1,0,1.6,.1,[0x0a0c10,.05,.3,1])};
  bike(mx(-.35,0,1.6),0x1d6a3a,0x202226,0);bike(mx(.55,0,-1.9),0xd06a12,0x3a2a22,1);add(m,5.5,.9,.31,[[-.35,.9,2.35],[.55,.9,-1.15]])}

 /* ---- halos de phares et nappes de lumière ---- */
 const hp=new Float32Array(V.length*6).fill(-999),hG=new T.BufferGeometry();hG.setAttribute('position',new T.BufferAttribute(hp,3).setUsage(T.DynamicDrawUsage));const hM=new T.PointsMaterial({size:1.7,map:dot,color:0xdfe8ff,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}),hP=new T.Points(hG,hM);hP.frustumCulled=false;hP.renderOrder=8;g.add(hP);
 const pG=new T.PlaneGeometry(4.6,15,1,4).rotateX(-PI/2).translate(0,.06,9.5),pM=new T.MeshBasicMaterial({map:dot,color:0xbfcfff,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6});const sG=new T.PlaneGeometry(1,1).rotateX(-PI/2).translate(0,.035,0),sM=new T.MeshBasicMaterial({map:dot,color:0,transparent:true,depthWrite:false,opacity:.95,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6});let NT=0;for(const v of V){v.pool=new T.Mesh(pG,pM);v.pool.position.z=v.len/2-2;v.pool.visible=false;v.pool.renderOrder=8;v.m.add(v.pool);
  // ombre de contact sous la caisse
  const q=new T.Mesh(sG,sM);q.scale.set(v.wide*2.7,1,v.len*1.2);q.renderOrder=7;v.m.add(q)}
 emis.push([{set emissiveIntensity(e){NT=e;LIT.value=1.1+e*5;hM.opacity=.12+.88*e;pM.opacity=.34*e}},0,1]);
 /* ---- conduite ---- */
 const M_=QL>1?4:QL?3:2,sMax=L-60,a_=new V3(),t_=new V3(),s_=new V3(),ds=L/N;let gap=90,bag=[],TR=null;
 const put=(v,dt)=>{const f=Math.min(N-1.001,Math.max(0,v.s/ds)),i=f|0,k=f-i;a_.copy(SP[i]).lerp(SP[i+1],k);t_.copy(TG[i]).lerp(TG[Math.min(N,i+1)]||TG[i],k).normalize();s_.set(-t_.z,0,t_.x).normalize();const m=v.m;m.position.copy(a_).addScaledVector(s_,v.lat);m.position.y+=.012;m.rotation.order='YXZ';m.rotation.set(Math.asin(Math.max(-1,Math.min(1,t_.y))),Math.atan2(-t_.x,-t_.z)+v.h,0)};
 TR={V,on:true,
  upd(dt,t,s,lane,ok,o2){if(!ok){if(TR.on){TR.on=false;g.visible=false;for(const v of V)v.on=0,v.m.visible=false}return}if(!TR.on){TR.on=true;g.visible=true}
   let far=s,n=0;for(let i=0;i<V.length;i++){const v=V[i];if(v.on){v.s-=v.v*dt;const d=v.s-s;if(d<-95||d>440||v.s<4){v.on=0;v.m.visible=v.pool.visible=false}else{n++;far=Math.max(far,v.s);
      // la moto occupe la voie d'en face : le véhicule prévient puis s'écarte
      const near=d>-6&&d<85,sw=near&&lane<.1,tg=sw?2.75:near&&lane<1?-3.35:-2.65-(v.wide>1.1?.15:0),pl=v.lat;v.lat+=(tg-v.lat)*Math.min(1,dt*(sw?2.4:1.2));v.h+=(Math.max(-.16,Math.min(.16,(v.lat-pl)/Math.max(dt,.001)/v.v))-v.h)*Math.min(1,dt*6);if(sw&&!v.hk){v.hk=1;o2&&o2.honk(d)}if(!near)v.hk=0;v.v+=((sw?v.v0*.6:v.v0)-v.v)*Math.min(1,dt*1.5);
      if(v.d0>0&&d<=0&&o2)o2.pass(v);v.d0=d;v.a.value=(v.a.value+v.v*dt/v.wr)%TAU;put(v,dt);v.pool.visible=NT>.12&&d<170}}
     for(let j=0;j<2;j++){const q=v.fr[j],b=(i*2+j)*3;if(v.on&&v.d0>1){a_.set(...q);a_.z+=.12;v.m.updateMatrixWorld();v.m.localToWorld(a_);hp[b]=a_.x;hp[b+1]=a_.y;hp[b+2]=a_.z}else hp[b+1]=-999}}
   hG.attributes.position.needsUpdate=n>0;hP.visible=n>0;
   if(n<M_&&(far-s<310-gap||!n)&&s+310<sMax){if(!bag.length)bag=V.map((_,i)=>i).sort(()=>Math.random()-.5);const v=V[bag.pop()];if(v&&!v.on)TR.spawn(v,s+305+Math.random()*20);gap=55+Math.random()*110}},
  spawn(v,at){v.on=1;v.s=at;v.d0=at;v.v=v.v0=v.len>8?16:17+Math.random()*6;v.lat=-2.65;v.h=0;v.m.visible=true},
  near(s,r){for(const v of V)if(v.on&&Math.abs(v.s-s)<r)return true;return false}};
 return TR}
