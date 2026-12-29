/* Bas-côtés de la route : plantes de talus (cartes cuites depuis Poly Haven, assets/verge_col*.webp)
   et bourrelets de neige laissés par le chasse-neige. Outils de cuisson : portfolio-tools/bake/pl.* */
const fr=x=>x-Math.floor(x),h2=(x,y)=>fr(Math.sin(x*127.1+y*311.7)*43758.5453);
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return(h2(i,j)*(1-f)+h2(i+1,j)*f)*(1-g)+(h2(i,j+1)*(1-f)+h2(i+1,j+1)*f)*g};
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;

/* o : T, S, SP, SD, N, L, W, QL, MOB, ANI, WU (vent), DZ (zones), hAt (hauteur du sol), skip(u), campus [[u, côté]…], snow [u0,u1], add(mesh) */
export function verge(o){
 const {T,SP,SD,N,L,W,QL,MOB,ANI,WU,DZ,hAt,add}=o;let sd0=9173;const rr=()=>(sd0=(sd0*16807)%2147483647)/2147483647;
 const zs=DZ.uSn.value,snowK=z=>(1-sm(zs.x-50,zs.x+30,z))*sm(zs.y-30,zs.y+50,z),dm=L/N;
 const at=(f,sd,lat,out)=>{const i=Math.min(N-1,Math.floor(f)),t=f-i,a=SP[i],b=SP[i+1],s=SD[i],r=SD[i+1]||s;return out.set(lerp(a.x,b.x,t)+lerp(s.x,r.x,t)*sd*lat,lerp(a.y,b.y,t),lerp(a.z,b.z,t)+lerp(s.z,r.z,t)*sd*lat)};
 const start=plants();if(o.snow)berms();return start;

 function plants(){
  // trois cartes croisées, pied légèrement évasé ; taille réelle selon la case de l'atlas
  // contour à 8 côtés par case de l'atlas (portfolio-tools/hullv.py) : le vide autour des tiges n'est pas calculé
  const HV=[.183,0,.817,0,.941,.075,.938,.674,.788,.96,.156,.832,.062,.461,.058,.133,.086,0,.832,0,.836,.373,.804,.679,.599,.802,.308,.75,.141,.662,.067,.38,.084,0,.882,0,1,.14,1,.308,.905,.524,.697,.729,.152,.6,.04,.178,.936,0,.936,.059,.91,.139,.638,.59,.373,.574,.316,.464,.275,.373,.145,0,.751,0,.892,.12,.899,.629,.826,.803,.582,.918,.307,.84,.126,.536,.106,0,.183,0,.762,0,.877,.394,.815,.574,.707,.752,.382,.992,.23,.783,.137,.57,.202,0,.702,0,.796,.021,.84,.164,.876,.781,.614,.788,.463,.758,.178,.648,.116,.048,.312,0,.698,0,.856,.032,.996,.435,.873,.922,.282,.796,.106,.221];
  const CH=[.9,.9,.6,.42,.9,.9,.6,.6],pos=[],uv=[],idx=[],vp=[];for(let k=0;k<3;k++){const a=k*Math.PI/3,c=Math.cos(a)*.5,s=Math.sin(a)*.5,q=pos.length/3,ox=-Math.sin(a)*.06*(k-1),oz=Math.cos(a)*.06*(k-1);
   for(let j=0;j<8;j++){pos.push((j<4?-c:c)+ox,j%4<2?0:1,(j<4?-s:s)+oz);uv.push(j,0);vp.push(ox,oz,c,s);if(j>1)idx.push(q,q+j-1,q+j)}}
  const nor=new Float32Array(pos.length);for(let k=1;k<nor.length;k+=3)nor[k]=1;
  const pA=new T.Float32BufferAttribute(pos,3),uA=new T.Float32BufferAttribute(uv,2),nA=new T.BufferAttribute(nor,3);
  const vpA=new T.Float32BufferAttribute(vp,4);const blank=new T.DataTexture(new Uint8Array(4),1,1);blank.colorSpace=T.SRGBColorSpace;blank.needsUpdate=true;
  const mt=new T.MeshStandardMaterial({map:blank,roughness:.9,side:T.DoubleSide,alphaTest:.32,envMapIntensity:1.1});mt.alphaToCoverage=!MOB&&QL===2;
  mt.onBeforeCompile=sh=>{sh.uniforms.uW=WU;sh.uniforms.hV={value:HV};
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 vk,vp;uniform vec2 hV[64];uniform float uW;varying float vH,vCl,vDr;varying vec2 vQv;')
    .replace('#include <begin_vertex>',`vec2 hp=hV[int(vk.x+.5)*8+int(uv.x+.5)];vec3 pq=vec3(vp.x+vp.z*(hp.x*2.-1.),hp.y,vp.y+vp.w*(hp.x*2.-1.)),transformed=pq;vH=pq.y;vCl=vk.x;vDr=vk.z;vQv=hp;
 {vec3 wo=instanceMatrix[3].xyz;transformed*=1.-smoothstep(${QL===2?'100.,140.':'70.,100.'},distance(cameraPosition.xz,wo.xz));
  float ph=uW*1.7+wo.x*.06+wo.z*.045,k=pq.y*pq.y*.075;transformed.x+=(sin(ph)*.7+.3*sin(ph*2.7+pq.x*3.))*k;transformed.z+=(cos(ph*.83)*.5+.3*sin(ph*3.1))*k;}`);
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vH,vCl,vDr;varying vec2 vQv;')
    .replace('#include <map_fragment>',`vec2 cl=vec2(mod(vCl+.5,4.),floor((vCl+.5)/4.));cl.x=floor(cl.x);
 vec2 q=vec2(clamp(vQv.x,.006,.994),clamp(vQv.y,.006,.994));vec2 dx=dFdx(vQv)*vec2(.25,.5),dy=dFdy(vQv)*vec2(.25,.5);
 vec4 tx=textureGrad(map,vec2((cl.x+q.x)*.25,(1.-cl.y+q.y)*.5),dx,dy);
 // les tiges fines gardent leur épaisseur au loin
 tx.a*=1.+.35*clamp(log2(max(length(dx)*2048.,length(dy)*1024.)),0.,3.);
 vec3 c=tx.rgb;float g=dot(c,vec3(.3,.59,.11)),veg=smoothstep(.02,-.03,c.r-c.g*1.12)*smoothstep(.0,.03,c.g-c.b);
 vec3 fresh=c*vec3(1.75,2.05,.95),dry=mix(c,vec3(g),.35)*vec3(2.35,1.95,1.05);c=mix(min(c,vec3(.62))*.78,mix(fresh,dry,vDr),veg);
 diffuseColor=vec4(c*mix(.34,1.,smoothstep(0.,.42,vH)),tx.a);`)
    .replace('#include <normal_fragment_begin>','float faceDirection=1.0;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};
  mt.customProgramCacheKey=()=>'verge2';
  // semis : espèces par taches, plantes basses au ras de la route, hautes herbes au-dehors
  const v=new T.Vector3(),q=new T.Quaternion(),sc=new T.Vector3(),m=new T.Matrix4(),UP=new T.Vector3(0,1,0),seg=Math.max(4,Math.round(55/dm)),per=(QL===2?5.4:QL===1?3.6:2.4)*dm;
  for(const sd of[-1,1])for(let i0=0;i0<N;i0+=seg){const M=[],K=[];for(let i=i0;i<Math.min(N,i0+seg);i++){const u=i/N;if(o.skip(u)||o.side(u,sd))continue;
    const near=o.campus.some(c=>c[1]===sd&&Math.abs(c[0]-u)*L<24),cl=vn(i*dm*.045+sd*31,3.3),n=per*(.55+.9*cl);
    for(let k=Math.floor(n+rr());k>0;k--){const e=Math.pow(rr(),.85),lat=W+.5+e*(near?1.6:3.2);at(i+rr(),sd,lat,v);if(snowK(v.z)>.04)continue;
     const g=hAt(v.x,v.z);v.y=(lat<W+2.6?Math.max(v.y+.01,g):g)-.02;
     const p=vn(v.x*.11+7,v.z*.11),p2=vn(v.x*.045,v.z*.045+19),low=e<.32;
     let c;if(low)c=p<.42?3:p<.6?2:6;else if(e<.55)c=p2<.4?2:p2<.52?6:p2<.62?7:rr()<.5?0:1;else c=p<.34?1:p<.4?5:p<.52?4:p<.62?7:p<.7?6:0;if(rr()<.16)c=rr()<.5?0:2;
     const s=(low?.62:lerp(.72,1.12,e))*(.8+rr()*.5);q.setFromAxisAngle(UP,rr()*6.283);sc.set(1.2*s,CH[c]*s*(.9+rr()*.25),1.2*s);M.push(m.compose(v,q,sc).clone());K.push(c,0,Math.min(1,.15+.75*vn(v.x*.03+3,v.z*.03+rr()*.6)),0)}}
   if(!M.length)continue;const g=new T.BufferGeometry();g.setAttribute('position',pA);g.setAttribute('uv',uA);g.setAttribute('normal',nA);g.setAttribute('vp',vpA);g.setIndex(idx);g.setAttribute('vk',new T.InstancedBufferAttribute(new Float32Array(K),4));
   const I=new T.InstancedMesh(g,mt,M.length);M.forEach((x,j)=>I.setMatrixAt(j,x));I.computeBoundingSphere();I.receiveShadow=true;I.layers.set(1);add(I)}
  return()=>new T.TextureLoader().load(`assets/verge_col${QL===2?'':'_s'}.webp`,t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;mt.map=t})}

 function berms(){
  const step=(QL===2?.34:QL===1?.5:.9)/dm,i0=Math.max(0,(o.snow[0]-.03)*N),i1=Math.min(N-1,(o.snow[1]+.03)*N),nr=Math.floor((i1-i0)/step);
  // profil : face raide côté route, crête bosselée, pente douce vers le pré
  const LT=QL===2?[.12,.3,.45,.6,.76,.94,1.14,1.36,1.6,1.9,2.25,2.65,3.1,3.7,4.5,5.6]:QL===1?[.12,.36,.6,.86,1.14,1.5,1.95,2.5,3.3,4.3,5.6]:[.12,.5,.95,1.5,2.4,3.8,5.6],nc=LT.length;
  const prof=x=>x<1.25?Math.pow(sm(.1,1.25,x),.8):1-Math.pow(sm(1.25,5.6,x),.62);
  const mt=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.74,envMapIntensity:.9,emissive:new T.Color(.022,.036,.07)});
  if(QL>0){mt.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vBw;').replace('#include <project_vertex>','#include <project_vertex>\n{vec4 bw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nbw=instanceMatrix*bw;\n#endif\nvBw=(modelMatrix*bw).xyz;}');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vBw;float bH(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float bN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(bH(i),bH(i+e.yxx),f.x),mix(bH(i+e.xyx),bH(i+e.yyx),f.x),f.y),mix(mix(bH(i+e.xxy),bH(i+e.yxy),f.x),mix(bH(i+e.xyy),bH(i+1.),f.x),f.y),f.z);}
float bS(vec3 p,float d){return bN(p*3.7)*.62+bN(p*9.1)*.26+(d<18.?bN(p*24.)*.09*(1.-smoothstep(6.,18.,d)):0.);}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float dv=length(vViewPosition),k=1.-smoothstep(16.,70.,dv);if(k>.01){const float e=.02;float a=bS(vBw,dv);vec3 g=vec3(bS(vBw+vec3(e,0.,0.),dv),bS(vBw+vec3(0.,e,0.),dv),bS(vBw+vec3(0.,0.,e),dv))-a;
  normal=normalize(normal-(viewMatrix*vec4(g/e,0.)).xyz*.1*k);diffuseColor.rgb*=mix(1.,.84+.3*a,k);}}`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {float s=bH(floor(vBw*70.));totalEmissiveRadiance+=diffuseColor.rgb*step(.994,s)*(1.-smoothstep(5.,26.,length(vViewPosition)))*.8;}`)};mt.customProgramCacheKey=()=>'berm3'}
  const v=new T.Vector3(),w=new T.Vector3(),q=new T.Quaternion(),e=new T.Euler(),sc=new T.Vector3(),m=new T.Matrix4(),B=[];
  for(const sd of[-1,1]){const P=new Float32Array((nr+1)*nc*3),C=new Float32Array((nr+1)*nc*3);
   for(let r=0;r<=nr;r++){const f=i0+r*step,s=f*dm,am=.5+.42*vn(s*.055+sd*17,1.7)+.16*(vn(s*.4+sd*9,5.1)-.5);
    for(let c=0;c<nc;c++){const x=LT[c],o3=(r*nc+c)*3;at(f,sd,W+x+(vn(s*.6+sd*3,x*2)-.5)*.16*sm(.1,.5,x),v);const k=snowK(v.z),g=hAt(v.x,v.z),pr=prof(x);
     const lump=(vn(s*1.1+sd*40,x*1.6)-.5)*.34+(vn(s*2.9+sd*11,x*3.4)-.5)*.2+(vn(s*6.3,x*7+sd*5)-.5)*.09,h=k*Math.max(0,pr*am+lump*Math.min(1,pr*1.5)*(x<1.25?1:.75));
     const base=c===0?v.y-.03:x<3?Math.max(v.y+.02,g):lerp(Math.max(v.y+.02,g),g,sm(3,3.7,x));P[o3]=v.x;P[o3+1]=c===nc-1?g-.12:base+h-(1-sm(.02,.2,k))*.3;P[o3+2]=v.z;
     const gr=vn(s*1.7,x*3+sd*8),dirt=(1-sm(.15,1.05,x+(gr-.5)*.7))*.75+(1-sm(.9,2.4,x))*.16*sm(.45,.8,gr),l=.93+.07*gr;C[o3]=lerp(.84*l,.24,dirt);C[o3+1]=lerp(.885*l,.225,dirt);C[o3+2]=lerp(.96*l,.215,dirt);
     // blocs projetés par la lame, sur la face et au pied
     if(QL>0&&c>1&&c<nc-5&&k>.5&&rr()<(QL===2?.05:.025)*(x<1.2?1.6:.7)){const z=.035+Math.pow(rr(),3)*.2;w.set(v.x,P[o3+1]+z*.25,v.z);q.setFromEuler(e.set(rr()*6,rr()*6,rr()*6));sc.set(z*(.8+rr()*.6),z*(.6+rr()*.4),z*(.8+rr()*.6));B.push([m.compose(w,q,sc).clone(),dirt*.7])}}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(C,3));const ix=[],tri=(r,c)=>{const a=r*nc+c,b=a+1,d=a+nc,h=d+1;sd>0?ix.push(a,b,d,b,h,d):ix.push(a,d,b,b,d,h)};
   for(let r=0;r<nr;r++)for(let c=0;c<nc-1;c++)tri(r,c);g.setIndex(ix);g.computeVertexNormals();
   const ch=Math.max(8,Math.round(50/(step*dm))),fl=(nc-1)*6;for(let r=0;r<nr;r+=ch){const n=Math.min(ch,nr-r),gg=new T.BufferGeometry();for(const a of['position','color','normal'])gg.setAttribute(a,g.attributes[a]);
     gg.setIndex(ix.slice(r*fl,(r+n)*fl));const a=(r+(n>>1))*nc*3+6;gg.boundingSphere=new T.Sphere(new T.Vector3(P[a],P[a+1],P[a+2]),n*step*dm*.6+7);const M=new T.Mesh(gg,mt);M.receiveShadow=true;o.S.add(M)}}
  if(B.length){const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),j=.78+.4*vn(x*2.3+9,y*2.3+z*1.7);p.setXYZ(k,x*j,y*j,z*j)}g.computeVertexNormals();g.deleteAttribute('uv');g.setAttribute('color',new T.BufferAttribute(new Float32Array(p.count*3).fill(1),3));
   const I=new T.InstancedMesh(g,mt,B.length),c=new T.Color();B.forEach(([x,d],j)=>{I.setMatrixAt(j,x);I.setColorAt(j,c.setRGB(lerp(.86,.4,d),lerp(.9,.39,d),lerp(.97,.38,d)))});I.computeBoundingSphere();I.receiveShadow=true;o.S.add(I)}}
}
