// GestionCompte: sunset financial district: glass bar/line charts, minted gold coins, vault, piggy bank, bank temples, card monoliths, falling money.
export const theme={top:0x0b3a3a,bot:0xf7a63a,fog:0xc98c48,fn:110,ff:950,gr:['#144d3a','#0d3a2b',12],road:0x1a2420,line:0xfacc15,sun:0xffc878,si:3,hi:.5};
export default function build(ctx){const {T,P,th,rr,Mt,lathe,SPIN,PI,V,W,NP,SPp,SDp,scrPos,upd,RM,MOB,mergeGeometries,puffT,tex,far}=ctx;
 const at=(m,x,y,z)=>{m.position.set(x,y,z);return m};const H=mkH(ctx),M=MOB?.5:1,n=k=>Math.max(1,Math.round(k*M)),pick=a=>a[(rr()*a.length)|0],std=o=>new T.MeshStandardMaterial(o),phy=o=>new T.MeshPhysicalMaterial(o),R=(a,b)=>a+rr()*(b-a);
 const em=(c,i)=>std({color:c,emissive:c,emissiveIntensity:i,roughness:.4}),unit=new T.BoxGeometry(1,1,1).translate(0,.5,0),NI=g=>g.index?g.toNonIndexed():g;
 // ---------- canvas PBR helpers ----------
 const ANs=ctx.ANI||4,TLd=new T.TextureLoader();
 const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
 const CT=(c,srgb,rx,ry)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANs;if(srgb)t.colorSpace=T.SRGBColorSpace;if(rx)t.repeat.set(rx,ry||rx);return t};
 const LT=(u,rx,ry,srgb)=>{const t=TLd.load(u);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=ANs;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 // height canvas (red channel) -> {n: normal canvas, r: roughness canvas}
 const toMaps=(hc,s,rb,rk)=>{const w=hc.width,h=hc.height,d=hc.getContext('2d').getImageData(0,0,w,h).data,hv=new Float32Array(w*h);for(let i=0;i<w*h;i++)hv[i]=d[i*4]/255;
  const nc=document.createElement('canvas'),rc=document.createElement('canvas');nc.width=rc.width=w;nc.height=rc.height=h;const nx=nc.getContext('2d'),rx=rc.getContext('2d'),ni=nx.createImageData(w,h),ri=rx.createImageData(w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,dx=hv[y*w+(x+1)%w]-hv[y*w+(x-1+w)%w],dy=hv[((y+1)%h)*w+x]-hv[((y-1+h)%h)*w+x];let a=-dx*s,b=dy*s,c=1;const l=Math.hypot(a,b,c);a/=l;b/=l;c/=l;
   ni.data[i*4]=(a*.5+.5)*255;ni.data[i*4+1]=(b*.5+.5)*255;ni.data[i*4+2]=(c*.5+.5)*255;ni.data[i*4+3]=255;const r=Math.max(.05,Math.min(1,rb-(hv[i]-.5)*rk))*255;ri.data[i*4]=ri.data[i*4+1]=ri.data[i*4+2]=r;ri.data[i*4+3]=255}
  nx.putImageData(ni,0,0);rx.putImageData(ri,0,0);return{n:nc,r:rc}};
 const speck=(x,w,h,k,a,s)=>{for(let i=0;i<k;i++){x.globalAlpha=a*rr();x.fillStyle=rr()<.5?'#000':'#fff';const z=1+rr()*s;x.fillRect(rr()*w,rr()*h,z,z)}x.globalAlpha=1};
 const noiseMaps=(sz,k,s,rb,rk)=>{const hc=cvs(sz,sz,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);speck(x,w,h,k,.35,3);for(let i=0;i<k/12;i++){x.strokeStyle=rr()<.5?'#606060':'#a0a0a0';x.globalAlpha=.4;x.lineWidth=.6;x.beginPath();const px=rr()*w,py=rr()*h;x.moveTo(px,py);x.lineTo(px+(rr()-.5)*30,py+(rr()-.5)*30);x.stroke()}x.globalAlpha=1});return toMaps(hc,s,rb,rk)};
 // ---------- materials ----------
 const gN=noiseMaps(256,5000,1.6,.3,.5);
 const goldM=std({color:0xffc258,metalness:1,roughness:1,roughnessMap:CT(gN.r,0,3,3),normalMap:CT(gN.n,0,3,3),normalScale:new T.Vector2(.35,.35),envMapIntensity:1.5,emissive:0x3a2200,emissiveIntensity:.35});
 const brN=noiseMaps(256,9000,2.5,.34,.35);
 const steel=std({color:0xaab4b0,metalness:1,roughness:1,roughnessMap:CT(brN.r,0,4,4),normalMap:CT(brN.n,0,4,4),normalScale:new T.Vector2(.25,.25),envMapIntensity:1.3});
 const PHM=(nm,rx,ry,col,o)=>std(Object.assign({map:LT('assets/ph/'+nm+'_diff.webp',rx,ry,1),normalMap:LT('assets/ph/'+nm+'_nor_gl.webp',rx,ry),roughnessMap:LT('assets/ph/'+nm+'_rough.webp',rx,ry),color:col,roughness:1,envMapIntensity:.8},o||{}));
 const marbleM=PHM('marble_01',1,1,0xf3e8d2,{envMapIntensity:1}),wallM=PHM('sandstone_blocks_05',1,1,0xeadcbc);
 // world-scaled UV box: tile = ts world units
 const ub=(w,h,d,x,y,z,ts)=>{const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let k=0;k<4;k++){const q=f*4+k;uv.setXY(q,uv.getX(q)*dims[f][0]/ts,uv.getY(q)*dims[f][1]/ts)}return g.translate(x,y+h/2,z)};
 const pris=(()=>{const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.5,uv.getY(i)*.5);return g})();
 // ---------- sunset ----------
 const sd=new T.Vector3(.35,.075,-.93).normalize(),sunS=H.sunDisc(0,sd,0xffa83a,330);
 upd.push((dt,t,b,cam)=>{for(const s of sunS)s.position.copy(cam.position).addScaledVector(sd,1250)});
 {const cm=[0xffb347,0xff8a4a,0xe0556a,0xffd27a];for(let k=0;k<28;k++){const a=rr()*PI*2,h=60+rr()*430,q=new T.Sprite(new T.SpriteMaterial({map:puffT,color:pick(cm),transparent:true,opacity:.3+rr()*.3,depthWrite:false,fog:false}));const s=240+rr()*400;q.scale.set(s,s*.14,1);q.position.set(Math.cos(a)*1100,h,Math.sin(a)*1100);P.add(q)}}
 // ---------- ground contact (soft AO blobs, normal blending) ----------
 const aoT=CT(cvs(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(.5,'rgba(0,0,0,.4)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}),1,1);
 const aoM=new T.MeshBasicMaterial({map:aoT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),aoG=new T.PlaneGeometry(1,1).rotateX(-PI/2),AO=[];
 const ao=(x,z,w,d,ry)=>AO.push({x,y:.07,z,sx:w,sy:1,sz:d,ry:ry||0});
 // ---------- financial skyline (green glass curtain walls + gold-lit windows) ----------
 const tw=H.win(16,16,8,16,{seed:31,lit:.38,wall:'#0d2f2a',glass:'#1b5b4d',warm:'#ffd778',mull:1}),gm=std({map:tw.m,emissiveMap:tw.e,emissive:0xffffff,emissiveIntensity:1.3,roughness:1,roughnessMap:tw.r,metalness:.55,envMapIntensity:1.6});
 {const vs=[[18,80,18],[24,56,20],[14,120,14],[28,40,22],[20,160,20]],it=vs.map(()=>[]),cr=[],tp=[];
  const tower=(w,h,d)=>{const gs=[H.boxUV(w,h,d,25.6,57.6),H.boxUV(w*.74,h*.05+3,d*.74,25.6,57.6).translate(0,h,0)];if(h>100){const sp=new T.CylinderGeometry(.18,.5,h*.08,6).translate(0,h+h*.05+3+h*.04,0),uv=sp.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.03,.03);gs.push(sp)}return mergeGeometries(gs)};
  for(let k=0;k<n(26);k++){const vi=(rr()*vs.length)|0,[w,h,d]=vs[vi],p=H.place(40,170,Math.max(w,d)*.8);if(!p)continue;it[vi].push({x:p.x,z:p.z,ry:p.ry});cr.push({x:p.x,y:h+.1,z:p.z,ry:p.ry,sx:w*.74+.4,sy:.35,sz:d*.74+.4});if(h>100)tp.push(p.x,h+h*.05+h*.08+4,p.z)}
  vs.forEach(([w,h,d],i)=>H.mk(tower(w,h,d),gm,it[i]));H.mk(unit,em(0xffc640,2.4),cr,false);H.glow(tp,0xff3a2a,12,.8);
  const fv=[[30,180,30],[22,130,22],[38,250,32],[26,100,26],[20,300,20]],fi=fv.map(()=>[]),ft=[];for(let k=0;k<n(110);k++){const a=rr()*PI*2,r=440+rr()*480,vi=(rr()*5)|0;fi[vi].push({x:Math.cos(a)*r,z:Math.sin(a)*r,ry:rr()*PI,s:.8+rr()*.5});if(vi>=2)ft.push(Math.cos(a)*r,fv[vi][1]+4,Math.sin(a)*r)}
  fv.forEach(([w,h,d],i)=>H.mk(tower(w,h,d),gm,fi[i],false));H.glow(ft,0xff4030,22,.85)}
 // ---------- bank temples (marble columns with real fluting, sandstone cella) ----------
 {const mg=[],wg=[],gg=[],pg=[],cg=[];
  mg.push(ub(38,.7,22,0,0,0,14),ub(36,.7,20.5,0,.7,0,14),ub(34,.7,19,0,1.4,0,14),ub(33,1.4,17,0,16.1,0,14),ub(34,.5,18,0,17.5,0,14));
  wg.push(ub(30,14,12,0,2.1,-3,12));
  // fluted column: smooth lathe profile + 12 flutes
  const col=(()=>{const pr=[[0,0],[1.5,0],[1.55,.25],[1.35,.45],[1.15,.55],[1.05,.9],[1.0,3],[.9,12],[.95,13.0],[1.15,13.2],[1.45,13.5],[1.5,14],[0,14]],g=lathe(pr,32),p=g.attributes.position;
   for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>1.1&&y<12.6){const x=p.getX(i),z=p.getZ(i),a=Math.atan2(z,x),f=Math.pow(Math.abs(Math.cos(a*6)),.55),k=1-.075*(1-f);p.setX(i,x*k);p.setZ(i,z*k)}}g.computeVertexNormals();return g})();
  for(let i=0;i<8;i++){const x=-13+i*26/7;cg.push(col.clone().translate(x,2.1,6.4));gg.push(ub(3,.5,3,x,16.1-.5,6.4,3))}
  const pr=pris.clone().scale(33,5.5,17).translate(0,18.9,0);pg.push(pr);gg.push(ub(34,.35,18,0,18.5,0,3),ub(1.2,.3,.3,0,22,8.7,3));
  const win=[];for(let i=0;i<6;i++){const x=-11+i*22/5;win.push(ub(2,5.5,.3,x,4,3.1,3));gg.push(ub(2.5,.3,.45,x,9.5,3.1,3),ub(2.5,.3,.45,x,3.8,3.1,3))}gg.push(ub(5,8,.4,0,2.1,3,3));
  const bt=tex(512,64,(x,w,h)=>{x.fillStyle='#10261f';x.fillRect(0,0,w,h);x.fillStyle='#ffd35a';x.font='800 44px "Saira Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('BANQUE  ·  CAISSE D’ÉPARGNE',w/2,h/2+2)}),sgn=new T.PlaneGeometry(20,2.4).translate(0,16.7+.7,8.62);
  const it=[];for(let k=0;k<n(4);k++){const s=k===0?1.5:R(.8,1.1),p=H.place(k===0?70:45,k===0?120:130,32*s);if(!p)continue;it.push({x:p.x,z:p.z,ry:p.ry,s});ao(p.x,p.z,50*s,34*s,p.ry)}
  H.mk(mergeGeometries([...mg,...cg].map(NI)),marbleM,it);H.mk(mergeGeometries(pg.map(NI)),marbleM,it);H.mk(mergeGeometries(wg.map(NI)),wallM,it);H.mk(mergeGeometries(gg.map(NI)),goldM,it,false);H.mk(mergeGeometries(win.map(NI)),em(0xffcf6a,1.4),it,false);H.mk(sgn,new T.MeshStandardMaterial({map:bt,emissiveMap:bt,emissive:0xffffff,emissiveIntensity:1.2}),it,false)}
 // ---------- glass chart sculptures: bars, candles, line ----------
 const glassGrad=(c1,c2)=>CT(cvs(8,128,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,w,h)}),1,1);
 const enamel=(col,hi,lo)=>phy({color:col,emissive:0xffffff,emissiveMap:glassGrad(hi,lo),emissiveIntensity:.55,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.6});
 const gM=enamel(0x1fa85c,'#22c55e','#0b3d22'),yM=enamel(0xd9a21a,'#fbbf24','#5a3c05'),rM=enamel(0xc23030,'#ef4444','#4a0f0f'),baseM=std({color:0x16352c,metalness:.85,roughness:.28,envMapIntensity:1.2});
 const cap=(()=>{const s=new T.Shape(),r=.5,a=1.6;s.moveTo(-a+r,-a);s.lineTo(a-r,-a);s.quadraticCurveTo(a,-a,a,-a+r);s.lineTo(a,a-r);s.quadraticCurveTo(a,a,a-r,a);s.lineTo(-a+r,a);s.quadraticCurveTo(-a,a,-a,a-r);s.lineTo(-a,-a+r);s.quadraticCurveTo(-a,-a,-a+r,-a);const g=new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:2,curveSegments:4});g.rotateX(-PI/2);return g})();
 {const G=[],Y=[],Rd=[],B=[],C=[],K=[];const place=(cx,cz,ry,lx,y,sx,sy,sz,arr)=>{const c=Math.cos(ry),s=Math.sin(ry);arr.push({x:cx+c*lx,y,z:cz-s*lx,ry,sx,sy,sz})};
  const cp=(cx,cz,ry,lx,y,w,arr)=>{const c=Math.cos(ry),s=Math.sin(ry);C.push({x:cx+c*lx,y,z:cz-s*lx,ry,sx:w/3.2,sy:1,sz:w/3.2})};
  for(let k=0;k<n(6);k++){const p=H.place(32,120,24);if(!p)continue;const N=8,sp=5;B.push({x:p.x,z:p.z,ry:p.ry,sx:N*sp+3,sy:.8,sz:6});ao(p.x,p.z,N*sp+12,16,p.ry);for(let i=0;i<N;i++){const h=5+i/(N-1)*30*(.75+rr()*.5),lx=(i-(N-1)/2)*sp;place(p.x,p.z,p.ry,lx,.8,3,h,3,i===N-2&&k%2?Rd:(i%4===3?Y:G));cp(p.x,p.z,p.ry,lx,.8+h,3.2)}}
  for(let k=0;k<n(3);k++){const p=H.place(34,120,24);if(!p)continue;B.push({x:p.x,z:p.z,ry:p.ry,sx:50,sy:.8,sz:6});ao(p.x,p.z,60,16,p.ry);let v=10+rr()*6;for(let i=0;i<12;i++){const d=(rr()-.42)*9,o=v,c=Math.max(4,v+d);v=c;const up=c>=o,lo=Math.min(o,c),hi=Math.max(o,c),lx=(i-5.5)*4;place(p.x,p.z,p.ry,lx,.8+lo,2.2,Math.max(1,hi-lo),2.2,up?G:Rd);place(p.x,p.z,p.ry,lx,.8+lo-2.5,.3,hi-lo+6,.3,K)}}
  H.mk(unit,gM,G,false);H.mk(unit,yM,Y,false);H.mk(unit,rM,Rd,false);H.mk(unit,steel,K,false);H.mk(new T.BoxGeometry(1,1,1).translate(0,.5,0),baseM,B);H.mk(cap,steel,C,false);
  upd.push((dt,t)=>{gM.emissiveIntensity=.5+Math.sin(t*1.4)*.12;yM.emissiveIntensity=.55+Math.sin(t*1.1+1)*.14})}
 {const lm=goldM,dm=goldM,lineGeo=[];
  for(let k=0;k<n(3);k++){const p=H.place(36,110,38);if(!p)continue;const pts=[];let y=6;for(let i=0;i<14;i++){y=Math.max(4,y+(rr()-.35)*7+1.2);pts.push(V((i-6.5)*5.4,y,0))}const cv=new T.CatmullRomCurve3(pts),g=new T.Group();g.position.set(p.x,0,p.z);g.rotation.y=p.ry;ao(p.x,p.z,88,12,p.ry);
   g.add(new T.Mesh(new T.TubeGeometry(cv,90,.5,10,false),lm));
   const vb=[];pts.forEach(q=>vb.push(new T.CylinderGeometry(.12,.16,q.y,8).translate(q.x,q.y/2,0)));g.add(new T.Mesh(mergeGeometries(vb),steel));
   const nd=new T.InstancedMesh(new T.SphereGeometry(.95,12,8),dm,pts.length);pts.forEach((q,i)=>{const o=new T.Object3D();o.position.copy(q);o.updateMatrix();nd.setMatrixAt(i,o.matrix)});g.add(nd);
   const last=pts[pts.length-1],ar=new T.Mesh(new T.ConeGeometry(2,5,16),gM);ar.position.set(last.x+2,last.y+2,0);ar.rotation.z=-PI/2+.6;g.add(ar);g.add(at(new T.Mesh(new T.BoxGeometry(80,.5,.9),baseM),0,-.2,0));P.add(g);
   upd.push((dt,t)=>{ar.position.y=last.y+2+Math.sin(t*2+k)*.8})}}
 // ---------- gold: minted coin stacks (milled edge, embossed faces) + ingot pyramids ----------
 const coinH=(bi)=>cvs(512,512,(x,w,h)=>{const c=w/2;x.fillStyle='#808080';x.fillRect(0,0,w,h);
   const ring=(r0,r1,v)=>{x.fillStyle=v;x.beginPath();x.arc(c,c,r1,0,PI*2);x.arc(c,c,r0,0,PI*2,true);x.fill('evenodd')};
   x.fillStyle='#707070';x.beginPath();x.arc(c,c,c-34,0,PI*2);x.fill();
   ring(c-34,c-6,'#c4c4c4');ring(c-8,c-1,'#a0a0a0');ring(c-44,c-34,'#9a9a9a');
   if(bi){ring(150,162,'#b8b8b8');x.fillStyle='#787878';x.beginPath();x.arc(c,c,150,0,PI*2);x.fill()}
   x.fillStyle='#e8e8e8';x.textAlign='center';x.textBaseline='middle';
   if(bi){x.font='800 190px "Saira Condensed",serif';x.fillText('€',c,c+8);x.font='700 54px "Saira Condensed",serif';x.fillText('2',c,c+98)}else{x.font='800 260px "Saira Condensed",serif';x.fillText('€',c,c+10);x.font='700 40px "Saira Condensed",serif';x.fillText('★',c,c+110)}
   for(let i=0;i<12;i++){const a=i/12*PI*2;x.font='700 34px serif';x.fillText('★',c+Math.cos(a)*(c-72),c+Math.sin(a)*(c-72))}
   speck(x,w,h,2500,.3,2)});
 const coinC=(bi)=>cvs(512,512,(x,w,h)=>{const c=w/2;x.fillStyle=bi?'#d9ad45':'#e6b842';x.fillRect(0,0,w,h);const g=x.createRadialGradient(c*.8,c*.7,20,c,c,c);g.addColorStop(0,'rgba(255,245,200,.28)');g.addColorStop(1,'rgba(90,50,0,.3)');x.fillStyle=g;x.fillRect(0,0,w,h);
   if(bi){const g2=x.createLinearGradient(0,0,w,h);g2.addColorStop(0,'#e9ecee');g2.addColorStop(.5,'#b6bcc0');g2.addColorStop(1,'#dfe3e5');x.fillStyle=g2;x.beginPath();x.arc(c,c,150,0,PI*2);x.fill()}speck(x,w,h,3500,.15,2)});
 const mkCoinMats=(bi)=>{const fm=toMaps(coinH(bi),5,.42,.9),cc=coinC(bi),fc=CT(cc,1),fN=CT(fm.n,0),fR=CT(fm.r,0);
  const eh=cvs(512,16,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<110;i++){const px=i*w/110;x.fillStyle='#d0d0d0';x.fillRect(px,0,w/110*.5,h);x.fillStyle='#303030';x.fillRect(px+w/110*.5,0,w/110*.2,h)}}),em2=toMaps(eh,3,.36,.4);
  const face=std({map:fc,normalMap:fN,roughnessMap:fR,normalScale:new T.Vector2(.9,.9),color:0xffffff,metalness:1,roughness:1,envMapIntensity:1.5,emissive:0x3a2200,emissiveIntensity:.3});
  const edge=std({color:bi?0xd9ad45:0xe6b842,normalMap:CT(em2.n,0,1,1),roughnessMap:CT(em2.r,0,1,1),normalScale:new T.Vector2(1.2,1.2),metalness:1,roughness:1,envMapIntensity:1.5,emissive:0x3a2200,emissiveIntensity:.3});
  edge.normalMap.repeat.set(1,1);return[edge,face,face]};
 const coinG=new T.CylinderGeometry(1.5,1.5,.34,18).translate(0,.17,0),coinM=mkCoinMats(0);
 {const it=[];const stk=[4,7,11];for(const Nn of stk)for(let k=0;k<n(11);k++){const p=H.place(11,110,3.2);if(!p)continue;const s=R(1,1.9);ao(p.x,p.z,s*5.2,s*5.2);const lean=rr()<.3;for(let i=0;i<Nn;i++)it.push({x:p.x+(rr()-.5)*.3*s,y:i*.345*s,z:p.z+(rr()-.5)*.3*s,ry:rr()*6,s})}
  const cm=new T.InstancedMesh(coinG,coinM,it.length),o=new T.Object3D();it.forEach((q,i)=>{o.position.set(q.x,q.y,q.z);o.rotation.set(0,q.ry,0);o.scale.setScalar(q.s);o.updateMatrix();cm.setMatrixAt(i,o.matrix)});cm.castShadow=cm.receiveShadow=true;P.add(cm);
  // ingots: tapered bars with bevelled edges
  const sh=new T.Shape();sh.moveTo(-1.5,-.75);sh.lineTo(1.5,-.75);sh.lineTo(1.5,-.75);sh.lineTo(1.5,-.75);sh.lineTo(-1.5,-.75);
  const ig=(()=>{const s=new T.Shape(),a=1.35,b=.62;s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:.7,bevelEnabled:true,bevelSize:.13,bevelThickness:.13,bevelSegments:3,curveSegments:3});g.rotateX(-PI/2);g.translate(0,.2,0);return g})();
  const ing=[];for(let l=0;l<4;l++)for(let i=0;i<4-l;i++)for(let j=0;j<3-Math.min(l,2);j++)ing.push(ig.clone().translate((i-(3-l)/2)*3.1,l*1.02,(j-(2-Math.min(l,2))/2)*1.55));
  const it2=[];for(let k=0;k<n(10);k++){const p=H.place(12,100,6);if(!p)continue;const s=R(1,1.8);it2.push({x:p.x,z:p.z,ry:p.ry,s});ao(p.x,p.z,s*14,s*9,p.ry)}H.mk(mergeGeometries(ing),goldM,it2,true)}
 // ---------- giant euro coins (bimetal, spinning) + card monoliths ----------
 {const bm=mkCoinMats(1),cn=n(12),gp=[],gI=new T.InstancedMesh(coinG,bm,cn),sp=[];
  for(let k=0;k<cn;k++){const p=H.place(14,70,6);if(!p){sp.push(null);continue}const s=R(3,6);sp.push({x:p.x,y:s*1.5+R(2,9),z:p.z,s,w:.7+rr()*.6,ph:rr()*6});ao(p.x,p.z,s*1.2,s*1.2);gp.push(p.x,s*1.5+4,p.z)}
  const o=new T.Object3D(),setC=t=>{let i=0;sp.forEach(q=>{if(!q){o.scale.setScalar(.0001);o.updateMatrix();gI.setMatrixAt(i++,o.matrix);return}o.position.set(q.x,q.y+Math.sin(t*.8+q.ph)*.5,q.z);o.rotation.order='YXZ';o.rotation.set(PI/2,t*q.w+q.ph,0);o.scale.setScalar(q.s*1.0);o.updateMatrix();gI.setMatrixAt(i++,o.matrix)});gI.instanceMatrix.needsUpdate=true};
  setC(0);gI.frustumCulled=false;gI.castShadow=true;P.add(gI);if(!RM)upd.push((dt,t)=>setC(t));
  // stands for the standing coins
  const cardT=(c1,c2,txt)=>{const a=CT(cvs(256,400,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#e9d28a';x.beginPath();x.roundRect(30,40,62,48,8);x.fill();x.strokeStyle='#8a6a1a';x.lineWidth=2;x.strokeRect(36,50,50,28);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=5;for(let i=0;i<3;i++){x.beginPath();x.arc(176,64,16+i*12,-.9,.9);x.stroke()}x.fillStyle='#fff';x.font='700 34px "Saira Condensed",sans-serif';x.textAlign='left';x.fillText('4829  1175',30,190);x.fillText('6021  3394',30,232);x.font='600 22px Saira,sans-serif';x.fillText(txt,30,330);x.fillStyle='rgba(255,255,255,.7)';x.font='600 18px Saira,sans-serif';x.fillText('VALIDE 12/29',30,360)}),1);
   const hc=cvs(256,400,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);x.fillStyle='#d0d0d0';x.beginPath();x.roundRect(30,40,62,48,8);x.fill();x.font='700 34px "Saira Condensed",sans-serif';x.fillText('4829  1175',30,190);x.fillText('6021  3394',30,232);x.font='600 22px Saira,sans-serif';x.fillText(txt,30,330)}),mp=toMaps(hc,3,.32,.5);return[a,CT(mp.n,0),CT(mp.r,0)]};
  const cs=[cardT('#0f5a3c','#0a2e26','GESTIONCOMPTE'),cardT('#c8901a','#6a4300','PREMIUM')].map(([a,nn,rg])=>phy({map:a,normalMap:nn,roughnessMap:rg,normalScale:new T.Vector2(.7,.7),roughness:1,metalness:.4,clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:1.3,emissive:0xffffff,emissiveMap:a,emissiveIntensity:.18}));
  const cardG=(()=>{const s=new T.Shape(),w=4,h=6.3,r=.75;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);const g=new T.ExtrudeGeometry(s,{depth:.22,bevelEnabled:true,bevelSize:.1,bevelThickness:.09,bevelSegments:2,curveSegments:5});g.translate(0,0,-.11);const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/8+.5,p.getY(i)/12.6+.5);return g})();
  const bsg=new T.CylinderGeometry(2.2,3,1,32);
  for(let k=0;k<n(10);k++){const p=H.place(16,95,6);if(!p)continue;const s=R(.9,1.5),g=new T.Group(),b=new T.Mesh(cardG,cs[k%2]);b.scale.setScalar(s);b.position.y=6.8*s+1.3;b.castShadow=true;g.add(b);const bs=new T.Mesh(bsg,steel);bs.scale.set(s,1,s);bs.position.y=.5;g.add(bs);const nk=new T.Mesh(new T.CylinderGeometry(.35*s,.5*s,6.6*s,10),steel);nk.position.y=1+3*s;g.add(nk);g.position.set(p.x,0,p.z);g.rotation.y=p.ry;P.add(g);ao(p.x,p.z,8.5*s,8.5*s);if(!RM)upd.push((dt,t)=>{b.rotation.y=Math.sin(t*.4+k*1.7)*.8})}}
 // ---------- vault door hero ----------
 {const p=H.place(50,95,30);if(p){const g=new T.Group(),sc=1.25,conc=(()=>{const m=noiseMaps(256,12000,2,.85,.4);return std({color:0x6a746f,normalMap:CT(m.n,0,3,2),roughnessMap:CT(m.r,0,3,2),roughness:1})})();
   g.add(at(new T.Mesh(ub(46,40,8,0,0,0,10),conc),0,0,-6));
   const fr=new T.Mesh(new T.TorusGeometry(14.5,2.4,14,48),steel);fr.position.y=16;g.add(fr);
   const door=new T.Mesh(new T.CylinderGeometry(12.6,12.6,3,48).rotateX(PI/2),steel);door.position.set(0,16,1);g.add(door);
   for(const r of[10,7,3.6]){const t=new T.Mesh(new T.TorusGeometry(r,.32,10,64),goldM);t.position.set(0,16,2.6);g.add(t)}
   const bolts=[];for(let i=0;i<16;i++){const a=i/16*PI*2;bolts.push(new T.CylinderGeometry(.55,.55,2.4,12).rotateX(PI/2).translate(Math.cos(a)*11.4,16+Math.sin(a)*11.4,2.4),new T.SphereGeometry(.6,10,6,0,PI*2,0,PI/2).rotateX(PI/2).translate(Math.cos(a)*11.4,16+Math.sin(a)*11.4,3.6))}g.add(new T.Mesh(mergeGeometries(bolts.map(NI)),goldM));
   const wheel=new T.Group();wheel.position.set(0,16,3.6);for(let i=0;i<3;i++){const s=new T.Mesh(new T.CylinderGeometry(.38,.38,11,10),goldM);s.rotation.z=i*PI/3+PI/2;const kn=new T.Mesh(new T.SphereGeometry(.85,12,10),goldM);kn.position.x=5.5;kn.rotation.z=0;s.add(kn);wheel.add(s)}wheel.add(new T.Mesh(new T.TorusGeometry(5.6,.4,10,40),goldM),new T.Mesh(new T.CylinderGeometry(1.7,1.7,2,24).rotateX(PI/2),goldM));g.add(wheel);
   g.add(at(new T.Mesh(ub(30,1,10,0,0,0,12),marbleM),0,0,6));g.position.set(p.x,0,p.z);g.rotation.y=p.ry;g.scale.setScalar(sc);P.add(g);ao(p.x,p.z,56,24,p.ry);upd.push((dt,t)=>{if(!RM)wheel.rotation.z=Math.sin(t*.4)*1.5})}}
 // ---------- piggy bank hero at the heart of the loop ----------
 {const pk=phy({color:0xf59ab0,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.4,emissive:0x5a1020,emissiveIntensity:.12}),dk=Mt(0x4a1a2a,{roughness:.3}),pig=new T.Group();
   const body=new T.SphereGeometry(1,40,26).scale(14,10.5,10).translate(0,14,0),snout=new T.CylinderGeometry(3.2,3.6,3.2,28).rotateZ(PI/2).translate(14.4,13,0),ear=(z)=>new T.ConeGeometry(2.6,4.6,12).rotateZ(-.4).rotateX(z*.5).translate(8.5,23.6,z*5.2);
   const leg=(x,z)=>new T.CylinderGeometry(2.2,2.7,6.5,20).translate(x,3.4,z),tail=new T.TorusGeometry(2,.5,10,20,PI*1.5).translate(-14.2,16,0);
   pig.add(new T.Mesh(mergeGeometries([body,snout,ear(1),ear(-1),leg(7.5,5.2),leg(7.5,-5.2),leg(-7.5,5.2),leg(-7.5,-5.2),tail]),pk));
   pig.add(new T.Mesh(mergeGeometries([new T.SphereGeometry(.9,12,10).translate(12.2,17.4,4.4),new T.SphereGeometry(.9,12,10).translate(12.2,17.4,-4.4),new T.SphereGeometry(.55,10,8).translate(16.1,13.8,1.1),new T.SphereGeometry(.55,10,8).translate(16.1,13.8,-1.1)]),dk));
   pig.add(at(new T.Mesh(new T.BoxGeometry(7,.7,1.4),dk),-1,24.5,0));
   const fc=new T.Mesh(coinG,coinM);fc.scale.setScalar(2.4/1.5);fc.rotation.z=PI/2;pig.add(fc);
   const pod=new T.Mesh(new T.CylinderGeometry(26,29,3,48),std({color:0x1a3a30,metalness:.5,roughness:.35,envMapIntensity:1.2}));pod.position.y=1.5;pod.receiveShadow=true;P.add(pod);for(const r of[27,34]){const t=new T.Mesh(new T.TorusGeometry(r,.32,10,96),goldM);t.rotation.x=PI/2;t.position.y=3.1;P.add(t)}
   pig.scale.setScalar(1.25);pig.position.y=3;pig.traverse(o=>{if(o.isMesh)o.castShadow=true});P.add(pig);ao(0,0,100,100);H.glow([0,30,0],0xffb030,70,.2);
   upd.push((dt,t)=>{if(RM)return;pig.rotation.y=Math.sin(t*.25)*.35;const u=(t*.45)%1;fc.position.set(-1,60-u*35,0);fc.rotation.y=t*4;fc.visible=u<.97});
   const ring=[];for(let k=0;k<14;k++){const a=k/14*PI*2;ring.push({x:Math.cos(a)*40,z:Math.sin(a)*40,ry:a,s:1.6})}const rg=[];for(let i=0;i<8;i++)rg.push(coinG.clone().translate(0,i*.345,0));
   const rc=new T.InstancedMesh(coinG,coinM,ring.length*8),o=new T.Object3D();let q=0;ring.forEach(r=>{for(let i=0;i<8;i++){o.position.set(r.x,i*.345*1.6,r.z);o.rotation.set(0,r.ry+i*.7,0);o.scale.setScalar(1.6);o.updateMatrix();rc.setMatrixAt(q++,o.matrix)}});P.add(rc)}
 // ---------- stock tickers ----------
 {const tt=tex(1024,64,(x,w,h)=>{x.fillStyle='#07140f';x.fillRect(0,0,w,h);x.font='800 36px "Saira Condensed",sans-serif';x.textBaseline='middle';let px=10,s=3;const r=()=>(s=(s*16807)%2147483647)/2147483647;const cd=['ORX','VLT','AUR','NMB','GLD','EPG','FNX','CAP','BNK','TRX'];while(px<w-120){const up=r()>.38,v=(r()*3).toFixed(2);x.fillStyle='#e8f0ec';x.fillText(cd[(r()*10)|0],px,h/2);px+=62;x.fillStyle=up?'#4ade80':'#f87171';x.fillText((up?'▲ +':'▼ -')+v+'%',px,h/2);px+=122}});tt.wrapS=T.RepeatWrapping;
   const tm=std({map:tt,emissiveMap:tt,emissive:0xffffff,emissiveIntensity:1.3,roughness:.4}),pl=[],bd=[],fm=[];for(let k=0;k<n(7);k++){const p=H.place(14,50,9);if(!p)continue;bd.push({x:p.x,y:8,z:p.z,ry:p.ry});fm.push({x:p.x,y:8,z:p.z,ry:p.ry});ao(p.x,p.z,16,5,p.ry);pl.push({x:p.x-Math.cos(p.ry)*7,y:0,z:p.z+Math.sin(p.ry)*7,sx:.5,sy:8,sz:.5},{x:p.x+Math.cos(p.ry)*7,y:0,z:p.z-Math.sin(p.ry)*7,sx:.5,sy:8,sz:.5})}
   H.mk(new T.BoxGeometry(18,2.6,.5).translate(0,1.3,0),tm,bd,false);H.mk(new T.BoxGeometry(18.6,3.2,.4).translate(0,1.3,-.35),baseM,fm,false);H.mk(new T.CylinderGeometry(.5,.5,1,10).translate(0,.5,0),steel,pl,false);upd.push((dt,t)=>{if(!RM)tt.offset.x=(t*.04)%1})}
 // ---------- trees (clustered foliage) + lamps ----------
 {const tr=[],fo=[];for(let k=0;k<n(100);k++){const p=H.place(9,150,3);if(!p)continue;const s=R(.8,1.5);tr.push({x:p.x,z:p.z,sx:.4*s,sy:2.4*s,sz:.4*s});fo.push({x:p.x,y:1.4*s,z:p.z,ry:rr()*6,s,sy:s*R(1.1,1.7),c:pick([0x1f6b46,0x2a7d4f,0x174f38,0x3a8a4a])});if(k%3===0)ao(p.x,p.z,5*s,5*s)}
  const fg=(()=>{const gs=[];for(const [x,y,z,r] of[[0,1.7,0,1.9],[.55,3.2,.2,1.55],[-.4,4.5,-.1,1.2],[.1,5.5,0,.75],]){const g=new T.IcosahedronGeometry(r,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1+(Math.sin(p.getX(i)*7+p.getY(i)*3)*.5+Math.cos(p.getZ(i)*6+p.getY(i)*5)*.5)*.1;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k*1.15,p.getZ(i)*k)}g.translate(x,y,z);gs.push(g.toNonIndexed())}const g=mergeGeometries(gs);g.computeVertexNormals();return g})();
  H.mk(new T.CylinderGeometry(.6,1,1,8).translate(0,.5,0),Mt(0x4a3320,{roughness:.95}),tr,false);H.mk(fg,std({color:0xffffff,roughness:.9,envMapIntensity:.5,flatShading:false}),fo,true);
  const pl=[],gl=[],hd=[],ar=[],cp=[];for(let i=5;i<NP;i+=12){const s=(i/12|0)%2?1:-1,x=SPp[i].x+SDp[i].x*s*(W+2.2),z=SPp[i].z+SDp[i].z*s*(W+2.2);if(H.nearScr(x,z,10))continue;pl.push({x,z,sx:1,sy:1,sz:1});hd.push({x,y:5.7,z,s:.62});gl.push(x,5.8,z);cp.push({x,y:6.25,z,s:1});const ry=Math.atan2(-s*SDp[i].x,-s*SDp[i].z);ar.push({x,y:5.5,z,ry,s:1});ao(x,z,2.4,2.4)}
  H.mk(new T.CylinderGeometry(.14,.26,5.6,10).translate(0,2.8,0),steel,pl,false);H.mk(new T.TorusGeometry(.34,.07,6,14).rotateX(PI/2).translate(0,.2,0),steel,ar,false);
  H.mk(new T.SphereGeometry(1,14,10),new T.MeshStandardMaterial({color:0xfff0c8,emissive:0xffd770,emissiveIntensity:2.6,roughness:.3}),hd,false);H.mk(new T.ConeGeometry(.78,.5,14).translate(0,0,0),steel,cp,false);H.glow(gl,0xffb840,6,.75)}
 // ---------- falling coins and banknotes around the rider ----------
 {const NC=n(90),NB=n(70),cm=new T.InstancedMesh(new T.CylinderGeometry(.5,.5,.1,16).rotateX(PI/2),goldM,NC);
  const note=CT(cvs(256,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#7fd89a');g.addColorStop(1,'#3f9d66');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='rgba(20,70,40,.5)';x.lineWidth=1;for(let i=0;i<9;i++){x.beginPath();x.ellipse(70,64,12+i*6,10+i*5,0,0,PI*2);x.stroke()}x.strokeStyle='#1f6a3c';x.lineWidth=5;x.strokeRect(6,6,w-12,h-12);x.fillStyle='#14502c';x.font='800 60px "Saira Condensed",serif';x.textAlign='center';x.textBaseline='middle';x.fillText('50',184,50);x.font='800 52px serif';x.fillText('€',70,66);x.font='700 16px Saira,sans-serif';x.fillText('BANQUE',184,96)}),1);
  const bm=new T.InstancedMesh(new T.PlaneGeometry(1.6,.8,4,1),std({map:note,side:T.DoubleSide,roughness:.7,emissive:0x1d6a3a,emissiveMap:note,emissiveIntensity:.35}),NB);const bp=bm.geometry.attributes.position;for(let i=0;i<bp.count;i++)bp.setZ(i,Math.sin(bp.getX(i)*2.5)*.06);bm.geometry.computeVertexNormals();
  cm.frustumCulled=bm.frustumCulled=false;P.add(cm,bm);
  const mk=N=>Array.from({length:N},()=>({x:R(-50,50),y:R(0,38),z:R(-50,50),v:R(2,5),a:R(0,6),w:R(1,4),b:R(0,6)})),cs=mk(NC),bs=mk(NB),o=new T.Object3D(),wr=(v,c)=>((v-c+50)%100+100)%100-50;
  const up=(dt,t,b)=>{const f=(m,L)=>{L.forEach((q,i)=>{q.y-=q.v*dt;if(q.y<0)q.y+=38;o.position.set(b.x+wr(q.x,b.x),q.y,b.z+wr(q.z,b.z));o.rotation.set(q.a+t*q.w,q.b+t*q.w*.7,0);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true};f(cm,cs);f(bm,bs)};up(0,0,{x:0,z:0});upd.push((dt,t,b)=>{if(!RM)up(dt,t,b)})}
 // ground-contact blobs
 H.mk(aoG,aoM,AO,false);
}
// ---- shared helpers (duplicated per env file) ----
function mkH(ctx){const {T,P,rr,SPp,SDp,NP,W,far,scrPos,PI,tex,puffT,mergeGeometries}=ctx;const H={occ:[]};
 H.nearScr=(x,z,d)=>{for(const q of scrPos)if((q.x-x)**2+(q.z-z)**2<d*d)return true;return false};
 H.free=(x,z,rad,m)=>{if(!far(x,z,m))return false;for(const q of H.occ){const d=rad+q.r;if((q.x-x)**2+(q.z-z)**2<d*d)return false}H.occ.push({x,z,r:rad});return true};
 H.place=(m0,m1,rad,tries=50)=>{for(let t=0;t<tries;t++){const i=(rr()*NP)|0,s=rr()<.5?-1:1,o=m0+rr()*(m1-m0),x=SPp[i].x+SDp[i].x*s*o,z=SPp[i].z+SDp[i].z*s*o;if(!H.free(x,z,rad,Math.max(m0*.8,W+rad+1)))continue;return{x,z,i,s,o,ry:Math.atan2(-s*SDp[i].x,-s*SDp[i].z)}}return null};
 H.mk=(geo,mat,items,sh=true)=>{if(!items.length)return null;const m=new T.InstancedMesh(geo,mat,items.length),o=new T.Object3D(),c=new T.Color();items.forEach((it,k)=>{o.position.set(it.x,it.y||0,it.z);o.rotation.set(it.rx||0,it.ry||0,it.rz||0);const s=it.s==null?1:it.s;o.scale.set(it.sx==null?s:it.sx,it.sy==null?s:it.sy,it.sz==null?s:it.sz);o.updateMatrix();m.setMatrixAt(k,o.matrix);if(it.c!=null)m.setColorAt(k,c.set(it.c))});m.castShadow=m.receiveShadow=sh;P.add(m);return m};
 H.glow=(flat,col,size,op=1)=>{if(!flat.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(flat,3));const p=new T.Points(g,new T.PointsMaterial({map:puffT,color:col,size,sizeAttenuation:true,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false}));p.frustumCulled=false;P.add(p);return p};
 H.boxUV=(w,h,d,cw,ch)=>{const g=new T.BoxGeometry(w,h,d).translate(0,h/2,0),uv=g.attributes.uv;for(let f=0;f<6;f++){const sx=f<2?d/cw:(f<4?.001:w/cw),sy=f<2||f>3?h/ch:.001;for(let k=0;k<4;k++){const q=f*4+k;if(f>=2&&f<4)uv.setXY(q,.03,.03);else uv.setXY(q,uv.getX(q)*sx,uv.getY(q)*sy)}}return g};
 H.bar=(a,b,t)=>{const l=a.distanceTo(b),g=new T.BoxGeometry(t,t,l),o=new T.Object3D();o.position.copy(a).add(b).multiplyScalar(.5);o.lookAt(b);o.updateMatrix();g.applyMatrix4(o.matrix);return g};
 H.win=(cw,ch,nx,ny,o)=>{o=o||{};let s=o.seed||7;const R=()=>(s=(s*16807)%2147483647)/2147483647;const W2=cw*nx,H2=ch*ny;const cells=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)cells.push(R());
  const draw=(x,em)=>{x.fillStyle=em?'#000':(o.wall||'#e8e4dc');x.fillRect(0,0,W2,H2);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const lit=cells[i*ny+j]<(o.lit==null?.45:o.lit);const px=i*cw+cw*.18,py=j*ch+ch*.2,pw=cw*.64,ph=ch*.58;if(em){if(lit){x.fillStyle=o.warm||'#ffcf7a';x.fillRect(px,py,pw,ph)}}else{x.fillStyle=lit?(o.warm||'#ffcf7a'):(o.glass||'#33496a');x.fillRect(px,py,pw,ph);if(o.mull){x.fillStyle=o.wall||'#e8e4dc';x.fillRect(px+pw/2-1,py,2,ph);x.fillRect(px,py+ph/2-1,pw,2)}}}};
  const m=tex(W2,H2,(x)=>draw(x,0)),e=tex(W2,H2,(x)=>draw(x,1));const r=(()=>{const c=document.createElement('canvas');c.width=W2;c.height=H2;const x=c.getContext('2d');x.fillStyle='#c8c8c8';x.fillRect(0,0,W2,H2);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){x.fillStyle='#1c1c1c';x.fillRect(i*cw+cw*.18,j*ch+ch*.2,cw*.64,ch*.58)}const t=new T.CanvasTexture(c);return t})();
  for(const t of[m,e,r]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4}return{m,e,r}};
 H.sunDisc=(cam0,dir,col,sz)=>{const mk=(s,c,o)=>{const q=new T.Sprite(new T.SpriteMaterial({map:puffT,color:c,transparent:true,opacity:o,depthWrite:false,fog:false,blending:T.AdditiveBlending}));q.scale.set(s,s,1);q.renderOrder=-.5;P.add(q);return q};return[mk(sz*2.4,col,.55),mk(sz,0xfff6dc,1),mk(sz*.5,0xffffff,1)]};
 return H}
