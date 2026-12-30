/* Hameau de ski (zone de neige) : chalets savoyards à pignon sur route, neige épaisse, cheminées qui fument,
   télésiège quatre places qui passe au-dessus de la route. Mêmes outils et matières que le campus (campus-arch.js). */
const PI=Math.PI,LU=.6705;
// [position sur la route, côté, distance au bord, largeur du pignon, profondeur, étages de bois, soubassement]
const PLAN=[
 [.6485,-1,21,8.8,10.5,1,'old'],[.6595,-1,19,11,13,2,'plast'],[.6635,-1,43,8.6,10,1,'old'],[.6785,-1,20,9.2,11,1,'plast'],[.6835,-1,41,10,11,2,'old'],
 [.6575,1,42,9.2,10.5,1,'plast'],[.6615,1,21,9,10.5,1,'old'],[.6805,1,21,11.4,13,2,'old'],[.6845,1,45,8.8,10,1,'plast'],[.6955,1,24,8.8,10.5,1,'old'],
 [.7105,1,22,9.4,11,1,'plast'],[.7145,-1,24,10.2,12,2,'old'],[.7335,-1,27,9,10.5,1,'plast'],[.7375,1,30,9,11,1,'old']];

export function alpinePlan({SP,SD,W,at,near,gh0,EX}){
 const list=[],ex=[],lamps=[],P=(u,o)=>{const i=at(u);return[SP[i].x+SD[i].x*o,SP[i].z+SD[i].z*o,i]};
 PLAN.forEach(([u,sd,off,w,dp,n,st],k)=>{const [x,z,i]=P(u,sd*(W+off)),[m,d]=near(x,z),r=Math.hypot(w,dp)/2+2.5;if(d<W+off-5||EX.some(e=>Math.hypot(e.x-x,e.z-z)<e.r+r-3))return;
  const y=gh0(x,z,SP[m].y,d)+.1,ry=Math.atan2(-sd*SD[i].x,-sd*SD[i].z)+[.13,-.1,.05,-.16][k%4];list.push({x,z,y,ry,w,dp,n,st,k,cl:u>.7?2:sd<0?0:1});ex.push({x,z,r,y:y-.05,flat:true})});
 for(const [u,o] of[[.6545,-13],[.6655,-12.5],[.6745,12.5],[.6765,-12.5],[.6655,13],[.6885,13],[.7065,13],[.7125,-13]]){const [x,z]=P(u,o);lamps.push([x,z])}
 // ligne du télésiège : gare aval à droite, pylônes de part et d'autre de la route, gare amont dans la pente
 const line=[31,14.5,-15.5,-52,-92,-134,-172].map((o,k)=>{const [x,z]=P(LU,0),i=at(LU),X=x+SD[i].x*o,Z=z+SD[i].z*o,[m,d]=near(X,Z);return{o,x:X,z:Z,y:gh0(X,Z,SP[m].y,d),h:k===0||k===6?4.6:k<3?11.6:10.2}});
 {const a=line[0];ex.push({x:a.x,z:a.z,r:9,y:a.y,flat:true})}for(let o=-24;o>-176;o-=13){const [x,z]=P(LU,o);ex.push({x,z,r:5,flat:false,pre:true})}
 return{list,ex,lamps,line,dir:SD[at(LU)].clone().setY(0).normalize(),u:LU}}

export function alpineBuild(o,A){const {T,S,ARCH,LM,QL,MOB,emis,mergeGeometries,snowM,puff}=o,V3=T.Vector3,M4=T.Matrix4,smoke=[],{face}=ARCH;let s0=91;const rr=()=>(s0=(s0*16807)%2147483647)/2147483647,mul=(a,b)=>new M4().multiplyMatrices(a,b),sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 const HO=0xd2a67c,BR=0x9a6a48,DK=0x6e4c36,SH=[0x8e2a22,0x2f5a3a,0x2e4a66,0x7a4a24];
 // nappe de neige : bords ronds, épaisseur irrégulière ; inn = bord sans arrondi (faîtage)
 const slab=(w,l,t,inn=0)=>{const nx=QL>1?14:7,nz=QL>1?26:12,g=new T.PlaneGeometry(1,1,nx,nz);g.rotateX(-PI/2);const p=g.attributes.position,a=rr()*9,b=rr()*9;for(let i=0;i<p.count;i++){let x=p.getX(i)*2,z=p.getZ(i)*2;const q=v=>Math.sign(v)*(1-Math.pow(1-Math.abs(v),1.7));x=q(x);z=q(z);const ex=inn&&x*inn>0?1:Math.pow(1-Math.pow(Math.abs(x),9),.42),ez=Math.pow(1-Math.pow(Math.abs(z),14),.42),X=x*w/2,Z=z*l/2,n=.13*Math.sin(X*1.1+a)*Math.cos(Z*.9+b)+.06*Math.sin(X*3.1+Z*2.3+a),out=inn?Math.max(0,-x*inn):0;
   p.setXYZ(i,X-(inn?inn*out**8*(.12+.12*Math.sin(Z*1.7+b)):0),(t*(1+n)+(inn?.12*out:0))*ex*ez-.16*out**10,Z)}g.computeVertexNormals();return g};
 const bump=()=>{const q=[];for(let k=0;k<=10;k++){const r=k/10;q.push(new T.Vector2(r,Math.exp(-4.2*r*r)-Math.exp(-4.2)*r))}return new T.LatheGeometry(q.reverse(),QL>1?18:10)};

 const chalet=(K,SN,M,c)=>{const {B,box,wall,glass,frame}=K,{w,dp,n,k}=c,base=c.st==='old'?B.old:B.plast,H1=2.7,H2=2.65,h=H1+n*H2,F=j=>mul(M,face(w,dp,j)),sc=SH[k%4],wd=k%3===1?0xb4835c:k%3?HO:0xc48e62,t=.47,ang=Math.atan(t),rh=w/2*t,
   ov=1.35,hr=w/2+ov,sl=hr/Math.cos(ang),ln=dp+3.6,U=.3,FU=j=>mul(M,face(w+U,dp+U,j));
  const win=(M1,x,y,ww,hh,D,room,shut,big)=>{const a=x-ww/2,f=x+ww/2,e=y,g=y+hh;frame(M1,a,e,f,g,-D+.06,big?DK:0xeadfcb,.065,big?Math.max(2,Math.round(ww/1.1)):2,big?1:2,.03);glass(M1,a,e,f,g,-D+.03,room,big?2:0,5);
    for(const s of[-1,1])box(B.wood,M1,.13,hh+.26,.09,x+s*(ww/2+.065),y+hh/2,.03,BR);box(B.wood,M1,ww+.5,.15,.12,x,g+.075,.04,BR);box(B.wood,M1,ww+.44,.09,.24,x,e-.045,.08,BR);SN.add(slab(ww+.4,.2,.09),0xffffff,mul(M1,LM.mx(x,e,.1)),0);
    if(shut)for(const s of[-1,1]){const cx=x+s*(ww/2+.15+ww*.25),m=QL>1?3:1;for(let q=0;q<m;q++)box(B.paint,M1,ww*.5/m-.008,hh+.04,.035,cx+(q-(m-1)/2)*ww*.5/m,y+hh/2,.05,sc);for(const v of[.18,.82])box(B.paint,M1,ww*.46,.08,.03,cx,e+hh*v,.08,sc)}};
  // rez-de-chaussée maçonné
  {const f=F(0),dw=1.15,gx=w*.22,o1=[[-w*.27-.75,.75,-w*.27+.75,2.2],[gx-dw/2,.1,gx+dw/2,2.3]];wall(base,f,-w/2,w/2,0,H1,o1,.3,0xffffff);win(f,-w*.27,.75,1.5,1.45,.3,[-w/2,0,0,2.5],false);
   for(let q=0;q<7;q++)box(B.wood,f,dw/7-.01,2.2,.06,gx-dw/2+(q+.5)*dw/7,1.2,-.2,BR);for(const v of[.5,1.2,1.9])box(B.wood,f,dw-.1,.13,.05,gx,v,-.15,DK);for(const s of[-1,1])box(B.wood,f,.2,2.4,.16,gx+s*(dw/2+.1),1.2,.03,DK);box(B.wood,f,dw+.7,.24,.2,gx,2.44,.04,DK);
   for(let q=0;q<2;q++)box(B.stone,f,2.2-q*.4,.15,1.2-q*.4,gx,.07+q*.13,.6-q*.2,0xd8d2c8);
   // tas de bûches sous le balcon
   const X0=-w/2+.35,nl=QL>1?11:6,sz=QL>1?.17:.3;if(w>8.9)for(let j=0;j<(QL>1?7:4);j++)for(let i=0;i<nl-(j&1);i++){const g=new T.CylinderGeometry(sz*.5,sz*.5,.5,7);g.rotateX(PI/2);B.wood.add(g,[0xe0b684,0xd0a06c,0xc99a70][(rr()*3)|0],mul(f,LM.mx(X0-.02+(i+(j&1)*.5)*sz,.12+j*sz*.88,.3+rr()*.06)),.12)}
   for(let q=0;q<3;q++){const x=w/2-.7-q*.24,cl=[0xd8342a,0x2a6fc0,0xe8b020][(q+k)%3];for(const s of[-1,1])box(B.paint,f,.075,1.75,.025,x+s*.045,.9,.22,cl,s*.025,-.1)}}
  for(const j of[1,2,3]){const f=F(j),ww=j%2?dp:w,o1=[[-ww*.25-.45,1.0,-ww*.25+.45,2.1],[ww*.25-.45,1.0,ww*.25+.45,2.1]];wall(base,f,-ww/2,ww/2,0,H1,o1,.3,0xffffff);for(const q of o1)win(f,(q[0]+q[2])/2,1.0,.9,1.1,.3,[q[0]-1,0,q[2]+1,2.5],false)}
  // étages en madriers, en léger surplomb
  for(let j=0;j<4;j++){const f=FU(j),ww=(j%2?dp:w)+U,o1=[],big=[];for(let l=0;l<n;l++){const y=H1+l*H2;if(j===0){big.push([-w*.13-1.25,y+.12,-w*.13+1.25,y+2.25]);o1.push([w*.3-.5,y+.85,w*.3+.5,y+2.1]);if(w>10)o1.push([-w*.38-.42,y+.85,-w*.38+.42,y+2.1])}else for(const x of[-ww*.27,ww*.27])o1.push([x-.5,y+.85,x+.5,y+2.05])}
   wall(B.wood,f,-ww/2,ww/2,H1,h,[...o1,...big],.22,wd);for(const q of o1)win(f,(q[0]+q[2])/2,q[1],q[2]-q[0],q[3]-q[1],.22,[q[0]-1.2,q[1]-.85,q[2]+1.2,q[1]+1.6],true);for(const q of big)win(f,(q[0]+q[2])/2,q[1],q[2]-q[0],q[3]-q[1],.22,[q[0]-1,q[1]-.1,q[2]+1,q[1]+2.4],false,true);
   for(let l=0;l<=n;l++)box(B.wood,f,ww+.1,.26,.16,0,H1+l*H2+(l===n?-.13:.02),.05,DK);
   // têtes de madriers croisés aux angles
   if(QL>0)for(const s of[-1,1])for(let y=H1+.3;y<h-.2;y+=.3)box(B.wood,f,.2,.24,.24,s*(ww/2+.02),y,.02,BR)}
  // pignons, pannes, toit, bandeaux
  for(const s of[-1,1]){const g=new T.ExtrudeGeometry(new T.Shape([[-w/2-U/2,0],[w/2+U/2,0],[0,rh+U/2*t]].map(q=>new T.Vector2(...q))),{depth:.2,bevelEnabled:false});g.translate(0,0,-.1);B.wood.add(g,wd,mul(M,LM.mx(0,h-.01,s*(dp/2+U/2-.1))),0)}
  {const f=FU(0);win(f,0,h+.25,1.5,Math.min(1.25,rh*.52),-.03,[-1.6,h,1.6,h+2],false);
   for(const [x,y] of[[0,rh-.1],[w*.25,rh/2-.12],[-w*.25,rh/2-.12],[w/2,-.12],[-w/2,-.12]])box(B.wood,M,.24,.28,ln-.4,x,h+y,0,BR);for(const s of[-1,1])if(QL>0)box(B.wood,f,.14,1.3,.14,s*w*.25,h+rh/2-.75,.55,BR,0,.75)}
  for(const s of[-1,1]){const R=mul(M,LM.mx(s*hr/2,h+rh-t*hr/2+.12,0,0,0,-s*ang));box(B.wood,R,sl,.14,ln,0,0,0,DK);for(const z of[-1,1]){box(B.wood,R,sl,.32,.07,0,.02,z*ln/2,BR);}box(B.wood,R,.07,.26,ln,s*sl/2,.0,0,BR);SN.add(slab(sl+.34,ln+.25,.56,-s),0xffffff,mul(R,LM.mx(s*.12,.07,0)),0);
   SN.add(new T.PlaneGeometry(.5,ln+.1).rotateX(PI/2),0xffffff,mul(R,LM.mx(s*(sl/2+.05),.06,0)),0);
   if(QL>0)for(let z=-ln/2+.2;z<ln/2;z+=.16+rr()*.3){const l=.12+rr()*rr()*.75,g=new T.ConeGeometry(.022+l*.03,l,5);g.rotateX(PI);B.paint.add(g,0xd6e8f4,mul(M,LM.mx(s*(hr+.13),h+rh-t*hr+.02-l/2,z)),0)}}
  // balcons : dalle, consoles, garde-corps à planches découpées, neige sur la main courante
  for(let l=0;l<n;l++){const f=FU(0),y=H1+l*H2,D=1.35,bw=w+U-.1;box(B.wood,f,bw,.16,D,0,y,D/2,BR);for(let q=0;q<=4;q++){const x=-bw/2+.3+q*(bw-.6)/4;box(B.wood,f,.16,.2,D,x,y-.17,D/2,DK);if(QL>0)box(B.wood,f,.12,1.1,.12,x,y-.6,.42,DK,0,.8)}
   for(const v of[.2,1.02])box(B.wood,f,bw,.1,.09,0,y+v,D-.05,DK);const nb=Math.round(bw/(QL>1?.19:.4));for(let q=0;q<nb;q++){const x=-bw/2+(q+.5)*bw/nb,bb=bw/nb*.74;if(QL>1){box(B.wood,f,bb,.26,.035,x,y+.35,D-.05,wd);box(B.wood,f,bb*.5,.18,.035,x,y+.56,D-.05,wd);box(B.wood,f,bb,.3,.035,x,y+.8,D-.05,wd)}else box(B.wood,f,bb,.76,.035,x,y+.6,D-.05,wd)}
   for(const s of[-1,1]){for(const v of[.2,1.02])box(B.wood,f,.09,.1,D,s*(bw/2-.04),y+v,D/2,DK);for(let q=0;q<5;q++)box(B.wood,f,.035,.76,.17,s*(bw/2-.04),y+.6,.15+q*.25,wd);box(B.wood,f,.15,H2,.15,s*(bw/2-.1),y+H2/2,D-.08,DK)}
   SN.add(slab(bw+.05,.24,.15),0xffffff,mul(f,LM.mx(0,y+1.07,D-.05)),0)}
  // cheminée de pierre
  {const x=w*.2,z=-dp*.12,y=h+rh-x*t;box(B.old,M,.85,2.4,.75,x,y+.55,z,0xffffff);box(B.stone,M,1.05,.12,.95,x,y+1.75,z,0xd8d2c8);for(const s of[-1,1])box(B.stone,M,.12,.3,.7,x+s*.36,y+1.95,z,0xd8d2c8);box(B.stone,M,1.1,.08,1,x,y+2.13,z,0xd8d2c8);SN.add(slab(1.15,1.05,.32),0xffffff,mul(M,LM.mx(x,y+2.17,z)),0);if(k%3!==2)smoke.push(new V3(x,y+2.2,z).applyMatrix4(M))}
  // congères contre les murs
  for(const [x,z,a,b,e] of[[-w/2-.6,0,1.9,.95,dp*.55],[w/2+.6,-1,1.9,.8,dp*.6],[0,-dp/2-.6,w*.6,1.1,2.2],[-w*.5,dp/2+1.4,1.6,.55,1.7],[w*.52,dp/2+1.8,1.7,.7,1.9]])SN.add(bump(),0xffffff,mul(M,new M4().makeScale(a,b,e).setPosition(x,-.12,z)),0)};

 const groups=[];for(const cl of[0,1,2]){const L=A.list.filter(c=>c.cl===cl);if(!L.length)continue;const g=new T.Group(),K=ARCH.kit(1,1,1),SN=LM.mg(),c0=L[0],y0=Math.min(...L.map(c=>c.y));g.position.set(c0.x,y0-.1,c0.z);g.rotation.y=c0.ry;g.userData.twin=1;S.add(g);g.updateMatrixWorld();const inv=g.matrixWorld.clone().invert(),from=smoke.length;
  for(const c of L)chalet(K,SN,mul(inv,new M4().makeRotationY(c.ry).setPosition(c.x,c.y-.1,c.z)),c);for(let i=from;i<smoke.length;i++)smoke[i].applyMatrix4(g.matrixWorld);
  const e=K.finish(g,mergeGeometries);emis.push([e,2.2,2.6]);const m=SN.build(snowM,g);if(m)m.castShadow=QL>0;groups.push(g)}
 const lift=liftBuild();smokeUpd(0);return{upd:t=>{lift(t);smokeUpd(t)},show:v=>{for(const i of lift.I)i.visible=v;if(smokeUpd.p)smokeUpd.p.visible=v}};

 /* ---- télésiège ---- */
 function liftBuild(){const g=new T.Group(),K=ARCH.kit(1,1,1),{B,box}=K,SN=LM.mg(),P=A.line,a=P[0],up=A.dir.clone().multiplyScalar(-1);g.position.set(a.x,a.y,a.z);g.rotation.y=Math.atan2(up.x,up.z);S.add(g);g.updateMatrixWorld();
  // repère : +z suit la ligne (vers l'amont), x de part et d'autre
  const Q=P.map(p=>({z:a.o-p.o,y:p.y-a.y,h:p.h})),GR=0x9aa4aa,RD=0xb3261e,I=new M4(),X=2.5,at=(x,y,z,r=0)=>new M4().makeRotationY(r).setPosition(x,y,z),cy=(b,rt,rb,h,x,y,z,c,sg=12,rx=0,ry=0,rz=0)=>b.add(new T.CylinderGeometry(rt,rb,h,sg),c,LM.mx(x,y,z,rx,ry,rz),0);
  Q.forEach((q,k)=>{if(k===0||k===6)return;const y=q.y-.6,H=q.h+.9;cy(B.paint,.24,.4,H,0,y+H/2,q.z,GR,14);cy(B.conc,.75,.8,.7,0,y+.55,q.z,0xffffff,14);box(B.paint,I,X*2+1.6,.26,.34,0,q.y+q.h+.55,q.z,GR);SN.add(slab(X*2+1.6,.42,.2),0xffffff,LM.mx(0,q.y+q.h+.68,q.z),0);SN.add(bump(),0xffffff,new M4().makeScale(1.7,.8,1.7).setPosition(0,q.y-.1,q.z),0);
   for(const s of[-1,1]){box(B.paint,I,.1,.42,.1,s*X,q.y+q.h+.25,q.z,GR);box(B.paint,I,.1,.14,2.5,s*X,q.y+q.h+.02,q.z,RD);const nw=QL>1?6:4;for(let j=0;j<nw;j++)cy(B.paint,.17,.17,.12,s*X+.02,q.y+q.h-.12,q.z-1.05+j*2.1/(nw-1),0x1c1e20,QL>1?14:8,0,0,PI/2);
    if(QL>0){box(B.paint,I,.5,.04,3,s*(X+.55),q.y+q.h+.5,q.z,0x4a5258);box(B.paint,I,.03,.03,3,s*(X+.8),q.y+q.h+1.4,q.z,0x4a5258);for(const e of[-1.4,0,1.4])box(B.paint,I,.03,.9,.03,s*(X+.8),q.y+q.h+.95,q.z+e,0x4a5258)}}
   if(QL>1)for(let v=.8;v<H-.4;v+=.33)box(B.paint,I,.36,.025,.025,0,y+v,q.z+.48,GR);for(const s of[-1,1])box(B.paint,I,.03,H-1,.03,s*.18,y+H/2,q.z+.48,GR)});
  // gares : massifs, poulie, capotage arrondi, cabine vitrée
  for(const k of[0,6]){const q=Q[k],s=k?-1:1,M=at(0,q.y-(k?.3:0),q.z,k?PI:0),W0=6.4,L0=8.6,yb=3.9;for(const z of[-2.2,1.6]){box(B.conc,M,1.0,yb,.9,0,yb/2,z,0xffffff)}box(B.paint,M,.7,.5,L0-1,0,yb+.1,-.2,0x4a5258);
   const w1=new T.TorusGeometry(X,.13,8,QL>1?36:18);w1.rotateX(PI/2);B.paint.add(w1,RD,mul(M,LM.mx(0,4.55,0)),0);for(let j=0;j<6;j++)box(B.paint,M,X*2,.1,.12,0,4.55,0,GR),0;for(const r of[0,PI/3,2*PI/3])B.paint.add(new T.BoxGeometry(X*2,.1,.16),GR,mul(M,LM.mx(0,4.55,0,0,r,0)),0);
   const sh=new T.Shape();sh.moveTo(-W0/2,0);sh.lineTo(-W0/2,.7);sh.quadraticCurveTo(-W0/2,1.75,-W0/2+1.2,1.85);sh.lineTo(W0/2-1.2,1.85);sh.quadraticCurveTo(W0/2,1.75,W0/2,.7);sh.lineTo(W0/2,0);sh.closePath();const cg=new T.ExtrudeGeometry(sh,{depth:L0-.8,bevelEnabled:true,bevelThickness:.4,bevelSize:.35,bevelSegments:QL>1?4:2,curveSegments:8});cg.translate(0,0,-(L0-.8)/2-.6);B.paint.add(cg,0xe8ecee,mul(M,LM.mx(0,5.0,0)),0);
   for(const e of[-1,1])box(B.paint,M,.05,.42,L0-1.2,e*(W0/2+.36),5.55,-.6,RD);SN.add(slab(W0-.5,L0-.3,.5),0xffffff,mul(M,LM.mx(0,7.1,-.6)),0);
   // cabine de conduite
   const C=mul(M,at(-5.4,0,.6)),cw=2.8,f=j=>mul(C,face(cw,cw,j));for(let j=0;j<4;j++){box(B.wood,f(j),cw,1.1,.1,0,.55,0,HO);box(B.wood,f(j),cw,.35,.1,0,2.35,0,HO);K.frame(f(j),-cw/2,1.1,cw/2,2.2,0,DK,.08,2,1);K.glass(f(j),-cw/2,1.1,cw/2,2.2,-.03,[-cw/2,0,cw/2,2.5],2,2.6)}box(B.wood,C,3.6,.14,3.6,0,2.6,0,DK);SN.add(slab(3.8,3.8,.42),0xffffff,mul(C,LM.mx(0,2.66,0)),0);
   for(let j=0;j<7;j++)for(const e of[-1,1]){box(B.paint,M,.07,1.15,.07,e*3.7,.55,2.5+j*1.1,0xe07a1a);if(j<6)for(const v of[.55,1.05])box(B.paint,M,.03,.05,1.1,e*3.7,v,3.05+j*1.1,0xe07a1a)}}
  // panneau de la gare aval
  {const c=LM.cv(1024,160),x=c.getContext('2d');x.fillStyle='#b3261e';x.fillRect(0,0,1024,160);x.fillStyle='#fff';x.font='800 104px "Saira Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('TÉLÉSIÈGE',512,86);const t=LM.tx(c,true),m=new T.MeshStandardMaterial({map:t,roughness:.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.12});emis.push([m,.12,.8]);for(const s of[-1,1]){const p=new T.Mesh(new T.PlaneGeometry(4.6,.72),m);p.position.set(0,5.75,s>0?4.13:-5.33);if(s<0)p.rotation.y=PI;g.add(p)}}
  // câbles porteurs en chaînette et trajet fermé des sièges
  const seg=(k,f)=>{const p=Q[k],q=Q[k+1],l=q.z-p.z,ya=p.y+p.h-(k===0?.05:.3),yb=q.y+q.h-(k===5?.05:.3);return new V3(0,ya+(yb-ya)*f-l*.055*f*(1-f),p.z+l*f)},pts=[];for(let k=0;k<6;k++)for(let j=0;j<10;j++)pts.push(seg(k,j/10));pts.push(seg(5,1));
  const loop=[];for(const p of pts)loop.push(new V3(X,p.y,p.z));const zE=pts.at(-1).z,yE=pts.at(-1).y,y0=pts[0].y;for(let j=1;j<10;j++)loop.push(new V3(X*Math.cos(j/10*PI),yE,zE+X*Math.sin(j/10*PI)));for(const p of pts.slice().reverse())loop.push(new V3(-X,p.y,p.z));for(let j=1;j<10;j++)loop.push(new V3(-X*Math.cos(j/10*PI),y0,-X*Math.sin(j/10*PI)));
  const cab=(b,p,q)=>{const d=q.clone().sub(p),l=d.length(),gg=new T.CylinderGeometry(.032,.032,l,5,1,true),m=new M4().compose(p.clone().add(q).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()),new V3(1,1,1));b.add(gg,0x2a2d30,m,0)};for(let j=0;j<loop.length;j++)cab(B.paint,loop[j],loop[(j+1)%loop.length]);
  const e=K.finish(g,mergeGeometries);emis.push([e,2.2,2.6]);SN.build(snowM,g);
  // siège quatre places ; skieurs assis à la montée
  const ch=LM.mg(),BK=0x23262a,b=(w,h,d,x,y,z,c,rx=0)=>ch.box(w,h,d,x,y,z,c,0,rx);b(.07,1.9,.07,0,-.95,0,GR);b(.1,.22,.3,0,-.02,0,BK);b(2.0,.07,.07,0,-1.9,0,GR);for(const s of[-1,1]){b(.06,.95,.06,s*1.0,-2.35,-.02,GR);b(.06,.06,.5,s*1.0,-2.78,.2,GR);b(.045,.045,.75,s*.98,-2.35,.3,GR)}b(2.0,.09,.5,0,-2.78,.24,BK);b(2.0,.5,.08,0,-2.42,-.04,RD,-.12);b(2.0,.045,.045,0,-2.36,.66,GR);b(1.9,.04,.04,0,-3.3,.8,GR);for(const s of[-.5,.5])b(.04,1.0,.04,s,-2.85,.74,GR);b(2.0,.05,.46,0,-2.71,.24,0xf2f6fa);
  const sk=LM.mg();for(const [x,c,c2] of[[-.62,0xd84a1c,0x20242c],[-.1,0x1f7fb8,0x2a2320],[.55,0xe0b21e,0x26323c]]){const add=(gg,cl,X1,Y1,Z1,rx=0)=>sk.add(gg,cl,LM.mx(X1,Y1,Z1,rx),0);add(new T.CapsuleGeometry(.19,.36,4,9),c,x,-2.32,.18);add(new T.SphereGeometry(.14,12,9),[0xf0f0f0,0x222222,0xb02020][Math.abs(Math.round(x*2))%3],x,-1.88,.2);add(new T.BoxGeometry(.2,.07,.06),0x1a1208,x,-1.89,.33);for(const s of[-1,1]){add(new T.CapsuleGeometry(.085,.36,3,7),c2,x+s*.1,-2.62,.46,PI/2);add(new T.CapsuleGeometry(.075,.36,3,7),c2,x+s*.1,-2.92,.7,-.12);add(new T.BoxGeometry(.13,.16,.3),0xd8dce0,x+s*.1,-3.2,.74);add(new T.BoxGeometry(.075,.025,1.65),c,x+s*.1,-3.29,.85,.09);add(new T.CapsuleGeometry(.06,.34,3,7),c,x+s*.21,-2.3,.34,1.1)}}
  const mt=new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.15}),tot=[0];for(let j=0;j<loop.length;j++)tot.push(tot[j]+loop[j].distanceTo(loop[(j+1)%loop.length]));const LT=tot.at(-1),N=Math.round(LT/(MOB?26:17)),inst=(bag,n)=>{const q=new T.Group(),m=bag.build(mt,q),i=new T.InstancedMesh(m.geometry,mt,n);i.castShadow=QL>0;i.frustumCulled=false;g.add(i);return i},cI=inst(ch,N),sI=inst(sk,N);
  const v=new V3(),m4=new M4(),q4=new T.Quaternion(),e3=new T.Euler(),one=new V3(1,1,1),pt=d=>{d=((d%LT)+LT)%LT;let a0=0,b0=loop.length;while(b0-a0>1){const c=(a0+b0)>>1;tot[c]<=d?a0=c:b0=c}const p=loop[a0],q=loop[(a0+1)%loop.length],f=(d-tot[a0])/(tot[a0+1]-tot[a0]);v.lerpVectors(p,q,f);return Math.atan2(q.x-p.x,q.z-p.z)};
  const half=tot[pts.length-1];const run=t=>{let n=0;for(let j=0;j<N;j++){const d=((t*2.3+j*LT/N)%LT+LT)%LT,r=pt(d);e3.set(0,r,Math.sin(t*.9+j*2.1)*.025);q4.setFromEuler(e3);m4.compose(v,q4,one);cI.setMatrixAt(j,m4);if(d>7&&d<half-6&&(j*7)%5<3)sI.setMatrixAt(n++,m4)}sI.count=n;cI.instanceMatrix.needsUpdate=sI.instanceMatrix.needsUpdate=true};run.I=[cI,sI];return run}

 /* ---- fumée des cheminées ---- */
 function smokeUpd(t){if(!smokeUpd.p){const n=smoke.length*9,g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*4),4));const m=new T.PointsMaterial({size:3.4,map:puff,vertexColors:true,transparent:true,depthWrite:false}),p=new T.Points(g,m);p.frustumCulled=false;S.add(p);smokeUpd.p=p}
  const P=smokeUpd.p.geometry.attributes.position,C=smokeUpd.p.geometry.attributes.color;smoke.forEach((s,k)=>{for(let j=0;j<9;j++){const f=(t*.07+j/9+k*.37)%1,i=k*9+j;P.setXYZ(i,s.x+f*f*3.4+Math.sin(f*7+k+j)*.3*f,s.y+f*6.5,s.z+f*1.2);C.setXYZW(i,.8,.79,.82,.6*sm(0,.08,f)*(1-f)**1.4)}});P.needsUpdate=C.needsUpdate=true}
}
