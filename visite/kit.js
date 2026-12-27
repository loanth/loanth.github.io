// Boîte à outils des intérieurs : pièce, mobilier Poly Haven (CC0), écrans dessinés, ombres de contact. Rien n'est chargé avant la première visite.
export default function kit(G){
const {T,R,PI,QL,ANI,pmrem,mergeGeometries}=G,V=(x,y,z)=>new T.Vector3(x,y,z);
const DIR='assets/visite/',TL=new T.TextureLoader(),TC={},MC={};
const F='"Saira Condensed",sans-serif',B='Saira,sans-serif';
const b64=(s,A)=>new A(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
const load=(u,srgb)=>TC[u]||(TC[u]=TL.loadAsync(u).then(t=>{if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;return t}).catch(e=>{console.warn('texture',u,e);delete TC[u];return null}));
/* modèle quantifié -> géométrie + matière, gardé en mémoire vive ; la mémoire vidéo est rendue à la sortie */
function model(n){return MC[n]||(MC[n]=Promise.all([fetch(DIR+n+'.json').then(r=>{if(!r.ok)throw Error(n+' '+r.status);return r.json()}),load(DIR+n+'_diff.webp',1),load(DIR+n+'_nor.webp'),load(DIR+n+'_arm.webp')]).then(([j,d,nr,a])=>{
  const un=(q,mn,r)=>{const c=mn.length,o=new Float32Array(q.length);for(let i=0;i<q.length;i++)o[i]=mn[i%c]+q[i]/65535*r[i%c];return o};
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(un(b64(j.p,Uint16Array),j.pm,j.pr),3));g.setAttribute('uv',new T.BufferAttribute(un(b64(j.u,Uint16Array),j.um,j.ur),2));g.setAttribute('normal',new T.BufferAttribute(b64(j.n,Int8Array),3,true));g.setIndex(new T.BufferAttribute(b64(j.i,j.w?Uint32Array:Uint16Array),1));
  for(const t of[d,nr,a])if(t)t.flipY=false;
  return{g,m:new T.MeshStandardMaterial({map:d,normalMap:nr,roughnessMap:a,metalnessMap:a,roughness:1,metalness:a?1:0})}}).catch(e=>{delete MC[n];throw e}))}
/* matière de surface : photo + relief, répétée tous les `m` mètres */
async function surf(n,m,o={}){const [d,nr,ro]=await Promise.all([load(DIR+n+'_diff.webp',1),load(DIR+n+'_nor.webp'),load(DIR+n+'_rough.webp')]);const c=t=>{if(!t)return null;const q=t.clone();q.repeat.set(1/m,1/m);q.needsUpdate=true;return q};
 return new T.MeshStandardMaterial(Object.assign({map:c(d),normalMap:c(nr),roughnessMap:c(ro),vertexColors:true},o))}
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const ctex=(w,h,f)=>{const t=new T.CanvasTexture(cv(w,h,f));t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;return t};
const flat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o));
/* accumulateur : tout ce qui partage une matière devient un seul maillage */
function acc(mat){const L=[],q=new T.Quaternion(),M=new T.Matrix4(),d=V(),e=new T.Euler();
 const add=(g,m,c)=>{g=g.index?g.toNonIndexed():g;g.applyMatrix4(m);const n=g.attributes.position.count,a=new Float32Array(n*3),k=new T.Color(c==null?0xffffff:c);for(let i=0;i<n;i++)k.toArray(a,i*3);g.setAttribute('color',new T.BufferAttribute(a,3));for(const x of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(x))g.deleteAttribute(x);L.push(g)};
 const at=(x,y,z,rx=0,ry=0,rz=0)=>M.compose(d.set(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),V(1,1,1));
 return{add,at,box(w,h,p,x,y,z,c,rx,ry,rz){add(new T.BoxGeometry(w,h,p),at(x,y,z,rx,ry,rz),c)},rbox(w,h,p,r,x,y,z,c,rx,ry,rz){add(new G.RoundedBoxGeometry(w,h,p,2,r),at(x,y,z,rx,ry,rz),c)},
  cyl(r1,r2,h,x,y,z,c,s=12,rx,ry,rz){add(new T.CylinderGeometry(r1,r2,h,s),at(x,y,z,rx,ry,rz),c)},
  bar(a,b,r,c,s=6){const v=b.clone().sub(a),l=v.length();q.setFromUnitVectors(V(0,1,0),v.normalize());add(new T.CylinderGeometry(r,r,l,s),M.compose(a.clone().add(b).multiplyScalar(.5),q,V(1,1,1)),c)},
  mesh(P,sh=true){if(!L.length)return null;const m=new T.Mesh(mergeGeometries(L),mat||new T.MeshStandardMaterial({vertexColors:true,roughness:.55}));m.castShadow=sh;m.receiveShadow=true;P.add(m);return m}}}
/* mobilier répété : list = [x,y,z,rotY,échelle] */
async function put(P,n,list,o={}){const {g,m}=await model(n),mt=o.color?Object.assign(m.clone(),{color:new T.Color(o.color)}):m,im=new T.InstancedMesh(g,mt,list.length),a=new T.Object3D();list.forEach((l,k)=>{a.position.set(l[0],l[1],l[2]);a.rotation.set(l[5]||0,l[3]||0,l[6]||0);a.scale.setScalar(l[4]||1);a.updateMatrix();im.setMatrixAt(k,a.matrix)});im.castShadow=im.receiveShadow=true;im.frustumCulled=false;P.add(im);return im}
/* ombres de contact peintes sous les meubles (toutes qualités) : [x,z,largeur,profondeur,rotY,y] */
let bT=null;function blobs(P,list,op=.55){if(!bT)bT=ctex(128,128,(x,w,h)=>{const im=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=Math.abs(i/63.5-1),v=Math.abs(j/63.5-1),f=k=>{k=Math.min(1,Math.max(0,(1-k)/.5));return k*k*(3-2*k)};im.data[(j*w+i)*4+3]=255*f(u)*f(v)}x.putImageData(im,0,0)});
 const im=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:bT,transparent:true,opacity:op,depthWrite:false,color:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),list.length),a=new T.Object3D();
 list.forEach((l,k)=>{a.position.set(l[0],(l[5]||0)+.006,l[1]);a.rotation.set(0,l[4]||0,0);a.scale.set(l[2]*1.5,1,l[3]*1.5);a.updateMatrix();im.setMatrixAt(k,a.matrix)});im.frustumCulled=false;P.add(im);return im}
/* plan de mur/sol subdivisé, bords assombris (occlusion peinte dans les sommets), UV en mètres, trous possibles */
function slab(w,h,mat,holes,o={}){let g;const E=o.e==null?.9:o.e;
 if(holes&&holes.length){const s=new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(w/2,0),new T.Vector2(w/2,h),new T.Vector2(-w/2,h)]);for(const [x,y,ww,hh] of holes)s.holes.push(new T.Path([new T.Vector2(x-ww/2,y),new T.Vector2(x-ww/2,y+hh),new T.Vector2(x+ww/2,y+hh),new T.Vector2(x+ww/2,y)]));g=new T.ShapeGeometry(s)}
 else{g=new T.PlaneGeometry(w,h,Math.max(2,Math.round(w/.45)),Math.max(2,Math.round(h/.45)));g.translate(0,h/2,0)}
 const p=g.attributes.position,u=g.attributes.uv,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),d=Math.min(w/2-Math.abs(x),y,h-y),k=holes&&holes.length?.94:1-.34*Math.exp(-Math.max(0,d)/E*2.2);c[i*3]=c[i*3+1]=c[i*3+2]=k;u.setXY(i,x,y)}g.setAttribute('color',new T.BufferAttribute(c,3));
 const m=new T.Mesh(g,mat);m.receiveShadow=true;return m}
/* pièce rectangulaire. wins = fenêtres du mur gauche [z,y,largeur,hauteur] ; l'extérieur est le vrai paysage de la balade */
function room(P,o){const {w,h,d,floor,wall,ceil}=o,f=slab(w,d,floor,null,{e:.7});f.rotation.x=-PI/2;f.position.set(0,0,d/2);P.add(f);
 const c=slab(w,d,ceil,null,{e:1.2});c.rotation.x=PI/2;c.position.set(0,h,-d/2);c.castShadow=true;ceil.shadowSide=T.DoubleSide;P.add(c);
 const mk=(W,x,z,ry,hl,mt)=>{const m=slab(W,h,mt||wall,hl);m.position.set(x,0,z);m.rotation.y=ry;P.add(m);m.castShadow=!!hl;if(hl){m.material=m.material.clone();m.material.shadowSide=T.DoubleSide}return m};
 mk(w,0,-d/2,0,null,o.front);mk(w,0,d/2,PI,null);const wl=(o.wins||[]).map(([z,y,a,b])=>[-z,y,a,b]);mk(d,-w/2,0,PI/2,wl.length?wl:null);mk(d,w/2,0,-PI/2,null,o.right);
 const tr=acc(new T.MeshStandardMaterial({vertexColors:true,roughness:.45})),sk=o.skirt==null?0xe9e4da:o.skirt;
 if(sk!==false){tr.box(w,.11,.025,0,.055,-d/2+.012,sk);tr.box(w,.11,.025,0,.055,d/2-.012,sk);tr.box(.025,.11,d,-w/2+.012,.055,0,sk);tr.box(.025,.11,d,w/2-.012,.055,0,sk)}
 const fr=o.frame||0xf2f0ea,X=-w/2;for(const [z,y,a,b] of o.wins||[]){for(const s of[-1,1]){tr.box(.3,b,.05,X-.13,y+b/2,z+s*a/2,fr);tr.box(.07,b,.06,X-.2,y+b/2,z+s*(a/2-.05),fr)}tr.box(.42,.05,a+.12,X-.09,y,z,fr);tr.box(.3,.05,a,X-.13,y+b,z,fr);tr.box(.07,.06,a,X-.2,y+b-.05,z,fr);tr.box(.07,.06,a,X-.2,y+.05,z,fr);const n=Math.max(1,Math.round(a/1.1));for(let k=1;k<n;k++)tr.box(.07,b,.07,X-.2,y+b/2,z-a/2+a*k/n,fr);if(b>1.6)tr.box(.06,.05,a,X-.2,y+b*.72,z,fr)}
 tr.mesh(P);
 if((o.wins||[]).length&&G.sky()){const bg=new T.Mesh(new T.PlaneGeometry(d*2.6,d*.95),new T.MeshBasicMaterial({map:G.sky().clone(),color:new T.Color().setScalar(o.out||1.9),fog:false}));bg.material.map.needsUpdate=true;bg.material.map.repeat.set(.24,.2);bg.material.map.offset.set(o.su||.1,.45);bg.rotation.y=PI/2;bg.position.set(-w/2-5,h*.55,0);P.add(bg)
  // halo de jour : taches de soleil peintes quand les ombres sont coupées
  if(QL===0)for(const [z,y,a,b] of o.wins){const s=new T.Mesh(new T.PlaneGeometry(b*1.05,a*.9),new T.MeshBasicMaterial({color:0xffe2b4,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false}));s.rotation.x=-PI/2;s.position.set(-w/2+1.4+b*.6,.012,z-.5);P.add(s)}}}
/* dalles acoustiques + pavés lumineux */
function ceiling(P,w,d,h,lights,col=0xffffff){const t=ctex(256,256,(x,W,H)=>{x.fillStyle='#e9e8e4';x.fillRect(0,0,W,H);for(let i=0;i<2600;i++){x.fillStyle=`rgba(120,116,108,${Math.random()*.28})`;x.fillRect(Math.random()*W,Math.random()*H,1.5,1.5)}x.fillStyle='#c4c2bc';x.fillRect(0,0,W,5);x.fillRect(0,0,5,H);x.fillStyle='#fafaf8';x.fillRect(0,5,W,2);x.fillRect(5,0,2,H)});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/.6,1/.6);
 const m=new T.MeshStandardMaterial({map:t,roughness:.95,vertexColors:true,color:col});if(lights){const g=new T.InstancedMesh(new T.PlaneGeometry(1.16,.56).rotateX(PI/2),new T.MeshBasicMaterial({color:new T.Color(2.6,2.5,2.3)}),lights.length),a=new T.Object3D();lights.forEach((l,k)=>{a.position.set(l[0],h-.012,l[1]);a.rotation.y=l[2]||0;a.updateMatrix();g.setMatrixAt(k,a.matrix)});g.frustumCulled=false;P.add(g)}return m}
/* surface dessinée (tableau, écran, affiche). opts.e = luminosité propre (écran) */
function face(P,w,h,px,draw,x,y,z,ry=0,o={}){const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;
 const mt=o.e?new T.MeshBasicMaterial({map:t,color:new T.Color().setScalar(o.e),transparent:!!o.tr}):new T.MeshStandardMaterial({map:t,roughness:o.r==null?.8:o.r,transparent:!!o.tr});const m=new T.Mesh(new T.PlaneGeometry(w,h),mt);m.position.set(x,y,z);m.rotation.set(o.rx||0,ry,0,'YXZ');m.receiveShadow=!o.e;P.add(m);
 m.userData.draw=a=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.setLineDash([]);if(o.tr)g.clearRect(0,0,c.width,c.height);draw(g,c.width,c.height,a);t.needsUpdate=true};m.userData.cv=c;m.userData.draw();return m}
/* texte à la ligne ; rend la hauteur du bas */
function wrap(x,s,X,Y,W,lh){const ws=s.split(' ');let l='';for(const w of ws){const q=l?l+' '+w:w;if(x.measureText(q).width>W&&l){x.fillText(l,X,Y);Y+=lh;l=w}else l=q}x.fillText(l,X,Y);return Y+lh}
const fit=(x,s,W,sz,ft,wt=800)=>{x.font=`${wt} ${sz}px ${ft}`;const m=x.measureText(s).width;if(m>W)x.font=`${wt} ${sz*W/m}px ${ft}`};
/* lumière : un ciel doux + un soleil (mêmes types de lampes que la balade, donc shaders légers) */
let envT=null;function env(){if(envT)return envT;const s=new T.Scene(),b=new T.Mesh(new T.BoxGeometry(10,5,10),new T.MeshBasicMaterial({color:0x77726a,side:T.BackSide}));s.add(b);const p=(w,h,x,y,z,rx,ry,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);s.add(m)};
 const L=new T.Color(5,4.9,4.6);for(const z of[-3,0,3])for(const x of[-2.5,2.5])p(2,.8,x,2.45,z,PI/2,0,L);p(7,2.6,-4.95,.3,0,0,PI/2,new T.Color(4.2,4.6,5.2));p(10,10,0,-2.45,0,PI/2,0,new T.Color(.2,.17,.14));envT=pmrem.fromScene(s,.03).texture;s.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});return envT}
function lights(P,o={}){P.environment=env();P.fog=new T.FogExp2(0xffffff,1e-7);const hm=new T.HemisphereLight(o.top||0xfff6ea,o.bot||0x9a8468,(o.hemi==null?.9:o.hemi)*1.2);P.add(hm);
 const s=new T.DirectionalLight(o.sunC||0xffe3bd,(o.sun==null?3:o.sun)*(QL===0?.25:1));s.position.set(...(o.from||[-9,7,3.4]));s.target.position.set(...(o.to||[0,0,0]));s.castShadow=QL>0;const q=o.box||8;Object.assign(s.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:.5,far:40});s.shadow.mapSize.setScalar(QL===2?2048:1024);s.shadow.bias=-.0015;s.shadow.normalBias=.04;s.shadow.radius=3;s.shadow.autoUpdate=false;s.shadow.needsUpdate=true;P.add(s,s.target);P.userData.sun=s;return s}
/* écran d'ordinateur : dalle + pied, l'image est posée devant */
function monitor(a,x,y,z,ry,w=.56,h=.33,c=0x17181b){const s=Math.sin(ry),k=Math.cos(ry),p=(u,v)=>[x+u*k+v*s,z-u*s+v*k];const [bx,bz]=p(0,-.02);a.rbox(w+.03,h+.03,.035,.012,bx,y+.14+h/2,bz,c,0,ry,0);const [cx,cz]=p(0,-.06);a.box(.05,.22,.03,cx,y+.12,cz,c,0,ry,0);const [dx,dz]=p(0,-.03);a.rbox(.24,.014,.18,.006,dx,y+.008,dz,c,0,ry,0);const [fx,fz]=p(0,.0005);return[fx,y+.14+h/2,fz]}
return{T,G,V,PI,QL,F,B,model,surf,load,acc,put,blobs,slab,room,ceiling,face,wrap,fit,flat,lights,env,monitor,ctex,cv,DIR}}
