// Plantes: lush botanical garden — Victorian glasshouses, giant potted plants, flower beds, a shopping-cart planter, butterflies.
export const theme={top:0x3f94d8,bot:0xf2dc9a,fog:0xaccb92,fn:120,ff:820,gr:['#4e8a32','#3b7226',8],road:0x5b4a3a,line:0xf5e6c4,sun:0xfff0d0,si:2.5,hi:.5};
export default function build(ctx){const {T,P,th,rr,spot,at2,I,Mt,lathe,SPIN,SHw,tex,puffT,PI,V,W,NP,SPp,SDp,upd,mergeGeometries,RM,MOB,gnd}=ctx;
 const H=MOB?.5:1,TAU=PI*2,pick=a=>a[(rr()*a.length)|0];
 let cx=0,cz=0;for(let i=0;i<NP;i++){cx+=SPp[i].x;cz+=SPp[i].z}cx/=NP;cz/=NP;let R0=0;for(let i=0;i<NP;i++)R0=Math.max(R0,Math.hypot(SPp[i].x-cx,SPp[i].z-cz));
 gnd.material.color.setHex(0xb4cf9e);
 const ni=g=>g.index?g.toNonIndexed():g;
 const col=(g,hex)=>{g=ni(g);const c=new T.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));return g};
 const PB=mkPBR(T,ctx);
 const hsh=(x,y,z)=>{const v=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453;return v-Math.floor(v)};
 const rag=(g,a)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);p.setXYZ(i,x+(hsh(x,y,z)-.5)*a,y+(hsh(z,x,y)-.5)*a*.6,z+(hsh(y,z,x)-.5)*a)}g.computeVertexNormals();return g};
 const foliage=(rep,m)=>PB.mat('pfoli',256,256,(x,w,h,pass)=>{if(!pass){x.fillStyle='#e8e8e8';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${.05+Math.random()*.16})`;const r=2+Math.random()*7;x.beginPath();x.arc(Math.random()*w,Math.random()*h,r,0,7);x.fill()}}else{for(let i=0;i<1100;i++){const v=Math.random();x.fillStyle=`rgba(${v>.5?'255,255,255':'0,0,0'},${.15+Math.random()*.3})`;const r=1.5+Math.random()*5;x.beginPath();x.arc(Math.random()*w,Math.random()*h,r,0,7);x.fill()}}},{r:.85,rv:.2,str:3},rep,m);
 // leaf atlas: mid-rib at u=.5, side veins, neutral corner at (0..0.04)
 const LFp=(x,w,h,pass)=>{x.fillStyle=pass?'#808080':'#f4f4f2';x.fillRect(0,0,w,h);
  if(!pass){const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(0,0,0,.14)');g.addColorStop(.5,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(0,0,0,.14)');x.fillStyle=g;x.fillRect(w*.05,0,w*.95,h)}
  x.lineCap='round';for(let k=0;k<12;k++){const y0=h*(.05+k*.075);for(const s of[-1,1]){x.strokeStyle=pass?'#303030':'rgba(40,70,20,.28)';x.lineWidth=pass?4:2.4;x.beginPath();x.moveTo(w*.5,y0);x.quadraticCurveTo(w*.5+s*w*.22,y0+h*.03,w*.5+s*w*.46,y0+h*.17);x.stroke()}}
  x.strokeStyle=pass?'#101010':'rgba(40,70,20,.38)';x.lineWidth=pass?9:5;x.beginPath();x.moveTo(w*.5,0);x.lineTo(w*.5,h);x.stroke();
  x.fillStyle=pass?'#808080':'#f4f4f2';x.fillRect(0,0,w*.05,h*.05);if(pass)PB.sp(x,w,h,900,.07,2)};
 const LF=PB.base('pleaf',256,256,LFp,{r:.55,rv:.3,str:3});
 const lv=(g,xr,yr)=>{const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/(2*xr)+.5+10,p.getY(i)/yr);return g};
 const mg=a=>mergeGeometries(a.map(g=>{g=ni(g);let u=g.attributes.uv;if(u===undefined){u=new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2);g.setAttribute('uv',u)}if(u.getX(0)>=9){for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)-10)}else{for(let i=0;i<u.count;i++)u.setXY(i,.012,.012)}return g}));
 const M4=(x,y,z,rx=0,ry=0,rz=0,s=1,order='XYZ')=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,order)),new T.Vector3(s,s,s));
 const tg=(g,m,hex)=>{g=hex!==undefined?col(g,hex):ni(g);g.applyMatrix4(m);return g};
 const UPV=new T.Vector3(0,1,0);
 const bar=(a,b,r,hex,seg=5)=>{const d=new T.Vector3().subVectors(b,a),L=d.length(),g=col(new T.CylinderGeometry(r,r,L,seg).translate(0,L/2,0),hex);g.applyMatrix4(new T.Matrix4().compose(a,new T.Quaternion().setFromUnitVectors(UPV,d.normalize()),new T.Vector3(1,1,1)));return g};
 const v3=(x,y,z)=>new T.Vector3(x,y,z);
 const VC=(o={})=>{const m=Mt(0xffffff,Object.assign({vertexColors:true,roughness:.6,map:LF.map,normalMap:LF.normalMap,roughnessMap:LF.roughnessMap},o));if(o.roughness!=null)m.roughnessMap=null;return m};
 const greens=[0x2f7d32,0x3f9a3c,0x2a6e3a,0x57ab45,0x1f6a45];
 // shapes
 const leafShape=holes=>{const s=new T.Shape();s.moveTo(0,.4);s.bezierCurveTo(-.9,-.2,-1.5,1,-1.1,2.2);s.bezierCurveTo(-.7,3.2,-.2,3.6,0,4);s.bezierCurveTo(.2,3.6,.7,3.2,1.1,2.2);s.bezierCurveTo(1.5,1,.9,-.2,0,.4);
  if(holes)for(const [x,y,a,b] of [[-.62,1.3,.16,.32],[.62,1.3,.16,.32],[-.55,2.35,.14,.3],[.55,2.35,.14,.3],[-.28,3.1,.1,.2],[.28,3.1,.1,.2]]){const h=new T.Path();h.absellipse(x,y,a,b,0,TAU,false,0);s.holes.push(h)}return s};
 const monsLeaf=lv(new T.ShapeGeometry(leafShape(true),6),1.5,4),heart=lv(new T.ShapeGeometry(leafShape(false),6),1.5,4);
 const frondG=lv(new T.ShapeGeometry((()=>{const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(-.7,2,-.9,4.5);s.quadraticCurveTo(-.4,6,0,7.5);s.quadraticCurveTo(.4,6,.9,4.5);s.quadraticCurveTo(.7,2,0,0);return s})(),4),.9,7.5);
 const potG=(hex,rim)=>mg([col(lathe([[.01,0],[.95,0],[1.4,1.9],[.01,1.9]],20),hex),col(lathe([[1.4,1.75],[1.58,1.75],[1.58,2.25],[1.4,2.25]],20),rim),col(new T.CylinderGeometry(1.45,1.45,.1,18).translate(0,2.15,0),0x4a3322)]);
 const leafAt=(g,x,y,z,a,d,s,hex)=>tg(g.clone(),M4(x,y,z,-PI/2+d,-a-PI/2,0,s,'YXZ'),hex);
 // plants
 const monstera=()=>{const a=[potG(0xc2592f,0xd06a3c)];for(let i=0;i<11;i++){const an=i/11*TAU+rr()*.4,d=1.4+rr()*2.4,h=4.2+rr()*3.4,tip=v3(Math.cos(an)*d,h,Math.sin(an)*d);a.push(bar(v3(Math.cos(an)*.3,2.1,Math.sin(an)*.3),tip,.09,0x4b8f3a));a.push(leafAt(monsLeaf,tip.x,tip.y,tip.z,an,-.5+rr()*.7,.85+rr()*.5,pick(greens)))}return mg(a)};
 const snake=()=>{const a=[potG(0xf0e8d8,0xffffff)];for(let i=0;i<20;i++){const an=rr()*TAU,tl=rr()*.22,h=5+rr()*4,w=.5+rr()*.25,s=new T.Shape();s.moveTo(-w,0);s.lineTo(-w*1.15,h*.5);s.lineTo(0,h);s.lineTo(w*1.15,h*.5);s.lineTo(w,0);const d=.15+rr()*.9,sx=Math.cos(an)*d,sz=Math.sin(an)*d;
   const m=M4(sx,2.1,sz,Math.sin(an)*tl*-1,rr()*6,Math.cos(an)*tl,1,'YXZ');a.push(tg(lv(new T.ShapeGeometry(s,2),w*1.15,h),m,0xc9b645));const s2=new T.Shape(),w2=w*.88;s2.moveTo(-w2,0);s2.lineTo(-w2*1.1,h*.5);s2.lineTo(0,h*.93);s2.lineTo(w2*1.1,h*.5);s2.lineTo(w2,0);a.push(tg(lv(new T.ShapeGeometry(s2,2),w2*1.1,h*.93),m.clone().multiply(new T.Matrix4().makeTranslation(0,0,.03)),pick([0x2e6a3d,0x24593a,0x3a7a44])))}return mg(a)};
 const cactus=()=>{const c=0x4c9158,a=[potG(0xb5532c,0xc5633a),tg(new T.CapsuleGeometry(1,7,4,10),M4(0,6,0),c)];
  for(const [sx,y,h] of [[1,5,2.8],[-1,6.4,2.2]]){a.push(tg(new T.CylinderGeometry(.62,.62,2.1,10),M4(sx*1.9,y,0,0,0,PI/2),c));a.push(tg(new T.CapsuleGeometry(.62,h,4,8),M4(sx*2.9,y+h/2+.2,0),c))}
  for(let i=0;i<6;i++)a.push(tg(new T.IcosahedronGeometry(.32,0),M4(Math.cos(i)*.6,10+Math.sin(i*2)*.15,Math.sin(i)*.6),pick([0xf06292,0xff8a65,0xffd54f])));
  for(let i=0;i<26;i++){const an=rr()*TAU,y=2.5+rr()*6;a.push(tg(new T.ConeGeometry(.07,.4,4),M4(Math.cos(an),y,Math.sin(an),0,0,0,1),0xf5eec4).applyMatrix4(new T.Matrix4().identity()))}return mg(a)};
 const pothos=()=>{const a=[tg(new T.CylinderGeometry(1.1,1.4,3.2,14),M4(0,1.6,0),0xe8dcc6),tg(new T.CylinderGeometry(1.3,1.3,.4,14),M4(0,3.4,0),0xe8dcc6),potG(0x2f6f78,0x3f8f98).applyMatrix4(M4(0,3.3,0))];
  for(let i=0;i<9;i++){const an=i/9*TAU+rr()*.4,top=4.6;for(let k=0;k<8;k++){const t=k/7,y=top+1.2-t*(top-.6)+(rr()-.5)*.2,r=1.3+Math.sin(t*3)*.5+t*.5;const px=Math.cos(an)*r,pz=Math.sin(an)*r;a.push(tg(heart.clone(),M4(px,y,pz,0,PI/2-an,PI+(rr()-.5)*.5,.38+rr()*.1),pick([0x4aa04a,0x6bb84e,0x2f8a46,0x9acd4c])));
    if(k)a.push(bar(v3(Math.cos(an)*(r-.1),y+.6,Math.sin(an)*(r-.1)),v3(px,y,pz),.04,0x4b7a35,4))}}
  for(let k=0;k<14;k++){const an=rr()*TAU,d=rr()*1.1;a.push(tg(heart.clone(),M4(Math.cos(an)*d,3.7+rr()*.6,Math.sin(an)*d,-PI/2+.5,-an-PI/2,0,.5+rr()*.3,'YXZ'),pick([0x4aa04a,0x6bb84e,0x2f8a46])))}return mg(a)};
 const palm=()=>{const a=[];let x=0,z=0;for(let i=0;i<6;i++){const y=i*1.5;a.push(tg(new T.CylinderGeometry(.42-i*.03,.5-i*.03,1.7,7),M4(x,y+.8,z,0,0,-i*.03),0x8a6a45));x+=i*.05}
  const fr=[];for(let i=0;i<11;i++){const an=i/11*TAU+rr()*.3,g=frondC.clone(),c=new T.Color(pick([0x8fd070,0xa8e080,0x78c060,0xb8e890])),n=g.attributes.position.count,ca=new Float32Array(n*3);for(let q=0;q<n;q++){ca[q*3]=c.r;ca[q*3+1]=c.g;ca[q*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(ca,3));g.applyMatrix4(M4(x,9.2,z,-PI/2+.2+rr()*.6,-an-PI/2,0,.85+rr()*.35,'YXZ'));fr.push(g)}
  return{trunk:mg(a),leaf:mergeGeometries(fr)}};
 const bush=()=>{const B=CB(),cc=v3(0,.8,0);for(let k=0;k<30;k++){const a=rr()*TAU,r=Math.sqrt(rr())*1.15,c=v3(Math.cos(a)*r,.3+rr()*1.2,Math.sin(a)*r),[u,w]=rndAx(),nrm=c.clone().sub(cc);nrm.y+=.25;nrm.normalize();const sh=.62+.38*Math.min(1,c.y/1.3);tintC.setRGB(sh*(.85+rr()*.2),sh*(.92+rr()*.15),sh*(.82+rr()*.2));card(B,c,u,w,1.5+rr()*.8,1.5+rr()*.8,nrm,tintC)}return CBg(B)};
 const IP=(n,fn)=>{const p=palm(),ms=[],o=new T.Object3D();for(let k=0;k<n;k++){o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1);if(fn(o,k)===false)continue;o.updateMatrix();ms.push(o.matrix.clone())}if(!ms.length)return;const f=(q,k)=>{ms[k].decompose(q.position,q.quaternion,q.scale)};I(p.trunk,VC({roughness:.8}),ms.length,f);I(p.leaf,palmM,ms.length,f)};
 const mkLeafTex=(w,h,paint)=>{const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=ctx.ANI||4;return t};
 const leafTex=mkLeafTex(256,256,(x,w,h)=>{const cols=['#2f7d32','#3f9a3c','#2a6e3a','#57ab45','#4a9a3a','#6fb548','#256a34'];
  x.strokeStyle='#4a3524';x.lineWidth=3;for(let i=0;i<6;i++){const a=Math.random()*TAU;x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.cos(a)*70,128+Math.sin(a)*70);x.stroke()}
  for(let i=0;i<170;i++){const a=Math.random()*TAU,d=Math.sqrt(Math.random())*108,L=17+Math.random()*15,Wd=6+Math.random()*4;x.save();x.translate(128+Math.cos(a)*d,128+Math.sin(a)*d);x.rotate(Math.random()*TAU);const g=x.createLinearGradient(0,0,0,-L);const c0=pick(cols);g.addColorStop(0,'#1c4a24');g.addColorStop(1,c0);x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(Wd,-L*.5,0,-L);x.quadraticCurveTo(-Wd,-L*.5,0,0);x.fill();x.strokeStyle='rgba(15,50,20,.55)';x.lineWidth=1;x.beginPath();x.moveTo(0,0);x.lineTo(0,-L*.9);x.stroke();x.restore()}});
 const needleTex=mkLeafTex(256,128,(x,w,h)=>{x.strokeStyle='#3a2a1a';x.lineWidth=3;x.beginPath();x.moveTo(0,64);x.lineTo(256,64);x.stroke();const cols=['#1f5a34','#2a6a3e','#174a2c','#33793f'];
  for(let k=0;k<70;k++){const X=k*3.6,len=(52-X*.12)*(.75+Math.random()*.4);for(const s of[-1,1]){const a=s*(.9+Math.random()*.3);x.strokeStyle=cols[(Math.random()*4)|0];x.lineWidth=2.2;x.beginPath();x.moveTo(X,64);x.lineTo(X+10+Math.random()*6,64+s*len*.85);x.stroke()}}});
 const leafM=Mt(0xffffff,{map:leafTex,alphaTest:.5,vertexColors:true,roughness:.72,metalness:0}),needleM=Mt(0xffffff,{map:needleTex,alphaTest:.45,vertexColors:true,roughness:.8,metalness:0});
 const barkM=PB.mat('pbark',64,128,(x,w,h,pass)=>{if(!pass){x.fillStyle='#6a4a34';x.fillRect(0,0,w,h)}for(let i=0;i<46;i++){x.fillStyle=pass?(Math.random()<.5?'#000':'#fff'):`rgba(${Math.random()<.5?'30,20,12':'150,120,90'},.4)`;x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,10+Math.random()*50)}},{r:.95,str:3},[2,1]);
 const tbar=(a,b,r0,r1,seg=7)=>{const d=new T.Vector3().subVectors(b,a),L=d.length(),g=new T.CylinderGeometry(r1,r0,L,seg,1,true).translate(0,L/2,0);g.applyMatrix4(new T.Matrix4().compose(a,new T.Quaternion().setFromUnitVectors(UPV,d.normalize()),new T.Vector3(1,1,1)));return g};
 const CB=()=>({p:[],n:[],u:[],c:[]});
 // two-sided card with a fixed outward normal and a vertex tint (so both faces shade the same: soft foliage lighting)
 const card=(B,c,ux,wx,sx,sy,nrm,col)=>{const cs=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]],P4=cs.map(([a,b])=>[c.x+ux.x*a*sx*.5+wx.x*b*sy*.5,c.y+ux.y*a*sx*.5+wx.y*b*sy*.5,c.z+ux.z*a*sx*.5+wx.z*b*sy*.5]);
  for(const tri of[[0,1,2],[0,2,3],[0,2,1],[0,3,2]])for(const q of tri){B.p.push(...P4[q]);B.n.push(nrm.x,nrm.y,nrm.z);B.u.push(cs[q][2],cs[q][3]);B.c.push(col.r,col.g,col.b)}};
 const CBg=B=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(B.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(B.u,2));g.setAttribute('color',new T.Float32BufferAttribute(B.c,3));return g};
 const tintC=new T.Color(),rndAx=()=>{const n=new T.Vector3(rr()-.5,rr()-.5,rr()-.5).normalize(),u=new T.Vector3().crossVectors(n,Math.abs(n.y)>.9?new T.Vector3(1,0,0):UPV).normalize();return[u,new T.Vector3().crossVectors(n,u).normalize()]};
 const palmTex=mkLeafTex(128,512,(x,w,h)=>{x.lineCap='round';const cols=['#2f8a3c','#3fa14a','#2a7a38','#5ab04e'];for(let k=0;k<48;k++){const y=506-k*10.4,t=k/47,len=(58*Math.sin(Math.PI*Math.pow(t,.75))+10);for(const sg of[-1,1]){x.strokeStyle=cols[(Math.random()*4)|0];x.lineWidth=4.5-t*2;x.beginPath();x.moveTo(64,y);x.quadraticCurveTo(64+sg*len*.55,y-len*.15,64+sg*len,y-len*.55);x.stroke()}}x.strokeStyle='#6a7a3a';x.lineWidth=4;x.beginPath();x.moveTo(64,512);x.lineTo(64,0);x.stroke()});
 const palmM=Mt(0xffffff,{map:palmTex,alphaTest:.4,vertexColors:true,side:T.DoubleSide,roughness:.65,metalness:0});
 const frondC=(()=>{const g=new T.PlaneGeometry(5.6,8,2,8).translate(0,4,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/8;p.setZ(i,-t*t*3.4+(Math.abs(p.getX(i))/2.8)*(-.5*t)*0)}g.computeVertexNormals();return g})();
 // giant potted plants
 const potted=[[monstera,2.2,2.9],[snake,2.4,3.2],[cactus,2.0,2.8],[pothos,2.0,2.6]];
 potted.forEach(([fn,s0,s1],q)=>{const g=fn(),n=(MOB?3:5);I(g,VC({side:T.DoubleSide,roughness:.55}),n,o=>{if(!at2(o,17,50,0,16))return false;o.scale.setScalar(s0+rr()*(s1-s0))})});
 // outdoor palms and bushes
 IP(Math.round(14*H),o=>{if(!at2(o,17,120,0,16))return false;o.scale.setScalar(1.2+rr()*1.4)});
 I(bush(),leafM,Math.round(60*H),o=>{if(!at2(o,11.5,70,0,10))return false;o.scale.setScalar(1.2+rr()*1.5)});
 // ---------- Victorian glasshouses ----------
 const glassM=Mt(0xbfeaea,{transparent:true,opacity:.3,roughness:.05,metalness:.2,depthWrite:false,side:T.DoubleSide,emissive:0x2a5a5a,emissiveIntensity:.25});
 const frameM=VC({roughness:.45});
 const whiteC=0xf6f4ec;
 const ghGlass=(len,wid,wh,rh)=>{const s=new T.Shape();s.moveTo(-wid/2,0);s.lineTo(wid/2,0);s.lineTo(wid/2,wh);s.lineTo(0,wh+rh);s.lineTo(-wid/2,wh);return new T.ExtrudeGeometry(s,{depth:len,bevelEnabled:false}).translate(0,0,-len/2)};
 const ghFrame=(len,wid,wh,rh)=>{const a=[],pk=v3(0,wh+rh,0),n=Math.round(len/3.2);
  for(let i=0;i<=n;i++){const z=-len/2+i*len/n;for(const sx of[-1,1]){a.push(bar(v3(sx*wid/2,0,z),v3(sx*wid/2,wh,z),.16,whiteC,4));a.push(bar(v3(sx*wid/2,wh,z),v3(0,wh+rh,z),.14,whiteC,4))}
   }
  for(const sx of[-1,1]){a.push(bar(v3(sx*wid/2,wh,-len/2),v3(sx*wid/2,wh,len/2),.2,whiteC,4));a.push(bar(v3(sx*wid/2,.5,-len/2),v3(sx*wid/2,.5,len/2),.2,whiteC,4));a.push(tg(new T.BoxGeometry(.5,1.1,len),M4(sx*wid/2,.55,0),0xe9e4d6));
   for(let k=1;k<3;k++)a.push(bar(v3(sx*wid/2*(1-k*.33),wh+rh*k*.33,-len/2),v3(sx*wid/2*(1-k*.33),wh+rh*k*.33,len/2),.1,whiteC,4))}
  a.push(bar(v3(0,wh+rh,-len/2),v3(0,wh+rh,len/2),.26,whiteC,5));
  for(const sz of[-1,1])for(let k=-3;k<=3;k++)a.push(bar(v3(k*wid/8,0,sz*len/2),v3(k*wid/8*(1-(wh+rh)*0)*(1),wh+rh*(1-Math.abs(k)/4)*(Math.abs(k)>=4?0:1)*.9,sz*len/2),.08,whiteC,3));
  return mg(a)};
 const ghDome=r=>{const a=[];for(let i=0;i<10;i++)a.push(tg(new T.TorusGeometry(r,.2,5,22,PI),M4(0,0,0,0,i/10*PI,0),whiteC));for(const f of[.35,.65,.88]){const rr2=r*Math.sqrt(1-f*f);a.push(tg(new T.TorusGeometry(rr2,.16,5,26).rotateX(PI/2),M4(0,r*f,0),whiteC))}a.push(tg(new T.SphereGeometry(.7,8,6),M4(0,r+.2,0),0xe8c36a));return mg(a)};
 const gLen=50,gWid=16,gWh=6,gRh=6.5,gGl=ghGlass(gLen,gWid,gWh,gRh),gFr=ghFrame(gLen,gWid,gWh,gRh),gtG=ghGlass(30,gWid,gWh,gRh),gtF=ghFrame(30,gWid,gWh,gRh),dG=new T.SphereGeometry(10,20,10,0,TAU,0,PI/2),dF=ghDome(10);
 const ghs=[];for(let k=0;k<(MOB?2:3);k++){const p=spot(38,80,34)||spot(46,130,36)||spot(44,130,34)||spot(44,130,33)||spot(44,130,33);if(!p)continue;let bi=0,bd=1e9;for(let i=0;i<NP;i+=4){const d=(SPp[i].x-p.x)**2+(SPp[i].z-p.z)**2;if(d<bd){bd=d;bi=i}}const t=SPp[(bi+4)%NP].clone().sub(SPp[bi]);ghs.push({x:p.x,z:p.z,a:Math.atan2(t.x,t.z)})}
 const inner=[];
 const mkGH=(g,sc)=>{const gr=new T.Group();const n1=new T.Mesh(gGl,glassM),f1=SHw(new T.Mesh(gFr,frameM)),n2=new T.Mesh(gtG,glassM),f2=SHw(new T.Mesh(gtF,frameM));n2.rotation.y=f2.rotation.y=PI/2;
  const d1=new T.Mesh(dG,glassM),d2=SHw(new T.Mesh(dF,frameM));d1.position.y=d2.position.y=gWh-.5;gr.add(n1,f1,n2,f2,d1,d2);gr.scale.setScalar(sc);return gr};
 ghs.forEach(g=>{const m=mkGH(g,1.35);m.position.set(g.x,0,g.z);m.rotation.y=g.a;P.add(m);const ca=Math.cos(g.a),sa=Math.sin(g.a);
  for(let q=0;q<9;q++){const lx=(q<3?0:(rr()-.5)*gLen*.8),lz=(q<3?(q-1)*14:(rr()-.5)*5);const x=q<3?(q-1)*0:lx,z=q<3?(q-1)*14:lz;const wx=g.x+(ca*x+sa*z)*1.35,wz=g.z+(-sa*x+ca*z)*1.35;inner.push({x:wx,z:wz,k:q<4?0:1,s:(q<4?1.1+rr()*.5:1+rr()*.8)*1.3})}});
 {const pa=inner.filter(i=>i.k===0),ba=inner.filter(i=>i.k===1);if(pa.length)IP(pa.length,(o,k)=>{o.position.set(pa[k].x,0,pa[k].z);o.scale.setScalar(pa[k].s*1.5);o.rotation.y=rr()*6});if(ba.length)I(bush(),leafM,ba.length,(o,k)=>{o.position.set(ba[k].x,0,ba[k].z);o.scale.setScalar(ba[k].s*2.2)})}
 // far giant glasshouses
 for(let k=0;k<2;k++){const a=k*2.1+.7+rr()*.5,r=R0+380+k*60,m=mkGH(0,3.2);m.position.set(cx+Math.cos(a)*r,0,cz+Math.sin(a)*r);m.rotation.y=-a;P.add(m)}
 // ---------- flower beds ----------
 const beds=[];for(let k=0;k<(MOB?8:18);k++){const p=spot(13,62,12);if(p)beds.push({x:p.x,z:p.z,r:3+rr()*3,c:[pick([0xff5d8f,0xff9f1c,0xffe14d,0xffffff,0xb388ff,0xff6b6b,0x4dd0e1])]})}
 const fls=[];beds.forEach(b=>{const c2=pick([0xff5d8f,0xff9f1c,0xffe14d,0xffffff,0xb388ff,0xff6b6b]);for(let q=0;q<(MOB?18:34);q++){const a=rr()*TAU,d=Math.sqrt(rr())*b.r*.92;fls.push({x:b.x+Math.cos(a)*d,z:b.z+Math.sin(a)*d,h:.8+rr()*1.4,c:rr()<.65?b.c[0]:c2})}});
 I(new T.CircleGeometry(1,24).rotateX(-PI/2),PB.mat('psoil',128,128,(x,w,h,pass)=>{if(!pass){x.fillStyle='#4a3322';x.fillRect(0,0,w,h);PB.sp(x,w,h,900,.3,3)}else{for(let i=0;i<500;i++){const v=Math.random();x.fillStyle=`rgba(${v>.5?'255,255,255':'0,0,0'},${.2+Math.random()*.3})`;x.beginPath();x.arc(Math.random()*w,Math.random()*h,1+Math.random()*4,0,7);x.fill()}}},{r:.95,str:3},[3,3],{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),beds.length,(o,k)=>{o.position.set(beds[k].x,.07,beds[k].z);o.scale.setScalar(beds[k].r)}).castShadow=false;
 I(new T.TorusGeometry(1,.18,6,28).rotateX(PI/2),Mt(0xb8a58a,{roughness:.9}),beds.length,(o,k)=>{o.position.set(beds[k].x,.15,beds[k].z);o.scale.set(beds[k].r,1.4,beds[k].r)});
 I(new T.CylinderGeometry(.04,.06,1,4).translate(0,.5,0),Mt(0x3f8f3a),fls.length,(o,k)=>{const f=fls[k];o.position.set(f.x,0,f.z);o.scale.set(1,f.h,1)}).castShadow=false;
 const petG=(()=>{const pos=[],N=12;for(let i=0;i<N;i++){const r0=i%2?.32:.62,r1=(i+1)%2?.32:.62,a0=i/N*TAU,a1=(i+1)/N*TAU;pos.push(0,.16,0,Math.cos(a0)*r0,0,Math.sin(a0)*r0,Math.cos(a1)*r1,0,Math.sin(a1)*r1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g})();
 const fh=I(petG,Mt(0xffffff,{roughness:.55,side:T.DoubleSide,emissive:0x221100,emissiveIntensity:.15}),fls.length,(o,k)=>{const f=fls[k];o.position.set(f.x,f.h+.15,f.z);o.rotation.set((rr()-.5)*.6,rr()*6,(rr()-.5)*.6);o.scale.setScalar(1.25)});fh.castShadow=false;
 I(new T.IcosahedronGeometry(.16,0),Mt(0xf0c030,{roughness:.8}),fls.length,(o,k)=>{const f=fls[k];o.position.set(f.x,f.h+.2,f.z)}).castShadow=false;
 {const c=new T.Color();for(let k=0;k<fh.count;k++)fh.setColorAt(k,c.setHex(fls[k].c))}
 I(new T.IcosahedronGeometry(1,1),foliage([1,1],{color:0x4a9a44}),beds.length*3,(o,k)=>{const b=beds[k/3|0],a=(k%3)*2.1+rr();o.position.set(b.x+Math.cos(a)*b.r*.45,.35,b.z+Math.sin(a)*b.r*.45);o.scale.set(1.4,.6,1.4)}).castShadow=false;
 // ---------- trees: tapered trunks + branches + alpha-tested leaf-card clusters (merged per material) ----------
 const mkTree=()=>{const tr=[],B=CB(),pts=[v3(0,0,0)],lean=rr()*6;for(let i=1;i<=4;i++)pts.push(v3(Math.cos(lean)*i*.18*(rr()+.4),i*2.1+(i>3?.2:0),Math.sin(lean)*i*.18*(rr()+.4)));const rad=[.95,.58,.42,.3,.14];
  for(let i=0;i<4;i++)tr.push(tbar(pts[i],pts[i+1],rad[i],rad[i+1],i?7:9));
  const anchors=[v3(pts[4].x,pts[4].y+1.6,pts[4].z)],nb=7+((rr()*3)|0);
  for(let b=0;b<nb;b++){const y=3.2+rr()*4.6,a=b/nb*TAU+rr()*.7,seg=Math.min(3,(y/2.1)|0),f=(y-pts[seg].y)/2.1,s0=v3(pts[seg].x+(pts[seg+1].x-pts[seg].x)*f,y,pts[seg].z+(pts[seg+1].z-pts[seg].z)*f),L=3.2+rr()*2.6+(y<5?.8:0),e=v3(s0.x+Math.cos(a)*L,s0.y+L*.38+rr()*1.4,s0.z+Math.sin(a)*L);tr.push(tbar(s0,e,.2,.07,5));anchors.push(e);
   for(let q=0;q<2;q++){const m=s0.clone().lerp(e,.5+q*.12),a2=a+(q?1:-1)*(.6+rr()*.5),e2=v3(m.x+Math.cos(a2)*2.4,m.y+1.3+rr()*1.2,m.z+Math.sin(a2)*2.4);tr.push(tbar(m,e2,.08,.035,4));anchors.push(e2)}}
  const cc=v3(pts[4].x,9.6,pts[4].z);
  for(const an of anchors)for(let k=0;k<7;k++){const o=new T.Vector3(rr()-.5,(rr()-.5)*.8,rr()-.5).multiplyScalar(4.6),c=an.clone().add(o),[u,w]=rndAx(),s=3.2+rr()*2.2,nrm=c.clone().sub(cc);nrm.y=nrm.y*.8+.35;nrm.normalize();const k2=Math.max(0,Math.min(1,(c.y-4)/10)),sh=.58+.42*k2;tintC.setRGB(sh*(.82+rr()*.25),sh*(.9+rr()*.2),sh*(.78+rr()*.2));card(B,c,u,w,s,s,nrm,tintC)}
  const tg2=mergeGeometries(tr.map(g=>{g=ni(g);return g}));return{trunk:tg2,leaf:CBg(B)}};
 const mkFir=()=>{const tr=[tbar(v3(0,0,0),v3(0,16.4,0),.62,.05,7)],B=CB(),NT=8;
  for(let i=0;i<NT;i++){const y=2.6+i*1.75,Lc=(5.6*(1-i/(NT+.6))+1.5),n=Math.max(6,10-i),a0=rr()*TAU;for(let k=0;k<n*2;k++){const lay=k&1,a=a0+(k>>1)/n*TAU+lay*(PI/n)+rr()*.2,dir=v3(Math.cos(a),-.42+lay*.2,Math.sin(a)).normalize(),c=v3(0,y-lay*.35,0).addScaledVector(dir,Lc*.5),w=v3(-Math.sin(a),0,Math.cos(a)),nrm=v3(Math.cos(a)*.55,.85,Math.sin(a)*.55).normalize(),sh=.7+.3*(i/NT)+(lay?.0:-.06);tintC.setRGB(sh*(.9+rr()*.15),sh*(.95+rr()*.12),sh*(.85+rr()*.15));card(B,c,dir,w,Lc*1.05,Lc*.85,nrm,tintC)}}
  for(let k=0;k<6;k++){const a=k/6*TAU,dir=v3(Math.cos(a)*.3,1,Math.sin(a)*.3).normalize(),c=v3(0,16.4,0).addScaledVector(dir,1.0),w=v3(-Math.sin(a),0,Math.cos(a));tintC.setRGB(.9,.95,.85);card(B,c,dir,w,2.3,1.6,v3(0,1,0),tintC)}
  return{trunk:mergeGeometries(tr.map(ni)),leaf:CBg(B)}};
 const trs=[];for(let k=0;k<(MOB?14:30);k++){const p=spot(17,130,15);if(p)trs.push({x:p.x,z:p.z,s:.85+rr()*.7,r:rr()*6})}
 {const V4=[0,1,2,3].map(mkTree),by=[[],[],[],[]];trs.forEach((t,i)=>by[i&3].push(t));
  V4.forEach((v,q)=>{const Ls=by[q];if(!Ls.length)return;const f=(o,k)=>{const t=Ls[k];o.position.set(t.x,0,t.z);o.rotation.y=t.r;o.scale.setScalar(t.s*.95)};I(v.trunk,barkM,Ls.length,f);I(v.leaf,leafM,Ls.length,f)});
  const F2=[mkFir(),mkFir()],nf=Math.round(36*H),fp=[];for(let k=0;k<nf;k++){const o=new T.Object3D();if(!at2(o,19,150,0,16))continue;fp.push({x:o.position.x,z:o.position.z,r:o.rotation.y,s:.85+rr()*.95})}
  F2.forEach((v,q)=>{const Ls=fp.filter((_,i)=>(i&1)===q);if(!Ls.length)return;const f=(o,k)=>{const t=Ls[k];o.position.set(t.x,0,t.z);o.rotation.y=t.r;o.scale.setScalar(t.s)};I(v.trunk,barkM,Ls.length,f);I(v.leaf,needleM,Ls.length,f).castShadow=false})}
 // ---------- watering cans ----------
 const canG=hex=>mg([tg(new T.CylinderGeometry(1.3,1.4,2.3,16),M4(0,1.15,0),hex),tg(new T.CylinderGeometry(1.3,1.3,.12,16),M4(0,2.3,0),0x333a40),bar(v3(1,.6,0),v3(3.6,3.4,0),.22,hex),tg(new T.ConeGeometry(.65,.7,12),M4(3.85,3.65,0,0,0,-PI/2-.75),0xcfd6dc),tg(new T.TorusGeometry(1.15,.12,6,18,PI),M4(-1.1,1.25,0,0,0,PI/2+.1),hex),tg(new T.TorusGeometry(1.1,.12,6,18,PI),M4(0,2.3,0,PI/2,0,0).multiply(new T.Matrix4().makeRotationZ(PI*.05)),hex)]);
 [0x2fa59a,0xe8574b,0xf2b632].forEach(hx=>I(canG(hx),VC({roughness:.35,metalness:.35}),MOB?2:3,o=>{if(!at2(o,16.5,42,0,15))return false;o.scale.setScalar(2+rr()*1.4)}));
 // ---------- wheelbarrows ----------
 const wbG=hex=>{const a=[tg(new T.CylinderGeometry(1.7,1.0,1.3,4,1),M4(0,1.8,0,0,PI/4,0).multiply(new T.Matrix4().makeScale(1.55,1,1)),hex),tg(new T.CylinderGeometry(.75,.75,.35,14),M4(2.4,.75,0,PI/2,0,0),0x2b2b2b),tg(new T.CylinderGeometry(.3,.3,.4,8),M4(2.4,.75,0,PI/2,0,0),0xbfc6cc)];
  for(const sz of[-.9,.9]){a.push(bar(v3(-1.6,1.4,sz),v3(-4.3,2.4,sz*1.1),.1,0xa0764a));a.push(bar(v3(-1.7,1.3,sz),v3(-1.9,0,sz),.09,0x666c70))}
  a.push(bar(v3(1.6,1.4,.7),v3(2.4,.75,.2),.08,0x666c70),bar(v3(1.6,1.4,-.7),v3(2.4,.75,-.2),.08,0x666c70));
  a.push(tg(new T.IcosahedronGeometry(1.6,1).scale(1.5,.5,1),M4(0,2.45,0),0x4a3220));
  for(let i=0;i<14;i++){const an=rr()*TAU,d=rr()*1.6;a.push(tg(new T.IcosahedronGeometry(.34,0),M4(Math.cos(an)*d*1.3,2.9+rr()*.7,Math.sin(an)*d*.8),pick([0xff5d8f,0xffe14d,0xff9f1c,0xb388ff,0xffffff])));}
  for(let i=0;i<5;i++){const an=i*1.3;a.push(tg(heart.clone(),M4(Math.cos(an)*.9,2.8,Math.sin(an)*.7,-PI/2+.9,-an-PI/2,0,.35,'YXZ'),pick(greens)))}return mg(a)};
 [0xd9473f,0x2f8a8a,0xf2b632].forEach(hx=>I(wbG(hx),VC({roughness:.5,side:T.DoubleSide}),MOB?2:3,o=>{if(!at2(o,16.5,42,0,15))return false;o.scale.setScalar(1.7+rr()*1)}));
 // ---------- hero: shopping-cart planters ----------
 const cartG=(()=>{const a=[],ch=0xd2d9df,Lb=3,Wb=1.8,Lt=4.2,Wt=2.4,yb=2.4,yt=5.6;const cb=[[-Lb,-Wb],[Lb,-Wb],[Lb,Wb],[-Lb,Wb]],ct=[[-Lt,-Wt],[Lt,-Wt],[Lt,Wt],[-Lt,Wt]];
  for(let i=0;i<4;i++){const j=(i+1)%4;a.push(bar(v3(cb[i][0],yb,cb[i][1]),v3(cb[j][0],yb,cb[j][1]),.12,ch));a.push(bar(v3(ct[i][0],yt,ct[i][1]),v3(ct[j][0],yt,ct[j][1]),.16,ch));a.push(bar(v3(cb[i][0],yb,cb[i][1]),v3(ct[i][0],yt,ct[i][1]),.12,ch))}
  for(let k=1;k<7;k++){const f=k/7,x0=-Lb+2*Lb*f,x1=-Lt+2*Lt*f;for(const s of[-1,1])a.push(bar(v3(x0,yb,s*Wb),v3(x1,yt,s*Wt),.07,ch,4))}
  for(let k=1;k<4;k++){const f=k/4,z0=-Wb+2*Wb*f,z1=-Wt+2*Wt*f;for(const s of[-1,1])a.push(bar(v3(s*Lb,yb,z0),v3(s*Lt,yt,z1),.07,ch,4))}
  for(const f of[.33,.66]){const y=yb+(yt-yb)*f,L=Lb+(Lt-Lb)*f,Wd=Wb+(Wt-Wb)*f;for(const s of[-1,1]){a.push(bar(v3(-L,y,s*Wd),v3(L,y,s*Wd),.06,ch,4));a.push(bar(v3(s*L,y,-Wd),v3(s*L,y,Wd),.06,ch,4))}}
  for(let k=-2;k<=2;k++){a.push(bar(v3(-Lb,yb,k*Wb/2.2),v3(Lb,yb,k*Wb/2.2),.06,ch,4))}for(let k=-3;k<=3;k++)a.push(bar(v3(k*Lb/3.2,yb,-Wb),v3(k*Lb/3.2,yb,Wb),.06,ch,4));
  a.push(bar(v3(-Lt,yt,-Wt),v3(-Lt-1.6,7.6,-Wt),.2,0xe8574b),bar(v3(-Lt,yt,Wt),v3(-Lt-1.6,7.6,Wt),.2,0xe8574b),bar(v3(-Lt-1.6,7.6,-Wt),v3(-Lt-1.6,7.6,Wt),.24,0xe8574b));
  for(const sx of[-1,1])for(const sz of[-1,1]){a.push(bar(v3(sx*Lb*.9,yb,sz*Wb*.8),v3(sx*Lb*.85,1.1,sz*Wb*.7),.12,0x777f86));a.push(tg(new T.CylinderGeometry(.62,.62,.4,14),M4(sx*Lb*.85,.65,sz*Wb*.85+sz*.2,PI/2,0,0),0x2a2a2a));a.push(tg(new T.CylinderGeometry(.25,.25,.5,8),M4(sx*Lb*.85,.65,sz*Wb*.85+sz*.2,PI/2,0,0),0xd2d9df))}
  a.push(bar(v3(-Lb*.85,1.1,-Wb*.7),v3(Lb*.85,1.1,-Wb*.7),.1,0x777f86),bar(v3(-Lb*.85,1.1,Wb*.7),v3(Lb*.85,1.1,Wb*.7),.1,0x777f86));
  a.push(tg(new T.BoxGeometry(2,.8,2.6),M4(-Lt+.2,6,0),0xfaf6e8));
  return mg(a)})();
 const cartFill=(()=>{const a=[tg(new T.IcosahedronGeometry(1,1).scale(3.6,1.3,2.1),M4(0,5.6,0),0x4a3220)];
  for(let i=0;i<9;i++){const an=i/9*TAU,d=1+rr()*2;a.push(leafAt(monsLeaf,Math.cos(an)*d*1.2,6.4,Math.sin(an)*d*.7,an,-.2+rr()*.8,1.1+rr()*.7,pick(greens)))}
  for(let i=0;i<16;i++){const an=rr()*TAU,d=rr();a.push(bar(v3(Math.cos(an)*d*3,6,Math.sin(an)*d*1.6),v3(Math.cos(an)*d*3.6,8+rr()*2.5,Math.sin(an)*d*2),.07,0x4b8f3a));}
  for(let i=0;i<30;i++){const an=rr()*TAU,d=Math.sqrt(rr());a.push(tg(new T.IcosahedronGeometry(.55,0),M4(Math.cos(an)*d*3.8,7.6+rr()*2.8,Math.sin(an)*d*2,rr(),rr(),rr()),pick([0xff5d8f,0xffe14d,0xff9f1c,0xb388ff,0xffffff,0xff6b6b])))}
  for(let i=0;i<7;i++){const x=-3.2+i*1.1;a.push(tg(heart.clone(),M4(x,5.2,2.2,-.15,0,0,.55+rr()*.3),pick(greens)))}return mg(a)})();
 const carts=[];for(let k=0;k<2;k++){const p=spot(19+k*8,32+k*10,16);if(p)carts.push(p)}
 carts.forEach(p=>{let bi=0,bd=1e9;for(let i=0;i<NP;i+=3){const d=(SPp[i].x-p.x)**2+(SPp[i].z-p.z)**2;if(d<bd){bd=d;bi=i}}const g=new T.Group();g.position.set(p.x,0,p.z);g.rotation.y=Math.atan2(SPp[bi].x-p.x,SPp[bi].z-p.z)-PI/2+.5;g.scale.setScalar(1.7);
  g.add(SHw(new T.Mesh(cartG,VC({roughness:.3,metalness:.7,side:T.DoubleSide}))),SHw(new T.Mesh(cartFill,VC({roughness:.6,side:T.DoubleSide}))));P.add(g)});
 // ---------- far backdrop ----------
 [[0x4f8a4a,0],[0x6e9f62,170],[0x8fb77e,340]].forEach(([c,o],L)=>{const n=30;I(new T.SphereGeometry(1,12,8),Mt(c,{roughness:1}),n,(m,k)=>{const a=(k+rr()*.8)/n*TAU,r=R0+230+o+rr()*60,w=70+rr()*90,h=26+rr()*50;m.position.set(cx+Math.cos(a)*r,-h*.2,cz+Math.sin(a)*r);m.scale.set(w,h,w*.8)}).castShadow=false});
 I(rag(new T.ConeGeometry(1,1,16,4),.12),Mt(0x7f9fb8,{roughness:1,emissive:0x2a4a66,emissiveIntensity:.25}),20,(o,k)=>{const a=(k+rr())/20*TAU,r=R0+880+rr()*100,h=130+rr()*160;o.position.set(cx+Math.cos(a)*r,h*.5-10,cz+Math.sin(a)*r);o.scale.set(110+rr()*120,h,110+rr()*120)}).castShadow=false;
 I(rag(new T.ConeGeometry(1,1,8,2).translate(0,.5,0),.1),foliage([1,2],{color:0x2f7a48}),Math.round(140*H),(o,k)=>{const a=rr()*TAU,r=R0+120+rr()*140,h=22+rr()*32;o.position.set(cx+Math.cos(a)*r,0,cz+Math.sin(a)*r);o.scale.set(h*.22,h,h*.22)}).castShadow=false;
 for(let k=0;k<(MOB?10:22);k++){const a=rr()*TAU,r=R0+280+rr()*500,s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:0xffffff,opacity:.9,transparent:true,depthWrite:false,fog:false}));s.position.set(cx+Math.cos(a)*r,150+rr()*130,cz+Math.sin(a)*r);s.scale.set(240+rr()*240,90+rr()*60,1);P.add(s)}
 // ---------- butterflies ----------
 const NB=Math.round(48*H),wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.9,0,.7,-.8,0,-.6,0,0,0,.8,0,-.6,.9,0,.7],3));wg.computeVertexNormals();
 const bf=new T.InstancedMesh(wg,new T.MeshBasicMaterial({side:T.DoubleSide}),NB),bh=[];{const c=new T.Color();for(let i=0;i<NB;i++){const p=spot(8,40,6)||{x:cx,z:cz};bh.push({x:p.x,z:p.z,y:1.5+rr()*5,ph:rr()*6,sp:.3+rr()*.4,r:2+rr()*5});bf.setColorAt(i,c.setHex(pick([0xffb703,0xff6b9a,0x5ec8ff,0xffffff,0xc77dff,0xff8a3d])))}}
 bf.frustumCulled=false;P.add(bf);const du=new T.Object3D(),setB=t=>{for(let i=0;i<NB;i++){const b=bh[i],a=t*b.sp+b.ph;du.position.set(b.x+Math.cos(a)*b.r,b.y+Math.sin(t*1.7+b.ph)*.8,b.z+Math.sin(a*1.3)*b.r);du.rotation.set(0,-a+PI/2,Math.sin(t*3+b.ph)*.2);const f=.3+.7*Math.abs(Math.sin(t*10+b.ph*3));du.scale.set(f*1.4,1.4,1.4);du.updateMatrix();bf.setMatrixAt(i,du.matrix)}bf.instanceMatrix.needsUpdate=true};setB(0);
 // ---------- pollen motes ----------
 const NM=Math.round(380*H),mp=new Float32Array(NM*3),mv=new Float32Array(NM);for(let i=0;i<NM;i++){mp[i*3]=SPp[0].x+(rr()-.5)*90;mp[i*3+1]=rr()*18;mp[i*3+2]=SPp[0].z+(rr()-.5)*90;mv[i]=rr()*6}
 const mgm=new T.BufferGeometry();mgm.setAttribute('position',new T.BufferAttribute(mp,3));const pts=new T.Points(mgm,new T.PointsMaterial({color:0xfff2a0,size:.4,map:puffT,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.9}));pts.frustumCulled=false;P.add(pts);
 upd.push((dt,t,bp)=>{if(RM)return;setB(t);const a=mgm.attributes.position.array;for(let i=0;i<NM;i++){const j=i*3;a[j]+=Math.sin(t*.5+mv[i])*.5*dt;a[j+1]+=(.25+Math.sin(t+mv[i])*.2)*dt;a[j+2]+=Math.cos(t*.4+mv[i])*.5*dt;if(a[j+1]>18)a[j+1]=0;let d=a[j]-bp.x;if(d>45)a[j]-=90;else if(d<-45)a[j]+=90;d=a[j+2]-bp.z;if(d>45)a[j+2]-=90;else if(d<-45)a[j+2]+=90}mgm.attributes.position.needsUpdate=true});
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
