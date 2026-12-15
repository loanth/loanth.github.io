// GestUti: futuristic blue corporate campus at blue hour: glass towers, avatar sculptures, ID-badge monoliths, database towers, org charts.
export const theme={top:0x050f3c,bot:0x2a64bc,fog:0x28497e,fn:140,ff:900,gr:['#071228','#0e2250',11],road:0x141f3a,line:0x58b4ff,sun:0xb8d4f4,si:1.6,hi:.55,night:1};
export default function build(ctx){const {T,P,th,rr,Mt,SPIN,PI,V,W,NP,SPp,SDp,scrPos,upd,RM,MOB,mergeGeometries,puffT,tex,far}=ctx;
 const H=mkH(ctx),PB=mkPBR(T,ctx),M=MOB?.5:1,n=k=>Math.max(1,Math.round(k*M)),pick=a=>a[(rr()*a.length)|0],std=o=>new T.MeshStandardMaterial(o),R=(a,b)=>a+rr()*(b-a);
 const em=(c,i)=>std({color:c,emissive:c,emissiveIntensity:i,roughness:.4}),unit=new T.BoxGeometry(1,1,1).translate(0,.5,0);
 const rbox=(w,h,d,r,s=2)=>{const g=new T.BoxGeometry(w,h,d,s,s,s),p=g.attributes.position,nn=g.attributes.normal,hx=w/2-r,hy=h/2-r,hz=d/2-r,cl=(v,m)=>Math.max(-m,Math.min(m,v));
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ix=cl(x,hx),iy=cl(y,hy),iz=cl(z,hz);let dx=x-ix,dy=y-iy,dz=z-iz;const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;p.setXYZ(i,ix+dx*r,iy+dy*r,iz+dz*r);nn.setXYZ(i,dx,dy,dz)}return g};
 const lathe=ctx.lathe,podG=lathe([[0,0],[1.04,0],[1.06,.07],[1.06,.74],[.98,.92],[.9,1],[0,1]],40),steel=std({color:0x8c9ab8,metalness:.9,roughness:.3,envMapIntensity:1.2}),conc=PB.mat('gconc',128,128,(x,w,h,pass)=>{x.fillStyle=pass?'#808080':'#1a2542';x.fillRect(0,0,w,h);PB.sp(x,w,h,2200,pass?.4:.12,2)},{r:.7,rv:.4,str:3},[2,2],{color:0xffffff,metalness:.2});
 const aoT=tex(128,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(0,0,0,.8)');g.addColorStop(.55,'rgba(0,0,0,.38)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}),
  AOm=new T.MeshBasicMaterial({map:aoT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 // --- horizon glow
 const sd=new T.Vector3(.45,.06,-.89).normalize(),sunS=H.sunDisc(0,sd,0x5aa0ff,420);
 upd.push((dt,t,b,cam)=>{for(const s of sunS)s.position.copy(cam.position).addScaledVector(sd,1250)});
 // --- glass towers: near/mid campus
 const gm=H.win2(16,16,8,16,{seed:21,lit:.3,wall:'#0d1b40',glass:'#15356f',glass2:'#5f93e0',warm:'#d4ecff',frame:'#2b4486',mull:1,m:{metalness:.55,envMapIntensity:1.4,emissiveIntensity:1.5}});
 const crown=em(0x58d0ff,3.5),crownI=[],tip=[],podI=[],mechI=[],antI=[];
 {const vs=[[16,70,16],[22,48,18],[14,104,14],[26,36,20],[18,140,18],[12,86,12]],it=vs.map(()=>[]);
  for(let k=0;k<n(34);k++){const vi=(rr()*vs.length)|0,[w,h,d]=vs[vi],p=H.place(34,170,Math.max(w,d)*.8);if(!p)continue;it[vi].push({x:p.x,z:p.z,ry:p.ry});podI.push({x:p.x,z:p.z,ry:p.ry,sx:w+3.2,sy:3.6,sz:d+3.2});mechI.push({x:p.x,y:h+.4,z:p.z,ry:p.ry,sx:w*.52,sy:3.2,sz:d*.5});if(h>90)antI.push({x:p.x+w*.2,y:h+.4,z:p.z,sx:.5,sy:16,sz:.5});crownI.push({x:p.x,y:h,z:p.z,ry:p.ry,sx:w+.6,sy:.6,sz:d+.6});if(h>90)tip.push(p.x,h+3,p.z)}
  vs.forEach(([w,h,d],i)=>H.mk(H.boxUV(w,h,d,25.6,57.6),gm,it[i]));H.mk(unit,crown,crownI,false);H.mk(rbox(1,1,1,.04).translate(0,.5,0),conc,podI);H.mk(rbox(1,1,1,.03).translate(0,.5,0),steel,mechI);H.mk(new T.CylinderGeometry(.5,.9,1,6).translate(0,.5,0),steel,antI,false);H.glow(tip,0xff3a3a,16,.9)}
 // --- cylindrical towers (twisting glass look) + domes
 {const cyl=(r,h)=>{const g=new T.CylinderGeometry(r,r,h,24,1,false).translate(0,h/2,0),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(2*PI*r)/25.6,uv.getY(i)*h/57.6);return g};const sz=[[9,60],[12,90],[7,130]],it=sz.map(()=>[]),ci=[];
  for(let k=0;k<n(14);k++){const si=(rr()*3)|0,[r,h]=sz[si],p=H.place(30,160,r+3);if(!p)continue;it[si].push({x:p.x,z:p.z});ci.push({x:p.x,y:h,z:p.z,sx:r*2+.4,sy:.5,sz:r*2+.4})}
  sz.forEach(([r,h],i)=>H.mk(cyl(r,h),gm,it[i]));
  const dm=std({color:0x2a6cf0,transparent:true,opacity:.2,metalness:.6,roughness:.08,emissive:0x1d4ed8,emissiveIntensity:.3,depthWrite:false,envMapIntensity:1.6}),dg=new T.SphereGeometry(1,24,12,0,PI*2,0,PI/2),dw=new T.MeshBasicMaterial({color:0xa8d0ff,wireframe:true,transparent:true,opacity:.55,fog:true}),di=[],dc=[];for(let k=0;k<n(7);k++){const p=H.place(26,120,16);if(!p)continue;const r=R(9,16);di.push({x:p.x,z:p.z,s:r,sy:r*.6});dc.push({x:p.x,y:0,z:p.z,s:r+.4,sy:.5,ry:0})}
  H.mk(dg,dm,di,false);H.mk(new T.SphereGeometry(1.004,16,6,0,PI*2,0,PI/2),dw,di,false);H.mk(new T.CylinderGeometry(1,1,1,28,1,true),em(0x58c4ff,2.4),dc.map(o=>({x:o.x,z:o.z,s:o.s,sy:.6})),false)}
 // --- avatar sculptures
 const avG=mergeGeometries([new T.SphereGeometry(1.35,24,16).translate(0,5.1,0),new T.CylinderGeometry(.55,.7,1.2,12).translate(0,3.2,0),new T.SphereGeometry(1,28,12,0,PI*2,0,PI/2).scale(3.1,2.7,1.7)]);
 const avM=new T.MeshPhysicalMaterial({color:0x2a5fe0,metalness:.5,roughness:.25,clearcoat:1,clearcoatRoughness:.1,emissive:0x2a6cff,emissiveIntensity:.3,envMapIntensity:1.4}),podM=std({color:0x1a2a52,metalness:.75,roughness:.28,envMapIntensity:1.2}),ringM=em(0x58d0ff,3);
 {for(let k=0;k<n(14);k++){const p=H.placeAt(Math.round(k/n(14)*NP),k%2?1:-1,17,36,8);if(!p)continue;const s=R(2.3,3.2),g=new T.Group();g.position.set(p.x,0,p.z);const a=new T.Mesh(avG,k%3?avM:std({color:0x9cc4ff,metalness:.1,roughness:.4,emissive:0x4a8cff,emissiveIntensity:.5}));a.scale.setScalar(s);a.position.y=1.2;a.castShadow=true;g.add(a);const pd=new T.Mesh(podG,podM);pd.scale.set(2.3*s,1.2,2.3*s);g.add(pd);const rg=new T.Mesh(new T.TorusGeometry(3.6*s*.6,.12,6,32),ringM);rg.rotation.x=PI/2;rg.position.y=1.25;g.add(rg);P.add(g);SPIN.push([a,.4+rr()*.3])}}
  // hero avatar at the heart of the campus
 {const g=new T.Group(),a=new T.Mesh(avG,new T.MeshPhysicalMaterial({color:0x2a58d0,metalness:.6,roughness:.22,clearcoat:1,clearcoatRoughness:.08,emissive:0x2563eb,emissiveIntensity:.28,envMapIntensity:1.6}));a.scale.setScalar(9);a.position.y=6;g.add(a);const pd=new T.Mesh(podG,podM);pd.scale.set(30,3,30);g.add(pd);for(const r of[27,36,48]){const rg=new T.Mesh(new T.TorusGeometry(r,.25,6,64),ringM);rg.rotation.x=PI/2;rg.position.y=.1;g.add(rg)}
  const sc=new T.Mesh(new T.TorusGeometry(24,.35,8,64),em(0xffffff,3.5));sc.rotation.x=PI/2;g.add(sc);const halo=H.glow([0,40,0],0x3b82f6,80,.1);g.position.set(0,0,0);P.add(g);
  const orb=[];for(let k=0;k<8;k++){const o=new T.Mesh(avG,avM);o.scale.setScalar(.7);P.add(o);orb.push(o)}
  upd.push((dt,t)=>{if(RM)return;a.rotation.y+=dt*.3;const u=(t*.12)%1;sc.position.y=3+u*52;sc.scale.setScalar(1-.45*Math.abs(Math.sin(u*PI)*0)+(u>.9?(1-u)*2:0));orb.forEach((o,i)=>{const an=t*.2+i/8*PI*2;o.position.set(Math.cos(an)*40,20+Math.sin(t*.6+i)*4,Math.sin(an)*40);o.rotation.y=-an})})}
 // --- ID badge monoliths
 {const bt=tex(256,400,(x,w,h)=>{x.fillStyle='#0c1b46';x.fillRect(0,0,w,h);x.fillStyle='#2563eb';x.fillRect(0,0,w,70);x.fillStyle='#0a1330';x.beginPath();x.roundRect(98,24,60,16,8);x.fill();x.fillStyle='#8fc0ff';x.beginPath();x.arc(128,160,52,0,PI*2);x.fill();x.fillStyle='#0c1b46';x.beginPath();x.arc(128,146,19,0,PI*2);x.fill();x.beginPath();x.ellipse(128,198,36,24,0,PI,0);x.fill();x.fillStyle='#dbeafe';x.fillRect(48,238,160,14);x.fillStyle='#60a5fa';x.fillRect(70,266,116,10);x.fillStyle='#fff';for(let i=0;i<34;i++)x.fillRect(40+i*5.2,320,2+(i%3),50);x.fillStyle='#22d3ee';x.fillRect(0,h-14,w,14)}),
   be=tex(256,400,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.fillStyle='#2f6df0';x.fillRect(0,0,w,70);x.fillStyle='#4aa0ff';x.beginPath();x.arc(128,160,52,0,PI*2);x.fill();x.fillStyle='#bfe0ff';x.fillRect(48,238,160,14);x.fillStyle='#6aa8ff';x.fillRect(70,266,116,10);x.fillStyle='#8fc8ff';for(let i=0;i<34;i++)x.fillRect(40+i*5.2,320,2+(i%3),50);x.fillStyle='#22d3ee';x.fillRect(0,h-14,w,14)});
  const bm=std({map:bt,emissiveMap:be,emissive:0xffffff,emissiveIntensity:2,roughness:.3,metalness:.3}),bg=rbox(8,12.5,.7,.16);for(let k=0;k<n(12);k++){const p=H.placeAt(Math.round((k+.5)/n(12)*NP),k%2?-1:1,16,34,7);if(!p)continue;const g=new T.Group(),s=R(1.3,1.9),b=new T.Mesh(bg,bm);b.scale.setScalar(s);b.position.y=7.4*s;b.castShadow=true;g.add(b);const bs=new T.Mesh(new T.CylinderGeometry(2.2*s,2.8*s,1,6),podM);bs.position.y=.5;g.add(bs);const rg=new T.Mesh(new T.TorusGeometry(2.5*s,.1,6,24),ringM);rg.rotation.x=PI/2;rg.position.y=1.05;g.add(rg);g.position.set(p.x,0,p.z);g.rotation.y=p.ry;P.add(g);if(!RM)upd.push((dt,t)=>{b.rotation.y=Math.sin(t*.35+k)*.7})}}
 // --- database towers (stacked cylinders with light rings)
 {const mkDB=N=>{const d=[],r=[];for(let j=0;j<N;j++){d.push(new T.CylinderGeometry(5,5,1.7,28).translate(0,j*2.5+.85,0));r.push(new T.CylinderGeometry(5.15,5.15,.35,28).translate(0,j*2.5+1.95,0))}d.push(new T.CylinderGeometry(4,5,.5,28).translate(0,N*2.5-.4+.55,0));return[mergeGeometries(d),mergeGeometries(r)]},dbM=PB.mat('gdb',128,128,(x,w,h,pass)=>{x.fillStyle=pass?'#808080':'#22387a';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=2){x.fillStyle=pass?(Math.random()<.5?'#707070':'#909090'):`rgba(${Math.random()<.5?'0,0,0':'120,160,255'},.12)`;x.fillRect(i,0,1+Math.random()*1.5,h)}x.fillStyle=pass?'#505050':'rgba(0,0,0,.3)';for(let y=14;y<h;y+=32)x.fillRect(0,y,w,2)},{r:.32,rv:.3,str:3},[12,1],{color:0xffffff,metalness:.85,emissive:0x0a2a7a,emissiveIntensity:.35,envMapIntensity:1.3}),vs=[5,7,10],rms=vs.map(()=>em(0x4fd0ff,3));
  vs.forEach((N,v)=>{const[a,b]=mkDB(N),it=[];for(let k=0;k<n(5);k++){const p=H.place(16,110,7);if(!p)continue;it.push({x:p.x,z:p.z,s:R(.9,1.5)})}H.mk(a,dbM,it);H.mk(b,rms[v],it,false)});
  upd.push((dt,t)=>{rms.forEach((m,i)=>{m.emissiveIntensity=2.2+Math.sin(t*2.2+i*2)*1.6})})}
 // --- floating org charts
 {const ct=tex(256,128,(x,w,h)=>{x.fillStyle='#0b1a44';x.fillRect(0,0,w,h);x.strokeStyle='#58b4ff';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.fillStyle='#7ab8ff';x.beginPath();x.arc(52,50,26,0,PI*2);x.fill();x.fillStyle='#0b1a44';x.beginPath();x.arc(52,43,9,0,PI*2);x.fill();x.beginPath();x.ellipse(52,72,17,12,0,PI,0);x.fill();x.fillStyle='#e0efff';x.fillRect(98,34,120,14);x.fillStyle='#4a90e8';x.fillRect(98,62,84,10)}),ce=tex(256,128,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.strokeStyle='#58b4ff';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.fillStyle='#5aa5ff';x.beginPath();x.arc(52,50,26,0,PI*2);x.fill();x.fillStyle='#bcdcff';x.fillRect(98,34,120,14);x.fillStyle='#4a90e8';x.fillRect(98,62,84,10)});
  const nm=std({map:ct,emissiveMap:ce,emissive:0xffffff,emissiveIntensity:1.6,roughness:.4}),lm=em(0x58c4ff,3),ng=new T.BoxGeometry(6,3,.5);
  const nodes=[],lines=[];const add=(x,y)=>nodes.push([x,y]);add(0,0);const kids=[-14,0,14];for(const kx of kids){add(kx,-9);for(const gx of[-5,5])add(kx+gx*.9,-18)}
  const seg=(a,b,c,d)=>lines.push(H.bar(V(a,b,0),V(c,d,0),.28));for(const kx of kids){seg(0,-1.5,0,-4.5);seg(0,-4.5,kx,-4.5);seg(kx,-4.5,kx,-7.5);seg(kx,-10.5,kx,-13.5);seg(kx-4.5,-13.5,kx+4.5,-13.5);seg(kx-4.5,-13.5,kx-4.5,-16.5);seg(kx+4.5,-13.5,kx+4.5,-16.5)}
  const lg=mergeGeometries(lines),NI=[],LI=[],gp=[];for(let k=0;k<n(6);k++){const p=H.place(32,95,16);if(!p)continue;const y=R(26,50),s=R(.9,1.3),c=Math.cos(p.ry),sn=Math.sin(p.ry);LI.push({x:p.x,y,z:p.z,ry:p.ry,s});for(const[lx,ly]of nodes){const wx=p.x+c*lx*s,wz=p.z-sn*lx*s;NI.push({x:wx,y:y+ly*s,z:wz,ry:p.ry,s:s*(lx===0&&ly===0?1.3:1),sy:s});gp.push(wx,y+ly*s,wz)}}
  H.mk(new T.BoxGeometry(6,3,.5),nm,NI,false);H.mk(lg,lm,LI,false);H.glow(gp,0x58b4ff,14,.5);upd.push((dt,t)=>{lm.emissiveIntensity=2.6+Math.sin(t*1.7)*1})}
 // --- bollards along the road: dark steel posts on a flange, glowing slit band, light pool + contact shadow
 {const bi=[],bs=[],pl=[],gl=[];for(let i=3;i<NP;i+=7)for(const s of[-1,1]){const x=SPp[i].x+SDp[i].x*s*(W+1.3),z=SPp[i].z+SDp[i].z*s*(W+1.3);if(H.nearScr(x,z,9))continue;bi.push({x,z});pl.push({x,y:.1,z,s:5.2});if(i%14===3)gl.push(x,1.15,z)}
  const post=mergeGeometries([new T.CylinderGeometry(.34,.4,.12,12).translate(0,.06,0),new T.CylinderGeometry(.22,.26,1.1,12).translate(0,.67,0),new T.SphereGeometry(.23,12,6,0,PI*2,0,PI/2).translate(0,1.22,0)]),band=new T.CylinderGeometry(.235,.235,.16,12,1,true).translate(0,.98,0);
  const bm=std({color:0x1a2a4c,metalness:.85,roughness:.32,envMapIntensity:1.1});H.mk(post,bm,bi);H.mk(band,em(0x6ad2ff,2.4),bi,false);
  H.mk(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:puffT,color:0x3a86ff,transparent:true,opacity:.32,blending:T.AdditiveBlending,depthWrite:false}),pl,false);
  H.mk(new T.PlaneGeometry(1,1).rotateX(-PI/2),AOm,bi.map(q=>({x:q.x,y:.07,z:q.z,s:1.5})),false);H.glow(gl,0x58b4ff,3.2,.6)}
 // --- far skyline + big arcs
 {const vs=[[28,170,28],[22,120,22],[36,230,30],[26,90,26],[20,280,20]],it=vs.map(()=>[]),tp=[];for(let k=0;k<n(110);k++){const a=rr()*PI*2,r=420+rr()*480,vi=(rr()*vs.length)|0;it[vi].push({x:Math.cos(a)*r,z:Math.sin(a)*r,ry:rr()*PI,s:.8+rr()*.5});if(vi>=2)tp.push(Math.cos(a)*r,vs[vi][1]*1+4,Math.sin(a)*r)}
  vs.forEach(([w,h,d],i)=>H.mk(H.boxUV(w,h,d,25.6,57.6),gm,it[i],false));H.glow(tp,0xff4040,24,.9);
  for(let k=0;k<3;k++){const a=k/3*PI*2+.7,r=380,m=new T.Mesh(new T.TorusGeometry(110,1.4,8,64,PI),em(0x58c4ff,2.6));m.position.set(Math.cos(a)*r,0,Math.sin(a)*r);m.rotation.y=-a+PI/2;P.add(m)}}
 // --- plaza ground: dark glossy tiles with faint glowing grout, lawns, light pools, street furniture
 {const g=ctx.gnd,old=g.material,TS=512,mkT=(em)=>tex(TS,TS,(x,w,h)=>{x.fillStyle=em?'#000':'#091630';x.fillRect(0,0,w,h);let sd=5;const q=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(!em){const v=Math.floor(q()*14);x.fillStyle='rgb('+(8+v)+','+(20+v*1.3|0)+','+(48+v*2.4|0)+')';x.fillRect(i*128,j*128,128,128);x.fillStyle='rgba(120,170,255,.05)';x.fillRect(i*128+10,j*128+10,50,3)}}
   x.fillStyle=em?'#3a78e0':'#1b3a80';for(let i=0;i<=4;i++){x.fillRect(i*128-1,0,3,h);x.fillRect(0,i*128-1,w,3)}if(em){x.fillStyle='#8fc4ff';for(let i=0;i<4;i++)for(let j=0;j<4;j++)x.fillRect(i*128-3,j*128-3,7,7)}}),ge=mkT(1);
  for(const t of[ge]){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(175,175);t.anisotropy=ctx.ANI}
  const tp=(x,w,h,pass)=>{let sd=5;const q=()=>(sd=(sd*16807)%2147483647)/2147483647;x.fillStyle=pass?'#303030':'#050c1c';x.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=Math.floor(q()*14);if(pass){x.fillStyle=`rgb(${150+v*5},${150+v*5},${150+v*5})`;x.fillRect(i*128+3,j*128+3,122,122)}else{x.fillStyle='rgb('+(8+v)+','+(20+v*1.3|0)+','+(48+v*2.4|0)+')';x.fillRect(i*128+3,j*128+3,122,122);const gg=x.createLinearGradient(i*128,j*128,i*128+128,j*128+128);gg.addColorStop(0,'rgba(140,180,255,.07)');gg.addColorStop(1,'rgba(0,0,0,.12)');x.fillStyle=gg;x.fillRect(i*128+3,j*128+3,122,122)}}PB.sp(x,w,h,pass?3500:2200,pass?.18:.05,2)};
  g.material=PB.mat('gutitile',512,512,tp,{r:.3,rv:.45,str:3,ns:1},[175,175],{emissiveMap:ge,emissive:0x2f6ae0,emissiveIntensity:.18,color:0x8a96b0,metalness:.3,envMapIntensity:.7});
  if(old.map)old.map.dispose();old.dispose();
  // lawns with light rims
  const lw=[],rm=[];for(let k=0;k<n(26);k++){const p=H.place(22,170,22);if(!p)continue;const a=R(18,40),b=R(14,30);lw.push({x:p.x,y:.05,z:p.z,ry:p.ry,sx:a,sy:1,sz:b});rm.push({x:p.x,y:.03,z:p.z,ry:p.ry,sx:a+1.6,sy:1,sz:b+1.6})}
  const flat=new T.BoxGeometry(1,.06,1).translate(0,.03,0);
  H.mk(flat,std({color:0x0b2a30,roughness:.9,emissive:0x0a3a3a,emissiveIntensity:.35}),lw,false);H.mk(flat,em(0x4a8cff,1.1),rm,false);
  // light pools (fake reflections of lit towers)
  const pg=new T.PlaneGeometry(1,1).rotateX(-PI/2),pm=new T.MeshBasicMaterial({map:puffT,color:0x3a86ff,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}),pools=[];
  for(const q of H.occ)if(q.r>=6)pools.push({x:q.x,y:.1,z:q.z,s:q.r*5});
  // street furniture
  const bench=[],benchL=[],plant=[],bush=[],kio=[],kioG=[],post=[],head=[],pg2=[];
  for(let k=0;k<n(34);k++){const p=H.place(11,40,3);if(!p)continue;bench.push({x:p.x,z:p.z,ry:p.ry});pools.push({x:p.x,y:.1,z:p.z,s:9});if(k%3===0)pg2.push(p.x,1.2,p.z)}
  for(let k=0;k<n(36);k++){const p=H.place(11,45,2.5);if(!p)continue;const s=R(.9,1.4);plant.push({x:p.x,z:p.z,ry:p.ry,s});bush.push({x:p.x,y:1.1*s,z:p.z,s:1.1*s,sy:.9*s,c:pick([0x14705a,0x1c8a6a,0x0f5a6a])})}
  for(let k=0;k<n(11);k++){const p=H.place(13,46,5);if(!p)continue;kio.push({x:p.x,z:p.z,ry:p.ry});pools.push({x:p.x,y:.1,z:p.z,s:16});pg2.push(p.x,3.2,p.z)}
  for(let k=0;k<n(26);k++){const p=H.place(11,34,1.5);if(!p)continue;post.push({x:p.x,z:p.z});head.push({x:p.x,y:7,z:p.z});pools.push({x:p.x,y:.1,z:p.z,s:20});pg2.push(p.x,7,p.z)}
  const dk=std({color:0x0e1a3a,metalness:.6,roughness:.35});
  H.mk(mergeGeometries([rbox(4,.25,1.1,.08).translate(0,.75,0),rbox(4,.8,.2,.07).translate(0,1.3,-.55),rbox(.3,.75,1,.06).translate(-1.8,.38,0),rbox(.3,.75,1,.06).translate(1.8,.38,0)]),dk,bench);
  H.mk(new T.BoxGeometry(3.6,.08,.08).translate(0,.9,.58),em(0x58d0ff,3),bench,false);
  H.mk(rbox(3,1,3,.14).translate(0,.5,0),conc,plant);
  H.mk(new T.SphereGeometry(1.7,14,10),std({color:0xffffff,roughness:.9,emissive:0x06382e,emissiveIntensity:.22}),bush,false);
  H.mk(new T.BoxGeometry(3.2,.12,3.2).translate(0,1.02,0),em(0x58d0ff,2.4),plant,false);
  const kw=std({color:0x2a68d0,transparent:true,opacity:.5,metalness:.8,roughness:.08,emissive:0x1d56d8,emissiveIntensity:.9});
  H.mk(new T.BoxGeometry(4,3,3.2).translate(0,1.7,0),kw,kio,false);H.mk(mergeGeometries([new T.BoxGeometry(4.5,.25,3.7).translate(0,3.3,0),new T.BoxGeometry(.2,3.2,.2).translate(-2,1.6,1.6),new T.BoxGeometry(.2,3.2,.2).translate(2,1.6,1.6),new T.BoxGeometry(.2,3.2,.2).translate(-2,1.6,-1.6),new T.BoxGeometry(.2,3.2,.2).translate(2,1.6,-1.6)]),dk,kio);
  H.mk(new T.BoxGeometry(4.6,.1,3.8).translate(0,3.2,0),em(0x9fd8ff,3),kio,false);
  H.mk(new T.CylinderGeometry(.14,.2,7,10).translate(0,3.5,0),dk,post,false);H.mk(new T.SphereGeometry(.55,10,8),em(0xbfe4ff,3.4),head,false);
  {const ar=H.occ.filter(q=>q.r>1.5&&q.r<21.5).map(q=>({x:q.x,z:q.z,r:q.r*1.3}));ar.push({x:0,z:0,r:44});const am=new T.InstancedMesh(new T.PlaneGeometry(2,2).rotateX(-PI/2),AOm,ar.length),o=new T.Object3D();ar.forEach((q,k)=>{o.position.set(q.x,.07,q.z);o.scale.set(q.r,1,q.r);o.updateMatrix();am.setMatrixAt(k,o.matrix)});P.add(am)}
  H.mk(pg,pm,pools.map(q=>({x:q.x,y:q.y,z:q.z,s:q.s})),false);H.glow(pg2,0x58b4ff,7,.7)}
 // --- drifting light motes around the rider
 {const N=n(260),pos=new Float32Array(N*3),ofs=new Float32Array(N*4),g=new T.BufferGeometry();for(let i=0;i<N;i++){ofs[i*4]=rr()*90-45;ofs[i*4+1]=rr()*28;ofs[i*4+2]=rr()*90-45;ofs[i*4+3]=.5+rr()*1.5}g.setAttribute('position',new T.BufferAttribute(pos,3));const pt=new T.Points(g,new T.PointsMaterial({map:puffT,color:0x8ccaff,size:.8,sizeAttenuation:true,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));pt.frustumCulled=false;P.add(pt);
  const wr=(v)=>((v+45)%90+90)%90-45;upd.push((dt,t,b)=>{for(let i=0;i<N;i++){const y=(ofs[i*4+1]+t*ofs[i*4+3])%28;pos[i*3]=b.x+wr(ofs[i*4]-b.x+Math.sin(t*.3+i)*2);pos[i*3+1]=y;pos[i*3+2]=b.z+wr(ofs[i*4+2]-b.z)}g.attributes.position.needsUpdate=true})}
}
// ---- shared helpers (duplicated per env file) ----
function mkH(ctx){const {T,P,rr,SPp,SDp,NP,W,far,scrPos,PI,tex,puffT,mergeGeometries}=ctx;const H={occ:[]},PB=mkPBR(T,ctx);
 H.nearScr=(x,z,d)=>{for(const q of scrPos)if((q.x-x)**2+(q.z-z)**2<d*d)return true;return false};
 H.free=(x,z,rad,m)=>{if(!far(x,z,m))return false;for(const q of H.occ){const d=rad+q.r;if((q.x-x)**2+(q.z-z)**2<d*d)return false}H.occ.push({x,z,r:rad});return true};
 H.place=(m0,m1,rad,tries=50)=>{for(let t=0;t<tries;t++){const i=(rr()*NP)|0,s=rr()<.5?-1:1,o=m0+rr()*(m1-m0),x=SPp[i].x+SDp[i].x*s*o,z=SPp[i].z+SDp[i].z*s*o;if(!H.free(x,z,rad,Math.max(m0*.8,W+rad+1)))continue;return{x,z,i,s,o,ry:Math.atan2(-s*SDp[i].x,-s*SDp[i].z)}}return null};
 H.placeAt=(i,sd,m0,m1,rad)=>{for(let t=0;t<14;t++){const ii=(i+((t*7)%11)-5+NP)%NP,o=m0+(m1-m0)*((t*.37)%1),x=SPp[ii].x+SDp[ii].x*sd*o,z=SPp[ii].z+SDp[ii].z*sd*o;if(!H.free(x,z,rad,Math.max(m0*.8,W+rad+1)))continue;return{x,z,i:ii,s:sd,o,ry:Math.atan2(-sd*SDp[ii].x,-sd*SDp[ii].z)}}return null};
 H.mk=(geo,mat,items,sh=true)=>{if(!items.length)return null;const m=new T.InstancedMesh(geo,mat,items.length),o=new T.Object3D(),c=new T.Color();items.forEach((it,k)=>{o.position.set(it.x,it.y||0,it.z);o.rotation.set(it.rx||0,it.ry||0,it.rz||0);const s=it.s==null?1:it.s;o.scale.set(it.sx==null?s:it.sx,it.sy==null?s:it.sy,it.sz==null?s:it.sz);o.updateMatrix();m.setMatrixAt(k,o.matrix);if(it.c!=null)m.setColorAt(k,c.set(it.c))});m.castShadow=m.receiveShadow=sh;P.add(m);return m};
 H.glow=(flat,col,size,op=1)=>{if(!flat.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(flat,3));const p=new T.Points(g,new T.PointsMaterial({map:puffT,color:col,size,sizeAttenuation:true,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false}));p.frustumCulled=false;P.add(p);return p};
 H.boxUV=(w,h,d,cw,ch)=>{const g=new T.BoxGeometry(w,h,d).translate(0,h/2,0),uv=g.attributes.uv;for(let f=0;f<6;f++){const sx=f<2?d/cw:(f<4?.001:w/cw),sy=f<2||f>3?h/ch:.001;for(let k=0;k<4;k++){const q=f*4+k;if(f>=2&&f<4)uv.setXY(q,.03,.03);else uv.setXY(q,uv.getX(q)*sx,uv.getY(q)*sy)}}return g};
 H.bar=(a,b,t)=>{const l=a.distanceTo(b),g=new T.BoxGeometry(t,t,l),o=new T.Object3D();o.position.copy(a).add(b).multiplyScalar(.5);o.lookAt(b);o.updateMatrix();g.applyMatrix4(o.matrix);return g};
 H.win=(cw,ch,nx,ny,o)=>{o=o||{};let s=o.seed||7;const R=()=>(s=(s*16807)%2147483647)/2147483647;const W2=cw*nx,H2=ch*ny;const cells=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)cells.push(R());
  const draw=(x,em)=>{x.fillStyle=em?'#000':(o.wall||'#e8e4dc');x.fillRect(0,0,W2,H2);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const lit=cells[i*ny+j]<(o.lit==null?.45:o.lit);const px=i*cw+cw*.18,py=j*ch+ch*.2,pw=cw*.64,ph=ch*.58;if(em){if(lit){x.fillStyle=o.warm||'#ffcf7a';x.fillRect(px,py,pw,ph)}}else{x.fillStyle=lit?(o.warm||'#ffcf7a'):(o.glass||'#33496a');x.fillRect(px,py,pw,ph);if(o.mull){x.fillStyle=o.wall||'#e8e4dc';x.fillRect(px+pw/2-1,py,2,ph);x.fillRect(px,py+ph/2-1,pw,2)}}}};
  const m=tex(W2,H2,(x)=>draw(x,0)),e=tex(W2,H2,(x)=>draw(x,1));for(const t of[m,e]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4}return{m,e}};
 H.win2=(cw,ch,nx,ny,o)=>{o=o||{};const key='apt'+(o.seed||7)+'_'+nx+'_'+ny,k=3;let s=o.seed||7;const R=()=>(s=(s*16807)%2147483647)/2147483647;const cells=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)cells.push(R());const WW=cw*nx,HH=ch*ny,lt=o.lit==null?.45:o.lit;
  const paint=(x,w,h,pass)=>{x.save();x.scale(k,k);const C=(a,b,c)=>pass===0?a:pass===1?b:c,wall=o.wall||'#e8e4dc';x.fillStyle=C(wall,'#808080','#d0d0d0');x.fillRect(0,0,WW,HH);
   if(pass===0){for(let i=0;i<60;i++){x.fillStyle=`rgba(40,30,30,${Math.random()*.06})`;x.fillRect(Math.random()*WW,Math.random()*HH,1+Math.random()*2,6+Math.random()*30)}}
   for(let j=0;j<ny;j++){x.fillStyle=C('rgba(0,0,0,.13)','#9c9c9c','#d0d0d0');x.fillRect(0,j*ch,WW,2.2)}
   for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const lit=cells[i*ny+j]<lt,px=i*cw+cw*.18,py=j*ch+ch*.2,pw=cw*.64,ph=ch*.58;x.fillStyle=C(o.frame||'#d6d0c4','#b0b0b0','#c0c0c0');x.fillRect(px-1.2,py-1.2,pw+2.4,ph+2.4);
    if(pass===0){if(lit)x.fillStyle=o.warm||'#ffcf7a';else{const g=x.createLinearGradient(px,py,px+pw,py+ph);g.addColorStop(0,o.glass2||'#6f8db0');g.addColorStop(1,o.glass||'#2c4262');x.fillStyle=g}}else x.fillStyle=C('','#e0e0e0','#161616');x.fillRect(px,py,pw,ph);
    if(o.mull){x.fillStyle=C(o.frame||'#d6d0c4','#b0b0b0','#c0c0c0');x.fillRect(px+pw/2-.5,py,1,ph);x.fillRect(px,py+ph/2-.5,pw,1)}
    x.fillStyle=C('#cfc9bd','#d8d8d8','#c8c8c8');x.fillRect(px-2,py+ph+1,pw+4,1.6);
    if(o.balc&&(i+j)%3===0){x.fillStyle=C('#bdb7ab','#eeeeee','#c8c8c8');x.fillRect(px-3,py+ph+2.4,pw+6,2.2);x.fillStyle=C('rgba(40,40,50,.55)','#a0a0a0','#c0c0c0');x.fillRect(px-3,py+ph-3,pw+6,.8)}}
   x.restore();if(pass===1)PB.sp(x,w,h,3500,.1,2);if(pass===0)PB.sp(x,w,h,1500,.05,2)},
  e=PB.tx(WW*k,HH*k,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.save();x.scale(k,k);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){if(cells[i*ny+j]<lt){x.fillStyle=o.warm||'#ffcf7a';x.fillRect(i*cw+cw*.18,j*ch+ch*.2,cw*.64,ch*.58)}}x.restore()});
  return PB.mat(key,WW*k,HH*k,paint,{p2:1,str:3,ns:1},[1,1],Object.assign({emissiveMap:e,emissive:0xffffff,emissiveIntensity:1.5},o.m||{}))};
 H.sunDisc=(cam0,dir,col,sz)=>{const mk=(s,c,o)=>{const q=new T.Sprite(new T.SpriteMaterial({map:puffT,color:c,transparent:true,opacity:o,depthWrite:false,fog:false,blending:T.AdditiveBlending}));q.scale.set(s,s,1);q.renderOrder=-.5;P.add(q);return q};return[mk(sz*2.4,col,.55),mk(sz,0xfff6dc,1),mk(sz*.5,0xffffff,1)]};
 return H}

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
