// Osteo: serene zen spa at golden hour — sand gardens, cairns, bamboo, vertebrae sculptures, ribbons, lily ponds, lanterns, petals.
export const theme={top:0x6f6aa0,bot:0xf4b27c,fog:0xe6c0a0,fn:110,ff:880,gr:["#9a9870","#84855f",2],road:0x7a6a5a,line:0xfff0d8,sun:0xffcf94,si:2.2,hi:.5};
export default function build(ctx){const {T,P,th,rr,spot,at2,I,Mt,lathe,SPIN,SHw,tex,puffT,PI,V,W,NP,SPp,SDp,upd,gnd,mergeGeometries,RM,MOB,far}=ctx;
 const H=MOB?.5:1,TAU=PI*2;
 let cx=0,cz=0;for(let i=0;i<NP;i++){cx+=SPp[i].x;cz+=SPp[i].z}cx/=NP;cz/=NP;let R0=0;for(let i=0;i<NP;i++)R0=Math.max(R0,Math.hypot(SPp[i].x-cx,SPp[i].z-cz));
 gnd.material.color.setHex(0xdcdac8);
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
 const rock=(sd,flat=.7,lump=.2)=>{const g=new T.SphereGeometry(1,14,9),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=Math.sin(x*2.1+sd)*.5+Math.sin(y*2.9+sd*1.7)*.35+Math.sin(z*2.5+sd*.6)*.5+Math.sin(x*6+z*5+sd)*.12+Math.sin(y*7-x*4+sd*2)*.08;const k=1+n*lump;x*=k;y*=k;z*=k;if(y<0)y*=flat*.5;p.setXYZ(i,x,y,z)}g.computeVertexNormals();return g};
 const AO=[];const ao=(x,z,rx,rz,ry=0)=>AO.push([x,z,rx,rz||rx,ry]);
 const aoT=tex(64,64,(x,w,h)=>{const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.5,'#888');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,w,h)});
 const flushAO=(op=.5)=>{if(AO.length){const am=I(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x000000,alphaMap:aoT,transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),AO.length,(o,k)=>{const q=AO[k];o.position.set(q[0],.08,q[1]);o.rotation.y=q[4];o.scale.set(q[2]*2,1,q[3]*2)});am.castShadow=false}};
 const ni=g=>g.index?g.toNonIndexed():g;
 const col=(g,hex)=>{g=ni(g);const c=new T.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));return g};
 const tf=(g,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)));return g};
 // ---------- far backdrop: layered hills, pale mountains, low sun ----------
 const hillCols=[0x8d6a4a,0xa97c58,0xc38f68,0xd9a47c];
 hillCols.forEach((hc,L)=>{const n=30;const m=I(new T.SphereGeometry(1,14,9),Mt(hc,{roughness:1}),n,(o,k)=>{const a=(k+rr()*.8)/n*TAU,r=R0+240+L*170+rr()*60,w=70+rr()*90,h=(28+rr()*55)*(1+L*.15);o.position.set(cx+Math.cos(a)*r,-h*.25,cz+Math.sin(a)*r);o.scale.set(w,h,w*.8);o.rotation.y=rr()*6});m.castShadow=m.receiveShadow=false});
 {const n=22;const m=I(new T.ConeGeometry(1,1,10),Mt(0x9a7896,{roughness:1,emissive:0x4a2a40,emissiveIntensity:.3}),n,(o,k)=>{const a=(k+rr())/n*TAU,r=R0+820+rr()*120,h=130+rr()*170;o.position.set(cx+Math.cos(a)*r,h*.5-10,cz+Math.sin(a)*r);o.scale.set(110+rr()*120,h,110+rr()*120)});m.castShadow=false}
 {const a=2.35,r=R0+950,g=new T.Group();g.position.set(cx+Math.cos(a)*r,95,cz+Math.sin(a)*r);
  const disc=new T.Mesh(new T.CircleGeometry(70,40),new T.MeshBasicMaterial({color:new T.Color(2.6,1.7,.9),fog:false}));const glow=new T.Mesh(new T.CircleGeometry(300,40),new T.MeshBasicMaterial({map:puffT,color:0xffa860,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending,fog:false}));
  g.add(disc,glow);g.lookAt(cx,40,cz);P.add(g)}
 // ---------- raked sand gardens with boulders ----------
 const ripH=cvs(512,512,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let r=250;r>14;r-=9){x.strokeStyle=r%18?'#4a4a4a':'#d8d8d8';x.lineWidth=4;x.beginPath();x.arc(256,256,r,0,TAU);x.stroke()}for(let i=0;i<5000;i++){const v=110+rr()*40|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(rr()*w,rr()*h,1.5,1.5)}x.fillStyle='#9a9a9a';x.beginPath();x.arc(256,256,30,0,TAU);x.fill()});
 const ripN=nmap(ripH,1.6);
 const rip=tex(512,512,(x,w,h)=>{x.fillStyle='#f4ead0';x.fillRect(0,0,w,h);for(let r=250;r>14;r-=9){x.strokeStyle=r%18?'rgba(140,100,50,.45)':'rgba(255,248,225,.7)';x.lineWidth=4;x.beginPath();x.arc(256,256,r,0,TAU);x.stroke()}x.fillStyle='#d2bb8c';x.beginPath();x.arc(256,256,30,0,TAU);x.fill()});
 const gards=[];for(let k=0;k<(MOB?5:9);k++){const r=9+rr()*5,p=spot(r+14,r+30,r+6);if(!p)continue;gards.push({x:p.x,z:p.z,r})}
 const sandM=Mt(0xffffff,{map:rip,normalMap:ripN,normalScale:new T.Vector2(.8,.8),roughness:.95,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const sandG=new T.CircleGeometry(1,48).rotateX(-PI/2);
 I(sandG,sandM,gards.length,(o,k)=>{const g=gards[k];o.position.set(g.x,.07,g.z);o.scale.set(g.r,1,g.r)}).castShadow=false;
 const rkM=Mt(0x8a8070,{roughness:.88,normalMap:stoneN,normalScale:new T.Vector2(.9,.9)}),rkG=[rock(1),rock(2.3,.6,.25),rock(4.1,.8,.18)];
 {const bl=[];gards.forEach(g=>{for(let j=0;j<3;j++){const a=j*2.1+rr(),s=j?1.2+rr()*1.2:2.6+rr()*1.6;bl.push({x:g.x+(j?Math.cos(a)*(g.r*.42):0),z:g.z+(j?Math.sin(a)*(g.r*.42):0),s,r:rr()*6,v:j})}});
  for(let v=0;v<3;v++){const L=bl.filter(b=>b.v===v);I(rkG[v],rkM,L.length,(o,k)=>{const b=L[k];o.position.set(b.x,b.s*.12,b.z);o.scale.set(b.s*1.1,b.s*.85,b.s);o.rotation.y=b.r})}
  bl.forEach(b=>ao(b.x,b.z,b.s*1.5))}
 // ---------- cairns ----------
 const cr=[];for(let k=0;k<(MOB?10:20);k++){const p=spot(11.5,34);if(p)cr.push({x:p.x,z:p.z,b:.9+rr()*.9})}
 const cst=I(rock(7.7,.8,.12),Mt(0x8a8176,{roughness:.82,normalMap:stoneN,normalScale:new T.Vector2(.8,.8)}),cr.length*6,(o,k)=>{const c=cr[k/6|0],j=k%6;let y=0;for(let q=0;q<j;q++)y+=c.b*(1-.12*q)*.62*2;const r=c.b*(1-.12*j);o.position.set(c.x+(rr()-.5)*.25*c.b,y+r*.62,c.z+(rr()-.5)*.25*c.b);o.scale.set(r*1.2,r*.62,r*1.05);o.rotation.y=rr()*6});
 cr.forEach(c=>ao(c.x,c.z,c.b*1.7));
 {const c=new T.Color();const tn=[0x9a9086,0x6f675e,0xb0a090,0x857a6e];for(let k=0;k<cst.count;k++)cst.setColorAt(k,c.setHex(tn[k%4]))}
 // ---------- bamboo groves ----------
 const gro=[];for(let k=0;k<(MOB?10:22);k++){const p=spot(17,65,15);if(p)gro.push(p)}
 const bam=[];gro.forEach(g=>{for(let q=0;q<9;q++){const a=rr()*TAU,d=rr()*3.4;bam.push({x:g.x+Math.cos(a)*d,z:g.z+Math.sin(a)*d,h:9+rr()*8,t:(rr()-.5)*.12,u:(rr()-.5)*.12})}});
 const bst=(()=>{const a=[new T.CylinderGeometry(.11,.16,1,6).translate(0,.5,0)];for(let i=1;i<7;i++)a.push(new T.CylinderGeometry(.15,.15,.035,6).translate(0,i/7,0));return mergeGeometries(a.map(ni))})();
 const bm=I(bst,Mt(0x86a447,{roughness:.5,normalMap:stoneN,normalScale:new T.Vector2(.3,.3)}),bam.length,(o,k)=>{const b=bam[k];o.position.set(b.x,0,b.z);o.scale.set(1,b.h,1);o.rotation.set(b.t,0,b.u)});
 {const c=new T.Color(),gs=[0x86a447,0x6f9440,0xa9b85a];for(let k=0;k<bm.count;k++)bm.setColorAt(k,c.setHex(gs[k%3]))}
 const lfS=new T.Shape();lfS.moveTo(0,0);lfS.quadraticCurveTo(.16,.35,0,1);lfS.quadraticCurveTo(-.16,.35,0,0);
 const lfC=(()=>{const a=[];for(let i=0;i<10;i++){const g=new T.ShapeGeometry(lfS,2);g.scale(2.2,2.2,2.2);g.rotateX(-1.1-.25*(i%3));g.rotateY(i*2.4);g.translate(0,i*.05,0);a.push(ni(g))}return mergeGeometries(a)})();
 const lf=I(lfC,Mt(0x7da23f,{roughness:.6,side:T.DoubleSide}),bam.length*2,(o,k)=>{const b=bam[k>>1],j=k&1;o.position.set(b.x+b.u*-b.h*(.9-j*.3),b.h*(.9-j*.25),b.z+b.t*b.h*(.9-j*.3));const s=.9+rr()*.6;o.scale.setScalar(s);o.rotation.set(0,rr()*6,0)});
 {const c=new T.Color(),gs=[0x7da23f,0x95b44a,0x5f8a38,0xb4c25e];for(let k=0;k<lf.count;k++)lf.setColorAt(k,c.setHex(gs[k%4]))}
 gro.forEach(g=>ao(g.x,g.z,3.8));
 // ---------- cherry trees ----------
 const tr=[];for(let k=0;k<(MOB?12:26);k++){const p=spot(20,115,16);if(p)tr.push({x:p.x,z:p.z,s:.8+rr()*.6,r:rr()*6})}
 const barkN=nmap(cvs(64,128,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){const v=60+rr()*130|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(rr()*w,rr()*h,1+rr()*2,6+rr()*30)}}),2,[2,3]);
 const trunk=(()=>{const a=[new T.CylinderGeometry(.3,.62,1,9,3).translate(0,.5,0)];[[.55,.1,.9,.75],[.7,-.9,.85,.7],[.62,2.2,.8,.65]].forEach(([y,ry,l,t])=>{const g=new T.CylinderGeometry(.1,.2,l,6).translate(0,l/2,0);g.rotateZ(-t);g.rotateY(ry);g.translate(0,y,0);a.push(ni(g))});return mergeGeometries(a.map(ni))})();
 I(trunk,Mt(0x5a4334,{roughness:.95,normalMap:barkN,normalScale:new T.Vector2(1.1,1.1)}),tr.length,(o,k)=>{const t=tr[k];o.position.set(t.x,0,t.z);o.scale.set(t.s,6.5*t.s,t.s);o.rotation.set(.06,t.r,.08)});
 tr.forEach(t=>ao(t.x,t.z,3.4*t.s));
 const blT=tex(128,128,(x,w,h)=>{x.fillStyle='#f0b5bf';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){const q=rr();x.fillStyle=q<.4?'rgba(255,230,232,.7)':q<.7?'rgba(205,110,135,.5)':'rgba(250,200,210,.8)';x.beginPath();x.arc(rr()*w,rr()*h,2+rr()*3.5,0,TAU);x.fill()}});blT.wrapS=blT.wrapT=T.RepeatWrapping;
 const blN=nmap(noiseC(128,128,128,90,3500,3),3,[3,3]);
 const bl=I(rock(11.3,1,.22).scale(1,.85,1),Mt(0xffffff,{map:blT,normalMap:blN,normalScale:new T.Vector2(.9,.9),roughness:.85,emissive:0x8a3a4a,emissiveIntensity:.1}),tr.length*5,(o,k)=>{const t=tr[k/5|0],j=k%5,a=t.r+j*1.3;o.position.set(t.x+(j?Math.cos(a)*2.7*t.s:0),(j?7+(j%2)*.8:8.7)*t.s,t.z+(j?Math.sin(a)*2.7*t.s:0));const s=(j?2.7:3.6)*t.s;o.scale.set(s*1.2,s*.8,s*1.2);o.rotation.y=j});
 {const c=new T.Color(),pk=[0xeaa4b0,0xf4c1c4,0xd98c9c,0xf7d0c8];for(let k=0;k<bl.count;k++)bl.setColorAt(k,c.setHex(pk[k%4]).multiplyScalar(1.1))}
 // ---------- lily ponds ----------
 const po=[];for(let k=0;k<(MOB?4:7);k++){const r=6+rr()*5,p=spot(r+13,r+30,r+4);if(p)po.push({x:p.x,z:p.z,r})}
 I(new T.CircleGeometry(1,40).rotateX(-PI/2),Mt(0x3f7c84,{roughness:.08,metalness:.5,emissive:0x1c4a52,emissiveIntensity:.35,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),po.length,(o,k)=>{const p=po[k];o.position.set(p.x,.09,p.z);o.scale.set(p.r,1,p.r)}).castShadow=false;
 I(new T.TorusGeometry(1,.06,6,40).rotateX(-PI/2),Mt(0xb9aa8c,{roughness:.9}),po.length,(o,k)=>{const p=po[k];o.position.set(p.x,.16,p.z);o.scale.set(p.r,1,p.r)});
 const pads=[];po.forEach(p=>{for(let q=0;q<16;q++){const a=rr()*TAU,d=Math.sqrt(rr())*p.r*.88;pads.push({x:p.x+Math.cos(a)*d,z:p.z+Math.sin(a)*d,s:.6+rr()*.7,f:rr()<.3})}});
 I(new T.CircleGeometry(1,10).rotateX(-PI/2),Mt(0x5a8f48,{roughness:.6,side:T.DoubleSide}),pads.length,(o,k)=>{const d=pads[k];o.position.set(d.x,.14,d.z);o.scale.setScalar(d.s);o.rotation.y=rr()*6}).castShadow=false;
 const fl=pads.filter(d=>d.f);I(new T.ConeGeometry(.55,.7,8).translate(0,.35,0),Mt(0xf7b3c4,{roughness:.5,emissive:0xf07a9a,emissiveIntensity:.5}),fl.length,(o,k)=>{const d=fl[k];o.position.set(d.x,.14,d.z);o.scale.setScalar(d.s*1.4)});
 // ---------- stone lanterns ----------
 const sl=[];for(let k=0;k<(MOB?6:14);k++){const p=spot(11.5,30);if(p)sl.push({x:p.x,z:p.z,s:.9+rr()*.5,r:rr()*6})}
 const slG=mergeGeometries([col(new T.CylinderGeometry(.55,.7,.4,8).translate(0,.2,0),0x8d857a),col(new T.CylinderGeometry(.22,.28,1.6,8).translate(0,1.2,0),0x9a9288),col(new T.CylinderGeometry(.6,.45,.35,8).translate(0,2.15,0),0x8d857a),col(rbox(.8,.8,.8,.08).translate(0,2.6,0),0xa59d90),col(new T.ConeGeometry(1.15,.8,4).rotateY(PI/4).translate(0,3.4,0),0x7d756a),col(new T.SphereGeometry(.18,8,6).translate(0,3.9,0),0x7d756a)]);
 I(slG,Mt(0xffffff,{vertexColors:true,roughness:.88,normalMap:stoneN,normalScale:new T.Vector2(.6,.6)}),sl.length,(o,k)=>{const l=sl[k];o.position.set(l.x,0,l.z);o.scale.setScalar(l.s*1.3);o.rotation.y=l.r});
 I(new T.BoxGeometry(.5,.5,.84).translate(0,2.6,0),Mt(0x2a1a0c,{emissive:0xffa84a,emissiveIntensity:1.6}),sl.length,(o,k)=>{const l=sl[k];o.position.set(l.x,0,l.z);o.scale.setScalar(l.s*1.3);o.rotation.y=l.r}).castShadow=false;
 sl.forEach(l=>ao(l.x,l.z,1.2*l.s));
 // ---------- vertebrae column sculptures ----------
 const vb=[],N=16;{const body=lathe([[.01,-.5],[.95,-.47],[.8,-.2],[.74,0],[.8,.2],[.95,.47],[.01,.5]],18);
  for(let i=0;i<N;i++){const t=i/(N-1),s=1.05-.5*t,y=i*.93*(1.02-.35*t)-0,x=Math.sin(t*5.2)*.9*(1-t*.4),z=Math.cos(t*4)*.35,rz=Math.cos(t*5.2)*.18,ry=t*1.2;const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,rz)),new T.Vector3(s,s*.85,s));
   const parts=[body.clone(),new T.BoxGeometry(.28,.9,1.1).translate(0,.1,-1.15),new T.BoxGeometry(2.4,.22,.4).translate(0,.1,-.2),new T.TorusGeometry(.55,.1,6,14).rotateX(PI/2).translate(0,0,-.35)];
   parts.forEach(g=>g.applyMatrix4(m));vb.push(...parts.map(ni))}}
 const spineG=mergeGeometries(vb);
 const spineM=Mt(0xf2e3cc,{roughness:.42,normalMap:stoneN,normalScale:new T.Vector2(.25,.25),emissive:0x3a2410,emissiveIntensity:.12});
 const plG=lathe([[.01,0],[3.2,0],[3.2,.5],[2.6,.7],[2.4,1.6],[.01,1.6]],24);
 for(let k=0;k<(MOB?3:6);k++){const p=spot(22,60,18);if(!p)continue;const g=new T.Group();g.position.set(p.x,0,p.z);g.scale.setScalar(.8+rr()*.5);const pl=SHw(new T.Mesh(plG,Mt(0xcbb89a,{roughness:.8,normalMap:stoneN,normalScale:new T.Vector2(.5,.5)})));g.add(pl);ao(p.x,p.z,3.6*g.scale.x);const sp=SHw(new T.Mesh(spineG,spineM));sp.position.y=1.7;sp.scale.setScalar(1.15);g.add(sp);P.add(g);SPIN.push([g,.12+rr()*.1])}
 // ---------- ribbon sculptures ----------
 const ribbon=(kind,wd,H2)=>{const n=90,pos=[],idx=[];for(let i=0;i<=n;i++){const t=i/n;let c,s;if(kind){const a=t*TAU*1.6,rad=2+Math.sin(t*PI)*2.2;c=[Math.cos(a)*rad,t*H2,Math.sin(a)*rad];const tw=t*PI*3;s=[Math.cos(a)*Math.cos(tw)*wd,Math.sin(tw)*wd,Math.sin(a)*Math.cos(tw)*wd]}else{const a=t*PI;c=[Math.cos(a)*H2*.55,Math.sin(a)*H2*.8,Math.sin(t*TAU*1.5)*1.8];const tw=t*PI*2.4;s=[Math.sin(tw)*wd*.6,Math.cos(tw)*wd*.4,Math.cos(tw)*wd]}
  pos.push(c[0]-s[0],c[1]-s[1],c[2]-s[2],c[0]+s[0],c[1]+s[1],c[2]+s[2]);if(i<n){const b=i*2;idx.push(b,b+1,b+2,b+1,b+3,b+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g};
 const rcol=[0xf1dcc0,0xdf9a6c,0xe8c9a0,0xc87d5c];
 for(let k=0;k<(MOB?4:8);k++){const p=spot(20,75,15);if(!p)continue;const m=SHw(new T.Mesh(ribbon(k%2,1.1+rr()*.5,13+rr()*6),Mt(rcol[k%4],{roughness:.35,side:T.DoubleSide,emissive:0x442210,emissiveIntensity:.18})));m.position.set(p.x,k%2?0:1,p.z);m.rotation.y=rr()*6;P.add(m);SPIN.push([m,.1+rr()*.12]);
  if(!(k%2)){const pl=SHw(new T.Mesh(new T.CylinderGeometry(.9,1.1,1.2,12),Mt(0xcbb89a,{roughness:.8,normalMap:stoneN,normalScale:new T.Vector2(.5,.5)})));pl.position.set(p.x,.6,p.z);P.add(pl);ao(p.x,p.z,1.8)}}
 flushAO(.45);
 // ---------- floating paper lanterns ----------
 const ln=[];for(let k=0;k<(MOB?18:44);k++){const p=spot(13,130,12);if(p)ln.push({x:p.x,y:5+rr()*15,z:p.z,s:.7+rr()*.7,ph:rr()*6,sp:.3+rr()*.4})}
 const lm=I(new T.SphereGeometry(1,14,10).scale(.85,1.15,.85),Mt(0xffd2a0,{emissive:0xff9a40,emissiveIntensity:2.4,roughness:.6}),ln.length,()=>false);lm.castShadow=false;lm.count=ln.length;
 const dum=new T.Object3D(),setL=t=>{ln.forEach((l,i)=>{dum.position.set(l.x+Math.sin(t*l.sp+l.ph)*1.2,l.y+Math.sin(t*l.sp*1.3+l.ph)*.8,l.z+Math.cos(t*l.sp+l.ph)*1.2);dum.rotation.set(0,0,Math.sin(t*l.sp+l.ph)*.12);dum.scale.setScalar(l.s*1.9);dum.updateMatrix();lm.setMatrixAt(i,dum.matrix)});lm.instanceMatrix.needsUpdate=true};setL(0);lm.frustumCulled=false;
 // ---------- drifting petals ----------
 const NPT=Math.round(520*H),pp=new Float32Array(NPT*3),pv=new Float32Array(NPT*2);
 for(let i=0;i<NPT;i++){pp[i*3]=(rr()-.5)*90;pp[i*3+1]=rr()*22;pp[i*3+2]=(rr()-.5)*90;pv[i*2]=.5+rr()*.9;pv[i*2+1]=rr()*6}
 {const sp=SPp[0];for(let i=0;i<NPT;i++){pp[i*3]+=sp.x;pp[i*3+2]+=sp.z}}
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));
 const pts=new T.Points(pg,new T.PointsMaterial({color:0xffc2c8,size:.55,map:puffT,transparent:true,depthWrite:false,alphaTest:.02}));pts.frustumCulled=false;P.add(pts);
 upd.push((dt,t,bp)=>{if(RM)return;const a=pg.attributes.position.array;for(let i=0;i<NPT;i++){const j=i*3;a[j+1]-=pv[i*2]*dt;a[j]+=(Math.sin(t*.7+pv[i*2+1])*.8+.9)*dt;a[j+2]+=Math.cos(t*.6+pv[i*2+1])*.6*dt;
   if(a[j+1]<0)a[j+1]=22;let d=a[j]-bp.x;if(d>45)a[j]-=90;else if(d<-45)a[j]+=90;d=a[j+2]-bp.z;if(d>45)a[j+2]-=90;else if(d<-45)a[j+2]+=90}pg.attributes.position.needsUpdate=true;setL(t)});
}
