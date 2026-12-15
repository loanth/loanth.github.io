// BB&OW: a futuristic neon gym district at night. Chrome dumbbells & kettlebells, racks, benches, hex pylons, hologram rings, shaker towers, energy orbs.
export const theme={top:0x03050d,bot:0x1f1a52,fog:0x0b1226,fn:80,ff:560,line:0x22d3ee};
export default function build(ctx){
const {T,P,th,rr,spot,I,Mt,SHw,tex,puffT,PI,V,W,NP,SPp,SDp,upd,RM,MOB,mergeGeometries,scrPos,far,gnd,ANI,lathe}=ctx;
const mgeo=a=>mergeGeometries(a.map(g=>g.index?g.toNonIndexed():g));
const M=MOB?.5:1,N=k=>Math.max(1,Math.round(k*M)),TAU=PI*2;
const bas=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c,fog:false},o));
const hdr=(r,g,b)=>new T.Color(r,g,b);
const em=(c,i,o)=>Mt(0x05070c,Object.assign({emissive:c,emissiveIntensity:i,roughness:.4},o));
const CY=0x22d3ee,VI=0xa855f7;
const PB=mkPBR(T,ctx),OR=0xff8a1f;
const rbox=(w,h,d,r,s=2)=>{const g=new T.BoxGeometry(w,h,d,s,s,s),p=g.attributes.position,n=g.attributes.normal,hx=w/2-r,hy=h/2-r,hz=d/2-r,cl=(v,m)=>Math.max(-m,Math.min(m,v));
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ix=cl(x,hx),iy=cl(y,hy),iz=cl(z,hz);let dx=x-ix,dy=y-iy,dz=z-iz;const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;p.setXYZ(i,ix+dx*r,iy+dy*r,iz+dz*r);n.setXYZ(i,dx,dy,dz)}return g};
const chrome=()=>Mt(0xe4eaf2,{metalness:1,roughness:.12,envMapIntensity:1.5});
let _iron=null;const blackM=()=>_iron||(_iron=PB.mat('bbiron',256,256,(x,w,h,pass)=>{x.fillStyle=pass?'#808080':'#262a36';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.fillStyle=pass?(Math.random()<.5?'#606060':'#a0a0a0'):`rgba(${Math.random()<.5?'0,0,0':'90,95,110'},${Math.random()*.2})`;const r=1+Math.random()*5;x.beginPath();x.arc(Math.random()*w,Math.random()*h,r,0,7);x.fill()}PB.sp(x,w,h,3500,pass?.35:.12,1.8)},{r:.5,rv:.5,str:3},[1.5,1.5],{color:0xffffff,metalness:.7,envMapIntensity:1.4}));
const knurl=()=>PB.mat('bbknurl',128,128,(x,w,h,pass)=>{x.fillStyle=pass?'#808080':'#a8afb8';x.fillRect(0,0,w,h);for(let i=-16;i<32;i++){x.strokeStyle=pass?'#2a2a2a':'rgba(30,34,44,.7)';x.lineWidth=pass?3:1.5;x.beginPath();x.moveTo(i*8,0);x.lineTo(i*8+h,h);x.stroke();x.beginPath();x.moveTo(i*8,h);x.lineTo(i*8+h,0);x.stroke()}},{r:.35,rv:.4,str:5},[5,16],{color:0xffffff,metalness:1,envMapIntensity:1.3});
const aoT=tex(128,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.55,'rgba(0,0,0,.4)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
const AOm=new T.MeshBasicMaterial({map:aoT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const aos=[];// [x,z,rx,rz,ry]
const ao=()=>{if(!aos.length)return;const m=I(new T.PlaneGeometry(2,2).rotateX(-PI/2),AOm,aos.length,(o,k)=>{const q=aos[k];o.position.set(q[0],.06,q[1]);o.rotation.set(0,q[4]||0,0);o.scale.set(q[2],1,q[3])});m.castShadow=m.receiveShadow=false};
const nrp=(x,z)=>{let b=0,bd=1e12;for(let i=0;i<NP;i+=4){const p=SPp[i],d=(p.x-x)**2+(p.z-z)**2;if(d<bd){bd=d;b=i}}return SPp[b]};
const faceRoad=(x,z)=>{const q=nrp(x,z);return Math.atan2(q.x-x,q.z-z)};
const sp=(a,b,mind,sd=32)=>{for(let t=0;t<25;t++){const p=spot(a,b,mind);if(p&&scrPos.every(q=>(q.x-p.x)**2+(q.z-p.z)**2>sd*sd))return p}return null};
const noSh=m=>{m.castShadow=m.receiveShadow=false;return m};
const glow=(c,s,x,y,z,op=1)=>{const m=new T.Sprite(new T.SpriteMaterial({map:puffT,color:c,blending:T.AdditiveBlending,depthWrite:false,fog:false,transparent:true,opacity:op}));m.scale.setScalar(s);m.position.set(x,y,z);P.add(m);return m};
const multi=(parts,list)=>parts.map(([g,m])=>I(g,m,list.length,(o,k)=>{const q=list[k];o.position.set(q.x,q.y||0,q.z);o.rotation.set(q.rx||0,q.ry||0,q.rz||0);o.scale.setScalar(q.s||1)}));
const pools=[];// light pools on the glossy floor: [x,z,radius,colourIndex]

// ---------- glossy sci-fi floor ----------
{const paint=(x,w,h,pass)=>{x.fillStyle=pass?'#909090':'#0f1522';x.fillRect(0,0,w,h);
  if(!pass){for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=Math.random()*10|0;x.fillStyle=`rgb(${14+v},${20+v},${32+v*1.4|0})`;x.fillRect(i*128+4,j*128+4,120,120);const g=x.createLinearGradient(i*128,j*128,i*128+128,j*128+128);g.addColorStop(0,'rgba(255,255,255,.04)');g.addColorStop(1,'rgba(0,0,0,.18)');x.fillStyle=g;x.fillRect(i*128+4,j*128+4,120,120)}}
  else{for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle='#a8a8a8';x.fillRect(i*128+6,j*128+6,116,116);x.fillStyle='#8c8c8c';x.fillRect(i*128+14,j*128+14,100,100)}x.fillStyle='#202020';for(let i=0;i<=4;i++){x.fillRect(i*128-3,0,6,h);x.fillRect(0,i*128-3,w,6)}}
  // fine diamond-plate scratches
  PB.sp(x,w,h,pass?3500:2500,pass?.18:.06,2)};
 const eg=tex(512,512,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.strokeStyle='#22d3ee';x.lineWidth=3;for(let i=0;i<=w;i+=128){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}
  x.fillStyle='#a855f7';for(let i=0;i<w;i+=128)for(let j=0;j<h;j+=128)x.fillRect(i-5,j-5,10,10);x.strokeStyle='rgba(34,211,238,.3)';x.lineWidth=1.5;for(let i=0;i<w;i+=128)for(let j=0;j<h;j+=128)x.strokeRect(i+14,j+14,100,100)});
 eg.wrapS=eg.wrapT=T.RepeatWrapping;eg.repeat.set(90,90);eg.anisotropy=ANI;
 const old=gnd.material,fm=PB.mat('bbfloor',512,512,paint,{r:.3,rv:.5,str:4,ns:1.2},[90,90],{color:0xffffff,metalness:.65,emissive:0x22d3ee,emissiveMap:eg,emissiveIntensity:.42,envMapIntensity:1.1});
 gnd.material=fm;old.map&&old.map.dispose();old.emissiveMap&&old.emissiveMap!==old.map&&old.emissiveMap.dispose();old.dispose()}

// ---------- geometry kit ----------
const hexHead=(r,len,x,flat)=>{if(flat)return new T.CylinderGeometry(r,r,len,6).rotateZ(PI/2).rotateX(PI/6).translate(x,0,0);const bv=Math.min(.2,len*.3,r*.08),sh=new T.Shape();for(let i=0;i<6;i++){const a=i/6*TAU+PI/6,px=(r-bv)*Math.cos(a),py=(r-bv)*Math.sin(a);i?sh.lineTo(px,py):sh.moveTo(px,py)}
 const g=new T.ExtrudeGeometry(sh,{depth:len-2*bv,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:2});g.translate(0,0,-(len-2*bv)/2);g.rotateY(PI/2);return g.translate(x,0,0)};
// dumbbell lying along X (feet on the floor)
const dbParts=()=>{const ch=[],bk=[],nn=[],hd=[new T.CylinderGeometry(.34,.34,13,14).rotateZ(PI/2)];for(const s of[-1,1]){bk.push(hexHead(3,3,s*3.8));ch.push(hexHead(2.2,.5,s*5.55),hexHead(1.4,.4,s*2.1));nn.push(hexHead(3.1,.3,s*3.8,1))}
 return[ch,bk,nn,hd].map(a=>mgeo(a).translate(0,2.65,0))};
const [dbC,dbB,dbN,dbH]=dbParts();

// ---------- giant dumbbells (hero) ----------
{const list=[];for(let k=0;k<N(8);k++){const p=sp(24,130,20,36);if(p)list.push({x:p.x,z:p.z,ry:rr()*TAU,s:1.1+rr()*1.3})}
 multi([[dbC,chrome()],[dbH,knurl()],[dbB,blackM()],[dbN,em(CY,2.6)]],list);list.forEach(q=>{pools.push([q.x,q.z,10*q.s,0]);aos.push([q.x,q.z,7.8*q.s,3.8*q.s,q.ry])})}

// ---------- kettlebells ----------
{const body=lathe([[0,0],[1.0,0],[1.32,.1],[1.55,.55],[1.62,1.2],[1.5,1.9],[1.15,2.4],[.82,2.62],[.7,2.7],[0,2.7]],40),hand=new T.TorusGeometry(.9,.28,12,28,PI*1.25).rotateZ(-PI/8).scale(1,1.12,1).translate(0,2.95,0),belt=new T.TorusGeometry(1.575,.05,6,40).rotateX(PI/2).translate(0,.9,0),badge=new T.CylinderGeometry(.66,.66,.06,24).rotateX(PI/2).translate(0,1.3,1.56);
 const list=[];for(let k=0;k<N(10);k++){const p=sp(18,120,16,34);if(p)list.push({x:p.x,z:p.z,ry:rr()*TAU,s:2.2+rr()*2.6})}
 multi([[body,blackM()],[hand,blackM()],[mgeo([belt,badge]),em(OR,2.6)]],list);list.forEach(q=>{pools.push([q.x,q.z,5*q.s,2]);aos.push([q.x,q.z,2.1*q.s,2.1*q.s])})}

// ---------- weight racks & benches ----------
{const frame=[],mini=[],neon=[];for(const x of[-5.6,5.6])for(const z of[-.9,.9])frame.push(rbox(.4,4,.4,.08).translate(x,2,z));
 for(const [y,z0] of[[1.3,.2],[2.8,-.2]]){const sh=rbox(12.2,.28,2.4,.08).translate(0,y,0);frame.push(sh);neon.push(new T.BoxGeometry(12.2,.09,.09).translate(0,y+.02,1.2));for(let i=0;i<7;i++){const x=-5+i*1.67;mini.push(new T.CylinderGeometry(.14,.14,1.6,8).rotateX(PI/2).translate(x,y+.45,0),new T.CylinderGeometry(.55,.55,.55,6).rotateX(PI/2).translate(x,y+.45,.7),new T.CylinderGeometry(.55,.55,.55,6).rotateX(PI/2).translate(x,y+.45,-.7))}}
 neon.push(new T.BoxGeometry(.1,3.6,.1).translate(-5.6,2,1.1),new T.BoxGeometry(.1,3.6,.1).translate(5.6,2,1.1));
 const list=[];for(let k=0;k<N(8);k++){const p=sp(20,100,17,34);if(p)list.push({x:p.x,z:p.z,ry:faceRoad(p.x,p.z)+(rr()-.5)*.8,s:2.2+rr()*1.4})}
 multi([[mgeo(frame),blackM()],[mgeo(mini),chrome()],[mgeo(neon),em(CY,2.4)]],list);list.forEach(q=>{pools.push([q.x,q.z,9*q.s,0]);aos.push([q.x,q.z,6.5*q.s,1.7*q.s,q.ry])});
 // benches with loaded barbells
 const pad=[rbox(4.6,.5,1.3,.14).translate(0,1.4,0),rbox(2,.5,1.3,.14).rotateZ(.5).translate(-2.9,1.95,0)].concat([-1,1].flatMap(s=>[new T.CylinderGeometry(1.1,1.1,.32,18).rotateX(PI/2).translate(-2.8,3.8,s*2.7),new T.CylinderGeometry(1.1,1.1,.32,18).rotateX(PI/2).translate(-2.8,3.8,s*3.1)]));
 const ch=[new T.BoxGeometry(.25,1.2,.25).translate(1.8,.6,0),new T.BoxGeometry(.25,1.2,.25).translate(-1.8,.6,0),new T.BoxGeometry(.3,.2,2.4).translate(1.8,.1,0),new T.BoxGeometry(.3,.2,2.4).translate(-1.8,.1,0),new T.CylinderGeometry(.09,.09,7.4,8).rotateX(PI/2).translate(-2.8,3.8,0)];for(const z of[-1.55,1.55])ch.push(new T.BoxGeometry(.2,3.9,.2).translate(-2.8,1.95,z));
 const nn=[new T.BoxGeometry(4.6,.07,1.3).translate(0,.04,0)];for(const s of[-1,1])nn.push(new T.TorusGeometry(1.12,.05,6,24).translate(-2.8,3.8,s*3.3),new T.TorusGeometry(1.12,.05,6,24).translate(-2.8,3.8,s*2.55));
 const bl=[];for(let k=0;k<N(10);k++){const p=sp(16,90,14,32);if(p)bl.push({x:p.x,z:p.z,ry:faceRoad(p.x,p.z)+PI/2+(rr()-.5)*.6,s:2.2+rr()*1.2})}
 multi([[mgeo(pad),blackM()],[mgeo(ch),chrome()],[mgeo(nn),em(VI,2.4)]],bl);bl.forEach(q=>{pools.push([q.x,q.z,7*q.s,1]);aos.push([q.x,q.z,5.5*q.s,2.2*q.s,q.ry])})}

// ---------- hex pylons ----------
{const bt=tex(128,512,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let y=10;y<h;y+=18+((y*7)%3)*6){const c=rr()<.2?'#a855f7':'#22d3ee';x.fillStyle=c;x.globalAlpha=.5+rr()*.5;x.fillRect(0,y,w,3+rr()*5)}x.globalAlpha=.9;x.fillStyle='#22d3ee';for(let i=0;i<6;i++)x.fillRect(i*w/6+w/12-1.5,0,3,h)});
 const g=new T.CylinderGeometry(.85,1,1,6).translate(0,.5,0),n=N(24),list=[];for(let k=0;k<n;k++){const p=sp(40,210,32,40);if(p)list.push({x:p.x,z:p.z,h:28+rr()*70,r:3+rr()*3.5})}
 I(g,Mt(0x0a0d16,{metalness:.9,roughness:.22,emissive:0xffffff,emissiveMap:bt,emissiveIntensity:1.5}),list.length,(o,k)=>{const q=list[k];o.position.set(q.x,0,q.z);o.rotation.set(0,k,0);o.scale.set(q.r,q.h,q.r)});
 I(new T.CylinderGeometry(.9,.9,.5,6).translate(0,.25,0),em(CY,3),list.length,(o,k)=>{const q=list[k];o.position.set(q.x,q.h,q.z);o.rotation.set(0,k,0);o.scale.set(q.r*1.02,1,q.r*1.02)});
 // vertical beams on a few pylons
 const bg=new T.ConeGeometry(5,420,14,1,true).rotateX(PI).translate(0,210,0),cols=[CY,VI];list.slice(0,N(7)).forEach((q,k)=>{const m=noSh(new T.Mesh(bg,bas(cols[k%2],{transparent:true,opacity:.08,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})));m.position.set(q.x,q.h,q.z);m.scale.set(.5,.8,.5);P.add(m);glow(hdr(.2,1,1.4),q.r*7,q.x,q.h+1,q.z,.7)});
 list.forEach(q=>{pools.push([q.x,q.z,q.r*3,q.h>60?1:0]);aos.push([q.x,q.z,q.r*1.6,q.r*1.6])})}

// ---------- neon arches over the road ----------
{const si=scrPos.map(q=>{let b=0,bd=1e12;for(let i=0;i<NP;i++){const p=SPp[i],d=(p.x-q.x)**2+(p.z-q.z)**2;if(d<bd){bd=d;b=i}}return b});
 const near=i=>si.some(s=>{const d=Math.abs(i-s);return Math.min(d,NP-d)<34});
 const big=new T.TorusGeometry(9.4,.32,6,3,PI),inner=new T.TorusGeometry(8.2,.12,6,3,PI);
 const L=[[],[]];for(let k=0;k<8;k++){const i=(Math.round(k/8*NP)+11)%NP;if(near(i))continue;const s=SDp[i],p=SPp[i];L[k%2].push({x:p.x,z:p.z,ry:Math.atan2(-s.z,s.x),s:1,y:.02})}
 L.forEach((l,ty)=>{if(!l.length)return;multi([[big,em(ty?VI:CY,3)],[inner,em(ty?CY:VI,2.2)]],l)});}

// ---------- hologram stations ----------
const rings=[];
{const pedG=new T.CylinderGeometry(3.4,4,1.4,6).translate(0,.7,0),pedN=new T.TorusGeometry(3.5,.1,5,6).rotateX(PI/2).translate(0,1.45,0);
 const hm=new T.MeshBasicMaterial({color:hdr(.3,1.4,1.8),wireframe:true,transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false});
 const hg=mgeo([new T.CylinderGeometry(.34,.34,13,6).rotateZ(PI/2),hexHead(3,3,3.8,1),hexHead(3,3,-3.8,1)]);
 const rm=new T.MeshBasicMaterial({color:hdr(.3,1.3,1.8),transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}),rm2=new T.MeshBasicMaterial({color:hdr(1.2,.5,1.8),transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false});
 const list=[];for(let k=0;k<N(5);k++){const p=sp(30,120,24,36);if(p)list.push({x:p.x,z:p.z,ry:0,s:1.6+rr()*.8})}
 multi([[pedG,blackM()],[pedN,em(CY,3)]],list);
 list.forEach(q=>{const g=new T.Group();g.position.set(q.x,9*q.s,q.z);g.scale.setScalar(q.s);const h=new T.Mesh(hg,hm);h.scale.setScalar(.7);g.add(h);
  const rs=[];for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(6+i*1.8,.12+i*.03,6,56),i%2?rm2:rm);r.rotation.x=PI/2+(i-1)*.25;g.add(r);rs.push([r,(i%2?-1:1)*(.5+i*.25)])}P.add(g);rings.push([g,h,rs]);
  pools.push([q.x,q.z,12*q.s,0]);aos.push([q.x,q.z,4.8*q.s,4.8*q.s]);glow(hdr(.2,.9,1.3),24*q.s,q.x,9*q.s,q.z,.35)});
 upd.push((dt,t)=>{if(RM)return;for(const [g,h,rs] of rings){h.rotation.y+=dt*.6;for(const [r,sp] of rs)r.rotation.z+=dt*sp}})}

// ---------- protein shaker towers ----------
{const ob=[[0,0],[2.2,0],[2.35,.25],[2.55,3.5],[2.9,7],[2.96,7.1],[2.9,7.2]],ig=[[0,.1],[2.0,.1],[2.4,3.5],[2.62,4.9],[0,4.9]],lid=[[2.95,7],[3,7.45],[2.45,8.1],[2.2,8.8],[2.2,9.7],[1.9,9.9],[1.3,9.9],[1.3,10.3],[0,10.3]];
 const bodyG=lathe(ob.concat([[2.4,7.2],[2.45,7]].slice(0,0)),28),liqG=lathe(ig,24),lidG=lathe(lid,28),ring=new T.TorusGeometry(2.62,.06,6,32).rotateX(PI/2);
 const rg=mgeo([ring.clone().translate(0,1.5,0),ring.clone().translate(0,3.5,0).scale(1.04,1,1.04),ring.clone().translate(0,5.6,0).scale(1.08,1,1.08)]);
 const glass=new T.MeshStandardMaterial({color:0xb8eaff,metalness:.2,roughness:.08,transparent:true,opacity:.22,depthWrite:false}),liq=em(0xff8a2a,.9);
 const mk=(p,s,j)=>{const g=new T.Group();g.position.set(p.x,0,p.z);g.scale.setScalar(s);g.add(new T.Mesh(bodyG,glass),new T.Mesh(liqG,liq),new T.Mesh(lidG,blackM()),new T.Mesh(rg,em(CY,2.6)));P.add(g);pools.push([p.x,p.z,s*7,1]);aos.push([p.x,p.z,s*3.4,s*3.4]);return g};
 let c=0;for(let k=0;k<N(6);k++){const p=sp(55,160,44,44);if(p){mk(p,4+rr()*3.5);c++}}
 upd.push((dt,t)=>{liq.emissiveIntensity=.9+Math.sin(t*1.6)*.3})}

// ---------- energy orbs ----------
{const n=N(46),pts=[],c=new T.Color(),pal=[[.3,1.2,1.6],[1.3,.5,1.7],[.4,1.5,1.2],[1.6,.9,1.7]];
 for(let k=0;k<n;k++){const p=sp(10,150,9,18);if(p)pts.push({x:p.x,z:p.z,b:3+rr()*20,ph:rr()*6,r:.8+rr()*1.4,q:pal[k%4]})}
 const m=I(new T.SphereGeometry(1,14,10),new T.MeshBasicMaterial({color:0xffffff}),pts.length,(o,k)=>{o.position.set(pts[k].x,pts[k].b,pts[k].z);o.scale.setScalar(pts[k].r)});m.castShadow=false;m.frustumCulled=false;
 const pos=new Float32Array(pts.length*3),col=new Float32Array(pts.length*3);pts.forEach((q,k)=>{m.setColorAt(k,c.setRGB(q.q[0]*1.6,q.q[1]*1.6,q.q[2]*1.6));col.set([q.q[0]*.6,q.q[1]*.6,q.q[2]*.6],k*3)});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));const halo=new T.Points(g,new T.PointsMaterial({map:puffT,vertexColors:true,size:11,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));halo.frustumCulled=false;P.add(halo);
 const o=new T.Object3D();let lt=-1;const up=t=>{pts.forEach((q,k)=>{const y=q.b+Math.sin(t*.9+q.ph)*1.2;o.position.set(q.x,y,q.z);o.scale.setScalar(q.r*(1+Math.sin(t*3+q.ph)*.08));o.updateMatrix();m.setMatrixAt(k,o.matrix);pos.set([q.x,y,q.z],k*3)});m.instanceMatrix.needsUpdate=true;g.attributes.position.needsUpdate=true};up(0);
 upd.push((dt,t)=>{if(RM||t-lt<.05)return;lt=t;up(t)})}

// ---------- light pools on the floor ----------
if(pools.length){const pm=new T.MeshBasicMaterial({map:puffT,color:0xffffff,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}),cs=[[.1,.8,1],[.7,.25,1],[1,.5,.1]];
 const m=I(new T.PlaneGeometry(2,2).rotateX(-PI/2),pm,pools.length,(o,k)=>{const q=pools[k];o.position.set(q[0],.04,q[1]);o.rotation.set(0,0,0);o.scale.set(q[2],1,q[2])});m.castShadow=m.receiveShadow=false;const c=new T.Color();pools.forEach((q,k)=>m.setColorAt(k,c.setRGB(...cs[q[3]])))}

ao();
// ---------- road studs ----------
{const n=NP/3*2;I(new T.BoxGeometry(.45,.1,1.3),em(CY,2.8),n,(o,k)=>{const i=((k>>1)*3+1)%NP,s=k%2?1:-1,p=SPp[i],d=SDp[i];o.position.set(p.x+d.x*s*(W-.1),.1,p.z+d.z*s*(W-.1));o.rotation.y=Math.atan2(d.x,d.z)+PI/2}).castShadow=false}

// ---------- far skyline: hex towers, mega dumbbells, giant rings ----------
{const wt=tex(128,256,(x,w,h)=>{x.fillStyle='#060912';x.fillRect(0,0,w,h);for(let y=6;y<h;y+=9){for(let xx=4;xx<w;xx+=9){const r=rr();if(r<.3){x.fillStyle=r<.06?'#e6f9ff':r<.17?'#22d3ee':'#a855f7';x.globalAlpha=.8;x.fillRect(xx,y,5,5)}}}x.globalAlpha=1});
 const c=new T.Color(),s=I(new T.CylinderGeometry(.9,1,1,6).translate(0,.5,0),bas(0xffffff,{map:wt}),N(150),(o,k)=>{const a=rr()*TAU,r=650+rr()*300,w=16+rr()*32;o.position.set(Math.cos(a)*r,0,Math.sin(a)*r);o.rotation.set(0,rr()*3,0);o.scale.set(w,40+Math.pow(rr(),2)*250,w)});
 for(let k=0;k<s.count;k++)s.setColorAt(k,c.setHSL(.5+rr()*.2,.6,.4+rr()*.35).multiplyScalar(1.4));noSh(s).frustumCulled=false;
 // mega dumbbell monuments standing upright
 const bm=bas(0x141a28),nm=bas(hdr(.3,1.6,2));
 for(let k=0;k<4;k++){const a=k/4*TAU+.5+rr()*.4,r=560+rr()*80,g=new T.Group();g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.scale.setScalar(13+rr()*6);const inner=new T.Group();inner.rotation.z=PI/2;inner.position.y=7;g.add(inner);
  inner.add(new T.Mesh(dbC,bm),new T.Mesh(dbH,bm),new T.Mesh(dbB,bm),new T.Mesh(dbN,nm));inner.children.forEach(m=>m.position.y=-2.65);P.add(g);glow(hdr(.2,.9,1.4),230,g.position.x,g.scale.x*7,g.position.z,.5)}
 // giant floating hologram rings in the sky
 const rg=[];for(let k=0;k<5;k++){const a=k/5*TAU+rr()*.5,r=600+rr()*150,R=60+rr()*60,m=new T.Mesh(new T.TorusGeometry(R,1.8,6,6),bas(k%2?hdr(1.5,.5,2):hdr(.3,1.6,2)));m.position.set(Math.cos(a)*r,160+rr()*120,Math.sin(a)*r);m.rotation.set(rr()*3,rr()*3,0);P.add(m);rg.push([m,(rr()-.5)*.3])}
 upd.push((dt)=>{if(RM)return;for(const [m,s] of rg){m.rotation.y+=dt*s;m.rotation.x+=dt*s*.5}})}

// ---------- dust motes ----------
{const n=N(420),pos=new Float32Array(n*3),vy=new Float32Array(n);for(let k=0;k<n;k++){const a=rr()*TAU,r=Math.sqrt(rr())*360;pos.set([Math.cos(a)*r,rr()*45,Math.sin(a)*r],k*3);vy[k]=.4+rr()*1.2}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));const pt=new T.Points(g,new T.PointsMaterial({map:puffT,color:0x5ee7ff,size:1.8,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));pt.frustumCulled=false;P.add(pt);
 upd.push(dt=>{if(RM)return;for(let k=0;k<n;k++){let y=pos[k*3+1]+vy[k]*dt;if(y>45)y=0;pos[k*3+1]=y}g.attributes.position.needsUpdate=true})}
}

// ---- shared PBR helpers (duplicated per env file): canvas colour + normal + roughness maps built from a painted height field ----
const _PC={};
function mkPBR(T,ctx){const ANI=ctx.ANI||4;
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const base=(key,w,h,paint,o)=>{if(_PC[key])return _PC[key];o=o||{};
  const c0=cv(w,h),x0=c0.getContext('2d');paint(x0,w,h,0);
  const c1=cv(w,h),x1=c1.getContext('2d');x1.fillStyle='#808080';x1.fillRect(0,0,w,h);paint(x1,w,h,1);
  const d=x1.getImageData(0,0,w,h).data,hv=new Float32Array(w*h);for(let i=0;i<w*h;i++)hv[i]=d[i*4]/255;
  const c2=cv(w,h),x2=c2.getContext('2d'),n2=x2.createImageData(w,h),c3=cv(w,h),x3=c3.getContext('2d'),r3=x3.createImageData(w,h),s=o.str||3,rb=o.r==null?.8:o.r,rv=o.rv==null?.3:o.rv;if(o.p2)paint(x3,w,h,2);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,dx=hv[y*w+(x+1)%w]-hv[y*w+(x-1+w)%w],dy=hv[((y+1)%h)*w+x]-hv[((y-1+h)%h)*w+x];let nx=-dx*s,ny=dy*s,nz=1;const l=Math.hypot(nx,ny,nz);nx/=l;ny/=l;nz/=l;
   n2.data[i*4]=(nx*.5+.5)*255;n2.data[i*4+1]=(ny*.5+.5)*255;n2.data[i*4+2]=(nz*.5+.5)*255;n2.data[i*4+3]=255;
   if(!o.p2){const r=Math.max(.04,Math.min(1,rb+(.5-hv[i])*rv*2))*255;r3.data[i*4]=r3.data[i*4+1]=r3.data[i*4+2]=r;r3.data[i*4+3]=255}}
  x2.putImageData(n2,0,0);if(!o.p2)x3.putImageData(r3,0,0);
  const mk=(c,srgb)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
  return _PC[key]={map:mk(c0,1),normalMap:mk(c2),roughnessMap:mk(c3)}};
 // material params with its own repeat
 const mat=(key,w,h,paint,o,rep,extra)=>{const b=base(key,w,h,paint,o),r={};for(const k of['map','normalMap','roughnessMap']){const t=b[k].clone();t.needsUpdate=true;t.repeat.set(rep[0],rep[1]);r[k]=t}
  return new T.MeshStandardMaterial(Object.assign({map:r.map,normalMap:r.normalMap,roughnessMap:r.roughnessMap,roughness:1,normalScale:new T.Vector2((o&&o.ns)||1,(o&&o.ns)||1)},extra||{}))};
 const sp=(x,w,h,n,a,sz)=>{for(let i=0;i<n;i++){x.globalAlpha=a*Math.random();x.fillStyle=Math.random()<.5?'#000':'#fff';const s=1+Math.random()*sz;x.fillRect(Math.random()*w,Math.random()*h,s,s)}x.globalAlpha=1};
 // running-bond masonry. pass 0 colour, 1 height
 const blocks=(x,w,h,cols,rows,pass,pal,joint,o)=>{o=o||{};const bw=w/cols,bh=h/rows,R=(a)=>{let s=a;return()=>(s=(s*16807)%2147483647)/2147483647},r=R(97);
  x.fillStyle=pass?'#303030':joint;x.fillRect(0,0,w,h);
  for(let j=0;j<rows;j++){const off=(j%2)*bw/2;for(let i=-1;i<cols+1;i++){const X=i*bw+off,Y=j*bh,g=1.5,wv=bw*(o.v?.7+r()*.6:1);
    if(pass){const hh=.58+r()*.18;x.fillStyle=`rgb(${hh*255|0},${hh*255|0},${hh*255|0})`;x.fillRect(X+g,Y+g,bw-2*g,bh-2*g);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(X+g,Y+g,bw-2*g,2);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(X+g,Y+bh-g-2,bw-2*g,2);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(X+bw-g-2,Y+g,2,bh-2*g)}
    else{x.fillStyle=pal[(r()*pal.length)|0];x.fillRect(X+g,Y+g,bw-2*g,bh-2*g);const gr=x.createLinearGradient(0,Y,0,Y+bh);gr.addColorStop(0,'rgba(255,255,255,.10)');gr.addColorStop(1,'rgba(0,0,0,.16)');x.fillStyle=gr;x.fillRect(X+g,Y+g,bw-2*g,bh-2*g)}}}
  sp(x,w,h,pass?2500:1800,pass?.25:.22,2.5)};
 const tx=(w,h,paint)=>{const c=cv(w,h);paint(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;t.colorSpace=T.SRGBColorSpace;return t};
 return {base,mat,sp,blocks,cv,tx}}
