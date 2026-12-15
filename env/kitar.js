// Kitar: a music-festival valley at sunset (giant guitars, stage, crowd, light strings, canyon backdrop).
export const theme={fn:200,ff:1150,gr:['#b58d5a','#96703f',4],fog:0xd0916a,top:0x2a1240,bot:0xff9a3c};
export default function build(ctx){const {road,T,P,th,rr,spot,at2,I,Mt,lathe,SPIN,SHw,tex,puffT,PI,V,W,NP,SPp,SDp,upd,far,scrPos,RM,MOB,mergeGeometries,UP}=ctx;
 const H=MOB?.5:1,add=(o)=>{P.add(o);return o};
 // ---- realism helpers: canvas PBR maps, smooth rocks, rounded boxes, contact shadows ----
 const cvs=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c};
 const lin=(c,rep)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(rep)t.repeat.set(rep[0],rep[1]);return t};
 const nmap=(c,k=2,rep)=>{const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,o=new ImageData(w,h),g=(i,j)=>d[(((j+h)%h)*w+((i+w)%w))*4];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=(g(i+1,j)-g(i-1,j))/255*k,dy=(g(i,j+1)-g(i,j-1))/255*k,l=Math.hypot(dx,dy,1),p=(j*w+i)*4;o.data[p]=(-dx/l*.5+.5)*255;o.data[p+1]=(dy/l*.5+.5)*255;o.data[p+2]=(1/l*.5+.5)*255;o.data[p+3]=255}
  const n=document.createElement('canvas');n.width=w;n.height=h;n.getContext('2d').putImageData(o,0,0);return lin(n,rep)};
 const noiseC=(w,h,base,amp,n=2600,dot=1.6)=>cvs(w,h,(x,w,h)=>{x.fillStyle=`rgb(${base},${base},${base})`;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=base+(rr()-.5)*amp*2;x.fillStyle=`rgb(${v|0},${v|0},${v|0})`;const s=.6+rr()*dot;x.fillRect(rr()*w,rr()*h,s,s)}});
 const stoneN=nmap(noiseC(128,128,128,80,5000,2.4),2.4,[2,2]);
 const rrs=(w,h,r)=>{const s=new T.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s};
 const rbox=(w,h,d,r)=>{const q=Math.max(.001,Math.min(r,w/2-.001,h/2-.001,d/2-.001));const g=new T.ExtrudeGeometry(rrs(w-2*q,h-2*q,q*.6),{depth:Math.max(.001,d-2*q),bevelEnabled:true,bevelSize:q,bevelThickness:q,bevelSegments:2,curveSegments:3});g.translate(0,0,-(d-2*q)/2);return g};
 // smooth lumpy rock (unit size, flat-ish bottom)
 const rock=(sd,flat=.7,lump=.2)=>{const g=new T.SphereGeometry(1,16,11),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=Math.sin(x*2.1+sd)*.5+Math.sin(y*2.9+sd*1.7)*.35+Math.sin(z*2.5+sd*.6)*.5+Math.sin(x*6+z*5+sd)*.12+Math.sin(y*7-x*4+sd*2)*.08;const k=1+n*lump;x*=k;y*=k;z*=k;if(y<0)y*=flat*.5;p.setXYZ(i,x,y,z)}g.computeVertexNormals();return g};
 const AO=[];const ao=(x,z,rx,rz,ry=0)=>AO.push([x,z,rx,rz||rx,ry]);
 const aoT=tex(64,64,(x,w,h)=>{const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.5,'#888');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,w,h)});
 const flushAO=(op=.5)=>{if(AO.length){const am=I(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x000000,alphaMap:aoT,transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),AO.length,(o,k)=>{const q=AO[k];o.position.set(q[0],.08,q[1]);o.rotation.y=q[4];o.scale.set(q[2]*2,1,q[3]*2)});am.castShadow=false}};

 const ni=g=>g.index?g.toNonIndexed():g;
 const bx=(w,h,d,x,y,z,rx=0,rz=0)=>{const g=new T.BoxGeometry(w,h,d);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);return g.translate(x,y,z)};
 const cy=(r,h,x,y,z,s=10)=>new T.CylinderGeometry(r,r,h,s).translate(x,y,z);
 const MB=(g,m)=>new T.Mesh(g,m);
 {const gm=ctx.gnd&&ctx.gnd.material;if(gm){gm.color.setHex(0xe6cfa8);gm.envMapIntensity=.4}}
 if(road&&road.material){road.material.roughness=.97;road.material.metalness=0;if(road.material.normalScale)road.material.normalScale.setScalar(.35)}
 // ---------- far backdrop: sun, horizon glow, canyon mesas ----------
 {const sd=new T.Vector3(.8,.1,.5).normalize().multiplyScalar(1100);
  const sm=MB(new T.CircleGeometry(52,48),new T.MeshBasicMaterial({color:new T.Color(2.4,1.45,.6),fog:false}));sm.position.copy(sd);sm.lookAt(0,0,0);add(sm);
  const hl=new T.Sprite(new T.SpriteMaterial({map:puffT,color:new T.Color(1.3,.7,.28),fog:false,transparent:true,opacity:.45,blending:T.AdditiveBlending,depthWrite:false}));hl.scale.set(520,400,1);hl.position.copy(sd).multiplyScalar(.99);add(hl);
  const gt=tex(4,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,140,60,0)');g.addColorStop(.35,'rgba(255,140,60,0)');g.addColorStop(.74,'rgba(255,150,70,.65)');g.addColorStop(1,'rgba(255,90,60,.35)');x.fillStyle=g;x.fillRect(0,0,w,h)});
  const ring=MB(new T.CylinderGeometry(1250,1250,520,48,1,true),new T.MeshBasicMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.BackSide,fog:false}));ring.position.y=150;add(ring);
  const st=tex(32,256,(x,w,h)=>{for(let i=0;i<h;i+=1){const t=i/h;const b=.55+.45*Math.sin(t*37)*Math.sin(t*11+1);x.fillStyle=`rgb(${(150+b*105)|0},${(120+b*90)|0},${(100+b*80)|0})`;x.fillRect(0,i,w,1)}});
  const mg=new T.CylinderGeometry(.62,1,1,7,1).translate(0,.5,0),cm=new T.Color();
  const mesas=I(mg,new T.MeshStandardMaterial({map:st,normalMap:stoneN,normalScale:new T.Vector2(.8,.8),roughness:1,flatShading:true}),MOB?60:110,(o,k)=>{const a=rr()*PI*2,L=k%2?520+rr()*250:760+rr()*260,w=50+rr()*120,h=40+rr()*130+(L>760?60:0);o.position.set(Math.cos(a)*L,-2,Math.sin(a)*L);o.scale.set(w,h,w*(.6+rr()*.7));o.rotation.y=rr()*6});
  for(let k=0;k<mesas.count;k++){const d=k%2?0:1;mesas.setColorAt(k,cm.setHSL(.02+rr()*.05+d*.04,.55-d*.15,.28+d*.12+rr()*.05))}
  // distant spires
  const sp=new T.ConeGeometry(1,1,5).translate(0,.5,0);I(sp,Mt(0x5a2a3a,{flatShading:true}),MOB?20:40,o=>{const a=rr()*PI*2,L=430+rr()*300;o.position.set(Math.cos(a)*L,-2,Math.sin(a)*L);o.scale.set(14+rr()*20,50+rr()*100,14+rr()*20)})}
 // ---------- guitar builder ----------
 const loop=(r,n=100)=>{const m=r.concat(r.slice(1,-1).reverse().map(p=>[-p[0],p[1]]));return new T.CatmullRomCurve3(m.map(p=>V(p[0],p[1],0)),true,'centripetal').getPoints(n).map(p=>new T.Vector2(p.x,p.y))};
 const ACO=[[0,-1],[.5,-.97],[.88,-.7],[1,-.3],[.82,.1],[.58,.32],[.56,.62],[.7,.98],[.76,1.35],[.62,1.75],[.34,1.97],[0,2]];
 const ELE=[[0,-1.05],[.55,-1.0],[.9,-.65],[.95,-.1],[.75,.3],[.78,.75],[.9,1.25],[.88,1.6],[.6,1.45],[.36,1.15],[.16,1.05],[0,1.05]];
 const gDark=Mt(0x1b120d,{roughness:.5,metalness:.2}),gGold=Mt(0xd8b050,{roughness:.3,metalness:.9,emissive:0x3a2406,emissiveIntensity:.6}),gStr=new T.MeshBasicMaterial({color:new T.Color(3,2.4,1.4)});
 const bodyTex=(c1,c2,c3,cy2)=>tex(256,256,(x,w,h)=>{const g=x.createRadialGradient(w/2,h*(1-cy2),4,w/2,h*(1-cy2),w*.62);g.addColorStop(0,c1);g.addColorStop(.55,c2);g.addColorStop(1,c3);x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.07;x.strokeStyle='#000';for(let i=0;i<40;i++){x.beginPath();x.moveTo(i*7,0);x.lineTo(i*7+Math.sin(i)*20,h);x.stroke()}});
 function guitar(kind,c){const g=new T.Group(),el=kind==='e',pts=loop(el?ELE:ACO),sh=new T.Shape(pts);
  const bg=new T.ExtrudeGeometry(sh,{depth:el?.4:.7,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2,curveSegments:1});bg.translate(0,0,el?-.2:-.35);
  const tx=el?bodyTex(c[0],c[1],c[2],.45):bodyTex(c[0],c[1],c[2],.6);tx.repeat.set(1/2.2,1/3.3);tx.offset.set(.5,1.1/3.3);
  const bm=MB(bg,new T.MeshPhysicalMaterial({map:tx,roughness:.35,metalness:.05,clearcoat:.8,clearcoatRoughness:.15,emissive:new T.Color(c[1]),emissiveIntensity:.08}));SHw(bm);g.add(bm);
  const zf=el?.27:.42,D=[],G=[],S=[];
  D.push(bx(.4,4.2,.2,0,3.1,0),bx(.36,3.8,.05,0,3.2,.13));// neck + fretboard
  for(let i=0;i<11;i++)G.push(bx(.37,.04,.06,0,2.2+i*.31,.17));
  const hs=new T.Shape();hs.moveTo(-.36,0);hs.lineTo(.36,0);hs.lineTo(.44,.6);hs.lineTo(.22,1.25);hs.lineTo(-.3,1.05);hs.closePath();const hg=new T.ExtrudeGeometry(hs,{depth:.14,bevelEnabled:false}).translate(0,5.15,-.08);
  for(let i=0;i<3;i++)for(const sx of[-.34,.34])G.push(cy(.05,.3,0,0,0,6).rotateZ(PI/2).translate(sx*1.3,5.4+i*.3,.02));
  if(el){for(const y of[-.55,.0,.5])D.push(bx(.8,.16,.08,0,y,zf+.04));G.push(bx(.9,.25,.06,0,-.82,zf+.03));for(let i=0;i<3;i++)G.push(cy(.09,.14,0,0,0,10).rotateX(PI/2).translate(.55,-.4-i*.22,zf+.08));D.push(bx(.7,.5,.05,-.35,-.2,zf+.02,0,.2))}
  else{D.push(new T.CircleGeometry(.36,24).translate(0,.95,zf+.07),bx(.95,.14,.1,0,-.5,zf+.05));G.push(new T.RingGeometry(.37,.46,24).translate(0,.95,zf+.071))}
  const y0=el?-.82:-.5;S.push(...[-.1,-.06,-.02,.02,.06,.1].map(x=>bx(.012,5.9,.012,x,y0+2.95,zf+.04-.14,-.04)));
  for(const [arr,mat] of[[D,gDark],[G,gGold],[S,gStr]]){if(arr.length){const m=MB(mergeGeometries(arr.filter(Boolean)),mat);g.add(m)}}
  g.add(MB(hg,gDark));return g}
 const wood=[['#ffd27a','#e8892a','#4a1e0a'],['#ffb86b','#c8501e','#3a1008']],elec=[['#ff6a5a','#c4122f','#3a0614'],['#5ad8d0','#0f8f9a','#06303a'],['#c08aff','#6a2fd0','#1a0a44'],['#ffd24a','#ee8a0a','#4a2204']];
 const dirt=Mt(0x8a4a28,{roughness:1}),monu=[],plant=(g,x,z,s,lean)=>{g.scale.setScalar(s);g.position.set(x,s*.55,z);g.rotation.z=lean;g.rotation.y=Math.atan2(-x,-z)+PI;const m=MB(new T.ConeGeometry(1.6*s,.9*s,12).translate(0,.35*s,0),dirt);m.position.set(x,0,z);add(m);add(g);monu.push(g);ao(x,z,s*2.4)};
 {const N=MOB?5:8;for(let k=0;k<N;k++){const a=k/N*PI*2+.3,R=300+(k%3)*28,x=Math.cos(a)*R,z=Math.sin(a)*R;if(!far(x,z,70))continue;const e=k%2;plant(guitar(e?'e':'a',e?elec[(k>>1)%4]:wood[(k>>1)%2]),x,z,9+rr()*3,(rr()-.5)*.35)}
  for(let k=0;k<3;k++){const a=1.2+k*2.1,R=118,x=Math.cos(a)*R,z=Math.sin(a)*R;if(far(x,z,45))plant(guitar(k%2?'a':'e',k%2?wood[0]:elec[k%4]),x,z,5.5,(rr()-.5)*.3)}}
 // ---------- stage in the centre of the loop ----------
 const woodN=nmap(cvs(128,128,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<16;i++){x.fillStyle=i%2?'#707070':'#909090';x.fillRect(0,i*8,w,7);x.fillStyle='#3a3a3a';x.fillRect(0,i*8,w,1)}for(let i=0;i<500;i++){const v=90+rr()*80|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(rr()*w,rr()*h,12+rr()*30,1)}}),1.6,[10,4]);
 const stage=new T.Group();stage.rotation.y=.55;stage.scale.setScalar(1.3);add(stage);
 {const dk=Mt(0x1c1210,{roughness:.5,metalness:.45,normalMap:stoneN,normalScale:new T.Vector2(.25,.25)}),fl=Mt(0x3a2418,{roughness:.7,normalMap:woodN,normalScale:new T.Vector2(.8,.8)}),hot=new T.MeshBasicMaterial({color:new T.Color(3,1.6,.6)});
  const sp=tex(128,128,(x,w,h)=>{x.fillStyle='#17100f';x.fillRect(0,0,w,h);for(const [cx,cy2,r] of[[64,34,26],[64,92,20]]){for(let i=0;i<4;i++){x.fillStyle=['#2b211f','#0c0807','#3c302c','#050303'][i];x.beginPath();x.arc(cx,cy2,r*(1-i*.22),0,7);x.fill()}}});
  const spM=[dk,dk,dk,dk,new T.MeshStandardMaterial({map:sp,roughness:.7}),dk];
  const am=tex(128,96,(x,w,h)=>{x.fillStyle='#b88a4a';x.fillRect(0,0,w,h);x.fillStyle='#e8dcc0';x.fillRect(0,0,w,24);for(let i=0;i<6;i++){x.fillStyle='#222';x.beginPath();x.arc(14+i*20,12,6,0,7);x.fill()}x.strokeStyle='#5a3c1c';x.lineWidth=1;for(let i=0;i<w;i+=5){x.beginPath();x.moveTo(i,26);x.lineTo(i,h);x.stroke()}for(let i=26;i<h;i+=5){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}});
  const amM=[dk,dk,dk,dk,new T.MeshStandardMaterial({map:am,roughness:.8}),dk];
  const fm=(m,g,x,y,z)=>{const o=SHw(MB(g,m));o.position.set(x,y,z);stage.add(o);return o};
  fm(fl,new T.BoxGeometry(70,2.6,28),0,1.3,0);fm(hot,new T.BoxGeometry(70.4,.3,.3),0,2.4,14.1);
  const bn=tex(1024,384,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a1240');g.addColorStop(.6,'#e8602a');g.addColorStop(1,'#ffc060');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#ffe8b0';x.beginPath();x.arc(780,250,70,0,7);x.fill();x.fillStyle='#4a1a3a';x.beginPath();x.moveTo(0,h);for(let i=0;i<=16;i++)x.lineTo(i*64,260+Math.sin(i*1.7)*40+(i%3)*18);x.lineTo(w,h);x.fill();x.fillStyle='#fff3d0';x.font='800 190px "Saira Condensed",sans-serif';x.textAlign='center';x.fillText('KITAR',w/2-60,190);x.font='600 44px Saira,sans-serif';x.fillStyle='#ffd9a0';x.fillText('Am · G · C · Em',w/2-60,260)});
  const bp=new T.Mesh(new T.PlaneGeometry(56,21),new T.MeshBasicMaterial({map:bn,color:new T.Color(1.15,1.15,1.15)}));bp.position.set(0,17.5,-12.6);stage.add(bp);
  fm(dk,new T.BoxGeometry(58,23,1.2),0,17.5,-13.5);
  for(const sx of[-33,33])for(const sz of[-12,13]){fm(dk,new T.BoxGeometry(1.8,38,1.8),sx,19,sz)}
  for(const sz of[-12,13])fm(dk,new T.BoxGeometry(70,1.8,1.8),0,37,sz);fm(dk,new T.BoxGeometry(70,.9,28),0,38.4,0);fm(dk,new T.BoxGeometry(1.2,1.2,26),-33,37,0);fm(dk,new T.BoxGeometry(1.2,1.2,26),33,37,0);
  // speaker line arrays + ground stacks + amps
  {const cab=(w,h,d,fm2,fmat,list)=>{const bg=rbox(w,h,d,.3),fg=new T.PlaneGeometry(w*.9,h*.88).translate(0,0,d/2+.32);const f=(g,m)=>{const im=I(g,m,list.length,(o,k)=>{const q=list[k];o.position.set(q[0],q[1],q[2]);o.rotation.y=q[3]||0});stage.add(im);im.castShadow=m===dk};f(bg,dk);f(fg,fmat)};
   const L1=[],L2=[],L3=[];for(const sx of[-1,1]){for(let k=0;k<6;k++)L1.push([sx*40.5,32-k*5.2,15]);for(let k=0;k<3;k++)L2.push([sx*44,3.5+k*7+1.3,6])}
   for(let k=0;k<7;k++)L3.push([-26+k*8.6,6.1,-7+(k%2)*2.5]);
   cab(7,5,5.5,0,spM[4],L1);cab(9,7,8,0,spM[4],L2);cab(6,7,3.2,0,amM[4],L3)}
  const dr=[];for(const [x,y,z,r,h] of[[0,0,0,2.4,3],[-3.6,1.5,2,1.4,1.6],[3.6,1.5,2,1.4,1.6],[-2,3,-3,1.7,1],[2.2,3,-3,1.7,1]])dr.push(cy(r,h,x,y+h/2,z,20));
  for(const [x,y,z,r] of[[-5,6,-1,2],[5.5,6,-1,2.3],[0,6.6,-5,2.6]])dr.push(cy(r,.12,x,y,z,24).rotateZ(.1));
  const dm=fm(Mt(0xd8452a,{roughness:.4,metalness:.3}),mergeGeometries(dr),0,2.6,-3);
  // lights: cans + animated beams
  const cans=I(new T.CylinderGeometry(.6,1.2,2.2,10),dk,18,(o,k)=>{o.position.set(-32+k*3.8,35.4,2+(k%2)*6);o.rotation.x=.3});stage.add(cans);
  const bt=tex(4,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
  const cols=[0xff8a3a,0xff3d7a,0xffd27a,0xb080ff,0x3ad0d8],bms=cols.map(c=>new T.MeshBasicMaterial({map:bt,color:new T.Color(c).multiplyScalar(.75),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));
  const bgm=new T.ConeGeometry(3.2,52,20,1,true).translate(0,-26,0),beams=[];
  for(let k=0;k<(MOB?9:16);k++){const p=new T.Group();p.position.set(-32+k*(64/(MOB?8:15)),35,6+(k%2)*5);const m=MB(bgm,bms[k%5]);p.add(m);stage.add(p);beams.push([p,k])}
  // searchlights: tall slow-sweeping shafts of light, readable from the road over the whole loop
  {const sg=new T.ConeGeometry(7,170,18,1,true).rotateX(PI).translate(0,85,0),sls=[];for(let k=0;k<6;k++){const g=new T.Group();g.position.set(-28+k*11,38.5,-4);const m=MB(sg,new T.MeshBasicMaterial({map:bt,color:new T.Color(cols[(k*2)%5]).multiplyScalar(.55),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));g.add(m);stage.add(g);sls.push([g,k])}
   const sw=(t)=>{for(const [g,k] of sls){g.rotation.z=Math.sin(t*.35+k*1.3)*.45;g.rotation.x=Math.cos(t*.3+k*.9)*.4}};sw(0);upd.push((dt,t)=>{if(!RM)sw(t)})}
  upd.push((dt,t)=>{if(RM)return;for(const [p,k] of beams){p.rotation.z=Math.sin(t*.7+k*.9)*.35;p.rotation.x=.5+Math.sin(t*.5+k*1.7)*.25}});
  // crowd (instanced silhouettes that bounce)
  const per=(up)=>{const a=[cy(.3,1.2,0,.6,0,8),new T.SphereGeometry(.26,8,6).translate(0,1.5,0)];if(up)a.push(bx(.12,.9,.12,-.38,1.55,0,0,.35),bx(.12,.9,.12,.38,1.55,0,0,-.35));return mergeGeometries(a.map(g=>g.index?g:g))};
  const pm=Mt(0x140a18,{roughness:.95}),NC=MOB?100:200,cr=[new T.InstancedMesh(per(false),pm,NC),new T.InstancedMesh(per(true),pm,NC)],cd=[],o3=new T.Object3D();let c0=0,c1=0;
  for(let k=0;k<NC*2;k++){const z=18+Math.pow(rr(),.8)*60,x=(rr()-.5)*(60+z*.9),up=rr()<.45,i=up?c1:c0;if(i>=NC)continue;cd.push([up?1:0,i,x,z,.9+rr()*.3,rr()*6]);if(up)c1++;else c0++}
  cr.forEach(m=>{m.count=0;m.castShadow=false;stage.add(m)});cr[0].count=c0;cr[1].count=c1;
  const lt=[];for(const [u,i,x,z] of cd)if(rr()<.14)lt.push(x,7.2,z);
  const crowdUpd=(t)=>{for(const [u,i,x,z,s,ph] of cd){o3.position.set(x,2.6+(RM?0:Math.max(0,Math.sin(t*(u?4:2.5)+ph))*(u?.9:.4)),z);o3.rotation.y=PI*.0;o3.scale.setScalar(2.6*s);o3.updateMatrix();cr[u].setMatrixAt(i,o3.matrix)}cr[0].instanceMatrix.needsUpdate=cr[1].instanceMatrix.needsUpdate=true};crowdUpd(0);
  let ct=0;upd.push((dt,t)=>{ct+=dt;if(ct>.1&&!RM){ct=0;crowdUpd(t)}});
  const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lt,3));const lp=new T.Points(lg,new T.PointsMaterial({color:new T.Color(4,2.6,1),size:1.5,map:puffT,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));stage.add(lp)}
 // ---------- light strings across the road ----------
 {const sidx=scrPos.map(p=>{let b=0,bd=1e9;for(let i=0;i<NP;i+=2){const d=(SPp[i].x-p.x)**2+(SPp[i].z-p.z)**2;if(d<bd){bd=d;b=i}}return b});
  const near=i=>sidx.some(s=>{const d=Math.abs(i-s);return Math.min(d,NP-d)<16})||i<14||i>NP-6,poles=[],bulbs=[],lines=[],gc=new T.Color();
  for(let i=20;i<NP-6;i+=Math.round(NP/16)){if(near(i))continue;const p=SPp[i],s=SDp[i],A=p.clone().addScaledVector(s,-(W+2.6)),B=p.clone().addScaledVector(s,W+2.6);
   poles.push(A,B);const hh=13.5;let pr=null;const n=18;for(let k=0;k<=n;k++){const t=k/n,q=A.clone().lerp(B,t);q.y=hh-4*(1-(2*t-1)**2);if(pr)lines.push(pr.x,pr.y,pr.z,q.x,q.y,q.z);pr=q;if(k>0&&k<n)bulbs.push(q.x,q.y-.45,q.z)}}
  const pg=new T.CylinderGeometry(.22,.32,14,8).translate(0,7,0);I(pg,Mt(0x3a2216,{roughness:.85,normalMap:woodN,normalScale:new T.Vector2(1,1)}),poles.length,(o,k)=>{o.position.copy(poles[k])});
  const bl=I(new T.SphereGeometry(.42,8,6),new T.MeshBasicMaterial({color:0xffffff}),bulbs.length/3,(o,k)=>{o.position.set(bulbs[k*3],bulbs[k*3+1],bulbs[k*3+2])});bl.castShadow=false;
  const cc=[[3.2,2,.8],[3.2,.9,1.4],[3,2.6,1.2],[1.3,2.4,3]];for(let k=0;k<bl.count;k++)bl.setColorAt(k,gc.setRGB(...cc[k%4]));
  const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lines,3));add(new T.LineSegments(lg,new T.LineBasicMaterial({color:0x2a1810})))}
 // ---------- sky: swooping cables of light, notes, chord cards, picks ----------
 {const cab=[];const mk=(a,b,sag,r)=>{const m=a.clone().lerp(b,.5);m.y-=sag;return new T.TubeGeometry(new T.QuadraticBezierCurve3(a,m,b),70,r,5)};
  const tg=[],top=V(0,39,0);
  monu.forEach((g,k)=>{if(k%2===0&&k<8){const hp=g.position.clone();hp.y+=6.6*g.scale.x*.9;tg.push(mk(top,hp,40,.28))}});
  const lm=new T.MeshBasicMaterial({color:new T.Color(3.4,2.2,.8)});if(tg.length)add(MB(mergeGeometries(tg),lm));
  // sine-wave "strings" high in the sky
  const sw=[];for(let k=0;k<5;k++){const R=60+k*10,a0=rr()*6,pts=[];for(let i=0;i<=120;i++){const a=a0+i/120*1.6;pts.push(V(Math.cos(a)*(250+R+Math.sin(i*.4)*8),55+k*9+Math.sin(i*.35+k)*5,Math.sin(a)*(250+R+Math.sin(i*.4)*8)))}sw.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts),120,.22,4))}
  add(MB(mergeGeometries(sw),new T.MeshBasicMaterial({color:new T.Color(2.6,1.2,.9)})));
  const note=(k)=>tex(64,64,(x,w,h)=>{x.fillStyle='#fff';x.strokeStyle='#fff';x.lineWidth=5;const hd=(cx,cy2)=>{x.save();x.translate(cx,cy2);x.rotate(-.35);x.beginPath();x.ellipse(0,0,10,7.5,0,0,7);x.fill();x.restore()};
   if(k===0){hd(24,50);x.beginPath();x.moveTo(33,48);x.lineTo(33,10);x.quadraticCurveTo(48,18,46,34);x.stroke()}
   else if(k===1){hd(16,50);hd(44,44);x.beginPath();x.moveTo(25,48);x.lineTo(25,14);x.lineTo(53,8);x.lineTo(53,42);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(25,17);x.lineTo(53,11);x.stroke()}
   else{hd(24,52);x.beginPath();x.moveTo(33,50);x.lineTo(33,8);x.stroke();x.lineWidth=3;x.beginPath();x.moveTo(33,8);x.quadraticCurveTo(48,16,44,30);x.stroke();x.beginPath();x.moveTo(33,18);x.quadraticCurveTo(48,26,44,40);x.stroke()}});
  const NN=MOB?20:40,nts=[];for(let k=0;k<3;k++){const pos=new Float32Array(NN*3),col=new Float32Array(NN*3),bs=[];for(let i=0;i<NN;i++){const p=spot(10,110,6)||V(0,0,0);bs.push([p.x,6+rr()*26,p.z,rr()*6]);const c=[[3,2.2,.9],[3,1.1,.9],[1.8,2.6,3],[3,3,2.4]][(rr()*4)|0];col.set(c,i*3)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));const pt=new T.Points(g,new T.PointsMaterial({map:note(k),size:7,vertexColors:true,transparent:true,alphaTest:.3,depthWrite:false}));pt.frustumCulled=false;add(pt);nts.push([pos,bs,g])}
  const setN=(t)=>{for(const [pos,bs,g] of nts){g.attributes.position.needsUpdate=true;bs.forEach((b,i)=>{pos[i*3]=b[0]+Math.sin(t*.5+b[3])*3;pos[i*3+1]=b[1]+Math.sin(t*.9+b[3]*2)*2.5;pos[i*3+2]=b[2]+Math.cos(t*.45+b[3])*3})}};setN(0);
  // chord cards
  const cards=[['Am',[-1,0,2,2,1,0]],['G',[3,2,0,0,0,3]],['C',[-1,3,2,0,1,0]],['Em',[0,2,2,0,0,0]],['D',[-1,-1,0,2,3,2]],['E',[0,2,2,1,0,0]]],cs=[];
  cards.forEach(([n,f],i)=>{const t=tex(128,160,(x,w,h)=>{x.fillStyle='rgba(30,12,28,.78)';x.fillRect(0,0,w,h);x.strokeStyle='#ffc070';x.lineWidth=3;x.strokeRect(2,2,w-4,h-4);x.fillStyle='#ffd9a0';x.font='800 40px "Saira Condensed",sans-serif';x.textAlign='center';x.fillText(n,w/2,40);x.strokeStyle='#ffe2b0';x.lineWidth=1.6;for(let s=0;s<6;s++){x.beginPath();x.moveTo(24+s*16,56);x.lineTo(24+s*16,140);x.stroke()}for(let r=0;r<5;r++){x.beginPath();x.moveTo(24,56+r*21);x.lineTo(104,56+r*21);x.stroke()}x.lineWidth=5;x.beginPath();x.moveTo(24,56);x.lineTo(104,56);x.stroke();f.forEach((v,s)=>{if(v>0){x.fillStyle='#ff8a3a';x.beginPath();x.arc(24+s*16,56+(v-.5)*21,6.5,0,7);x.fill()}});});
   for(let k=0;k<(MOB?3:5);k++){const p=spot(14,90,8);if(!p)continue;const sp=new T.Sprite(new T.SpriteMaterial({map:t,color:new T.Color(1.4,1.3,1.2),transparent:true}));sp.scale.set(8,10,1);sp.position.set(p.x,14+rr()*14,p.z);add(sp);cs.push([sp,sp.position.y,rr()*6])}});
  upd.push((dt,t)=>{if(RM)return;setN(t);for(const [s,y,ph] of cs)s.position.y=y+Math.sin(t*.8+ph)*1.6});
  // giant floating picks
  const pk=new T.Shape();pk.moveTo(0,-2.2);pk.bezierCurveTo(2.4,-.2,2.2,2,0,2);pk.bezierCurveTo(-2.2,2,-2.4,-.2,0,-2.2);const pg=new T.ExtrudeGeometry(pk,{depth:.3,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,curveSegments:5}).translate(0,0,-.15);
  const NP2=MOB?18:34,pb=[],ps=I(pg,Mt(0xffffff,{roughness:.25,metalness:.1,emissive:0x331100,emissiveIntensity:.5}),NP2,(o,k)=>{if(!at2(o,14,160))return false;o.position.y=5+rr()*9;pb.push([o.position.x,o.position.y,o.position.z,rr()*6,.5+rr()*1.4,1+rr()*.9]);o.scale.setScalar(pb[pb.length-1][5])});
  const cl=new T.Color();for(let k=0;k<ps.count;k++)ps.setColorAt(k,cl.setHSL([.02,.08,.95,.55,.78][k%5],.9,.55));
  const o3=new T.Object3D();upd.push((dt,t)=>{if(RM)return;for(let k=0;k<pb.length;k++){const b=pb[k];o3.position.set(b[0],b[1]+Math.sin(t*.8+b[3])*1.2,b[2]);o3.rotation.set(Math.sin(t*.4+b[3])*.3,t*.4*b[4]+b[3],.2);o3.scale.setScalar(b[5]);o3.updateMatrix();ps.setMatrixAt(k,o3.matrix)}ps.instanceMatrix.needsUpdate=true});
  // monumental picks planted in the ground
  I(pg,Mt(0xd8452a,{roughness:.3}),MOB?3:6,o=>{if(!at2(o,60,200,0,40))return false;const s=5+rr()*4;o.position.y=s*1.4;o.scale.setScalar(s);o.rotation.set(0,rr()*6,0);o.rotation.z=(rr()-.5)*.3})}
 // ---------- amps, tents, cacti, rocks, fans ----------
 {const dk=Mt(0x1c1210,{roughness:.6}),am=tex(128,128,(x,w,h)=>{x.fillStyle='#b88a4a';x.fillRect(0,0,w,h);x.fillStyle='#e8dcc0';x.fillRect(0,0,w,28);for(let i=0;i<6;i++){x.fillStyle='#222';x.beginPath();x.arc(14+i*20,14,7,0,7);x.fill()}x.strokeStyle='#5a3c1c';for(let i=0;i<w;i+=6){x.beginPath();x.moveTo(i,30);x.lineTo(i,h);x.stroke()}for(let i=30;i<h;i+=6){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}});
  const amM=[dk,dk,dk,dk,new T.MeshStandardMaterial({map:am,roughness:.8}),dk];
  for(let k=0;k<(MOB?3:6);k++){const p=spot(55,150,30);if(!p)continue;const h=10+rr()*8,m=SHw(MB(rbox(h*1.2,h,h*.5,.5),dk));{const fc=new T.Mesh(new T.PlaneGeometry(h*1.12,h*.92),amM[4]);fc.position.z=h*.25+.52;m.add(fc)}m.position.set(p.x,h/2,p.z);m.rotation.y=Math.atan2(-p.x,-p.z)+(rr()-.5)*.8+PI/2*0;m.rotation.y=Math.atan2(p.x,p.z)+PI+ (rr()-.5)*.6;add(m);ao(p.x,p.z,h*.8,h*.4,m.rotation.y);
   const led=MB(new T.SphereGeometry(.5,8,6),new T.MeshBasicMaterial({color:new T.Color(4,.5,.3)}));led.position.set(0,h*.46,h*.26).applyAxisAngle(UP,m.rotation.y).add(m.position);add(led)}
  const stp=tex(128,64,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#f6e2b8':['#e8602a','#d02a5a','#e8a02a'][(i>>1)%3];x.fillRect(i*16,0,16,h)}});
  I(lathe([[0,0],[4.5,0],[4.5,2.4],[.4,6.6],[0,7]],12),new T.MeshStandardMaterial({map:stp,roughness:.85,side:T.DoubleSide}),MOB?8:18,o=>{if(!at2(o,24,120))return false;o.scale.setScalar(.9+rr()*.8)});
  const cacN=nmap(cvs(64,64,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=i%2?'#b0b0b0':'#505050';x.fillRect(i*8,0,3,h)}for(let i=0;i<60;i++){x.fillStyle='#e0e0e0';x.fillRect(rr()*w,rr()*h,1,2)}}),1.5,[1,2]);
  const hz=(r,l,x,y)=>new T.CylinderGeometry(r,r,l,7).rotateZ(PI/2).translate(x,y,0),cactus=mergeGeometries([cy(.55,7,0,3.5,0,10),hz(.38,1.8,.9,3),cy(.38,3.2,1.8,4.6,0,9),hz(.36,1.4,-.8,4.4),cy(.36,2.6,-1.5,5.5,0,9),new T.SphereGeometry(.55,10,6,0,PI*2,0,PI/2).translate(0,7,0),new T.SphereGeometry(.38,9,5,0,PI*2,0,PI/2).translate(1.8,6.2,0),new T.SphereGeometry(.36,9,5,0,PI*2,0,PI/2).translate(-1.5,6.8,0)]);
  I(cactus,Mt(0x55793a,{roughness:.8,normalMap:cacN,normalScale:new T.Vector2(.8,.8)}),MOB?25:50,o=>{if(!at2(o,10,110))return false;o.scale.setScalar(.8+rr()*1.1);ao(o.position.x,o.position.z,1.6*o.scale.x)});
  {const rk=[rock(3,.7,.25),rock(8,.6,.3)],rm=Mt(0x8a4a30,{roughness:.95,normalMap:stoneN,normalScale:new T.Vector2(1,1)}),n=MOB?20:45;for(let v=0;v<2;v++)I(rk[v],rm,n,o=>{if(!at2(o,8,150))return false;const s=1+rr()*3.2;o.position.y=s*.05;o.scale.set(s*1.4,s*.8,s);ao(o.position.x,o.position.z,s*1.7)})}
  // roadside fans
  const per=mergeGeometries([cy(.3,1.2,0,.6,0,8),new T.SphereGeometry(.26,8,6).translate(0,1.5,0),bx(.12,.9,.12,-.38,1.55,0,0,.35),bx(.12,.9,.12,.38,1.55,0,0,-.35)]),ppl=[];
  for(let k=0;k<(MOB?10:22);k++){const p=spot(8,26,13);if(!p)continue;const n=4+((rr()*5)|0);for(let q=0;q<n;q++)ppl.push([p.x+(rr()-.5)*7,p.z+(rr()-.5)*7,.9+rr()*.3,rr()*6])}
  const fm=I(per,Mt(0x140a18,{roughness:.95}),ppl.length,(o,k)=>{const b=ppl[k];if(!far(b[0],b[1],8))return false;o.position.set(b[0],0,b[1]);o.rotation.y=b[3];o.scale.setScalar(b[2]*1.4)});fm.castShadow=false}
 flushAO(.5);
 // ---------- fireflies / dust ----------
 {const N=MOB?80:200,pos=new Float32Array(N*3),bs=[];for(let i=0;i<N;i++){const k=(rr()*NP)|0,s=(rr()-.5)*60,p=SPp[k].clone().addScaledVector(SDp[k],s);bs.push([p.x,1+rr()*14,p.z,rr()*6])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));const fp=new T.Points(g,new T.PointsMaterial({color:new T.Color(3,1.9,.8),size:.9,map:puffT,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));fp.frustumCulled=false;add(fp);
  const f=t=>{bs.forEach((b,i)=>{pos[i*3]=b[0]+Math.sin(t*.4+b[3])*2;pos[i*3+1]=b[1]+Math.sin(t*.7+b[3]*3)*1.5;pos[i*3+2]=b[2]+Math.cos(t*.35+b[3])*2});g.attributes.position.needsUpdate=true};f(0);upd.push((dt,t)=>{if(!RM)f(t)})}
}

// ---------- self-made illustrations of the product (canvas) ----------
const CH={Am:[[-1,0,2,2,1,0],[0,0,2,3,1,0]],G:[[3,2,0,0,0,3],[2,1,0,0,0,3]],C:[[-1,3,2,0,1,0],[0,3,2,0,1,0]],Em:[[0,2,2,0,0,0],[0,2,3,0,0,0]],D:[[-1,-1,0,2,3,2],[0,0,0,1,3,2]],F:[[1,3,3,2,1,1],[1,3,4,2,1,1]],E:[[0,2,2,1,0,0],[0,2,3,1,0,0]],Dm:[[-1,-1,0,2,3,1],[0,0,0,2,3,1]]};
const FF='"Saira Condensed",Saira,sans-serif',FB='Saira,"Segoe UI",sans-serif';
function rrect(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function bg(x,w,h,sun=1){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a1240');g.addColorStop(.55,'#8a3a3c');g.addColorStop(1,'#e8782e');x.fillStyle=g;x.fillRect(0,0,w,h);
 if(sun){const s=x.createRadialGradient(w*.82,h*.86,10,w*.82,h*.86,260);s.addColorStop(0,'rgba(255,220,150,.9)');s.addColorStop(.25,'rgba(255,170,80,.45)');s.addColorStop(1,'rgba(255,140,60,0)');x.fillStyle=s;x.fillRect(0,0,w,h)}
 x.fillStyle='#1a0c1e';x.beginPath();x.moveTo(0,h);for(let i=0;i<=32;i++)x.lineTo(i*w/32,h-70-Math.abs(Math.sin(i*1.3))*60-(i%5)*8);x.lineTo(w,h);x.fill()}
function chord(x,ox,oy,sp,fr,fg,col='#ffe2b0',base=1,lab=true){const n=6,rows=5,fh=sp*1.08;x.save();x.strokeStyle=col;x.lineWidth=Math.max(2,sp*.07);for(let s=0;s<n;s++){x.beginPath();x.moveTo(ox+s*sp,oy);x.lineTo(ox+s*sp,oy+rows*fh);x.stroke()}
 for(let r=0;r<=rows;r++){x.lineWidth=r===0&&base===1?sp*.24:Math.max(2,sp*.06);x.beginPath();x.moveTo(ox-x.lineWidth/2,oy+r*fh);x.lineTo(ox+5*sp+x.lineWidth/2,oy+r*fh);x.stroke()}
 fr.forEach((f,s)=>{const cx=ox+s*sp;if(f<0){x.lineWidth=sp*.1;const d=sp*.16;x.beginPath();x.moveTo(cx-d,oy-sp*.55-d);x.lineTo(cx+d,oy-sp*.55+d);x.moveTo(cx+d,oy-sp*.55-d);x.lineTo(cx-d,oy-sp*.55+d);x.stroke()}else if(f===0){x.lineWidth=sp*.09;x.beginPath();x.arc(cx,oy-sp*.55,sp*.19,0,7);x.stroke()}else{x.fillStyle='#ff8a3a';x.beginPath();x.arc(cx,oy+(f-base+.5)*fh,sp*.36,0,7);x.fill();if(fg&&fg[s]){x.fillStyle='#2a1240';x.font=`800 ${sp*.46}px ${FB}`;x.textAlign='center';x.textBaseline='middle';x.fillText(fg[s],cx,oy+(f-base+.5)*fh+2)}}});x.restore()}
function kscreen(T,tex,i){return tex(1024,640,(x,w,h)=>{x.textBaseline='alphabetic';x.textAlign='left';
 if(i===0){bg(x,w,h);x.fillStyle='#fff1d2';x.font=`800 84px ${FF}`;x.fillText('Tes accords, en un coup d’œil',50,100);x.font=`500 34px ${FB}`;x.fillStyle='#ffd2a0';x.fillText('Des diagrammes clairs pour chaque chanson',52,150);
  [['Am','x02210'],['G','320003'],['C','x32010'],['Em','022000']].forEach(([n,_],k)=>{const X=40+k*246,Y=190;x.fillStyle='rgba(26,12,30,.82)';rrect(x,X,Y,226,400,26);x.fill();x.strokeStyle='rgba(255,190,110,.55)';x.lineWidth=3;x.stroke();x.fillStyle='#ffe2b0';x.font=`800 78px ${FF}`;x.textAlign='center';x.fillText(n,X+113,Y+80);chord(x,X+30,Y+150,33,CH[n][0],CH[n][1]);x.textAlign='left'});return}
 if(i===1){bg(x,w,h,0);x.fillStyle='#fff1d2';x.font=`800 78px ${FF}`;x.fillText('Mes chansons',50,95);x.fillStyle='#ffb070';x.font=`600 30px ${FB}`;x.fillText('12 titres · triés par artiste',52,138);
  const rows=[['Sous le soleil couchant','Les Lucioles',['Am','G','C','F']],['Chemin de terre','Marlo Vance',['Em','D','G']],['Dernier accord','Nina & les Vents',['C','G','Am','F']],['Nuit blanche','Duo Calypso',['Dm','Am','E']],['Vent du désert','Les Lucioles',['G','D','Em','C']]];
  rows.forEach((r,k)=>{const Y=165+k*92;x.fillStyle=k===0?'rgba(255,170,90,.28)':'rgba(26,12,30,.78)';rrect(x,40,Y,944,80,20);x.fill();x.fillStyle='#fff1d2';x.font=`700 38px ${FB}`;x.fillText(r[0],70,Y+37);x.fillStyle='#ffc890';x.font=`500 26px ${FB}`;x.fillText(r[1],72,Y+68);
   r[2].forEach((c,q)=>{const X=640+q*84;x.fillStyle='#ff8a3a';rrect(x,X,Y+18,74,44,12);x.fill();x.fillStyle='#2a1240';x.font=`800 30px ${FB}`;x.textAlign='center';x.fillText(c,X+37,Y+50);x.textAlign='left'})});return}
 if(i===2){bg(x,w,h);x.fillStyle='#fff1d2';x.font=`800 90px ${FF}`;x.fillText('Sauvegarde tes chansons',50,110);x.font=`500 36px ${FB}`;x.fillStyle='#ffd2a0';x.fillText('Une bibliothèque à toi, accessible partout',52,162);
  x.fillStyle='rgba(26,12,30,.85)';rrect(x,50,210,500,360,30);x.fill();x.fillStyle='#ffe2b0';x.font=`700 40px ${FB}`;x.fillText('Chemin de terre',86,275);x.fillStyle='#ffc890';x.font=`500 28px ${FB}`;x.fillText('Marlo Vance · Em D G',88,316);
  ['Em','D','G'].forEach((c,q)=>{x.fillStyle='rgba(255,138,58,.25)';rrect(x,86+q*150,350,134,100,16);x.fill();x.fillStyle='#ffe2b0';x.font=`800 54px ${FF}`;x.textAlign='center';x.fillText(c,86+q*150+67,418);x.textAlign='left'});
  x.fillStyle='#ff8a3a';rrect(x,86,480,428,64,32);x.fill();x.fillStyle='#2a1240';x.font=`800 34px ${FB}`;x.textAlign='center';x.fillText('★  Enregistrer',300,523);x.textAlign='left';
  [['Feu de camp','12 titres'],['Soirée blues','8 titres'],['Concert d’été','21 titres']].forEach((p,k)=>{const Y=210+k*125;x.fillStyle='rgba(26,12,30,.78)';rrect(x,590,Y,384,108,24);x.fill();x.fillStyle='#ff8a3a';x.beginPath();x.arc(646,Y+54,28,0,7);x.fill();x.fillStyle='#2a1240';x.font=`800 34px ${FB}`;x.textAlign='center';x.fillText('♪',646,Y+66);x.textAlign='left';x.fillStyle='#fff1d2';x.font=`700 36px ${FB}`;x.fillText(p[0],694,Y+50);x.fillStyle='#ffc890';x.font=`500 26px ${FB}`;x.fillText(p[1],696,Y+86)});return}
 if(i===3){bg(x,w,h);x.fillStyle='#fff1d2';x.font=`800 150px ${FF}`;x.fillText('F',60,190);x.font=`700 48px ${FB}`;x.fillText('Fa majeur',60,250);x.fillStyle='#ffc890';x.font=`500 32px ${FB}`;x.fillText('Accord barré · case 1',62,300);
  x.fillStyle='rgba(26,12,30,.8)';rrect(x,330,50,650,540,30);x.fill();chord(x,420,160,86,CH.F[0],CH.F[1]);x.fillStyle='rgba(255,138,58,.85)';rrect(x,420-20,160+.5*93-30,5*86+40,60,30);x.fill();
  x.fillStyle='#2a1240';x.font=`800 40px ${FB}`;x.textAlign='center';x.fillText('1',420,160+.5*93+14);x.textAlign='left';
  x.fillStyle='#ff8a3a';rrect(x,60,380,230,70,35);x.fill();x.fillStyle='#2a1240';x.font=`800 32px ${FB}`;x.fillText('▶  Écouter',92,425);
  x.fillStyle='rgba(26,12,30,.7)';rrect(x,60,470,230,70,35);x.fill();x.fillStyle='#ffe2b0';x.fillText('♥  Favori',100,515);return}
 if(i===4){bg(x,w,h,0);x.fillStyle='#fff1d2';x.font=`800 78px ${FF}`;x.fillText('Transpose en un clic',50,95);
  x.fillStyle='rgba(26,12,30,.85)';rrect(x,40,125,944,330,28);x.fill();const L=[[['Am','   ','G'],'Sous le soleil qui se couche'],[['C','    ','F'],'On chante encore une fois'],[['Am','  ','G','   ','Em'],'Le feu éclaire tous nos visages']];
  L.forEach((l,k)=>{const Y=185+k*100;x.fillStyle='#ff9a4a';x.font=`800 40px ${FB}`;x.fillText(l[0].join(' '),80,Y);x.fillStyle='#fff1d2';x.font=`500 40px ${FB}`;x.fillText(l[1],80,Y+46)});
  [['−','Tonalité'],['+','Tonalité'],['2','Capo']].forEach((b,k)=>{const X=60+k*320;x.fillStyle='rgba(26,12,30,.85)';rrect(x,X,490,290,110,30);x.fill();x.fillStyle='#ff8a3a';x.beginPath();x.arc(X+60,545,36,0,7);x.fill();x.fillStyle='#2a1240';x.font=`800 54px ${FB}`;x.textAlign='center';x.fillText(b[0],X+60,563);x.textAlign='left';x.fillStyle='#ffe2b0';x.font=`700 34px ${FB}`;x.fillText(b[1],X+118,556)});return}
 bg(x,w,h);x.fillStyle='#fff1d2';x.font=`800 220px ${FF}`;x.fillText('Kitar',60,270);x.font=`500 46px ${FB}`;x.fillStyle='#ffd2a0';x.fillText('Tes accords, toujours sous la main',66,340);
 ['React','PostgreSQL','Accords','Bibliothèque'].forEach((t,k)=>{const X=60+k*226;x.fillStyle='rgba(26,12,30,.8)';rrect(x,X,400,206,64,32);x.fill();x.fillStyle='#ffe2b0';x.font=`700 30px ${FB}`;x.textAlign='center';x.fillText(t,X+103,442);x.textAlign='left'});
 x.save();x.translate(790,330);x.rotate(.4);x.fillStyle='#e8892a';x.beginPath();x.ellipse(0,60,110,90,0,0,7);x.ellipse(0,-70,80,65,0,0,7);x.fill();x.fillRect(-60,-80,120,140);x.fillStyle='#1b120d';x.beginPath();x.arc(0,-10,36,0,7);x.fill();x.fillRect(-14,-330,28,260);x.fillRect(-26,-390,52,70);x.strokeStyle='#ffe2a0';x.lineWidth=2;for(let s=-10;s<=10;s+=4){x.beginPath();x.moveTo(s,-330);x.lineTo(s,100);x.stroke()}x.restore()})}
export function screens({T,tex}){const caps=['Tes accords en un coup d’œil','Mes chansons et leurs accords','Sauvegarde tes chansons','Diagramme d’accord détaillé','Transposer et capo','Kitar · React · PostgreSQL'];return caps.map((c,i)=>({t:kscreen(T,tex,i),c}))}
