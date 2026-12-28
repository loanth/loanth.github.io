/* Bâtiments du campus (collège, lycée, Iveco, IRUP) : murs percés, fenêtres à menuiseries modelées,
   pièces en trompe-l'œil derrière les vitres (calculées dans le shader), enduit, pierre, tuiles et ardoises photo (Poly Haven, CC0).
   Repère d'un bâtiment : +z vers la route, y vers le haut, origine au milieu de l'emprise. */
export function campusArch(o){
 const {T,LM,QL,ANI,tileRoofG,asph,grav}=o,PI=Math.PI,V2=T.Vector2,V3=T.Vector3,M4=T.Matrix4,ld=new T.TextureLoader(),late=[];
 let sd0=5501;const rr=()=>(sd0=(sd0*16807)%2147483647)/2147483647;
 /* ---- matières ---- */
 const flat=(r,g,b,srgb)=>{const t=new T.DataTexture(new Uint8Array([r,g,b,255]),1,1);if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t};
 // photo projetée sur les trois axes, couleur des sommets en teinte, bas de mur sali, coulures verticales
 const photo=(name,mean,tile,{rough=.9,nk=1,dirt=1,gain=[1,1,1]}={})=>{const U={dT:{value:flat(...mean,1)},nT:{value:flat(128,128,255)},tl:{value:1/tile},gn:{value:new V3(...gain)},nk:{value:nk},dk:{value:dirt}},m=new T.MeshStandardMaterial({vertexColors:true,roughness:rough,envMapIntensity:.9});
  late.push(()=>{ld.load(`assets/ph/${name}_diff.webp`,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;U.dT.value=t});if(QL>0)ld.load(`assets/ph/${name}_nor_gl.webp`,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;U.nT.value=t})});
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.uniforms.cwT=LM.cwT;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLP,vLN;varying mat3 vNM;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLP=position;vLN=normal;vNM=normalMatrix;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLP,vLN;varying mat3 vNM;uniform sampler2D dT,nT,cwT;uniform float tl,nk,dk;uniform vec3 gn;vec3 tW;vec2 tU,tX,tY;')
    .replace('#include <color_fragment>',`#include <color_fragment>
 // murs droits : une seule projection, celle de la face (deux lectures au lieu de six)
 {vec3 n=abs(vLN),p=vLP*tl,px=dFdx(p),py=dFdy(p);tW=n.x>n.y&&n.x>n.z?vec3(1.,0.,0.):n.y>n.z?vec3(0.,1.,0.):vec3(0.,0.,1.);
 tU=tW.x>.5?p.zy:tW.y>.5?p.xz:p.xy;tX=tW.x>.5?px.zy:tW.y>.5?px.xz:px.xy;tY=tW.x>.5?py.zy:tW.y>.5?py.xz:py.xy;vec3 c=textureGrad(dT,tU,tX,tY).rgb;
 float b=texture2D(cwT,vLP.xy*.09+vLP.zz*.07).z,g=texture2D(cwT,vec2((vLP.x+vLP.z)*.34,vLP.y*.045)).z;diffuseColor.rgb*=c*gn*mix(1.,(.8+.34*b)*(1.-.3*smoothstep(.5,.85,g)),dk)*mix(1.,mix(.5,1.,smoothstep(0.,1.1,vLP.y+b*.5)),dk);}`)
    .replace('#include <normal_fragment_maps>',QL>0?`#include <normal_fragment_maps>
 {vec2 a=textureGrad(nT,tU,tX,tY).xy*2.-1.;vec3 q=normalize(vLN)+nk*(tW.x>.5?vec3(0.,a.y,a.x):tW.y>.5?vec3(a.x,0.,a.y):vec3(a,0.));normal=normalize(vNM*q)*faceDirection;}`:'#include <normal_fragment_maps>')};
  m.customProgramCacheKey=()=>'caPh4';return m};
 const plastM=photo('plaster_stone_wall_01',[176,156,124],3.4,{nk:1.1,gain:[1.42,1.5,1.62]}),stoneM=photo('sandstone_blocks_05',[168,150,120],2.6,{nk:.9,rough:.86,gain:[1.5,1.55,1.66]}),darkM=photo('concrete_tile_facade',[58,60,64],2.4,{rough:.55,nk:1.2,dirt:.6});
 const roofUv=(name,mean,rep)=>{const m=new T.MeshStandardMaterial({map:flat(...mean,1),normalMap:flat(128,128,255),vertexColors:true,roughness:.86,envMapIntensity:.8});
  const w=(t,c)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=ANI;if(c)t.colorSpace=T.SRGBColorSpace;return t};late.push(()=>{ld.load(`assets/ph/${name}_diff.webp`,t=>{m.map=w(t,1)});if(QL>0)ld.load(`assets/ph/${name}_nor_gl.webp`,t=>{m.normalMap=w(t)})});return m};
 const tileM=roofUv('clay_roof_tiles_03',[150,74,48],.5),slateM=roofUv('grey_roof_01',[70,72,74],.4),canalM=roofUv('clay_roof_tiles_02',[150,84,54],1/4.6),oldM=photo('old_stone_wall',[120,112,100],2.8,{nk:1.3,gain:[2.05,1.92,1.7]});
 const woodM=photo('weathered_plank_siding',[76,61,50],2.5,{nk:1.3,dirt:.55,gain:[6.2,8.2,8.6]});
 const concM=LM.archM(),paintM=LM.dirt(new T.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.2,envMapIntensity:1.1}));
 // vitre : une vraie pièce derrière chaque fenêtre (murs, plafond, sol, meubles, rideaux ou stores), reflets du ciel, lumière la nuit
 const glassOf=()=>{const nt={value:0},m=new T.MeshStandardMaterial({color:0xffffff,roughness:.035,metalness:0,envMapIntensity:1.5});
  m.onBeforeCompile=sh=>{sh.uniforms.uNt=nt;
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 p2;attribute vec4 rb;attribute vec3 rk;varying vec2 vP2;varying vec4 vRb;varying vec3 vRk,vRd;').replace('#include <begin_vertex>',`#include <begin_vertex>
 vP2=p2;vRb=rb;vRk=rk;{vec3 d=transpose(mat3(modelMatrix))*((modelMatrix*vec4(position,1.)).xyz-cameraPosition);vec3 r=normalize(cross(vec3(0.,1.,0.),normal));vRd=vec3(dot(d,r),d.y,-dot(d,normal));}`);
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uNt;varying vec2 vP2;varying vec4 vRb;varying vec3 vRk,vRd;vec3 rmE;float r1(float x){return fract(sin(x*91.17+3.1)*43758.5453);}')
    .replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 D=normalize(vRd);D.z=max(D.z,.02);vec2 C=(vRb.xy+vRb.zw)*.5;float sd=floor(vRk.x+.5),st=floor(vRk.y+.5),Z=vRk.z,lit=step(r1(sd+5.),.62);
 float tx=((D.x>0.?vRb.z:vRb.x)-vP2.x)/(abs(D.x)<1e-4?1e-4:D.x),ty=((D.y>0.?vRb.w:vRb.y)-vP2.y)/(abs(D.y)<1e-4?1e-4:D.y),tz=Z/D.z,t=min(tx,min(ty,tz));vec3 h=vec3(vP2,0.)+D*t;
 vec3 wc=mix(vec3(.78,.72,.6),mix(vec3(.62,.7,.72),vec3(.82,.8,.76),r1(sd+1.)),r1(sd+2.)),c;float top=0.,H=vRb.w-vRb.y;vec2 f=vec2((h.x-vRb.x)/(vRb.z-vRb.x),(h.y-vRb.y)/H);
 bool hy_=ty<=tx&&ty<=tz,hz_=!hy_&&tz<=tx;if(hy_&&D.y<0.)c=mix(vec3(.36,.25,.16),vec3(.42,.42,.4),step(.5,r1(sd+3.)))*(.85+.15*step(.5,fract(h.x*1.6)));
 else if(hy_){c=vec3(.86);vec2 g=abs(fract(vec2(f.x*2.,h.z*.6))-.5);top=step(g.x,.3)*step(g.y,.12);}
 else if(hz_){c=wc;float q=r1(sd+4.);if(q<.4){c=mix(c,vec3(.2,.13,.08),step(abs(f.x-.3),.17)*step(f.y,.66));c=mix(c,vec3(r1(floor(h.x*14.)+sd),r1(floor(h.x*14.)+sd+9.),.3)*.6,step(abs(f.x-.3),.155)*step(f.y,.63)*step(.18,fract(f.y*7.)));}
  else if(q<.75){c=mix(c,vec3(.9,.92,.9),step(abs(f.x-.5),.28)*step(abs(f.y-.55),.17));c=mix(c,vec3(.12,.2,.16),step(abs(f.x-.5),.265)*step(abs(f.y-.55),.15)*step(.55,r1(sd+8.)));}
  else c=mix(c,vec3(.32,.2,.12),step(abs(f.x-.72),.1)*step(f.y,.72));}
 else c=wc*.86;
 // mobilier : une rangée de tables à mi-pièce
 {float zt=Z*.42,k=zt/D.z;vec3 q=vec3(vP2,0.)+D*k;float hy=q.y-vRb.y;if(k<t&&hy<.78&&hy>.7&&st<1.5&&fract(q.x*.42+sd)<.72){c=vec3(.6,.46,.3);h=q;}else if(k<t&&st<1.5&&hy<.7&&hy>0.&&fract(q.x*.42+sd)<.72&&abs(fract((q.x*.42+sd)*1.39)-.5)>.46){c=vec3(.16);h=q;}}
 float occ=mix(.4,1.,smoothstep(0.,.5,h.y-vRb.y))*mix(.55,1.,smoothstep(0.,.6,min(h.x-vRb.x,vRb.z-h.x)));
 float day=occ*(.12+.62*exp(-h.z*.55));vec3 nl=c*occ*(.5+.5*smoothstep(0.,H,h.y-vRb.y))*vec3(1.,.74,.45)+top*vec3(2.6,2.2,1.6);
 // rideaux (collège) ou stores (bureaux) juste derrière la vitre
 {vec3 q=vec3(vP2,0.)+D*(.16/D.z);float x=abs(q.x-C.x),hw=min(vRb.z-C.x,1.6),a=0.;vec3 k;
  if(st<.5){float ed=hw*mix(.16,.8,r1(sd+6.)*r1(sd+7.))+.03*sin(q.y*2.+sd);a=smoothstep(ed-.02,ed+.02,x*1.7-.0);float fd=.5+.5*sin(q.x*46.+sin(q.y*1.3+sd)*2.);k=mix(vec3(.78,.74,.66),vec3(.8,.78,.74),r1(sd+3.))*(.55+.45*fd);a*=.93;}
  else if(st<1.5){float hb=mix(-.1,.9,r1(sd+6.)*r1(sd+9.)),yy=vRb.w-q.y;a=step(yy,hb*H);float s=fract(q.y/.055);k=vec3(.8,.81,.8)*(.5+.5*smoothstep(0.,.75,s));a*=1.-.35*smoothstep(.8,.95,s)*(1.-smoothstep(.2,.5,fwidth(q.y/.055)));}
  c=mix(c,k,a);day=mix(day,.8,a);nl=mix(nl,k*vec3(1.,.72,.42)*.55,a);}
 diffuseColor.rgb=c*day*.62;rmE=nl*lit*uNt*.75;}`)
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+vec3(r1(floor(vRk.x+.5)+11.)-.5,r1(floor(vRk.x+.5)+12.)-.5,0.)*.022);')
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=rmE;')
    .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor=vec3(.085,.09,.095);')};
  m.customProgramCacheKey=()=>'caGl1';return{m,nt}};

 /* ---- pièces : repère d'une face (u à droite vu du dehors, v en haut, d vers l'extérieur) ---- */
 const face=(w,dp,k)=>{const M=new M4(),N=[[0,1],[1,0],[0,-1],[-1,0]][k],n=new V3(N[0],0,N[1]),r=new V3().crossVectors(new V3(0,1,0),n),d=k%2?w/2:dp/2;return M.makeBasis(r,new V3(0,1,0),n).setPosition(n.x*d,0,n.z*d)};
 const tm=new M4(),loc=(M,x,y,d,rz=0,rx=0)=>new M4().multiplyMatrices(M,LM.mx(x,y,d,rx,0,rz));
 const kit=(w,h,dp)=>{const B={};for(const k of['plast','stone','conc','dark','paint','tile','slate','canal','old','wood'])B[k]=LM.mg();const GL=[];
  const box=(b,M,sx,sy,sz,x,y,d,c,rz=0,rx=0)=>{const g=b.add(new T.BoxGeometry(sx,sy,sz),c,loc(M,x,y,d,rz,rx),.03);
   // qualité basse (ni ombres ni lissage) : les tranches fines prennent la lumière de la façade, sinon elles scintillent
   if(QL===0){const e=M.elements,n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,e[8],e[9],e[10])}};
  // mur percé + ébrasements
  const wall=(b,M,u0,u1,v0,v1,holes,D,c)=>{const s=new T.Shape([new V2(u0,v0),new V2(u1,v0),new V2(u1,v1),new V2(u0,v1)]),P=[];for(const q of holes){const [a,e,f,g]=q;s.holes.push(new T.Path([new V2(a,e),new V2(a,g),new V2(f,g),new V2(f,e)]));
    const Q=(p,q,r,s)=>P.push(...p,...q,...r,...p,...r,...s);Q([a,e,0],[a,e,-D],[a,g,-D],[a,g,0]);Q([f,e,-D],[f,e,0],[f,g,0],[f,g,-D]);Q([a,g,-D],[f,g,-D],[f,g,0],[a,g,0]);Q([a,e,0],[f,e,0],[f,e,-D],[a,e,-D])}
   b.add(new T.ShapeGeometry(s),c,M,.0);if(P.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();b.add(g,new T.Color(c).multiplyScalar(.86).getHex(),M,.0)}};
  // vitre + pièce : room = [u0,v0,u1,v1] ; st 0 rideaux, 1 stores, 2 grand volume
  const glass=(M,x0,y0,x1,y1,d,room,st,Z=4)=>{const g=new T.PlaneGeometry(x1-x0,y1-y0);g.translate((x0+x1)/2,(y0+y1)/2,d);const p=g.attributes.position,n=p.count,a=new Float32Array(n*2),b=new Float32Array(n*4),k=new Float32Array(n*3),s=Math.floor(rr()*997);for(let i=0;i<n;i++){a.set([p.getX(i),p.getY(i)],i*2);b.set(room,i*4);k.set([s,st,Z],i*3)}
   g.applyMatrix4(M);g.setAttribute('p2',new T.BufferAttribute(a,2));g.setAttribute('rb',new T.BufferAttribute(b,4));g.setAttribute('rk',new T.BufferAttribute(k,3));g.deleteAttribute('uv');GL.push(g)};
  // menuiserie : dormant, montants et traverses
  const frame=(M,x0,y0,x1,y1,d,c,t,nx,ny,tm2=t*.55,dz=.07)=>{const b=B.paint,X=(x0+x1)/2,Y=(y0+y1)/2;box(b,M,t,y1-y0,dz,x0+t/2,Y,d,c);box(b,M,t,y1-y0,dz,x1-t/2,Y,d,c);box(b,M,x1-x0,t,dz,X,y0+t/2,d,c);box(b,M,x1-x0,t,dz,X,y1-t/2,d,c);
   for(let k=1;k<nx;k++)box(b,M,k*2===nx?t*1.3:tm2,y1-y0,dz*.9,x0+(x1-x0)*k/nx,Y,d,c);for(let k=1;k<ny;k++)box(b,M,x1-x0,tm2,dz*.7,X,y0+(y1-y0)*k/ny,d,c)};
  return{B,GL,box,wall,glass,frame,
   finish(g,mergeGeometries){const MT={plast:plastM,stone:stoneM,conc:concM,dark:darkM,paint:paintM,tile:tileM,slate:slateM,canal:canalM,old:oldM,wood:woodM};for(const k in B)B[k].build(MT[k],g);const q=glassOf();if(GL.length){const o=new T.Mesh(mergeGeometries(GL),q.m);o.receiveShadow=true;g.add(o)}return{set emissiveIntensity(v){q.nt.value=v}}}}};

 /* ---- Collège : enduit à pierres vues, chaînes d'angle, fenêtres à petits carreaux, volets à lames, tour à abat-sons ---- */
 const college=(K,w,h,dp)=>{const {B,box,wall,glass,frame}=K,W0=0xfff4e2,ST=0xf2e6d0,FR=0xe9e4d8,SH=0x66776f,D=.24,z=dp/2;
  const sash=(M,x,y,ww,hh,shut)=>{const a=x-ww/2,e=x+ww/2,t=y+hh;frame(M,a,y,e,t,-D+.05,FR,.07,2,4,.032);glass(M,a,y,e,t,-D+.03,[x-1.5,y-.95,x+1.5,y+2.35],0);
    // encadrement de pierre : harpes alternées, linteau à clé, appui
    const n=Math.round(hh/.34);for(const s of[-1,1])for(let k=0;k<n;k++){const lw=k%2?.17:.27;box(B.stone,M,lw,hh/n-.012,.07,x+s*(ww/2+lw/2),y+(k+.5)*hh/n,.02,ST)}
    for(let k=-2;k<=2;k++)box(B.stone,M,(ww+.5)/5-.012,k?.27:.35,k?.08:.13,x+k*(ww+.5)/5,t+(k?.135:.165),.025,ST);box(B.stone,M,ww+.56,.1,.3,x,y-.05,.04,ST);box(B.stone,M,ww+.4,.05,.2,x,y-.12,.02,ST);
    if(shut)for(const s of[-1,1]){const sw=ww*.5,cx=x+s*(ww/2+.3+sw/2),d=.07;box(B.paint,M,.07,hh,.045,cx-sw/2+.035,y+hh/2,d,SH);box(B.paint,M,.07,hh,.045,cx+sw/2-.035,y+hh/2,d,SH);for(const f of[.03,.5,.97])box(B.paint,M,sw,.09,.045,cx,y+hh*f,d,SH);
     const ns=QL>0?22:0;if(ns)for(let k=0;k<ns;k++)box(B.paint,M,sw-.12,.062,.012,cx,y+hh*(.05+.9*(k+.5)/ns),d,SH,0,-.62);else box(B.paint,M,sw-.1,hh-.1,.02,cx,y+hh/2,d,SH);for(const f of[.16,.84])box(B.paint,M,.16,.035,.03,cx-s*(sw/2-.02),y+hh*f,d+.03,0x2a2a2a)}};
  const RW=[[.95,2.0],[4.3,2.0]],F=face(w,dp,0);
  const cols=[...Array(8)].map((_,c)=>-9.6+c*2.4),fr=[];for(const [y,hh] of RW)for(const x of cols){if(y<1&&x===0)continue;fr.push([x-.575,y,x+.575,y+hh])}
  // x=0 au rez-de-chaussée : porte
  const door=fr.concat([[-.95,.18,.95,3.1]]);wall(B.plast,F,-w/2,w/2,0,h,door,D,W0);for(const q of fr)sash(F,(q[0]+q[2])/2,q[1],1.15,2.0,true);
  for(const k of[1,3]){const M=face(w,dp,k),H=[];for(const [y,hh] of RW)for(let c=0;c<3;c++)H.push([-2.8+c*2.4-.5,y,-2.8+c*2.4+.5,y+1.9]);if(k===1)H.splice(0,H.length,...H.filter(q=>q[0]>-1.8));wall(B.plast,M,-dp/2,dp/2,0,h,H,D,W0);for(const q of H)sash(M,(q[0]+q[2])/2,q[1],1.0,1.9,false)}
  {const M=face(w,dp,2),H=[];for(const [y] of RW)for(let c=0;c<7;c++)H.push([-9.6+c*3.2-.5,y,-9.6+c*3.2+.5,y+1.9]);wall(B.plast,M,-w/2,w/2,0,h,H,D,W0);for(const q of H)sash(M,(q[0]+q[2])/2,q[1],1.0,1.9,false)}
  // porte à panneaux, imposte vitrée
  box(B.paint,F,1.9,2.4,.07,0,1.38,-D+.02,0x4a2e1e);for(const s of[-1,1]){for(const [y,hh] of[[.72,.75],[1.75,1.0]]){box(B.paint,F,.66,hh,.05,s*.46,y+.05,-D+.06,0x5a3a26);box(B.paint,F,.5,hh-.16,.05,s*.46,y+.05,-D+.085,0x4a2e1e)}box(B.paint,F,.03,.24,.06,s*.08,1.3,-D+.13,0xb79a55)}
  frame(F,-.95,2.58,.95,3.1,-D+.05,0x4a2e1e,.06,4,1);glass(F,-.95,2.58,.95,3.1,-D+.03,[-1.8,0,1.8,3.3],2);
  // soubassement, bandeau, corniche à modillons, chaînes d'angle
  for(let k=0;k<4;k++){const M=face(w,dp,k),ww=k%2?dp:w;const cut=k?[[ -ww/2-.06,ww/2+.06]]:[[-ww/2-.06,-1.1],[1.1,ww/2+.06]];for(const [a,e] of cut){box(B.stone,M,e-a,.72,.12,(a+e)/2,.36,0,0xd8ccb8);box(B.stone,M,e-a,.08,.2,(a+e)/2,.76,0,ST)}
   box(B.stone,M,ww+.2,.2,.16,0,3.62,.02,ST);box(B.stone,M,ww+.26,.06,.24,0,3.75,.02,ST);
   if(k%2===0){box(B.stone,M,ww+.3,.2,.2,0,h-.62,.03,ST);box(B.stone,M,ww+.6,.16,.62,0,h-.18,.05,ST);box(B.stone,M,ww+.4,.1,.4,0,h-.31,.05,ST);for(let x=-ww/2+.2;x<ww/2;x+=.62)box(B.stone,M,.16,.18,.36,x,h-.42,.2,ST)}
   for(const s of[-1,1])for(let j=0,y=.82;y<h-.8;j++,y+=.42){const l=(j+k)%2?.72:.42;box(B.stone,M,l,.405,.09,s*(ww/2+.045-l/2),y+.2,.0,ST)}}
  // toit
  const th=3.6,hs=dp/2,ang=Math.atan(th/hs),sl=(hs+.7)/Math.cos(ang);
  for(const sg of[-1,1]){const yc=h+th-(th/hs)*((hs+.7)/2),zc=sg*(hs+.7)/2;const rb=B.tile.box(w+1.5,.17,sl,0,yc+.085*Math.cos(ang),zc+sg*.085*Math.sin(ang),0xffffff,0,sg*ang,0,[w+1.5,sl]);
   if(QL>0){const tg=tileRoofG(w+1.5,sl,{p:.25,A:.02,r:.25,t:.03,us:1,ox:0,sx:QL>1?6:4,sr:2,prof:'mech'});if(sg<0)tg.rotateY(PI);B.tile.add(tg,0xffffff,LM.mx(0,yc+.17*Math.cos(ang)+.005,zc+sg*.17*Math.sin(ang),sg*ang,0,0),0)}
   const p=B.paint;p.box(w+1.5,.2,.05,0,h-.56,sg*(hs+.7),0xddd4c2);p.cyl(.075,.075,w+1.5,0,h-.6,sg*(hs+.8),0x7d8286,10,0,0,PI/2);for(const x of[-w/2-.2,-w/2+8,w/2-6])p.cyl(.05,.05,h-.7,x,(h-.7)/2,sg*(hs+(sg>0?.1:.1)),0x7d8286,8)}
  for(let x=-w/2-.7;x<w/2+.7;x+=.42)B.tile.cyl(.13,.15,.46,x+.2,h+th+.1,0,0xd8c0b0,8,0,0,PI/2);
  const tri=(b,W2,H2,d,c,m)=>{const s=new T.Shape([new V2(-W2/2,0),new V2(W2/2,0),new V2(0,H2)]),g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);b.add(g,c,m,0)};
  for(const s of[-1,1]){tri(B.plast,dp,th,.4,W0,LM.mx(s*(w/2-.2),h,0,0,PI/2,0));const M=face(w,dp,s>0?1:3);B.stone.add(new T.TorusGeometry(.42,.09,8,24),ST,loc(M,0,h+1.35,.02));glass(M,-.3,h+1.05,.3,h+1.65,.015,[-1.5,h,1.5,h+2.8],2);for(const q of[0,PI/2])box(B.paint,M,.045,.72,.03,0,h+1.35,.03,FR,q)}
  // lucarnes
  for(const x of[-6.4,-1.6,3.6]){const z0=hs-1.5,yb=h+th*(1-z0/hs),M=new M4().makeTranslation(x,0,z0+.15);B.plast.box(1.6,1.6,1.7,x,yb+.62,z0-.7,W0);frame(M,-.45,yb+.2,.45,yb+1.3,.05,FR,.06,2,3,.03);glass(M,-.45,yb+.2,.45,yb+1.3,.03,[-1.4,yb-.6,1.4,yb+1.7],0,3);
   for(const s of[-1,1])box(B.stone,M,.2,1.3,.1,s*.57,yb+.72,.03,ST);box(B.stone,M,1.4,.18,.14,0,yb+1.42,.05,ST);box(B.stone,M,1.4,.1,.24,0,yb+.13,.06,ST);tri(B.plast,1.7,.68,.2,W0,LM.mx(x,yb+1.45,z0+.05));
   for(const s of[-1,1]){const a2=Math.atan(.8/1.05);B.tile.box(1.4,.08,2.1,x+s*.53,yb+1.9,z0-.62,0xffffff,0,0,-s*a2,[1.4,2.1])}}
  for(const x of[-7,5.5]){B.stone.box(.9,2.4,.8,x,h+th*.5+.9,-hs*.45,0xe8c8b0);B.stone.box(1.12,.16,1.02,x,h+th*.5+2.15,-hs*.45,ST);for(const s of[-1,1])B.tile.cyl(.14,.17,.5,x+s*.22,h+th*.5+2.45,-hs*.45,0xc09a84,10)}
  // tour
  const tx=w/2-1.2,tz=hs-1,H=h+6,Mt=k=>new M4().makeTranslation(tx,0,tz).multiply(face(3.4,3.4,k));
  for(let k=0;k<4;k++){const M=Mt(k),op=[[-.5,h+3.2,.5,h+5.1]];if(k<2)op.push([-.42,.95,.42,2.75],[-.42,4.3,.42,6.1]);wall(B.plast,M,-1.7,1.7,0,H,op,D,W0);if(k<2)for(const y of[.95,4.3])sash(M,0,y,.84,1.8,false);
   box(B.dark,M,1.0,1.9,.03,0,h+4.15,-D+.02,0x55504a);for(let j=0;j<9;j++)box(B.paint,M,1.0,.2,.025,0,h+3.32+j*.21,-D+.12,0x6b5a48,0,.75);
   for(const s of[-1,1])for(let j=0;j<6;j++){const l=j%2?.16:.26;box(B.stone,M,l,.3,.08,s*(.5+l/2),h+3.36+j*.32,.02,ST)}for(let j=-2;j<=2;j++)box(B.stone,M,.27,j?.28:.36,j?.08:.13,j*.28,h+5.25,.03,ST);box(B.stone,M,1.5,.12,.3,0,h+3.14,.04,ST);
   for(const [y,t,d] of[[3.62,.2,.16],[h+2.3,.22,.2],[H-.42,.16,.2],[H-.16,.3,.56]])box(B.stone,M,3.4+d,t,d,0,y,.02,ST);box(B.stone,M,3.52,.8,.12,0,.4,0,0xd8ccb8);
   for(const s of[-1,1])for(let j=0,y=.82;y<H-.6;j++,y+=.42){const l=(j+k)%2?.62:.38;box(B.stone,M,l,.405,.09,s*(1.745-l/2),y+.2,0,ST)}}
  {const M=Mt(0);B.paint.add(new T.CylinderGeometry(.62,.62,.06,28),0xf4f0e6,loc(M,0,h+1.35,.04,0,PI/2),0);B.stone.add(new T.TorusGeometry(.66,.07,8,28),ST,loc(M,0,h+1.35,.06));for(let k=0;k<12;k++){const a=k*PI/6;box(B.paint,M,.03,k%3?.08:.14,.02,Math.sin(a)*.5,h+1.35+Math.cos(a)*.5,.08,0x1b1b1b,-a)}box(B.paint,M,.045,.42,.02,.12,h+1.52,.09,0x1b1b1b,-.6);box(B.paint,M,.05,.3,.02,-.1,h+1.43,.09,0x1b1b1b,.9)}
  {const c=new T.CylinderGeometry(.02,2.62,4.4,4,1).toNonIndexed(),p=c.attributes.position,u=c.attributes.uv;c.rotateY(PI/4);for(let i=0;i<p.count;i++)u.setXY(i,u.getX(i)*10,u.getY(i)*4.8);B.slate.add(c,0xffffff,LM.mx(tx,H+2.2,tz),0);B.paint.cyl(.035,.05,1.5,tx,H+5,tz,0x3a3a3a,6);B.paint.box(.7,.06,.06,tx,H+5.3,tz,0x3a3a3a);B.paint.add(new T.SphereGeometry(.13,10,8),0xb89a50,LM.mx(tx,H+4.4,tz))}
  // porche : marches, colonnes galbées, fronton
  const z1=dp/2;for(const [a,b2,c,y] of[[5.4,.12,2.6,.06],[4.8,.12,2.1,.18]])B.stone.box(a,b2,c,0,y,z1+c/2-.1,ST);
  for(const s of[-1,1]){for(const zz of[1.35]){const pr=[[.24,0],[.24,.12],[.2,.2],[.175,.3],[.175,1.4],[.15,3.0],[.15,3.08],[.2,3.16],[.23,3.26],[.23,3.36]].map(p=>new V2(p[0],p[1]));B.stone.add(new T.LatheGeometry(pr,18),0xfaf0dc,LM.mx(s*1.75,.24,z1+zz),0);B.stone.box(.56,.12,.56,s*1.75,.3,z1+zz,ST);B.stone.box(.54,.1,.54,s*1.75,3.64,z1+zz,ST)}}
  B.stone.box(4.4,.34,1.9,0,3.86,z1+.85,ST);B.stone.box(4.7,.1,2.1,0,4.08,z1+.9,ST);tri(B.stone,4.6,.95,1.9,ST,LM.mx(0,4.13,z1+.85));for(const s of[-1,1])B.slate.box(2.6,.07,2.15,s*1.2,4.67,z1+.9,0xffffff,0,0,-s*Math.atan(.95/2.3),[2,2])};

 /* ---- Lycée : panneaux de béton préfabriqués, bandes de fenêtres alu, cage d'escalier vitrée, attique en bac acier ---- */
 const lycee=(K,w,h,dp)=>{const {B,box,wall,glass,frame}=K,C=0xf3f1ea,C2=0xd9d6cc,AL=0x55606c,D=.3,FL=[.95,4.45,7.95];
  for(let k=0;k<4;k++){const M=face(w,dp,k),ww=k%2?dp:w,n=k%2?4:12,dx=k%2?2.4:2.2,x0=-(n-1)*dx/2,H=[],W3=k%2?1.9:1.94;for(const y of FL)for(let c=0;c<n;c++){if(!k&&(c===5||c===6))continue;const x=x0+c*dx;H.push([x-W3/2,y,x+W3/2,y+1.75])}
   const hl=k?H:H.concat([[-2.15,.12,2.15,h-1.2]]);wall(B.conc,M,-ww/2,ww/2,0,h,hl,D,C);
   for(const q of H){frame(M,...q,-D+.06,AL,.06,2,1,.05);box(B.paint,M,.9,.05,.05,q[0]+.48,q[1]+.5,-D+.07,AL);glass(M,...q,-D+.03,[q[0]-(.13),q[1]-.95,q[2]+.13,q[1]+2.15],1,5);box(B.paint,M,q[2]-q[0]+.08,.035,.36,(q[0]+q[2])/2,q[1]-.02,-.1,0xb9bec2)}
   // joints creux des panneaux, bandeaux saillants, soubassement
   for(const y of[3.62,7.12])box(B.conc,M,ww+.12,.24,.2,0,y,.04,C2);for(let c=0;c<=n;c++){const x=x0-dx/2+c*dx;if(!k&&Math.abs(x)<2.2)continue;box(B.paint,M,.022,h-.6,.012,x,h/2+.3,.0,0x77746c)}for(const y of FL)for(const q of[-.42,2.12])box(B.paint,M,ww-.02,.018,.01,0,y+q,.0,0x8a877e);
   box(B.conc,M,ww+.1,.5,.16,0,.25,.0,0x9c9a92);
   // attique : bac acier à joints debout
   box(B.paint,M,ww+.5,1.5,.12,0,h+.75,.2,0x2c4d74);const ns=Math.round((ww+.5)/.42);for(let c=0;c<=ns;c++)box(B.paint,M,.025,1.44,.05,-(ww+.5)/2+c*(ww+.5)/ns,h+.75,.28,0x2c4d74);box(B.paint,M,ww+.7,.1,.36,0,h+1.54,.18,0xc6cace);box(B.paint,M,ww+.6,.08,.3,0,h-.02,.16,0xc6cace);
   // brise-soleil à lames au-dessus des fenêtres
   if(!k)for(const y of[6.32,9.82])for(const s of[-1,1]){for(let j=0;j<5;j++)box(B.paint,M,9.9,.03,.13,s*7.7,y,.14+j*.15,0xc6cace,0,.5);for(let j=0;j<=4;j++)box(B.paint,M,.04,.06,.8,s*(2.8+j*2.45),y,.4,0x8b9299)}}
  const F=face(w,dp,0),t=h-1.2;frame(F,-2.15,.12,2.15,t,-D+.08,0x3d4650,.08,4,1,.06,.12);for(const y of[2.75,3.6,6.25,7.1])box(B.paint,F,4.3,.07,.12,0,y,-D+.08,0x3d4650);for(const [y0,y1,r0,r1] of[[.12,2.75,0,3.4],[3.6,6.25,3.5,6.9],[7.1,t,7,10.2]])for(let c=0;c<4;c++)glass(F,-2.15+c*1.075,y0,-1.075+c*1.075,y1,-D+.03,[-2.6,r0,2.6,r1],2,7);
  for(const [a,e] of[[2.75,3.6],[6.25,7.1]])box(B.paint,F,4.2,e-a,.04,0,(a+e)/2,-D+.03,0x2c4d74);for(const s of[-1,1])box(B.conc,F,.34,t+.1,.5,s*2.32,t/2,.16,C2);box(B.conc,F,5,.24,.56,0,t+.1,.16,C2);for(const s of[-1,1])box(B.paint,F,.03,.9,.05,s*.12,1.25,-D+.2,0xc8ccd0);
  // auvent d'entrée
  const z=dp/2;B.paint.box(8.6,.1,3.3,0,3.42,z+1.8,0x3d4650);for(const q of[-4.25,4.25])B.paint.box(.12,.3,3.4,q,3.36,z+1.8,0x3d4650);B.paint.box(8.6,.3,.12,0,3.36,z+3.45,0x3d4650);for(let x=-4;x<=4;x+=.5)B.paint.box(.05,.1,3.2,x,3.33,z+1.8,0xb08a5a);for(const x of[-3.9,3.9])B.paint.cyl(.07,.07,3.3,x,1.65,z+3.2,0x3d4650,12);B.conc.box(10,.14,4,0,.05,z+1.9,C2);
  // toiture : étanchéité, panneaux solaires, traitement d'air
  B.conc.box(w-.2,.2,dp-.2,0,h+.06,0,0x5a5b5c);for(let k=0;k<7;k++){B.paint.box(2.6,.05,1.5,-10+k*2.9,h+1.35,-dp/2+2.2,0x16243c,0,-.35);B.paint.box(2.66,.03,1.56,-10+k*2.9,h+1.32,-dp/2+2.2,0xb8bcc0,0,-.35)}
  for(const x of[4,8,11]){B.paint.box(2.4,1.3,1.6,x,h+.95,-1.5,0xb9bdc0);for(let j=0;j<8;j++)B.paint.box(2.2,.05,.06,x,h+.5+j*.13,-.68,0x85898c);B.paint.cyl(.5,.5,.12,x-.3,h+1.65,-1.5,0x2a2d30,16)}
  B.conc.box(3.2,2.8,3.2,-w/2+4,h+1.5,1,C2);B.paint.box(3.5,.14,3.5,-w/2+4,h+2.95,1,0x8b9299);B.paint.cyl(.04,.05,4,w/2-3,h+3.5,-3,0x9aa0a5,6)};

 /* ---- IRUP : mur-rideau à lames verticales, bardage sombre, tour d'escalier en cassettes rouges ---- */
 const irup=(K,w,h,dp)=>{const {B,box,wall,glass,frame}=K,AL=0xaeb4ba,DK=0x3a3f45,D=.18,F=face(w,dp,0),FY=[[.45,3.3],[3.95,6.5],[7.15,9.7],[10.35,12.5]];
  box(B.dark,F,w,h,.1,0,h/2,-.42,0xffffff);for(const [y0,y1] of FY)for(let c=0;c<8;c++){const x=-9.6+c*2.4;glass(F,x,y0,x+1.2,y1,-D,[-9.6+Math.floor(c/2)*4.8,y0-.4,-4.8+Math.floor(c/2)*4.8,y1+.25],1,6);glass(F,x+1.2,y0,x+2.4,y1,-D,[-9.6+Math.floor(c/2)*4.8,y0-.4,-4.8+Math.floor(c/2)*4.8,y1+.25],1,6)}
  for(const y of[0,3.3,6.5,9.7,12.5]){const a=y?.65:.45;box(B.dark,F,w,a,.1,0,y+a/2,-.16,0xc8ccd2);box(B.paint,F,w,.07,.14,0,y+a,-.1,DK);if(y)box(B.paint,F,w,.07,.14,0,y,-.1,DK)}
  for(let k=0;k<=16;k++)box(B.paint,F,.06,h,.14,-9.6+k*1.2,h/2,-.1,DK);for(let k=0;k<=8;k++)box(B.paint,F,.07,h+.1,.55,-9.6+k*2.4,h/2,.18,AL);
  for(const y of[3.62,6.82,10.02,12.85]){for(let j=0;j<4;j++)box(B.paint,F,w+.1,.03,.14,0,y,.1+j*.16,AL,0,.45)}
  for(let k=1;k<4;k++){const M=face(w,dp,k),ww=k%2?dp:w,H=[],n=k%2?4:6,dx=ww/n;for(const [y0,y1] of FY)for(let c=0;c<n;c++){const x=-ww/2+dx*(c+.5);H.push([x-.85,y0+.45,x+.85,y1-.1])}wall(B.dark,M,-ww/2,ww/2,0,h,H,.26,0xffffff);
   for(const q of H){frame(M,...q,-.2,AL,.05,2,1,.045);glass(M,...q,-.23,[q[0]-.6,q[1]-.9,q[2]+.6,q[3]+.35],1,5);for(const s of[0,2])box(B.paint,M,.05,q[3]-q[1]+.1,.4,q[s],(q[1]+q[3])/2,.02,AL);for(const s of[1,3])box(B.paint,M,q[2]-q[0]+.1,.05,.4,(q[0]+q[2])/2,q[s],.02,AL)}}
  for(let k=0;k<4;k++){const M=face(w,dp,k),ww=k%2?dp:w;box(B.conc,M,ww+.4,1.5,.22,0,h+.75,.1,0xc9cbcc);for(let x=-ww/2+1.2;x<ww/2;x+=2.4)box(B.paint,M,.02,1.5,.012,x,h+.75,.21,0x6c7074);box(B.paint,M,ww+.6,.08,.42,0,h+1.54,.08,0x8b9299);box(B.conc,M,ww+.08,.4,.12,0,.2,0,0x8d8e8c)}
  B.conc.box(w-.4,.1,dp-.4,0,h+.05,0,0x4a4c4e);
  // tour d'escalier : cassettes sur ossature sombre, fente vitrée
  const rx=w/2-2,H=h+1.8;B.dark.box(1.42,H-.05,1.7,rx,H/2,dp/2+.8,0x909090);const RC=[0xb02a1c,0xa82617,0xb83022],nr=Math.round(H/1.24);for(let j=0;j<nr;j++){const y=(j+.5)*H/nr,hh=H/nr-.025;for(const s of[-1,1])B.paint.box(.7,hh,.05,rx+s*.3625,y,dp/2+1.68,RC[(j*7+s+1)%3]);for(const s of[-1,1])B.paint.box(.05,hh,1.72,rx+s*.74,y,dp/2+.82,RC[(j*5+s+2)%3])}
  B.paint.box(1.66,.08,1.94,rx,H+.03,dp/2+.8,0x5a1810);
  // entrée
  const z=dp/2;B.paint.box(6.6,.12,3.4,0,3.1,z+1.9,DK);B.paint.box(6.6,.34,.1,0,3.02,z+3.6,DK);for(const s of[-1,1])B.paint.box(.1,.34,3.4,s*3.3,3.02,z+1.9,DK);for(let x=-3;x<=3;x+=.4)B.paint.box(.05,.08,3.2,x,2.98,z+1.9,0xb08a5a);for(const s of[-3,3])B.paint.cyl(.08,.08,2.95,s,1.5,z+3.35,AL,14);B.conc.box(7.6,.14,4,0,.05,z+2,0xcfccc2);for(const s of[-1,1]){B.paint.box(.035,1.0,.06,s*.12,1.25,z+.02,0xd0d4d8);B.paint.box(.08,2.55,.1,s*1.2,1.3,z-.06,AL)}B.paint.box(2.4,.08,.1,0,2.58,z-.06,AL);
  // toit : local technique vitré, solaire, traitement d'air
  {const M=new M4().makeTranslation(0,0,-1.5+dp*.25);for(let c=0;c<5;c++)glass(M,-5+c*2,h+1,-3+c*2,h+3.2,0,[-5,h+.4,5,h+3.4],2,5);frame(M,-5,h+1,5,h+3.2,.03,DK,.08,5,1,.06);B.dark.box(9.9,2.3,dp*.5-.1,0,h+2.1,-1.6,0xffffff);B.paint.box(10.4,.18,dp*.5+.5,0,h+3.3,-1.5,0xb9bdc0)}
  for(let k=0;k<6;k++)B.paint.box(2.2,.05,1.4,-7+k*2.6,h+1.8,dp/2-1.9,0x16243c,0,-.4);for(const x of[-6,5]){B.paint.box(2.2,1.2,1.5,x,h+.8,-dp/2+1.2,0xb9bdc0);B.paint.cyl(.45,.45,.1,x,h+1.45,-dp/2+1.2,0x2a2d30,16)}B.paint.cyl(.04,.05,5,-w/2+2,h+3.4,2,0x9aa0a5,6)};

 /* ---- Iveco : façade de l'usine (le hall nervuré reste dans app.js) : socle béton, bureaux vitrés, hall d'accueil, portes de quai ---- */
 const iveco=(K,w,h,dp)=>{const {B,box,wall,glass,frame}=K,F=face(w,dp,0),D=.34,AL=0x434a52,H=[[-16,.15,-7,3.5],[13.9,.15,16.5,4.0]];for(const x of[2.2,6.6,11])H.push([x-1.7,.15,x+1.7,4.0]);const Hw=[...Array(12)].map((_,c)=>[-16.5+c*3-1.3,4.95,-16.5+c*3+1.3,6.4]);
  // socle en panneaux béton, bardage au-dessus, bandeau bleu
  wall(B.conc,F,-w/2,w/2,0,4.4,H.map(q=>[q[0],q[1],q[2],q[3]]),D,0xd9dad8);for(let x=-w/2+2.4;x<w/2;x+=2.4)box(B.paint,F,.02,4.3,.012,x,2.2,0,0x7c7e7e);
  wall(B.paint,F,-w/2,w/2,4.4,h,Hw,D,0xb7bcc0);for(let x=-w/2;x<=w/2;x+=.3){const cut=Hw.some(q=>x>q[0]-.08&&x<q[2]+.08);if(cut){box(B.paint,F,.11,.5,.05,x,4.68,.02,0xc3c8cc);box(B.paint,F,.11,h-6.45,.05,x,(h+6.45)/2,.02,0xc3c8cc)}else box(B.paint,F,.11,h-4.4,.05,x,(h+4.4)/2,.02,0xc3c8cc)}
  box(B.paint,F,w+.1,.62,.09,0,7.05,.04,0x1f4f96);box(B.paint,F,w+.1,.05,.12,0,6.72,.04,0xe4e7ea);box(B.paint,F,w+.1,.05,.12,0,7.38,.04,0xe4e7ea);box(B.paint,F,w+.14,.1,.16,0,4.4,.02,0x6b7177);
  for(const q of Hw){frame(F,...q,-D+.08,AL,.06,2,1,.05);glass(F,...q,-D+.04,[q[0]-.2,q[1]-.9,q[2]+.2,q[3]+.7],1,6);box(B.paint,F,2.74,.05,.42,(q[0]+q[2])/2,q[1]-.02,-.1,0x8f959a);for(const s of[0,2])box(B.paint,F,.07,1.5,.4,q[s],(q[1]+q[3])/2,-.13,0x8f959a);box(B.paint,F,2.74,.07,.4,(q[0]+q[2])/2,q[3],-.13,0x8f959a)}
  frame(F,...H[0],-D+.08,AL,.08,6,1,.06,.12);box(B.paint,F,9,.07,.1,-11.5,2.6,-D+.08,AL);for(let c=0;c<6;c++)glass(F,-16+c*1.5,.15,-14.5+c*1.5,3.5,-D+.03,[-17,0,-6,3.9],2,9);for(const s of[-1,1])box(B.paint,F,.03,.9,.05,-11.5+s*.12,1.25,-D+.18,0xd0d4d8);
  // portes sectionnelles : 6 panneaux, hublots, butoirs, guides, numéro
  for(const q of H.slice(1)){const x=(q[0]+q[2])/2,ww=q[2]-q[0];for(let j=0;j<6;j++){const y=q[1]+.32+j*.64;box(B.paint,F,ww,.62,.06,x,y,-D+.06,j%2?0xaeb4b8:0xb6bcc0);for(const e of[-.14,.14])box(B.paint,F,ww-.1,.03,.02,x,y+e,-D+.1,0x9aa0a5)}for(let c=0;c<4;c++)glass(F,q[0]+.2+c*(ww-.4)/4+.06,q[1]+2.02,q[0]+.2+(c+1)*(ww-.4)/4-.06,q[1]+2.42,-D+.1,[q[0]-2,0,q[2]+2,6],2,9);
   for(const s of[-1,1]){box(B.paint,F,.2,.62,.24,x+s*(ww/2+.22),.75,.1,0x1b1b1b);box(B.paint,F,.12,3.9,.2,x+s*(ww/2+.06),2.1,.02,0x2e3338);for(let j=0;j<5;j++)box(B.paint,F,.125,.18,.205,x+s*(ww/2+.06),.3+j*.36,.022,0xd9a21c)}box(B.paint,F,ww+.4,.2,.3,x,4.12,.02,0x2e3338)}
  const z=dp/2;for(const q of H.slice(1)){const x=(q[0]+q[2])/2,ww=q[2]-q[0]+.6;B.paint.box(ww,.08,1.7,x,4.5,z+.85,0x3a3f45,0,.08);for(const s of[-1,1]){B.paint.bar(new V3(x+s*ww*.46,4.45,z+.05),new V3(x+s*ww*.46,4.42,z+1.6),.07,0x3a3f45);B.paint.bar(new V3(x+s*ww*.46,5.1,z+.05),new V3(x+s*ww*.46,4.45,z+1.5),.03,0x6b7177)}}
  B.paint.box(10,.1,2.6,-11.5,3.92,z+1.3,0x3a3f45);B.paint.box(10,.34,.1,-11.5,3.84,z+2.6,0x1f4f96);for(let k=0;k<4;k++)B.paint.cyl(.06,.06,3.85,-15.5+k*2.7,1.92,z+2.4,0x55606a,12);
  B.conc.box(w,.14,3,0,.05,z+1.5,0xbdbbb2)};

 /* ---- parvis : enrobé, places de parking, bordures et trottoir en relief ; plus de pelouse peinte (la vraie herbe vient jusqu'aux bordures) ---- */
 const asM=new T.MeshStandardMaterial({map:asph.map,normalMap:asph.nor,color:0xb4b4b6,roughness:.95,envMapIntensity:.8}),grM=new T.MeshStandardMaterial({map:grav,color:0xb8b2a4,roughness:1}),lnM=new T.MeshStandardMaterial({color:0xcfcdc4,roughness:.85,polygonOffset:true,polygonOffsetFactor:-2});
 const site=(g,w,dp,mergeGeometries)=>{const z0=dp/2+2.4,z1=dp/2+7,W2=w+8,P=(a,b,x,y,z,s)=>{const q=new T.PlaneGeometry(a,b).rotateX(-PI/2),u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*a/s,u.getY(i)*b/s);q.translate(x,y,z);return q};
  const add=(q,m)=>{const o=new T.Mesh(q,m);o.receiveShadow=true;g.add(o)};add(P(W2,z1-z0,0,.03,(z0+z1)/2,3),asM);add(P(w+2.4,dp+2.4,0,.0,0,1.6),grM);
  const L=[];for(let k=0;k<=Math.floor(w/2.6);k++)L.push(P(.1,3.3,-w/2+k*2.6,.036,z0+2.4,1));L.push(P(Math.floor(w/2.6)*2.6,.1,-w/2+Math.floor(w/2.6)*1.3,.036,z0+.75,1));add(mergeGeometries(L),lnM);
  const m=LM.mg();for(let x=-W2/2;x<W2/2-.01;x+=1)m.box(.985,.42,.16,x+.5,-.1,z1+.08,0xc9c6bc);for(let z=z0;z<z1;z+=1)for(const s of[-1,1])m.box(.16,.42,.985,s*(W2/2+.08),-.1,Math.min(z+.5,z1-.4),0xc9c6bc);for(let x=-w/2-1.5;x<w/2+1.49;x+=.6)for(let j=0;j<3;j++)m.box(.588,.3,.725,x+.3,-.03,dp/2+.38+j*.74,0xc4c0b4);
  for(let x=-w/2-1.5;x<w/2+1.49;x+=1)m.box(.985,.36,.14,x+.5,-.03,z0-.07,0xd2cfc6);m.build(concM,g,false)};
 return{kit,site,face,loc,tileRoofG,build:[college,lycee,iveco,irup],load(){late.forEach(f=>f())}}}
