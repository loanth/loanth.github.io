// GestImmo: sunset suburb with houses, apartment blocks, for-sale signs, cranes, floating keys, skyline.
export const theme={top:0x1e3a82,bot:0xff9460,fog:0xe0906e,fn:110,ff:950,gr:['#5d8a45','#4b7538',8],road:0x2a2c32,line:0xffe9c0,sun:0xffb36e,si:3,hi:.5};
export default function build(ctx){const {T,P,th,rr,Mt,SPIN,PI,V,W,NP,SPp,SDp,scrPos,upd,RM,MOB,mergeGeometries,puffT,tex,sun}=ctx;
 const H=mkH(ctx),M=MOB?.5:1,n=k=>Math.max(1,Math.round(k*M)),pick=a=>a[(rr()*a.length)|0];
 const std=(o)=>new T.MeshStandardMaterial(o);
 const PB=mkPBR(T,ctx),TLd=new T.TextureLoader(),ANIs=ctx.ANI||4;
 const LT=(u,rep,srgb)=>{const t=TLd.load(u);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=ANIs;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 const PH=(n,rep,m,ns)=>new T.MeshStandardMaterial(Object.assign({map:LT('assets/ph/'+n+'_diff.webp',rep,1),normalMap:LT('assets/ph/'+n+'_nor_gl.webp',rep),roughnessMap:LT('assets/ph/'+n+'_rough.webp',rep),roughness:1,normalScale:new T.Vector2(ns||1,ns||1),envMapIntensity:.7},m||{}));
 const hsh=(x,y,z)=>{const v=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453;return v-Math.floor(v)};
 const rag=(g,a)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);p.setXYZ(i,x+(hsh(x,y,z)-.5)*a,y+(hsh(z,x,y)-.5)*a*.6,z+(hsh(y,z,x)-.5)*a)}g.computeVertexNormals();return g};
 const foliage=(rep,m)=>PB.mat('gfoli',256,256,(x,w,h,pass)=>{if(!pass){x.fillStyle='#e8e8e8';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${.05+Math.random()*.16})`;const r=2+Math.random()*7;x.beginPath();x.arc(Math.random()*w,Math.random()*h,r,0,7);x.fill()}}else{for(let i=0;i<1100;i++){const v=Math.random();x.fillStyle=`rgba(${v>.5?'255,255,255':'0,0,0'},${.15+Math.random()*.3})`;const r=1.5+Math.random()*5;x.beginPath();x.arc(Math.random()*w,Math.random()*h,r,0,7);x.fill()}}},{r:.85,rv:.2,str:3},rep,m);
 // window/door wall for houses: plaster, recessed glass, frames, door (colour + height + roughness passes)
 const mkWall=(lit)=>{const paint=(x,w,h,pass)=>{const C=(a,b,c)=>pass===0?a:pass===1?b:c;x.fillStyle=C('#f4f0ea','#808080','#cdcdcd');x.fillRect(0,0,w,h);
   if(pass===0){for(let i=0;i<34;i++){x.fillStyle=`rgba(60,50,40,${Math.random()*.05})`;x.fillRect(Math.random()*w,50+Math.random()*110,1+Math.random()*3,40+Math.random()*120)}PB.sp(x,w,h,700,.05,2);const gr=x.createLinearGradient(0,0,0,30);gr.addColorStop(0,'rgba(0,0,0,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,w,30)}else if(pass===1)PB.sp(x,w,h,2400,.12,2);
   x.fillStyle=C('rgba(70,55,45,.6)','#6a6a6a','#d8d8d8');x.fillRect(0,h-16,w,16);
   for(const wx of[34,162]){x.fillStyle=C('#fbf8f2','#b4b4b4','#c8c8c8');x.fillRect(wx-6,64,72,92);x.fillStyle=C('#e6dfd2','#c8c8c8','#c0c0c0');x.fillRect(wx-9,154,78,7);
    if(pass===0){x.fillStyle='rgba(0,0,0,.22)';x.fillRect(wx-8,161,76,4)}
    if(pass===0){if(lit){const g=x.createLinearGradient(0,72,0,146);g.addColorStop(0,'#ffd993');g.addColorStop(1,'#ffb35c');x.fillStyle=g}else{const g=x.createLinearGradient(wx,72,wx+60,146);g.addColorStop(0,'#6f8fb4');g.addColorStop(.5,'#34506f');g.addColorStop(1,'#243a56');x.fillStyle=g}}else x.fillStyle=C('','#dcdcdc','#161616');x.fillRect(wx,72,60,74);
    x.fillStyle=C('#fbf8f2','#b4b4b4','#c8c8c8');x.fillRect(wx+28,72,4,74);x.fillRect(wx,106,60,4);
    if(pass===0&&lit){x.fillStyle='rgba(255,240,210,.55)';x.fillRect(wx+2,74,12,70)}}
   x.fillStyle=C('#5a331c','#707070','#9a9a9a');x.fillRect(106,148,44,108);x.fillStyle=C('#6e4128','#585858','#8a8a8a');x.fillRect(112,156,14,40);x.fillRect(130,156,14,40);x.fillRect(112,202,14,44);x.fillRect(130,202,14,44);x.fillStyle=C('#e8c35a','#d0d0d0','#303030');x.fillRect(139,206,5,6);
   x.fillStyle=C('#c8c0b4','#a0a0a0','#c0c0c0');x.fillRect(96,h-22,64,6)},
  e=lit?PB.tx(256,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(const wx of[34,162]){x.fillStyle='#ffb85a';x.fillRect(wx,72,60,74);x.fillStyle='#000';x.fillRect(wx+28,72,4,74);x.fillRect(wx,106,60,4)}}):null;
  return PB.mat(lit?'hwL':'hwD',256,256,paint,{p2:1,str:3,ns:1.2},[1,1],lit?{emissiveMap:e,emissive:0xffffff,emissiveIntensity:1.5}:{})};
 // --- sun + sunset clouds
 const sd=new T.Vector3(-.78,.13,-.62).normalize(),sunS=H.sunDisc(0,sd,0xffa95a,300);
 upd.push((dt,t,b,cam)=>{for(const s of sunS)s.position.copy(cam.position).addScaledVector(sd,1250)});
 {const cm=[0xff8f6a,0xffb184,0xe0728a,0x9a5aa8];for(let k=0;k<30;k++){const a=rr()*PI*2,h=70+rr()*420,q=new T.Sprite(new T.SpriteMaterial({map:puffT,color:pick(cm),transparent:true,opacity:.35+rr()*.3,depthWrite:false,fog:false}));const s=240+rr()*380;q.scale.set(s,s*.16,1);q.position.set(Math.cos(a)*1100,h,Math.sin(a)*1100);P.add(q)}}
 // --- sidewalks along the road
 {const rib=(a,b,y)=>{const pos=[],idx=[],uv=[];for(let i=0;i<=NP;i++){const k=i%NP,p=SPp[k],s=SDp[k];pos.push(p.x+s.x*a,y,p.z+s.z*a,p.x+s.x*b,y,p.z+s.z*b);uv.push(i*.83,0,i*.83,1);if(i<NP){const q=i*2;idx.push(q,q+1,q+2,q+1,q+3,q+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
  const sm=PB.mat('gpave',256,256,(x,w,h,pass)=>{const n=4,c=w/n;x.fillStyle=pass?'#303030':'#8f8a82';x.fillRect(0,0,w,h);for(let j=0;j<n;j++)for(let i=0;i<n;i++){if(pass){const v=140+Math.random()*50;x.fillStyle=`rgb(${v},${v},${v})`}else{const v=Math.random()*26;x.fillStyle=`rgb(${176+v|0},${170+v|0},${160+v|0})`}x.fillRect(i*c+2,j*c+2,c-4,c-4)}PB.sp(x,w,h,pass?2500:1200,pass?.2:.07,2)},{r:.85,rv:.3,str:3},[1,1],{color:0xe8e0d4});for(const[a,b]of[[W+.1,W+2.4],[-W-2.4,-W-.1]]){const m=new T.Mesh(rib(a,b,.14),sm);m.receiveShadow=true;P.add(m)}
  const km=std({color:0xd9d2c4,roughness:.8});for(const[a,b]of[[W-.05,W+.12],[-W-.12,-W+.05]])P.add(new T.Mesh(rib(a,b,.16),km))}
 // --- houses
 const wallL=mkWall(1),wallD=mkWall(0),wallG=new T.BoxGeometry(1,1,1).translate(0,.5,0);
 const pris=(()=>{const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return g})();
 const hip=new T.ConeGeometry(.7071,1,4).rotateY(PI/4).translate(0,.5,0);
 const wc=[0xf6e4c2,0xfff3dc,0xeeaa88,0xaec8dc,0xf2d27c,0xbccaa2,0xe4b4b0,0xd9d4c8],rc=[0xc5522c,0x4b5565,0x7d3a28,0x9d2f2f,0x2f3b4e];
 const hL=[],hD=[],rG=[],rH=[],ch=[],hedge=[];
 for(let k=0;k<n(78);k++){const p=H.place(13,70,8);if(!p)continue;const w=7+rr()*4,d=6+rr()*3,h=3.6+rr()*2.2,rc0=pick(rc),gab=rr()<.6;(rr()<.65?hL:hD).push({x:p.x,z:p.z,ry:p.ry,sx:w,sy:h,sz:d,c:pick(wc)});
  const rh=2.2+rr()*1.8;(gab?rG:rH).push({x:p.x,y:h,z:p.z,ry:p.ry+(gab?0:PI/4*0),sx:w*1.12,sy:rh,sz:d*1.1,c:rc0});
  if(gab)ch.push({x:p.x+Math.cos(p.ry)*w*.25,y:h+rh*.45,z:p.z-Math.sin(p.ry)*w*.25,ry:p.ry,sx:1,sy:rh*.9,sz:1.1,c:0x8a5a48});
  const fx=Math.sin(p.ry),fz=Math.cos(p.ry),hd=d/2+3.2;hedge.push({x:p.x+fx*hd,y:0,z:p.z+fz*hd,ry:p.ry,sx:w+3,sy:.9,sz:.9,c:pick([0x3f7d3a,0x4a8a3c,0x356b34])})}
 H.mk(wallG,wallL,hL);H.mk(wallG,wallD,hD);H.mk(pris,PH('clay_roof_tiles',[5,5],{color:0xffffff},1.2),rG);H.mk(hip,PH('clay_roof_tiles',[9,3],{color:0xffffff},1.2),rH);H.mk(wallG,PB.mat('gbrick',256,256,(x,w,h,pass)=>PB.blocks(x,w,h,6,16,pass,['#9a5a44','#a8644c','#8a4e3a','#b0705a'],'#6a5a50'),{r:.9,str:3},[1,1]),ch);H.mk(wallG,foliage([8,1],{roughness:1}),hedge,false);
 // --- apartment blocks (lit window grids)
 {const mat=H.win2(16,16,8,8,{seed:3,lit:.4,wall:'#efe6d6',glass:'#2e4466',mull:1,balc:1});
  const sizes=[[16,34,13],[12,48,12],[22,26,14],[14,60,14],[18,40,16]],bc=[0xf5e1c4,0xe8c9a0,0xd9b8a4,0xf0f0f0,0xc9d3e0];const roof=[];const items=sizes.map(()=>[]);
  for(let k=0;k<n(16);k++){const si=(rr()*sizes.length)|0,[w,h,d]=sizes[si],p=H.place(26,120,Math.max(w,d)*.8);if(!p)continue;items[si].push({x:p.x,z:p.z,ry:p.ry,c:pick(bc)});roof.push({x:p.x,y:h,z:p.z,ry:p.ry,sx:w*.4,sy:2.2,sz:d*.45,c:0x6b7280})}
  sizes.forEach(([w,h,d],i)=>H.mk(H.boxUV(w,h,d,25.6,28.8),mat,items[i]));H.mk(wallG,std({color:0xffffff,roughness:.8}),roof)}
 // --- for sale / for rent signs
 {const mkS=(t,col)=>tex(256,160,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle=col;x.fillRect(0,0,w,64);x.fillStyle='#fff';x.font='800 46px "Saira Condensed",sans-serif';x.textAlign='center';x.fillText(t,w/2,48);x.fillStyle='#1f2937';x.font='700 30px "Saira Condensed",sans-serif';x.fillText('GestImmo',w/2,112);x.fillStyle=col;x.fillRect(40,126,176,6)});
  const a=[],b=[],po=[];for(let k=0;k<n(34);k++){const p=H.place(9.5,15,1.8);if(!p)continue;(k%2?a:b).push({x:p.x,y:1.9,z:p.z,ry:p.ry});po.push({x:p.x-Math.cos(p.ry)*.9,y:0,z:p.z+Math.sin(p.ry)*.9,sx:.1,sy:2.2,sz:.1},{x:p.x+Math.cos(p.ry)*.9,y:0,z:p.z-Math.sin(p.ry)*.9,sx:.1,sy:2.2,sz:.1})}
  const bg=new T.BoxGeometry(2.4,1.5,.1);H.mk(bg,std({map:mkS('À VENDRE','#e11d48'),roughness:.6}),a);H.mk(bg,std({map:mkS('À LOUER','#1d6fdc'),roughness:.6}),b);H.mk(wallG,Mt(0x5b4636),po,false)}
 // --- trees (park clusters + avenue)
 {const tr=[],fo=[],co=[],fc=[0x3f8a3a,0x58a043,0x2f7a3a,0x7aa83a,0xd9822b,0xb9532a];
  for(let k=0;k<n(230);k++){const p=H.place(13,150,3);if(!p)continue;const s=.8+rr()*.9,con=rr()<.3;tr.push({x:p.x,z:p.z,sx:.45*s,sy:3*s,sz:.45*s});(con?co:fo).push({x:p.x,y:con?2.4*s:3.2*s,z:p.z,s:s,sy:s*(con?1.2:1),c:con?pick([0x2c6a40,0x24593a]):pick(fc)})}
  for(let i=6;i<NP;i+=9)for(const s of[-1,1]){const x=SPp[i].x+SDp[i].x*s*(W+5.5),z=SPp[i].z+SDp[i].z*s*(W+5.5);if(H.nearScr(x,z,16)||rr()<.25)continue;tr.push({x,z,sx:.3,sy:2.6,sz:.3});fo.push({x,y:3.3,z,s:.68+rr()*.15,c:pick([0x4a9a40,0x5aa845,0xd9a02b])})}
  const crown=mergeGeometries([rag(new T.SphereGeometry(2.3,9,6).scale(1,.88,1),.8),rag(new T.SphereGeometry(1.6,7,5).translate(1.5,.7,.4),.6),rag(new T.SphereGeometry(1.5,7,5).translate(-1.3,.5,-.7),.6),rag(new T.SphereGeometry(1.3,7,5).translate(.2,1.5,-.9),.5)]),conif=mergeGeometries([rag(new T.ConeGeometry(2.2,3.4,9,2).translate(0,.9,0),.5),rag(new T.ConeGeometry(1.7,3,9,2).translate(0,2.6,0),.45),rag(new T.ConeGeometry(1.1,2.6,9,2).translate(0,4.2,0),.35)]);
  H.mk(new T.CylinderGeometry(.7,1,1,7).translate(0,.5,0),PB.mat('gbark',64,128,(x,w,h,pass)=>{if(!pass){x.fillStyle='#6a4a34';x.fillRect(0,0,w,h)}for(let i=0;i<46;i++){x.fillStyle=pass?(Math.random()<.5?'#000':'#fff'):`rgba(${Math.random()<.5?'30,20,12':'150,120,90'},.4)`;x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,10+Math.random()*50)}},{r:.95,str:3},[2,1]),tr,false);H.mk(crown,foliage([2,2],{}),fo);H.mk(conif,foliage([2,2],{}),co)}
 // --- street lamps
 {const pl=[],hd=[],gl=[];for(let i=4;i<NP;i+=11){const s=(i/11|0)%2?1:-1,x=SPp[i].x+SDp[i].x*s*(W+2.8),z=SPp[i].z+SDp[i].z*s*(W+2.8);if(H.nearScr(x,z,10))continue;const ry=Math.atan2(-s*SDp[i].x,-s*SDp[i].z);pl.push({x,z,ry});hd.push({x,z,ry});gl.push(x+Math.sin(ry)*1.7,6.5,z+Math.cos(ry)*1.7)}
  const pg=mergeGeometries([new T.CylinderGeometry(.09,.14,7,6).translate(0,3.5,0),new T.BoxGeometry(.1,.1,1.8).translate(0,6.95,.9)]);H.mk(pg,Mt(0x2b303a,{metalness:.6}),pl,false);H.mk(new T.BoxGeometry(.5,.18,.8).translate(0,6.85,1.7),std({color:0xffe2a0,emissive:0xffc866,emissiveIntensity:3}),hd,false);H.glow(gl,0xffb85a,6,.8)}
 // --- construction sites with tower cranes
 {const mast=[],legs=[[-1,-1],[1,-1],[1,1],[-1,1]],hh=46,hw=1.1,g=[];
  for(const[a,b]of legs)g.push(H.bar(V(a*hw,0,b*hw),V(a*hw,hh,b*hw),.28));for(let y=0;y<hh;y+=3){for(let k=0;k<4;k++){const[a,b]=legs[k],[c,d]=legs[(k+1)%4];g.push(H.bar(V(a*hw,y,b*hw),V(c*hw,y,d*hw),.14),H.bar(V(a*hw,y,b*hw),V(c*hw,y+3,d*hw),.12))}}
  const mg=mergeGeometries(g),cy=std({color:0xf4b400,roughness:.5,metalness:.2}),jg=[];
  jg.push(H.bar(V(0,hh+1.6,-1),V(0,hh+1.6,38),.35),H.bar(V(0,hh+.2,-1),V(0,hh+.2,38),.3),H.bar(V(0,hh+1.6,-1),V(0,hh+1.6,-15),.35),H.bar(V(0,hh+.2,-1),V(0,hh+.2,-15),.3));for(let z=-14;z<37;z+=2.4){jg.push(H.bar(V(0,hh+.2,z),V(0,hh+1.6,z+1.2),.12),H.bar(V(0,hh+1.6,z+1.2),V(0,hh+.2,z+2.4),.12))}
  jg.push(H.bar(V(0,hh+6,0),V(0,hh+1.6,36),.1),H.bar(V(0,hh+6,0),V(0,hh+1.6,-14),.1),H.bar(V(0,hh+.2,0),V(0,hh+6,0),.4),new T.BoxGeometry(2.2,2,2.6).translate(1.9,hh+1.2,1.2),new T.BoxGeometry(2.6,2.4,3.4).translate(0,hh+.8,-14));
  const jm=mergeGeometries(jg),cw=Mt(0x6b7280),cab=new T.BoxGeometry(2.2,2,2.6).translate(1.9,hh+1.2,1.2);
  const sites=n(5),bm=std({color:0xb9b2a6,roughness:.9}),cols=[],slabs=[];const lampM=std({color:0xff2020,emissive:0xff2020,emissiveIntensity:4}),lamps=[];
  for(let k=0;k<sites;k++){const p=H.place(55,200,24);if(!p)continue;const ry=rr()*PI*2,gp=new T.Group();gp.position.set(p.x,0,p.z);const base=new T.Mesh(mg,cy);base.castShadow=true;gp.add(base);const jb=new T.Group();jb.add(Object.assign(new T.Mesh(jm,cy),{castShadow:true}));const wt=new T.Mesh(new T.BoxGeometry(2.6,2,3.2),cw);wt.position.set(0,hh+.9,-15);jb.add(wt);const hk=new T.Group(),cb=new T.Mesh(new T.BoxGeometry(.06,16,.06).translate(0,-8,0),Mt(0x222222));hk.add(cb);const blk=new T.Mesh(new T.BoxGeometry(.9,.7,.9),Mt(0xdd3333));blk.position.y=-16.3;hk.add(blk);hk.position.set(0,hh+.1,24);jb.add(hk);const lp=new T.Mesh(new T.SphereGeometry(.45,8,6),lampM);lp.position.set(0,hh+2.2,38.5);jb.add(lp);jb.position.y=0;gp.add(jb);gp.rotation.y=ry;P.add(gp);
   const ph=rr()*6,sp=.05+rr()*.05;upd.push((dt,t)=>{if(!RM)jb.rotation.y=Math.sin(t*sp+ph)*1.6;hk.position.z=24+(RM?0:Math.sin(t*.18+ph)*8);lp.visible=((t*.9+ph)%1.6)<.8});
   const bx=Math.cos(ry)*38+p.x,bz=-Math.sin(ry)*38+p.z; // half-built block under the crane's reach
   const q={x:p.x+Math.sin(ry)*26,z:p.z+Math.cos(ry)*26};const fl=3+((rr()*5)|0);H.occ.push({x:q.x,z:q.z,r:14});for(let f=0;f<=fl;f++)slabs.push({x:q.x,y:f*3.4,z:q.z,ry:ry,sx:18,sy:.4,sz:11});for(const a of[-1,0,1])for(const b of[-1,1])cols.push({x:q.x+Math.cos(ry)*a*8+Math.sin(ry)*b*4.6,y:0,z:q.z-Math.sin(ry)*a*8+Math.cos(ry)*b*4.6,sx:.5,sy:fl*3.4,sz:.5})}
  H.mk(wallG,bm,slabs);H.mk(wallG,std({color:0x9a948a,roughness:.9}),cols)}
 // --- floating keys and house icons
 {const gold=std({color:0xffc83a,metalness:.7,roughness:.25,emissive:0xff9a00,emissiveIntensity:1.1});
  const key=mergeGeometries([new T.TorusGeometry(.65,.2,10,20).translate(0,1.6,0),new T.CylinderGeometry(.16,.16,2.6,8).translate(0,-.1,0),new T.BoxGeometry(.7,.28,.2).translate(.38,-1,0),new T.BoxGeometry(.5,.26,.2).translate(.28,-1.5,0)]);
  const hs=mergeGeometries([new T.BoxGeometry(2,1.5,1.7).translate(0,.75,0),new T.ConeGeometry(1.7,1.2,4).rotateY(PI/4).translate(0,2.1,0)]);
  const fl=[];for(let k=0;k<n(18);k++){const p=H.place(16,90,4);if(!p)continue;const o=new T.Mesh(k%2?key:hs,gold);o.scale.setScalar(1.3+rr()*.9);o.position.set(p.x,7+rr()*9,p.z);P.add(o);SPIN.push([o,.5+rr()*.5]);fl.push(p.x,o.position.y+2,p.z)}H.glow(fl,0xffc040,9,.5);
  // hero: giant floating house with a key, centre of the loop
  const hero=new T.Group();const hb=new T.Mesh(hs,std({color:0xffd24a,metalness:.6,roughness:.2,emissive:0xffa000,emissiveIntensity:1.4}));hb.scale.setScalar(9);const kk=new T.Mesh(key,gold);kk.scale.setScalar(4);kk.position.set(22,10,0);kk.rotation.z=.5;const ring=new T.Mesh(new T.TorusGeometry(24,.35,8,64),std({color:0xfff0c0,emissive:0xffc860,emissiveIntensity:2.4}));ring.rotation.x=PI/2;ring.position.y=14;hero.add(hb,kk,ring);hero.position.set(0,26,0);P.add(hero);
  upd.push((dt,t)=>{if(RM)return;hero.rotation.y+=dt*.35;hero.position.y=26+Math.sin(t*.8)*1.8;kk.rotation.y+=dt*1.2})}
 // --- wow 1: "VENDU" gantry over the road (>= 8 m clearance)
 {let gi=-1;for(let i=Math.round(NP*.08);i<NP-20;i+=3){if(!H.nearScr(SPp[i].x,SPp[i].z,45)&&!H.nearScr(SPp[(i+12)%NP].x,SPp[(i+12)%NP].z,45)&&!H.nearScr(SPp[(i+24)%NP].x,SPp[(i+24)%NP].z,40)){gi=i;break}}
  if(gi>=0){const p=SPp[gi],s=SDp[gi],g=new T.Group();g.position.set(p.x,0,p.z);g.rotation.y=Math.atan2(-s.z,s.x);const xx=W+2.2,met=Mt(0x39404c,{metalness:.5,roughness:.5});
   for(const sx of[-1,1]){const a=new T.Mesh(new T.BoxGeometry(.7,10,.7),met);a.position.set(sx*xx,5,0);a.castShadow=true;g.add(a)}
   const bm=new T.Mesh(new T.BoxGeometry(2*xx+1,.7,.9),met);bm.position.set(0,9.6,0);g.add(bm);
   const vt=tex(1024,256,(x,w,h)=>{x.fillStyle='#d4163c';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.18)';for(let k=-4;k<12;k++){x.save();x.translate(k*110,0);x.transform(1,0,-.5,1,0,0);x.fillRect(0,0,50,h);x.restore()}x.fillStyle='#fff';x.fillRect(0,0,w,14);x.fillRect(0,h-14,w,14);x.font='800 190px "Saira Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('VENDU !',w/2,h/2+6)});
   const vm=std({map:vt,emissiveMap:vt,emissive:0xffffff,emissiveIntensity:.35,roughness:.6});
   for(const f of[0,1]){const pl=new T.Mesh(new T.PlaneGeometry(2*xx+1,(2*xx+1)/4),vm);pl.position.set(0,9.95+(2*xx+1)/8,f?-.5:.5);pl.rotation.y=f?PI:0;g.add(pl)}
   const key=mergeGeometries([new T.TorusGeometry(.65,.2,10,20).translate(0,1.6,0),new T.CylinderGeometry(.16,.16,2.6,8).translate(0,-.1,0),new T.BoxGeometry(.7,.28,.2).translate(.38,-1,0),new T.BoxGeometry(.5,.26,.2).translate(.28,-1.5,0)]);
   const km=new T.Mesh(key,std({color:0xffc83a,metalness:.7,roughness:.25,emissive:0xff9a00,emissiveIntensity:1.1}));km.scale.setScalar(1.6);km.position.set(0,6.2,0);km.rotation.z=PI;g.add(km);
   P.add(g);H.occ.push({x:p.x,z:p.z,r:10});
   // keep the key well above the rider: raise it so its lowest point clears 7.5 m
   km.position.y=10.4;km.scale.setScalar(1.3);upd.push((dt,t)=>{if(!RM)km.rotation.y+=dt*1.1})}}
 // --- wow 2: hot-air-balloon house drifting over the suburb
 {const bt=tex(512,256,(x,w,h)=>{const c=['#e11d48','#fff3dc','#f2b632','#2a6fdb'];for(let i=0;i<16;i++){x.fillStyle=c[i%4];x.fillRect(i*w/16,0,w/16+1,h)}});
  const mk=(px,pz,y0,sc)=>{const g=new T.Group(),env=new T.Mesh(new T.SphereGeometry(7,24,16).scale(1,1.2,1),std({map:bt,roughness:.6,emissive:0x331100,emissiveIntensity:.35}));env.position.y=9;g.add(env);
   const hb=new T.Mesh(new T.BoxGeometry(3.2,2.2,2.8).translate(0,1.1,0),std({color:0xf6e4c2,roughness:.8})),rf=new T.Mesh(new T.ConeGeometry(2.6,1.6,4).rotateY(PI/4).translate(0,3,0),std({color:0xc5522c,roughness:.7}));
   const win=new T.Mesh(new T.BoxGeometry(.8,.7,.1),new T.MeshBasicMaterial({color:new T.Color(3,2.2,1)}));win.position.set(0,1.3,1.42);g.add(hb,rf,win);
   const rp=[];for(const a of[[-1.4,-1.2],[1.4,-1.2],[1.4,1.2],[-1.4,1.2]])rp.push(H.bar(V(a[0],2.2,a[1]),V(a[0]*3.2,7.6,a[1]*3.2),.06));g.add(new T.Mesh(mergeGeometries(rp),Mt(0x5b4636)));
   g.position.set(px,y0,pz);g.scale.setScalar(sc);P.add(g);const ph=rr()*6;upd.push((dt,t)=>{if(RM)return;g.position.y=y0+Math.sin(t*.5+ph)*1.4;g.rotation.y=Math.sin(t*.2+ph)*.4})};
  let c=0;for(let k=0;k<(MOB?1:2);k++){const p=H.place(40,75,14);if(p){mk(p.x,p.z,26+k*6,1.2+k*.3);c++}}}
 // --- skyline backdrop
 {const mat=H.win2(16,16,8,16,{seed:11,lit:.3,wall:'#3b4a6b',glass:'#566b93',glass2:'#8aa2c8',frame:'#2e3a56',warm:'#ffcf8a',m:{emissiveIntensity:1.3,metalness:.25}});
  const vs=[[26,160,26],[20,110,20],[34,200,30],[24,80,24],[30,130,22],[18,240,18]],it=vs.map(()=>[]),tips=[];
  for(let k=0;k<n(120);k++){const a=rr()*PI*2,r=430+rr()*480,vi=(rr()*vs.length)|0;it[vi].push({x:Math.cos(a)*r,z:Math.sin(a)*r,ry:rr()*PI,c:pick([0x9aa7c4,0xc4a8b8,0x8a97b8,0xb0b4c8]),s:.8+rr()*.6});if(vi===5||vi===2)tips.push(Math.cos(a)*r,vs[vi][1]*(.8+rr()*.0)+3,Math.sin(a)*r)}
  vs.forEach(([w,h,d],i)=>{const m=H.mk(H.boxUV(w,h,d,25.6,57.6),mat,it[i],false)});H.glow(tips,0xff3030,22,.9)}
 // --- birds
 {const N=n(14),g=new T.BufferGeometry(),pos=new Float32Array(N*3);g.setAttribute('position',new T.BufferAttribute(pos,3));const pt=new T.Points(g,new T.PointsMaterial({color:0x1a1a2a,size:1.6,sizeAttenuation:true}));pt.frustumCulled=false;P.add(pt);
  upd.push((dt,t)=>{for(let k=0;k<N;k++){const a=t*.05+k*.3,r=70+k%4*28;pos[k*3]=Math.cos(a)*r+Math.sin(t+k)*3;pos[k*3+1]=40+k%5*6+Math.sin(t*2+k)*1.2;pos[k*3+2]=Math.sin(a)*r}g.attributes.position.needsUpdate=true})}
}
// ---- shared helpers (duplicated per env file) ----
function mkH(ctx){const {T,P,rr,SPp,SDp,NP,W,far,scrPos,PI,tex,puffT,mergeGeometries}=ctx;const H={occ:[]},PB=mkPBR(T,ctx);
 H.nearScr=(x,z,d)=>{for(const q of scrPos)if((q.x-x)**2+(q.z-z)**2<d*d)return true;return false};
 H.free=(x,z,rad,m)=>{if(!far(x,z,m))return false;for(const q of H.occ){const d=rad+q.r;if((q.x-x)**2+(q.z-z)**2<d*d)return false}H.occ.push({x,z,r:rad});return true};
 H.place=(m0,m1,rad,tries=50)=>{for(let t=0;t<tries;t++){const i=(rr()*NP)|0,s=rr()<.5?-1:1,o=m0+rr()*(m1-m0),x=SPp[i].x+SDp[i].x*s*o,z=SPp[i].z+SDp[i].z*s*o;if(!H.free(x,z,rad,Math.max(m0*.8,W+rad+1)))continue;return{x,z,i,s,o,ry:Math.atan2(-s*SDp[i].x,-s*SDp[i].z)}}return null};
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
