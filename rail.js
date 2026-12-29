/* Viaduc ferroviaire en pierre au-dessus de la route et train à vapeur. Matières de campus-arch.js.
   Repère : origine sur la chaussée, +z sens de la marche, x = axe de la voie (+x à gauche de la route). */
const PI=Math.PI,HD=19,R=10,YS=7,PT=23,NA=5,XA=(NA+.5)*PT,XT=152,XE=176; // hauteur du tablier, rayon des arches, naissance, pas, arches par côté, culée, entrée et fond des galeries
export const RAIL_U=.424;
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
/* relief : deux collines où la voie entre en tunnel */
export function railPlan({SP,TG,N}){const i=Math.round(RAIL_U*N),p=SP[i],t=TG[i].clone().setY(0).normalize(),ex=[];for(let l=12;l<190;l+=10)for(const s of[-1,1])ex.push({x:p.x+t.z*s*l,z:p.z-t.x*s*l,r:7,y:p.y,flat:false,pre:true});
 return{i,p,t,ex,y(x,z,y){const dx=x-p.x,dz=z-p.z,al=dx*t.x+dz*t.z;if(Math.abs(al)>75)return y;const lt=Math.abs(dx*t.z-dz*t.x);if(lt<92||lt>430)return y;const k=sm(92,134,lt)*sm(75,20,Math.abs(al))*sm(430,270,lt);return y+(Math.max(y,p.y+HD-1.7+sm(XT,XT+22,lt)*16)-y)*k}}}

export function railBuild(o){const {T,S,ARCH,LM,QL,MOB,emis,mergeGeometries,A}=o,V3=T.Vector3,V2=T.Vector2,M4=T.Matrix4,K=ARCH.kit(1,1,1),{B}=K,g=new T.Group();g.position.copy(A.p);g.rotation.y=Math.atan2(A.t.x,A.t.z);g.userData.loin=1;S.add(g);
 let s0=37;const rr=()=>(s0=(s0*16807)%2147483647)/2147483647,v=(x,y,z)=>new V3(x,y,z),ZW=2.6,OL=0xd8cdb8,ST=0xf0e4cc,bx=(b,w,h,d,x,y,z,c,rx=0,ry=0,rz=0)=>b.add(new T.BoxGeometry(w,h,d),c,LM.mx(x,y,z,rx,ry,rz),.07);
 /* ---- arches : une seule silhouette extrudée, piles à fruit ---- */
 {const yb=-3,fr=y=>1.5+(YS-y)*.05,top=HD-1.1,s=new T.Shape();s.moveTo(-XT,yb);s.lineTo(-XT,top);s.lineTo(XT,top);s.lineTo(XT,yb);s.lineTo(XA+PT/2-R-.0,yb);for(let k=NA;k>=-NA;k--){const c=k*PT;s.lineTo(c+PT/2-fr(yb),yb);s.lineTo(c+R,YS);s.absarc(c,YS,R,0,PI,false);s.lineTo(c-PT/2+fr(yb),yb)}s.lineTo(-XT,yb);
  const G=new T.ExtrudeGeometry(s,{depth:ZW*2,bevelEnabled:false,curveSegments:QL>1?28:QL?18:10});G.translate(0,0,-ZW);B.old.add(G,OL,new M4(),0)}
 // claveaux à clé saillante, bandeau d'extrados
 const nv=QL>1?25:QL?17:11;for(let k=-NA;k<=NA;k++)for(const z of[-1,1])for(let j=0;j<nv;j++){const a=(j+.5)/nv*PI,key=j===(nv>>1),h=key?1.55:j%2?1.15:.95,r=R+h/2-.02;bx(B.stone,(R+.5)*PI/nv-.05,h,.34,k*PT+Math.cos(a)*r,YS+Math.sin(a)*r,z*(ZW+(key?.1:.03)),ST,0,0,a-PI/2)}
 // piles : contreforts à fruit, impostes, chaînes d'angle, socle
 for(let k=-NA-1;k<=NA;k++){const x=k*PT+PT/2;for(const z of[-1,1]){const G=new T.CylinderGeometry(1.05,1.65,HD+1.6,4,1);G.rotateY(PI/4);G.scale(1,1,.62);B.stone.add(G,0xe2d6be,LM.mx(x,(HD-4.6)/2+.0,z*(ZW+.1)),.06);
   bx(B.stone,2.7,.34,1.3,x,HD-1.55,z*(ZW+.45),ST);bx(B.stone,2.3,.3,1.0,x,HD-1.87,z*(ZW+.3),ST);
   for(let y=.3,j=0;y<YS-.8&&QL>0;y+=.62,j++)for(const e of[-1,1]){const l=j%2?.75:.45;bx(B.stone,l,.58,.12,x+e*(1.5+(YS-y)*.05-l/2+.03),y+.3,z*(ZW+.02),ST)}}
  bx(B.stone,3.5,.42,ZW*2+.5,x,YS-.1,0,ST);bx(B.stone,3.3,.2,ZW*2+.3,x,YS-.4,0,ST);bx(B.stone,4.6,3.6,ZW*2+1.9,x,-1.1,0,0xcfc4b0)}
 // corniche sur modillons, tablier, ballast, voie
 for(const z of[-1,1]){bx(B.stone,XT*2,.34,.8,0,HD-.93,z*(ZW+.2),ST);bx(B.stone,XT*2,.24,1.15,0,HD-.64,z*(ZW+.3),ST);const st=QL>1?1.15:QL?1.9:3.8;for(let x=-XT+.5;x<XT;x+=st)bx(B.stone,.42,.42,.55,x,HD-1.32,z*(ZW+.24),ST);
  // garde-corps de fonte : montants, lisses, croisillons
  const zr=z*(ZW+.68);for(const [y,t] of[[1.12,.09],[.62,.05],[.14,.05]])bx(B.paint,XT*2,t,t,0,HD-.52+y,zr,0x22302c);for(let x=-XT+1;x<XT;x+=2.3){bx(B.paint,.1,1.2,.1,x,HD+.05,zr,0x22302c);if(QL>0)for(const e of[-1,1])bx(B.paint,2.28,.035,.03,x+1.15,HD-.14,zr,0x22302c,0,0,e*.21)}}
 bx(B.conc,XT*2+40,.5,ZW*2+.4,0,HD-.75,0,0x9a948a);bx(B.conc,XE*2,.24,3.2,0,HD-.42,0,0x7c766c);for(const z of[-.72,.72])bx(B.paint,XE*2,.14,.08,0,HD-.13,z,0x8a7f76);if(QL>1)for(let x=-XT;x<XT;x+=.75)bx(B.wood,.24,.12,2.3,x,HD-.27,0,0x7a5c44);
 // entrées de tunnel : galerie noyée dans la colline, voussoirs, créneaux
 for(const s of[-1,1]){const w=8.6,h=8.4,L=XE-XT,sh=new T.Shape([new V2(-w/2,0),new V2(w/2,0),new V2(w/2,h),new V2(-w/2,h)]),hp=new T.Path();hp.moveTo(-2.5,0);hp.lineTo(-2.5,3.6);hp.absarc(0,3.6,2.5,PI,0,true);hp.lineTo(2.5,0);hp.lineTo(-2.5,0);sh.holes.push(hp);const G=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false,curveSegments:12}),M=LM.mx(s*XT,HD-.9,0,0,s*PI/2).clone();B.old.add(G,OL,M,0);
  B.dark.add(new T.PlaneGeometry(5.2,6.4),0x050505,new M4().multiplyMatrices(M,LM.mx(0,3,L-6,0,PI)),0);for(let j=0;j<13;j++){const a=(j+.5)/13*PI;B.stone.add(new T.BoxGeometry(.62,.85,.3),ST,new M4().multiplyMatrices(M,LM.mx(Math.cos(a)*2.95,3.6+Math.sin(a)*2.95,-.08,0,0,a-PI/2)),.06)}
  for(const [ww,hh,d,y] of[[w+.8,.4,.8,h-.9],[w+.5,.9,.6,h+.2]])B.stone.add(new T.BoxGeometry(ww,hh,d),ST,new M4().multiplyMatrices(M,LM.mx(0,y,.1)),.05);for(let j=-3;j<=3;j++)B.stone.add(new T.BoxGeometry(.75,.7,.6),ST,new M4().multiplyMatrices(M,LM.mx(j*1.4,h+.95,.1)),.05);for(const e of[-1,1])B.stone.add(new T.BoxGeometry(1.1,h+1.4,1),0xe2d6be,new M4().multiplyMatrices(M,LM.mx(e*(w/2-.1),h/2+.2,-.1)),.05)}
 K.finish(g,mergeGeometries);

 /* ================= train : l'avant vers +z, puis tourné dans l'axe ================= */
 const C=LM.mg(),W_=LM.mg(),tr=new T.Group(),seg=QL>1?28:16,cb=(w,h,d,x,y,z,c,rx=0,ry=0,rz=0)=>C.box(w,h,d,x,y,z,c,ry,rx,rz),cy=(r1,r2,l,x,y,z,c,rx=0,rz=0,sg=seg)=>C.cyl(r1,r2,l,x,y,z,c,sg,rx,0,rz),BK=0x15171a,GN=0x1d4432,RD=0xa8241a,BR=0xc89a48,SL=0xa4a8ac,wl=(w,h,x,y,z,ry)=>W_.add(new T.PlaneGeometry(w,h),0xffffff,LM.mx(x,y,z,0,ry),.18);
 const wheel=(z,r,x=.72,rod)=>{for(const s of[-1,1]){C.add(new T.TorusGeometry(r-.05,.07,6,seg),0x5a5e62,LM.mx(s*x,r,z,0,PI/2),0);C.add(new T.CylinderGeometry(r*.24,r*.24,.16,12),RD,LM.mx(s*x,r,z,0,0,PI/2),0);if(QL>0)for(let k=0;k<5;k++)cb(.06,(r-.05)*2,.06,s*x,r,z,RD,k*PI/5);if(rod)cb(.05,.16,.16,s*(x+.13),r-.18,z,SL)}};
 const loco=()=>{cb(1.9,.45,10.4,0,1.0,0,BK);cb(2.6,.1,10.2,0,1.32,0,BK);cb(2.6,.12,.02,0,1.32,5.12,RD);
  cy(.88,.88,6.1,0,2.42,1.55,GN,PI/2);cy(.93,.93,1.25,0,2.42,4.55,BK,PI/2);cy(.8,.8,.12,0,2.42,5.2,0x24272a,PI/2);cy(.12,.12,.1,0,2.42,5.3,BR,PI/2,0,12);for(const a of[.6,2.2,3.8,5.4])cb(.05,.05,.1,Math.cos(a)*.66,2.42+Math.sin(a)*.66,5.28,SL);
  for(const z of[3.88,2.4,.9,-.6])cy(.905,.905,.09,0,2.42,z,BR,PI/2);
  C.add(new T.LatheGeometry([[.34,0],[.27,.12],[.25,.3],[.25,1.0],[.36,1.12],[.36,1.24],[.27,1.24]].map(p=>new V2(...p)),seg),BK,LM.mx(0,3.24,4.55),0);
  C.add(new T.LatheGeometry([[.42,0],[.4,.35],[.3,.58],[.12,.7],[.001,.72]].map(p=>new V2(...p)),seg),BR,LM.mx(0,3.16,2.6),0);C.add(new T.LatheGeometry([[.36,0],[.36,.42],[.2,.56],[.001,.58]].map(p=>new V2(...p)),seg),GN,LM.mx(0,3.2,1.0),0);cy(.05,.05,.4,0,3.55,-.3,BR,0,0,8);cy(.05,.05,.3,.2,3.5,-.3,BR,0,0,8);
  for(const s of[-1,1]){cb(.62,1.25,4.3,s*1.08,1.98,.55,GN);cb(.02,1.05,4.1,s*1.4,1.98,.55,0x235440);cb(.025,.04,3.9,s*1.41,2.42,.55,BR);cb(.025,.04,3.9,s*1.41,1.54,.55,BR);cb(.03,.3,1.5,s*1.42,2.0,.55,RD);cb(.032,.2,1.38,s*1.425,2.0,.55,BR);
   cy(.33,.33,1.05,s*1.02,.92,3.7,BK,PI/2);cy(.34,.34,.1,s*1.02,.92,4.25,BR,PI/2);cy(.24,.24,.9,s*1.02,1.35,3.7,BK,PI/2);cb(.06,.09,2.2,s*1.0,.55,2.2,SL,.12);cb(.05,.12,3.2,s*.9,.42,1.1,SL);cb(.05,.12,2.4,s*.9,.42,-2.6,SL);
   C.bar(v(s*.95,2.95,4.9),v(s*.95,2.95,-1.6),.035,BR);cy(.17,.17,.4,s*.78,1.05,5.35,SL,PI/2,0,14);cy(.24,.24,.05,s*.78,1.05,5.58,SL,PI/2,0,16);cb(.36,.4,.3,s*.85,1.6,5.05,BK);cb(.5,.06,.3,s*1.1,.45,4.7,BK);cb(.5,.06,.3,s*1.1,.75,4.7,BK)}
  cb(2.55,.42,.2,0,1.08,5.18,RD);cb(.12,.16,.4,0,1.0,5.4,SL);for(const z of[3.0,1.7,.4,-1.6,-2.9,-4.1])wheel(z,.5,.74,true);
  // cabine, soute à charbon
  for(const s of[-1,1]){cb(.08,1.15,2.5,s*1.28,1.9,-2.95,GN);cb(.08,.35,2.5,s*1.28,3.5,-2.95,GN);for(const z of[-1.75,-2.95,-4.15])cb(.09,1.1,.14,s*1.28,2.9,z,GN);cb(.1,.05,2.5,s*1.29,2.46,-2.95,BR)}cb(2.6,2.35,.08,0,2.5,-1.72,GN);for(const s of[-1,1])wl(.55,.6,s*.95,3.1,-1.67,0);cb(2.5,1.1,.08,0,1.9,-4.2,GN);
  {const q=new T.CylinderGeometry(2.4,2.4,3.0,14,1,false,PI-.62,1.24);q.rotateX(PI/2);C.add(q,BK,LM.mx(0,1.62,-2.95),0)}cb(2.5,1.5,1.0,0,2.05,-4.75,GN);for(let k=0;k<(QL>0?26:10);k++)C.add(new T.IcosahedronGeometry(.16+rr()*.12,0),0x0d0d0f,LM.mx((rr()-.5)*2,2.85+rr()*.2,-4.75+(rr()-.5)*.7,rr()*3,rr()*3),.2);cb(2.3,1.3,2.2,0,2.2,-2.9,0x2a1408);
  // fanaux
  for(const [x,y] of[[-.8,1.95],[.8,1.95],[0,3.35]]){cy(.17,.17,.24,x,y,5.2,BR,PI/2,0,14);W_.add(new T.CircleGeometry(.14,14),0xffffff,LM.mx(x,y,5.34),0)}};
 const coach=(z0,c,k)=>{const L=12,b=(w,h,d,x,y,z,q,rx=0,ry=0,rz=0)=>cb(w,h,d,x,y,z0+z,q,rx,ry,rz),dk=new T.Color(c).multiplyScalar(.7).getHex(),CR=0xe8d9b4;b(2.3,.3,L-.3,0,.95,0,BK);b(2.7,.12,L,0,1.14,0,0x3a2a1c);
  for(const s of[-1,1]){b(.08,.95,L-2.2,s*1.3,1.68,0,c);b(.08,.36,L-2.2,s*1.3,3.22,0,c);b(.1,.06,L-2.2,s*1.31,2.18,0,CR);b(.1,.05,L-2.2,s*1.31,1.26,0,CR);b(.1,.05,L-2.2,s*1.31,3.04,0,CR);const n=8,dz=(L-2.2)/n;for(let j=0;j<=n;j++)b(.09,1.0,.2,s*1.3,2.6,-(L-2.2)/2+j*dz,c);for(let j=0;j<n;j++){const z=-(L-2.2)/2+(j+.5)*dz;wl(dz-.2,.86,s*1.27,2.62,z0+z,s*PI/2);if(QL>0){b(.1,.7,dz-.34,s*1.305,1.7,z,dk);b(.1,.04,dz-.2,s*1.31,2.82,z,CR);if(rr()<.6){const h=z+(rr()-.5)*.5;C.add(new T.SphereGeometry(.13,8,6),0x1a120e,LM.mx(s*1.29,2.62,z0+h).multiply(new M4().makeScale(.12,1.1,1)),0);b(.02,.3,.42,s*1.285,2.36,h,0x1a120e)}}}}
  for(const e of[-1,1]){b(2.6,2.2,.08,0,2.3,e*(L/2-1.1),c);wl(.6,.8,-.75,2.6,z0+e*(L/2-1.05),e>0?0:PI);wl(.6,.8,.75,2.6,z0+e*(L/2-1.05),e>0?0:PI);b(.7,1.95,.1,0,2.2,e*(L/2-1.08),dk);for(const s of[-1,1]){b(.07,2.3,.07,s*1.25,2.3,e*(L/2-.08),0x202428);b(.8,.05,.05,s*.85,2.1,e*(L/2-.06),0x202428);for(let j=0;j<4;j++)b(.03,.9,.03,s*(.5+j*.22),1.65,e*(L/2-.06),0x202428);cy(.15,.15,.35,s*.75,1.0,z0+e*(L/2+.12),SL,PI/2,0,10)}for(const w of[-.8,.8])wheel(z0+e*(L/2-2.6)+w,.42);b(1.7,.3,2.3,0,.6,e*(L/2-2.6),BK)}
  {const q=new T.CylinderGeometry(3.0,3.0,L+.3,14,1,false,PI-.5,1.0);q.rotateX(PI/2);C.add(q,0x8d9294,LM.mx(0,.93,z0),0);b(1.0,.3,L-2,0,3.98,0,k%2?0x7a8082:c);b(1.2,.06,L-1.8,0,4.16,0,0x8d9294)}for(const z of[-3,0,3])cy(.1,.1,.24,.55,4.0,z0+z,0x55595c,0,0,8)};
 loco();const NC=MOB?3:4;[0x7c3a1a,0x8c2a1c,0x1f4a38,0x7c3a1a].slice(0,NC).forEach((c,k)=>coach(-5.6-6.4-k*12.7,c,k));
 const lit=new T.MeshStandardMaterial({color:0x2a2118,roughness:.12,emissive:0xffc077,emissiveIntensity:.9,vertexColors:true});emis.push([lit,.95,2.6]);
 C.build(new T.MeshStandardMaterial({vertexColors:true,roughness:.36,metalness:.22,envMapIntensity:1.25}),tr);W_.build(lit,tr,false,false);tr.rotation.y=PI/2;tr.position.y=HD-.06;g.add(tr);
 /* ---- panache : chaque bouffée reste où la cheminée l'a lâchée, monte, gonfle, s'efface ---- */
 const n=MOB?60:QL>1?130:90,LF=9,pg=new T.BufferGeometry(),pp=new Float32Array(n*3),pc=new Float32Array(n*4),pz=new Float32Array(n);pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,4));pg.setAttribute('psz',new T.BufferAttribute(pz,1));
 const pc_=LM.cv(128,128),px=pc_.getContext('2d');for(let k=0;k<46;k++){const a=rr()*6.283,r=Math.sqrt(rr())*34,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r,q=12+rr()*13,l=250-Math.max(0,y-52)*1.5-rr()*18|0,G=px.createRadialGradient(x,y-2,0,x,y,q);G.addColorStop(0,`rgba(${l},${l},${l+3},.5)`);G.addColorStop(.55,`rgba(${l},${l},${l+3},.3)`);G.addColorStop(1,`rgba(${l},${l},${l+3},0)`);px.fillStyle=G;px.fillRect(0,0,128,128)}const cloud=LM.tx(pc_,true);
 const pm=new T.PointsMaterial({size:1,map:cloud,vertexColors:true,transparent:true,depthWrite:false});pm.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float psz;').replace('gl_PointSize = size;','gl_PointSize = size*psz;')};pm.customProgramCacheKey=()=>'steam1';const pts=new T.Points(pg,pm);pts.frustumCulled=false;g.add(pts);
 const VT=9,X0=-XT-14,TT=(2*XT+28+NC*12.7+14)/VT+LF;let t0=null,far=true;
 return{g,upd(t,ds){if(ds>330||ds<-150){far=true;tr.visible=pts.visible=false;return}if(far){far=false;t0=t-(ds>120?3:14)}if(window.__rail!=null)t0=t-window.__rail;tr.visible=pts.visible=true;const q=(t-t0)%TT,xh=X0+q*VT;tr.position.x=xh-5;
  for(let j=0;j<n;j++){const k=(q*n/LF+j)%n/n,ag=k*LF,te=q-ag,xe=X0+te*VT-.45,ix=Math.floor((q*n/LF+j)/n)*n-j,h=Math.abs(Math.sin(ix*12.9898)*43758.5)%1,h2=Math.abs(Math.sin(ix*78.233)*43758.5)%1,on=te>0&&xe>-XT+1&&xe<XT-1;pp[j*3]=xe+ag*.5+(h-.5)*ag*1.1;pp[j*3+1]=HD+4.5+Math.pow(ag,.72)*1.75+(h2-.5)*ag*1.0+Math.sin(xe*.16)*ag*.12;pp[j*3+2]=(h2-.35)*ag*.7;pz[j]=(1.9+Math.pow(ag,.75)*2.6)*(.7+.65*h2);const a=on?.95*Math.min(1,ag*5)*Math.pow(1-k,1.3):0,c=.8+.15*h;pc.set([c,c,c*1.02,a],j*4)}
  for(const k of['position','color','psz'])pg.attributes[k].needsUpdate=true}}}
