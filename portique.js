/* Portiques au-dessus de la route : charpente en treillis tubulaire à angles arrondis, écran LED recto verso,
   totems sur les pieds, échelle à crinoline, projecteurs, socles en béton et glissières. Trois maillages par portique. */
const TX_W=2048,TX_H=512,MAIN=352;
/* o : T, LM, QL, W (demi-chaussée), tex(w,h,draw), steel, strip, lamp, pool (matières), up (rehausse) */
export function portique(o,g,name,{num='',fin=false,up=0}={}){
 const {T,LM,QL,W}=o,PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z),st=LM.mg(),sp=LM.mg(),lp=LM.mg();
 const AL=0xc9cdd1,GA=0x9da2a8,DK=0x2a2d32,BK=0x121417,CO=0xa8a59d,LX=W+2.4,YB=8.55+up,R=1.7,D=.55,H=.45,n6=QL?8:5,n5=QL?5:3;

 // tube balayé le long d'une ligne du plan de face (x,y), à la profondeur z
 const sweep=(P,z,r,c,sg=n6)=>{const p=[],nr=[],ix=[];P.forEach((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;
   for(let k=0;k<sg;k++){const t=k/sg*PI*2,u=Math.cos(t),v=Math.sin(t);p.push(q[0]+nx*u*r,q[1]+ny*u*r,z+v*r);nr.push(nx*u,ny*u,v)}
   if(i)for(let k=0;k<sg;k++){const A=(i-1)*sg+k,B=(i-1)*sg+(k+1)%sg,C=A+sg,E=B+sg;ix.push(A,C,B,B,C,E)}});
  const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('normal',new T.Float32BufferAttribute(nr,3));q.setIndex(ix);st.add(q,c)};
 const _q=new T.Quaternion(),_m=new T.Matrix4(),_d=V(0,0,0),Y=V(0,1,0),ONE=V(1,1,1);
 const rod=(a,b,r,c,sg=n5,mg=st)=>{_d.subVectors(b,a);const l=_d.length();_q.setFromUnitVectors(Y,_d.divideScalar(l));_m.compose(a.clone().addScaledVector(_d,l/2),_q,ONE);mg.add(new T.CylinderGeometry(r,r,l,sg,1,true),c,_m)};

 // ligne moyenne du portique : pied, angle arrondi, traverse, angle, pied ; e = écart vers l'extérieur
 const Y0=.62,line=e=>{const P=[],x=LX+e,y=YB+e,r=R+e;P.push([-x,Y0]);for(let k=0;k<=7;k++){const a=PI-k/7*PI/2;P.push([-LX+R+Math.cos(a)*r,YB-R+Math.sin(a)*r])}for(let k=0;k<=7;k++){const a=PI/2-k/7*PI/2;P.push([LX-R+Math.cos(a)*r,YB-R+Math.sin(a)*r])}P.push([x,Y0]);return P};
 for(const e of[-H,H])for(const z of[-D,D])sweep(line(e),z,.085,AL);
 // point de la ligne moyenne à la distance s, avec sa normale
 const l1=YB-R-Y0,l2=PI/2*R,l3=2*(LX-R),LT=2*(l1+l2)+l3;
 const at=(s,e)=>{if(s>LT/2){const q=at(LT-s,e);q[0]=-q[0];return q}if(s<l1)return[-LX-e,Y0+s];s-=l1;if(s<l2){const a=PI-s/R;return[-LX+R+Math.cos(a)*(R+e),YB-R+Math.sin(a)*(R+e)]}return[-LX+R+s-l2,YB+e]};
 const nb=QL?28:20,ds=LT/nb,pt=(k,e,z)=>{const q=at(k*ds,e);return V(q[0],q[1],z)};
 for(let k=0;k<=nb;k++){for(const z of[-D,D]){rod(pt(k,-H,z),pt(k,H,z),.038,AL);if(k<nb)rod(pt(k,k%2?-H:H,z),pt(k+1,k%2?H:-H,z),.034,AL)}
  for(const e of[-H,H])rod(pt(k,e,-D),pt(k,e,D),.034,AL);if(k<nb&&QL)rod(pt(k,H,k%2?-D:D),pt(k+1,H,k%2?D:-D),.03,AL)}
 // brides boulonnées entre les tronçons
 for(const x of[-LX+R,-2.3,2.3,LX-R])for(const e of[-H,H])for(const z of[-D,D])for(const s of[-.045,.045])st.cyl(.15,.15,.05,x+s,YB+e,z,GA,n6,0,0,PI/2);
 for(const sd of[-1,1])for(const e of[-H,H])for(const z of[-D,D])for(const s of[-.045,.045])st.cyl(.15,.15,.05,sd*(LX+e),YB-R-.35+s,z,GA,n6);

 // écran : caisson, cadre alu, casquette, suspentes, ventilation sur la tranche
 const SW=12.7,SH=2.18,SY=YB-H-.38-SH/2,SZ=.27;
 st.box(SW+.16,SH+.16,SZ*2-.06,0,SY,0,BK);for(const s of[-1,1]){st.box(SW+.36,.1,SZ*2+.12,0,SY+s*(SH/2+.1),0,GA);st.box(.1,SH+.3,SZ*2+.12,s*(SW/2+.13),SY,0,GA);st.box(SW+.3,.04,.32,0,SY+SH/2+.17,s*(SZ+.16),DK)}
 for(let k=0;k<6;k++){const x=-5.3+k*2.12;for(const z of[-.2,.2]){st.box(.09,.5,.09,x,SY+SH/2+.36,z,GA)}st.box(.16,.1,1.24,x,YB-H-.1,0,GA)}
 for(const s of[-1,1])sp.box(SW+.1,.05,.05,0,SY-SH/2-.18,s*(SZ+.02),0xffffff);
 // projecteurs sous l'écran, tournés vers la chaussée
 for(const x of[-4.6,-1.55,1.55,4.6]){st.box(.06,.3,.06,x,SY-SH/2-.3,0,DK);st.box(.62,.13,.36,x,SY-SH/2-.48,0,DK);if(QL)for(let k=0;k<5;k++)st.box(.03,.07,.34,x-.24+k*.12,SY-SH/2-.38,0,GA);lp.box(.54,.02,.28,x,SY-SH/2-.555,0,0xffffff)}

 // image : écran, totem des pieds, plaque à bandes
 const t=o.tex(TX_W,TX_H,(x,w)=>{const h=MAIN;x.textAlign='center';x.textBaseline='middle';
  if(fin){for(let k=0;k<24;k++)for(let r=0;r<4;r++){x.fillStyle=(k+r)%2?'#0d0e10':'#f4f0e8';x.fillRect(k*w/24,r*h/4,w/24+1,h/4+1)}x.fillStyle='#c8200c';x.beginPath();x.moveTo(420,0);x.lineTo(w-340,0);x.lineTo(w-420,h);x.lineTo(340,h);x.fill()}
  else{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#dc2a12');gr.addColorStop(1,'#a51708');x.fillStyle=gr;x.fillRect(0,0,w,h);
   x.fillStyle='#101114';x.beginPath();x.moveTo(0,0);x.lineTo(370,0);x.lineTo(290,h);x.lineTo(0,h);x.fill();x.beginPath();x.moveTo(w,0);x.lineTo(w-290,0);x.lineTo(w-370,h);x.lineTo(w,h);x.fill();
   x.fillStyle='rgba(255,255,255,.92)';for(const [a,b] of[[390,412],[w-272,w-250]]){x.beginPath();x.moveTo(a,0);x.lineTo(b,0);x.lineTo(b-80,h);x.lineTo(a-80,h);x.fill()}
   x.fillStyle='#fff';x.font='800 250px "Saira Condensed",sans-serif';x.fillText(num,155,h/2+14);
   x.lineWidth=30;x.lineJoin='miter';x.strokeStyle='#ff4a2a';for(let k=0;k<3;k++){x.globalAlpha=1-k*.3;x.beginPath();x.moveTo(w-228,262-k*78);x.lineTo(w-140,190-k*78);x.lineTo(w-52,262-k*78);x.stroke()}x.globalAlpha=1}
  x.fillStyle='#fff';x.font='800 268px "Saira Condensed",sans-serif';if('letterSpacing'in x)x.letterSpacing='6px';{const m=Math.min(1,1180/x.measureText(name).width);x.save();x.translate(w/2,h/2+16);x.scale(m,m);x.fillText(name,0,0);x.restore()}if('letterSpacing'in x)x.letterSpacing='0px';
  // dalles et trame de points
  x.fillStyle='rgba(0,0,0,.13)';for(let k=0;k<w;k+=8)x.fillRect(k,0,2,h);for(let k=0;k<h;k+=8)x.fillRect(0,k,w,2);x.fillStyle='rgba(0,0,0,.28)';for(let k=1;k<16;k++)x.fillRect(k*w/16-1,0,2,h);x.fillRect(0,h/2-1,w,2);
  const y=MAIN+4,th=TX_H-y;x.fillStyle='#121317';x.fillRect(0,y,940,th);x.fillStyle='#d0240e';x.fillRect(0,y,120,th);x.fillStyle='#fff';x.font='800 112px "Saira Condensed",sans-serif';x.fillText('LOAN THOMAS',540,y+th/2+6);
  x.save();x.beginPath();x.rect(960,y,1088,th);x.clip();x.fillStyle='#f2efe9';x.fillRect(960,y,1088,th);x.fillStyle='#c8200c';for(let k=0;k<12;k++){const a=880+k*170;x.beginPath();x.moveTo(a,y+th);x.lineTo(a+85,y+th);x.lineTo(a+85+th*.7,y);x.lineTo(a+th*.7,y);x.fill()}x.restore()});
 // faces imprimées réunies : [largeur, hauteur, x, y, z, face, zone de l'image, texte vertical]
 const P=[],U=[],I=[],face=(w,h,x,y,z,s,[a,b,c,d],vert)=>{const n=P.length/3,u0=a/TX_W,u1=c/TX_W,v0=1-d/TX_H,v1=1-b/TX_H;
  // s=-1 : visible en arrivant (vers -z) ; la gauche de l'image est alors du côté +x
  P.push(x+s*-w/2,y-h/2,z,x+s*w/2,y-h/2,z,x+s*w/2,y+h/2,z,x+s*-w/2,y+h/2,z);if(vert)U.push(u0,v1,u0,v0,u1,v0,u1,v1);else U.push(u0,v0,u1,v0,u1,v1,u0,v1);I.push(n,n+1,n+2,n,n+2,n+3)};
 for(const s of[-1,1])face(SW,SH,0,SY,s*(SZ+.01),s,[0,0,TX_W,MAIN]);
 for(const sd of[-1,1])for(const s of[-1,1]){face(.66,4.1,sd*LX,3.55,s*(D+.17),s,[0,MAIN+6,938,TX_H-2],1);face(1.7,.42,sd*LX,.24,s*1.012,s,[964,MAIN+6,2044,TX_H-2])}
 const fg=new T.BufferGeometry();fg.setAttribute('position',new T.Float32BufferAttribute(P,3));fg.setAttribute('uv',new T.Float32BufferAttribute(U,2));fg.setIndex(I);
 const scr=new T.Mesh(fg,new T.MeshBasicMaterial({map:t,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));g.add(scr);

 for(const sd of[-1,1]){const x=sd*LX;
  // totem : caisson rétroéclairé fixé sur les membrures
  for(const s of[-1,1]){st.box(.78,4.22,.09,x,3.55,s*(D+.12),BK);for(const y of[2,3.55,5.1])st.box(1.0,.06,.05,x,y,s*(D+.06),GA);sp.box(.05,4.22,.04,x-sd*.42,3.55,s*(D+.14),0xffffff)}
  // socle, platines, goussets, tiges d'ancrage
  st.box(1.86,1.1,2.0,x,-.07,0,CO);st.box(1.72,.06,1.86,x,.5,0,CO);
  for(const e of[-H,H])for(const z of[-D,D]){st.box(.42,.05,.42,x+e,.56,z,GA);for(const a of[0,PI/2])st.box(.36,.2,.02,x+e,.68,z,GA,a);if(QL)for(const q of[-.16,.16])for(const r of[-.16,.16])st.cyl(.02,.02,.1,x+e+q,.62,z+r,0xd5d8db,5)}
  // glissière en W devant le pied, extrémités enterrées
  const gx=sd*(W+1.12),Z=[[-8.6,-.62],[-6.2,0],[-2.1,0],[2.1,0],[4.6,-.62]],PR=[[0,.155],[.075,.115],[.075,.06],[0,.02],[0,-.02],[.075,-.06],[.075,-.115],[0,-.155]],p=[],ix=[];
  Z.forEach(([z,dy],i)=>{PR.forEach(([a,b])=>p.push(gx-sd*a,.62+dy+b,z));if(i)for(let k=0;k<7;k++){const A=(i-1)*8+k,C=A+8;sd>0?ix.push(A,C,A+1,A+1,C,C+1):ix.push(A,A+1,C,A+1,C+1,C)}});
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(p,3));bg.setIndex(ix.concat(ix.map((_,i)=>ix[i-i%3+[0,2,1][i%3]])));
  const nb2=bg.toNonIndexed();nb2.computeVertexNormals();st.add(nb2,GA);
  for(const z of[-6.1,-4.1,-2.1,0,2.1]){st.box(.07,1.3,.12,gx+sd*.14,.12,z,GA);st.box(.12,.2,.16,gx+sd*.05,.62,z,GA)}
  // mât du drapeau, haut-parleur, caméra
  st.cyl(.03,.045,2.9,sd*(LX-.6),YB+H+1.4,0,0xe2e4e6,6);st.cyl(.06,.06,.06,sd*(LX-.6),YB+H+2.87,0,GA,6);
  st.box(.34,.42,.34,sd*(LX-1.5),YB+H+.3,-.35,DK,sd*-.5,.25)}
 // coffret électrique, chemin de câbles, échelle à crinoline sur le pied droit
 st.box(.7,1.25,.42,LX+.05,1.35,1.3,0x8d9297);st.box(.76,.05,.5,LX+.05,2,1.3,DK);st.box(.9,.5,.6,LX+.05,.45,1.3,CO);st.box(.02,.9,.01,LX+.05,1.35,1.085,DK);
 st.box(2*(LX-R),.06,.24,0,YB+H+.12,.3,DK);st.box(.1,YB-R-1.4,.1,LX+H+.1,(YB-R+1.4)/2,.3,DK);
 const ex=-LX-H-.42,eh=YB-R-.7;for(const z of[-.21,.21])st.box(.05,eh,.05,ex,.7+eh/2,z,GA);for(let y=1;y<eh+.6;y+=.3)st.box(.03,.03,.42,ex,y,0,GA);for(const y of[1.6,3.6,5.6])for(const z of[-.21,.21])st.box(.42,.04,.04,ex+.2,y,z,GA);
 if(QL){for(let y=2.9;y<eh+.6;y+=.95){const tr=new T.TorusGeometry(.36,.018,4,10,PI);st.add(tr,GA,LM.mx(ex,y,0,PI/2,0,PI/2))}for(const a of[-.8,0,.8])st.box(.03,eh-2.4,.03,ex-Math.cos(a)*.36,.7+(eh+2.4)/2,Math.sin(a)*.36,GA)}

 st.build(o.steel,g);sp.build(o.strip,g,false,false);lp.build(o.lamp,g,false,false);
 // nappe de lumière sur la chaussée, visible au crépuscule
 const pl=new T.Mesh(o.poolG||(o.poolG=new T.PlaneGeometry(13,11).rotateX(-PI/2)),o.pool);pl.position.y=.07;pl.renderOrder=8;g.add(pl);
 // drapeaux
 const fl=[];for(const sd of[-1,1]){const f=new T.Mesh(new T.PlaneGeometry(1.8,1.1,10,1),sd<0?o.flagA:o.flagB),a=-.45;f.scale.setScalar(1.2);f.rotation.y=PI+a;f.position.set(sd*(LX-.6)+Math.cos(PI+a)*1.08,YB+H+2.1,-Math.sin(PI+a)*1.08);g.add(f);fl.push(f)}
 return{scr,flags:fl,SY,SH,YB};
}
