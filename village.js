/* Village de Félines et fermes : rue de maisons mitoyennes, place pavée, fontaine, église à clocher.
   Mêmes outils et matières que le campus (campus-arch.js). Repère du village : +z vers la route, x le long de la route, origine sur l'axe de la route. */
const PI=Math.PI;
const OCH=[0xe6c48c,0xf0dcb4,0xdca880,0xe9cf9c,0xd8b9a0,0xf2e6cc],VOL=[0x5f7f86,0x6d7f58,0x7c4a36,0x8a98a0,0x4d6678,0x8d7b5c];
// [x, façade (distance à l'axe), largeur, profondeur, niveaux, matière, rotation (quarts de tour), rez-de-chaussée]
const PLAN=[
 [-33.4,21,7.4,9,2,'old',0,'arch'],[-26.6,20.6,6.2,8.4,3,0,0,'door'],[-19.6,21.1,7.8,9,2,1,0,'shop'],[-12.8,20.5,5.8,8.6,3,'plast',0,'door'],
 [15.4,20.6,6.6,8.8,3,2,0,'shop'],[22.7,21.1,8,9,2,'plast',0,'arch'],[29.6,20.5,5.8,8.4,3,3,0,'door'],[36.0,21.2,7,9,2,'old',0,'door'],
 [-14.6,35.5,7,8,2,4,1,'door'],[-14.8,43.4,8.2,8,3,'old',1,'arch'],[17.2,34.8,7.2,8,3,5,-1,'door'],[17,43,8,8.4,2,'plast',-1,'shop'],
 [-35,42,8.4,8,2,'plast',.12,'door'],[-26,50,7,8,3,3,-.08,'door'],[28,40,7.6,8,3,'old',.1,'door'],[37.6,45,8,8.6,2,0,-.12,'arch'],[-38,60,7.4,8,3,1,.1,'door'],[30,57,8.4,8.4,3,4,-.1,'door'],[42,63,7.4,8,3,'plast',.08,'door']];
const NIV=2.75,H0=.55;

export function villagePlan({T,SP,SD,W,i,near,gh0}){
 const c=SP[i].clone(),r=SD[i].clone().setY(0).normalize(),yaw=Math.atan2(-r.x,-r.z),ax=new T.Vector3(Math.cos(yaw),0,-Math.sin(yaw)),P=(x,o)=>[c.x+ax.x*x+r.x*o,c.z+ax.z*x+r.z*o],
  roadY=x=>{const [px,pz]=P(x,0),[n]=near(px,pz);return SP[n].y},houses=[],ex=[],trees=[],walls=[],lamps=[];
 PLAN.forEach(([x,o,w,dp,n,st,rot,gf],k)=>{const q=Math.abs(rot)===1,front=o<36&&!q||q,oc=q?o:o+dp/2,xc=q?x:x,[wx,wz]=P(xc,oc),[ni,d]=near(wx,wz),y=q||o<22?roadY(x)+.12:gh0(wx,wz,SP[ni].y,d)+.25,ry=yaw+(q?rot*PI/2:rot),h=n*NIV+H0;
  houses.push({x:wx,z:wz,lx:xc,lz:-oc,w,dp,h,n,st,gf,ch:false,ry,lr:q?rot*PI/2:rot,y,k});ex.push({x:wx,z:wz,r:Math.hypot(w,dp)/2+2.5,y:y-.05,flat:true})});
 const Y=roadY(2)+.12;for(const [x,o,rad] of[[-5,20,6.5],[9,20,6.5],[2,30,13],[2,45,13],[2,58,11]]){const [ex_,ez]=P(x,o);ex.push({x:ex_,z:ez,r:rad,y:Y-.05,flat:true})}
 const [cx,cz]=P(2,57);houses.push({x:cx,z:cz,lx:2,lz:-57,w:9,dp:18,h:8.4,ch:true,ry:yaw,lr:0,y:Y,k:99});
 for(const [x,o,k,g] of[[-6.5,27,1.7,1],[10.4,29,1.8,1],[-45,34,2.3,0],[48,36,2.5,0],[-20,64,2.6,0],[20,66,2.4,0],[-47,54,2.6,0],[8,76,2.7,0],[-8,78,2.5,0],[52,56,2.6,0]]){const [a,b]=P(x,o);trees.push([a,b,k,g?[.4,.55,.2,.25]:[.34,.5,.2,.2]])}
 const seg=(a,b,o,h)=>{const [x0,z0]=P(a,o),[x1,z1]=P(b,o);walls.push([x0,z0,x1,z1,h,.46])};seg(-37,-10.5,14.6,.72);seg(14,39.5,14.6,.72);seg(-52,-40,22,1.0);seg(43,56,22,1.0);seg(-46,-30,37,1.1);seg(24,46,36,1.1);
 for(const x of[-35,-24,-13.5,16.6,27,38])lamps.push(P(x,15.3));for(const [x,o] of[[-8.5,22],[12,22],[-8.6,40],[12,40]])lamps.push(P(x,o));
 return{houses,ex,trees,walls,lamps,o:c,yaw,roadY,Y}}

export const toolkit=(o,K)=>{const {T,LM,QL,ARCH}=o,{B,box,wall,glass,frame}=K,V2=T.Vector2,{face,loc,tileRoofG}=ARCH;let s0=313;const rr=()=>(s0=(s0*16807)%2147483647)/2147483647,mul=(a,b)=>new T.Matrix4().multiplyMatrices(a,b);
 const Bx=(b,M,w,h,d,x,y,z,c,rx=0,ry=0,rz=0,uv)=>{const g=new T.BoxGeometry(w,h,d);if(uv){const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*uv[0],u.getY(i)*uv[1])}b.add(g,c,mul(M,LM.mx(x,y,z,rx,ry,rz)),.04)};
 const tri=(b,M,w,h,d,c)=>{const g=new T.ExtrudeGeometry(new T.Shape([new V2(-w/2,0),new V2(w/2,0),new V2(0,h)]),{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);b.add(g,c,M,0)};
 const ST=0xe9dcc6,D=.26;
 // fenêtre : tableau de pierre, deux vantaux à petits bois, volets de planches (parfois tirés)
 const sash=(M,q,sc,room,shut=true)=>{const [a,e,f,g]=q,ww=f-a,hh=g-e,x=(a+f)/2,y=(e+g)/2;for(const s of[-1,1])box(B.stone,M,.17,hh+.02,.07,x+s*(ww/2+.085),y,.012,ST);box(B.stone,M,ww+.46,.22,.08,x,g+.11,.016,ST);box(B.stone,M,ww+.4,.09,.24,x,e-.045,.05,ST);
  const cl=shut&&rr()<.13;if(!cl){frame(M,a,e,f,g,-D+.05,0xe4ddcf,.06,2,3,.03);glass(M,a,e,f,g,-D+.03,room,0,4)}
  if(shut)for(const s of[-1,1]){const sw=ww/2-.01,op=cl?-s*0:0,cx=cl?x+s*sw/2:x+s*(ww/2+sw/2+.05),d=cl?-.05:.06;if(QL>0)for(let k=0;k<4;k++)box(B.paint,M,sw/4-.008,hh+.02,.032,cx+(k-1.5)*sw/4,y,d,sc);else box(B.paint,M,sw,hh,.032,cx,y,d,sc);for(const v of[.2,.8])box(B.paint,M,sw-.04,.09,.03,cx,e+hh*v,d+.028,sc);if(QL>0)box(B.paint,M,Math.hypot(sw,hh*.56)-.12,.08,.026,cx,y,d+.027,sc,s*Math.atan2(hh*.56,sw))}};
 const planks=(M,x0,x1,y0,y1,d,c)=>{const n=Math.max(3,Math.round((x1-x0)/.17));for(let k=0;k<n;k++)box(B.paint,M,(x1-x0)/n-.01,y1-y0,.05,x0+(k+.5)*(x1-x0)/n,(y0+y1)/2,d,c);for(const v of[.18,.5,.85])box(B.paint,M,x1-x0-.06,.1,.04,(x0+x1)/2,y0+(y1-y0)*v,d+.04,c)};
 // toit de tuiles canal, faîtage, génoise, gouttière, descente
 const roof=(M,w,dp,h,tl,c)=>{const t=.4,rh=dp/2*t,ang=Math.atan(t),lx=w+.36,hr=dp/2+.42,sl=hr/Math.cos(ang);for(const s of[-1,1]){const yc=h+rh-t*hr/2+.1,zc=s*hr/2;Bx(B.canal,M,lx,.12,sl,0,yc,zc,tl,s*ang,0,0,[lx,sl]);
   if(QL===2){const g=tileRoofG(lx,sl,{p:.2,A:.028,r:.42,t:.03,us:1,ox:.1,sx:3,sr:1,prof:'canal'});if(s<0)g.rotateY(PI);B.canal.add(g,tl,mul(M,LM.mx(0,yc+.1,zc,s*ang,0,0)),0)}
   if(QL>0){for(let j=0;j<2;j++)for(let x=-w/2+.1;x<w/2;x+=.23){const g=new T.CylinderGeometry(.1,.1,.22+j*.12,QL>1?7:5,1,true,PI/2,PI);g.rotateX(PI/2);B.canal.add(g,0xd8b49c,mul(M,LM.mx(x,h+.0+j*.15,s*(dp/2+.08+j*.08))),.08)}}
   Bx(B.stone,M,w,.1,.16,0,h-.13,s*(dp/2+.04),ST);
   B.paint.add(new T.CylinderGeometry(.065,.065,lx,8,1,false,0,PI),0x8d9498,mul(M,LM.mx(0,h+.17,s*(hr+.05),0,0,PI/2)),0);B.paint.cyl;B.paint.add(new T.CylinderGeometry(.04,.04,h,7),0x8d9498,mul(M,LM.mx(-s*(w/2-.16),h/2+.1,s*(dp/2+.07))),0)}
  for(let x=-lx/2;x<lx/2-.05;x+=.4)B.canal.add(new T.CylinderGeometry(.12,.14,.44,7),tl,mul(M,LM.mx(x+.2,h+rh+.13,0,0,0,PI/2)),.1);
  for(const s of[-1,1])tri(c[0],mul(M,LM.mx(s*(w/2-.13),h-.02,0,0,PI/2,0)),dp,rh,.26,c[1]);return rh};
 const chimney=(M,x,y,z,c)=>{Bx(c[0],M,.72,2.0,.52,x,y+.6,z,c[1]);Bx(B.stone,M,.88,.1,.68,x,y+1.62,z,ST);for(const s of[-1,1])Bx(B.canal,M,.3,.04,.6,x+s*.13,y+1.86,z,0xd8b49c,0,0,s*.75,[.3,.6]);for(const s of[-1,1])Bx(B.stone,M,.1,.2,.5,x+s*.3,y+1.74,z,ST)};
 /* une maison complète ; free = pignons visibles à ouvrir */
 const house=(M0,hs)=>{const {w,dp,n,st,gf,k}=hs,h=hs.h,b=st==='old'?B.old:st==='plast'?B.plast:B.conc,c=typeof st==='number'?OCH[st]:0xffffff,cw=[b,c],sc=VOL[(k*5+2)%VOL.length],F=j=>mul(M0,face(w,dp,j)),nc=Math.max(2,Math.round(w/2.5)),dx=w/nc,X=j=>(j-(nc-1)/2)*dx,DR=0x5b3a26;
  const f0=F(0),op=[],win=[],g0=nc>>1,big=[];
  for(let l=0;l<n;l++)for(let j=0;j<nc;j++){const top=l===n-1&&n===3,wh=top?.95:1.42,y=l*NIV+(top?1.15:.98);if(!l){if(gf==='shop'&&j<nc-1){if(!j)big.push(['shop',X(0)-.85,.25,X(nc-2)+.85,2.5]);continue}if(gf==='arch'&&j===0){big.push(['arch',X(0)-1.15,0,X(0)+1.15,2.55]);continue}if((gf==='door'?j===g0:j===nc-1)){big.push(['door',X(j)-.5,.12,X(j)+.5,2.3]);continue}}win.push([X(j)-.48,y,X(j)+.48,y+wh])}
  for(const q of big)op.push(q.slice(1));for(const q of win)op.push(q);wall(b,f0,-w/2,w/2,0,h,op,D,c);
  for(const q of win)sash(f0,q,sc,[q[0]-1,Math.floor(q[1]/NIV)*NIV,q[2]+1,Math.floor(q[1]/NIV)*NIV+2.6]);
  for(const [t,a,e,f,g] of big){const x=(a+f)/2;if(t==='door'){planks(f0,a,f,e,g-.35,-D+.04,sc);frame(f0,a,g-.33,f,g,-D+.05,0xe4ddcf,.05,3,1);glass(f0,a,g-.33,f,g,-D+.03,[a-1,0,f+1,2.6],2,4);for(const s of[-1,1])box(B.stone,f0,.2,g-.02,.09,x+s*(.6),g/2,.02,ST);box(B.stone,f0,1.5,.26,.1,x,g+.13,.025,ST);box(B.stone,f0,1.5,.12,.5,x,.06,.2,ST);box(B.paint,f0,.05,.05,.06,x+.36,1.15,-D+.1,0x222222);
     box(B.paint,f0,.16,.26,.16,x+.95,2.25,.2,0x26282a);box(B.paint,f0,.04,.04,.2,x+.95,2.42,.1,0x26282a)}
   if(t==='arch'){for(const s of[-1,1])planks(f0,s<0?a:x+.01,s<0?x-.01:f,e,g,-D+.04,DR);for(const s of[-1,1])for(let j=0;j<6;j++)box(B.stone,f0,j%2?.26:.38,.41,.1,x+s*(1.15+(j%2?.13:.19)),.21+j*.425,.025,ST);for(let j=-3;j<=3;j++)box(B.stone,f0,.36,j?.36:.44,j?.1:.15,x+j*.37,g+.2,.028,ST)}
   if(t==='shop'){const m=Math.max(2,Math.round((f-a)/1.1));frame(f0,a,e,f,g,-D+.07,sc,.08,m,1,.06,.1);box(B.paint,f0,f-a,.4,.05,x,e+.2,-D+.08,sc);glass(f0,a,e+.4,f,g,-D+.04,[a-.5,0,f+.5,2.7],2,6);box(B.paint,f0,f-a+.5,.42,.1,x,g+.24,.05,sc);box(B.stone,f0,f-a+.3,.25,.12,x,.13,.02,ST);
     // store banne rayé
     const nb=Math.round((f-a+.4)/.3);for(let j=0;j<nb;j++){const xx=a-.2+(j+.5)*(f-a+.4)/nb;box(B.paint,f0,(f-a+.4)/nb,.02,1.25,xx,g-.12,.62,j%2?0xf0e8d8:0xa83a2c,0,.32);box(B.paint,f0,(f-a+.4)/nb,.2,.015,xx,g-.41,1.21,j%2?0xf0e8d8:0xa83a2c)}}}
  {const M=F(2),op2=[];for(let l=0;l<n;l++)for(let j=0;j<nc;j+=l?1:2)op2.push([X(j)-.45,l*NIV+1.05,X(j)+.45,l*NIV+2.25]);wall(b,M,-w/2,w/2,0,h,op2,D,c);for(const q of op2)sash(M,q,sc,[q[0]-1,q[1]-1,q[2]+1,q[3]+.4],false)}
  for(const j of[1,3]){const M=F(j),o2=[];for(let l=0;l<n;l++)if((k*3+l+j)%4)o2.push([-.42+(l%2?.9:-.7),l*NIV+1.05,.42+(l%2?.9:-.7),l*NIV+2.3]);wall(b,M,-dp/2,dp/2,0,h,o2,D,c);for(const q of o2)sash(M,q,sc,[q[0]-1,q[1]-1,q[2]+1,q[3]+.4],true)}
  // soubassement et chaînes d'angle
  for(let j=0;j<4;j++){const M=F(j),ww=j%2?dp:w;if(j)box(B.old,M,ww+.06,.62,.08,0,.25,.0,0xd8d4cc);else{let x0=-w/2-.03;for(const [,a,,f] of[...big].sort((p,q)=>p[1]-q[1])){if(a-.2>x0)box(B.old,M,a-.2-x0,.62,.08,(a-.2+x0)/2,.25,0,0xd8d4cc);x0=f+.2}if(w/2>x0)box(B.old,M,w/2+.03-x0,.62,.08,(w/2+.03+x0)/2,.25,0,0xd8d4cc)}
   if(st!=='plast'&&QL>0)for(const s of[-1,1])for(let i=0,y=.56;y<h-.5;i++,y+=.44){const l=(i+j)%2?.58:.36;box(B.stone,M,l,.42,.06,s*(ww/2+.03-l/2),y+.22,.0,ST)}}
  const tl=[0xd6d2cc,0xe8d8cc,0xc4c0ba,0xf0e2d4][k%4],rh=roof(M0,w,dp,h,tl,cw);chimney(M0,w*(k%2?.3:-.28),h+rh*.75,dp*.12,cw);
  // balcon de fer forgé et jardinières
  if(n===3&&QL>0&&k%2){const x=X(g0),y=NIV+.86;box(B.stone,f0,1.8,.1,.62,x,y,.3,ST);for(let j=0;j<=14;j++)box(B.paint,f0,.02,.85,.02,x-.86+j*.123,y+.47,.58,0x1f2123);for(const v of[.08,.9])box(B.paint,f0,1.76,.035,.035,x,y+v,.58,0x1f2123);for(const s of[-1,1])for(let j=0;j<4;j++)box(B.paint,f0,.02,.85,.02,x+s*.87,y+.47,.08+j*.15,0x1f2123)}
  if(QL>0)for(const q of win){if(q[1]<NIV||rr()<.45)continue;const x=(q[0]+q[2])/2;box(B.paint,f0,.95,.17,.2,x,q[1]+.02,.2,0x8a4a30);const col=[0xc8202a,0xe0607a,0xb03a9a,0xf0ece4][(rr()*4)|0];for(let j=0;j<11;j++){const lf=j%3===0;B.paint.add(new T.IcosahedronGeometry(lf?.1:.07,0),lf?0x2f5a22:col,mul(f0,LM.mx(x-.44+j*.088,q[1]+.16+rr()*.1,.2+(rr()-.5)*.16,rr()*3,rr()*3)),.12)}}};
 return{Bx,tri,sash,planks,roof,chimney,house,mul,ST,D,rr}};

// pavés de granit en rangs décalés : couleur et relief calculés une fois
const setts=o=>{const {T,LM,ANI}=o,N=512,R=16,C=12,c=LM.cv(N,N),cn=LM.cv(N,N),x=c.getContext('2d'),y=cn.getContext('2d'),im=x.createImageData(N,N),nm=y.createImageData(N,N),H=new Float32Array(N*N),h=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const r=j/N*R,ri=Math.floor(r),u=i/N*C+(ri%2)*.5+h(ri,3)*.2,ci=((Math.floor(u)%C)+C)%C,fx=Math.abs(u-Math.floor(u)-.5)*2,fy=Math.abs(r-ri-.5)*2,wob=.05*h(ci,ri),d=Math.pow(Math.pow(fx,5)+Math.pow(fy,5),.2),e=Math.min(1,Math.max(0,(.95-wob-d)/.16)),k=j*N+i,n=h(i,j)-.5,t=h(ci+7,ri+2);H[k]=e*(.75+.25*h(ci,ri+5))+n*.05;
  const b=(150+t*62+n*26)*(.36+.64*e),w=h(ci+3,ri+9);im.data.set([b*(1.02+w*.06),b*(.98+w*.02),b*(.93-w*.05),255],k*4)}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,dx=H[j*N+(i+1)%N]-H[j*N+(i+N-1)%N],dy=H[((j+1)%N)*N+i]-H[((j+N-1)%N)*N+i],l=1/Math.hypot(dx,dy,.7);nm.data.set([128-dx*l*127,128+dy*l*127,128+.7*l*127,255],k*4)}
 x.putImageData(im,0,0);y.putImageData(nm,0,0);const f=(k,s)=>{const t=new T.CanvasTexture(k);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;if(s)t.colorSpace=T.SRGBColorSpace;return t};return new T.MeshStandardMaterial({map:f(c,1),normalMap:f(cn),roughness:.82,vertexColors:true})};

const finish=(o,K,g,ev=.06)=>{const e=K.finish(g,o.mergeGeometries);o.emis.push([e,ev,1]);return g};

export function villageBuild(o,P){const {T,S,ARCH,LM,QL}=o,K=ARCH.kit(1,1,1),t=toolkit(o,K),{B,box,glass,wall}=K,{Bx,tri,mul,ST}=t,PV=LM.mg(),g=new T.Group();g.position.copy(P.o);g.rotation.y=P.yaw;g.userData.twin=1;S.add(g);
 const at=(x,y,z,r=0)=>new T.Matrix4().makeRotationY(r).setPosition(x,y,z),oy=P.o.y;
 for(const h of P.houses)if(!h.ch)t.house(at(h.lx,h.y-oy-.1,h.lz,h.lr),h);
 // rue et place pavées, bordure ; suivent la pente de la route
 const strip=(x0,x1,z0,z1,lift)=>{const n=Math.max(1,Math.round((x1-x0)/3));for(let k=0;k<n;k++){const a=x0+(x1-x0)*k/n,b=x0+(x1-x0)*(k+1)/n,ya=P.roadY(a)-oy+lift,yb=P.roadY(b)-oy+lift;Bx(PV,at(0,0,0),b-a+.02,.5,z1-z0,(a+b)/2,(ya+yb)/2-.25,(z0+z1)/2,0xcdbda4,0,0,Math.atan2(yb-ya,b-a),[1.5,3.2])}};
 strip(-37.4,-9.6,-21.4,-15,.06);strip(13,39.8,-21.4,-15,.06);
 const Y=P.Y-oy;Bx(PV,at(0,0,0),22.4,.5,32,1.7,Y-.27,-31,0xcdbda4,0,0,0,[11,16]);
 Bx(B.stone,at(0,0,0),22.7,.55,.34,1.7,Y-.26,-14.95,ST);for(const [x,z] of[[-9.4,-19],[12.8,-19]])Bx(B.stone,at(0,0,0),.24,.55,8,x,Y-.26,z,ST);for(const z of[-24.5,-36.5])Bx(B.stone,at(0,0,0),22,.08,.5,1.7,Y+.0,z,0xd8ccb8);
 // fontaine
 {const M=at(2,Y,-29);const oct=(r,h,y,c)=>B.stone.add(new T.CylinderGeometry(r,r*1.04,h,8),c,mul(M,LM.mx(0,y,0)),0);oct(1.9,.14,.05,ST);const rim=new T.LatheGeometry([[1.35,.1],[1.6,.1],[1.62,.62],[1.7,.66],[1.7,.76],[1.36,.76],[1.34,.4]].map(p=>new T.Vector2(...p)),8);B.stone.add(rim,ST,mul(M,LM.mx(0,0,0)),0);B.paint.add(new T.CircleGeometry(1.38,8),0x2c4a50,mul(M,LM.mx(0,.6,0,-PI/2)),0);oct(.26,1.7,.9,ST);oct(.4,.14,1.8,ST);oct(.2,.4,2.0,ST);B.stone.add(new T.SphereGeometry(.24,12,8),ST,mul(M,LM.mx(0,2.36,0)),0);for(let k=0;k<4;k++){const a=k*PI/2;B.paint.add(new T.CylinderGeometry(.025,.025,.5,6),0x4a4638,mul(M,LM.mx(Math.cos(a)*.42,1.45,Math.sin(a)*.42,Math.sin(a)*1.2,0,-Math.cos(a)*1.2)),0)}}
 // bancs et bacs
 for(const [x,z,r] of[[-3.5,-24,.0],[7.6,-24,0],[-5.6,-34,PI/2],[9.4,-34,PI/2]]){const M=at(x,Y,z,r);for(let k=0;k<3;k++)Bx(B.paint,M,1.7,.05,.13,0,.46,-.16+k*.16,0x7a5a3a);for(let k=0;k<2;k++)Bx(B.paint,M,1.7,.12,.04,0,.68+k*.18,-.27,0x7a5a3a);for(const s of[-1,1]){Bx(B.paint,M,.06,.46,.44,s*.7,.23,0,0x24282a);Bx(B.paint,M,.05,.5,.05,s*.7,.68,-.25,0x24282a)}}
 church(at(P.houses.at(-1).lx,Y,P.houses.at(-1).lz));
 PV.build(setts(o),g,false);
 return finish(o,K,g,2);

 /* église romane : nef, contreforts, portail à voussures, rose, clocher carré à baies jumelées, abside */
 function church(M){const w=9,dp=18,h=8.4,F=k=>mul(M,ARCH.face(w,dp,k)),O=0xffffff;
  // baie en plein cintre : ouverture sombre vitrée, claveaux et piédroits
  const bay=(M1,x,y,ww,hh,{gl=true,d=.05}={})=>{const s=new T.Shape();s.moveTo(-ww/2,0);s.lineTo(ww/2,0);s.lineTo(ww/2,hh-ww/2);s.absarc(0,hh-ww/2,ww/2,0,PI,false);s.closePath();const gg=new T.ShapeGeometry(s,8);B.dark.add(gg,gl?0x8a93a8:0x3a3632,mul(M1,LM.mx(x,y,d)),0);if(gl&&QL>0){for(let k=1;k<Math.round(hh/.4);k++)box(B.paint,M1,ww,.02,.02,x,y+k*.4,d+.015,0x15161a);box(B.paint,M1,.02,hh,.02,x,y+hh/2,d+.015,0x15161a)}
   const n=Math.round((hh-ww/2)/.36);for(const q of[-1,1])for(let k=0;k<n;k++)box(B.stone,M1,k%2?.24:.36,(hh-ww/2)/n-.012,.3,x+q*(ww/2+(k%2?.12:.18)),y+(k+.5)*(hh-ww/2)/n,d-.02,ST);const m=9;for(let k=0;k<m;k++){const a=PI*(k+.5)/m,r=ww/2+.17;box(B.stone,M1,.34,PI*r/m*1.02,.32,x+Math.cos(a)*r,y+hh-ww/2+Math.sin(a)*r,d-.02,ST,a)}box(B.stone,M1,ww+.7,.12,.4,x,y-.06,d,ST)};
  for(let k=0;k<4;k++){const ww=k%2?dp:w;wall(B.old,F(k),-ww/2,ww/2,0,h,[],.3,O);box(B.old,F(k),ww+.2,.9,.2,0,.4,0,0xe0dcd4);box(B.stone,F(k),ww+.3,.22,.3,0,h-.12,.02,ST)}
  for(const k of[1,3])for(let j=0;j<4;j++){const x=-6.75+j*4.5;bay(F(k),x,3.1,.95,3.1);if(j<3){const z=x+2.25;box(B.old,F(k),.9,5.8,1.0,z,2.9,.5,0xe6e2da);box(B.stone,F(k),1.0,.16,1.35,z,6.0,.48,ST,0,.5)}}
  // toit en ardoise à forte pente
  const rh=5,hr=w/2+.4,ang=Math.atan(rh/(w/2)),sl=hr/Math.cos(ang);for(const s of[-1,1])Bx(B.slate,mul(M,LM.mx(0,0,0)),sl,.16,dp+.7,s*hr/2,h+rh-rh/(w/2)*hr/2+.1,0,0xffffff,0,0,-s*ang,[sl,dp]);
  for(const s of[-1,1])tri(B.old,mul(M,LM.mx(0,h-.02,s*(dp/2-.2))),w,rh,.4,O);
  {const a=new T.CylinderGeometry(3.4,3.5,6.4,18,1,false,PI/2,PI);B.old.add(a,O,mul(M,LM.mx(0,3.2,-dp/2)),0);const r=new T.ConeGeometry(3.8,2.6,18,1,false,PI/2,PI),u=r.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*10,u.getY(i)*4);B.slate.add(r,0xffffff,mul(M,LM.mx(0,7.7,-dp/2)),0)}
  // façade : portail, rose, clocheton
  const f=F(0);for(let r=0;r<3;r++){const ww=1.7+r*.55,d=.1+r*.14,m=11;for(const q of[-1,1])box(B.stone,f,.24,2.3,.16,q*ww/2+q*.12,1.4,d,ST);for(let k=0;k<m;k++){const a=PI*(k+.5)/m,R=ww/2+.12;box(B.stone,f,.25,PI*R/m*1.03,.16,Math.cos(a)*R,2.55+Math.sin(a)*R,d,ST,a)}}
  t.planks(f,-.85,0-.01,.25,2.55,.05,0x4a2e1e);t.planks(f,.01,.85,.25,2.55,.05,0x4a2e1e);{const s=new T.CircleGeometry(.86,14,0,PI);B.stone.add(s,0xf4ead6,mul(f,LM.mx(0,2.55,.06)),0)}for(let k=0;k<3;k++)box(B.stone,f,4.6-k*.5,.14,1.7-k*.45,0,.05+k*.13,.7-k*.2,ST);
  B.dark.add(new T.CircleGeometry(1.05,24),0x8a93a8,mul(f,LM.mx(0,6.5,.06)),0);B.stone.add(new T.TorusGeometry(1.15,.16,8,28),ST,mul(f,LM.mx(0,6.5,.08)),0);for(let k=0;k<4;k++)box(B.stone,f,2.1,.09,.12,0,6.5,.09,ST,k*PI/4);B.stone.add(new T.TorusGeometry(.4,.07,6,18),ST,mul(f,LM.mx(0,6.5,.1)),0);
  Bx(B.paint,M,.09,1.2,.09,0,h+rh+.9,dp/2-.1,0x24282a);Bx(B.paint,M,.6,.09,.09,0,h+rh+1.1,dp/2-.1,0x24282a);
  // clocher
  const TW=4.6,H=19,Mt=mul(M,LM.mx(-w/2-TW/2+.3,0,dp/2-TW/2-.6));for(let k=0;k<4;k++){const q=mul(Mt,ARCH.face(TW,TW,k));wall(B.old,q,-TW/2,TW/2,0,H,[],.3,O);box(B.old,q,TW+.24,1,.24,0,.45,0,0xe0dcd4);for(const [y,d] of[[5.6,.18],[10.6,.18],[14.2,.22],[H-.12,.6]])box(B.stone,q,TW+d,.2,d,0,y,.02,ST);
   for(const x of[-.85,.85]){bay(q,x,14.7,1.0,3.0,{gl:false});if(QL>0)for(let j=0;j<8;j++)box(B.paint,q,.96,.16,.03,x,14.9+j*.31,.1,0x6b5a48,0,.7)}bay(q,0,7.4,.6,1.9);if(k===0)bay(q,0,2.4,.5,1.7);
   for(const s of[-1,1])for(let j=0,y=.9;y<H-.5;j++,y+=.46){const l=(j+k)%2?.7:.42;box(B.stone,q,l,.44,.08,s*(TW/2+.04-l/2),y+.23,0,ST)}
   if(k<2||k===3){B.paint.add(new T.CylinderGeometry(.78,.78,.06,28),0xf0eada,mul(q,LM.mx(0,12.4,.06,PI/2)),0);B.stone.add(new T.TorusGeometry(.84,.09,8,28),ST,mul(q,LM.mx(0,12.4,.07)),0);for(let j=0;j<12;j++){const a=j*PI/6;box(B.paint,q,.04,j%3?.1:.18,.02,Math.sin(a)*.62,12.4+Math.cos(a)*.62,.1,0x1b1b1b,-a)}box(B.paint,q,.05,.5,.02,.14,12.6,.11,0x1b1b1b,-.6);box(B.paint,q,.06,.36,.02,-.12,12.5,.11,0x1b1b1b,.9)}}
  {const c=new T.CylinderGeometry(.03,3.7,7,4,1).toNonIndexed(),u=c.attributes.uv;c.rotateY(PI/4);for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*14,u.getY(i)*7.5);B.slate.add(c,0xffffff,mul(Mt,LM.mx(0,H+3.5,0)),0);Bx(B.paint,Mt,.07,1.7,.07,0,H+7.7,0,0x24282a);Bx(B.paint,Mt,.8,.07,.07,0,H+7.9,0,0x24282a);B.paint.add(new T.SphereGeometry(.17,10,8),0xb89a50,mul(Mt,LM.mx(0,H+7,0)),0)}}
}

/* ferme : corps de logis, grange à grandes portes, remise */
export function farmBuild(o,L){const {T,S,ARCH}=o,K=ARCH.kit(1,1,1),t=toolkit(o,K),g=new T.Group(),a=L[0];g.position.set(a.x,a.y-.35,a.z);g.rotation.y=a.ry;g.userData.twin=1;S.add(g);g.updateMatrixWorld();const inv=g.matrixWorld.clone().invert();
 L.forEach((h,j)=>{const M=inv.clone().multiply(new T.Matrix4().makeRotationY(h.ry).setPosition(h.x,h.y-.35,h.z)),n=Math.max(1,Math.round((h.h-H0)/NIV));h.n=n;h.h=n*NIV+H0;h.st=j===0?['plast',1,'old',0][a.k%4]:'old';h.gf=j?'arch':'door';t.house(M,h)});
 return finish(o,K,g)}
