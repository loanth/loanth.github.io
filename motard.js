/* Motards croisés en face : tirés de la moto et du pilote de loan (vraies géométries, vraies images), figés dans une pose de route,
   allégés, puis recolorés. Deux poses (mains au guidon, salut de la main gauche), deux finesses, une couleur de moto et de tenue par motard. */
const PI=Math.PI,TAU=PI*2;
export async function motardKit({T,bike,nodes,ub,hg,GRP,BODY,arms,wheels,farIndex,breathe,QL,paint}){
 const V3=T.Vector3,keep=nodes.map(o=>[o,o.position.clone(),o.quaternion.clone()]),g0=GRP[1].clone(),hv=bike.visible,out={};
 /* ---- photo de la pose : matrices et corps déformé, d'un seul trait (la moto du joueur est remise en place aussitôt) ---- */
 const shots=[];
 for(const wave of[0,1]){for(const o of nodes)if(o!==ub&&o!==hg)o.rotation.set(0,0,0);ub.rotation.set(.34,0,0);hg.rotation.set(-.1,wave?.28:0,0);if(wave)GRP[1].set(.70,1.47,.10);arms();bike.updateMatrixWorld(true);
  const inv=bike.matrixWorld.clone().invert(),L=[];let hand=null;
  bike.traverse(o=>{if(!(o.isMesh||o.isSkinnedMesh)||!o.visible||!o.layers.mask||!o.geometry.attributes.normal||o.userData.ombre)return;let p=o;while(p&&p!==bike){if(!p.visible)return;p=p.parent}const G=o.geometry,m4=inv.clone().multiply(o.matrixWorld);let wh=null;for(const w of wheels){let q=o;while(q&&q!==w)q=q.parent;if(q){const c=new V3().setFromMatrixPosition(w.matrixWorld).applyMatrix4(inv);wh=[c.y,c.z]}}
   if(o.isSkinnedMesh){const n=G.attributes.position.count,P=new Float32Array(n*3),v=new V3();const si=G.attributes.skinIndex,sw=G.attributes.skinWeight,Bm=o.skeleton.bones.map((b,j)=>inv.clone().multiply(b.matrixWorld).multiply(o.skeleton.boneInverses[j]).multiply(o.bindMatrix)),q=new V3(),a=[0,0,0,0],w=[0,0,0,0];
    // poids ramenés à 1 : loin de l'origine, le moindre écart déchire le corps
    for(let i=0;i<n;i++){q.fromBufferAttribute(G.attributes.position,i);a[0]=si.getX(i);a[1]=si.getY(i);a[2]=si.getZ(i);a[3]=si.getW(i);w[0]=sw.getX(i);w[1]=sw.getY(i);w[2]=sw.getZ(i);w[3]=sw.getW(i);let x=0,y=0,z=0,t=0;for(let j=0;j<4;j++)if(w[j]){v.copy(q).applyMatrix4(Bm[a[j]]);x+=v.x*w[j];y+=v.y*w[j];z+=v.z*w[j];t+=w[j]}P[i*3]=x/t;P[i*3+1]=y/t;P[i*3+2]=z/t}const H=new T.BufferGeometry();H.setAttribute('position',new T.BufferAttribute(P,3));H.setAttribute('uv',G.attributes.uv);H.setIndex(G.index);H.computeVertexNormals();for(const q of G.groups)L.push({G:H,m:o.material[q.materialIndex],a:q.start,b:q.start+q.count,m4:null,wh:null,suit:1})}
   else if(!Array.isArray(o.material))L.push({G,m:o.material,a:0,b:(G.index||G.attributes.position).count,m4,wh,hg:(()=>{let q=o;while(q&&q!==hg)q=q.parent;return!!q})()})});
  if(BODY.on){const a=new V3().setFromMatrixPosition(BODY.B['la.L'].matrixWorld).applyMatrix4(inv),b=new V3().setFromMatrixPosition(BODY.B['hd.L'].matrixWorld).applyMatrix4(inv);hand=[b,b.clone().sub(a).normalize()]}
  shots.push({wave,L,hand})}
 GRP[1].copy(g0);for(const [o,p,q] of keep){o.position.copy(p);o.quaternion.copy(q)}arms();bike.visible=hv;bike.updateMatrixWorld(true);
 await breathe();
 /* ---- lecture des images : une couleur par sommet ---- */
 const TXC=new Map(),px=t=>{if(TXC.has(t))return TXC.get(t);let r=null;try{const i=t.image,w=Math.min(1024,i.width||i.naturalWidth),h=Math.min(1024,i.height||i.naturalHeight),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);t.updateMatrix();r={d:x.getImageData(0,0,w,h).data,w,h,m:t.matrix,f:t.flipY}}catch(e){}TXC.set(t,r);return r};
 const lin=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4),uv=new T.Vector2(),nm=new T.Matrix3(),v=new V3();
 const pose=async({wave,L,hand})=>{const P=[],N=[],C=[],K=[],W=[],Z=[],I=[];
  for(const e of L){const m=e.m,A=e.G.attributes,X=e.G.index;if(!m||m.transparent||m.isMeshBasicMaterial&&!m.map&&0||!m.color)continue;const t=m.map&&A.uv?px(m.map):null,at=new Int32Array(A.position.count).fill(-1),hx=m.color.getHex(),em=m.emissive&&m.emissive.getHex()&&!m.emissiveMap?m.emissive:null,pack=A.pk&&A.color;if(e.m4)nm.getNormalMatrix(e.m4);
   const glove=hx===0x131315||hx===0x2a2b2f||hx===0x0f0f11;
   for(let k=e.a;k<e.b;k+=3){const T3=[0,1,2].map(j=>X?X.getX(k+j):k+j);
    // main gauche décollée du guidon pendant le salut
    if(wave&&!e.suit&&!e.wh&&glove){v.fromBufferAttribute(A.position,T3[0]).applyMatrix4(e.m4);if(v.x>.24&&v.y>.93&&v.y<1.16&&v.z>.16&&v.z<.52)continue}
    for(const i of T3){let q=at[i];if(q<0){q=at[i]=P.length/3;v.fromBufferAttribute(A.position,i);if(e.m4)v.applyMatrix4(e.m4);P.push(v.x,v.y,v.z);v.fromBufferAttribute(A.normal,i);if(e.m4)v.applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);
      let r=m.color.r,g=m.color.g,b=m.color.b,z=0;if(pack){r*=A.color.getX(i);g*=A.color.getY(i);b*=A.color.getZ(i)}
      if(t){uv.fromBufferAttribute(A.uv,i).applyMatrix3(t.m);let a=uv.x-Math.floor(uv.x),c=uv.y-Math.floor(uv.y);if(t.f)c=1-c;const o=((Math.min(t.h-1,c*t.h|0))*t.w+Math.min(t.w-1,a*t.w|0))*4;r*=lin(t.d[o]/255);g*=lin(t.d[o+1]/255);b*=lin(t.d[o+2]/255)}
      if(m===paint)z=1;else if(e.hg&&hx===0x16171a)z=2;else if(e.suit&&r>.06&&r>2.4*Math.max(g,b))z=3;
      if(em){r=em.r;g=em.g;b=em.b}C.push(r,g,b);pack?K.push(A.pk.getX(i),A.pk.getY(i),A.pk.getZ(i),0):K.push(m.roughness??.6,(m.metalness??0)*.8,m.clearcoat||0,em?(em.r>.8&&em.b>.4?1:.5):0);e.wh?W.push(e.wh[0],e.wh[1],1):W.push(0,0,0);Z.push(z)}I.push(q)}}
   if(P.length>90000)await breathe()}
  if(wave&&hand){// main gantée : paume, pouce, deux doigts en V, deux repliés
   const [w,d]=hand,s=new V3(0,0,1).addScaledVector(d,-d.z).normalize(),n=new V3().crossVectors(d,s),B=new T.Matrix4().makeBasis(s,d,n).setPosition(w),put=(G,M)=>{G.applyMatrix4(new T.Matrix4().multiplyMatrices(B,M));const b=P.length/3,p=G.attributes.position,q=G.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(q.getX(i),q.getY(i),q.getZ(i));C.push(.012,.012,.014);K.push(.62,0,0,0);W.push(0,0,0);Z.push(0)}for(let i=0;i<G.index.count;i++)I.push(b+G.index.getX(i))},mt=(x,y,z,rx=0,rz=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,0,rz)).setPosition(x,y,z);
   put(new T.CylinderGeometry(.043,.04,.09,14),mt(0,.0,0));put(new T.SphereGeometry(.05,14,10).scale(.95,1.05,.5),mt(0,.075,0));for(const [x,a,l] of[[-.03,.2,.085],[-.004,-.12,.09]])put(new T.CapsuleGeometry(.0125,l,4,8).translate(0,l/2,0),mt(x,.105,0,0,a));for(const x of[.02,.04])put(new T.CapsuleGeometry(.0125,.035,4,8).translate(0,.015,0),mt(x*.95,.105,.02,1.3));put(new T.CapsuleGeometry(.0135,.05,4,8).translate(0,.025,0),mt(-.045,.05,.012,.3,.8))}
  const G=new T.BufferGeometry(),f=(k,a,n)=>G.setAttribute(k,new T.Float32BufferAttribute(a,n));f('position',P,3);f('normal',N,3);f('color',C,3);f('pk',K,4);f('wc',W,3);f('zn',Z,1);G.setIndex(P.length/3>65535?new T.BufferAttribute(new Uint32Array(I),1):new T.BufferAttribute(new Uint16Array(I),1));
  /* ne garde que les sommets utilisés */
  const pack_=H=>{const X=H.index.array,at=new Int32Array(P.length/3).fill(-1);let n=0;for(const i of X)if(at[i]<0)at[i]=n++;const R=new T.BufferGeometry();for(const k in G.attributes){const s=G.attributes[k],c=s.itemSize,a=new Float32Array(n*c);for(let i=0;i<at.length;i++)if(at[i]>=0)for(let j=0;j<c;j++)a[at[i]*c+j]=s.array[i*c+j];R.setAttribute(k,new T.BufferAttribute(a,c))}const Y=n>65535?new Uint32Array(X.length):new Uint16Array(X.length);for(let i=0;i<X.length;i++)Y[i]=at[X[i]];R.setIndex(new T.BufferAttribute(Y,1));R.computeBoundingSphere();return R};
  const lod=[];for(const c of QL>1?[.0115,.035,.1]:[.022,.06,.14]){const H=await farIndex(T,G,c);lod.push(pack_(H||G));await breathe()}return lod};
 out.grip=await pose(shots[0]);out.wave=await pose(shots[1]);
 /* peint un motard : moto, casque, cuir */
 out.paint=(G,{body,helm,suit})=>{const R=new T.BufferGeometry(),c=G.attributes.color,z=G.attributes.zn,a=new Float32Array(c.array),q=[null,new T.Color(body),new T.Color(helm),new T.Color(suit)];for(const k in G.attributes)if(k!=='zn'&&k!=='color')R.setAttribute(k,G.attributes[k]);for(let i=0;i<z.count;i++){const t=z.getX(i);if(!t)continue;const l=t===3?Math.min(1.5,a[i*3]/.42):1;a[i*3]=q[t].r*l;a[i*3+1]=q[t].g*l;a[i*3+2]=q[t].b*l}R.setAttribute('color',new T.BufferAttribute(a,3));R.setIndex(G.index);R.boundingSphere=G.boundingSphere;return R};
 return out}
