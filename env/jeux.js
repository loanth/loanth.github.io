// GestJeux: retro arcade / synthwave night. Giant cabinets, pixel sprites, tetrominoes, dice, wire mountains, striped sun.
export const theme={top:0x05020f,bot:0x5a1478,fog:0x1a0830,fn:80,ff:620};
export default function build(ctx){
const {T,P,th,rr,spot,I,Mt,SHw,tex,puffT,PI,V,W,NP,SPp,SDp,upd,RM,MOB,mergeGeometries,scrPos,far,gnd}=ctx;
const mgeo=a=>mergeGeometries(a.map(g=>g.index?g.toNonIndexed():g));
const M=MOB?.5:1,N=k=>Math.max(1,Math.round(k*M)),TAU=PI*2;
const bas=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c,fog:false},o));
const hdr=(r,g,b)=>new T.Color(r,g,b);
const em=(c,i,o)=>Mt(0x07040f,Object.assign({emissive:c,emissiveIntensity:i,roughness:.5},o));
const CY=0x22e5ff,MG=0xff2bd6,YL=0xffe14a,GR=0x3dff8a;
const nrp=(x,z)=>{let b=0,bd=1e12;for(let i=0;i<NP;i+=4){const p=SPp[i],d=(p.x-x)**2+(p.z-z)**2;if(d<bd){bd=d;b=i}}return SPp[b]};
const faceRoad=(x,z)=>{const q=nrp(x,z);return Math.atan2(q.x-x,q.z-z)};
const sp=(a,b,mind,sd=32)=>{for(let t=0;t<25;t++){const p=spot(a,b,mind);if(p&&scrPos.every(q=>(q.x-p.x)**2+(q.z-p.z)**2>sd*sd))return p}return null};
const taken=[];
const along=(k,n,m0,m1,rad,sd=32)=>{for(let t=0;t<30;t++){const i=(Math.round(k/n*NP)+((t*5)%13)-6+NP)%NP,sg=(k+((t>>3)&1))%2?1:-1,o=m0+(m1-m0)*((t*.381+k*.17)%1),x=SPp[i].x+SDp[i].x*sg*o,z=SPp[i].z+SDp[i].z*sg*o;
 if(!far(x,z,Math.max(m0*.8,W+rad)))continue;if(scrPos.some(q=>(q.x-x)**2+(q.z-z)**2<sd*sd))continue;if(taken.some(q=>(q.x-x)**2+(q.z-z)**2<(rad+q.r)**2))continue;taken.push({x,z,r:rad});return{x,z}}return null};
const noSh=m=>{m.castShadow=m.receiveShadow=false;return m};
const glow=(c,s,x,y,z,op=1)=>{const m=new T.Sprite(new T.SpriteMaterial({map:puffT,color:c,blending:T.AdditiveBlending,depthWrite:false,fog:false,transparent:true,opacity:op}));m.scale.setScalar(s);m.position.set(x,y,z);P.add(m);return m};
// instanced props that share transforms and are animated (bob / spin / fall)
const FL=(parts,list,fn)=>{const ims=parts.map(([g,m])=>{const im=new T.InstancedMesh(g,m,list.length);im.castShadow=im.receiveShadow=false;im.frustumCulled=false;P.add(im);return im});const o=new T.Object3D();
 const set=(t,d)=>{for(let k=0;k<list.length;k++){const q=list[k];fn(q,t,d);o.position.set(q.x,q.y,q.z);o.rotation.set(q.rx||0,q.ry||0,q.rz||0);o.scale.setScalar(q.s);o.updateMatrix();for(const im of ims)im.setMatrixAt(k,o.matrix)}for(const im of ims)im.instanceMatrix.needsUpdate=true};
 set(0,0);let lt=-1;upd.push((dt,t)=>{if(RM||t-lt<.05)return;set(t,lt<0?0:Math.min(.3,t-lt));lt=t});return ims};
const tint=(ims,list,fn)=>{const c=new T.Color();ims.forEach(im=>{for(let k=0;k<list.length;k++)im.setColorAt(k,fn(c,k))})};
const PB=mkPBR(T,ctx),TLd=new T.TextureLoader(),ANIs=ctx.ANI||4;
const LT=(u,rep,srgb)=>{const t=TLd.load(u);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=ANIs;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
// bevelled box: vertices pushed onto a rounded shell (r = bevel radius)
const rbox=(w,h,d,r,s=2)=>{const g=new T.BoxGeometry(w,h,d,s,s,s),p=g.attributes.position,n=g.attributes.normal,hx=w/2-r,hy=h/2-r,hz=d/2-r,cl=(v,m)=>Math.max(-m,Math.min(m,v));
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ix=cl(x,hx),iy=cl(y,hy),iz=cl(z,hz);let dx=x-ix,dy=y-iy,dz=z-iz;const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;p.setXYZ(i,ix+dx*r,iy+dy*r,iz+dz*r);n.setXYZ(i,dx,dy,dz)}return g};
// emissive follows the instance colour (neon tint per instance)
const tintEm=m=>{m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n#ifdef USE_COLOR\ntotalEmissiveRadiance*=vColor;\n#endif')};return m};
const aoT=tex(128,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.55,'rgba(0,0,0,.4)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
const AOm=new T.MeshBasicMaterial({map:aoT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const ao=(list)=>{if(!list.length)return;const m=I(new T.PlaneGeometry(2,2).rotateX(-PI/2),AOm,list.length,(o,k)=>{const q=list[k];o.position.set(q.x,.07,q.z);o.rotation.set(0,q.ry||0,0);o.scale.set(q.rx,1,q.rz||q.rx)});m.castShadow=m.receiveShadow=false;return m};
const PLm=new T.MeshBasicMaterial({map:puffT,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
const pools=(list)=>{if(!list.length)return;const m=I(new T.PlaneGeometry(2,2).rotateX(-PI/2),PLm,list.length,(o,k)=>{const q=list[k];o.position.set(q.x,.09,q.z);o.rotation.set(0,0,0);o.scale.set(q.r,1,q.r)});m.castShadow=m.receiveShadow=false;const c=new T.Color();list.forEach((q,k)=>m.setColorAt(k,c.set(q.c)));return m};
const neonPal=[[.2,1,1.3],[1.6,.2,1.3],[1.6,1.4,.3],[.3,1.5,.6],[1.6,.5,.2],[.7,.5,1.6]];

// ---------- wet asphalt plaza with a glowing grid (replaces the flat canvas ground) ----------
{const old=gnd.material,gt=LT('assets/asphalt_02_diffuse.webp',[520,520],1),gn=LT('assets/asphalt_02_nor_gl.webp',[520,520]),gr=LT('assets/asphalt_02_rough.webp',[520,520]);
 const ge=tex(256,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.fillStyle='#1d9cf0';x.fillRect(0,0,w,3);x.fillRect(0,0,3,h);x.fillStyle='#a020c8';x.fillRect(w/2-1,0,2,h);x.fillRect(0,h/2-1,w,2)});ge.wrapS=ge.wrapT=T.RepeatWrapping;ge.repeat.set(140,140);ge.anisotropy=ANIs;
 gnd.material=new T.MeshStandardMaterial({map:gt,normalMap:gn,roughnessMap:gr,roughness:.8,color:0x3a3a62,metalness:.15,envMapIntensity:.8,emissive:0xffffff,emissiveMap:ge,emissiveIntensity:.5,normalScale:new T.Vector2(1.3,1.3)});
 old.map&&old.map.dispose();old.dispose()}

// ---------- far backdrop: striped sun, haze, wire mountains, wire city ----------
{const st=tex(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fff27a');g.addColorStop(.45,'#ff9a3c');g.addColorStop(.75,'#ff2a8a');g.addColorStop(1,'#a020f0');x.fillStyle=g;x.beginPath();x.arc(w/2,h/2,w/2-2,0,7);x.fill();x.globalCompositeOperation='destination-out';let y=h*.5;for(let i=0;i<9;i++){const t=3+i*3.2;x.fillRect(0,y+i*h*.052,w,t)}});
 const sun=new T.Mesh(new T.PlaneGeometry(1,1),bas(hdr(1.7,1.5,1.5),{map:st,transparent:true,depthWrite:false})); const suns=[];[[.55,540],[.55+2.1,430],[.55+4.2,430]].forEach(([a,sz],k)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),bas(hdr(1.35,1.2,1.2),{map:st,transparent:true,depthWrite:false}));m.scale.setScalar(sz);m.renderOrder=1;m.frustumCulled=false;P.add(m);const gl=glow(hdr(1,.15,.8),sz*2.6,0,0,0,.35);suns.push([m,gl,a,sz])});
 upd.push((dt,t,b,cam)=>{for(const[m,gl,a,sz]of suns){const dx=Math.cos(a),dz=Math.sin(a);m.position.set(cam.position.x+dx*1000,sz*.5+45,cam.position.z+dz*1000);m.rotation.y=Math.atan2(-dx,-dz);gl.position.set(cam.position.x+dx*985,m.position.y,cam.position.z+dz*985)}});
 // horizon haze band
 const hz=tex(4,128,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,'rgba(255,60,200,.95)');g.addColorStop(.25,'rgba(190,40,230,.45)');g.addColorStop(1,'rgba(60,0,120,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
 P.add(noSh(new T.Mesh(new T.CylinderGeometry(1150,1150,260,48,1,true),bas(0xffffff,{map:hz,side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))).translateY(125));
 // wire mountains (dark fill + glowing grid lines)
 const ring=(r,hmax,cols,rows,col,seed)=>{const pos=[],idx=[],lin=[];const hh=[];for(let i=0;i<cols;i++)hh.push(.25+.75*Math.pow(rr(),1.3));for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const k=i%cols,a=k/cols*TAU,ps=j===0?0:1,rad=r+(j)*(hmax*.18);const h=hh[k]*hmax*(1-j/rows)*(j===0?1:1);pos.push(Math.cos(a)*rad,h*(j===rows?0:1),Math.sin(a)*rad)}
  // peaks are in row 0 (high) and falling rows go outward/down: reorder so row0 = peak
  const stride=cols+1;for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=j*stride+i,b=a+1,c=a+stride,d=c+1;idx.push(a,c,b,b,c,d);lin.push(a,b,a,c)}for(let i=0;i<cols;i++)lin.push(rows*stride+i,rows*stride+i+1);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);const fill=new T.Mesh(g,bas(0x0a0418,{polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}));
  const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(pos,3));lg.setIndex(lin);const ls=new T.LineSegments(lg,new T.LineBasicMaterial({color:col,fog:false}));P.add(noSh(fill),ls);fill.frustumCulled=ls.frustumCulled=false};
 ring(760,120,N(90),3,hdr(.3,1.6,2),1);ring(900,200,N(70),4,hdr(2,.3,1.8),2);
 // wireframe far city
 {const gs=[],c=new T.Matrix4();for(let k=0;k<N(70);k++){const a=rr()*TAU,r=640+rr()*120,w=14+rr()*30,h=30+rr()*110,g=new T.BoxGeometry(w,h,w*(.6+rr()*.6));g.rotateY(rr()*3);g.translate(Math.cos(a)*r,h/2,Math.sin(a)*r);gs.push(g)}
  const mg=mgeo(gs);P.add(noSh(new T.Mesh(mg,bas(0x0b0520,{polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}))));const ln=new T.LineSegments(new T.EdgesGeometry(mg,20),new T.LineBasicMaterial({color:hdr(1.9,.4,1.8),fog:false}));P.add(ln);ln.frustumCulled=false}}

// ---------- pixel textures for the cabinets ----------
const sc=(fn)=>tex(256,224,(x,w,h)=>{x.fillStyle='#04020a';x.fillRect(0,0,w,h);fn(x,w,h);x.fillStyle='rgba(0,0,0,.28)';for(let y=0;y<h;y+=3)x.fillRect(0,y,w,1)});
const sprRects=(x,rows,px,py,s,col)=>{x.fillStyle=col;rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')x.fillRect(px+i*s,py+j*s,s,s)}))};
const JELLY=['....#....','....#....','.#######.','##.###.##','#########','#########','.#######.','..#...#..'],SHIP=['...#...','..###..','..###..','.#####.','.#.#.#.','#######','##.#.##','#..#..#'],HEART=['.###.###.','#########','#########','#########','.#######.','..#####..','...###...','....#....'];
const txt=(x,s,px,py,sz,col)=>{x.fillStyle=col;x.font='bold '+sz+'px monospace';x.fillText(s,px,py)};
const screens=[
 sc((x,w,h)=>{x.strokeStyle='#22e5ff';x.lineWidth=3;x.strokeRect(70,16,116,196);const cs=['#ff2bd6','#22e5ff','#ffe14a','#3dff8a','#ff7a2a','#8a6bff'];for(let r=0;r<9;r++)for(let c=0;c<10;c++){const y=h-24-r*0+(-r*0);if(r<5&&rr()<.8-r*.08){x.fillStyle=cs[(rr()*6)|0];x.fillRect(72+c*11.4,200-r*19,10,18)}}x.fillStyle='#ffe14a';x.fillRect(110,40,11,18);x.fillRect(110,58,11,18);x.fillRect(121,58,11,18);x.fillRect(110,76,11,18);txt(x,'SCORE',8,24,14,'#fff');txt(x,'004200',8,42,14,'#ffe14a');txt(x,'NEXT',200,24,12,'#fff')}),
 sc((x,w,h)=>{x.strokeStyle='#3dff8a';x.lineWidth=3;x.strokeRect(10,22,236,190);x.fillStyle='#3dff8a';for(let i=0;i<14;i++)x.fillRect(40+i*10,120,9,9);for(let i=0;i<8;i++)x.fillRect(170,120-i*10,9,9);for(let i=0;i<6;i++)x.fillRect(170+i*10,50,9,9);x.fillStyle='#ff2a4a';x.fillRect(80,150,10,10);txt(x,'SNAKE 07',10,16,14,'#fff')}),
 sc((x,w,h)=>{for(let i=0;i<50;i++){x.fillStyle='rgba(255,255,255,.7)';x.fillRect(rr()*w,rr()*h,2,2)}for(let r=0;r<3;r++)for(let c=0;c<6;c++)sprRects(x,JELLY,22+c*38,24+r*26,2.6,['#ff2bd6','#22e5ff','#ffe14a'][r]);sprRects(x,SHIP,118,176,5,'#3dff8a');x.fillStyle='#fff';x.fillRect(135,120,3,16);x.fillRect(60,100,3,14);for(let i=0;i<3;i++)sprRects(x,HEART,8+i*18,206,1.8,'#ff2a4a');txt(x,'HI 99999',150,14,12,'#ffe14a')}),
 sc((x,w,h)=>{x.fillStyle='#22e5ff';x.fillRect(16,70,8,70);x.fillStyle='#ff2bd6';x.fillRect(232,110,8,70);x.fillStyle='#fff';x.fillRect(150,100,9,9);for(let y=10;y<h;y+=16){x.fillStyle='rgba(255,255,255,.5)';x.fillRect(126,y,4,9)}txt(x,'03',80,60,44,'#22e5ff');txt(x,'05',150,60,44,'#ff2bd6')})];
const marqT=['BLOCKS','SERPENT','STAR RAID','PADDLE'].map((s,i)=>tex(256,64,(x,w,h)=>{x.fillStyle='#08040f';x.fillRect(0,0,w,h);const c=['#22e5ff','#3dff8a','#ff2bd6','#ffe14a'][i];x.shadowColor=c;x.shadowBlur=14;x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.font='900 '+(s.length>7?36:44)+'px "Saira Condensed",Impact,sans-serif';x.fillText(s,w/2,h/2+2);x.fillText(s,w/2,h/2+2)}));
const tcol=[CY,GR,MG,YL];

// ---------- giant arcade cabinets ----------
{const pr=new T.Shape();[[-.9,0],[.9,0],[.9,1.1],[.5,1.22],[.46,2.5],[.52,2.52],[.52,3.15],[-.7,3.15],[-.9,2.9]].forEach(([z,y],i)=>i?pr.lineTo(z,y):pr.moveTo(z,y));
 const body=new T.ExtrudeGeometry(pr,{depth:1.9,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:2});body.rotateY(-PI/2);body.translate(.95,0,0);
 const stick=[new T.CylinderGeometry(.05,.05,.35,6).translate(-.4,1.4,.7),new T.BoxGeometry(.9,.1,.5).translate(-.4,1.18,.7)];
 const bodyG=body;
 const blkG=mgeo([...stick,new T.CylinderGeometry(.09,.09,.04,12).translate(-.4,1.2,.7),rbox(1.96,.1,.09,.03).translate(0,2.57,.53),rbox(1.96,.1,.09,.03).translate(0,1.33,.53),rbox(.1,1.34,.09,.03).translate(-.93,1.95,.53),rbox(.1,1.34,.09,.03).translate(.93,1.95,.53),rbox(.62,.8,.06,.03).translate(0,.62,.93),rbox(1.96,.08,.08,.02).translate(0,.06,.92)]);
 const trimParts=[];for(const x of[-.97,.97]){trimParts.push(new T.BoxGeometry(.04,1.15,.04).translate(x,1.95,.5));trimParts.push(new T.BoxGeometry(.05,.5,.05).translate(x,2.85,.54));trimParts.push(new T.BoxGeometry(.05,1.1,.05).translate(x,.55,.91))}
 trimParts.push(new T.BoxGeometry(1.95,.05,.05).translate(0,.2,.92));trimParts.push(new T.BoxGeometry(1.95,.05,.05).translate(0,1.2,.52));
 for(const x of[.1,.35,.6])trimParts.push(new T.CylinderGeometry(.07,.07,.05,10).translate(x,1.22,.75));
 trimParts.push(new T.SphereGeometry(.11,10,8).translate(-.4,1.62,.7));
 for(const x of[-.15,.15])trimParts.push(new T.BoxGeometry(.2,.03,.02).translate(x,.8,.965));
 const trimG=mgeo(trimParts.map(g=>g.toNonIndexed()));
 const scrG=new T.PlaneGeometry(1.72,1.12).rotateX(-.12).translate(0,1.95,.505),mqG=new T.PlaneGeometry(1.92,.6).translate(0,2.84,.535);
 const lists=[[],[],[],[]];const n=N(16);let cnt=0;
 for(let k=0;k<n;k++){const p=along(k,n,26,62,18,34);if(!p)continue;const ty=cnt%4,ry=faceRoad(p.x,p.z)+(rr()-.5)*.35;lists[ty].push({x:p.x,z:p.z,ry,s:7+rr()*3});cnt++}
 const cabPaint=(x,w,h,pass)=>{x.fillStyle=pass?'#707070':'#1d1440';x.fillRect(0,0,w,h);if(!pass){for(let k=-3;k<6;k++){x.save();x.translate(k*70,0);x.transform(1,0,-.6,1,0,0);x.fillStyle='#2b1c66';x.fillRect(0,0,30,h);x.fillStyle='#ff2bd6';x.fillRect(34,0,5,h);x.fillStyle='#22e5ff';x.fillRect(42,0,3,h);x.restore()}}PB.sp(x,w,h,pass?3000:1500,pass?.2:.08,2)};
 const cabE=PB.tx(256,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let k=-3;k<6;k++){x.save();x.translate(k*70,0);x.transform(1,0,-.6,1,0,0);x.fillStyle='#ff2bd6';x.fillRect(34,0,5,h);x.fillStyle='#22e5ff';x.fillRect(42,0,3,h);x.restore()}});cabE.repeat.set(.3,.3);
 const bM=PB.mat('jcab',256,256,cabPaint,{r:.38,rv:.25,str:2},[.3,.3],{color:0xffffff,metalness:.2,emissiveMap:cabE,emissive:0xffffff,emissiveIntensity:.9,envMapIntensity:.9});
 const blkM=Mt(0x0b0a12,{metalness:.7,roughness:.35});
 lists.forEach((l,ty)=>{if(!l.length)return;const ims=[[bodyG,bM],[blkG,blkM],[trimG,em(tcol[ty],3.2)],[scrG,bas(hdr(1.2,1.2,1.2),{map:screens[ty],fog:true})],[mqG,bas(hdr(1.25,1.25,1.25),{map:marqT[ty],fog:true})]].map(([g,m])=>I(g,m,l.length,(o,k)=>{const q=l[k];o.position.set(q.x,0,q.z);o.rotation.set(0,q.ry,0);o.scale.setScalar(q.s)}));ims.forEach(m=>m.receiveShadow=false);
  ao(l.map(q=>({x:q.x,z:q.z,ry:q.ry,rx:q.s*1.5,rz:q.s*1.7})));pools(l.map(q=>({x:q.x+Math.sin(q.ry)*q.s*1.6,z:q.z+Math.cos(q.ry)*q.s*1.6,r:q.s*2.8,c:new T.Color(tcol[ty]).multiplyScalar(.9)})));
  l.forEach(q=>{glow(hdr(.4,.35,.9),q.s*4.5,q.x,q.s*1.9,q.z,.25)})})}

// ---------- giant pixel-art sprites ----------
{const bm=(rows)=>{const gs=[];rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')gs.push(rbox(.94,.94,.94,.24,4).translate(i-r.length/2+.5,rows.length-j,0))}));return mgeo(gs)};
 const sets=[[JELLY,MG],[SHIP,CY],[HEART,0xff2a4a],[['#...#','.#.#.','#####','#.#.#','#####','.#.#.','#...#'],YL],[['..###..','.#####.','#.###.#','#######','.##.##.','.#...#.'],GR]].map(([r,c])=>({g:bm(r),m:Mt(new T.Color(c).multiplyScalar(.55),{emissive:c,emissiveIntensity:.3,roughness:.26,metalness:.05,envMapIntensity:1.3}),w:r[0].length}));
 const sprites=[];const ns=N(13);for(let k=0;k<ns;k++){const p=along(k+.5,ns,40,100,26,40);if(!p)continue;const st=sets[k%sets.length],s=2.3+rr()*1.3,g=new T.Mesh(st.g,st.m);g.scale.setScalar(s);g.position.set(p.x,10+rr()*8,p.z);g.rotation.y=faceRoad(p.x,p.z);g.userData={b:g.position.y,ph:rr()*6};P.add(g);sprites.push(g)}
 // far, huge ones on the horizon
 for(let k=0;k<5;k++){const a=k/5*TAU+.4+rr()*.3,r=520+rr()*60,st=sets[(k+2)%sets.length],g=new T.Mesh(st.g,bas(new T.Color(...[[.1,.9,1.2],[1.2,.12,1.05],[1.2,.2,.3],[1.2,1.0,.15],[.15,1.2,.45]][(k+2)%5])));g.scale.setScalar(16+rr()*8);g.position.set(Math.cos(a)*r,70+rr()*40,Math.sin(a)*r);g.rotation.y=Math.atan2(-g.position.x,-g.position.z);P.add(g);sprites.push(g);g.userData={b:g.position.y,ph:rr()*6}}
 upd.push((dt,t)=>{if(RM)return;for(const g of sprites)g.position.y=g.userData.b+Math.sin(t*1.1+g.userData.ph)*1.2;for(const s of sets)s.m.emissiveIntensity=.3+Math.sin(t*3)*.06})}

// ---------- falling tetrominoes ----------
{const shapes=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[2,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]]];
 const bt=tex(64,64,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#bbb';x.fillRect(6,6,w-12,h-12);x.fillStyle='#fff';x.fillRect(12,12,w-24,h-24);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(12,12,w-24,8)});
 const mat=tintEm(Mt(0xffffff,{map:bt,emissiveMap:bt,emissive:0xffffff,emissiveIntensity:.8,roughness:.3,metalness:0,envMapIntensity:.4}));const per=N(9);
 shapes.forEach((sh,si)=>{const g=mgeo(sh.map(([a,b])=>rbox(.94,.94,.94,.22,4).translate(a-1.5,b-.5,0)));const list=[];for(let k=0;k<per;k++){const p=sp(16,190,14,24);if(!p)continue;list.push({x:p.x,z:p.z,y:rr()*70,ry:rr()*TAU,rz:0,s:1.6+rr()*1.8,v:2+rr()*3,sp:(rr()-.5)*.8})}
  if(!list.length)return;const ims=FL([[g,mat]],list,(q,t,d)=>{q.y-=q.v*d;if(q.y<-6)q.y=70;q.ry+=q.sp*d});tint(ims,list,(c,k)=>{const q=neonPal[(si+k)%6];return c.setRGB(q[0]*.8,q[1]*.8,q[2]*.8)})})}

// ---------- floating dice, gamepads, joysticks, coins ----------
{const at=tex(384,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);const pips=[[[1,1]],[[0,0],[2,2]],[[0,0],[1,1],[2,2]],[[0,0],[2,0],[0,2],[2,2]],[[0,0],[2,0],[1,1],[0,2],[2,2]],[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]];
  pips.forEach((pp,f)=>{const ox=(f%3)*128,oy=((f/3)|0)*128;x.strokeStyle='#8a1a78';x.lineWidth=6;x.strokeRect(ox+3,oy+3,122,122);x.fillStyle='#fff';pp.forEach(([a,b])=>{x.beginPath();x.arc(ox+28+a*36,oy+28+b*36,12,0,7);x.fill()})})});
 const dg=rbox(1,1,1,.12,2);const uv=dg.attributes.uv;for(let f=0;f<6;f++)for(let v=0;v<9;v++){const i=f*9+v;uv.setXY(i,(uv.getX(i)+f%3)/3,(uv.getY(i)+((f/3)|0))/2)}
 const mkList=(n,a,b,y0,y1,s0,s1)=>{const l=[];for(let k=0;k<n;k++){const p=sp(a,b,14,26);if(p)l.push({x:p.x,z:p.z,y:y0+rr()*(y1-y0),b:0,ph:rr()*6,ry:rr()*TAU,rx:0,s:s0+rr()*(s1-s0),sp:(rr()-.5)*1.2})}l.forEach(q=>q.b=q.y);return l};
 const bob=(q,t,d)=>{q.ry+=q.sp*d;q.y=q.b+Math.sin(t*.9+q.ph)*.9};
 const dl=mkList(N(16),16,170,5,24,2.2,4.2);const dice=FL([[dg,Mt(0xffffff,{map:at,emissive:0xffffff,emissiveMap:at,emissiveIntensity:1.3,roughness:.18,metalness:.3,envMapIntensity:1.2})]],dl,(q,t,d)=>{q.ry+=q.sp*d;q.rx+=q.sp*.7*d;q.y=q.b+Math.sin(t*.9+q.ph)*.9});
 // gamepads
 const sh=new T.Shape();[[-3,1.3],[-1.6,1.7],[1.6,1.7],[3,1.3],[4.1,-.6],[4.2,-2],[3.4,-2.6],[2.5,-1.8],[1.6,-1.1],[-1.6,-1.1],[-2.5,-1.8],[-3.4,-2.6],[-4.2,-2],[-4.1,-.6]].forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));
 const padB=new T.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:true,bevelSize:.32,bevelThickness:.3,bevelSegments:4,curveSegments:6}).translate(0,0,-.45);
 const padG=mgeo([new T.BoxGeometry(1.5,.45,.3).translate(-2.3,.3,.9),new T.BoxGeometry(.45,1.5,.3).translate(-2.3,.3,.9),...[[2.3,1],[2.9,.3],[2.3,-.4],[1.7,.3]].map(([a,b])=>new T.CylinderGeometry(.28,.28,.3,10).rotateX(PI/2).translate(a,b,.9)),new T.CylinderGeometry(.45,.45,.3,12).rotateX(PI/2).translate(-1,-.5,.9),new T.CylinderGeometry(.45,.45,.3,12).rotateX(PI/2).translate(1,-.5,.9)].map(g=>g.toNonIndexed()));
 padB.rotateX(-.9);padG.rotateX(-.9);
 const pl=mkList(N(9),18,150,6,22,2.6,4);const grain=()=>PB.mat('jgrain',128,128,(x,w,h,pass)=>{x.fillStyle=pass?'#808080':'#2a2638';x.fillRect(0,0,w,h);PB.sp(x,w,h,2600,pass?.5:.18,1.6)},{r:.55,rv:.4,str:4},[2,2],{color:0xffffff,metalness:.25,envMapIntensity:.9});
 const pads=FL([[padB,grain()],[padG,em(MG,2.4)]],pl,bob);
 // joysticks
 const jb=mgeo([new T.BoxGeometry(3,.7,3).translate(0,.35,0),new T.CylinderGeometry(.2,.2,3,8).translate(0,2,0)].map(g=>g.toNonIndexed())),jg=mgeo([new T.SphereGeometry(.9,14,10).translate(0,3.6,0),new T.CylinderGeometry(.3,.3,.2,8).translate(1.1,.8,.7),new T.CylinderGeometry(.3,.3,.2,8).translate(.5,.8,1.1)].map(g=>g.toNonIndexed()));
 const jl=mkList(N(8),18,150,6,18,2.4,4);FL([[jb,grain()],[jg,em(0xff2a4a,2.4)]],jl,bob);
 // coins
 const cg=new T.CylinderGeometry(1,1,.22,22).rotateX(PI/2),cr=new T.TorusGeometry(.88,.07,6,22);const kl=mkList(N(22),14,190,3,16,1.3,2.4);
 FL([[cg,em(0xffc22a,.8,{metalness:.9,roughness:.28,envMapIntensity:1.4})],[cr,em(0xfff2a0,2.2)]],kl,(q,t,d)=>{q.ry+=1.8*d;q.y=q.b+Math.sin(t*1.2+q.ph)*.7})}

// ---------- neon arches over the road ----------
{const si=scrPos.map(q=>{let b=0,bd=1e12;for(let i=0;i<NP;i++){const p=SPp[i],d=(p.x-q.x)**2+(p.z-q.z)**2;if(d<bd){bd=d;b=i}}return b});
 const near=i=>si.some(s=>{const d=Math.abs(i-s);return Math.min(d,NP-d)<32});
 const hw=W+1.4,cy=(r,h,x,y,z,rz)=>{const g=new T.CylinderGeometry(r,r,h,8);if(rz)g.rotateZ(PI/2);return g.translate(x,y,z)};
 const dark=mgeo([cy(.42,9,-hw,4.5,0),cy(.42,9,hw,4.5,0),cy(.38,2*hw,0,9.1,0,1),cy(.15,2*hw,0,8.3,-.2,1),rbox(1.5,.5,1.5,.12).translate(-hw,.25,0),rbox(1.5,.5,1.5,.12).translate(hw,.25,0),rbox(1.1,1.2,1.1,.15).translate(-hw,9.5,0),rbox(1.1,1.2,1.1,.15).translate(hw,9.5,0)]);
 const neon=mgeo([cy(.09,9,-hw,4.5,.5),cy(.09,9,hw,4.5,.5),cy(.1,2*hw,0,9.55,.5,1),cy(.1,2*hw,0,8.6,.5,1)]);
 const L=[[],[]];for(let k=0;k<9;k++){const i=Math.round(k/9*NP)%NP+7;if(near(i))continue;const s=SDp[i],p=SPp[i];L[k%2].push({x:p.x,z:p.z,ry:Math.atan2(-s.z,s.x),s:1})}
 L.forEach((l,ty)=>{if(!l.length)return;[[dark,Mt(0x1a1626,{metalness:.8,roughness:.38,envMapIntensity:.9})],[neon,em(ty?MG:CY,3)]].forEach(([g,m])=>I(g,m,l.length,(o,k)=>{const q=l[k];o.position.set(q.x,0,q.z);o.rotation.set(0,q.ry,0)}));ao(l.flatMap(q=>[{x:q.x+Math.cos(q.ry)*-hw,z:q.z-Math.sin(q.ry)*-hw,rx:3},{x:q.x+Math.cos(q.ry)*hw,z:q.z-Math.sin(q.ry)*hw,rx:3}]))})}

// ---------- big blinking signs ----------
{const mkS=(s,c)=>tex(512,128,(x,w,h)=>{x.fillStyle='#07030f';x.fillRect(0,0,w,h);x.strokeStyle=c;x.lineWidth=6;x.strokeRect(6,6,w-12,h-12);x.shadowColor=c;x.shadowBlur=18;x.fillStyle=c;x.font='900 64px "Saira Condensed",Impact,monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,h/2+4)});
 const signs=[];[['INSERT COIN','#ffe14a'],['PLAYER 1 READY','#22e5ff'],['HI-SCORE 99999','#ff2bd6']].forEach(([s,c],k)=>{const p=sp(150,260,120,60);if(!p)return;const m=bas(0xffffff,{map:mkS(s,c),fog:true}),mesh=new T.Mesh(new T.PlaneGeometry(60,15),m);mesh.position.set(p.x,40+k*8,p.z);mesh.rotation.y=faceRoad(p.x,p.z);P.add(mesh);signs.push(m);{const g=new T.Group(),sm=Mt(0x16121f,{metalness:.8,roughness:.4});g.position.set(p.x,0,p.z);g.rotation.y=mesh.rotation.y;const cy=mesh.position.y;[[62,.7,0,cy+7.9],[62,.7,0,cy-7.9]].forEach(([w,h,x,y])=>{const b=new T.Mesh(rbox(w,h,1.4,.2),sm);b.position.set(x,y,-.7);g.add(b)});[-30.6,30.6].forEach(x=>{const b=new T.Mesh(rbox(.9,16.4,1.4,.2),sm);b.position.set(x,cy,-.7);g.add(b)});const back=new T.Mesh(new T.BoxGeometry(60,15,1),sm);back.position.set(0,cy,-.6);g.add(back);[-24,24].forEach(x=>{const c=new T.Mesh(new T.CylinderGeometry(.7,.9,cy-8,8),sm);c.position.set(x,(cy-8)/2,-1.2);g.add(c);const f=new T.Mesh(rbox(3.4,.6,3.4,.15),sm);f.position.set(x,.3,-1.2);g.add(f)});P.add(g)}glow(new T.Color(c),90,p.x,mesh.position.y,p.z,.45)});
 upd.push((dt,t)=>{signs.forEach((m,k)=>m.color.setScalar(((Math.floor(t*(1.5+k*.4)))%4===3)?.2:1.35))})}

// ---------- sparkles ----------
{const n=N(450),pos=new Float32Array(n*3),col=new Float32Array(n*3),vy=new Float32Array(n),c=new T.Color();for(let k=0;k<n;k++){const a=rr()*TAU,r=Math.sqrt(rr())*380;pos.set([Math.cos(a)*r,rr()*50,Math.sin(a)*r],k*3);const q=neonPal[k%6];col.set([q[0]/1.6,q[1]/1.6,q[2]/1.6],k*3);vy[k]=.6+rr()*1.8}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));const pt=new T.Points(g,new T.PointsMaterial({map:puffT,vertexColors:true,size:2,transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}));pt.frustumCulled=false;P.add(pt);
 upd.push(dt=>{if(RM)return;for(let k=0;k<n;k++){let y=pos[k*3+1]+vy[k]*dt;if(y>50)y=0;pos[k*3+1]=y}g.attributes.position.needsUpdate=true})}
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
