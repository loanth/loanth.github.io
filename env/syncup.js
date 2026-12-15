// SyncUp: dreamy violet calendar world at dusk — calendar monoliths, floating day tiles, clock towers, avatars linked by glowing threads to the chosen date, confetti and balloons.
export const theme={top:0x1c0a5c,bot:0xe07ad8,fog:0x7a46c4,fn:150,ff:900,gr:['#7a58d6','#432b94',3],road:0x2c2458,line:0xf06bff,sun:0xffd6f4,si:2.2,hi:.9,night:1};
export default function build(ctx){const {T,P,th,rr,spot,at2,I,Mt,lathe,SPIN,SHw,tex,puffT,PI,V,W,NP,SPp,SDp,upd,mergeGeometries,RM,MOB,gnd,sun}=ctx;
 const H=MOB?.5:1,TAU=PI*2,pick=a=>a[(rr()*a.length)|0];
 let cx=0,cz=0;for(let i=0;i<NP;i++){cx+=SPp[i].x;cz+=SPp[i].z}cx/=NP;cz/=NP;let R0=0;for(let i=0;i<NP;i++)R0=Math.max(R0,Math.hypot(SPp[i].x-cx,SPp[i].z-cz));
 gnd.material.color.setHex(0x8a66d0);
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
 const col=(g,hex)=>{g=ni(g);const c=new T.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));return g};
 const mg=a=>mergeGeometries(a.map(ni));
 const M4=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(s,s,s));
 const tg=(g,m,hex)=>{g=col(g,hex);g.applyMatrix4(m);return g};
 const VC=(o={})=>Mt(0xffffff,Object.assign({vertexColors:true,roughness:.5},o));
 const PAL=[0xff5fd2,0x7cf2ff,0xffd54a,0x9d7bff,0x6dff9c,0xff8a5c,0xffffff];
 const rrect=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 const glowMat=(t,ei)=>new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:ei,roughness:.5});
 // ---------- calendar page textures ----------
 const MONTHS=['JUIN','JUILLET','SEPTEMBRE','DÉCEMBRE','MARS'],HL=[14,21,9,18,27];
 const calTex=k=>tex(512,640,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fbf7ff');g.addColorStop(1,'#e4d9ff');x.fillStyle=g;x.fillRect(0,0,w,h);
  const gh=x.createLinearGradient(0,0,w,0);gh.addColorStop(0,'#6d28d9');gh.addColorStop(1,'#c026d3');x.fillStyle=gh;x.fillRect(0,0,w,130);x.fillStyle='#fff';x.textAlign='center';x.font='800 70px "Saira Condensed",sans-serif';x.fillText(MONTHS[k],w/2,92);
  x.fillStyle='#6d28d9';x.font='700 26px Saira,sans-serif';['L','M','M','J','V','S','D'].forEach((d,i)=>x.fillText(d,50+i*68.7,172));
  for(let d=0;d<35;d++){const cx2=50+(d%7)*68.7,cy=232+((d/7)|0)*76,n=d+1;if(n>30)break;
   if(n===HL[k]){x.fillStyle='#f0a000';x.beginPath();x.arc(cx2,cy-8,34,0,TAU);x.fill();x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.moveTo(cx2-15,cy-8);x.lineTo(cx2-4,cy+4);x.lineTo(cx2+16,cy-20);x.stroke();continue}
   x.fillStyle='#2a1f5c';x.font='700 34px Saira,sans-serif';x.fillText(n,cx2,cy);const v=(n*7+k*3)%5;for(let q=0;q<Math.min(3,v);q++){x.fillStyle=['#ec4899','#06b6d4','#8b5cf6'][q];x.beginPath();x.arc(cx2-12+q*12,cy+14,5,0,TAU);x.fill()}}
  x.strokeStyle='rgba(109,40,217,.25)';x.lineWidth=3;x.strokeRect(6,6,w-12,h-12)});
 const calM=[0,1,2,3,4].map(k=>glowMat(calTex(k),.5));
 const ringsG=mg([-3,-1,1,3].map(i=>tg(new T.TorusGeometry(.45,.12,6,12),M4(i*1.7,0,0,PI/2,0,0),0xe9e2ff)));
 const bodyM=Mt(0x4a2fb0,{roughness:.4,normalMap:stoneN,normalScale:new T.Vector2(.25,.25),emissive:0x2a1070,emissiveIntensity:.5});
 const planeG=new T.PlaneGeometry(8,10);
 const monoG=rbox(8.4,10.6,1.2,.3),monoM=Mt(0xe9e2ff,{metalness:.5,roughness:.3});
 const mono=(s,k)=>{const g=new T.Group();g.add(SHw(new T.Mesh(monoG,bodyM)));for(const z of[.61,-.61]){const p=new T.Mesh(planeG,calM[k]);p.position.set(0,0,z);if(z<0)p.rotation.y=PI;g.add(p)}const r=new T.Mesh(ringsG,monoM);r.position.set(0,5.4,0);g.add(r);g.scale.setScalar(s);return g};
 for(let k=0;k<(MOB?7:15);k++){const p=spot(22,150,16);if(!p)continue;const s=1+rr()*1.3,g=mono(s,k%5);g.position.set(p.x,5.3*s+.3,p.z);g.rotation.set((rr()-.5)*.1,rr()*6,(rr()-.5)*.14);P.add(g);ao(p.x,p.z,5.5*s,2.4*s,g.rotation.y)}
 // ---------- floating tiles ----------
 const tileTex=k=>tex(256,256,(x,w,h)=>{const bg=['#7c3aed,#c026d3','#10b981,#34d399','#f59e0b,#fb7185','#3b82f6,#8b5cf6','#ec4899,#f97316','#06b6d4,#6366f1'][k%6].split(',');const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,bg[0]);g.addColorStop(1,bg[1]);x.fillStyle=g;rrect(x,10,10,w-20,h-20,38);x.fill();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=5;rrect(x,10,10,w-20,h-20,38);x.stroke();
  x.fillStyle='#fff';x.textAlign='center';const n=[3,8,12,15,19,22,24,28][k%8];
  if(k<2){x.beginPath();x.arc(w/2,h/2,78,0,TAU);x.fillStyle='rgba(255,255,255,.95)';x.fill();x.strokeStyle='#10b981';x.lineWidth=22;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(w/2-38,h/2+2);x.lineTo(w/2-8,h/2+34);x.lineTo(w/2+42,h/2-30);x.stroke()}
  else if(k<4){x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(w/2,h/2-30,38,0,TAU);x.fill();x.beginPath();x.ellipse(w/2,h/2+62,64,44,0,PI,TAU);x.fill();x.fillRect(w/2-64,h/2+60,128,3)}
  else{x.font='800 150px "Saira Condensed",sans-serif';x.fillText(n,w/2,h/2+34);x.font='700 34px Saira,sans-serif';x.fillText(['LUN','MAR','MER','JEU','VEN','SAM'][k%6],w/2,70);x.fillStyle='rgba(255,255,255,.9)';for(let q=0;q<3;q++){x.beginPath();x.arc(w/2-28+q*28,h-48,10,0,TAU);x.fill()}}});
 const NV=7,tl=[];for(let k=0;k<(MOB?20:48);k++){const p=spot(12,150,10);if(p)tl.push({x:p.x,y:4+rr()*18,z:p.z,v:k%NV,ph:rr()*6,sp:.15+rr()*.3,rx:(rr()-.5)*.5,s:.8+rr()*.8})}
 const tg0=rbox(3.2,3.2,.34,.16),fcG=mg([new T.PlaneGeometry(2.9,2.9).translate(0,0,.172),new T.PlaneGeometry(2.9,2.9).rotateY(PI).translate(0,0,-.172)]),edge=Mt(0xe6dcff,{roughness:.4,emissive:0x8a6cf0,emissiveIntensity:.6}),tms=[];
 for(let v=0;v<NV;v++){const mt=glowMat(tileTex(v),.7),L=tl.filter(t=>t.v===v);if(!L.length)continue;const m=new T.InstancedMesh(tg0,edge,L.length),m2=new T.InstancedMesh(fcG,mt,L.length);m.frustumCulled=m2.frustumCulled=false;P.add(m,m2);tms.push({m,m2,L})}
 const du=new T.Object3D(),setT=t=>{for(const {m,m2,L} of tms){L.forEach((q,i)=>{du.position.set(q.x,q.y+Math.sin(t*.8+q.ph)*.9,q.z);du.rotation.set(q.rx,t*q.sp+q.ph,Math.sin(t*.5+q.ph)*.1);du.scale.setScalar(q.s*1.8);du.updateMatrix();m.setMatrixAt(i,du.matrix);m2.setMatrixAt(i,du.matrix)});m.instanceMatrix.needsUpdate=m2.instanceMatrix.needsUpdate=true}};setT(0);
 // ---------- hero clusters: avatars + glowing threads converging to the chosen date ----------
 const dateTex=tex(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffb703');g.addColorStop(1,'#ff4fb8');x.fillStyle=g;rrect(x,14,14,w-28,h-28,70);x.fill();x.strokeStyle='#fff';x.lineWidth=10;rrect(x,14,14,w-28,h-28,70);x.stroke();x.fillStyle='#fff';x.textAlign='center';x.font='700 56px Saira,sans-serif';x.fillText('SAMEDI',w/2,120);x.font='800 250px "Saira Condensed",sans-serif';x.fillText('14',w/2,340);x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(w/2,430,42,0,TAU);x.fill();x.strokeStyle='#e11d8a';x.lineWidth=14;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(w/2-20,430);x.lineTo(w/2-4,448);x.lineTo(w/2+24,414);x.stroke()});
 const dateM=new T.MeshStandardMaterial({map:dateTex,emissiveMap:dateTex,emissive:0xffffff,emissiveIntensity:1.5,roughness:.4}),dateE=Mt(0xffe0f6,{emissive:0xff7ad8,emissiveIntensity:1.2});
 const icoT=tex(128,128,(x,w,h)=>{x.fillStyle='rgba(255,255,255,.96)';x.beginPath();x.arc(64,50,24,0,TAU);x.fill();x.beginPath();x.ellipse(64,112,44,36,0,PI,TAU);x.fill()});
 const icoM=new T.SpriteMaterial({map:icoT,depthTest:false,transparent:true,color:0x2a1070});
 const avs=[],ths=[],hubs=[];
 for(let c=0;c<(MOB?2:3);c++){const p=spot(55,120,36);if(!p)continue;const hub=new T.Vector3(p.x,26,p.z);hubs.push(hub);
  const g=new T.Group();g.position.copy(hub);const box=new T.Mesh(new T.BoxGeometry(10,10,.9),[dateE,dateE,dateE,dateE,dateM,dateM]);g.add(box);P.add(g);SPIN.push([g,.18]);
  const beam=new T.Mesh(new T.CylinderGeometry(4.5,6,120,20,1,true),new T.MeshBasicMaterial({color:new T.Color(1.2,.5,1.3),transparent:true,opacity:.16,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));beam.position.set(p.x,60,p.z);P.add(beam);
  const gr=new T.Mesh(new T.RingGeometry(10,13,48),new T.MeshBasicMaterial({color:new T.Color(1.6,.6,1.6),transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));gr.rotation.x=-PI/2;gr.position.set(p.x,.25,p.z);P.add(gr);
  const na=MOB?6:9;for(let i=0;i<na;i++){const a=i/na*TAU+rr()*.3,r=15+rr()*8;avs.push({x:p.x+Math.cos(a)*r,y:5+rr()*15,z:p.z+Math.sin(a)*r,c:PAL[i%PAL.length],h:hub,ph:rr()*6})}}
 const nA=avs.length,col4=new T.Color();
 const am=new T.InstancedMesh(new T.SphereGeometry(1.7,20,14),new T.MeshBasicMaterial({color:0xffffff}),nA);avs.forEach((a,i)=>am.setColorAt(i,col4.setHex(a.c).multiplyScalar(1.5)));am.frustumCulled=false;P.add(am);
 const sprs=avs.map(()=>{const s=new T.Sprite(icoM);s.scale.set(2.3,2.3,1);P.add(s);return s});
 const thm=new T.InstancedMesh(new T.CylinderGeometry(.1,.1,1,5).rotateX(PI/2).translate(0,0,.5),new T.MeshBasicMaterial({color:new T.Color(1.6,.8,1.8),transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}),nA);thm.frustumCulled=false;P.add(thm);
 const bds=new T.InstancedMesh(new T.SphereGeometry(.42,8,6),new T.MeshBasicMaterial({color:new T.Color(3,2.4,3)}),nA*2);bds.frustumCulled=false;P.add(bds);
 const setA=(t,cam)=>{avs.forEach((a,i)=>{const y=a.y+Math.sin(t*.9+a.ph)*1.1,ax=a.x+Math.cos(t*.3+a.ph)*.8,az=a.z+Math.sin(t*.3+a.ph)*.8;du.position.set(ax,y,az);du.rotation.set(0,0,0);du.scale.setScalar(1);du.updateMatrix();am.setMatrixAt(i,du.matrix);
   const s=sprs[i];s.position.set(ax,y,az);if(cam){const d=cam.position.clone().sub(s.position).normalize();s.position.addScaledVector(d,1.75)}
   du.position.set(ax,y,az);du.lookAt(a.h);const L=Math.hypot(a.h.x-ax,a.h.y-y,a.h.z-az);du.scale.set(1,1,L);du.updateMatrix();thm.setMatrixAt(i,du.matrix);
   for(let b=0;b<2;b++){const f=(t*.22+a.ph*.17+b*.5)%1;du.position.set(ax+(a.h.x-ax)*f,y+(a.h.y-y)*f,az+(a.h.z-az)*f);du.rotation.set(0,0,0);du.scale.setScalar(1);du.updateMatrix();bds.setMatrixAt(i*2+b,du.matrix)}});
  am.instanceMatrix.needsUpdate=thm.instanceMatrix.needsUpdate=bds.instanceMatrix.needsUpdate=true};setA(0,null);
 // ---------- clock towers ----------
 const winT=tex(128,512,(x,w,h)=>{x.fillStyle='#2a1a78';x.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let c=0;c<3;c++){x.fillStyle=rr()<.7?'#ffd9a0':'#5a3ab8';rrect(x,18+c*36,26+r*40,22,26,8);x.fill()}});
 const shaftM=new T.MeshStandardMaterial({map:winT,emissiveMap:winT,emissive:0xffffff,emissiveIntensity:.9,roughness:.6});
 const dialT=tex(256,256,(x,w,h)=>{x.fillStyle='#fbf7ff';x.beginPath();x.arc(128,128,124,0,TAU);x.fill();x.strokeStyle='#6d28d9';x.lineWidth=10;x.stroke();x.fillStyle='#4c1d95';for(let i=0;i<12;i++){const a=i/12*TAU;x.save();x.translate(128+Math.sin(a)*100,128-Math.cos(a)*100);x.rotate(a);x.fillRect(-5,-12,10,24);x.restore()}});
 const dialM=new T.MeshStandardMaterial({map:dialT,emissiveMap:dialT,emissive:0xffffff,emissiveIntensity:.8,side:T.DoubleSide}),handM=Mt(0x2a1070,{roughness:.5}),trimM=Mt(0xb59cff,{roughness:.35,metalness:.3,normalMap:stoneN,normalScale:new T.Vector2(.2,.2),emissive:0x6d3fe0,emissiveIntensity:.6});
 const hands=[];
 const shG=new T.BoxGeometry(7,30,7),trG=rbox(8.4,1.4,8.4,.3),hdG=rbox(9,9,9,.6);
 const tower=s=>{const g=new T.Group();const sh=SHw(new T.Mesh(shG,shaftM));sh.position.y=15;g.add(sh);
  for(const y of[.5,30]){const b=SHw(new T.Mesh(trG,trimM));b.position.y=y;g.add(b)}
  const hd=SHw(new T.Mesh(hdG,bodyM));hd.position.y=35;g.add(hd);
  const sp=SHw(new T.Mesh(new T.ConeGeometry(6.8,13,4).rotateY(PI/4),Mt(0x7c3aed,{roughness:.4,emissive:0x4c1d95,emissiveIntensity:.8})));sp.position.y=46;g.add(sp);
  const fn=new T.Mesh(new T.SphereGeometry(.9,10,8),new T.MeshBasicMaterial({color:new T.Color(3,1.6,2.8)}));fn.position.y=53.2;g.add(fn);
  for(let q=0;q<4;q++){const f=new T.Group();f.rotation.y=q*PI/2;f.position.set(0,35,0);const d=new T.Mesh(new T.CircleGeometry(3.7,28),dialM);d.position.z=4.55;f.add(d);
   const mh=new T.Group(),hh=new T.Group();mh.position.z=hh.position.z=4.7;const m1=new T.Mesh(new T.BoxGeometry(.28,2.9,.14),handM);m1.position.y=1.3;mh.add(m1);const h1=new T.Mesh(new T.BoxGeometry(.4,2,.16),handM);h1.position.y=.9;hh.add(h1);hh.position.z=4.78;f.add(mh,hh);hands.push({mh,hh,o:q});g.add(f)}
  g.scale.setScalar(s);return g};
 for(let k=0;k<(MOB?2:4);k++){const p=spot(36,130,28);if(!p)continue;const g=tower(1+rr()*.5);g.position.set(p.x,0,p.z);g.rotation.y=rr()*6;P.add(g);ao(p.x,p.z,7,7)}
 // ---------- balloons ----------
 const balG=(()=>{const a=[tg(new T.BoxGeometry(.9,.6,.9),M4(0,.3,0),0x8a7ad0)];const cs=[0xff5fd2,0x7cf2ff,0xffd54a,0x9d7bff,0x6dff9c,0xff8a5c];for(let i=0;i<7;i++){const an=i*2.4,r=.4+i*.28,h=7+(i%3)*1.4+rr();const px=Math.cos(an)*r,pz=Math.sin(an)*r,c=cs[i%6];
   a.push(tg(new T.SphereGeometry(1.5,14,10),M4(px,h,pz,0,0,0).multiply(new T.Matrix4().makeScale(1,1.22,1)),c));a.push(tg(new T.ConeGeometry(.22,.4,6),M4(px,h-1.9,pz,PI),c));
   const d=new T.Vector3(px,h-2,pz),L=d.length(),s=col(new T.CylinderGeometry(.03,.03,L,3).translate(0,L/2,0),0xf0eaff);s.applyMatrix4(new T.Matrix4().compose(new T.Vector3(0,.6,0),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize()),new T.Vector3(1,1,1)));a.push(s)}return mg(a)})();
 const bm=VC({roughness:.18,metalness:.1,emissive:0x331166,emissiveIntensity:.45}),bals=[];
 for(let k=0;k<(MOB?6:13);k++){const p=spot(13,100,10);if(!p)continue;const m=SHw(new T.Mesh(balG,bm));m.position.set(p.x,0,p.z);m.scale.setScalar(1.3+rr()*.8);m.rotation.y=rr()*6;P.add(m);ao(p.x,p.z,1.6);bals.push({m,ph:rr()*6})}
 flushAO(.4);
 // ---------- floating islands ----------
 const isl=mg([tg(new T.ConeGeometry(5,7,9).rotateX(PI).translate(0,-3.5,0),M4(0,0,0),0x6a4cc0),tg(new T.CylinderGeometry(5.2,5,.9,16),M4(0,.2,0),0xc9a6ff),tg(new T.OctahedronGeometry(1.2),M4(1.5,1.9,0,0,.5,0,1).multiply(new T.Matrix4().makeScale(.8,1.8,.8)),0x7cf2ff),tg(new T.IcosahedronGeometry(1.5,0),M4(-1.8,1.6,.8),0xff9ae0)]);
 for(let k=0;k<(MOB?3:7);k++){const p=spot(35,150,26);if(!p)continue;const m=SHw(new T.Mesh(isl,VC({roughness:.55,emissive:0x2a1070,emissiveIntensity:.5})));m.position.set(p.x,26+rr()*22,p.z);m.scale.setScalar(1.2+rr()*1.4);P.add(m);SPIN.push([m,.1+rr()*.1])}
 // ---------- far backdrop ----------
 [[0x3e2a8a,0],[0x5a3ca8,170],[0x7d58c8,340]].forEach(([c,o])=>{const n=30;I(new T.SphereGeometry(1,20,12),Mt(c,{roughness:1,emissive:c,emissiveIntensity:.25}),n,(m,k)=>{const a=(k+rr()*.8)/n*TAU,r=R0+230+o+rr()*60,w=70+rr()*90,h=26+rr()*60;m.position.set(cx+Math.cos(a)*r,-h*.2,cz+Math.sin(a)*r);m.scale.set(w,h,w*.8)}).castShadow=false});
 const cityT=tex(64,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let r=0;r<24;r++)for(let c=0;c<6;c++){if(rr()<.45){x.fillStyle=pick(['#ffd9a0','#ff9ae0','#9fe8ff','#ffffff']);x.fillRect(c*10+3,r*10+3,5,6)}}});
 cityT.wrapS=cityT.wrapT=T.RepeatWrapping;cityT.repeat.set(3,5);
 const city=I(new T.BoxGeometry(1,1,1).translate(0,.5,0),new T.MeshStandardMaterial({color:0x2a1a70,emissive:0xffffff,emissiveMap:cityT,emissiveIntensity:1.5,roughness:.8}),Math.round(60*H),(o,k)=>{const a=rr()*TAU,r=R0+300+rr()*420,h=50+rr()*200,w=22+rr()*34;o.position.set(cx+Math.cos(a)*r,0,cz+Math.sin(a)*r);o.scale.set(w,h,w);o.rotation.y=rr()*6});city.castShadow=false;
 {const c=new T.Color(),cs=[0x35208a,0x4a2aa8,0x5b3cc4];for(let k=0;k<city.count;k++)city.setColorAt(k,c.setHex(cs[k%3]))}
 {const a=2.6,r=R0+900,g=new T.Group();g.position.set(cx+Math.cos(a)*r,260,cz+Math.sin(a)*r);
  const moon=new T.Mesh(new T.CircleGeometry(100,48),new T.MeshBasicMaterial({map:dialT,color:new T.Color(1.3,1.2,1.4),fog:false}));const halo=new T.Mesh(new T.CircleGeometry(340,40),new T.MeshBasicMaterial({map:puffT,color:0xd87aff,transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending,fog:false}));halo.position.z=-2;g.add(halo,moon);g.lookAt(cx,120,cz);P.add(g)}
 // ---------- confetti ----------
 const NC=Math.round(650*H),cp=new Float32Array(NC*3),cc=new Float32Array(NC*3),cv2=new Float32Array(NC*2),k3=new T.Color();
 for(let i=0;i<NC;i++){cp[i*3]=SPp[0].x+(rr()-.5)*90;cp[i*3+1]=rr()*26;cp[i*3+2]=SPp[0].z+(rr()-.5)*90;k3.setHex(pick(PAL));cc[i*3]=k3.r*1.3;cc[i*3+1]=k3.g*1.3;cc[i*3+2]=k3.b*1.3;cv2[i*2]=.8+rr()*1.4;cv2[i*2+1]=rr()*6}
 const cg=new T.BufferGeometry();cg.setAttribute('position',new T.BufferAttribute(cp,3));cg.setAttribute('color',new T.BufferAttribute(cc,3));
 const cpts=new T.Points(cg,new T.PointsMaterial({size:.32,vertexColors:true,sizeAttenuation:true,transparent:true,fog:false,opacity:.95}));cpts.frustumCulled=false;P.add(cpts);
 upd.push((dt,t,bp,cam)=>{setA(t,cam);if(RM)return;setT(t);
  for(const h of hands){const mm=t*.9+h.o*.01;h.mh.rotation.z=-mm*6.28/6;h.hh.rotation.z=-mm*6.28/72+1}
  for(const b of bals){b.m.rotation.z=Math.sin(t*.7+b.ph)*.05;b.m.rotation.x=Math.cos(t*.6+b.ph)*.04}
  const a=cg.attributes.position.array;for(let i=0;i<NC;i++){const j=i*3;a[j+1]-=cv2[i*2]*dt;a[j]+=Math.sin(t*1.3+cv2[i*2+1]*3)*1.1*dt;a[j+2]+=Math.cos(t*1.1+cv2[i*2+1]*2)*1.1*dt;if(a[j+1]<0)a[j+1]=26;let d=a[j]-bp.x;if(d>45)a[j]-=90;else if(d<-45)a[j]+=90;d=a[j+2]-bp.z;if(d>45)a[j+2]-=90;else if(d<-45)a[j+2]+=90}cg.attributes.position.needsUpdate=true});
}
