// Echecs: a giant marble chessboard floating in a dusk sky, a real mid-game position, gliding pieces, floating clocks.
export const theme={top:0x0c1038,bot:0xf2985c,fog:0xa8667a,fn:300,ff:1500,sun:0xffb68a,si:2.3,hi:.75,road:0x2a2a32,line:0xf2d28a,gr:['#1a1428','#1a1428',13]};
export default function build(ctx){const {T,P,th,rr,spot,at2,I,Mt,lathe,SPIN,SHw,tex,puffT,PI,V,W,NP,SPp,SDp,upd,far,scrPos,RM,MOB,mergeGeometries,gnd,sun,hemi}=ctx;
 const add=o=>{P.add(o);return o},MB=(g,m)=>new T.Mesh(g,m),S=64,HB=S*4;
 const cl=new T.Color();
 // ---------- textures: Poly Haven marble + walnut/boxwood ----------
 const TLd=new T.TextureLoader(),ANs=ctx.ANI||4;
 const LT=(u,rx,ry,srgb,rot)=>{const t=TLd.load(u);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=ANs;if(srgb)t.colorSpace=T.SRGBColorSpace;if(rot){t.center.set(.5,.5);t.rotation=rot}return t};
 const WD=(rx,ry,m,ns)=>new T.MeshPhysicalMaterial(Object.assign({map:LT('assets/ph/e4_wood_table_001_diff.webp',rx,ry,1,PI/2),normalMap:LT('assets/ph/e4_wood_table_001_nor_gl.webp',rx,ry,0,PI/2),roughnessMap:LT('assets/ph/e4_wood_table_001_rough.webp',rx,ry,0,PI/2),roughness:.9,normalScale:new T.Vector2(ns||.8,ns||.8),clearcoat:.65,clearcoatRoughness:.14,envMapIntensity:1.1},m||{}));
 const matW=WD(1,1.5,{color:0xf2dcae}),matB=WD(1,1.5,{color:0x4a2c22,roughness:.75});
 // ---------- the board ----------
 {const N=2048,SQ=N/8,cvb=document.createElement('canvas');cvb.width=cvb.height=N;const bx=cvb.getContext('2d'),bt=new T.CanvasTexture(cvb);bt.colorSpace=T.SRGBColorSpace;bt.anisotropy=16;
  const vein=(X,Y,col,al,w0,k0)=>{for(let i=0;i<k0;i++){bx.strokeStyle=col;bx.globalAlpha=al*(.35+rr()*.65);bx.lineWidth=w0*(.3+rr()*1.1);bx.beginPath();let px=X+rr()*SQ,py=Y+rr()*SQ;bx.moveTo(px,py);for(let k=0;k<4;k++){const nx=px+(rr()-.5)*SQ*.55,ny=py+(rr()-.5)*SQ*.55;bx.bezierCurveTo(px+(rr()-.5)*SQ*.3,py+(rr()-.5)*SQ*.3,nx+(rr()-.5)*SQ*.3,ny+(rr()-.5)*SQ*.3,nx,ny);px=nx;py=ny}bx.stroke()}bx.globalAlpha=1};
  const paint=()=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){const lt=(i+j)%2===0,X=i*SQ,Y=j*SQ;bx.save();bx.beginPath();bx.rect(X,Y,SQ,SQ);bx.clip();
    const bg=bx.createLinearGradient(X,Y,X+SQ,Y+SQ);bg.addColorStop(0,lt?'#f1eadb':'#2f3350');bg.addColorStop(1,lt?'#d9d0bc':'#1b1e34');bx.fillStyle=bg;bx.fillRect(X,Y,SQ,SQ);
    for(let k=0;k<5;k++){const cx=X+rr()*SQ,cy=Y+rr()*SQ,g=bx.createRadialGradient(cx,cy,2,cx,cy,SQ*.5);g.addColorStop(0,lt?'rgba(150,140,120,.25)':'rgba(140,150,200,.2)');g.addColorStop(1,'rgba(0,0,0,0)');bx.fillStyle=g;bx.fillRect(X,Y,SQ,SQ)}
    if(lt){vein(X,Y,'#8d93a3',.5,1.6,12);vein(X,Y,'#b79c6a',.35,.9,8)}else{vein(X,Y,'#cdd3ee',.42,1.5,12);vein(X,Y,'#d8b46a',.5,.9,8)}
    bx.restore()}
   for(let k=0;k<=8;k++){const p=k*SQ;bx.fillStyle='#c79d4e';bx.fillRect(p-3,0,6,N);bx.fillRect(0,p-3,N,6);bx.fillStyle='rgba(255,236,170,.55)';bx.fillRect(p-3,0,1.5,N);bx.fillRect(0,p-3,N,1.5)}
   bx.strokeStyle='#d6ac58';bx.lineWidth=16;bx.strokeRect(8,8,N-16,N-16);bt.needsUpdate=true};
  paint();
  const top=MB(new T.PlaneGeometry(HB*2,HB*2).rotateX(-PI/2),new T.MeshPhysicalMaterial({map:bt,roughness:.3,emissive:0xffffff,emissiveMap:bt,emissiveIntensity:.3,normalScale:new T.Vector2(.5,.5),clearcoat:.35,clearcoatRoughness:.1,envMapIntensity:.8}));top.receiveShadow=true;add(top);
  const dk=WD(2,.2,{color:0x5a3626,roughness:.6}),slabM=new T.MeshStandardMaterial({map:LT('assets/ph/marble_01_diff.webp',6,.5,1),normalMap:LT('assets/ph/marble_01_nor_gl.webp',6,.5),roughnessMap:LT('assets/ph/marble_01_rough.webp',6,.5),color:0x7a7888,roughness:.8,envMapIntensity:.8});
  const sl=MB(new T.BoxGeometry(HB*2+36,90,HB*2+36),slabM);sl.position.y=-45.3;sl.receiveShadow=true;add(sl);
  // gold edge trim under the frame
  const trim=MB(new T.BoxGeometry(HB*2+38,3,HB*2+38),new T.MeshStandardMaterial({color:0xd7a94c,metalness:.95,roughness:.28}));trim.position.y=-1.6;add(trim);
  const rim=(w,d,x,z,kind)=>{const L=kind==='h'?1088:512,tx=tex(kind==='h'?1024:48,kind==='h'?48:1024,(c,cw,ch)=>{c.fillStyle='#3a2216';c.fillRect(0,0,cw,ch);c.fillStyle='#e8c070';c.textAlign='center';c.textBaseline='middle';c.font='700 36px "Saira Condensed",sans-serif';
    for(let i=0;i<8;i++){c.save();if(kind==='h'){c.translate((i+.5)*64*cw/(HB*2+32)+16*cw/(HB*2+32)*1+0,ch/2);if(x>0)c.rotate(0);c.rotate(z<0?PI:0);c.fillText('abcdefgh'[i],0,2)}else{c.translate(cw/2,(i+.5)*ch/8);c.rotate(x<0?PI/2:-PI/2);c.fillText(String(8-i),0,2)}c.restore()}});
   const m=new T.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:new T.Color(1,.8,.5),emissiveIntensity:.3,roughness:.4,metalness:.2});const b=MB(new T.BoxGeometry(w,5,d),[dk,dk,m,dk,dk,dk]);b.position.set(x,2.5,z);add(b)};
  rim(HB*2+32,16,0,HB+8,'h');rim(HB*2+32,16,0,-HB-8,'h');rim(16,HB*2,-HB-8,0,'v');rim(16,HB*2,HB+8,0,'v');
  // dark floor far below + cloud sea
  gnd.position.y=-150;if(gnd.material.map){gnd.material.map.dispose();gnd.material.map=null}gnd.material.color.set(0xd88a7c);gnd.material.roughness=1;gnd.material.needsUpdate=true;
  const cg=new T.IcosahedronGeometry(1,2),cm=Mt(0xffffff,{roughness:1});const cs=I(cg,cm,MOB?50:110,(o,k)=>{const a=rr()*PI*2,L=330+Math.pow(rr(),.6)*1100,w=120+rr()*260;o.position.set(Math.cos(a)*L,-95-rr()*30,Math.sin(a)*L);o.scale.set(w,28+rr()*40,w*(.6+rr()*.6));o.rotation.y=rr()*6});
  for(let k=0;k<cs.count;k++)cs.setColorAt(k,cl.setHSL(.04+rr()*.08,.5+rr()*.3,.62+rr()*.2));cs.castShadow=false}
 // ---------- pieces: Staunton silhouettes (smoothed lathe profiles) ----------
 // point = [r,y] ; third value 1 = sharp corner (spline breaks there)
 const smooth=(pts,sub=5)=>{const out=[];let run=[];const flush=()=>{if(run.length<3){run.forEach(p=>out.push([p[0],p[1]]))}else{const c=new T.CatmullRomCurve3(run.map(p=>V(p[0],p[1],0)),false,'centripetal'),q=c.getPoints((run.length-1)*sub);q.forEach(p=>out.push([Math.max(0,p.x),p.y]))}run=[]};
  pts.forEach((p,i)=>{run.push(p);if(p[2]&&i<pts.length-1){flush();run=[p]}});flush();
  // drop duplicate consecutive points
  return out.filter((p,i)=>!i||Math.hypot(p[0]-out[i-1][0],p[1]-out[i-1][1])>1e-3)};
 const foot=r=>[[0,0,1],[r*.9,0,1],[r,.07],[r,.22],[r*.9,.36],[r*.72,.46,1],[r*.66,.56],[r*.55,.72,1]];
 const prof={
  p:[...foot(1.4),[.6,.95],[.5,1.5],[.46,2.05,1],[.86,2.12,1],[.88,2.25],[.7,2.36,1],[.5,2.5,1],[.62,2.7],[.8,3.05],[.88,3.5],[.78,3.95],[.45,4.25],[0,4.34,1]],
  r:[...foot(1.58),[1.3,.9],[.98,1.5],[.86,2.4],[.86,3.5],[1.0,3.9,1],[1.38,4.12],[1.5,4.2,1],[1.5,4.7,1],[1.15,4.74,1],[1.15,4.8,1],[0,4.8,1]],
  b:[...foot(1.52),[1.1,.9],[.7,1.5],[.52,2.2,1],[.95,2.3,1],[.95,2.46],[.62,2.58,1],[.55,2.75],[.78,3.25],[.95,3.9],[.88,4.6],[.62,5.3],[.3,5.78,1],[.36,5.9],[.44,6.05],[.36,6.22],[.18,6.34],[0,6.38,1]],
  q:[...foot(1.62),[1.2,.9],[.82,1.6],[.6,2.4],[.56,3.2],[.78,4.0],[1.1,4.9],[1.34,5.7],[1.42,5.98,1],[1.42,6.1,1],[1.2,6.14,1],[.9,6.14,1],[.58,6.22],[.4,6.36,1],[.5,6.55],[.48,6.82],[.28,7.05],[0,7.12,1]],
  k:[...foot(1.66),[1.22,.9],[.84,1.6],[.62,2.4],[.58,3.3],[.82,4.2],[1.16,5.1],[1.36,5.9],[1.44,6.2,1],[1.44,6.34,1],[1.15,6.4,1],[.82,6.5],[.55,6.66,1],[.62,6.8],[.52,6.95,1],[0,6.95,1]],
  n:[...foot(1.55),[1.2,.9],[0,1.0,1]]};
const mkSet=(seg,sub,hi)=>{const geo={};for(const t of['p','r','b','q','k','n'])geo[t]=lathe(smooth(prof[t],sub),seg);
 {const NI=g=>g.index?g.toNonIndexed():g;
  const bevBox=(w,h,d,x,y,z,ry=0)=>{const g=new T.BoxGeometry(w,h,d);g.rotateY(ry);g.translate(x,y,z);return g};
  // rook battlements
  const mer=[];for(let i=0;i<6;i++){const a=i/6*PI*2,r=1.33;mer.push(bevBox(.74,.7,.36,Math.cos(a)*r,5.1,Math.sin(a)*r,-a))}
  geo.r=mergeGeometries([geo.r,...mer].map(NI));
  // queen coronet
  const cr=[];for(let i=0;i<11;i++){const a=i/11*PI*2;cr.push(new T.ConeGeometry(.17,.8,hi?8:5).translate(Math.cos(a)*1.22,6.5,Math.sin(a)*1.22));cr.push(new T.SphereGeometry(.15,hi?8:5,hi?6:4).translate(Math.cos(a)*1.22,6.95,Math.sin(a)*1.22))}geo.q=mergeGeometries([geo.q,...cr].map(NI));
  // king cross (bevelled extrusion)
  const cs=new T.Shape(),a=.2,b=.62,hh=.34;[[-a,-b],[a,-b],[a,-hh+.0],[b,-hh+.0],[b,hh*.3+.0],[a,hh*.3],[a,b+.45],[-a,b+.45],[-a,hh*.3],[-b,hh*.3],[-b,-hh],[-a,-hh]].forEach((p,i)=>i?cs.lineTo(p[0],p[1]):cs.moveTo(p[0],p[1]));
  const cx=new T.ExtrudeGeometry(cs,{depth:.22,bevelEnabled:true,bevelSize:.05,bevelThickness:.06,bevelSegments:2}).translate(0,7.75,-.11);
  geo.k=mergeGeometries([geo.k,cx,new T.SphereGeometry(.28,10,8).translate(0,6.95,0)].map(NI));
  // knight head: smooth closed outline extruded with a soft bevel
  const op=[[-1.0,.8],[-1.12,1.8],[-1.05,3.0],[-.86,4.0],[-.58,4.85],[-.46,5.45],[-.24,5.95],[-.02,5.45],[.42,5.3],[.95,4.8],[1.5,4.05],[2.0,3.5],[2.18,3.05],[2.0,2.62],[1.55,2.68],[1.15,2.5],[.72,2.1],[.88,1.4],[1.1,.8]];
  const oc=new T.CatmullRomCurve3(op.map(p=>V(p[0],p[1],0)),true,'centripetal').getPoints(hi?90:36),sh=new T.Shape();oc.forEach((p,i)=>i?sh.lineTo(p.x,p.y):sh.moveTo(p.x,p.y));
  const hd=new T.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:true,bevelSize:.3,bevelThickness:.32,bevelSegments:hi?3:1,curveSegments:2}).translate(0,.0,-.45);
  // mane ridge
  const mn=[];for(let i=0;i<9;i++){mn.push(new T.SphereGeometry(.2,8,6).scale(1,1.4,.8).translate(-1.05-.04*i%2,1.4+i*.42,0))}
  geo.n=mergeGeometries([NI(hd),NI(geo.n),...mn.map(NI)]);}return geo};
 const geo=mkSet(30,3,1),geoLo=mkSet(14,2,0);
 const SC=11,FEN='r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1',pcs=[],occ={};
 FEN.split('/').forEach((row,ri)=>{let f=0;for(const ch of row){if(/\d/.test(ch)){f+=+ch;continue}const t=ch.toLowerCase(),w=ch!==t,x=(f-3.5)*S,z=(ri-3.5)*S;pcs.push({t,w,f,r:ri,x,z});occ[f+','+ri]=1;f++}});
 const okSq=(x,z)=>far(x,z,38)&&Math.abs(x)<HB-24&&Math.abs(z)<HB-24;
 const movers=[],stat=pcs.filter(p=>okSq(p.x,p.z));
 // choose a few movers whose destination square is free
 const dirs={n:[[2,1],[1,2],[-1,2],[-2,1],[2,-1],[1,-2],[-1,-2],[-2,-1]],b:[[1,1],[2,2],[-1,1],[-2,2],[1,-1],[2,-2],[-1,-1],[-2,-2]],r:[[0,1],[0,2],[0,-1],[0,-2],[1,0],[2,0],[-1,0],[-2,0]],q:[[1,1],[2,2],[0,2],[2,0],[-1,1],[-2,0],[0,-2],[-2,-2],[3,0],[0,3]]};
 for(const p of stat.slice()){if(movers.length>=4)break;if(!dirs[p.t]||movers.some(m=>m.p.t===p.t))continue;for(const d of dirs[p.t]){const f=p.f+d[0],r=p.r+d[1];if(f<0||f>7||r<0||r>7||occ[f+','+r])continue;const x=(f-3.5)*S,z=(r-3.5)*S;if(!okSq(x,z)||![.25,.5,.75].every(u=>far(p.x+(x-p.x)*u,p.z+(z-p.z)*u,38)))continue;movers.push({p,tx:x,tz:z,ph:movers.length*4.3});stat.splice(stat.indexOf(p),1);occ[f+','+r]=1;break}}
 const dummy=new T.Object3D();
 for(const t of['p','r','b','q','k','n'])for(const w of[true,false]){const L=stat.filter(p=>p.t===t&&p.w===w);if(!L.length)continue;const m=new T.InstancedMesh(geo[t],w?matW:matB,L.length);L.forEach((p,i)=>{dummy.position.set(p.x,0,p.z);dummy.rotation.set(0,t==='n'?(w?PI/2:-PI/2):(p.f*1.7),0);dummy.scale.setScalar(SC);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.castShadow=m.receiveShadow=true;add(m)}
 const mm=movers.map(q=>{const o=SHw(MB(geo[q.p.t],q.p.w?matW:matB));o.scale.setScalar(SC);o.position.set(q.p.x,0,q.p.z);o.rotation.y=q.p.t==='n'?(q.p.w?PI/2:-PI/2):0;add(o);return o});
 upd.push((dt,t)=>{if(RM)return;movers.forEach((q,i)=>{const c=((t+q.ph)%18)/18,k=c<.5?c*2:2-c*2,s=Math.min(1,Math.max(0,(k-.2)/.6)),e=s*s*(3-2*s),o=mm[i];o.position.set(q.p.x+(q.tx-q.p.x)*e,Math.sin(e*PI)*38,q.p.z+(q.tz-q.p.z)*e);if(q.p.t==='n')o.rotation.y=(q.p.w?PI/2:-PI/2)+Math.atan2(q.tx-q.p.x,q.tz-q.p.z)*0})});
 // ---------- far skyline of giant dark pieces + floating pieces ----------
 {const dm=new T.MeshStandardMaterial({color:0x2a1f3c,roughness:.5,metalness:.2});for(const t of['p','r','b','q','k','n']){const m=I(geoLo[t],dm,MOB?5:9,(o,k)=>{const a=rr()*PI*2,L=700+rr()*500,s=25+rr()*40;o.position.set(Math.cos(a)*L,-100,Math.sin(a)*L);o.scale.setScalar(s);o.rotation.y=rr()*6});m.castShadow=false}
  const fl=[];['p','r','b','q','k','n'].forEach((t,ti)=>{const n=MOB?2:3;const m=new T.InstancedMesh(geoLo[t],ti%2?matW:matB,n);const L=[];for(let i=0;i<n;i++){const a=rr()*PI*2,R=100+rr()*260;L.push([Math.cos(a)*R,70+rr()*80,Math.sin(a)*R,rr()*6,4+rr()*4,.8+rr()*.8])}m.castShadow=false;m.frustumCulled=false;add(m);fl.push([m,L])})
  const f=t=>{for(const [m,L] of fl){L.forEach((b,i)=>{dummy.position.set(b[0],b[1]+Math.sin(t*.6+b[3])*5,b[2]);dummy.rotation.set(Math.sin(t*.3+b[3])*.4,t*.25+b[3],Math.cos(t*.25+b[3])*.3);dummy.scale.setScalar(b[4]);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.instanceMatrix.needsUpdate=true}};f(0);upd.push((dt,t)=>{if(!RM)f(t)})}
 // ---------- floating clocks ----------
 {const face=tex(256,256,(x,w,h)=>{x.fillStyle='#f4ecd8';x.beginPath();x.arc(128,128,126,0,7);x.fill();x.strokeStyle='#1c1f2a';x.lineWidth=4;x.beginPath();x.arc(128,128,112,0,7);x.stroke();x.fillStyle='#1c1f2a';x.font='700 30px "Saira Condensed",serif';x.textAlign='center';x.textBaseline='middle';const R=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];R.forEach((r,i)=>{const a=i/12*PI*2-PI/2;x.fillText(r,128+Math.cos(a)*90,128+Math.sin(a)*90)});for(let i=0;i<60;i++){const a=i/60*PI*2;x.lineWidth=i%5?1.5:3;x.beginPath();x.moveTo(128+Math.cos(a)*112,128+Math.sin(a)*112);x.lineTo(128+Math.cos(a)*104,128+Math.sin(a)*104);x.stroke()}});
  const gold=Mt(0xd8a84a,{roughness:.25,metalness:.95,emissive:0x4a2a06,emissiveIntensity:.6}),hm=Mt(0x14161e,{roughness:.4}),fm=new T.MeshBasicMaterial({map:face,side:T.DoubleSide,color:new T.Color(1.15,1.12,1.05)}),cks=[];
  const N=MOB?4:7;for(let i=0;i<N;i++){const g=new T.Group(),R=r=>r*(i%2?1:1);const s=16+rr()*14;g.add(MB(new T.CircleGeometry(s,40),fm));const rm=MB(new T.TorusGeometry(s,s*.07,10,40),gold);g.add(rm);
   const mh=MB(new T.BoxGeometry(s*.07,s*.78,s*.03).translate(0,s*.32,0),hm),hh=MB(new T.BoxGeometry(s*.1,s*.5,s*.03).translate(0,s*.2,0),hm);mh.position.z=hh.position.z=.5;g.add(mh,hh);
   const bell=MB(new T.SphereGeometry(s*.14,10,8),gold);bell.position.y=s*1.15;g.add(bell);
   const a=i/N*PI*2+.4,Rr=(i%3)*70+110+rr()*40;g.userData={a,Rr,y:55+rr()*70,mh,hh,sp:.05+rr()*.04,ph:rr()*6};add(g);cks.push(g)}
  upd.push((dt,t)=>{for(const g of cks){const u=g.userData;if(!RM)u.a+=dt*u.sp*.1;g.position.set(Math.cos(u.a)*u.Rr,u.y+Math.sin(t*.6+u.ph)*4,Math.sin(u.a)*u.Rr);g.lookAt(0,g.position.y,0);u.mh.rotation.z=-t*.9+u.ph;u.hh.rotation.z=-t*.075+u.ph}})}
 // ---------- corner lamps, light shafts, sky ----------
 {const lp=lathe([[0,0],[4,0],[4,3],[2.2,5],[1.8,40],[3,44],[2.4,48],[0,48]],16),om=new T.MeshBasicMaterial({color:new T.Color(1.6,1.1,.5)});for(const [sx,sz] of[[-1,-1],[1,-1],[-1,1],[1,1]]){const x=sx*(HB+8),z=sz*(HB+8);const m=SHw(MB(lp,matB));m.position.set(x,3,z);add(m);const o=MB(new T.SphereGeometry(5,14,10),om);o.position.set(x,56,z);add(o);const gl=new T.Sprite(new T.SpriteMaterial({map:puffT,color:new T.Color(1.4,.8,.3),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));gl.scale.set(50,50,1);gl.position.set(x,56,z);add(gl)}}
 {const gt=tex(4,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(.6,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,.55)');x.fillStyle=g;x.fillRect(0,0,w,h)});
  const bm=new T.MeshBasicMaterial({map:gt,color:new T.Color(1.2,.8,.45),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false,opacity:.06});
  for(let i=0;i<(MOB?4:7);i++){const a=rr()*PI*2,R=160+rr()*300,m=MB(new T.CylinderGeometry(20+rr()*30,55+rr()*40,520,16,1,true),bm);m.position.set(Math.cos(a)*R+120,250,Math.sin(a)*R-80);m.rotation.set(.35,0,-.3);add(m)}
  const sd=new T.Vector3(.55,.07,-.75).normalize().multiplyScalar(1100);const sm=MB(new T.CircleGeometry(60,48),new T.MeshBasicMaterial({color:new T.Color(1.05,.72,.38),fog:false}));sm.position.copy(sd);sm.lookAt(0,0,0);add(sm);
  const hl=new T.Sprite(new T.SpriteMaterial({map:puffT,color:new T.Color(1.8,.85,.4),fog:false,transparent:true,opacity:.1,blending:T.AdditiveBlending,depthWrite:false}));hl.scale.set(520,400,1);hl.position.copy(sd).multiplyScalar(.99);add(hl);
  const st=[];for(let i=0;i<(MOB?200:500);i++){const a=rr()*PI*2,e=.2+Math.pow(rr(),.7)*1.3,r=1380;st.push(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(st,3));const sp=new T.Points(g,new T.PointsMaterial({color:new T.Color(1.6,1.6,2),size:2.2,sizeAttenuation:false,fog:false,transparent:true,opacity:.85,depthWrite:false}));sp.frustumCulled=false;add(sp);
  // wispy high clouds
  const cm=[];for(let i=0;i<(MOB?14:30);i++){const a=rr()*PI*2,R=700+rr()*500,s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:cl.setHSL(.02+rr()*.8*.1+(rr()<.4?.7:0),.5,.55).clone().multiplyScalar(1.1),transparent:true,opacity:.35+rr()*.2,fog:false,depthWrite:false}));s.scale.set(500+rr()*400,120+rr()*80,1);s.position.set(Math.cos(a)*R,140+rr()*260,Math.sin(a)*R);add(s)}}
}
