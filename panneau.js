/* Panneaux des projets : grand écran LED courbe sur mât central, dos technique, passerelle, massif planté et protégé.
   Une seule géométrie et trois matières pour les treize panneaux ; seule l'image change. */
export const PAN={W:11.4,H:5.7,Y:7.0,R:26};
export function panKit(o){
 const {T,LM,QL}=o,PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z),{W:SW,H:SH,Y:SY,R}=PAN,st=LM.mg(),sp=LM.mg(),lp=LM.mg();
 const AL=0xc6cace,GA=0x8f959b,DK=0x24272c,BK=0x101215,CO=0xa8a59d,WH=0xe4e6e6,RD=0xc8260f,n=QL?8:4,dx=SW/n,TOP=SY+SH/2,BOT=SY-SH/2;
 for(let k=0;k<n;k++){const x=-SW/2+(k+.5)*dx,w=dx+.01;
  // caisson, cadre alu, casquette et profil bas
  st.box(w,SH+.1,.5,x,SY,-.3,BK);for(const s of[-1,1])st.box(w,.16,.72,x,SY+s*(SH/2+.1),-.26,AL);st.box(w,.05,.95,x,TOP+.21,-.12,DK);
  sp.box(w,.05,.05,x,BOT-.21,.02,0xffffff);sp.box(w,.05,.05,x,TOP+.16,-.65,0xffffff);
  // dos : portes de maintenance, ventilateurs, chemins de câbles
  for(let r=0;r<3;r++){const y=BOT+SH*(r+.5)/3;st.box(dx-.07,SH/3-.07,.05,x,y,-.575,r%2?0x777d84:0x7f858c);if(QL){st.box(.05,.3,.05,x+dx*.4,y,-.62,DK);if((k+r)%2)for(let q=0;q<7;q++)st.box(dx*.55,.035,.05,x-dx*.06,y-.3+q*.1,-.61,DK);else{st.cyl(.36,.36,.06,x-dx*.06,y,-.62,DK,14,PI/2);st.cyl(.09,.09,.09,x-dx*.06,y,-.63,GA,8,PI/2);for(let q=0;q<4;q++)st.box(.66,.03,.03,x-dx*.06,y,-.66,GA,0,0,q*PI/4)}}}
  // passerelle arrière : caillebotis, lisses, montants
  st.box(w,.05,.95,x,BOT-.3,-1.12,GA);if(QL)for(let q=0;q<5;q++)st.box(.03,.04,.95,x-dx*.4+q*dx*.2,BOT-.265,-1.12,DK);
  for(const y of[.25,.7,1.1])st.box(w,.045,.045,x,BOT-.3+y,-1.57,AL);st.box(w,.14,.02,x,BOT-.2,-1.58,DK);st.box(.05,1.12,.05,x-dx/2,BOT+.26,-1.57,AL);
  if(k)st.box(.1,.16,1.0,x-dx/2,BOT-.42,-1.05,DK);
  // projecteurs de sol, tournés vers le massif
  if(k%2){st.box(.5,.1,.24,x,BOT-.33,.0,DK);lp.box(.44,.02,.18,x,BOT-.39,.0,0xffffff)}}
 for(const s of[-1,1]){st.box(.14,SH+.36,.72,s*(SW/2+.07),SY,-.26,AL);sp.box(.05,SH+.3,.05,s*(SW/2+.16),SY,-.02,0xffffff);st.box(.05,1.12,.05,s*SW/2,BOT+.26,-1.57,AL);for(const y of[.25,.7,1.1])st.box(.045,.045,.95,s*SW/2,BOT-.3+y,-1.12,AL)}
 // capteur de lumière, antenne, paratonnerre
 st.box(.3,.18,.24,SW*.36,TOP+.33,-.2,WH);st.cyl(.02,.03,1.3,-SW*.4,TOP+.85,-.3,AL,6);st.cyl(.015,.02,.9,-SW*.36,TOP+.65,-.3,AL,5);
 // tout ce qui précède suit la courbe de l'écran
 const bend=(g,uv)=>{const p=g.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i++){const a=p.getX(i)/R,r=R-p.getZ(i),c=Math.cos(a),s=Math.sin(a),u=q.getX(i),w=q.getZ(i);p.setX(i,s*r);p.setZ(i,R-c*r);q.setXYZ(i,u*c-w*s,q.getY(i),u*s+w*c)}return g};
 for(const m of[st,sp,lp])m.L.forEach(g=>bend(g));

 // mât : fût conique, brides boulonnées, tête et poutre de torsion, jambes de force
 const YT=BOT-.62,MZ=-.95;st.cyl(.5,.62,YT+.1,0,(YT-.1)/2+.1,MZ,WH,QL?28:12);
 for(const [y,r] of[[.62,.86],[3.0,.72]]){for(const s of[-.05,.05])st.cyl(r,r,.08,0,y+s,MZ,GA,QL?28:12);if(QL)for(let k=0;k<16;k++){const a=k/16*PI*2;st.cyl(.035,.035,.26,Math.cos(a)*(r-.08),y,MZ+Math.sin(a)*(r-.08),AL,6)}}
 if(QL)for(let k=0;k<8;k++){const a=k/8*PI*2;st.box(.26,.5,.035,Math.cos(a)*.7,.9,MZ+Math.sin(a)*.7,WH,-a)}
 st.cyl(.42,.42,7.6,0,YT+.05,MZ,WH,QL?20:10,0,0,PI/2);for(const x of[-3.8,-1.3,1.3,3.8])st.cyl(.5,.5,.09,x,YT+.05,MZ,GA,QL?20:10,0,0,PI/2);
 for(const x of[-3.4,-1.15,1.15,3.4]){const z=x*x/R/2;st.box(.22,SH*.86,.26,x,SY-.2,MZ+.12+z,DK);st.bar(V(x,YT+.2,MZ),V(x,BOT+.4,-.62+z),.18,DK)}
 for(const s of[-1,1])st.bar(V(s*.35,YT-1.5,MZ),V(s*2.4,YT-.2,MZ),.2,WH);
 // bague de couleur et plaque du nom
 st.cyl(.572,.58,.5,0,1.9,MZ,RD,QL?28:12);
 // échelle à crinoline, armoire électrique, gaine
 for(const x of[-.22,.22])st.box(.05,YT+.2,.05,x,YT/2+.5,MZ-.95,GA);for(let y=.9;y<YT+.5;y+=.32)st.box(.42,.03,.03,0,y,MZ-.95,GA);for(const y of[1.4,3,4.2])for(const x of[-.22,.22])st.box(.04,.04,.45,x,y,MZ-.75,GA);
 st.box(.9,1.35,.5,1.7,1.1,MZ-.9,0x8b9299);st.box(.98,.06,.58,1.7,1.8,MZ-.9,DK);st.box(1.1,.5,.7,1.7,.25,MZ-.9,CO);st.box(.02,1.2,.01,1.7,1.1,MZ-1.16,DK);
 // massif : bac en béton, terre, bordure ; muret-plaque face à la route
 const BW=7.2,BD=2.9,bz=MZ+.25;st.box(BW,2.6,BD,0,-.98,bz,CO);st.box(BW-.36,.06,BD-.36,0,.33,bz,0x33271b);for(const s of[-1,1]){st.box(BW+.1,.16,.2,0,.34,bz+s*(BD/2-.08),0xbdbab2);st.box(.2,.16,BD+.1,s*(BW/2-.08),.34,bz,0xbdbab2)}
 st.box(3.5,.92,.18,0,.72,bz+BD/2+.02,DK);st.box(3.6,.06,.24,0,1.2,bz+BD/2+.02,AL);sp.box(3.4,.035,.03,0,1.155,bz+BD/2+.13,0xffffff);
 // plantes du massif : boules taillées et graminées
 if(QL){let sd=11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(const [x,z,s] of[[-2.9,.55,.46],[-2.2,-.35,.36],[2.9,.45,.48],[2.15,.75,.34],[-1.95,.95,.3],[3.0,-.6,.34],[-3.05,-.75,.36]]){const g=new T.IcosahedronGeometry(s,3),p=g.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),h=Math.sin(X*23+x*9)*Math.sin(Y*27)*Math.sin(Z*25+z*7),f=1+h*.13;p.setXYZ(i,X*f,Y*f*.9,Z*f)}g.computeVertexNormals();st.add(g,h2(r()),LM.mx(x,.36+s*.62,bz+z,0,0,0))}
  for(let k=0;k<90;k++){const x=(r()-.5)*(BW-.8),z=(r()-.4)*(BD-.9),h=.4+r()*.45,a=r()*PI;if(Math.hypot(x,z+.25)<.95)continue;const g=new T.ConeGeometry(.035,h,3,1,true);st.add(g,[0x8a9a4a,0xa8a860,0x6f8a42][k%3],LM.mx(x,.34+h/2,bz+z,(r()-.5)*.7,a,(r()-.5)*.7))}}
 // écran : surface courbe, à peine en avant du caisson
 const sg=new T.PlaneGeometry(SW-.08,SH-.08,QL?16:8,1);sg.translate(0,SY,-.03);bend(sg);
 // liserés, projecteurs et plaque du nom : un seul dessin, couleurs prises dans la même image (bas : rouge à gauche, blanc à droite)
 const nt=o.tex(1024,256,(x,w)=>{const h=224;x.fillStyle='#121317';x.fillRect(0,0,w,256);x.fillStyle='#d0240e';x.fillRect(0,0,150,h);x.strokeStyle='#fff';x.lineWidth=20;for(let k=0;k<2;k++){x.beginPath();x.moveTo(38,158-k*44);x.lineTo(75,122-k*44);x.lineTo(112,158-k*44);x.stroke()}x.fillStyle='#fff';x.textBaseline='middle';x.font='800 150px "Saira Condensed",sans-serif';const m=Math.min(1,780/x.measureText('LOAN THOMAS').width);x.save();x.translate(196,h/2+10);x.scale(m,m);x.fillText('LOAN THOMAS',0,0);x.restore();
  x.fillStyle='#ff2c12';x.fillRect(0,h,512,32);x.fillStyle='#fff0d8';x.fillRect(512,h,512,32)});
 const flat=(m,u)=>m.L.forEach(g=>{const q=g.attributes.uv;for(let i=0;i<q.count;i++)q.setXY(i,u,.045);sp2.L.push(g)}),sp2=LM.mg();flat(sp,.25);flat(lp,.75);
 {const ng=new T.PlaneGeometry(3.3,.72),q=ng.attributes.uv;for(let i=0;i<4;i++)q.setY(i,.125+q.getY(i)*.875);sp2.add(ng,0xffffff,LM.mx(0,.72,bz+BD/2+.125))}
 const build=(m,mat)=>m.build(mat,new T.Group()).geometry,nm=new T.MeshBasicMaterial({map:nt});
 return{st:build(st,o.steel),gl:build(sp2,nm),sg,nm};
}
const h2=v=>v<.35?0x2f5226:v<.7?0x3c6430:0x4a7234;

/* image de l'écran, sur une base de 1024 × 512 : titre en bandeau, capture entière à gauche, texte à droite */
export function panImage(x,w,h,img,d){
 const k=w/1024;x.save();x.scale(k,k);w=1024;h=512;const {bg,fg,wrap}=d,C='"Saira Condensed",sans-serif',S='Saira,sans-serif';
 x.fillStyle=bg;x.fillRect(0,0,w,h);let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.2)');x.fillStyle=g;x.fillRect(0,0,w,h);
 // chevrons de la marque, en filigrane
 x.save();x.globalAlpha=.07;x.strokeStyle=fg;x.lineWidth=46;for(let q=0;q<4;q++){x.beginPath();x.moveTo(690,600-q*120);x.lineTo(880,430-q*120);x.lineTo(1070,600-q*120);x.stroke()}x.restore();
 // titre sur une ligne, toujours entier
 x.textBaseline='alphabetic';x.fillStyle=fg;x.font='800 124px '+C;const m=Math.min(1,830/x.measureText(d.t).width);x.save();x.translate(30,64+44*Math.max(.72,m));x.scale(m,m);x.fillText(d.t,0,0);x.restore();
 x.textAlign='right';x.font='800 74px '+C;x.fillText(d.n,928,98);x.globalAlpha=.6;x.font='600 34px '+C;x.textAlign='left';x.fillText('/ '+d.N,936,98);x.globalAlpha=1;
 // capture 16:10
 const X=30,Y=132,B=568,H=355;x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X+8,Y+10,B,H);x.fillStyle='#0c0d10';x.fillRect(X-5,Y-5,B+10,H+10);
 if(img){const a=img.width/img.height,t=B/H;let cw=img.width,ch=img.height;if(a>t)cw=ch*t;else ch=cw/t;x.drawImage(img,(img.width-cw)/2,0,cw,ch,X,Y,B,H)}else{x.fillStyle=bg;x.fillRect(X,Y,B,H);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(X,Y,B,H)}
 const L=630,TW=w-L-30;x.fillStyle=fg;x.fillRect(L,Y-5,84,8);x.font='500 33px '+S;{const l=wrap(x,d.d,TW),n=5;if(l.length>n){l.length=n;l[n-1]=l[n-1].replace(/[ ,.:;]*\S*$/,'')+'…'}l.forEach((s,i)=>x.fillText(s,L,Y+46+i*41))}
 // technologies en pastilles
 x.font='600 25px '+S;let cx=L,cy=h-32,rows=[[]],rw=0;for(const s of d.k.split(' · ')){const q=x.measureText(s).width+28;if(rw+q>TW&&rw){rows.push([]);rw=0}rows[rows.length-1].push([s,q]);rw+=q+9}
 rows=rows.slice(0,2);rows.forEach((r,i)=>{cx=L;cy=h-62-(rows.length-1-i)*49;for(const [s,q] of r){x.fillStyle=fg;x.beginPath();x.roundRect?x.roundRect(cx,cy,q,40,20):x.rect(cx,cy,q,40);x.fill();x.fillStyle=bg;x.fillText(s,cx+14,cy+29);cx+=q+9}});
 // joints des dalles LED
 x.fillStyle='rgba(0,0,0,.13)';for(let q=1;q<8;q++)x.fillRect(q*128-.5,0,1,h);for(let q=1;q<4;q++)x.fillRect(0,q*128-.5,w,1);
 x.restore();
}
