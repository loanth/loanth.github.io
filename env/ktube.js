// Ktube: a giant cinema / streaming city at night, red neon.
export const theme={top:0x03020a,bot:0x57102a,fog:0x1c0710,fn:70,ff:520};
export default function build(ctx){
const {T,P,th,rr,spot,I,Mt,SHw,tex,puffT,PI,V,W,NP,SPp,SDp,upd,RM,MOB,mergeGeometries,scrPos,far}=ctx;
const mgeo=a=>mergeGeometries(a.map(g=>g.index?g.toNonIndexed():g));
const M=MOB?.5:1,N=k=>Math.max(1,Math.round(k*M));
const bas=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c,fog:false},o));
const hdr=(r,g,b)=>new T.Color(r,g,b);
const em=(c,i,o)=>Mt(0x0c0508,Object.assign({emissive:c,emissiveIntensity:i,roughness:.5},o));
const TAU=PI*2;
const nrp=(x,z)=>{let b=0,bd=1e12;for(let i=0;i<NP;i+=4){const p=SPp[i],d=(p.x-x)**2+(p.z-z)**2;if(d<bd){bd=d;b=i}}return SPp[b]};
const faceRoad=(x,z)=>{const q=nrp(x,z);return Math.atan2(q.x-x,q.z-z)};
const sp=(a,b,mind,sd=32)=>{for(let t=0;t<25;t++){const p=spot(a,b,mind);if(p&&scrPos.every(q=>(q.x-p.x)**2+(q.z-p.z)**2>sd*sd))return p}return null};
const noShadow=m=>{m.castShadow=m.receiveShadow=false;return m};
// place several parts sharing the same transforms
const multi=(parts,list)=>parts.map(([g,m])=>{const im=I(g,m,list.length,(o,k)=>{const q=list[k];o.position.set(q.x,q.y||0,q.z);o.rotation.set(0,q.ry||0,0);o.scale.setScalar(q.s||1)});return im});
const glow=(c,s,x,y,z)=>{const m=new T.Sprite(new T.SpriteMaterial({map:puffT,color:c,blending:T.AdditiveBlending,depthWrite:false,fog:false,transparent:true}));m.scale.setScalar(s);m.position.set(x,y,z);P.add(m);return m};

const rrect=(w,h,r)=>{const s=new T.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s};
// ---------- realism helpers: rounded boxes, canvas PBR maps, contact shadows ----------
const rbox=(w,h,d,r)=>{const q=Math.max(.001,Math.min(r,w/2-.001,h/2-.001));const sh=rrect(w-2*q,h-2*q,q*.6);const g=new T.ExtrudeGeometry(sh,{depth:Math.max(.001,d-2*q),bevelEnabled:true,bevelSize:q,bevelThickness:q,bevelSegments:2,curveSegments:3});g.translate(0,0,-(d-2*q)/2);return g};
const cvs=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c};
const lin=(c,rep)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(rep)t.repeat.set(rep[0],rep[1]);return t};
const nmap=(c,k=2,rep)=>{const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,o=new ImageData(w,h),g=(i,j)=>d[(((j+h)%h)*w+((i+w)%w))*4];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=(g(i+1,j)-g(i-1,j))/255*k,dy=(g(i,j+1)-g(i,j-1))/255*k,l=Math.hypot(dx,dy,1),p=(j*w+i)*4;o.data[p]=(-dx/l*.5+.5)*255;o.data[p+1]=(dy/l*.5+.5)*255;o.data[p+2]=(1/l*.5+.5)*255;o.data[p+3]=255}
 const n=document.createElement('canvas');n.width=w;n.height=h;n.getContext('2d').putImageData(o,0,0);return lin(n,rep)};
const noiseC=(w,h,base,amp,n=2600,dot=1.6)=>cvs(w,h,(x,w,h)=>{x.fillStyle=`rgb(${base},${base},${base})`;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=base+(rr()-.5)*amp*2;x.fillStyle=`rgb(${v|0},${v|0},${v|0})`;const s=.6+rr()*dot;x.fillRect(rr()*w,rr()*h,s,s)}});
// leather / knurled grain normal, brushed-metal normal + roughness
const grainN=nmap(noiseC(128,128,128,70,5200,1.8),2.2,[2,2]);
const brushC=cvs(128,128,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){const v=90+rr()*80;x.strokeStyle=`rgba(${v|0},${v|0},${v|0},.5)`;x.lineWidth=.6;const y=rr()*h;x.beginPath();x.moveTo(0,y);x.lineTo(w,y+rr()*2-1);x.stroke()}});
const brushN=nmap(brushC,1.4,[1,2]),metR=lin(cvs(128,128,(x,w,h)=>{x.fillStyle='#8c8c8c';x.fillRect(0,0,w,h);for(let i=0;i<400;i++){const v=110+rr()*90;x.fillStyle=`rgba(${v|0},${v|0},${v|0},.6)`;x.fillRect(rr()*w,rr()*h,rr()*30,1)}}),[1,2]);
const aoT=tex(64,64,(x,w,h)=>{const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.5,'#888');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,w,h)});
const AO=[];const ao=(x,z,rx,rz,ry=0)=>AO.push([x,z,rx,rz||rx,ry]);
const pbr=(c,o)=>Mt(c,Object.assign({metalness:.85,roughness:.45,roughnessMap:metR,normalMap:brushN,normalScale:new T.Vector2(.5,.5)},o));
const rub=(c,o)=>Mt(c,Object.assign({roughness:.8,metalness:.05,normalMap:grainN,normalScale:new T.Vector2(.6,.6)},o));

// ---------- textures ----------
const mkThumb=(w,h)=>tex(w,h,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffe6d4');g.addColorStop(.5,'#ff7a8a');g.addColorStop(1,'#7a1038');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(w*(.2+rr()*.6),h*.3,h*.11,0,7);x.fill();
 for(let L=0;L<2;L++){x.fillStyle=L?'rgba(40,0,28,.7)':'rgba(120,20,60,.55)';x.beginPath();x.moveTo(0,h);for(let i=0;i<=10;i++)x.lineTo(i*w/10,h*(.5+L*.12+.22*rr()));x.lineTo(w,h);x.fill()}
 x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.arc(w/2,h/2,h*.19,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(w/2-h*.065,h/2-h*.1);x.lineTo(w/2+h*.11,h/2);x.lineTo(w/2-h*.065,h/2+h*.1);x.fill();
 x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,h*.94,w,h*.06);x.fillStyle='#ff1f3a';x.fillRect(0,h*.94,w*(.25+rr()*.5),h*.06);
 x.fillStyle='rgba(0,0,0,.75)';x.fillRect(w-h*.34,h*.8,h*.3,h*.1);x.fillStyle='#fff';x.font='bold '+(h*.08)+'px sans-serif';x.fillText('12:04',w-h*.32,h*.875)});
const thumb=mkThumb(256,144);
const phoneT=tex(128,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff9aa8');g.addColorStop(.6,'#b01848');g.addColorStop(1,'#300a22');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(w/2,h*.4,20,0,7);x.fill();x.fillRect(w/2-14,h*.4+16,28,60);
 x.fillStyle='#fff';x.font='bold 26px sans-serif';x.fillText('♥',w-34,h*.62);x.fillText('✉',w-34,h*.72);x.fillStyle='#ff1f3a';x.fillRect(0,h-6,w*.6,6)});
const winT=tex(256,512,(x,w,h)=>{x.fillStyle='#0b060c';x.fillRect(0,0,w,h);for(let yy=4;yy<h-6;yy+=16)for(let xx=4;xx<w-6;xx+=16){const r=rr();x.fillStyle='#160a14';x.fillRect(xx,yy,12,10);if(r<.36){x.fillStyle=r<.07?'#ffe0b0':r<.2?'#ff3a5c':'#a41636';x.globalAlpha=.55+rr()*.45;x.fillRect(xx+1,yy+1,10,8);x.globalAlpha=1}}});
const recT=tex(256,96,(x,w,h)=>{x.fillStyle='#050205';x.fillRect(0,0,w,h);x.fillStyle='#ff2a3c';x.beginPath();x.arc(52,h/2,24,0,7);x.fill();x.fillStyle='#fff';x.font='800 64px sans-serif';x.textBaseline='middle';x.fillText('REC',92,h/2+4)});

// ---------- far skyline (fog-free silhouettes) ----------
{const n=N(170),c=new T.Color(),parts=[],bc=[];
 winT.wrapS=winT.wrapT=T.RepeatWrapping;
 const tw=(w,h,d,x,y,z,ry,col)=>{const g=new T.BoxGeometry(w,h,d);const p=g.attributes.position,u=g.attributes.uv,nn=g.attributes.normal;
  for(let i=0;i<p.count;i++){const ax=Math.abs(nn.getX(i))>.5;const hu=(ax?(p.getZ(i)+d/2):(p.getX(i)+w/2));u.setXY(i,hu/26+(ax?.37:0),(p.getY(i)+h/2)/52+.13)}
  g.translate(0,h/2,0);g.rotateY(ry);g.translate(x,y,z);const cl=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){cl[i*3]=col.r;cl[i*3+1]=col.g;cl[i*3+2]=col.b}g.setAttribute('color',new T.BufferAttribute(cl,3));return g};
 for(let k=0;k<n;k++){const a=rr()*TAU,r=640+rr()*320,h=50+Math.pow(rr(),2)*260,w=28+rr()*60,d=w*(.6+rr()*.7),x=Math.cos(a)*r,z=Math.sin(a)*r,ry=rr()*3;c.setHSL(.96+rr()*.08,.5,.3+rr()*.28);const col=c.clone();
  parts.push(tw(w,h,d,x,0,z,ry,col));
  if(h>90){const h2=h*.28,w2=w*.62,d2=d*.62;parts.push(tw(w2,h2,d2,x,h,z,ry,col.clone().multiplyScalar(.9)));if(rr()<.5)bc.push([x,h+h2+7,z]);parts.push(tw(1.2,16,1.2,x,h+h2,z,ry,col))}}
 const m=new T.Mesh(mgeo(parts),bas(0xffffff,{map:winT,vertexColors:true}));noShadow(m).frustumCulled=false;P.add(m);
 if(bc.length){const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(bc.flat(),3));const bp=new T.Points(bg,new T.PointsMaterial({map:puffT,color:hdr(3,.2,.2),size:14,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));bp.frustumCulled=false;P.add(bp);upd.push((dt,t)=>{bp.material.opacity=(Math.floor(t*.9)%2)?.15:1})}
 // glowing thumbnail billboards on the skyline
 const c2=new T.Color();
 const tb=I(new T.PlaneGeometry(1,.5625),bas(0xffffff,{map:thumb,side:T.DoubleSide}),N(46),(o,k)=>{const a=rr()*TAU,r=560+rr()*300,w=60+rr()*70;o.position.set(Math.cos(a)*r,70+rr()*190,Math.sin(a)*r);o.rotation.set(0,Math.atan2(-o.position.x,-o.position.z)+(rr()-.5)*.5,0);o.scale.set(w,w,1)});
 const pal=[[2,.5,.55],[2.2,.25,.4],[2.2,1,.45],[1.6,.4,1.6],[2,1.8,1.7],[2,.2,.2]];for(let k=0;k<tb.count;k++){const q=pal[(rr()*pal.length)|0];tb.setColorAt(k,c2.setRGB(q[0],q[1],q[2]))}noShadow(tb).frustumCulled=false}

// ---------- giant glowing play buttons on the horizon ----------
const plateG=new T.ExtrudeGeometry(rrect(2.6,1.8,.55),{depth:.4,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:2,curveSegments:6});plateG.translate(0,0,-.2);
const tri=new T.Shape();tri.moveTo(-.38,-.52);tri.lineTo(.62,0);tri.lineTo(-.38,.52);tri.closePath();const triG=new T.ExtrudeGeometry(tri,{depth:.1,bevelEnabled:false});triG.translate(0,0,.28);
const farBtn=[];
for(let k=0;k<7;k++){const a=k/7*TAU+rr()*.5,r=470+rr()*90,s=40+rr()*30;const g=new T.Group();g.position.set(Math.cos(a)*r,s*.8+60+rr()*80,Math.sin(a)*r);g.rotation.y=Math.atan2(-g.position.x,-g.position.z);g.scale.setScalar(s);
 const a1=new T.Mesh(plateG,bas(hdr(2.4,.08,.16)));const a2=new T.Mesh(triG,bas(hdr(2.5,2.4,2.4)));g.add(a1,a2);P.add(g);farBtn.push(g);glow(hdr(.45,.03,.06),s*3,g.position.x,g.position.y,g.position.z)}
// nearer play buttons, turning slowly
const nearBtn=[];const plM=em(0xff1f3a,1.7),trM=em(0xffffff,2.2);
for(let k=0;k<N(12);k++){const p=sp(30,130,26,34);if(!p)continue;const g=new T.Group(),s=3.5+rr()*4;g.position.set(p.x,6+rr()*14,p.z);g.scale.setScalar(s);g.userData={b:g.position.y,ph:rr()*6,sp:.2+rr()*.3};g.rotation.y=rr()*6;g.add(new T.Mesh(plateG,plM),new T.Mesh(triG,trM));P.add(g);nearBtn.push(g)}

// ---------- horizon progress bar (timeline) ----------
const BN=160,bar=I(new T.BoxGeometry(1,1,1),bas(0xffffff),BN,(o,k)=>{const a=k/BN*TAU,r=585;o.position.set(Math.cos(a)*r,8,Math.sin(a)*r);o.rotation.set(0,-a,0);o.scale.set(3,3.2,TAU*r/BN*.82)});noShadow(bar).frustumCulled=false;
const knob=new T.Mesh(new T.SphereGeometry(1,16,12),bas(hdr(3,3,3)));knob.scale.setScalar(11);P.add(knob);const knobG=glow(hdr(1,.15,.2),90,0,8,0);
let barT=-1;const cA=new T.Color(),cB=new T.Color();
const setBar=(f)=>{for(let k=0;k<BN;k++){const q=k/BN;if(q<f)bar.setColorAt(k,cA.setRGB(2.2,.08+.6*(q),.16));else bar.setColorAt(k,cB.setRGB(.22,.05,.09))}bar.instanceColor.needsUpdate=true;const a=f*TAU;knob.position.set(Math.cos(a)*585,8,Math.sin(a)*585);knobG.position.copy(knob.position)};
setBar(.35);

// ---------- searchlight beams sweeping the sky ----------
const beams=[];{const cg=new T.ConeGeometry(34,900,20,1,true);cg.rotateX(PI);cg.translate(0,450,0);const cols=[0xff3a50,0xff9a6a,0xff2a90,0xffffff,0xff4030];
 for(let k=0;k<N(9);k++){const a=k/9*TAU+rr()*.4,r=330+rr()*280,pv=new T.Group();pv.position.set(Math.cos(a)*r,0,Math.sin(a)*r);const tl=new T.Group();tl.rotation.x=.35+rr()*.45;const mm=new T.Mesh(cg,bas(cols[k%5],{transparent:true,opacity:.07+rr()*.04,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));tl.add(mm);pv.add(tl);P.add(pv);beams.push([pv,(rr()<.5?-1:1)*(.12+rr()*.2),rr()*6]);glow(hdr(1,.3,.3),26,pv.position.x,3,pv.position.z)}}

// ---------- film-reel towers ----------
{const reel=(R)=>{const s=new T.Shape();s.absarc(0,0,R,0,TAU,false);for(let i=0;i<6;i++){const h=new T.Path(),a=i/6*TAU;h.absarc(Math.cos(a)*R*.56,Math.sin(a)*R*.56,R*.22,0,TAU,true);s.holes.push(h)}const c=new T.Path();c.absarc(0,0,R*.1,0,TAU,true);s.holes.push(c);const g=new T.ExtrudeGeometry(s,{depth:.6,bevelEnabled:true,bevelSize:.09,bevelThickness:.05,bevelSegments:1,curveSegments:8});g.translate(0,0,-.35);g.rotateX(PI/2);return g};
 const discs=[],rims=[];for(let i=0;i<7;i++){const R=7-i*.35,y=2+i*2.1;const d=reel(R).translate(0,y,0);discs.push(d);const t=new T.TorusGeometry(R,.22,6,28);t.rotateX(PI/2);t.translate(0,y+.4,0);rims.push(t)}
 const pole=new T.CylinderGeometry(.5,.55,22,10).translate(0,11,0);discs.push(pole);discs.push(new T.CylinderGeometry(1.5,1.9,.9,14).translate(0,.45,0));discs.push(new T.TorusGeometry(.7,.12,6,12).rotateX(PI/2).translate(0,1.1,0));for(let q=0;q<3;q++){const a=q/3*TAU;discs.push(new T.CylinderGeometry(.09,.09,22,5).translate(Math.cos(a)*1.1,11,Math.sin(a)*1.1))}
 const list=[];for(let k=0;k<N(7);k++){const p=sp(40,150,30,38);if(p)list.push({x:p.x,z:p.z,ry:rr()*6,s:1.2+rr()*1.1})}
 const ims=multi([[mgeo(discs),pbr(0x2a2328,{roughness:.5})],[mgeo(rims),em(0xff2040,2)]],list);list.forEach(q=>{glow(hdr(.5,.07,.1),11*q.s,q.x,12*q.s,q.z);ao(q.x,q.z,9*q.s)})}

// ---------- drive-in screens with car silhouettes ----------
{const screenT=mkThumb(512,288),scM=bas(0xffffff,{map:screenT,fog:true}),fM=pbr(0x1a1518,{roughness:.55,metalness:.6}),cnM=rub(0x2a2628,{roughness:.9});
 const fg=rbox(62.4,35.4,2.2,.5);
 // truss legs + catwalk
 const lg=[];for(const x of[-18,18]){lg.push(new T.CylinderGeometry(1.2,1.5,10,10).translate(x,5,-1));lg.push(new T.CylinderGeometry(.5,.9,30,8).rotateX(.22).translate(x,15,-8.5))}
 lg.push(rbox(64,.5,1.4,.12).translate(0,8.2,.2));for(let i=-15;i<=15;i++)lg.push(new T.CylinderGeometry(.05,.05,1,4).translate(i*2.05,8.8,1.3));
 const legG=mgeo(lg);
 const carPaint=Mt(0xffffff,{metalness:.85,roughness:.28,clearcoat:0});
 const prof=new T.Shape();prof.moveTo(-2.2,.32);prof.lineTo(-2.22,.78);prof.quadraticCurveTo(-2.1,.93,-1.8,.95);prof.lineTo(-1.25,.98);prof.quadraticCurveTo(-.95,1.2,-.75,1.45);prof.quadraticCurveTo(-.6,1.55,-.3,1.55);prof.lineTo(.35,1.53);prof.quadraticCurveTo(.7,1.45,.95,1.15);prof.lineTo(1.1,.98);prof.quadraticCurveTo(1.9,.95,2.1,.84);prof.quadraticCurveTo(2.25,.74,2.2,.32);prof.closePath();
 const bodyG=new T.ExtrudeGeometry(prof,{depth:1.55,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:1,curveSegments:3});bodyG.translate(0,0,-.775);bodyG.rotateY(-PI/2);
 const gl=new T.Shape();gl.moveTo(-1.05,1.04);gl.lineTo(-.72,1.42);gl.quadraticCurveTo(-.6,1.48,-.3,1.48);gl.lineTo(.35,1.46);gl.quadraticCurveTo(.62,1.4,.85,1.12);gl.lineTo(.9,1.04);gl.closePath();
 const glassG=new T.ExtrudeGeometry(gl,{depth:1.84,bevelEnabled:false});glassG.translate(0,0,-.92);glassG.rotateY(-PI/2);
 const whG=mgeo([-1.35,1.4].flatMap(z=>[-.78,.78].map(x=>new T.CylinderGeometry(.37,.37,.24,10).rotateZ(PI/2).translate(x,.37,z))));
 const tailG=mgeo([-.62,.62].map(x=>rbox(.5,.14,.08,.03).translate(x,.78,-2.28)));
 const cars=[];let made=0;
 for(let t=0;t<40&&made<(MOB?1:2);t++){const p=sp(110,230,95,60);if(!p)continue;made++;const g=new T.Group();g.position.set(p.x,0,p.z);const ry=faceRoad(p.x,p.z);g.rotation.y=ry;
  const fr=SHw(new T.Mesh(fg,fM));fr.position.y=26;g.add(fr);const sc=new T.Mesh(new T.PlaneGeometry(58,32.6),scM);sc.position.set(0,26,1.12);g.add(sc);
  const lgm=SHw(new T.Mesh(legG,fM));g.add(lgm);const ft=new T.Mesh(new T.CylinderGeometry(2.4,2.8,1.4,12),cnM);ft.position.set(-18,.7,-1);const ft2=ft.clone();ft2.position.x=18;g.add(ft,ft2);
  const fb=new T.Mesh(new T.BoxGeometry(63,.4,.3),em(0xff1f3a,2.2));fb.position.set(0,8.2,1.5);g.add(fb);P.add(g);glow(hdr(.7,.25,.3),60,p.x,26,p.z);ao(p.x,p.z,24,8,ry);
  const fx=Math.sin(ry),fz=Math.cos(ry),sx=fz,sz=-fx;// forward (towards the road) and sideways
  for(let r=0;r<3;r++)for(let c=-5;c<=5;c++){if(rr()<.3)continue;const d=22+r*10+rr()*2,l=c*5.6+(rr()-.5)*1.2+(r%2)*2.8,x=p.x+fx*d+sx*l,z=p.z+fz*d+sz*l;if(!far(x,z,34))continue;cars.push({x,z,ry:ry+PI+(rr()-.5)*.1,s:.95+rr()*.1,c:rr()});ao(x,z,2.6,1.4,ry+PI)}}
 if(cars.length){const ims=multi([[bodyG,carPaint],[glassG,Mt(0x050608,{metalness:.9,roughness:.08})],[whG,Mt(0x0a0a0c,{roughness:.9})],[tailG,em(0xff2030,2.6)]],cars);const cc=new T.Color(),pal=[0x14141a,0x1a2030,0x3a0c14,0x2a2a30,0x6a6a70,0x0c2a2a,0x7a1018];cars.forEach((q,i)=>ims[0].setColorAt(i,cc.setHex(pal[(q.c*pal.length)|0])))}}

// ---------- cinema cameras, phones ----------
const recM=em(0xff0018,3);const camBody=rub(0x1c191f,{roughness:.55,metalness:.35}),lensM=Mt(0x060608,{metalness:.9,roughness:.2,normalMap:brushN,normalScale:new T.Vector2(.3,.3)}),camMet=pbr(0x3a373d,{roughness:.4});
{const bodyG=rbox(3,2.4,4.6,.25),shG=rbox(2.6,.5,3.2,.15).translate(0,1.45,-.3),handleG=rbox(.5,.4,2.2,.15).translate(0,1.85,-.2),
 lensG=mgeo([new T.CylinderGeometry(.95,1.1,2.2,24).rotateX(PI/2).translate(0,0,3.3),new T.CylinderGeometry(1.15,1.15,.5,24).rotateX(PI/2).translate(0,0,2.45),new T.CylinderGeometry(1.2,1.2,.25,24).rotateX(PI/2).translate(0,0,4.3)]),
 glassG=new T.CircleGeometry(.85,20).translate(0,0,4.43),
 magG=mgeo([-.9,1].map(z=>new T.CylinderGeometry(1.2,1.2,.5,28).rotateZ(PI/2).translate(0,2.4+(z>0?0:0),z*1.1+(z>0?.2:0)))),
 mfG=rbox(2.6,2.2,.35,.1).translate(0,0,4.9),
 legG=mgeo([0,1,2].map(i=>{const a=i/3*TAU,g=new T.CylinderGeometry(.1,.14,5.2,7);g.rotateZ(Math.cos(a)*.3);g.rotateX(-Math.sin(a)*.3);return g.translate(Math.cos(a)*1.4,2.6-5.2/2+2.6,Math.sin(a)*1.4)})),
 headG=new T.CylinderGeometry(.5,.6,.6,10).translate(0,3.95,0);
 const bMat=[camBody,Mt(0x0a0a0c,{roughness:.1,metalness:.9})];
 for(let k=0;k<N(6);k++){const p=sp(34,120,28,36);if(!p)continue;const g=new T.Group(),sc=2.4+rr()*1.4;g.position.set(p.x,0,p.z);g.rotation.y=faceRoad(p.x,p.z)+(rr()-.5)*.8;g.scale.setScalar(sc);
 const add=(geo,m,y)=>{const o=SHw(new T.Mesh(geo,m));o.position.y=y||0;g.add(o);return o};
 add(bodyG,camBody,5.2);add(shG,camBody,5.2);add(handleG,camMet,5.2);add(lensG,lensM,5.2);add(glassG,bMat[1],5.2);add(magG,camMet,5.2).position.y=5.4;add(mfG,camBody,5.2);
 add(legG,camMet,0);add(headG,camMet,0);
 const l2=new T.Mesh(new T.TorusGeometry(1.0,.07,6,24),em(0xff2a40,1.8));l2.position.set(0,5.2,5.1);g.add(l2);
 const rc=new T.Mesh(new T.SphereGeometry(.2,10,8),recM);rc.position.set(1.35,6.2,1.7);g.add(rc);
 P.add(g);ao(p.x,p.z,5.5*sc*.5)}}
const phones=[];{const bodyG=rbox(5,10,.55,.45),scG=new T.PlaneGeometry(4.5,9.2),bM=pbr(0x16121a,{metalness:.9,roughness:.25}),sM=bas(0xffffff,{map:phoneT,fog:true});
 for(let k=0;k<N(8);k++){const p=sp(30,150,24,36);if(!p)continue;const g=new T.Group(),s=1.2+rr()*1.3;g.position.set(p.x,8+rr()*12,p.z);g.scale.setScalar(s);g.userData={b:g.position.y,ph:rr()*6};g.add(new T.Mesh(bodyG,bM));const sc=new T.Mesh(scG,sM);sc.position.z=.26;g.add(sc);const sc2=sc.clone();sc2.rotation.y=PI;sc2.position.z=-.26;g.add(sc2);P.add(g);phones.push(g)}}

// ---------- floating thumbnails ----------
const tl=[];{const n=N(110),tm=new T.InstancedMesh(new T.PlaneGeometry(3.6,2.025),bas(0xffffff,{map:thumb,side:T.DoubleSide,fog:true}),n),c=new T.Color(),pal=[[1.7,.7,.75],[1.8,.35,.5],[1.8,1.1,.6],[1.3,.5,1.5],[1.6,1.5,1.4]];tm.frustumCulled=false;
 for(let k=0;k<n;k++){const p=sp(14,200,13,24);if(!p)continue;const q=pal[(rr()*pal.length)|0];tm.setColorAt(tl.length,c.setRGB(q[0],q[1],q[2]));tl.push({x:p.x,z:p.z,y:2.5+rr()*17,ry:rr()*TAU,ph:rr()*6,s:.8+rr()*1.5})}tm.count=tl.length;P.add(tm);
 const o=new T.Object3D(),upT=(t)=>{for(let k=0;k<tl.length;k++){const q=tl[k];o.position.set(q.x,q.y+Math.sin(t*.8+q.ph)*.7,q.z);o.rotation.set(0,q.ry+(RM?0:t*.15*(k%2?1:-1)),Math.sin(t*.6+q.ph)*.07);o.scale.setScalar(q.s);o.updateMatrix();tm.setMatrixAt(k,o.matrix)}tm.instanceMatrix.needsUpdate=true};upT(0);let lt=-1;upd.push((dt,t)=>{if(RM||t-lt<.05)return;lt=t;upT(t)})}

// ---------- REC signs on poles, road studs ----------
const recList=[];for(let k=0;k<N(11);k++){const p=sp(16,100,14,30);if(p)recList.push({x:p.x,z:p.z,ry:faceRoad(p.x,p.z),s:1})}
const recMat=bas(0xffffff,{map:recT,fog:true});
if(recList.length){multi([[new T.CylinderGeometry(.25,.3,12,6).translate(0,6,0),Mt(0x15121a,{metalness:.7,roughness:.4})]],recList);
 I(new T.PlaneGeometry(7,2.6),recMat,recList.length,(o,k)=>{const q=recList[k];o.position.set(q.x,13,q.z);o.rotation.set(0,q.ry,0)}).castShadow=false}
{const sg=new T.BoxGeometry(.5,.12,1.4),sm=em(0xff2a3c,2.4),n=NP/3*2;I(sg,sm,n,(o,k)=>{const i=((k>>1)*3+1)%NP,s=k%2?1:-1,p=SPp[i],d=SDp[i];o.position.set(p.x+d.x*s*(W-.1),.1,p.z+d.z*s*(W-.1));o.rotation.y=Math.atan2(d.x,d.z)+PI/2;o.scale.setScalar(1)}).castShadow=false}

// ---------- street lamps with light pools, bollards ----------
{const sidx=scrPos.map(p=>{let b=0,bd=1e9;for(let i=0;i<NP;i+=2){const d=(SPp[i].x-p.x)**2+(SPp[i].z-p.z)**2;if(d<bd){bd=d;b=i}}return b});
 const near=i=>sidx.some(q=>{const d=Math.abs(i-q);return Math.min(d,NP-d)<15})||i<16||i>NP-8;
 const L=[];for(let i=18,n=0;i<NP-8;i+=Math.round(NP/28),n++){if(near(i))continue;const sd=n%2?1:-1,p=SPp[i],d=SDp[i];L.push({x:p.x+d.x*sd*(W+1.6),z:p.z+d.z*sd*(W+1.6),ry:Math.atan2(-d.x*sd,-d.z*sd)})}
 // pole geometry in local space: arm extends toward +z (towards the road after rotation)
 const arm=new T.TubeGeometry(new T.QuadraticBezierCurve3(V(0,9.2,0),V(0,10.4,.4),V(0,10.2,3)),10,.11,6);
 const poleG=mgeo([new T.CylinderGeometry(.13,.24,9.4,10).translate(0,4.7,0),new T.CylinderGeometry(.4,.5,.5,10).translate(0,.25,0),new T.CylinderGeometry(.3,.3,.9,10).translate(0,.95,0),arm,rbox(1.3,.22,.5,.08).translate(0,10.28,3.2),new T.CylinderGeometry(.17,.17,.3,8).translate(0,10.05,0)]);
 const lampM=Mt(0x0c0508,{emissive:0xffb060,emissiveIntensity:3.2,roughness:.4});
 const poleM=pbr(0x26262b,{roughness:.5,metalness:.7});
 const lmpG=new T.PlaneGeometry(1.1,.36).rotateX(PI/2).translate(0,10.15,3.2);
 const poolG=new T.PlaneGeometry(1,1).rotateX(-PI/2);
 const poolT=tex(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,190,110,.55)');g.addColorStop(.5,'rgba(255,140,80,.2)');g.addColorStop(1,'rgba(255,120,60,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
 multi([[poleG,poleM],[lmpG,lampM]],L);
 const pm=new T.MeshBasicMaterial({map:poolT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 I(poolG,pm,L.length,(o,k)=>{const q=L[k];o.position.set(q.x+Math.sin(q.ry)*3.2,.09,q.z+Math.cos(q.ry)*3.2);o.rotation.y=q.ry;o.scale.set(15,1,13)}).castShadow=false;
 L.forEach(q=>{ao(q.x,q.z,.9);glow(hdr(.35,.2,.1),3.5,q.x+Math.sin(q.ry)*3.2,10.1,q.z+Math.cos(q.ry)*3.2)});
 // reflective bollards on the opposite shoulder
 const bl=[];for(let i=4;i<NP-4;i+=6){if(near(i))continue;const p=SPp[i],d=SDp[i],sd=(i/6|0)%2?1:-1;bl.push({x:p.x+d.x*sd*(W+.9),z:p.z+d.z*sd*(W+.9)})}
 const bGeo=mgeo([new T.CylinderGeometry(.11,.13,.95,8).translate(0,.5,0),new T.SphereGeometry(.12,8,6).translate(0,.98,0)]);
 I(bGeo,pbr(0x2c2a30,{roughness:.55}),bl.length,(o,k)=>{o.position.set(bl[k].x,0,bl[k].z)});
 I(new T.CylinderGeometry(.135,.135,.1,8).translate(0,.7,0),em(0xff2a3c,2),bl.length,(o,k)=>{o.position.set(bl[k].x,0,bl[k].z)}).castShadow=false}

// ---------- embers rising ----------
let emb=null;{const n=N(500),pos=new Float32Array(n*3),sd=new Float32Array(n);for(let k=0;k<n;k++){const a=rr()*TAU,r=Math.sqrt(rr())*420;pos[k*3]=Math.cos(a)*r;pos[k*3+1]=rr()*60;pos[k*3+2]=Math.sin(a)*r;sd[k]=.8+rr()*2}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));emb=new T.Points(g,new T.PointsMaterial({map:puffT,color:0xff4a5a,size:2.2,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));emb.frustumCulled=false;P.add(emb);
 upd.push((dt)=>{if(RM)return;for(let k=0;k<n;k++){let y=pos[k*3+1]+sd[k]*dt;if(y>60)y=0;pos[k*3+1]=y}g.attributes.position.needsUpdate=true})}

// ---------- contact shadows ----------
if(AO.length){const am=I(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x000000,alphaMap:aoT,transparent:true,opacity:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),AO.length,(o,k)=>{const q=AO[k];o.position.set(q[0],.075,q[1]);o.rotation.y=q[4];o.scale.set(q[2]*2,1,q[3]*2)});am.castShadow=false}

// ---------- animation ----------
upd.push((dt,t,bp)=>{
 const bl=Math.floor(t*1.2)%2;recM.emissiveIntensity=bl?.15:3;recMat.color.setScalar(bl?.25:1.5);
 for(const g of nearBtn){if(!RM)g.rotation.y+=dt*g.userData.sp;g.position.y=g.userData.b+Math.sin(t*.9+g.userData.ph)*.8}
 for(const g of phones){if(!RM)g.rotation.y+=dt*.25;g.position.y=g.userData.b+Math.sin(t*.7+g.userData.ph)*.9}
 if(!RM){for(const b of beams){b[0].rotation.y+=dt*b[1]}
  const f=(t*.02)%1;if(Math.abs(f-barT)>.004){barT=f;setBar(f)}}
 for(const b of beams)b[0].children[0].rotation.z=Math.sin(t*.3+b[2])*.25;
});
}
