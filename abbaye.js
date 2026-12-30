/* Abbaye de Félines : église romane à portail sculpté, rosace et vitraux éclairés, clocher-tour à cloches, aile des moines sur arcades,
   jardin de simples, parvis. Matières photo de campus-arch.js ; les lueurs chaudes sont des nappes additives, aucune vraie lumière.
   Repère local : +z vers la moto qui arrive, +x vers la route. */
import {folk} from './relais.js';import {cypres} from './vigne.js';
const PI=Math.PI,TAU=PI*2,UA=.768,LAT=46,XN=-6.5,ZF=12;
export function abbayePlan({SP,SD,N}){const i=Math.round(UA*N),p=SP[i],s=SD[i],x=p.x-s.x*LAT,z=p.z-s.z*LAT,y=p.y+.75,q=SP[Math.round(.732*N)],ry=Math.atan2(q.x-x,q.z-z),c=Math.cos(ry),n=Math.sin(ry),P=(a,b)=>[x+a*c+b*n,z-a*n+b*c],ex=[];
 for(let a=-14;a<=20;a+=8.5)for(let b=-18;b<=20;b+=9.5){const [X,Z]=P(a,b);ex.push({x:X,z:Z,r:8,y:y-.06,flat:true})}
 for(let b=30;b<=48;b+=9)for(const a of[-10,-1,8]){const [X,Z]=P(a,b);ex.push({x:X,z:Z,r:6,y:0,flat:false,pre:true})}
 const [mx,mz]=P(2.5,-1);return{x,z,py:y,ry,ex,mow:{x:mx,z:mz,r:34,flat:true,box:[n,c,16.6,17,15.5]}}}

export function abbayeBuild(o){const {T,S,ARCH,LM,QL,MOB,RM,emis,mergeGeometries,tileRoofG,A,hAt,grav,tex}=o,V3=T.Vector3,V2=T.Vector2,M4=T.Matrix4,K=ARCH.kit(1,1,1),{B}=K,g=new T.Group();g.position.set(A.x,A.py,A.z);g.rotation.y=A.ry;g.userData.loin=1;g.userData.twin=1;S.add(g);g.updateMatrixWorld();
 let sd=211;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647,mul=(a,b)=>new M4().multiplyMatrices(a,b),mx=(...a)=>LM.mx(...a).clone(),I=new M4(),tv=new V3(),gy=(x,z)=>{tv.set(x,0,z).applyMatrix4(g.matrixWorld);return hAt(tv.x,tv.z)-A.py},
 bx=(b,M,w,h,d,x,y,z,c,rx=0,ry=0,rz=0,j=.07)=>b.add(new T.BoxGeometry(w,h,d),c,mul(M,LM.mx(x,y,z,rx,ry,rz)),j),cy=(b,M,r0,r1,h,x,y,z,c,n=12,rx=0,rz=0)=>b.add(new T.CylinderGeometry(r0,r1,h,n),c,mul(M,LM.mx(x,y,z,rx,0,rz)),.03),la=(b,M,p,x,y,z,c,n=QL?12:7)=>b.add(new T.LatheGeometry(p.map(q=>new V2(...q)),n),c,mul(M,LM.mx(x,y,z)),.04);
 const P=LM.mg(),OL=0xffedcf,ST=0xf4e4c6,S2=0xdcc9a8,DK=0x1c1d1f,WD=0x7a5638,seg=QL>1?12:QL?8:5,GLS=[],HAL=[];
 /* mur percé : ouvertures en plein cintre [x, bas, largeur, hauteur droite], rondes [x, y, rayon] ; épaisseur D vers l'intérieur */
 const arc=(b,M,pts,holes,D,c)=>{const s=new T.Shape(pts.map(q=>new V2(...q)));for(const q of holes){const h=new T.Path();if(q.length===3)h.absarc(q[0],q[1],q[2],0,TAU,true);else{const [x,y,w,t]=q,r=w/2;h.moveTo(x-r,y);h.lineTo(x-r,y+t);h.absarc(x,y+t,r,PI,0,true);h.lineTo(x+r,y);h.closePath()}s.holes.push(h)}
   const G=new T.ExtrudeGeometry(s,{depth:D,bevelEnabled:false,curveSegments:seg});G.translate(0,0,-D);b.add(G,c,M,0)},rect=(a,e,y0,y1)=>[[a,y0],[e,y0],[e,y1],[a,y1]];
 // claveaux autour d'un arc
 const vous=(M,x,y,r,l,d,z,c,n)=>{for(let k=0;k<n;k++){const a=(k+.5)/n*PI,R=r+l/2;bx(B.stone,M,(R*PI/n)*.95,l,d,x+Math.cos(a)*R,y+Math.sin(a)*R,z,c,0,0,a-PI/2,.12)}};
 // bandeau d'arcatures lombardes sous une corniche
 const lomb=(M,a,e,y,c=ST)=>{const n=Math.max(2,Math.round((e-a)/.78)),w=(e-a)/n,s=new T.Shape();s.moveTo(a,y+.62);s.lineTo(a,y);for(let k=0;k<n;k++){const X=a+k*w;s.lineTo(X+.1,y);s.absarc(X+w/2,y,w/2-.1,PI,0,true);s.lineTo(X+w,y)}s.lineTo(e,y+.62);s.closePath();const G=new T.ExtrudeGeometry(s,{depth:.14,bevelEnabled:false,curveSegments:QL>1?4:3});B.stone.add(G,c,M,0);bx(B.stone,M,e-a+.3,.18,.42,(a+e)/2,y+.71,.1,ST);bx(B.stone,M,e-a+.5,.1,.56,(a+e)/2,y+.85,.12,ST)};
 const col=(b,M,x,y,z,h,r,c=ST)=>{la(b,M,r>.1?[[r*1.7,0],[r*1.7,.08],[r*1.35,.13],[r*1.45,.18],[r,.25],[r*.94,h-.42],[r*1.12,h-.39],[r*1.02,h-.35],[r*1.25,h-.2],[r*1.75,h-.1]]:[[r*1.7,.04],[r*1.35,.15],[r,.22],[r*.95,h-.38],[r*1.2,h-.3],[r*1.75,h-.1]],x,y,z,c,r>.1?10:QL>1?7:5);bx(b,M,r*3.7,.1,r*3.7,x,y+h-.05,z,c)};
 const roof=(M,w,l,c=0xffdcc0)=>{const G=tileRoofG(w,l,QL>1?{p:.36,A:.055,r:.5,t:.04,us:1,ox:.1,sx:3,sr:1}:QL?{p:.6,A:.06,r:.8,t:.04,us:1,ox:.1,sx:4,sr:1}:{p:4,A:0,r:4,t:0,us:1,sx:1,sr:1});B.canal.add(G,c,M,0);bx(B.wood,M,w-.1,.12,l-.1,0,-.1,0,0x6a4c34)};
 // vitrail : image de l'atlas [u0,v0,u1,v1] ; halo : nappe chaude posée sur une surface
 const pane=(M,w,h,x,y,z,q)=>{const G=new T.PlaneGeometry(w,h),u=G.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,q[0]+u.getX(i)*(q[2]-q[0]),q[1]+u.getY(i)*(q[3]-q[1]));GLS.push(G.applyMatrix4(mul(M,LM.mx(x,y,z))))},halo=(M,w,h,x,y,z,rx=0)=>HAL.push(new T.PlaneGeometry(w,h).applyMatrix4(mul(M,LM.mx(x,y,z,rx))));
 const ROSE=[0,0,.5,1],LANC=k=>[.5+k*.125,0,.625+k*.125,1],lan=(M,x,y,w,t,k,D=.5)=>{pane(M,w,t+w/2,x,y+(t+w/2)/2,-D*.72,LANC(k%4));bx(B.stone,M,w+.5,.16,.5,x,y-.08,.08,ST);vous(M,x,y+t,w/2,.26,.12,.04,ST,7);for(const s of[-1,1])for(let j=0,Y=y;Y<y+t-.1;Y+=.42,j++)bx(B.stone,M,j%2?.34:.2,.4,.1,x+s*(w/2+(j%2?.17:.1)),Y+.21,.02,ST)};

 /* ---- nef : façade à pignon, portail à trois voussures, rosace ---- */
 const F=mx(XN,0,ZF),NW=11,NH=9.2,RI=5.4,ZB=-16;
 arc(B.old,F,[[-NW/2,-.6],[NW/2,-.6],[NW/2,NH],[0,NH+RI],[-NW/2,NH]],[[0,.4,2.5,3.1],[0,9.0,2.0],[-3.7,4.6,.8,2.3],[3.7,4.6,.8,2.3]],.9,OL);
 lan(F,-3.7,4.6,.8,2.3,0,.9);lan(F,3.7,4.6,.8,2.3,1,.9);pane(F,4,4,0,9.0,-.5,ROSE);
 {// rosace : anneaux, douze rayons en colonnettes, lobes
  for(const [r,t] of[[2.08,.15],[2.36,.1],[.52,.1]])B.stone.add(new T.TorusGeometry(r,t,6,QL?36:18),ST,mul(F,LM.mx(0,9.0,r<1?-.3:.05)),0);for(let k=0;k<12;k++){const a=k/12*TAU,c=Math.cos(a),s=Math.sin(a);bx(B.stone,F,.1,1.0,.14,c*1.05,9+s*1.05,-.3,ST,0,0,a-PI/2);const b=(k+.5)/12*TAU;B.stone.add(new T.TorusGeometry(.33,.05,4,QL?9:7),ST,mul(F,LM.mx(Math.cos(b)*1.62,9+Math.sin(b)*1.62,-.3)),0)}vous(F,0,9,2.46,.3,.12,.03,S2,QL?17:9);B.stone.add(new T.TorusGeometry(2.62,.15,4,QL?20:10,PI).rotateZ(PI),S2,mul(F,LM.mx(0,9,.0)),0)}
 for(let k=0;k<3;k++){const r=1.4+k*.34,d=.95-k*.3,w=6.4;arc(B.stone,mul(F,mx(0,0,d-.3+.0)),k===0?[[-w/2,0],[w/2,0],[w/2,5.6],[0,7.0],[-w/2,5.6]]:rect(-2.9,2.9,0,5.6),[[0,.0,r*2+ (2-k)*.0,3.5]],.3,k%2?S2:ST)}
 for(let k=0;k<3;k++){const r=1.4+(2-k)*.0+k*.34;for(const s of[-1,1])col(B.stone,F,s*(r+.16),.3,.86-k*.3+.0-.12,3.2,.12,k%2?S2:ST);B.stone.add(new T.TorusGeometry(r+.12,.11,7,QL?22:12,PI),ST,mul(F,LM.mx(0,3.5,.86-k*.3-.1)),0)}
 {const V=mul(F,mx(0,0,.95));vous(V,0,3.5,1.42,.42,.14,.03,ST,QL?15:9);for(const s of[-1,1]){const a=Math.atan2(1.4,3.2);bx(B.stone,V,3.65,.2,.55,s*1.62,6.42,-.1,ST,0,0,-s*a);bx(B.stone,V,.34,5.6,.34,s*3.1,2.8,-.05,S2)}
  // tympan sculpté, linteau, vantaux ferrés
  const t=new T.Shape();t.moveTo(-1.3,0);t.lineTo(1.3,0);t.absarc(0,0,1.3,0,PI,false);B.stone.add(new T.ExtrudeGeometry(t,{depth:.12,bevelEnabled:false,curveSegments:seg}),S2,mul(F,LM.mx(0,3.5,-.25)),0);bx(B.stone,F,2.7,.36,.3,0,3.4,-.2,ST);const fig=(x,h)=>{la(B.stone,F,[[.14*h,0],[.17*h,.2*h],[.1*h,.62*h],[.13*h,.72*h],[.06*h,.8*h]],x,3.58,-.08,ST,8);B.stone.add(new T.SphereGeometry(.075*h,8,6),ST,mul(F,LM.mx(x,3.58+.88*h,-.08)),0)};fig(0,1.15);for(const s of[-1,1]){fig(s*.42,.8);fig(s*.76,.62)}
  for(const s of[-1,1]){for(let k=0;k<5;k++)bx(B.wood,F,.235,2.95,.08,s*(.125+k*.243),1.8,-.35,k%2?0x6a4128:0x5c3822);for(const y of[.9,1.9,2.85]){bx(P,F,1.05,.07,.03,s*.62,y,-.29,DK);P.add(new T.TorusGeometry(.13,.02,4,10,PI*1.3),DK,mul(F,LM.mx(s*.18,y,-.28,0,0,s>0?PI*.4:-PI*.1)),0)}P.add(new T.TorusGeometry(.09,.018,5,12),0x3a3226,mul(F,LM.mx(s*.16,1.55,-.26)),0)}
  for(let k=0;k<4;k++)bx(B.stone,F,5.6+k*.9,.17,1.0+k*.42,0,.32-k*.17+.0,.7+k*.21+.4,k%2?S2:ST)}
 // chaînes d'angle, contreforts à ressauts, corniche rampante, croix
 for(const s of[-1,1]){for(const [h,w,d] of[[8.4,1.15,.55],[5.6,1.25,.95],[1.2,1.4,1.15]])bx(B.stone,F,w,h,d,s*(NW/2-.35),h/2,d/2-.1,h>8?ST:S2);bx(B.stone,F,1.25,.14,.75,s*(NW/2-.35),8.45,.2,ST,.35);bx(B.stone,F,1.35,.14,.6,s*(NW/2-.35),5.7,.62,ST,.5);
  const a=Math.atan2(RI,NW/2),l=Math.hypot(RI,NW/2)+.5;bx(B.stone,F,l,.26,1.2,s*(NW/4+.05),NH+RI/2+.2,-.35,ST,0,0,-s*a);for(let k=0;k<(QL?9:5);k++){const t=(k+.5)/(QL?9:5);bx(B.stone,F,.2,.24,.3,s*NW/2*(1-t)*.98,NH+RI*t-.22,.12,S2)}}
 bx(B.stone,F,.22,1.5,.2,0,NH+RI+1.0,-.35,ST);bx(B.stone,F,.95,.2,.2,0,NH+RI+1.25,-.35,ST);bx(B.stone,F,.6,.35,.6,0,NH+RI+.3,-.35,S2);
 // murs hauts, toit de la nef
 const NL=ZF-ZB,ZC=(ZF+ZB)/2;for(const s of[-1,1]){const M=mx(XN+s*NW/2,0,ZC,0,s*PI/2),H=[];for(let k=0;k<5;k++)H.push([-9.6+k*4.4,6.75,.75,1.05]);arc(B.old,M,rect(-NL/2,NL/2,4.4,NH),H,.7,OL);H.forEach((q,k)=>lan(M,...q,k,.7));lomb(M,-NL/2+1,NL/2-1,NH-.86);for(let k=0;k<6;k++)bx(B.stone,M,.5,NH-6.4,.22,-11.8+k*4.4+ .0,(NH+5.4)/2,.06,S2);
  const a=Math.atan2(RI,NW/2),l=Math.hypot(RI,NW/2)+.7;roof(mul(mx(XN,0,ZC-.45),mul(mx(0,0,0,0,s*PI/2),LM.mx(0,NH+RI/2-.12,NW/4+.2,a))),NL-.7,l);
  // bas-côté : mur, fenêtres, contreforts, appentis
  const X=XN+s*(NW/2+3.5),Q=mx(X,0,ZC,0,s*PI/2),h=[];for(let k=0;k<5;k++)h.push([-9.6+k*4.4,1.7,.7,1.5]);if(s<0||1)arc(B.old,Q,rect(-NL/2+1.2,NL/2-1.2,-.6,4.5),h,.6,OL);h.forEach((q,k)=>lan(Q,...q,k+1,.6));for(let k=0;k<6;k++){bx(B.stone,Q,.75,3.5,.7,-11.8+k*4.4,1.7,.3,S2);bx(B.stone,Q,.85,.14,.95,-11.8+k*4.4,3.55,.32,ST,.55)}bx(B.stone,Q,NL-2,.2,.4,0,4.45,.1,ST);bx(B.stone,Q,NL-2,.5,.16,0,.2,.04,S2);
  const ab=Math.atan2(1.75,3.5);roof(mul(mx(XN,0,ZC),mul(mx(0,0,0,0,s*PI/2),LM.mx(0,5.5,NW/2+1.95,ab))),NL-2,4.5);
  // retour de façade du bas-côté
  const R=mx(XN+s*(NW/2+1.75),0,ZF-1.2);arc(B.old,R,s>0?[[-1.75,-.6],[1.75,-.6],[1.75,4.5],[-1.75,6.3]]:[[-1.75,-.6],[1.75,-.6],[1.75,6.3],[-1.75,4.5]],[[0,1.7,.75,1.6]],.6,OL);lan(R,0,1.7,.75,1.6,2,.6);bx(B.stone,R,4.1,.2,.8,s*.08,5.52,-.1,ST,0,0,-s*ab)}
 for(let z=ZB+.2;z<ZF-1;z+=.46)if(z<-12.2||z>-4.4)B.canal.add(new T.CylinderGeometry(.18,.18,.5,8,1,true).rotateX(PI/2),0xe8c8a8,mx(XN,NH+RI+.02,z),0);
 // chevet : abside et toit conique
 B.old.add(new T.CylinderGeometry(4.6,4.6,7.6,QL?26:12,1,true,PI/2,PI),OL,mx(XN,3.4,ZB),0);B.canal.add(new T.ConeGeometry(5.1,2.6,QL?26:12,1,true,PI/2,PI),0xe8c8a8,mx(XN,8.5,ZB),0);arc(B.old,mx(XN,0,ZB,0,PI),[[-NW/2,-.6],[NW/2,-.6],[NW/2,NH],[0,NH+RI],[-NW/2,NH]],[],.6,OL);

 /* ---- clocher : base pleine, deux étages d'arcades, cloches, toit en pavillon ---- */
 {const TZ=-8.2,W=7.2,Y0=NH-.6,Y1=15.6,Y2=19.9,Y3=24.6;for(let k=0;k<4;k++){const M=mul(mx(XN,0,TZ),mul(mx(0,0,0,0,k*PI/2),LM.mx(0,0,W/2)));
   arc(B.old,M,rect(-W/2,W/2,Y0,Y1),[],.8,OL);arc(B.old,M,rect(-W/2+.12,W/2-.12,Y1,Y2),[[-1.35,Y1+.75,1.1,1.75],[1.35,Y1+.75,1.1,1.75]],.8,OL);const u=W/2-.24;arc(B.old,mul(M,mx(0,0,-.12)),rect(-u,u,Y2,Y3),[[-2,Y2+.7,1.25,2.1],[0,Y2+.7,1.25,2.1],[2,Y2+.7,1.25,2.1]],.75,OL);
   for(const x of[-1.35,1.35]){vous(M,x,Y1+2.5,.55,.26,.14,.03,ST,7);col(B.stone,M,x,Y1+.75,-.35,1.8,.09);for(const s of[-1,1])B.stone.add(new T.TorusGeometry(.27,.07,4,6,PI),ST,mul(M,LM.mx(x+s*.27,Y1+2.5,-.35)),0)}for(const x of[-2,0,2]){vous(M,x,Y2+2.8,.62,.28,.14,-.09,ST,9);for(const s of[-1,1])col(B.stone,M,x+s*.72,Y2+.7,-.02,2.15,.085)}
   lomb(M,-W/2,W/2,Y1-.86);lomb(M,-W/2+.1,W/2-.1,Y2-.86);lomb(mul(M,mx(0,0,-.1)),-W/2+.2,W/2-.2,Y3-.86);for(const s of[-1,1])bx(B.stone,M,.7,Y2-Y0,.2,s*(W/2-.35),(Y2+Y0)/2,.03,S2);
   pane(M,1.1,2.3,-1.35,Y1+1.9,-.78,[.97,.0,.995,.02]);pane(M,1.1,2.3,1.35,Y1+1.9,-.78,[.97,.0,.995,.02]);
   const h=4.4,d=W/2+.55,s=new T.BufferGeometry(),l=Math.hypot(h,d);s.setAttribute('position',new T.Float32BufferAttribute([-d,Y3,.55,d,Y3,.55,0,Y3+h,-W/2],3));s.setAttribute('uv',new T.Float32BufferAttribute([-d,0,d,0,0,l],2));s.computeVertexNormals();B.canal.add(s,0xffd8b8,M,0)}
  for(let k=0;k<4;k++){const a=PI/4+k*PI/2,d=(W/2+.55)*Math.SQRT2;for(let j=0;j<(QL?16:6);j++){const t=(j+.5)/(QL?16:6);B.canal.add(new T.SphereGeometry(.17,6,4),0xe8c4a4,mx(XN+Math.cos(a)*d*(1-t),Y3+4.4*t+.05,TZ+Math.sin(a)*d*(1-t)),0)}}
  bx(B.wood,I,W-1.4,.2,W-1.4,XN,Y2+.15,TZ,0x5a4030);for(const x of[-1.6,1.6])bx(B.wood,I,.3,.3,W-1.5,XN+x,Y2+3.6,TZ,0x5a4030);
  for(const [x,z,s] of[[-1.4,0,1],[1.4,.6,.8],[0,-1.6,.65]])la(P,mx(XN,0,TZ),[[.74,0],[.68,.12],[.5,.4],[.42,.85],[.36,1.05],[.12,1.16],[0,1.18]].map(q=>[q[0]*s,q[1]*s]),x,Y2+3.3-1.18*s,z,0x9a7432,QL?18:10);
  cy(P,I,.03,.04,2.2,XN,Y3+5.4,TZ,DK,6);bx(P,I,.9,.06,.06,XN,Y3+5.9,TZ,DK);P.add(new T.SphereGeometry(.16,10,8),0xb08a3a,mx(XN,Y3+4.5,TZ),0);bx(P,I,.5,.26,.03,XN+.05,Y3+6.6,TZ,0xb08a3a)}

 /* ---- aile des moines : galerie sur arcades, étage à fenêtres éclairées ---- */
 const wing=(M,w,d,sg)=>{const n=Math.round(w/2.05),p=w/n,H=[];for(let k=0;k<n;k++)H.push([-w/2+(k+.5)*p,.62,p-.5,2.0]);const Y=4.15,YT=7.6;arc(B.old,M,rect(-w/2,w/2,-.6,Y),H,.62,OL);
  for(let k=0;k<n;k++){vous(M,H[k][0],2.62,(p-.5)/2,.28,.12,.03,ST,QL?9:5);if(QL)B.stone.add(new T.TorusGeometry((p-.5)/2-.05,.06,4,8,PI),ST,mul(M,LM.mx(H[k][0],2.62,-.12)),0)}for(let k=0;k<=n;k++){const x=-w/2+k*p;if(k&&k<n)for(const z of[-.12,-.5])for(const s of[-1,1])col(B.stone,M,x+s*.17,.62,z,2.03,.08);}bx(B.stone,M,w,.12,.8,0,.62,-.3,ST);bx(B.stone,M,w+.1,.16,.2,0,Y,.02,ST);
  const hs=[];for(let k=0;k<n;k+=1)if(k%2===0||n<6)hs.push([H[k][0]-.45,5.0,H[k][0]+.45,6.45]);K.wall(B.plast,M,-w/2,w/2,Y,YT,hs,.35,0xfff0d8);for(const q of hs){const x=(q[0]+q[2])/2;K.frame(M,...q,-.22,0xd8d0c0,.07,2,3);K.glass(M,...q,-.25,[x-1.2,4.4,x+1.2,7.2],0);bx(B.stone,M,1.4,.2,.12,x,6.56,.03,ST);bx(B.stone,M,1.3,.12,.24,x,4.95,.06,ST);for(const s of[-1,1]){bx(B.stone,M,.17,1.5,.1,x+s*.54,5.72,.02,ST);bx(B.wood,M,.44,1.45,.06,x+s*.87,5.72,.07,0x6e7f86)}}
  // galerie : fond, plafond à solives, sol, lanternes et leurs lueurs
  const gd=2.9;K.wall(B.plast,mul(M,mx(0,0,-gd)),-w/2,w/2,0,Y,[],.2,0xfff0d8);bx(B.stone,M,w,.1,gd,0,.06,-gd/2,S2);bx(B.wood,M,w,.12,gd,0,Y-.1,-gd/2,0x6a4c34);for(let x=-w/2+.4;x<w/2;x+=.8)bx(B.wood,M,.14,.2,gd-.6,x,Y-.26,-gd/2-.2,0x5a4030);
  for(let k=1;k<n;k+=2){const x=H[k][0];bx(P,M,.02,.55,.02,x,3.65,-1.6,DK);bx(P,M,.26,.05,.26,x,3.38,-1.6,DK);pane(M,.2,.3,x,3.2,-1.48,[.97,0,.995,.02]);bx(P,M,.24,.04,.24,x,3.02,-1.6,DK);halo(M,p*3.2,5.0,x,2.5,-gd+.03);halo(M,p*2.6,2.6,x,.13,-1.5,-PI/2)}
  for(let k=0;k<n;k+=4)bx(B.wood,M,1.0,2.2,.08,H[k][0],1.2,-gd+.05,0x5c3a24);
  for(const s of[-1,1]){const E=mul(M,mx(s*w/2,0,-d/2,0,s*PI/2)),e=new T.Shape([[-d/2,-.6],[d/2,-.6],[d/2,YT],[0,YT+2.3],[-d/2,YT]].map(q=>new V2(...q)));B.old.add(new T.ShapeGeometry(e),OL,E,0);for(let y=.2,j=0;y<YT-.3;y+=.5,j++)for(const z of[-1,1])bx(B.stone,E,j%2?.7:.42,.46,.07,z*(d/2+.02-(j%2?.35:.21)),y+.23,.02,ST);K.frame(E,-.45,5,.45,6.4,.04,0xd8d0c0,.07,2,3);K.glass(E,-.45,5,.45,6.4,.02,[-1.4,4.4,1.4,7.2],0);bx(B.stone,E,1.4,.2,.14,0,6.5,.04,ST);bx(B.stone,E,1.3,.12,.24,0,4.95,.06,ST)}
  const a=Math.atan2(2.3,d/2),l=Math.hypot(2.3,d/2)+.8;for(const s of[-1,1])roof(mul(M,mul(mx(0,0,-d/2,0,s>0?0:PI),LM.mx(0,YT+1.15-.12,d/4+.22,a))),w+.8,l);bx(B.stone,M,w+.3,.2,.4,0,YT-.06,.08,ST);for(let x=-w/2;x<w/2;x+=.46)B.canal.add(new T.CylinderGeometry(.17,.17,.5,8,1,true).rotateZ(PI/2),0xe8c8a8,mul(M,LM.mx(x,YT+2.34,-d/2)),0);
  const cx=w*.28;bx(B.old,M,1.0,2.2,.8,cx,YT+2.4,-d/2+.6,OL);bx(B.stone,M,1.2,.14,1.0,cx,YT+3.5,-d/2+.6,ST)};
 const WX=XN+NW/2+3.5;wing(mx(WX+8.4,0,2.2),16.6,7.2);wing(mx(WX+16.7,0,-9.2,0,PI/2),15.4,7.2);

 /* ---- parvis, allées, jardin de simples, fontaine ---- */
 bx(B.stone,I,13,.5,8.4,XN,-.2,ZF+5.0,0xd2c0a0);for(let i=-6;i<6;i++)for(let j=0;j<5;j++)if(QL)bx(B.stone,I,1.02,.06,1.5,XN+(i+.5)*1.07+(j%2?.0:.12),.06,ZF+2.5+j*1.56,[0xe2d0ae,0xd2c0a0,0xeedcba][(i*7+j*3+42)%3],0,0,0,.14);
 {const gM=new T.MeshStandardMaterial({map:grav,color:new T.Color(1.55,1.75,1.7),roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),G=[],pl=(w,d,x,z)=>{const q=new T.PlaneGeometry(w,d).rotateX(-PI/2),u=q.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)*w/1.6,u.getY(i)*d/1.6);G.push(q.translate(x,.02,z))};pl(17,2.4,WX+8.4,3.8);pl(17,1.6,WX+8.4,9.2);pl(2,8,WX+8.4,8.5);pl(1.6,9,WX+.9,8);pl(1.6,9,WX+16,8);
  // chemin vers la route
  const p=[],uv=[],ix=[],n=22;for(let k=0;k<=n;k++){const t=k/n,z=ZF+8.8+t*24,x=XN+t*t*13;for(const e of[-1,1]){const X=x+e*(1.7-.3*t);p.push(X,Math.max(-3,gy(X,z)+.06),z);uv.push(X/1.6,z/1.6)}if(k<n){const a=k*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}const H=new T.BufferGeometry();H.setAttribute('position',new T.Float32BufferAttribute(p,3));H.setAttribute('uv',new T.Float32BufferAttribute(uv,2));H.setIndex(ix);H.computeVertexNormals();G.push(H);const q=new T.Mesh(mergeGeometries(G),gM);q.receiveShadow=true;g.add(q)}
 // carrés bordés de buis, lavande, plantes
 const sh=(x,y,z,s,c)=>{const G=new T.IcosahedronGeometry(1,QL>1?3:QL?2:1),p=G.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),f=1+.12*Math.sin(X*9+x*5)*Math.sin(Y*10)*Math.sin(Z*9+z*4);p.setXYZ(i,X*f*s,Y*f*s*.9,Z*f*s)}G.computeVertexNormals();P.add(G,c,mx(x,y,z),.12)};
 for(const [x0,x1] of[[WX+2,WX+7.2],[WX+9.6,WX+15]])for(const [z0,z1] of[[5.2,8.2],[10.2,13]]){const X=(x0+x1)/2,Z=(z0+z1)/2,w=x1-x0,d=z1-z0;bx(P,I,w,.1,d,X,.05,Z,0x3c2c1e);for(const s of[-1,1]){bx(P,I,w,.42,.3,X,.2,Z+s*d/2,0x2c4a24,0,0,0,.1);bx(P,I,.3,.42,d,X+s*w/2,.2,Z,0x2c4a24,0,0,0,.1)}for(const a of[x0,x1])for(const b of[z0,z1])sh(a,.55,b,.34,0x2f5226);
  const lav=(x0>WX+8)===(z0>9);for(let i=0;i<(QL>1?90:QL?45:14);i++){const x=x0+.4+rr()*(w-.8),z=z0+.4+Math.floor(rr()*3)*(d-.8)/2.2+rr()*.25,h=.4+rr()*.25;P.add(new T.ConeGeometry(.13,h,5),lav?[0x6a54a0,0x7c66b4,0x54603c][i%3]:[0x5c7a38,0xa88a3a,0xb04a3a,0x4a6a30][i%4],mx(x,h/2+.1,z,(rr()-.5)*.4,0,(rr()-.5)*.4),.15)}}
 {const X=WX+8.4,Z=9.1,M=mx(X,0,Z);la(B.stone,M,[[1.5,0],[1.55,.12],[1.35,.2],[1.4,.62],[1.55,.7],[1.5,.8],[1.25,.8],[1.2,.35],[0,.35]],0,0,0,ST,QL?20:10);la(B.stone,M,[[.3,.3],[.22,.5],[.16,1.2],[.24,1.35],[.8,1.6],[.86,1.72],[.7,1.7],[0,1.6]],0,0,0,S2,QL?18:9);la(B.stone,M,[[.12,1.6],[.1,2.0],[.2,2.15],[.06,2.4],[0,2.45]],0,0,0,ST);
  const w=new T.Mesh(new T.CircleGeometry(1.28,24).rotateX(-PI/2).translate(X,.66,Z),new T.MeshStandardMaterial({color:0x1c2e30,roughness:.05,metalness:.3,envMapIntensity:1.6}));g.add(w)}
 // muret d'enceinte, croix de pierre, bancs
 for(const [a,e] of[[WX+.2,WX+17.6],[-19,XN-7]]){arc(B.old,mx(0,0,14.6),rect(a,e,-1.6,.5),[],.5,OL);for(let x=a+.3;x<e;x+=.62)bx(B.stone,I,.58,.16,.64,x,.57,14.35,ST,(rr()-.5)*.05,0,(rr()-.5)*.06,.14)}arc(B.old,mx(WX+17.9,0,8,0,PI/2),rect(-6.6,6,-1.8,.5),[],.5,OL);for(let z=2;z<14.6;z+=.62)bx(B.stone,I,.64,.16,.58,WX+17.65,.57,z+.3,ST,(rr()-.5)*.05,0,0,.14);
 for(const x of[WX-.2,XN-6.8]){bx(B.stone,I,.75,2.3,.75,x,.8,14.35,ST);bx(B.stone,I,.95,.16,.95,x,2.0,14.35,S2);B.stone.add(new T.SphereGeometry(.3,12,8),ST,mx(x,2.36,14.35),0)}
 {const X=XN-5.0,Z=ZF+6.6;for(let k=0;k<3;k++)bx(B.stone,I,2.1-k*.5,.24,2.1-k*.5,X,.15+k*.24,Z,k%2?S2:ST);cy(B.stone,I,.14,.2,2.9,X,2.1,Z,ST,8);bx(B.stone,I,1.3,.24,.22,X,3.35,Z,ST);bx(B.stone,I,.24,1.1,.22,X,3.6,Z,ST)}
 for(const x of[WX+4.6,WX+12.2]){bx(B.stone,I,1.7,.12,.5,x,.5,4.6,ST);for(const s of[-.6,.6])bx(B.stone,I,.2,.46,.42,x+s,.23,4.6,S2)}
 // lueurs au pied de la façade et sous la rosace, projecteurs encastrés
 for(const s of[-1,1]){halo(F,4.4,9,s*4.2,3.4,.72);bx(P,I,.4,.12,.4,XN+s*4.4,.1,ZF+2.3,DK)}halo(F,5.5,6,0,3.2,.98);halo(F,9,6,0,.12,3.4,-PI/2);
 for(let k=0;k<4;k++){const M=mul(mx(XN,0,-8.2),mul(mx(0,0,0,0,k*PI/2),LM.mx(0,0,3.78)));halo(M,8.5,7,0,14.2,.1)}
 {const f=folk({T,LM},P,rr);for(const [x,z,a,c] of[[XN+2.6,ZF+4.4,2.8,0x4a3626],[XN+3.4,ZF+5.0,-1.2,0x4a3626],[WX+8.0,5.0,.4,0x4a3626],[XN-1.8,ZF+7.0,PI,0x9c3a26],[XN-1.0,ZF+7.3,PI-.3,0x2c4a78]])f(x,z,a,c)}
 cypres({T,LM,QL},g,rr,[[-18.5,8,1],[-18.8,1,1.15],[-18.6,-6,1.05],[-18.4,-13,1.2],[WX+19.2,-1,.8],[WX+19.4,3.4,.7],[WX+2,-20,1.1],[WX+9,-21,1.2],[XN-7.2,ZF+5.4,.7],[WX+18.8,11,.62]].map(q=>[q[0],q[1],q[2]]));

 /* ---- vitraux peints : rosace, quatre lancettes, verre de lanterne ---- */
 {const cs=['#c8201c','#1c48b8','#e0a020','#1c8a5a','#7a2a9a','#2a86c8','#e8602a'],t=tex(1024,512,x=>{x.fillStyle='#0a0806';x.fillRect(0,0,1024,512);const fr=(r0,r1,n,o2,k0)=>{for(let k=0;k<n;k++){x.fillStyle=cs[(k*3+k0)%7];x.beginPath();x.arc(256,256,r1,(k+o2)/n*TAU,(k+1+o2)/n*TAU);x.arc(256,256,r0,(k+1+o2)/n*TAU,(k+o2)/n*TAU,true);x.fill();x.lineWidth=6;x.strokeStyle='#0a0806';x.stroke()}};fr(200,254,24,0,0);fr(130,200,12,.5,2);fr(66,130,12,0,4);fr(0,66,6,0,1);x.fillStyle='#f2c040';x.beginPath();x.arc(256,256,24,0,TAU);x.fill();for(let k=0;k<12;k++){const a=(k+.5)/12*TAU;x.fillStyle=cs[(k+5)%7];x.beginPath();x.arc(256+Math.cos(a)*166,256+Math.sin(a)*166,24,0,TAU);x.fill();x.stroke()}
   for(let j=0;j<4;j++){const X=512+j*128;for(let r=0;r<9;r++)for(let c=0;c<3;c++){x.fillStyle=cs[(r*2+c*3+j)%7];x.fillRect(X+4+c*40,r*57+3,38,53)}for(let r=0;r<4;r++){const Y=64+r*128;x.fillStyle=cs[(r+j*2)%7];x.beginPath();x.moveTo(X+64,Y-56);x.lineTo(X+104,Y);x.lineTo(X+64,Y+56);x.lineTo(X+24,Y);x.closePath();x.fill();x.lineWidth=5;x.strokeStyle='#0a0806';x.stroke();x.fillStyle='#f4d890';x.beginPath();x.arc(X+64,Y,14,0,TAU);x.fill();x.stroke()}}
   const v=x.createLinearGradient(0,0,0,512);v.addColorStop(0,'rgba(0,0,0,.25)');v.addColorStop(.6,'rgba(255,220,150,.12)');v.addColorStop(1,'rgba(0,0,0,.1)');x.fillStyle=v;x.fillRect(0,0,1024,512);for(let k=0;k<3000;k++){x.fillStyle=rr()<.5?'rgba(255,240,200,.1)':'rgba(0,0,0,.14)';x.fillRect(rr()*1024,rr()*512,2+rr()*8,2+rr()*8)}x.fillStyle='#ffc070';x.fillRect(985,494,39,18)}),m=new T.MeshBasicMaterial({map:t}),q=new T.Mesh(mergeGeometries(GLS),m);q.userData.net=1;g.add(q);emis.push([{set emissiveIntensity(e){m.color.setScalar(e)}},2.1,2.8])}
 {const t=tex(128,128,x=>{const q=x.createRadialGradient(64,70,0,64,64,64);for(let k=0;k<=8;k++){const s=k/8,v=255*Math.pow(1-s,1.8)|0;q.addColorStop(s,`rgb(${v},${v*.62|0},${v*.3|0})`)}x.fillStyle=q;x.fillRect(0,0,128,128)}),m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),q=new T.Mesh(mergeGeometries(HAL),m);q.renderOrder=8;q.userData.net=1;g.add(q);emis.push([{set emissiveIntensity(e){m.color.setScalar(e)}},1.1,1.6])}
 P.build(LM.dirt(new T.MeshStandardMaterial({vertexColors:true,roughness:.75,envMapIntensity:.7})),g,true,true);emis.push([K.finish(g,mergeGeometries),1.3,2.2]);
 // sculptures, colonnes et joints : leur ombre se confond avec celle des murs, on ne la calcule pas
 {let q=null;for(const m of g.children)if(m.isMesh&&(!q||m.geometry.attributes.position.count>q.geometry.attributes.position.count))q=m;q.castShadow=false}
}
