// Wonders: the NEW seven wonders of the world, a dusk "world tour" around the loop
// (Great Wall, Christ the Redeemer, Colosseum, Petra, Machu Picchu, Chichen Itza, Taj Mahal),
// a golden key gate, glowing keys over each wonder and a giant spinning Earth globe with pins.
export const theme={fn:240,ff:1300,fog:0xb8688a,top:0x1c0e44,bot:0xf08a54,gr:['#3e5c48','#2e4a3a',0],road:0x3c3446};
export default function build(ctx){const {T,P,th,rr,spot,at2,I,Mt,lathe,SPIN,SHw,tex,puffT,PI,V,W,NP,SPp,SDp,upd,far,scrPos,RM,MOB,mergeGeometries,UP}=ctx;
 const add=o=>{P.add(o);return o},MB=(g,m)=>new T.Mesh(g,m),H=MOB?.5:1,C=(r,g,b)=>new T.Color(r,g,b);
 const bx=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
 const cyl=(r1,r2,h,x,y,z,s=12)=>new T.CylinderGeometry(r2,r1,h,s).translate(x,y+h/2,z);
 const hot=C(3.2,1.7,.5),gold=Mt(0xe0b050,{roughness:.3,metalness:.9,emissive:0x5a3a08,emissiveIntensity:.8});
 const PB=mkPBR(T,ctx),TLd=new T.TextureLoader(),ANIs=ctx.ANI||4;
 const LT=(u,rep,srgb)=>{const t=TLd.load(u);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=ANIs;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 const PH=(n,rep,m,ns)=>new T.MeshStandardMaterial(Object.assign({map:LT('assets/ph/'+n+'_diff.webp',rep,1),normalMap:LT('assets/ph/'+n+'_nor_gl.webp',rep),roughnessMap:LT('assets/ph/'+n+'_rough.webp',rep),roughness:1,normalScale:new T.Vector2(ns||1,ns||1),envMapIntensity:.7},m||{}));
 const RKM=(rep,col,m)=>new T.MeshStandardMaterial(Object.assign({map:LT('assets/rock_face_diffuse.webp',rep,1),normalMap:LT('assets/rock_face_nor_gl.webp',rep),color:col,roughness:.95,envMapIntensity:.5},m||{}));
 const GRM=(rep,col,m)=>new T.MeshStandardMaterial(Object.assign({map:LT('assets/aerial_grass_rock_diffuse.webp',rep,1),normalMap:LT('assets/aerial_grass_rock_nor_gl.webp',rep),color:col,roughness:.95,envMapIntensity:.5},m||{}));
 const stone=(a,b,rep=[4,4],col=0xe0c08a)=>PH('sandstone_blocks_05',rep,{color:col});
 // box with metric UVs (s metres per texture tile)
 const bxu=(w,h,d,x,y,z,s=12)=>{const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,dm=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let k=0;k<4;k++){const q=f*4+k;u.setXY(q,u.getX(q)*dm[f][0]/s+x*.013,u.getY(q)*dm[f][1]/s+y*.007)}return g.translate(x,y,z)};
 const hsh=(x,y,z)=>{const v=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453;return v-Math.floor(v)};
 const rag=(g,a)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);p.setXYZ(i,x+(hsh(x,y,z)-.5)*a,y+(hsh(z,x,y)-.5)*a*.6,z+(hsh(y,z,x)-.5)*a)}g.computeVertexNormals();return g};
 const foliage=(rep,m)=>PB.mat('wfoli',256,256,(x,w,h,pass)=>{if(!pass){x.fillStyle='#e8e8e8';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${.05+Math.random()*.16})`;const r=2+Math.random()*7;x.beginPath();x.arc(Math.random()*w,Math.random()*h,r,0,7);x.fill()}}else{for(let i=0;i<1100;i++){const v=Math.random();x.fillStyle=`rgba(${v>.5?'255,255,255':'0,0,0'},${.15+Math.random()*.3})`;const r=1.5+Math.random()*5;x.beginPath();x.arc(Math.random()*w,Math.random()*h,r,0,7);x.fill()}}},{r:.85,rv:.2,str:3},rep,m);
 const WS=[];
 const site=(u,side,d,rad)=>{const i=((u*NP)|0)%NP,p=SPp[i],l=Math.hypot(p.x,p.z)||1,nx=p.x/l,nz=p.z/l;let D=side>0?d:Math.min(d,l-80),x,z;for(let t=0;t<9;t++){x=p.x+nx*side*D;z=p.z+nz*side*D;if(far(x,z,D*.8))break;D+=side>0?14:-6}
  const s={x,z,rx:p.x,rz:p.z,tx:SDp[i].x,tz:SDp[i].z,nx:nx*side,nz:nz*side,rad};WS.push(s);return s};
 const face=(g,s)=>{g.position.set(s.x,0,s.z);g.rotation.y=Math.atan2(s.rx-s.x,s.rz-s.z);add(g)};
 const S1=site(.04,1,250,150),S2=site(.17,1,170,120),S3=site(.31,-1,100,70),S4=site(.45,1,160,90),S5=site(.59,1,175,95),S6=site(.73,1,170,100),S7=site(.87,-1,105,60);
 // instanced child helper (local coordinates inside a group)
 const ins=(par,geo,mat,items,fn,col)=>{const m=new T.InstancedMesh(geo,mat,items.length),o=new T.Object3D(),c=new T.Color();items.forEach((it,k)=>{o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.set(1,1,1);fn(o,it,k);o.updateMatrix();m.setMatrixAt(k,o.matrix);if(col)m.setColorAt(k,col(c,it,k))});m.castShadow=false;par.add(m);return m};
 // ---------- biome patches (soft coloured ground under each wonder) ----------
 {const gT=LT('assets/aerial_grass_rock_diffuse.webp',[1,1],1),gN=LT('assets/aerial_grass_rock_nor_gl.webp',[1,1]);const at=tex(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,10,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.55,'#fff');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,w,h)});at.channel=1;
  const patch=(s,r0,col,ox=0,oz=0)=>{const x=s.x+ox,z=s.z+oz;let dm=1e9;for(let i=0;i<NP;i+=3)dm=Math.min(dm,Math.hypot(SPp[i].x-x,SPp[i].z-z));const r=Math.min(r0,dm-W-10);if(r<20)return;
   const cg=new T.CircleGeometry(r,40),cu=cg.attributes.uv;cg.setAttribute('uv1',cu.clone());for(let q=0;q<cu.count;q++)cu.setXY(q,cu.getX(q)*r/7,cu.getY(q)*r/7);const m=MB(cg,new T.MeshStandardMaterial({map:gT,normalMap:gN,color:new T.Color(col).multiplyScalar(1.6),roughness:1,alphaMap:at,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.rotation.x=-PI/2;m.position.set(x,.1,z);m.receiveShadow=true;add(m)};
  patch(S1,200,0x5f7f3e);patch(S2,130,0x2b6a40);patch(S3,66,0x9a8658);patch(S4,110,0xc4864f);patch(S5,110,0x4f8c44);patch(S6,120,0x2d5a32);patch(S7,70,0x5a8a58);patch(S7,40,0xd8c8a0,0,0)}
 // ---------- sky: stars, sun, horizon glow ----------
 {const N=MOB?250:650,pos=[];for(let i=0;i<N;i++){const a=rr()*PI*2,e=.12+Math.pow(rr(),.7)*1.4,r=1380;pos.push(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));const st=new T.Points(g,new T.PointsMaterial({color:C(1.6,1.5,1.9),size:2.2,sizeAttenuation:false,fog:false,transparent:true,opacity:.85,depthWrite:false}));st.frustumCulled=false;add(st);
  const sd=new T.Vector3(-.75,.08,-.6).normalize().multiplyScalar(1100);const sm=MB(new T.CircleGeometry(70,48),new T.MeshBasicMaterial({color:C(3.4,1.8,.7),fog:false}));sm.position.copy(sd);sm.lookAt(0,0,0);add(sm);
  const hl=new T.Sprite(new T.SpriteMaterial({map:puffT,color:C(1.7,.7,.5),fog:false,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));hl.scale.set(1000,720,1);hl.position.copy(sd).multiplyScalar(.99);add(hl);
  for(const [a,e,c,s] of [[2.2,.5,C(.9,.3,1.5),900],[4.4,.35,C(.5,.4,1.4),800],[5.5,.6,C(1.2,.3,1),700]]){const n=new T.Sprite(new T.SpriteMaterial({map:puffT,color:c,fog:false,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false}));n.scale.set(s,s*.6,1);n.position.set(Math.cos(a)*1250,Math.sin(e)*1250*.6+250,Math.sin(a)*1250);add(n)}
  const gt=tex(4,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,140,60,0)');g.addColorStop(.35,'rgba(200,90,160,0)');g.addColorStop(.75,'rgba(255,150,90,.55)');g.addColorStop(1,'rgba(255,100,90,.3)');x.fillStyle=g;x.fillRect(0,0,w,h)});
  const ring=MB(new T.CylinderGeometry(1250,1250,520,48,1,true),new T.MeshBasicMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.BackSide,fog:false}));ring.position.y=150;add(ring)}
 // ---------- far purple mountain ranges ----------
 I(rag(new T.IcosahedronGeometry(1,2),.3),Mt(0xffffff,{roughness:1}),MOB?24:48,(o,k)=>{const a=rr()*PI*2,L=640+rr()*320,w=130+rr()*220,h=40+rr()*130;o.position.set(Math.cos(a)*L,-h*.25,Math.sin(a)*L);o.scale.set(w,h,w*(.7+rr()*.5));o.rotation.y=rr()*3});
 {const m=P.children[P.children.length-1],c=new T.Color();for(let k=0;k<m.count;k++)m.setColorAt(k,c.setHSL(.72+rr()*.06,.28,.22+rr()*.12))}
 // ---------- shared: trees & palms ----------
 const TR=[];
 const treeG=mergeGeometries([cyl(.5,.35,2.6,0,0,0,6),rag(new T.ConeGeometry(2.9,5,9,3).translate(0,4,0),.9),rag(new T.ConeGeometry(2.3,4.6,9,3).translate(0,6.4,0),.8),rag(new T.ConeGeometry(1.6,4,9,3).translate(0,8.7,0),.6)]);
 const treeM=foliage([2,2]);
 const treesIn=(g,list)=>ins(g,treeG,treeM,list,(o,t)=>{o.position.set(t[0],t[1],t[2]);o.scale.setScalar(t[3]);o.rotation.y=t[4]},(c,t,k)=>c.setHSL(.27+((k*.37)%1)*.1,.5,.18+((k*.53)%1)*.12));
 const ringList=(n,r0,r1,s0,s1,y=0)=>{const l=[];for(let k=0;k<n;k++){const a=rr()*PI*2,r=r0+rr()*(r1-r0);l.push([Math.sin(a)*r,y,Math.cos(a)*r,s0+rr()*(s1-s0),rr()*6])}return l};
 const palmG=(()=>{const tr=[];let x=0,y=0;for(let i=0;i<7;i++){const g=new T.CylinderGeometry(.34-i*.02,.42-i*.025,1.9,6).translate(0,.95,0).rotateZ(-.08-i*.012).translate(x,y,0);tr.push(g);x+=Math.sin(.1+i*.012)*1.9;y+=Math.cos(.1)*1.9}
  const lv=[];for(let i=0;i<9;i++)lv.push(new T.SphereGeometry(1,6,4).scale(3.4,.12,.85).translate(3.2,0,0).rotateZ(-.45+(i%2)*.25).rotateY(i/9*PI*2).translate(x,y,0));return[mergeGeometries(tr),mergeGeometries(lv)]})();
 const palmM=[Mt(0x6a4a2a,{roughness:.9}),new T.MeshStandardMaterial({color:0x4a8a3a,roughness:.7,side:T.DoubleSide})];
 const palmsIn=(g,list)=>{for(let i=0;i<2;i++)ins(g,palmG[i],palmM[i],list,(o,t)=>{o.position.set(t[0],0,t[2]);o.rotation.y=t[4];o.scale.setScalar(t[3]*2)})};
 // ---------- mountain helper ----------
 const dsp=(x,y,z,a)=>[x+Math.sin(y*.11+z*.05)*a,z+Math.cos(y*.09+x*.06)*a];
 const smp=pf=>new T.SplineCurve(pf.map(q=>new T.Vector2(q[0],q[1]))).getPoints(pf.length*5).map(v=>[Math.max(0,v.x),v.y]);
 const mount=(prof,seg,col,a,rep)=>{const g=lathe(smp(prof),Math.max(seg,24)),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=Math.hypot(x,z);if(r<1)continue;const q=dsp(x,y,z,a*Math.min(1,r/30));p.setX(i,q[0]);p.setZ(i,q[1])}g.computeVertexNormals();return SHw(MB(g,GRM(rep||[14,4],new T.Color(col).multiplyScalar(2.1),{emissive:0x2a3a28,emissiveIntensity:.55})))};
 const rAt=(prof,y)=>{for(let i=1;i<prof.length;i++)if(prof[i][1]>=y){const a=prof[i-1],b=prof[i],t=(y-a[1])/(b[1]-a[1]||1);return a[0]+(b[0]-a[0])*t}return 0};
 const slopeTrees=(prof,n,y0,y1,a)=>{const l=[];for(let k=0;k<n;k++){const y=y0+rr()*(y1-y0),r=rAt(prof,y)*.98,an=rr()*PI*2,q=dsp(Math.sin(an)*r,y,Math.cos(an)*r,a);l.push([q[0],y-1,q[1],1.4+rr()*1.4,rr()*6])}return l};
 // ---------- 1: Great Wall of China, snaking over a ridge ----------
 {const S=S1,N=64,ds=480/N,pts=[],tw=[];
  for(let k=0;k<=N;k++){const s=-240+k*ds,lat=Math.sin(s*.021)*45+Math.cos(s*.047)*14,h=Math.max(14,26+16*Math.sin(s*.034+1)+9*Math.sin(s*.083)+(1-Math.abs(s)/240)*16);pts.push(V(S.x+S.tx*s+S.nx*lat,h,S.z+S.tz*s+S.nz*lat))}
  const rg=I(rag(new T.SphereGeometry(1,20,12),.1),GRM([3,2],0xffffff),N/2+1,(o,k)=>{const p=pts[Math.min(N,k*2)];o.position.set(p.x,-1,p.z);o.scale.set(38,p.y,38)});
  {const c=new T.Color();for(let k=0;k<rg.count;k++)rg.setColorAt(k,c.setHSL(.24+rr()*.08,.4,.55+rr()*.12))}
  const o=new T.Object3D(),parts=[],beac=[],slit=[];
  for(let k=0;k<N;k++){const a=pts[k],b=pts[k+1];o.position.set((a.x+b.x)/2,(a.y+b.y)/2+2.8,(a.z+b.z)/2);o.lookAt(b.x,(a.y+b.y)/2+2.8+(b.y-a.y)/2,b.z);o.updateMatrix();const L=a.distanceTo(b)+.6,bd=bxu(7,8,L,0,0,0,5),bp=bd.attributes.position;for(let q=0;q<bp.count;q++)if(bp.getY(q)>0)bp.setX(q,bp.getX(q)*.8);bd.computeVertexNormals();const gs=[bd];for(const sx of[-1,1]){gs.push(bxu(.9,1,L,sx*2.55,4.5,0,5));for(let m=0;m<3;m++)gs.push(bxu(1.1,1.3,L*.17,sx*2.55,5.6,(m-1)*L*.32,5))}
   for(const g of gs)parts.push(g.applyMatrix4(o.matrix));
   if(k%6===3){const tp=pts[k];beac.push([tp.x,tp.y+17.5,tp.z]);const tb=bxu(11,14,11,tp.x,tp.y+5,tp.z,5),tq=tb.attributes.position;for(let q=0;q<tq.count;q++)if(tq.getY(q)>tp.y+5){tq.setX(q,tp.x+(tq.getX(q)-tp.x)*.84);tq.setZ(q,tp.z+(tq.getZ(q)-tp.z)*.84)}tb.computeVertexNormals();parts.push(tb,bxu(12.6,1.4,12.6,tp.x,tp.y+12.2,tp.z,5));for(let e=0;e<4;e++){const qa=e*PI/2,cs=Math.cos(qa),sn=Math.sin(qa);for(let m=-1;m<=1;m++){const lx=m*3.8,lz=5.6;parts.push(bxu(1.8,1.7,1.8,tp.x+lx*cs+lz*sn,tp.y+13.7,tp.z-lx*sn+lz*cs,5))}slit.push(bx(.7,2.2,.4,0,0,0).translate(0,tp.y+6.5,5.55).rotateY(e*PI/2).translate(tp.x,0,tp.z))}}}
  add(SHw(MB(mergeGeometries(parts),PH('sandstone_blocks_05',[1,1],{color:0xb4a8a0,emissive:0x2a1a14,emissiveIntensity:.14}))));add(MB(mergeGeometries(slit),Mt(0x0e0806,{roughness:1})));
  I(new T.SphereGeometry(1.8,8,6),new T.MeshBasicMaterial({color:hot}),beac.length,(oo,k)=>{oo.position.set(...beac[k])});
  S.keyY=pts[N>>1].y+80;S.keyX=pts[N>>1].x;S.keyZ=pts[N>>1].z}
 // ---------- 2: Christ the Redeemer on Corcovado ----------
 {const g=new T.Group(),prof=[[0,-2],[118,-2],[104,8],[86,26],[66,50],[48,76],[32,98],[18,114],[9,124],[0,128]];
  g.add(mount(prof,10,0x356b44,7,[16,4]));
  treesIn(g,slopeTrees(prof,MOB?30:70,3,100,7));treesIn(g,ringList(MOB?14:30,110,150,1.6,2.8));
  // granite cap
  g.add(SHw(MB(rag(new T.ConeGeometry(11,12,14,3).translate(0,122,0),1.1),RKM([2,2],0xa09aa0))));
  const st=new T.Group(),soap=PB.mat('soap',256,256,(x,w,h,pass)=>{const n=16,c=w/n;x.fillStyle=pass?'#2a2a2a':'#8a9088';x.fillRect(0,0,w,h);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const X=i*c+(j%2)*c/2,Y=j*c;if(pass){const v=150+Math.random()*60;x.fillStyle=`rgb(${v},${v},${v})`}else{const v=Math.random();x.fillStyle=`rgb(${196+v*34|0},${206+v*30|0},${196+v*30|0})`}x.fillRect(X+1,Y+1,c-2,c-2)}
   if(pass){for(let k=0;k<24;k++){const X=k/24*w;const gr=x.createLinearGradient(X,0,X+9,0);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=gr;x.fillRect(X,0,9,h)}}else PB.sp(x,w,h,500,.12,2)},{r:.55,rv:.25,str:2.2},[9,5],{color:0xf2f4ee,emissive:0x40302e,emissiveIntensity:.3}),
   ped=PH('sandstone_blocks_05',[1,1],{color:0xa8a39c}),shape=m=>SHw(MB(mergeGeometries(m),soap));
  st.add(SHw(MB(mergeGeometries([bxu(13,2,13,0,1,0,6),bxu(10,3,10,0,3.5,0,6),bxu(7.6,6,7.6,0,8,0,6)]),ped)));
  const body=lathe([[0,11],[3.9,11],[4.1,13],[3.6,19],[3.1,25],[2.8,30],[3.5,31.3],[3.1,32.6],[1.3,33.4],[0,33.7]],20),arm=s=>new T.CylinderGeometry(.75,1.3,11.8,12).rotateZ(PI/2*-s).translate(s*8.6,31.2,0);
  st.add(shape([body,arm(1),arm(-1),new T.SphereGeometry(2,14,10).scale(.82,1,.92).translate(0,35.6,0),cyl(.95,.95,1.8,0,33.1,0,8),new T.SphereGeometry(1,8,6).scale(1.4,.55,.9).translate(15,31.2,0),new T.SphereGeometry(1,8,6).scale(1.4,.55,.9).translate(-15,31.2,0),new T.SphereGeometry(1.45,10,8).translate(3,31.3,0),new T.SphereGeometry(1.45,10,8).translate(-3,31.3,0),new T.ConeGeometry(2.6,4.5,10,1,true).translate(0,27,0).scale(1.02,1,1.02)]));
  const gl=new T.Sprite(new T.SpriteMaterial({map:puffT,color:C(1.2,1,1.5),transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.3}));gl.scale.set(48,48,1);gl.position.set(0,30,-3);st.add(gl);
  st.scale.setScalar(1.35);st.position.y=127;g.add(st);face(g,S2);S2.keyY=205}
 // ---------- 3: Colosseum ----------
 {const g=new T.Group(),bays=3,bw=256/bays,tops=62,th=150,ar=(x,X,Y0,pass,k)=>{const aw=bw*.46,ah=th*.62,aT=Y0+th*.2;x.beginPath();x.moveTo(X-aw/2,aT+ah);x.lineTo(X-aw/2,aT+aw/2);x.arc(X,aT+aw/2,aw/2,PI,0);x.lineTo(X+aw/2,aT+ah);x.closePath();x.fill()},
  draw=(x,w,h,pass)=>{ // pass 0 colour, 1 height, 2 emissive
   x.fillStyle=pass===0?'#d5c49c':pass===1?'#9a9a9a':'#000';x.fillRect(0,0,w,h);
   if(pass===0){for(let y=0;y<h;y+=11){x.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,240,200'},.06)`;x.fillRect(0,y,w,5)}for(let i=0;i<160;i++){x.fillStyle=`rgba(0,0,0,${Math.random()*.05})`;x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,10+Math.random()*50)}}
   if(pass===1){for(let y=0;y<h;y+=11){x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,y,w,1.5)}}
   for(let t=0;t<3;t++){const Y0=tops+t*th;
    // cornice + pilasters on piers
    if(pass<2){x.fillStyle=pass?'#e8e8e8':'#e2d4b0';x.fillRect(0,Y0-3,w,7);x.fillStyle=pass?'#303030':'#8a7a58';x.fillRect(0,Y0+4,w,3);
     for(let b=0;b<=bays;b++){x.fillStyle=pass?'#c0c0c0':'#dccdaa';x.fillRect(b*bw-5,Y0+10,10,th-14);x.fillStyle=pass?'#e8e8e8':'#e8dcb8';x.fillRect(b*bw-7,Y0+10,14,6);x.fillRect(b*bw-7,Y0+th-12,14,6)}}
    // arch openings
    for(let b=0;b<bays;b++){const X=bw/2+b*bw;
     if(pass===0){const gr=x.createLinearGradient(0,Y0,0,Y0+th);gr.addColorStop(0,'#241810');gr.addColorStop(1,'#0e0806');x.fillStyle=gr;ar(x,X,Y0,0);x.strokeStyle='#efe2bf';x.lineWidth=5;x.beginPath();x.arc(X,Y0+th*.2+bw*.23,bw*.23+4,PI,0);x.stroke();x.fillStyle='#f0e4c0';x.fillRect(X-4,Y0+th*.2-6,8,8)}
     else if(pass===1){x.fillStyle='#0a0a0a';ar(x,X,Y0,1);x.strokeStyle='#d8d8d8';x.lineWidth=5;x.beginPath();x.arc(X,Y0+th*.2+bw*.23,bw*.23+4,PI,0);x.stroke()}
     else if(t<2){x.fillStyle='#ff8a3a';ar(x,X,Y0,2)}}}
   // attic with square windows
   for(let b=0;b<bays;b++){const X=bw/2+b*bw;if(pass===0){x.fillStyle='#1c120c';x.fillRect(X-8,18,16,26)}else if(pass===1){x.fillStyle='#101010';x.fillRect(X-8,18,16,26)}else{x.fillStyle='#ff9a50';x.fillRect(X-8,18,16,26)}}},
  mkT=(k,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h,k);return c};
  const colo=PB.mat('colo',256,512,(x,w,h,pass)=>draw(x,w,h,pass),{r:.9,rv:.2,str:4,ns:1.2},[14,1],{emissive:0xffffff,emissiveIntensity:1.0,side:T.DoubleSide});
  {const et=new T.CanvasTexture(mkT(2,256,512));et.wrapS=et.wrapT=T.RepeatWrapping;et.repeat.set(14,1);et.colorSpace=T.SRGBColorSpace;colo.emissiveMap=et}
  const gap=1.3,ts=gap/2,tl=PI*2-gap;
  g.add(SHw(MB(new T.CylinderGeometry(34,34,33,72,1,true,ts,tl).translate(0,16.5,0),colo)));
  for(const y of[29,19.3,9.7])g.add(MB(new T.CylinderGeometry(34.5,34.5,.8,72,1,false,ts,tl).translate(0,y,0),PH('sandstone_blocks_05',[40,1],{color:0xe2d6b8})));
  const im=colo.clone();im.map=colo.map.clone();im.map.repeat.set(9,.75);im.map.needsUpdate=true;im.normalMap=colo.normalMap.clone();im.normalMap.repeat.set(9,.75);im.normalMap.needsUpdate=true;im.roughnessMap=colo.roughnessMap.clone();im.roughnessMap.repeat.set(9,.75);im.roughnessMap.needsUpdate=true;im.emissiveMap=colo.emissiveMap.clone();im.emissiveMap.repeat.set(9,.75);im.emissiveMap.needsUpdate=true;
  g.add(SHw(MB(new T.CylinderGeometry(23,23,24,56,1,true,ts,tl).translate(0,12,0),im)));
  const sm=stone('#d4c092','#a8946a',[40,3],0xe6d2a6);sm.side=T.DoubleSide;g.add(MB(new T.CylinderGeometry(22,14,20,56,1,true,ts,tl).translate(0,12.5,0),sm));
  // arena floor with hypogeum walls
  const fl=MB(new T.CircleGeometry(14.5,40).rotateX(-PI/2).translate(0,2.4,0),GRM([2,2],0xe8cfa0));g.add(fl);
  g.add(MB(new T.CylinderGeometry(36,39,2.5,72).translate(0,1.2,0),PH('sandstone_blocks_05',[30,1],{color:0xb8a98a})));
  { // collapsed outer-wall rubble + fallen blocks near the gap
   const rb=[];for(let i=0;i<18;i++){const a=PI*2-.05+rr()*.7,r=33+rr()*7;rb.push(bxu(2+rr()*3,1.2+rr()*2,1.5+rr()*2,0,0,0,3).rotateY(rr()*3).translate(Math.sin(a)*r,1.8+rr()*.8,Math.cos(a)*r))}g.add(SHw(MB(mergeGeometries(rb),PH('sandstone_blocks_05',[1,1],{color:0xcbbd9f}))))}
  g.scale.set(1.28,1.15,1.15);face(g,S3);S3.keyY=82}
 // ---------- 4: Petra, the Treasury carved in a rose cliff ----------
 {const g=new T.Group(),cm=RKM([1,1],0xffd0c0,{emissive:0x401a1c,emissiveIntensity:.35}),cp=[],tops=[];
  for(let i=0;i<=11;i++){const x=-78+i*14.2;if(Math.abs(x)<26)continue;if(i===2)continue;const h=50+rr()*34+(Math.abs(x)<50?12:0);cp.push(bxu(14.4,h,40,x,h/2,-20-rr()*3+(rr()*4),26));tops.push([x,h,-14-rr()*14])}
  cp.push(bxu(54,84,40,0,42,-22,26),bxu(160,40,30,0,20,-44,26));tops.push([-12,84,-12],[12,84,-18],[0,86,-24]);
  g.add(SHw(MB(mergeGeometries(cp),cm)));
  g.add(MB(bx(5.4,44,24,-58.2,22,-14),Mt(0x2a1a26,{roughness:1})));
  ins(g,rag(new T.IcosahedronGeometry(1,1),.3),RKM([1,1],0xffffff),tops.concat(tops.map(t=>[t[0]+(rr()-.5)*10,t[1]-4,t[2]-6])),(o,t)=>{const s=5+rr()*6;o.position.set(t[0],t[1]+s*.4,t[2]);o.scale.set(s*1.3,s*.8,s);o.rotation.y=rr()*3},(c,t,k)=>c.setHSL(.02+rr()*.04,.4,.74+rr()*.14));
  ins(g,rag(new T.IcosahedronGeometry(1,1),.3),RKM([1,1],0xffffff),ringList(MOB?14:30,0,1,0,0),(o,t)=>{const x=-85+rr()*170,s=2.5+rr()*5;o.position.set(x,s*.3,2+rr()*14);o.scale.set(s*1.4,s,s);o.rotation.y=rr()*3},(c)=>c.setHSL(.03+rr()*.04,.35,.7+rr()*.14));
  // the Treasury (Al-Khazneh)
  const fm=PB.mat('petra',256,256,(x,w,h,pass)=>{if(!pass){x.fillStyle='#e6a88e';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=6){x.fillStyle=`rgba(${Math.random()<.5?'150,70,60':'255,215,190'},${.04+Math.random()*.09})`;x.fillRect(0,y,w,3+Math.random()*4)}for(let i=0;i<60;i++){x.fillStyle=`rgba(90,40,30,${Math.random()*.08})`;x.fillRect(Math.random()*w,0,1+Math.random()*3,h)}PB.sp(x,w,h,1400,.14,2)}else{PB.sp(x,w,h,2600,.5,2.5);for(let y=0;y<h;y+=32){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,y,w,2)}}},{r:.92,rv:.25,str:3},[1,1],{color:0xc09888,emissive:0x4a2020,emissiveIntensity:.1}),f=[],ps=new T.Shape();
  f.push(bxu(30,23,3,0,11.5,1.5,8),bxu(21,13,3,0,29.5,1,8),bxu(34,1.2,6,0,.6,4.6,8),bxu(31,.7,5,0,1.35,5.6,8),bx(7,12,3.2,-12.6,29,2),bx(7,12,3.2,12.6,29,2),bx(31,2.2,6.4,0,23.8,3.2),bx(8,1.4,7,-12.6,35.8,2.6),bx(8,1.4,7,12.6,35.8,2.6),bx(24,2,5.6,0,17.5,3.6));
  for(const x of[-12.5,-8.4,-4.4,4.4,8.4,12.5])f.push(cyl(1.15,.95,17.5,x,0,4.6,12),bx(2.8,.9,2.8,x,17.9,4.6),bx(2.5,.8,2.5,x,.5,4.6));
  for(const x of[-10,-6.5])f.push(cyl(.9,.8,9,x,24.8,3.4,8),cyl(.9,.8,9,-x,24.8,3.4,8));
  f.push(cyl(5.4,5.2,13,0,23,2.6,16),new T.ConeGeometry(6,5.5,16).translate(0,38.8,2.6),new T.SphereGeometry(1.1,8,6).translate(0,42.2,2.6));
  ps.moveTo(-15.5,0);ps.lineTo(15.5,0);ps.lineTo(0,5.5);ps.closePath();
  g.add(SHw(MB(mergeGeometries(f),fm)));
  const door=MB(new T.PlaneGeometry(5,10.5),new T.MeshBasicMaterial({color:C(1.5,.6,.22)}));door.position.set(0,5.4,3.15);g.add(door);
  for(const x of[-5.5,5.5]){const tg=new T.Sprite(new T.SpriteMaterial({map:puffT,color:C(1.6,.7,.2),transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));tg.scale.set(3.2,3.2,1);tg.position.set(x,4,5.6);g.add(tg)}
  palmsIn(g,[[-40,0,28,1,1],[-33,0,36,.9,2],[36,0,30,1.1,3],[48,0,24,.8,4],[60,0,38,1,5]]);
  face(g,S4);S4.keyY=118}
 // ---------- 5: Machu Picchu terraces + Huayna Picchu ----------
 {const g=new T.Group(),sd=[],tp=[],R0=80,hh=5.4,K=12,suv=(g,a,b)=>{const u=g.attributes.uv;for(let q=0;q<u.count;q++)u.setXY(q,u.getX(q)*a,u.getY(q)*b);return g};
  for(let i=0;i<K;i++){const r=R0-i*6,r2=R0-(i+1)*6;sd.push(suv(new T.CylinderGeometry(r,r,hh,48,1,true),r*1.1,1.5).translate(0,i*hh+hh/2,0));tp.push(suv(i<K-1?new T.RingGeometry(r2,r,48,1):new T.CircleGeometry(r,48),r/7,r/7).rotateX(-PI/2).translate(0,(i+1)*hh,0))}
  g.add(SHw(MB(mergeGeometries(sd),PH('sandstone_blocks_05',[1,1],{color:0xb8aa94,side:T.DoubleSide}))));g.add(SHw(MB(mergeGeometries(tp),GRM([1,1],0xa8e07a))));
  g.add(MB(suv(new T.CylinderGeometry(92,98,2,40),20,2).translate(0,.5,0),GRM([1,1],0x7ab85a)));
  const hut=[];for(let i=1;i<K;i++){const n=i<3?5:3+((i*3)%3);for(let k=0;k<n;k++){const an=(rr()-.5)*2.5+(i%2)*.2,r=R0-i*6-1.5-rr()*3;hut.push([Math.sin(an)*r,i*hh,Math.cos(an)*r,an+(rr()-.5)*.4,1+rr()*.6])}}
  ins(g,bxu(5.2,3,4,0,1.5,0,3),PH('sandstone_blocks_05',[1,1],{color:0xe2d8c4}),hut,(o,t)=>{o.position.set(t[0],t[1],t[2]);o.rotation.y=t[3];o.scale.setScalar(t[4])});
  const rf=new T.Shape();rf.moveTo(-3.1,0);rf.lineTo(3.1,0);rf.lineTo(0,2.4);rf.closePath();
  ins(g,new T.ExtrudeGeometry(rf,{depth:4.6,bevelEnabled:false}).translate(0,3,-2.3),PB.mat('thatch',128,128,(x,w,h,pass)=>{if(!pass){x.fillStyle='#b99552';x.fillRect(0,0,w,h)}for(let i=0;i<900;i++){const X=Math.random()*w,Y=Math.random()*h,L=8+Math.random()*20;x.strokeStyle=pass?(Math.random()<.5?'#fff':'#000'):(Math.random()<.5?'rgba(255,230,150,.3)':'rgba(70,45,10,.35)');x.lineWidth=1;x.beginPath();x.moveTo(X,Y);x.lineTo(X+(Math.random()-.5)*3,Y+L);x.stroke()}},{r:.95,str:2},[1,1],{color:0xd8b870}),hut,(o,t)=>{o.position.set(t[0],t[1],t[2]);o.rotation.y=t[3];o.scale.setScalar(t[4])});
  // surrounding green slopes + Huayna Picchu behind
  const hp=[[0,-2],[56,-2],[46,26],[32,64],[18,100],[8,126],[0,140]];const hy=mount(hp,9,0x3a7a48,6,[10,5]);hy.position.set(34,0,-92);g.add(hy);
  const ht=slopeTrees(hp,MOB?16:36,3,100,5);ht.forEach(t=>{t[0]+=34;t[2]-=92});treesIn(g,ht);
  const mp=[[0,-2],[150,-2],[120,14],[80,30]];const sl=mount([[0,-4],[140,-4],[118,6],[96,12],[0,14]],12,0x3a7040,3,[16,2]);g.add(sl);
  treesIn(g,ringList(MOB?14:30,84,125,1.2,2.2));
  const mist=[];for(let i=0;i<5;i++){const m=new T.Sprite(new T.SpriteMaterial({map:puffT,color:C(1.1,.85,1.1),transparent:true,opacity:.35,depthWrite:false}));m.scale.set(70,24,1);m.position.set(-40+i*22,34+i*6,-40-i*10);g.add(m);mist.push(m)}
  upd.push((dt,t)=>{if(!RM)mist.forEach((m,i)=>m.position.x=-40+i*22+Math.sin(t*.07+i)*14)});
  g.scale.setScalar(1.02);face(g,S5);S5.keyY=160}
 // ---------- 6: Chichen Itza, El Castillo ----------
 {const g=new T.Group(),tiers=[],hs=4.4,K=9;
  for(let i=0;i<K;i++){const s=60-i*5;tiers.push(bxu(s,hs,s,0,i*hs+hs/2,0,7))}
  const top=K*hs,body=PH('sandstone_blocks_05',[1,1],{color:0xd8c8a8,emissive:0x2a1a1a,emissiveIntensity:.12});
  const tm=[bxu(22,10,22,0,top+5,0,7),bxu(25,1.8,25,0,top+10.9,0,7),bxu(19,2.8,19,0,top+13.2,0,7),bxu(14,2,14,0,top+15.6,0,7)];
  const sgm=PB.mat('stairs',32,64,(x,w,h,pass)=>{for(let y=0;y<h;y+=16){const gr=x.createLinearGradient(0,y,0,y+16);if(pass){gr.addColorStop(0,'#fff');gr.addColorStop(.8,'#6a6a6a');gr.addColorStop(1,'#101010')}else{gr.addColorStop(0,'#e6d6b0');gr.addColorStop(.8,'#cdbb92');gr.addColorStop(1,'#5a4a30')}x.fillStyle=gr;x.fillRect(0,y,w,16)}PB.sp(x,w,h,200,.2,1.5)},{r:.85,str:5},[1,22],{color:0xe0d0b0});
  const stp=[],rail=[],ang=Math.atan2(top,20),L=Math.hypot(20,top);
  for(let k=0;k<4;k++){const a=bx(8,.8,L,0,0,0).rotateX(ang).translate(0,top/2,20).rotateY(k*PI/2);stp.push(a);for(const sx of[-5.2,5.2])rail.push(bx(2,1.8,L,sx,0,0).rotateX(ang).translate(0,top/2+.4,20).rotateY(k*PI/2));
   rail.push(bx(3,2.4,3,0,1.2,31.6).rotateY(k*PI/2));}
  g.add(SHw(MB(mergeGeometries(tiers.concat(tm,rail)),body)));g.add(MB(mergeGeometries(stp),sgm));
  const dr=[];for(let k=0;k<4;k++)dr.push(bx(4.4,6,.5,0,top+4,11.1).rotateY(k*PI/2));g.add(MB(mergeGeometries(dr),new T.MeshBasicMaterial({color:C(1.6,.7,.25)})));
  // temple window ridge ornaments
  g.add(MB(new T.SphereGeometry(1.2,8,6).translate(0,top+18,0),new T.MeshBasicMaterial({color:C(3,1.8,.6)})));
  const jl=ringList(MOB?40:90,58,120,.9,1.7);treesIn(g,jl);palmsIn(g,ringList(MOB?6:14,50,100,.8,1.3));
  g.scale.setScalar(1.15);face(g,S6);S6.keyY=96}
 // ---------- 7: Taj Mahal with reflecting pool ----------
 {const g=new T.Group(),mar=PB.mat('marble',512,512,(x,w,h,pass)=>{if(!pass){x.fillStyle='#f4efe6';x.fillRect(0,0,w,h);for(let i=0;i<26;i++){x.strokeStyle=`rgba(${Math.random()<.5?'120,125,140':'170,150,130'},${.08+Math.random()*.18})`;x.lineWidth=.5+Math.random()*1.8;x.beginPath();let X=Math.random()*w,Y=Math.random()*h;x.moveTo(X,Y);for(let k=0;k<5;k++){X+=(Math.random()-.4)*90;Y+=(Math.random()-.5)*60;x.lineTo(X,Y)}x.stroke()}PB.sp(x,w,h,400,.05,3);x.strokeStyle='rgba(120,110,100,.28)';x.lineWidth=1.5;for(let k=0;k<=4;k++){x.beginPath();x.moveTo(k*w/4,0);x.lineTo(k*w/4,h);x.moveTo(0,k*h/4);x.lineTo(w,k*h/4);x.stroke()}}else{PB.sp(x,w,h,2000,.1,3);x.fillStyle='#202020';for(let k=0;k<=4;k++){x.fillRect(k*w/4-1,0,2,h);x.fillRect(0,k*h/4-1,w,2)}}},{r:.28,rv:.2,str:1.4},[2,2],{emissive:0x5a3a30,emissiveIntensity:.12,envMapIntensity:1.1}),m=[];
  m.push(bx(60,4,60,0,2,0),bx(40,1.4,40,0,4.7,0),new T.CylinderGeometry(15.5,15.5,24,8).rotateY(PI/8).translate(0,16.4,0),new T.CylinderGeometry(7.8,8.2,4.5,20).translate(0,30.6,0));
  const dome=lathe([[0,32.8],[7,32.8],[8.7,35],[9.2,38.5],[8.4,42.5],[6.3,46.5],[3.5,50],[1.3,52.5],[.6,55],[0,56]],24);m.push(dome);
  for(let k=0;k<4;k++){m.push(bx(13,22,2.6,0,15.5,15.4).rotateY(k*PI/2));const a=k*PI/2+PI/4,cx=Math.sin(a)*10.2,cz=Math.cos(a)*10.2;m.push(cyl(1.6,1.6,4,cx,28.4,cz,8),new T.SphereGeometry(2.2,10,6,0,PI*2,0,PI/2).translate(cx,32.4,cz));
   const mx=Math.sin(a)*28.5*1.0,mz=Math.cos(a)*28.5;m.push(cyl(2.1,1.7,32,mx,4,mz,10),cyl(2.8,2.8,.7,mx,12,mz,10),cyl(2.6,2.6,.7,mx,20,mz,10),cyl(2.4,2.4,.7,mx,28,mz,10),cyl(2.3,2.3,3.2,mx,36,mz,8),new T.SphereGeometry(2.6,10,6,0,PI*2,0,PI/2).translate(mx,39.2,mz))}
  g.add(SHw(MB(mergeGeometries(m),mar)));
  // gold finials
  g.add(MB(mergeGeometries([cyl(.4,.25,7,0,55.5,0,6),new T.SphereGeometry(.9,8,6).translate(0,58.5,0),new T.SphereGeometry(.7,8,6).translate(0,61,0)]),new T.MeshStandardMaterial({color:0xf2d070,metalness:.9,roughness:.2,emissive:0xffaa30,emissiveIntensity:1.6})));
  // arch recesses
  const ash=new T.Shape();ash.moveTo(-3.4,0);ash.lineTo(-3.4,9);ash.lineTo(0,14);ash.lineTo(3.4,9);ash.lineTo(3.4,0);
  const ar=[];for(let k=0;k<4;k++)ar.push(new T.ShapeGeometry(ash).translate(0,5.5,16.8).rotateY(k*PI/2));
  g.add(MB(mergeGeometries(ar),new T.MeshStandardMaterial({color:0x1a1018,emissive:0xff8a40,emissiveIntensity:.55,roughness:.8})));
  // red sandstone mosque + guest house
  const red=PH('sandstone_blocks_05',[1,1],{color:0xcc6a4c,emissive:0x3a1208,emissiveIntensity:.12}),rm=[],wd=[];
  for(const s of[-1,1]){rm.push(bxu(24,12,17,s*47,6,-4,7),bxu(26,1.6,19,s*47,12.5,-4,7));for(let i=-1;i<=1;i++){wd.push(new T.SphereGeometry(3.6,12,8,0,PI*2,0,PI/2).scale(1,1.1,1).translate(s*47+i*7.6,13.3,-4),cyl(.4,.3,2.6,s*47+i*7.6,17,-4,5))}
   for(const x of[-11,11])wd.push(cyl(1.3,1.1,6,s*47+x,13.3,-4+8.2,8))}
  g.add(SHw(MB(mergeGeometries(rm),red)));g.add(MB(mergeGeometries(wd),mar));
  // gardens + reflecting pool
  g.add(MB(mergeGeometries([bxu(24,.5,44,-17,.25,45,5),bxu(24,.5,44,17,.25,45,5),bxu(10,.4,44,0,.2,45,5)]),GRM([1,1],0x9ad070)));
  g.add(MB(bxu(3.4,.6,44,0,.3,45,4),PH('marble_01',[1,1],{color:0xe8dcc8})));
  const wm=PB.mat('ripple',128,128,(x,w,h,pass)=>{if(pass){for(let i=0;i<40;i++){x.strokeStyle=`rgba(255,255,255,${.1+Math.random()*.3})`;x.lineWidth=1+Math.random()*2;const X=Math.random()*w,Y=Math.random()*h,L=6+Math.random()*16;x.beginPath();x.ellipse(X,Y,L,L*.25,0,0,7);x.stroke();x.beginPath();x.ellipse(X-w,Y,L,L*.25,0,0,7);x.stroke();x.beginPath();x.ellipse(X+w,Y,L,L*.25,0,0,7);x.stroke()}}else{x.fillStyle='#fff';x.fillRect(0,0,w,h)}},{r:.06,rv:0,str:2.5},[1.5,8],{color:0x3a68ae,roughness:.06,metalness:.75,emissive:0x2a5ab0,emissiveIntensity:.5,envMapIntensity:1.3}),wt=MB(new T.PlaneGeometry(7.2,42).rotateX(-PI/2).translate(0,.75,44),wm);g.add(wt);if(!RM)upd.push((dt,t)=>{wm.normalMap.offset.set(t*.01,t*.02);wm.roughnessMap.offset.copy(wm.normalMap.offset)});
  const rt=tex(64,256,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(255,230,200,.9)');q.addColorStop(.6,'rgba(200,170,230,.35)');q.addColorStop(1,'rgba(200,170,230,0)');x.fillStyle=q;x.fillRect(0,0,w,h);x.fillStyle='rgba(20,10,60,.55)';x.beginPath();x.ellipse(32,50,26,40,0,0,7);x.fill()});
  g.add(MB(new T.PlaneGeometry(7.2,42).rotateX(-PI/2).translate(0,.85,44),new T.MeshBasicMaterial({map:rt,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending})));
  const cy=[];for(let i=0;i<8;i++)for(const s of[-1,1])cy.push([s*5.8,0,26+i*5.4,1,0]);
  ins(g,new T.ConeGeometry(1.2,8,6).translate(0,4,0),Mt(0x2a5a34,{roughness:.9}),cy,(o,t)=>{o.position.set(t[0],0,t[2])});
  palmsIn(g,[[-70,0,22,1,0],[-62,0,40,.9,1],[70,0,20,1.1,2],[62,0,42,.9,3]]);
  g.scale.setScalar(1.1);face(g,S7);S7.keyY=96}
 // ---------- centre: golden key gate + rune circle, keys over each wonder ----------
 {const C0=new T.Group(),gm=stone('#c8b090','#8a7050',[20,2],0xd8c0a0),gate=SHw(MB(new T.TorusGeometry(28,4.5,12,40),gm));gate.position.y=32;C0.add(gate);
  C0.add(MB(mergeGeometries([bx(70,6,14,0,3,0),bx(8,32,8,-32,16,0),bx(8,32,8,32,16,0)]),stone('#c8b090','#8a7050',[6,1],0xd8c0a0)));
  const kh=tex(256,256,(x,w,h)=>{const g=x.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'rgba(255,240,180,1)');g.addColorStop(.5,'rgba(255,150,50,.85)');g.addColorStop(1,'rgba(120,40,160,.6)');x.fillStyle=g;x.beginPath();x.arc(128,128,126,0,7);x.fill();x.fillStyle='#1a0a22';x.beginPath();x.arc(128,100,26,0,7);x.fill();x.beginPath();x.moveTo(110,190);x.lineTo(118,100);x.lineTo(138,100);x.lineTo(146,190);x.fill()});
  const kd=MB(new T.CircleGeometry(25.5,32),new T.MeshBasicMaterial({map:kh,color:C(1.5,1.3,1.3),side:T.DoubleSide,transparent:true,opacity:.95}));kd.position.y=32;C0.add(kd);
  C0.rotation.y=.9;add(C0);
  const key=(s)=>{const k=new T.Group(),p=[new T.TorusGeometry(3.6,1.1,10,24).translate(0,13,0),cyl(.9,.9,14,0,-1,0,8),bx(3.6,1.4,1.2,2,2.6,0),bx(2.6,1.4,1.2,1.6,.4,0),bx(3.2,1.2,1.2,1.9,-1.8,0)];k.add(MB(mergeGeometries(p),new T.MeshStandardMaterial({color:0xf0c050,metalness:.95,roughness:.2,emissive:0xd08a20,emissiveIntensity:1.1})));const hg=new T.Sprite(new T.SpriteMaterial({map:puffT,color:C(2.2,1.3,.4),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));hg.scale.set(30,30,1);hg.position.y=8;k.add(hg);k.scale.setScalar(s);return k};
  const K=key(3);K.position.set(0,68,0);K.rotation.z=.25;add(K);SPIN.push([K,.5]);
  const rt=tex(512,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#ffc860';x.fillStyle='#ffc860';x.lineWidth=5;for(const r of[240,200,150]){x.beginPath();x.arc(256,256,r,0,7);x.stroke()}for(let i=0;i<7;i++){const a=i/7*PI*2-PI/2,px=256+Math.cos(a)*220,py=256+Math.sin(a)*220;x.beginPath();x.arc(px,py,16,0,7);x.fill();x.beginPath();x.moveTo(256+Math.cos(a)*150,256+Math.sin(a)*150);x.lineTo(256+Math.cos(a)*200,256+Math.sin(a)*200);x.stroke()}x.lineWidth=4;x.beginPath();for(let i=0;i<7;i++){const a=i*2/7*PI*2-PI/2;x.lineTo(256+Math.cos(a)*150,256+Math.sin(a)*150)}x.closePath();x.stroke()});
  const rg=MB(new T.PlaneGeometry(110,110),new T.MeshBasicMaterial({map:rt,color:C(2.2,1.5,.6),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));rg.rotation.x=-PI/2;rg.position.set(0,.3,0);add(rg);
  [S1,S2,S3,S4,S5,S6,S7].forEach(q=>{const k=key(2.4);k.position.set(q.keyX!==undefined?q.keyX:q.x,q.keyY,q.keyZ!==undefined?q.keyZ:q.z);add(k);SPIN.push([k,.6])})}
 // ---------- giant Earth globe with glowing pins (nod to the game's start screen) ----------
 {const R=95,gt=tex(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1c4a90');g.addColorStop(.5,'#1a5aa8');g.addColorStop(1,'#163e80');x.fillStyle=g;x.fillRect(0,0,w,h);
   const poly=(pts,col)=>{x.fillStyle=col;x.beginPath();pts.forEach(([lo,la],i)=>{const X=(lo+180)/360*w,Y=(90-la)/180*h;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath();x.fill()};
   poly([[-168,66],[-140,70],[-95,72],[-60,60],[-55,48],[-80,25],[-97,18],[-82,9],[-110,23],[-125,40],[-135,58]],'#3f8a4a');
   poly([[-80,10],[-60,10],[-35,-6],[-40,-22],[-58,-38],[-68,-55],[-75,-45],[-72,-20],[-81,-5]],'#3a8a44');
   poly([[-10,36],[-9,44],[0,50],[10,58],[30,70],[80,76],[140,72],[180,66],[165,55],[142,45],[122,30],[110,20],[100,8],[80,8],[72,20],[56,25],[35,30],[28,38],[15,40]],'#4a8a48');
   poly([[-17,21],[-5,35],[10,37],[32,31],[43,12],[51,11],[40,-15],[33,-27],[20,-35],[12,-18],[9,4],[-8,4],[-17,14]],'#7a9a48');
   poly([[114,-22],[131,-12],[142,-11],[153,-27],[146,-39],[130,-32],[115,-34]],'#b89a58');poly([[-55,60],[-20,70],[-30,83],[-60,80]],'#e4eef4');
   x.fillStyle='#e8f0f8';x.fillRect(0,0,w,18);x.fillRect(0,h-26,w,26);
   x.globalAlpha=.35;x.fillStyle='#c8a860';for(const [lo,la,rx,ry] of [[10,22,70,22],[50,25,40,14],[-110,36,34,16],[125,40,50,14],[135,-25,30,14]]){x.beginPath();x.ellipse((lo+180)/360*w,(90-la)/180*h,rx,ry,0,0,7);x.fill()}
   x.globalAlpha=.4;x.fillStyle='#fff';for(let i=0;i<60;i++){x.beginPath();x.ellipse(rr()*w,40+rr()*(h-80),20+rr()*50,4+rr()*8,0,0,7);x.fill()}});
  const gg=new T.Group(),tilt=new T.Group(),earth=MB(new T.SphereGeometry(R,40,24),new T.MeshStandardMaterial({map:gt,emissiveMap:gt,emissive:C(.7,.75,1),emissiveIntensity:.55,roughness:.55,metalness:.05,fog:false}));
  tilt.rotation.z=.4;tilt.add(earth);gg.add(tilt);
  {const ct=tex(512,256,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<260;i++){const X=rr()*w,Y=30+rr()*(h-60),r=8+rr()*30;for(const o of[-w,0,w]){const gr=x.createRadialGradient(X+o,Y,0,X+o,Y,r);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.beginPath();x.ellipse(X+o,Y,r*2.2,r*.7,0,0,7);x.fill()}}}),cl=MB(new T.SphereGeometry(R*1.012,40,24),new T.MeshStandardMaterial({map:ct,transparent:true,depthWrite:false,roughness:1,emissive:C(.6,.65,.8),emissiveMap:ct,emissiveIntensity:.5,fog:false}));tilt.add(cl);
   const atm=MB(new T.SphereGeometry(R*1.07,40,24),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.BackSide,blending:T.AdditiveBlending,fog:false,vertexShader:'varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(dot(-n,v),0.,1.),2.2);gl_FragColor=vec4(vec3(.35,.6,1.)*f*1.3,f);}'}));gg.add(atm);
   upd.push((dt)=>{if(!RM)cl.rotation.y+=dt*.02})}
  const pinG=mergeGeometries([cyl(.7,.7,13,0,0,0,6),new T.SphereGeometry(3.2,10,8).translate(0,14.5,0)]),pinM=new T.MeshBasicMaterial({color:C(3.4,1.2,.5),fog:false}),pins=[];
  for(const [la,lo] of [[40,116],[30,35.4],[-22.9,-43.2],[-13.2,-72.5],[20.7,-88.6],[41.9,12.5],[27.2,78]]){const ph=(lo+180)*PI/180,l=la*PI/180,n=new T.Vector3(-Math.cos(ph)*Math.cos(l),Math.sin(l),Math.sin(ph)*Math.cos(l)),pm=MB(pinG,pinM);pm.position.copy(n).multiplyScalar(R-1);pm.quaternion.setFromUnitVectors(UP,n);earth.add(pm);
   const sp=new T.Sprite(new T.SpriteMaterial({map:puffT,color:C(2.6,1.1,.4),transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));sp.scale.set(26,26,1);sp.position.copy(n).multiplyScalar(R+14.5);earth.add(sp);pins.push(sp)}
  const halo=new T.Sprite(new T.SpriteMaterial({map:puffT,color:C(.4,.7,1.6),transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false,fog:false}));halo.scale.set(R*3.4,R*3.4,1);gg.add(halo);
  const orb=MB(new T.TorusGeometry(R*1.45,.5,6,90),new T.MeshBasicMaterial({color:C(2,1.3,.5),transparent:true,opacity:.7,fog:false}));orb.rotation.set(PI/2-.5,0,.4);gg.add(orb);
  const sat=MB(new T.SphereGeometry(3,8,6),new T.MeshBasicMaterial({color:C(3,2,.8),fog:false}));gg.add(sat);
  add(gg);let hd=0,px=0,pz=0,ini=0;
  upd.push((dt,t,bp)=>{const dx=bp.x-px,dz=bp.z-pz;px=bp.x;pz=bp.z;if(Math.hypot(dx,dz)>.01&&dt>0){let a=Math.atan2(dx,dz)-hd;a=Math.atan2(Math.sin(a),Math.cos(a));hd+=a*(ini?Math.min(1,dt*.6):1);ini=1}
   const A=hd+.42;gg.position.set(bp.x+Math.sin(A)*540,125,bp.z+Math.cos(A)*540);if(!RM){earth.rotation.y+=dt*.08;const s=.5+.5*Math.sin(t*3);pins.forEach((p,i)=>{const k=1+.25*Math.sin(t*3+i*1.3);p.scale.set(26*k,26*k,1)});sat.position.set(Math.cos(t*.5)*R*1.45,Math.sin(t*.5)*Math.sin(.5)*R*1.45,Math.sin(t*.5)*R*1.45*Math.cos(.5)*.5)}})}
 // ---------- golden lantern avenue ----------
 {const sidx=scrPos.map(p=>{let b=0,bd=1e9;for(let i=0;i<NP;i+=2){const d=(SPp[i].x-p.x)**2+(SPp[i].z-p.z)**2;if(d<bd){bd=d;b=i}}return b}),tl=[];
  for(let i=6;i<NP;i+=(MOB?24:14))for(const s of[-1,1]){if(sidx.some(q=>{const d=Math.abs(i-q);return Math.min(d,NP-d)<9}))continue;tl.push(SPp[i].clone().addScaledVector(SDp[i],s*(W+3.2)))}
  I(new T.CylinderGeometry(.16,.24,3.2,6).translate(0,1.6,0),Mt(0xc88a46,{roughness:.35,metalness:.7,emissive:0x8a4a14,emissiveIntensity:1.1}),tl.length,(o,k)=>{o.position.copy(tl[k])});
  I(new T.CylinderGeometry(.75,.34,.6,10).translate(0,3.4,0),Mt(0xe0a050,{metalness:.5,roughness:.3,emissive:0xff8a2a,emissiveIntensity:1.8}),tl.length,(o,k)=>{o.position.copy(tl[k])});
  const gp=new Float32Array(tl.length*3);tl.forEach((p,k)=>gp.set([p.x,4.2,p.z],k*3));const gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(gp,3));add(new T.Points(gg,new T.PointsMaterial({color:C(1.6,.75,.3),size:2.6,map:puffT,transparent:true,depthWrite:false,blending:T.AdditiveBlending})))}
 // ---------- fireflies drifting up ----------
 {const N=MOB?80:200,pos=new Float32Array(N*3),bs=[];for(let i=0;i<N;i++){const k=(rr()*NP)|0,s=(rr()-.5)*50,p=SPp[k].clone().addScaledVector(SDp[k],s);bs.push([p.x,rr()*30,p.z,rr()*6,.8+rr()*1.2])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));const fp=new T.Points(g,new T.PointsMaterial({color:C(3,1.8,.9),size:.8,map:puffT,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));fp.frustumCulled=false;add(fp);
  const f=t=>{bs.forEach((b,i)=>{pos[i*3]=b[0]+Math.sin(t*.5+b[3])*2;pos[i*3+1]=1+((b[1]+t*b[4])%30);pos[i*3+2]=b[2]+Math.cos(t*.4+b[3])*2});g.attributes.position.needsUpdate=true};f(0);upd.push((dt,t)=>{if(!RM)f(t)})}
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
