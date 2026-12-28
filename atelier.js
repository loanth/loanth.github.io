/* L'Atelier, abords : salle d'exposition vitrée avec motos, maison de pierre à étage de bois et balcon, pompe à essence,
   motos garées, guirlandes d'ampoules. Matières de campus-arch.js.
   Repère du garage (GAR.g) : la moto arrive par -z, +x à gauche vu en arrivant, garage entre x=-4,8 et 4,8. */
export function atelierBuild(o){const {T,G,ARCH,LM,QL,MOB,emis,mergeGeometries,snowM}=o,PI=Math.PI,V3=T.Vector3,V2=T.Vector2,M4=T.Matrix4,K=ARCH.kit(1,1,1),{B,box,wall}=K,I=new M4(),g=new T.Group();G.add(g);
 let s0=77;const rr=()=>(s0=(s0*16807)%2147483647)/2147483647,v=(x,y,z)=>new V3(x,y,z),mul=(a,b)=>new M4().multiplyMatrices(a,b),bx=(b,w,h,d,x,y,z,c,rz=0,rx=0)=>box(b,I,w,h,d,x,y,z,c,rz,rx),bar=(a,b,t,c)=>B.paint.bar(a,b,t,c);
 const DK=0x23262a,WD=0xb98a5e,WL=0xd8a878,ST=0xe6dcc8,OL=0xd9d2c6,BR=0xb08d4a,SN=LM.mg(),snow=(w,h,d,x,y,z,rz=0)=>SN.box(w,h,d,x,y,z,0xffffff,0,0,rz);
 /* ---- intérieur éclairé : lumière des spots cuite dans la couleur des sommets, reflets du ciel en plus ---- */
 const LT=LM.mg(),SP=[],lt=(geo,c,m)=>LT.add(geo,c,m,0),lb=(w,h,d,x,y,z,c,ry=0,rx=0,rz=0)=>LT.box(w,h,d,x,y,z,c,ry,rx,rz);
 /* ---- moto garée : roues, fourche, moteur, réservoir et selle extrudés ---- */
 const moto=(bag,M,c,lean=.12)=>{const m0=mul(M,new M4().makeRotationZ(lean)),a=(q,c2,m)=>bag.add(q,c2,mul(m0,m),0),b=(w,h,d,x,y,z,k,rx=0,ry=0,rz=0)=>a(new T.BoxGeometry(w,h,d),k,LM.mx(x,y,z,rx,ry,rz)),sg=QL>1?26:14,BK=0x0b0c0d,AL=0xa9adb1,GD=0x9a6a2c;
  const tube=(p,r,k)=>a(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>v(...q))),QL>1?12:6,r,6),k,I),ext=(p,w,bv,k,y=0)=>{const s=new T.Shape(p.map(q=>new V2(...q))),q=new T.ExtrudeGeometry(s,{depth:Math.max(.01,w-2*bv),bevelEnabled:true,bevelThickness:bv,bevelSize:bv*.6,bevelSegments:QL>1?4:2});q.translate(0,0,-(w-2*bv)/2);q.rotateY(-PI/2);a(q,k,LM.mx(0,y,0))};
  for(const z of[-.72,.74]){a(new T.TorusGeometry(.245,z<0?.075:.058,QL>1?10:6,sg),0x0e0f10,LM.mx(0,.305,z,0,PI/2));a(new T.TorusGeometry(.195,.014,5,sg),GD,LM.mx(.045,.305,z,0,PI/2));a(new T.TorusGeometry(.195,.014,5,sg),GD,LM.mx(-.045,.305,z,0,PI/2));a(new T.CylinderGeometry(.045,.045,.15,10),AL,LM.mx(0,.305,z,0,0,PI/2));for(let k=0;k<5;k++)b(.03,.4,.022,0,.305,z,GD,k*PI/5);for(const s of z<0?[1]:[-1,1])a(new T.RingGeometry(z<0?.06:.1,z<0?.11:.155,sg),AL,LM.mx(s*.07,.305,z,0,s*PI/2))}
  for(const s of[-1,1]){tube([[s*.1,.31,.74],[s*.1,.62,.62],[s*.09,.98,.49]],.024,s?GD:BK);tube([[s*.07,.31,-.72],[s*.12,.4,-.42],[s*.11,.44,-.18]],.032,AL);tube([[s*.1,.9,.45],[s*.17,.78,.2],[s*.15,.55,-.12]],.03,BK);tube([[s*.05,1.0,.44],[s*.22,1.04,.44],[s*.38,1.02,.36]],.013,BK);b(.1,.035,.035,s*.36,1.02,.37,0x141414);b(.13,.06,.02,s*.33,1.2,.47,BK,-.15);tube([[s*.24,1.04,.43],[s*.3,1.19,.46]],.008,BK)}
  b(.3,.24,.34,0,.44,.06,0x2c2e31);b(.32,.05,.3,0,.36,.08,0x3a3d41);for(let k=0;k<5;k++)b(.3,.014,.26,0,.6+k*.035,.12,0x4a4d51,-.35);b(.3,.24,.05,0,.56,.36,0x17191b,-.2);for(const s of[-1,1])a(new T.CylinderGeometry(.1,.1,.03,14),0x5a5e62,LM.mx(s*.165,.45,.0,0,0,PI/2));
  tube([[-.08,.55,.3],[-.08,.36,.36],[-.09,.24,.2],[-.1,.25,-.15],[-.15,.36,-.34]],.024,GD);tube([[.06,.55,.3],[.06,.36,.36],[.0,.24,.2],[-.1,.25,-.15]],.024,GD);a(new T.CylinderGeometry(.052,.06,.42,12),0x1b1d1f,LM.mx(-.17,.44,-.5,PI/2+.3,0,0));
  ext([[-.2,.78],[.0,.76],[.34,.78],[.44,.88],[.38,1.02],[.2,1.07],[-.02,1.0],[-.2,.86]],.34,.09,c);ext([[.12,.62],[.44,.66],[.52,.8],[.36,.84],[.1,.8]],.42,.05,c);ext([[-.86,.98],[-.62,.86],[-.2,.8],[-.14,.86],[-.3,.88],[-.55,.95],[-.84,1.03]],.22,.04,c);ext([[-.78,1.03],[-.5,.94],[-.2,.86],[-.1,.92],[-.34,.94],[-.52,1.0],[-.74,1.07]],.24,.035,0x111213);
  ext([[.5,.84],[.62,.86],[.64,.98],[.52,1.08],[.46,1.0]],.2,.05,c);b(.16,.1,.02,0,.92,.665,0xf6f2e6,-.1);b(.14,.035,.02,0,.99,-.875,0xd01c10);b(.16,.2,.02,0,.62,-.98,0x141516,.5);b(.1,.02,.3,0,.6,.75,BK);tube([[-.1,.3,-.05],[-.24,.02,.03]],.012,BK)};
 /* ================= salle d'exposition : x 4,9 à 11,5, z 1,2 à 7,2 ================= */
 const X0=4.95,X1=11.4,Z0=1.2,Z1=7.0,H=3.3,XC=(X0+X1)/2,ZC=(Z0+Z1)/2,WW=X1-X0,DD=Z1-Z0;
 {// dalle, murs pleins au fond (pierre dehors), toit-terrasse en bois, neige
  bx(B.conc,WW+1,.14,DD+1.5,XC+.1,.05,ZC-.35,0xf0eee8);wall(B.old,mul(LM.mx(XC,0,ZC),ARCH.face(WW,DD,0)),-WW/2,WW/2,0,H,[],.2,OL);
  bx(B.wood,WW+1.4,.34,DD+2.1,XC+.0,H+.19,ZC-.5,WD);bx(B.paint,WW+1.5,.08,DD+2.2,XC,H+.4,ZC-.5,DK);snow(WW+1.2,.16,DD+1.9,XC,H+.5,ZC-.5);if(QL>0)for(let x=X0-.4;x<X1+.6;x+=.55)bx(B.wood,.09,.12,1.1,x,H-.02,Z0-.75,0x9a7048);
  // ossature d'acier, vitres entre montants, portes
  const post=(x,z)=>bx(B.paint,.1,H,.1,x,H/2,z,DK);const nx=5;for(let k=0;k<=nx;k++)post(X0+.05+k*(WW-.1)/nx,Z0);for(const z of[Z0+DD/3,Z0+2*DD/3,Z1])post(X1-.05,z);
  bx(B.paint,WW,.16,.12,XC,.14,Z0,DK);bx(B.paint,WW,.2,.12,XC,H-.1,Z0,DK);bx(B.paint,WW,.05,.08,XC,2.5,Z0,DK);bx(B.paint,.12,.16,DD,X1-.05,.14,ZC,DK);bx(B.paint,.12,.2,DD,X1-.05,H-.1,ZC,DK);bx(B.paint,.08,.05,DD,X1-.05,2.5,ZC,DK);for(const s of[-1,1])bx(B.paint,.03,1.0,.05,X0+.05+2.5*(WW-.1)/nx+s*.12,1.25,Z0-.08,0xd8dcde);
  // poteaux de bois sous l'avant-toit, jardinière, banc
  for(const x of[X0+.1,XC,X1+.3])bx(B.wood,.2,H,.2,x,H/2,Z0-1.15,WD);
  const gl=new T.MeshStandardMaterial({color:0x0d171b,roughness:.04,metalness:.2,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.6}),q=[new T.PlaneGeometry(WW-.1,H-.2).applyMatrix4(LM.mx(XC,H/2,Z0)),new T.PlaneGeometry(DD-.1,H-.2).applyMatrix4(LM.mx(X1-.05,H/2,ZC,0,PI/2))];g.add(new T.Mesh(mergeGeometries(q),gl));
  // dedans : sol en béton ciré quadrillé, mur du fond en bois avec panneaux, plafond
  const nf=QL>0?18:8;for(let i=0;i<nf;i++)for(let j=0;j<nf;j++){const w=(WW-.2)/nf,d=(DD-.2)/nf;const p=new T.PlaneGeometry(w,d);p.rotateX(-PI/2);lt(p,0x8d8f90,LM.mx(X0+.1+w*(i+.5),.13,Z0+.1+d*(j+.5)))}
  const wl=(w,h,n,m,f,M)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++)lt(new T.PlaneGeometry(w/n-.012,h/m),f(i,j),mul(M,LM.mx(-w/2+w/n*(i+.5),h/m*(j+.5),0)))};
  wl(WW-.1,H,QL>0?30:12,QL>0?8:4,i=>[0x9a6a42,0x8f6038,0xa5744a][(i*7)%3],LM.mx(XC,0,Z1-.06,0,PI).clone());wl(DD,H,12,QL>0?8:4,()=>0xcfc8bc,LM.mx(X0+.06,0,ZC,0,PI/2).clone());
  lt(new T.PlaneGeometry(WW,DD).rotateX(PI/2),0x3c3f42,LM.mx(XC,H-.08,ZC));
  // socles et motos, comptoir, casques, pneus, blousons
  const plinth=(x,z,ry,c)=>{lt(new T.CylinderGeometry(1.12,1.12,.16,QL>0?40:20),0x2a2c2f,LM.mx(x,.21,z));lt(new T.CylinderGeometry(1.08,1.08,.012,QL>0?40:20),0xb4b0a8,LM.mx(x,.297,z));moto(LT,LM.mx(x,.3,z,0,ry).clone(),c)};
  plinth(6.35,3.0,PI+.75,0x9e1a12);plinth(9.85,2.85,PI-.8,0x1c4fa0);plinth(8.1,4.9,PI+1.25,0xd8d6cf);
  lb(1.9,1.0,.6,6.2,.63,6.2,0x3a3d41);lb(2.0,.06,.7,6.2,1.16,6.2,0xb98a5e);lb(.5,.32,.03,6.0,1.36,6.2,0x101214,.15);
  for(let r=0;r<3;r++){lb(2.5,.05,.36,9.7,1.15+r*.6,Z1-.28,0x4a3524);for(let k=0;k<6;k++){const x=8.7+k*.41,c=[0x141516,0xb8261c,0xe2e0da,0x1c4fa0,0xc8871c,0x2f3337][(k*5+r*2)%6];lt(new T.SphereGeometry(.13,QL>0?14:8,10),c,LM.mx(x,1.32+r*.6,Z1-.28).multiply(new M4().makeScale(1,1.08,1.18)));lb(.2,.075,.04,x,1.34+r*.6,Z1-.42,0x05070a)}}
  for(let k=0;k<4;k++)lt(new T.TorusGeometry(.24,.085,8,20),0x121314,LM.mx(10.85,.25+k*.17,6.1,PI/2));
  for(let k=0;k<4;k++){const x=5.4+k*.42;lb(.34,.62,.14,x+.6,2.1,Z1-.22,[0x141516,0x8c1f18,0x24282c,0xd8d6cf][k]);for(const s of[-1,1])lb(.1,.56,.1,x+.6+s*.2,2.06,Z1-.22,[0x141516,0xd8d6cf,0x8c1f18,0x24282c][k],0,0,s*.12)}
  // rails de spots
  for(const z of[2.3,4.6]){lb(WW-.6,.04,.04,XC,H-.16,z,0x111111);for(let k=0;k<5;k++){const x=X0+.8+k*1.22;LT.cyl(.05,.05,.16,x,H-.27,z,0x111111,8,.4);SP.push([x,H-.3,z])}}}
 // cuisson de l'éclairage
 const litM=new T.MeshStandardMaterial({vertexColors:true,color:0x777777,roughness:.32,metalness:.1,envMapIntensity:.7}),uL={value:0};litM.onBeforeCompile=sh=>{sh.uniforms.uL=uL;sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uL;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor*uL;')};litM.customProgramCacheKey=()=>'atLit1';
 const bake=(bag,LS,amb,cast)=>{const m=bag.build(litM,g,cast,true),p=m.geometry.attributes.position,n=m.geometry.attributes.normal,c=m.geometry.attributes.color;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);let r=amb*(1+.7*Math.max(0,ny)+.5*Math.max(0,-nz));for(const [a,b,d] of LS){const dx=a-x,dy=b-y,dz=d-z,l2=dx*dx+dy*dy+dz*dz,l=Math.sqrt(l2),k=(dx*nx+dy*ny+dz*nz)/l;if(k>0)r+=k*Math.pow(Math.max(.05,dy/l),1.5)*1.15/(.6+l2*.55)}c.setXYZ(i,c.getX(i)*r*1.12,c.getY(i)*r*.98,c.getZ(i)*r*.8)}};bake(LT,SP,.1,false);
 emis.push([{set emissiveIntensity(q){uL.value=q}},.25,2.6]);
 /* ================= maison : pierre au rez-de-chaussée, bois à l'étage, balcon ================= */
 const HX=-8.2,W=6,DP=5,HZ=4.7,h1=3.05,h=5.95,M0=mul(LM.mx(HX,0,HZ),new M4().makeRotationY(PI)),F=k=>mul(M0,ARCH.face(W,DP,k)),RS=2.35,EV=.85;
 {const win=(M,q,st,c=0xe4dccb,nx=2,ny=2)=>{K.frame(M,...q,-.16,c,.07,nx,ny,.035);K.glass(M,...q,-.19,[q[0]-.6,q[1]-.9,q[2]+.6,q[3]+.55],st,3.6)},F0=F(0);
  const g0=[[-2.55,.85,-1.15,2.35],[-.6,.12,.6,2.45],[1.15,.85,2.55,2.35]],u0=[[-2.4,h1+.85,-1.4,h1+2.2],[-.75,h1+.15,.75,h1+2.3],[1.4,h1+.85,2.4,h1+2.2]];
  wall(B.old,F0,-W/2,W/2,0,h1,g0,.3,OL);wall(B.wood,F0,-W/2,W/2,h1,h,u0,.22,WL);for(const q of[g0[0],g0[2]])win(F0,q,0,undefined,2,3);for(const q of[u0[0],u0[2]])win(F0,q,0);win(F0,u0[1],0,undefined,2,3);
  // porte pleine vitrée en haut, linteaux de bois, appuis, volets
  box(B.wood,F0,1.2,1.35,.08,0,.8,-.16,0x9a6a40);for(let k=-2;k<=2;k++)box(B.paint,F0,.012,1.3,.02,k*.22,.8,-.11,0x2a1a10);win(F0,[-.6,1.5,.6,2.45],2,0x6a4a30,3,2);box(B.paint,F0,.03,.2,.07,.48,1.2,-.08,BR);
  for(const q of g0)box(B.wood,F0,q[2]-q[0]+.5,.24,.16,(q[0]+q[2])/2,q[3]+.12,.02,0xa87a50);for(const q of[g0[0],g0[2]])box(B.stone,F0,q[2]-q[0]+.3,.1,.3,(q[0]+q[2])/2,q[1]-.05,.04,ST);box(B.stone,F0,1.8,.16,.7,0,.06,.3,ST);
  for(const q of[u0[0],u0[2]])for(const s of[-1,1]){const x=s<0?q[0]-.27:q[2]+.27;box(B.wood,F0,.46,q[3]-q[1],.05,x,(q[1]+q[3])/2,.04,0x7c8f7c);for(const y of[.2,.8])box(B.wood,F0,.44,.08,.03,x,q[1]+(q[3]-q[1])*y,.08,0x5f7160)}
  for(const k of[1,2,3]){const M=F(k),ww=k%2?DP:W,H1=k===2?[[-1.8,1.0,-.8,2.2],[.8,1.0,1.8,2.2]]:k===3?[]:[[-.6,1.0,.6,2.2]],H2=k===3?[]:[[-1.6,h1+.8,-.6,h1+2.1],[.6,h1+.8,1.6,h1+2.1]];wall(B.old,M,-ww/2,ww/2,0,h1,H1,.3,OL);wall(B.wood,M,-ww/2,ww/2,h1,h,H2,.22,WL);for(const q of H1.concat(H2)){win(M,q,0);box(B.wood,M,q[2]-q[0]+.3,.16,.14,(q[0]+q[2])/2,q[3]+.08,.03,0xa87a50)}}
  for(let k=0;k<4;k++){const M=F(k),ww=k%2?DP:W;box(B.wood,M,ww+.16,.22,.14,0,h1,.03,0xa87a50);for(const s of[-1,1]){box(B.wood,M,.2,h-h1,.12,s*(ww/2-.04),(h+h1)/2,.03,0xa87a50);for(let j=0;j<7;j++){const l=(j+k)%2?.62:.36;box(B.stone,M,l,.41,.1,s*(ww/2+.04-l/2),.24+j*.43,.01,ST)}}}
  // pignons, toit à deux pans (faîtage dans l'axe z), chevrons, neige, cheminée
  const L=Math.hypot(W/2+EV,RS*(W/2+EV)/(W/2)),A=Math.atan2(RS,W/2);for(const k of[0,2]){const s=new T.Shape([new V2(-W/2-.02,0),new V2(W/2+.02,0),new V2(0,RS)]),G2=new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false});G2.translate(0,h,-.2);B.wood.add(G2,WL,F(k),0)}
  {const q=[-.4,h+.45,.4,h+1.35];box(B.paint,F0,.92,1.02,.04,0,h+.9,.0,DK);K.frame(F0,...q,.05,0xe4dccb,.07,2,2,.035);K.glass(F0,...q,.03,[-1,h,1,h+2],0,3);box(B.wood,F0,1.1,.12,.12,0,h+1.44,.04,0xa87a50);box(B.wood,F0,W*.62,.16,.12,0,h+1.62,.05,0xa87a50)}
  const ZL_=DP+2.1,Y=h+RS+.1;for(const s of[-1,1]){const cx=HX+s*Math.cos(A)*L/2,cy=Y-Math.sin(A)*L/2,cz=HZ-.25;bx(B.dark,L,.12,ZL_,cx,cy,cz,0xffffff,-s*A);snow(L*.94,.17,ZL_-.16,cx+s*Math.sin(A)*.14,cy+Math.cos(A)*.14,cz,-s*A);for(const e of[-1,1])bx(B.wood,L+.04,.26,.06,cx,cy-.08,cz+e*ZL_/2,0xa87a50,-s*A);
   if(QL>0)for(let z=-ZL_/2+.35;z<ZL_/2;z+=.72)bx(B.wood,L-.05,.13,.1,cx-s*Math.sin(A)*.12,cy-Math.cos(A)*.12,cz+z,0x9a7048,-s*A);bar(v(HX+s*(W/2+EV+.05),Y-Math.sin(A)*L-.08,cz-ZL_/2),v(HX+s*(W/2+EV+.05),Y-Math.sin(A)*L-.08,cz+ZL_/2),.1,0x6b5a48)}
  bx(B.old,.8,2.2,.8,HX-1.5,h+RS+.1,HZ+.9,OL);bx(B.stone,1.0,.12,1.0,HX-1.5,h+RS+1.25,HZ+.9,ST);snow(.9,.12,.9,HX-1.5,h+RS+1.36,HZ+.9);
  // balcon : plancher, consoles, garde-corps à balustres découpés, jardinières
  const bw=W-.3,bd=1.3,bz=HZ-DP/2-bd/2,zf=HZ-DP/2-bd;bx(B.wood,bw,.12,bd,HX,h1+.02,bz,0xb98a5e);bx(B.wood,bw+.06,.22,.12,HX,h1-.06,zf,0xa87a50);for(const x of[-bw/2+.1,-1.0,1.0,bw/2-.1]){bx(B.wood,.16,h1,.16,HX+x,h1/2,zf+.06,0xa87a50);bx(B.wood,.12,.12,1.0,HX+x,h1-.36,zf+.45,0xa87a50,0,.7);bx(B.wood,.13,1.05,.13,HX+x,h1+.55,zf+.06,0xa87a50)}
  bx(B.wood,bw+.1,.09,.16,HX,h1+1.08,zf+.06,0xb98a5e);bx(B.wood,bw,.07,.08,HX,h1+.2,zf+.06,0xa87a50);for(let x=-bw/2+.18;x<bw/2;x+=QL>0?.17:.34)bx(B.wood,.115,.84,.03,HX+x,h1+.63,zf+.06,WL);for(const s of[-1,1]){bx(B.wood,.09,.09,bd,HX+s*(bw/2-.05),h1+1.08,bz,0xb98a5e);for(let z=.15;z<bd;z+=.17)bx(B.wood,.03,.84,.115,HX+s*(bw/2-.05),h1+.63,zf+z,WL)}
  snow(bw+.04,.05,.14,HX,h1+1.15,zf+.06);
  // bûches rangées sous le balcon, banc, tonneau
  const lg=B.wood;for(const [x0,n] of[[-2.72,7],[2.0,5]])for(let r=0;r<5;r++)for(let k=0;k<n-(r%2);k++)lg.add(new T.CylinderGeometry(.075,.075,.4,QL>0?9:6),[0xd6a878,0xb98a5e,0xe2b88c][(r*3+k)%3],LM.mx(HX+x0+k*.155+(r%2)*.078,.1+r*.135,HZ-DP/2-.26,PI/2),.08);
  bx(B.wood,1.5,.07,.4,HX+1.0,.47,HZ-DP/2-.95,0xc89868);for(const s of[-.6,.6])bx(B.wood,.08,.45,.36,HX+1.0+s,.22,HZ-DP/2-.95,0xa87a50)}
 // jonction basse entre garage et maison
 bx(B.old,.5,2.6,.3,-4.98,1.3,3.2,OL);
 /* ---- lanternes, enseigne en drapeau ---- */
 const lpM=new T.MeshStandardMaterial({color:0x241a0c,emissive:0xffc27a,emissiveIntensity:0});emis.push([lpM,0,5]);const LP=LM.mg(),lamp=(x,y,z)=>{LP.box(.15,.24,.15,x,y,z,0xffffff);bx(B.paint,.21,.04,.21,x,y+.15,z,DK);bx(B.paint,.18,.03,.18,x,y-.14,z,DK);for(const a of[-1,1])for(const b of[-1,1])bx(B.paint,.018,.28,.018,x+a*.085,y,z+b*.085,DK);bar(v(x,y+.16,z),v(x,y+.24,z+.18),.03,DK)};
 const wz=HZ-DP/2;for(const x of[-.95,.95])lamp(HX+x,2.15,wz-.16);for(const x of[-1.08,1.08])lamp(HX+x,h1+1.95,wz-.16);lamp(X1+.3,2.5,Z0-1.35);lamp(X0+.1,2.5,Z0-1.35);
 /* ---- pompe à essence d'époque sur son îlot ---- */
 {const PL=LM.mg(),bx=(b,w,h,d,x,y,z,c,rz=0,rx=0)=>b.box(w,h,d,x,y,z,c,0,rx,rz),x=9.6,z=-2.0,cy=(b,r1,r2,q,X,Y,Z,c,rx=0,rz=0)=>b.add(new T.CylinderGeometry(r1,r2,q,QL>0?22:12),c,LM.mx(X,Y,Z,rx,0,rz),0);cy(B.conc,.95,1.0,.16,x,.1,z,0xf2f0ea);
  for(const s of[-1,1]){const X=x+s*.36,c=s<0?0xb8261c:0xe6e0d0;bx(PL,.5,1.5,.42,X,.93,z,c);bx(PL,.54,.08,.46,X,.22,z,DK);bx(PL,.54,.07,.46,X,1.7,z,0xc9ccce);bx(PL,.38,.38,.02,X,1.38,z-.215,0xf2efe4);bx(PL,.34,.02,.03,X,1.38,z-.225,DK);bx(PL,.02,.3,.03,X+.03,1.42,z-.228,0xb8261c,.6);bx(PL,.36,.05,.02,X,1.08,z-.215,0xc9ccce);cy(PL,.09,.11,.14,X,1.8,z,0xc9ccce);LP.add(new T.SphereGeometry(.19,18,12),0xffffff,LM.mx(X,2.05,z),0);
   PL.add(new T.TubeGeometry(new T.CatmullRomCurve3([v(X+s*.25,1.3,z),v(X+s*.42,.9,z-.05),v(X+s*.36,.35,z-.12),v(X+s*.3,.8,z-.16),v(X+s*.28,1.15,z-.1)]),14,.018,6),0x0c0c0c,I.clone(),0);bx(PL,.05,.22,.08,X+s*.28,1.2,z-.08,0x1a1a1a)}bake(PL,[[x-.3,2.7,z-1.2],[x+.6,2.6,z-1],[x,2.9,z+1]],.07,true)}
 LP.build(lpM,g,false,false);
 /* ---- motos garées devant la maison ---- */
 const PK=LM.mg();[[-8.9,0x15171a],[-10.05,0xb8871c],[-11.2,0x2f5a3a]].slice(0,MOB?2:3).forEach(([x,c],k)=>moto(PK,LM.mx(x,.05,-1.1+k*.08,0,PI-.45).clone(),c,.13));bake(PK,[[HX-1,3.6,-.2],[HX-2.4,3.6,-2.6],[HX-3.6,3.4,-.6],[HX-.2,3.2,-2.4]],.09,true);
 /* ---- guirlandes d'ampoules entre les mâts, les toits et le pignon ---- */
 {const P=[],wire=[],str=(a,b,sag)=>{const l=a.distanceTo(b),n=Math.round(l/(QL>0?.62:1.1)),pt=[];for(let k=0;k<=24;k++){const t=k/24,p=a.clone().lerp(b,t);p.y-=sag*4*t*(1-t);pt.push(p)}for(let k=0;k<24;k++)wire.push(new T.CylinderGeometry(.009,.009,pt[k].distanceTo(pt[k+1])*1.02,3,1,true).applyMatrix4(new M4().compose(pt[k].clone().lerp(pt[k+1],.5),new T.Quaternion().setFromUnitVectors(v(0,1,0),pt[k+1].clone().sub(pt[k]).normalize()),v(1,1,1))));for(let k=1;k<n;k++){const t=k/n,p=a.clone().lerp(b,t);p.y-=sag*4*t*(1-t)+.07;P.push(p)}};
  const m=(k,s)=>{const a=[.7,1.1,1.5][k];return v(s*14.4*Math.sin(a),4.86,-2-14.4*Math.cos(a))};
  for(const s of[-1,1]){str(m(0,s),m(1,s),.55);str(m(1,s),m(2,s),.5);str(m(2,s),s>0?v(X1+.6,H+.45,Z0-1.4):v(HX-W/2-.6,h-.5,HZ-DP/2-1),.5);str(m(0,s),v(s*.25,6.75,-.75),1.1)}str(v(X0-.4,H+.12,Z0-1.62),v(X1+.65,H+.12,Z0-1.62),.12);str(v(HX-W/2+.2,h1-.12,HZ-DP/2-1.42),v(HX+W/2-.2,h1-.12,HZ-DP/2-1.42),.1);
  const w=new T.Mesh(mergeGeometries(wire),new T.MeshStandardMaterial({color:0x0c0c0c,roughness:.9}));g.add(w);const bm=new T.MeshStandardMaterial({color:0x3a2c18,emissive:0xffb460,emissiveIntensity:0});emis.push([bm,0,5]);const im=new T.InstancedMesh(new T.SphereGeometry(.052,8,6),bm,P.length),mt=new M4();P.forEach((p,i)=>im.setMatrixAt(i,mt.makeTranslation(p.x,p.y,p.z)));im.frustumCulled=false;g.add(im)}
 /* ---- lumière reçue : quads qui multiplient ce qu'ils couvrent (dst × (1+src)) : la matière garde son grain, sans vraie lampe ---- */
 {const c=LM.cv(256,128),x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,256,128);let q=x.createRadialGradient(64,64,0,64,64,63);q.addColorStop(0,'#fff');q.addColorStop(.35,'#8a8a8a');q.addColorStop(.7,'#262626');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,128,128);
  const im=x.getImageData(128,0,128,128);for(let j=0;j<128;j++)for(let i=0;i<128;i++){const u=(i-63.5)/64,w=(j+2)/128,e=u/(.25+.75*Math.sqrt(w)),a=Math.max(0,1-e*e),k=a*a*Math.pow(1-w,1.3)*Math.min(1,w*9)*255,p=(j*128+i)*4;im.data[p]=im.data[p+1]=im.data[p+2]=k;im.data[p+3]=255}x.putImageData(im,128,0);
  const t=LM.tx(c),mat=new T.MeshBasicMaterial({map:t,vertexColors:true,transparent:true,depthWrite:false,fog:false,toneMapped:false,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,polygonOffset:true,polygonOffsetFactor:-4}),L=[];
  const put=(w,h_,kind,M,k)=>{const p=new T.PlaneGeometry(w,h_),u=p.attributes.uv,cl=new Float32Array(12);for(let i=0;i<4;i++){u.setX(i,(kind+.01+u.getX(i)*.98)/2);cl.set([k,k*.62,k*.3],i*3)}p.setAttribute('color',new T.BufferAttribute(cl,3));p.applyMatrix4(M);L.push(p)},gr=(x,z,w,d,k)=>put(w,d,0,LM.mx(x,.075,z,-PI/2),k),wa=(x,y,z,w,h_,k,up)=>put(w,h_,1,LM.mx(x,y,z,0,PI,up?PI:0),k);
  // sol : devant la vitrine, sous le balcon, devant le garage, sous chaque mât
  gr(XC,-1.2,11,9,5.5);gr(XC,-.1,8,3.4,5);gr(HX,.2,8,5.5,4);gr(0,-4,17,15,5);gr(0,-1.6,9,5,3);gr(9.6,-2,5,5,2.6);for(const s of[-1,1])for(const a of[.7,1.1,1.5]){gr(s*13.5*Math.sin(a),-2-13.5*Math.cos(a),7,7,2.4)}
  // chaussée entre les flambeaux
  G.updateWorldMatrix(true,false);const iv=G.matrixWorld.clone().invert();for(const [p,t] of o.road)put(17,15,0,mul(iv,new M4().makeRotationFromEuler(new T.Euler(-Math.asin(t.y),Math.atan2(t.x,t.z),0,'YXZ')).setPosition(p.x,p.y+.11,p.z)).multiply(new M4().makeRotationX(-PI/2)),2);
  // murs : appliques du garage, pignon, maison
  for(const s of[-1,1])wa(s*3.0,1.5,-.24,2.6,2.7,9);wa(0,5.2,-.24,6.5,2.2,3);for(const q of[-.95,.95]){wa(HX+q,1.2,wz-.13,2.7,2.3,9);wa(HX+q,h1+1.05,wz-.13,2.5,2.1,8)}wa(HX,h+.9,wz-.13,4.4,2.6,5,true);
  const o_=new T.Mesh(mergeGeometries(L),mat);o_.renderOrder=2;g.add(o_);emis.push([{set emissiveIntensity(q){mat.color.setScalar(q);o_.visible=q>.03}},0,1])}
 SN.build(snowM,g);const e=K.finish(g,mergeGeometries);emis.push([e,.2,2.3]);return g}
