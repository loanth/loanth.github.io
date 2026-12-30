/* Socle commun des mondes de projets : ciel photo, lumière, relief, route, panneaux, végétation, ville, public, voitures.
   Tout ce qui existe déjà dans la balade (ciel, soleil, herbe, chaussée, reflets, arbres) est emprunté le temps de la visite,
   puis rendu : les shaders sont déjà compilés et la mémoire vidéo n'est pas doublée. Voir env/README.md. */
import {crowd} from '../gens.js';
import {toolkit} from '../village.js';
import flore from './flore.js';
import vie,{ciel} from './vie.js';
export default function monde(G){
const {T,R,S,cam,PRD,PROJ,PRJ,V,UP,PI,W,QL,MOB,RM,ANI,TX,MX,LM,mergeGeometries,tex:texO,puffT,sm,lerp,sky,skyMat,envMat,envS,pmrem,hemi,sunL,SUN,DZ,GF,FOGU,finM,brightM,RFL,RFU,NZT,WU,SHX,broadImp,firImp}=G;
const KG=new WeakSet(),MC={},TAU=PI*2,NP=600,UZ=new T.Vector3(0,0,1),clamp=(x,a,b)=>x<a?a:x>b?b:x;
const once=(k,f)=>MC[k]||(MC[k]=f()),VIE=window.__vie=vie(G);let DOME=null;
const ld=new T.TextureLoader(),flat=(r,g,b,s)=>{const t=new T.DataTexture(new Uint8Array([r,g,b,255]),1,1);if(s)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t};
const TP={};/* photo : pastille de la couleur moyenne tout de suite, vraie image dès qu'elle arrive */
const photo=(n,mean)=>{if(TP[n])return TP[n];const o=TP[n]={d:{value:flat(...mean,1)},n:{value:flat(128,128,255)},m:{value:new T.Color().setRGB(mean[0]/255,mean[1]/255,mean[2]/255,T.SRGBColorSpace)}},w=(t,s)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;if(s)t.colorSpace=T.SRGBColorSpace;return t};
 o.p=Promise.all([new Promise(r=>ld.load(`assets/ph/${n}_diff.webp`,t=>{o.d.value=w(t,1);r()},undefined,r)),QL>0?new Promise(r=>ld.load(`assets/ph/${n==='gravel_floor_02'?'gravel':n}_nor_gl.webp`,t=>{o.n.value=w(t);r()},undefined,r)):0]);return o};
/* ---------- sols : photo recolorée, dalles, damier, rides de sable, falaises sur les pentes, sol mouillé ---------- */
const PHO={gravier:['gravel_floor_02',[173,170,159]],beton:['asphalt_01',[89,80,70]],gres:['sandstone_blocks_05',[178,159,136]],marbre:['marble_01',[177,157,121]],falaise:['marble_cliff_03',[100,89,79]],plat:['plaster_stone_wall_01',[155,137,114]],asph:['asphalt_01',[89,80,70]],pierre:['old_stone_wall',[136,121,101]],bois:['rough_wood',[108,99,89]]};
/* o : ph (photo), sc (mètres par image), a, b (deux teintes), dal [l, h, joint], ck (damier, mètres), rid (rides), roc (teinte des pentes), r (rugosité), wet, det (force de la photo) */
function sol(o={}){const f=PHO[o.ph||'gravier'],p=photo(f[0],f[1]),U={dT:p.d,nT:p.n,dM:p.m,uNz:NZT,rockMap:{value:TX.rock},cA:{value:new T.Color(o.a==null?0xffffff:o.a)},cB:{value:new T.Color(o.b==null?(o.a==null?0xffffff:o.a):o.b)},cR:{value:new T.Color(o.roc==null?0xffffff:o.roc)},
  pA:{value:new T.Vector4(1/(o.sc||3),o.ck||0,o.rid||0,o.roc==null?0:1)},pB:{value:new T.Vector4(...(o.dal||[0,0,0]),o.det==null?1:o.det)},pC:{value:new T.Vector4(o.wet||0,o.nk==null?1:o.nk,o.str||0,o.grid||0)},cG:{value:new T.Color(o.gc==null?0:o.gc).multiplyScalar(o.gi||1)}};
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:o.r==null?.92:o.r,metalness:o.me||0,envMapIntensity:o.env==null?.9:o.env,side:o.dbl?T.DoubleSide:T.FrontSide});m.userData.U=U;if(o.g){U.cA.value.multiplyScalar(o.g);U.cB.value.multiplyScalar(o.g);U.cR.value.multiplyScalar(o.g)}
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp,vWn;').replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nmat4 iM_=modelMatrix*instanceMatrix;\n#else\nmat4 iM_=modelMatrix;\n#endif\nvWp=(iM_*vec4(position,1.)).xyz;vWn=normalize(mat3(iM_)*normal);');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWp,vWn;uniform sampler2D dT,nT,uNz,rockMap;uniform vec3 dM,cA,cB,cR,cG;uniform vec4 pA,pB,pC;vec3 sN=vec3(0.);float sR=0.,sP=0.;vec3 sE=vec3(0.);
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(uNz,(i+f+.5)/128.).r;}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
{vec3 n=normalize(vWn),an=abs(n);vec3 ax=an.y>.6?vec3(0.,1.,0.):an.x>an.z?vec3(1.,0.,0.):vec3(0.,0.,1.);vec2 w=${o.uv?'vUv':'ax.y>.5?vWp.xz:ax.x>.5?vWp.zy:vWp.xy'};float ds=length(vViewPosition);
 vec2 wq=w,sl=vec2(0.);float gj=0.;
 if(pB.x>0.){vec2 g=w/pB.xy;float rw=floor(g.y);g.x+=mod(rw,2.)*.5;sl=floor(g);vec2 fr=abs(fract(g)-.5)*pB.xy,e=pB.xy*.5-fr;float jw=pB.z,aa=fwidth(w.x)+fwidth(w.y);gj=(1.-smoothstep(jw*.5,jw*.5+aa,min(e.x,e.y)))*(1.-smoothstep(.05,.25,aa));wq=w+fract(sin(sl.x*12.9+sl.y*78.2)*vec2(437.5,917.1))*7.;}
 vec2 uv=wq*pA.x;vec3 c1=texture2D(dT,uv).rgb,c2=texture2D(dT,uv*.23+.37).rgb;vec3 ph=mix(c1,c2,smoothstep(14.,60.,ds)*.8)/max(dM,vec3(.02));
 float m1=nz(w*.05)*.6+nz(w*.19+7.)*.4,m2=nz(w*1.3);vec3 t=mix(cA,cB,smoothstep(.3,.72,m1));
 if(pA.y>0.){vec2 q=w/pA.y;vec2 fw=fwidth(q)+1e-4;vec2 i=(abs(fract((q-.5*fw)*.5)-.5)-abs(fract((q+.5*fw)*.5)-.5))/(.5*fw);float ck=.5-.5*i.x*i.y;t=mix(cA,cB,clamp(ck,0.,1.));}
 vec3 c=t*mix(vec3(1.),clamp(ph,.2,2.4),pB.w)*(.88+.24*m2*m1+.04);
 if(pB.x>0.){c*=.88+.24*fract(sin(sl.x*41.3+sl.y*17.7)*951.1);c*=1.-.55*gj;}
 // rides de sable (ou traits de râteau)
 if(pA.z>0.){float wv=nz(w*.12)*6.+nz(w*.4)*1.4,k=6.2831853/max(pC.z,.2),fz=1.-smoothstep(25.,90.,ds);float a=(w.x*.35+w.y)*k+wv;float s=sin(a);c*=1.+.1*s*pA.z*fz;sN+=vec3(.35,0.,1.)*cos(a)*.3*pA.z*fz;}
 // roche sur les pentes : strates et grandes veines
 float rk=0.;if(pA.w>0.){rk=smoothstep(.86,.7,n.y+(nz(w*.3)-.5)*.12);if(rk>.0){vec3 bw=pow(an,vec3(4.));bw/=bw.x+bw.y+bw.z;vec3 q=vWp/11.;vec3 r=texture2D(rockMap,q.zy).rgb*bw.x+texture2D(rockMap,q.xz).rgb*bw.y+texture2D(rockMap,q.xy).rgb*bw.z;vec3 r2=texture2D(rockMap,q.zy*4.3).rgb*bw.x+texture2D(rockMap,q.xz*4.3).rgb*bw.y+texture2D(rockMap,q.xy*4.3).rgb*bw.z;
  float l=dot(r,vec3(.33))*5.2,l2=dot(r2,vec3(.33))*5.2;float st=nz(vec2(vWp.y*.55+nz(vWp.xz*.05)*3.,1.5))*.6+nz(vec2(vWp.y*2.1+nz(vWp.xz*.09)*2.,4.5))*.4;vec3 rc=cR*(.55+.45*l)*mix(1.,.5+.5*l2,1.-smoothstep(20.,120.,ds)*.7)*mix(vec3(.72,.66,.62),vec3(1.16,1.1,1.),st);c=mix(c,rc,rk);}}
 float wt=0.;if(pC.x>0.){float pd=smoothstep(.45,.75,nz(w*.13+3.)*.7+nz(w*.7)*.25);wt=pC.x*(.45+.55*pd)*step(.7,n.y);c*=1.-.45*wt;sP=wt*pd;}
 sR=wt;diffuseColor.rgb*=c;
 if(pC.w>0.){vec2 g=abs(fract(w/pC.w)-.5)*pC.w;float e=pC.w*.5-max(g.x,g.y),aa=fwidth(e)+.01;float ln=(1.-smoothstep(.03,.03+aa*1.5,e))*mix(1.,.25,smoothstep(40.,200.,ds)),hl=exp(-e*3.2)*.22;sE=cG*(ln+hl)*step(.7,n.y);}
 sN*=1.-rk;
 if(pC.y>0.){vec2 nn=(texture2D(nT,uv).xy*2.-1.)*pC.y*(1.-wt*.9)*(1.-rk);if(pB.x>0.)nn*=1.-gj;sN+=ax.y>.5?vec3(nn.x,0.,-nn.y):ax.x>.5?vec3(0.,nn.y,nn.x):vec3(nn.x,nn.y,0.);}}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.16,sR);roughnessFactor=mix(roughnessFactor,.04,sP);')
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+(viewMatrix*vec4(sN,0.)).xyz*faceDirection);')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=sE;')};
 if(o.uv)m.defines=Object.assign(m.defines||{},{USE_UV:''});m.customProgramCacheKey=()=>o.uv?'mdsol3u':'mdsol3';return m}
/* ---------- façades : fenêtres en creux, pièces en trompe-l'œil, vitrines, enduits ; une matière pour toute une ville ---------- */
const FAC={uNt:{value:0},uLit:{value:.5},cW:{value:new T.Color(1,.74,.45)},cC:{value:new T.Color(.55,.75,1)},cS:{value:new T.Color(1,.7,.4)}};
function facM(){return once('fac',()=>{const pp=photo('plaster_stone_wall_01',[155,137,114]),U=Object.assign({uNz:NZT,dT:pp.d,dM:pp.m},FAC),m=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,envMapIntensity:1.05});
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 fa,fb;varying vec4 vFa,vFb;varying vec3 vRd,vFn,vWp;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvFa=fa;vFb=fb;vFn=normal;vWp=position;{vec3 d=position-cameraPosition;vec3 r=normalize(cross(vec3(0.,1.,0.),normal+vec3(0.,0.,1e-5)));vRd=vec3(dot(d,r),d.y,-dot(d,normal));}');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec4 vFa,vFb;varying vec3 vRd,vFn,vWp;uniform sampler2D uNz,dT;uniform vec3 cW,cC,cS,dM;uniform float uNt,uLit;float fG=0.,fR=.85;vec3 fE=vec3(0.),fN=vec3(0.);
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(uNz,(i+f+.5)/128.).r;}float h1(float x){return fract(sin(x*91.17+3.1)*43758.5453);}
float bx(float x,float a,float b,float w){return clamp((x-a)/w+.5,0.,1.)*clamp((b-x)/w+.5,0.,1.);}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
{float seed=floor(vFb.x+.5),st=floor(vFb.y+.5),fh=vFb.z,by=vFb.w,u=vFa.x,v=vFa.y,Wd=vFa.z,H=vFa.w;vec3 wall=diffuseColor.rgb;float nn=nz(vWp.xz*.35+vWp.y*.21)*.6+nz(vec2(u*2.1+seed,v*2.3))*.4;
 if(vFn.y>.5){diffuseColor.rgb=mix(wall,vec3(.3,.29,.28),.75)*(.75+.5*nn);fR=.95;}
 else if(by<=0.){vec3 p3=texture2D(dT,vec2(u,v)*.3).rgb/max(dM,vec3(.02));diffuseColor.rgb=wall*mix(vec3(1.),clamp(p3,.4,1.8),.5)*(.86+.28*nn);}
 else{float au=max(fwidth(u),1e-4),av=max(fwidth(v),1e-4),gf=st<.5?5.2:4.3;float n=max(1.,floor(Wd/by+.3)),bw=Wd/n,nf=floor((H-gf-.5)/fh);
  bool g0=v<gf;float cu=floor(u/bw),fl=g0?-1.:floor((v-gf)/fh);float x=u-cu*bw,y=g0?v:v-gf-fl*fh,hh=g0?gf:fh;bool at=fl>=nf;
  float a=bw*.24,b=bw*.76,c=.95,d=fh-.42;if(st<.5){a=.035;b=bw-.035;c=.62;d=fh-.03;}else if(st<1.5){}else if(st<2.5){a=.05;b=bw-.05;c=1.;d=fh-.55;}else{a=bw*.29;b=bw*.71;c=.3;d=fh-.5;}
  if(g0){a=.16;b=bw-.16;c=.45;d=gf-1.25;if(st<.5){a=.05;b=bw-.05;c=.1;d=gf-.4;}}
  float in0=at?0.:bx(x,a,b,au)*bx(y,c,d,av);
  vec3 D=normalize(vRd);D.z=max(D.z,.06);float dp=st<.5?.05:.24,fd=1.-smoothstep(.12,.3,au);vec2 q=vec2(x,y)+D.xy/D.z*dp*fd;float gl=in0*bx(q.x,a,b,au)*bx(q.y,c,d,av);
  // murs : enduit, bandeaux, coulures, joints de pierre
  vec3 p3=texture2D(dT,vec2(u,v)*.27+seed*.13).rgb/max(dM,vec3(.02));vec3 w=wall*mix(vec3(1.),clamp(p3,.35,1.9),st<.5?.0:.55)*(.84+.3*nn);
  if(st<.5)w=mix(vec3(.05,.07,.09),wall,.35)*(.8+.3*h1(cu+fl*13.+seed));
  else{float ed=.14;vec3 tr=wall*1.22;if(st>2.5||st<1.5&&h1(seed)>.4){float su=bx(x,a-ed,b+ed,au)*bx(y,c-.12,d+.2,av)*(1.-in0);w=mix(w,tr,su*(at?0.:1.)*.8);}
   float bd=bx(y,0.,.2,av);w=mix(w,tr*.96,bd*.8);w*=1.-.35*bx(y,-.01,.02,av)-.22*(bx(y,fh-.12,fh,av));
   float dr=smoothstep(.55,.8,nz(vec2(u*3.,v*.12+seed)))*smoothstep(c,c-1.,y)*bx(x,a-.1,b+.1,au);w*=1.-.22*dr;
   if(st>2.5){float ra=step(y,1.)*bx(x,a-.25,b+.25,au)*step(0.,y);float ba=1.-smoothstep(.012,.012+au,abs(fract(u/.12)-.5)*.12);ba=mix(ba,.25,smoothstep(.02,.06,au));w=mix(w,vec3(.03),0.*ra*ba);}}
  if(g0&&st>.5){w=mix(w,wall*.55,bx(y,0.,.45,av));float sg=bx(y,d+.18,gf-.22,av)*bx(x,.0,bw,au);vec3 sc=mix(mix(vec3(.09,.12,.16),vec3(.32,.06,.05),h1(cu+seed+2.)),vec3(.05,.2,.16),step(.66,h1(cu+seed+5.)));w=mix(w,sc,sg*.9);fE+=sg*uNt*mix(cS,cC,step(.6,h1(cu+seed+9.)))*(.1+.5*step(.4,h1(floor(u*2.6)+seed*3.))*bx(y,d+.36,gf-.42,av));}
  w*=mix(.62,1.,smoothstep(0.,1.4,v+nn*.5));
  // tableau de la fenêtre (épaisseur du mur)
  float rv=in0-gl;w=mix(w,wall*(q.y>d?.3:.55),clamp(rv,0.,1.));
  if(gl>.002){float s=cu+fl*17.+seed*3.7;float r1=h1(s),r2=h1(s+4.),r3=h1(s+9.);
   // menuiserie
   float fw=st<.5?.028:.055;float fm=1.-bx(q.x,a+fw,b-fw,au)*bx(q.y,c+fw,d-fw,av);float mx=(a+b)*.5;if(st>.5)fm=max(fm,bx(q.x,mx-fw*.6,mx+fw*.6,au));if(st>2.5||g0)fm=max(fm,bx(q.y,d-.62,d-.56,av));if(st<.5)fm=max(fm,bx(q.x,mx-.02,mx+.02,au));
   fm=mix(fm,.18,smoothstep(.06,.25,au));vec3 fc=st<.5?vec3(.12,.13,.14):st<1.5||st>2.5?vec3(.72,.7,.66):vec3(.1,.11,.12);
   // pièce derrière la vitre
   float Z=3.2+r2*3.,ry=q.y,H2=g0?gf-.7:fh-.15;vec2 lo=vec2(-.4,0.),hi=vec2(bw+.4,H2);float tx=abs((D.x>0.?hi.x:lo.x)-q.x)/max(abs(D.x),1e-3),ty=abs((D.y>0.?hi.y:lo.y)-ry)/max(abs(D.y),1e-3),tz=Z/D.z,t=min(tx,min(ty,tz));vec3 h=vec3(q.x,ry,0.)+D*t;
   vec3 rc=mix(vec3(.75,.7,.6),mix(vec3(.55,.62,.66),vec3(.8,.78,.74),r3),r2),k;float top=0.;if(ty<=tx&&ty<=tz){k=D.y<0.?vec3(.34,.25,.17)+.1*r1:vec3(.85);if(D.y>0.)top=step(abs(fract(h.x*.7)-.5),.32)*step(abs(fract(h.z*.6)-.5),.1);}else if(tz<=tx){k=rc;float f=h.x/bw;k=mix(k,vec3(.18,.12,.08)+.3*h1(floor(h.x*5.)+floor(h.y*3.)*7.+s),step(abs(f-.35-r1*.3),.2)*step(h.y,2.));}else k=rc*.82;
   float oc=mix(.45,1.,smoothstep(0.,.5,h.y))*mix(.6,1.,smoothstep(0.,.5,min(h.x-lo.x,hi.x-h.x)));float da=oc*(.1+.55*exp(-h.z*.6));
   float lit=step(r1,g0?.86:uLit),co=step(.62,r3);vec3 lc=mix(cW,mix(cC,vec3(.8,.86,1.),.55),g0?step(.72,r2):co*.8);vec3 nl=k*oc*lc*(.5+.5*h.y/H2)+top*lc*2.4;
   float cu2=r2*bw*.4,cr=st>.5&&!g0?max(1.-smoothstep(cu2,cu2+.03,q.x-a),1.-smoothstep(cu2,cu2+.03,b-q.x)):0.,sb=(st<.5||st>1.5&&st<2.5)&&!g0?smoothstep(0.,.03,q.y-(d-r3*r1*(d-c))):0.;
   vec3 kc=mix(vec3(.72,.68,.6),vec3(.8),r1)*(.6+.4*sin(q.x*42.)*(1.-smoothstep(.01,.05,au)));k=mix(k*da,kc*.5,cr*.85);nl=mix(nl,kc*lc*.45,cr*.85);k=mix(k,vec3(.55)*(.8+.2*step(.5,fract(q.y*14.))),sb*.8);nl=mix(nl,vec3(.5)*lc,sb*.7);
   float fa=smoothstep(.12,.5,au);k=mix(k,vec3(.09,.1,.11),fa);nl=mix(nl,lc*(.32+.2*r2),fa);
   vec3 g=k*.6;w=mix(w,mix(g,fc,fm),gl);fG=gl*(1.-fm);fE=mix(fE,nl*lit*uNt*(g0?.8:.8)*(1.-fm)+k*.0,gl);fN=(vec3(h1(s+11.),h1(s+12.),0.)-.5)*.03*fG;}
  // la nuit, les lampadaires éclairent le bas des façades
  fE+=w*uNt*cS*.5*exp(-v*.3)*(1.-fG);
  diffuseColor.rgb=w;}}`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(fR,.05,fG);')
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+fN);')
  .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor=mix(material.specularColor,vFb.y<.5?vec3(.24,.27,.3):vec3(.1,.11,.12),fG);')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=fE;')};
 m.customProgramCacheKey=()=>'mdfac4';return m})}
/* ---------- eau : reflet du ciel, vaguelettes ---------- */
function eauM(c=0x16343a,o={}){const m=new T.MeshStandardMaterial({color:c,roughness:o.r==null?.05:o.r,metalness:0,envMapIntensity:o.env||1.3,transparent:true,opacity:o.op==null?.93:o.op}),k={value:o.k==null?1:o.k};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uNz:NZT,uW:WU,uKw:k});sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform sampler2D uNz;uniform float uW,uKw;float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(uNz,(i+f+.5)/128.).r;}float wh(vec2 p){return nz(p*.7+vec2(uW*.25,uW*.1))*.6+nz(p*1.9-vec2(uW*.3,-uW*.22))*.3+nz(p*4.7+vec2(uW*.5,-uW*.3))*.12;}')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float e=.08,h=wh(vWp.xz),a=wh(vWp.xz+vec2(e,0.)),b=wh(vWp.xz+vec2(0.,e)),f=1.-smoothstep(20.,160.,length(vViewPosition))*.85;normal=normalize(normal+(viewMatrix*vec4(-(a-h)/e*.16*f*uKw,0.,-(b-h)/e*.16*f*uKw,0.)).xyz);}')
   .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor=vec3(.06);')};m.customProgramCacheKey=()=>'mdeau1';return m}
/* ---------- balayage d'un profil le long de la boucle ---------- */
function sweep(SPp,SDp,prof,us,vs,i0=0,i1=NP,col){const pos=[],uv=[],idx=[],m=prof.length,cl=[0];let d=0;for(let k=1;k<m;k++)cl.push(cl[k-1]+Math.hypot(prof[k][0]-prof[k-1][0],prof[k][1]-prof[k-1][1]));
 for(let i=i0;i<=i1;i++){const k=((i%NP)+NP)%NP;if(i>i0)d+=SPp[k].distanceTo(SPp[(((i-1)%NP)+NP)%NP]);const p=SPp[k],s=SDp[k];for(let q=0;q<m;q++){pos.push(p.x+s.x*prof[q][0],prof[q][1],p.z+s.z*prof[q][0]);uv.push(cl[q]/us,d/vs)}
  if(i<i1)for(let q=0;q<m-1;q++){const a=(i-i0)*m+q,b=a+1,c=a+m,e=c+1;idx.push(a,b,c,b,e,c)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(col){const c=new T.Color(col),a=new Float32Array(pos.length);for(let i=0;i<a.length;i+=3)a.set([c.r,c.g,c.b],i);g.setAttribute('color',new T.BufferAttribute(a,3))}g.setIndex(idx);g.computeVertexNormals();return g}
const white=(g,c=0xffffff)=>{const n=g.attributes.position.count,a=new Float32Array(n*3),k=new T.Color(c);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));return g};
/* ---------- lumière du monde : jour, soir ou nuit de la balade, dosés ---------- */
const DAY={w:[1,0,0],bg:1.35,sun:0xfff1dc,si:3.1,hi:.42,fog:0x9db3cc,fs:.5,ex:.95,th:1.7,hd:.6,gc:0x3a3424},EVE={w:[0,1,0],bg:1.12,sun:0xffa868,si:3.3,hi:.3,fog:0xc89a74,fs:.5,ex:.73,th:3.3,hd:.6,gc:0x3a3424},NUIT={w:[0,0,1],bg:.16,sun:0x8aa0ff,si:.85,hi:.2,fog:0x1c2029,fs:.04,ex:1.35,th:.9,hd:9.6,gc:0x3a3424};
let SAV=null,K0=null;const BOR=[];
const borrow=(o,P)=>{BOR.push([o,o.parent]);P.add(o)};
function light(P,c,o){const b=Object.assign({},o.m==='nuit'?NUIT:o.m==='soir'?EVE:DAY,o),w=b.w,sv=o.sv||V(0,0,0).addScaledVector(SUN[0],w[0]).addScaledVector(SUN[1],w[1]).addScaledVector(SUN[2],w[2]).normalize();
 if(o.haut)sv.setY(Math.max(sv.y,o.haut)).normalize();K0={b,sv,night:o.m==='nuit'?1:0};
 for(const M of[skyMat,envMat])M.uniforms.w.value.set(...w);envMat.uniforms.bgEx.value=(b.envK||1)*((w[0]+w[1])+.25*w[2]);
 P.fog=new T.FogExp2(b.fog,(b.fd||.00065));
 // reflets et lumière ambiante : le ciel du monde, plus la lueur de la ville la nuit
 if(DOME){P.remove(DOME);DOME.geometry.dispose();DOME.material.dispose();DOME=null}sky.visible=!b.ciel;let rt;if(b.ciel){DOME=new T.Mesh(new T.SphereGeometry(4500,32,20),ciel(T,b.ciel,b.ciel.sv||sv));DOME.renderOrder=6;DOME.frustumCulled=false;DOME.userData.nw=DOME.userData.dyn=1;P.add(DOME);const E=new T.Scene();const q=new T.Mesh(new T.SphereGeometry(10,32,20),DOME.material);E.add(q);const x=DOME.material.uniforms.ex;x.value=(b.ciel.ex||1)*(b.envK||1);const sc=DOME.material.uniforms.sC.value,k0=sc.clone();sc.multiplyScalar(.25);rt=pmrem.fromScene(E,0);sc.copy(k0);x.value=b.ciel.ex||1;q.geometry.dispose()}else rt=pmrem.fromScene(envS,0);P.environment=rt.texture;c.envRT=rt;hemi.color.set(b.hc==null?b.fog:b.hc);hemi.groundColor.set(b.gc);hemi.intensity=b.hi;sunL.color.set(b.sun);sunL.intensity=b.si;
 FAC.uNt.value=K0.night;c.sv=sv;c.K0=K0}
/* ---------- construction ---------- */
function build(j){const mod=PRD.mod||{},th=Object.assign({},PRJ[j],mod.theme||{}),P=new T.Scene(),pj=PROJ[j];PRD.th=th;P.background=null;const own=[],own2=[];
 const tex=(w,h,f)=>{const t=texO(w,h,f);own.push(t);return t};
 SAV={uSn:DZ.uSn.value.clone(),uAu:DZ.uAu.value.clone(),uRn:DZ.uRn.value.clone(),gor:MX.gor.clone(),gf:[GF.uHT.value,GF.uO.value,GF.uCs.value,GF.uSz.value],rk:RFU.k.value,rv:RFL?RFL.visible:false};
 DZ.uSn.value.set(-1e6,-1e6+1,0,0);DZ.uAu.value.set(-1e6,1e6,0,0);DZ.uRn.value.set(-1e6,1e6,0,0);MX.gor.set(1e6,1e6,1,0);MX.neige.value=th.neige||1e5;if(th.wet)DZ.uRn.value.set(1e6,-1e6,0,0);if(th.automne)DZ.uAu.value.set(1e6,-1e6,0,0);
 borrow(sky,P);borrow(hemi,P);borrow(sunL,P);borrow(sunL.target,P);const lampe=new T.PointLight(0xff2a10,0,16,2);lampe.userData.nw=1;P.add(lampe);/* même nombre de lampes que la balade : mêmes shaders */
 const c={};light(P,c,th.lum||{m:th.night?'nuit':'jour'});PRD.sky=sky;PRD.dir=sunL;
 // boucle fermée
 let sd=j*13+5;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;const pts=[];for(let i=0;i<12;i++){const a=i/12*TAU,r=150+rr()*70;pts.push(V(Math.cos(a)*r,0,Math.sin(a)*r))}
 const cv=new T.CatmullRomCurve3(pts,true,'catmullrom',.5),SPp=cv.getSpacedPoints(NP),TGp=SPp.map((_,i)=>cv.getTangentAt((i%NP)/NP)),SDp=TGp.map(t=>new T.Vector3().crossVectors(t,UP).normalize());PRD.curve=cv;PRD.L=cv.getLength();PRD.SP=SPp;PRD.SD=SDp;const L=PRD.L,ds=L/NP,vs=L/Math.round(L/10);
 /* relief : la route monte et descend ; plat au centre, constant le long d'un rayon. Le décor est bâti à plat, puis soulevé (voir leve) */
 const RL=th.relief||null,RC=th.creux||[62,120],dh=RL?(x,z)=>{const R=Math.hypot(x,z);if(R<RC[0])return 0;const a=Math.atan2(z,x);let h=0;for(const [A,f,p=0] of RL)h+=A*Math.sin(a*f+p);return h*sm(RC[0],RC[1],R)*(1-sm(480,1100,R))}:()=>0;PRD.dh=dh;
 const wrap=i=>((Math.round(i)%NP)+NP)%NP;
 // distance à la route
 const near=(x,z)=>{let b=0,bd=1e18;for(let i=0;i<NP;i+=6){const p=SPp[i],q=(p.x-x)**2+(p.z-z)**2;if(q<bd){bd=q;b=i}}for(let k=-5;k<6;k++){const i=wrap(b+k),p=SPp[i],q=(p.x-x)**2+(p.z-z)**2;if(q<bd){bd=q;b=i}}return[b,Math.sqrt(bd)]};
 const SH=PRD.shots||[],NS=SH.length,scrPos=[],SCR=[];for(let b=0;b<NS;b++)SCR.push({i:Math.round((b+.62)/NS*NP)%NP,s:b%2?1:-1});
 const far=(x,z,m)=>{for(let i=0;i<NP;i+=3){const p=SPp[i];if((p.x-x)**2+(p.z-z)**2<m*m)return false}for(const q of scrPos)if((q.x-x)**2+(q.z-z)**2<14*14)return false;return true};
 const spot=(m0,m1,mind=11)=>{for(let t=0;t<60;t++){const i=(rr()*NP)|0,s=rr()<.5?-1:1,o=m0+rr()*(m1-m0),p=SPp[i].clone().addScaledVector(SDp[i],s*o);if(far(p.x,p.z,mind))return p}return null};
 // place libre devant un écran : le pilote doit le voir arriver (de 52 m avant à 12 m après)
 const vue=(i,s,a=52,b=12)=>{for(const q of SCR){if(q.s!==s)continue;let d=(q.i-i)*ds;if(d>L/2)d-=L;if(d<-L/2)d+=L;if(d<a&&d>-b)return true}return false};
 const at=(i,o,y=0)=>{const k=wrap(i);return V(SPp[k].x+SDp[k].x*o,y,SPp[k].z+SDp[k].z*o)},cap=(i,s)=>{const k=wrap(i),d=SDp[k];return Math.atan2(-d.x*s,-d.z*s)};
 const upd=[],SPIN=[];PRD.spin=SPIN;const kits=[],SHw=o=>{o.castShadow=o.receiveShadow=true;return o};
 const LM=Object.assign(Object.create(G.LM),{mx:(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz))});/* matrices neuves à chaque appel, avec échelle */
 Object.assign(c,{MX,glo,photo,shots:SH,T,P,th,rr,spot,SPIN,SHw,tex,puffT,PI,TAU,V,UP,W,NP,L,ds,SPp,SDp,TGp,cv,upd,scrPos,SCR,far,RM,MOB,QL,mergeGeometries,TX,ANI,j,near,vue,at,cap,wrap,sweep:(p,u,v,a,b,col)=>sweep(SPp,SDp,p,u,v,a,b,col),sol,eauM,facM,photo,white,sm,lerp,clamp,LM,ARCH:G.ARCH,FAC,WU,NZT,own:own2,sky,lum:o=>light(P,c,o),puff:puffT,cam,night:K0.night});
 c.dh=dh;c.relief=!!RL;c.once_=(k,f)=>{const g=once(k,f);if(g.isBufferGeometry)KG.add(g);return g};c.add=o=>{P.add(o);return o};c.Mt=(col,o={})=>new T.MeshStandardMaterial(Object.assign({color:col,roughness:.6},o));c.lathe=(pr,seg=28)=>new T.LatheGeometry(pr.map(([r,y])=>new T.Vector2(r,y)),seg);
 c.I=(geo,mat,n,f)=>{if(mat.vertexColors&&!geo.attributes.color)white(geo);const m=new T.InstancedMesh(geo,mat,n),o=new T.Object3D(),col=new T.Color();let q=0;for(let k=0;k<n;k++){o.rotation.set(0,0,0);o.scale.setScalar(1);const r=f(o,k,col);if(r===false)continue;o.updateMatrix();m.setMatrixAt(q,o.matrix);if(r!=null&&r!==true)m.setColorAt(q,col.set(r));q++}m.count=q;m.castShadow=m.receiveShadow=true;if(q){m.computeBoundingSphere()}P.add(m);return m};
 // pièces modelées : enduit, pierre, bois, tuiles… regroupées par matière à la fin (un groupe par appel, pour ne pas tout dessiner partout)
 c.kit=(x=0,y=0,z=0,ry=0,o={})=>{const g=new T.Group(),K=G.ARCH.kit(1,1,1);g.position.set(x,y,z);g.rotation.y=ry;P.add(g);const k=Object.assign({g,K,tk:toolkit({T,LM,QL,ARCH:G.ARCH},K),steel:LM.mg(),glow:LM.mg(),sh:o.sh!==false},K.B);k.box=k.paint.box.bind(k.paint);kits.push(k);if(x||z)(c.res||(c.res=[])).push([x,z]);return k};
 const steelM=once('steel',()=>LM.steelM()),archM=once('arch',()=>LM.archM()),glowM=once('glow'+(K0.night?1:0),()=>new T.MeshBasicMaterial({vertexColors:true,color:new T.Color().setScalar(K0.night?2.6:1.5)}));c.steelM=steelM;c.archM=archM;c.glowM=glowM;
 c.done=()=>{for(const k of kits.splice(0)){const e=k.K.finish(k.g,mergeGeometries);e.emissiveIntensity=K0.night?1:.06;k.steel.build(steelM,k.g);k.glow.build(glowM,k.g,false,false);k.g.updateMatrixWorld(true);if(!k.sh)k.g.traverse(o=>o.castShadow=false)}};
 /* relief : f(x, z, distance à la route) ajoute de la hauteur ; plat près de la route */
 c.terrain=(o={})=>{const f0=o.plat||14,f1=o.plein||60,rel=o.rel||(()=>0),pads=o.pads||[],raw=(x,z,d)=>{const R_=Math.hypot(x,z);let y=-.09-(RL?.32*(1-sm(W-1,W+4.5,d)):0)+(d>f0?sm(f0,f1,d)*rel(x,z,d):0)+(o.bord===0?0:sm(560,1700,R_)*(o.bord||46));for(const p of pads){const q=Math.hypot(x-p[0],z-p[1]);if(q<p[2]+(p[4]||9))y=lerp(y,(p[3]||-.05)+dh(p[0],p[1])-dh(x,z),(1-sm(p[2],p[2]+(p[4]||9),q))*(RL?sm(W-1,W+4.5,d):1))}return y};c.hAt=(x,z)=>raw(x,z,near(x,z)[1]);
  const R0=o.r0||330,ni=o.n||(QL>1?132:QL?110:84),no=o.no||16,R1=o.r1||1900,X=[];for(let i=no;i>0;i--)X.push(-R0-(R1-R0)*Math.pow(i/no,1.9));for(let i=0;i<=ni;i++)X.push(-R0+2*R0*i/ni);for(let i=1;i<=no;i++)X.push(R0+(R1-R0)*Math.pow(i/no,1.9));
  const n=X.length,pos=new Float32Array(n*n*3),dd=new Float32Array(n*n),uv=new Float32Array(n*n*2),col=new Float32Array(n*n*3).fill(1),idx=[];
  for(let b=0;b<n;b++)for(let a=0;a<n;a++){const k=b*n+a,x=X[a],z=X[b],d=near(x,z)[1];dd[k]=o.champs?d:Math.min(d,29);pos[k*3]=x;pos[k*3+1]=raw(x,z,d);pos[k*3+2]=z;uv[k*2]=x/7;uv[k*2+1]=z/7;if(a<n-1&&b<n-1){const q=k+n;(a+b)&1?idx.push(k,q,k+1,k+1,q,q+1):idx.push(k,q,q+1,k,q+1,k+1)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
  const N=g.attributes.normal,rk=new Float32Array(n*n);for(let i=0;i<n*n;i++)rk[i]=Math.min(1,sm(.93,.78,N.getY(i)));g.setAttribute('rk',new T.BufferAttribute(rk,1));g.setAttribute('dd',new T.BufferAttribute(dd,1));
  if(o.tint){const q=new T.Color();for(let i=0;i<n*n;i++){q.set(0xffffff);o.tint(q,pos[i*3],pos[i*3+2],dd[i],pos[i*3+1]);col.set([q.r,q.g,q.b],i*3)}}
  const m=new T.Mesh(g,o.mat||MX.ground);m.renderOrder=5;m.receiveShadow=true;m.userData.sol=1;P.add(m);c.gnd=m;
  // herbe de la balade : on lui donne la carte des hauteurs de ce monde
  if(o.herbe){const M=256,s=2*R0/(M-1),dat=new Float32Array(M*M*4),no=o.sansHerbe;for(let b=0;b<M;b++)for(let a=0;a<M;a++){const x=-R0+a*s,z=-R0+b*s,k=(b*M+a)*4;let d=near(x,z)[1];const y=raw(x,z,d);for(const p of pads)if(!p[5])d=Math.min(d,Math.max(0,W+Math.hypot(x-p[0],z-p[1])-p[2]));if(no&&no(x,z,d))d=0;dat[k]=y+dh(x,z);dat[k+1]=d}
   const t=new T.DataTexture(dat,M,M,T.RGBAFormat,T.FloatType);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;own.push(t);GF.uHT.value=t;GF.uO.value=new T.Vector2(-R0,-R0);GF.uCs.value=new T.Vector2(s,s);GF.uSz.value=new T.Vector2(M,M);for(const q of MX.grass)borrow(q,P);PRD.grass=1}
  return m};
 /* chaussée : enrobé de la balade (usure, fissures, flaques et reflets), peinture nette, bordures */
 {const rm=th.route?sol(Object.assign({uv:1},th.route)):MX.road;const g=th.route?sweep(SPp,SDp,[[-W,0],[-W/3,0],[W/3,0],[W,0]],1,1,0,NP,0xffffff):sweep(SPp,SDp,[[-W,0],[W,0]],2*W,vs),road=new T.Mesh(g,rm);road.receiveShadow=true;road.renderOrder=4;road.layers.set(1);if(!th.sansRoute)P.add(road);c.road=road;
  const lc=new T.Color(th.line),nm=new T.MeshStandardMaterial({color:lc,roughness:.55,emissive:lc,emissiveIntensity:th.lineE==null?(K0.night?.5:0):th.lineE,envMapIntensity:.6,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),lg=[];
  for(const a of[-W+.32,W-.46])lg.push(sweep(SPp,SDp,[[a,.012],[a+.14,.012]],1,5));for(let i=0,n=Math.round(L/9),k=NP/n;i<n;i++)lg.push(sweep(SPp,SDp,[[-.07,.012],[.07,.012]],1,5,Math.round(i*k),Math.round(i*k)+Math.max(1,Math.round(3/ds))));
  if(!th.sansLignes){const lm=new T.Mesh(mergeGeometries(lg),nm);lm.receiveShadow=true;P.add(lm)}c.lineM=nm;
  if(th.bord!=='trottoir'&&!th.sansRoute&&!th.sansBord){const sg=mergeGeometries([[W-.1,W+3.2],[-W+.1,-W-3.2]].map(([a,b])=>{const g=sweep(SPp,SDp,a<0?[[b,.004],[a,.004]]:[[a,.004],[b,.004]],3.3,4);if(a<0){const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i))}return g})),m=new T.Mesh(th.accot?white(sg):sg,th.accot?sol(th.accot):MX.grav);m.renderOrder=1;m.receiveShadow=true;P.add(m)}}
 /* trottoirs : bordure de granit, dalles ; esplanade plus large devant les écrans */
 c.trottoir=(w=5.4,o={})=>{const m=sol(Object.assign({ph:'beton',sc:3,a:0xb9b4aa,b:0xa29d94,dal:[1.2,.8,.02],det:.6,r:.85},o)),k=sol({ph:'beton',sc:1.4,a:o.bd||0xcfcac0,b:0xb4afa6,r:.8,det:.7,wet:(o.wet||0)*.5}),G1=[],G2=[];for(const s of[-1,1]){const A=[[W+.3,.15],[W+w,.15],[W+w+.02,-.1]],B=[[W,-.02],[W,.12],[W+.05,.15],[W+.3,.15]],f=q=>s>0?q:q.map(([a,b])=>[-a,b]).reverse();G1.push(sweep(SPp,SDp,f(A),1,1,0,NP,0xffffff));G2.push(sweep(SPp,SDp,f(B),1,1,0,NP,0xffffff))}
  for(const [g,mt] of[[G1,m],[G2,k]]){const q=new T.Mesh(mergeGeometries(g),mt);q.receiveShadow=true;P.add(q)}return m};
 // panneaux : une capture par écran, face au pilote
 const D=shared(),stM=once('scSt',()=>new T.MeshStandardMaterial({color:0x3b4048,metalness:.7,roughness:.5,envMapIntensity:1})),gvM=once('scGv',()=>new T.MeshStandardMaterial({color:0x9aa1a8,metalness:.85,roughness:.45,envMapIntensity:1.1})),cnM=archM;
 const acc=new T.Color(th.acc||th.line),glM=new T.MeshStandardMaterial({color:acc,emissive:acc,emissiveIntensity:K0.night?2:.8}),lpM=once('lp'+K0.night,()=>new T.MeshStandardMaterial({color:0xfff2d6,emissive:0xfff0cf,emissiveIntensity:K0.night?3.2:.7}));c.glM=glM;c.stM=stM;c.gvM=gvM;c.lpM=lpM;
 const Lt={st:[],gv:[],cn:[],lp:[],gl:[],ao:[]},bx=(l,w,h,d,x,y,z,M,rx=0)=>{const g=new T.BoxGeometry(w,h,d);if(rx)g.rotateX(rx);g.translate(x,y,z);g.applyMatrix4(M);if(l==='cn')white(g,0xcfcac2);Lt[l].push(g)};
 const br=(l,a,b,r,M)=>{const d=b.clone().sub(a),len=d.length(),g=new T.CylinderGeometry(r,r,len,6,1);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(UP,d.normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);g.applyMatrix4(M);Lt[l].push(g)};
 const ib=(x,z,h,M,y0=.5)=>{bx('st',.05,h,.22,x,y0+h/2,z,M);for(const q of[-1,1])bx('st',.32,h,.05,x,y0+h/2,z+q*.12,M)};
 PRD.pick=[];PRD.scrU=[];const capT=(n,cp)=>tex(1024,96,(x,w,h)=>{x.fillStyle='#111216';x.fillRect(0,0,w,h);x.fillStyle='#'+acc.getHexString();x.fillRect(0,0,10,h);x.font='700 46px "Saira Condensed",sans-serif';x.textBaseline='middle';x.fillText(String(n).padStart(2,'0'),34,h/2+2);x.fillStyle='#f4f1ea';x.font='600 40px Saira,sans-serif';let t=cp||'';while(x.measureText(t).width>w-150&&t.length>4)t=t.slice(0,-2);if(t!==cp)t+='…';x.fillText(t,120,h/2+2)});
 const sk=(K0.night?.95:.9)*(K0.b.w[1]>.5?1.3:1)*(th.ecr||1),scrMat=tx=>new T.MeshBasicMaterial({map:tx,color:new T.Color(sk,sk,sk),fog:false}),bw=13.6,bh=8.5,by=1.4,top=by+bh;
 for(let b=0;b<NS;b++){const {i,s}=SCR[b],g=new T.Group(),p=SPp[i].clone().addScaledVector(SDp[i],s*(W+3.4+bw*.32));g.position.copy(p);g.lookAt(SPp[wrap(i-32*NP/L)].clone().addScaledVector(SDp[i],-s*1));P.add(g);g.updateMatrixWorld(true);scrPos.push(p);PRD.scrU.push(i/NP);const M=g.matrixWorld,mt=scrMat(SH[b].t);own.push(SH[b].t);
  bx('st',bw+.3,bh+.3,.26,0,by+bh/2,0,M);
  for(const z of[.1,-.1]){bx('st',bw+.7,.22,.4,0,top+.1,z,M);bx('st',bw+.7,.22,.4,0,by-.1,z,M);for(const x of[-1,1])bx('st',.22,bh+.2,.4,x*(bw/2+.24),by+bh/2,z,M)}
  for(const z of[.22,-.22])bx('gl',bw+.4,.05,.04,0,by-.12,z,M);
  for(const sx of[-1,1]){const x=sx*bw/3;ib(x,0,by+.4,M);bx('cn',1.15,.5,1.15,x,.25,0,M);bx('gv',.7,.05,.7,x,.52,0,M);for(const qx of[-1,1])for(const qz of[-1,1])bx('gv',.07,.1,.07,x+qx*.28,.58,qz*.28,M);
   br('gv',V(x,3.2,-.14),V(x,.35,-3.3),.09,M);bx('cn',1,.4,1,x,.2,-3.3,M);bx('gv',.5,.04,.5,x,.42,-3.3,M);br('gv',V(x,1.0,-.14),V(x,1.0,-3.3),.045,M)}
  br('gv',V(-bw/3,.8,-.2),V(bw/3,2.8,-.2),.05,M);br('gv',V(bw/3,.8,-.2),V(-bw/3,2.8,-.2),.05,M);br('gv',V(-bw/3,2.8,-.2),V(bw/3,2.8,-.2),.06,M);
  for(const q of[1,-1])for(const x of[3.4,5.6]){const xx=x*q,zz=q;br('gv',V(xx,top+.2,.2*zz),V(xx,top+.95,1.55*zz),.05,M);br('gv',V(xx,top+.95,1.55*zz),V(xx,top+.4,.45*zz),.035,M);const hy=top+.98,hz=1.7*zz,a=.55*zz;bx('st',.52,.2,.34,xx,hy,hz,M,a);bx('lp',.42,.04,.26,xx,hy-Math.cos(a)*.11,hz-Math.sin(a)*.11,M,a)}
  {const lx=bw/3+1.0;for(const q of[-.2,.2])bx('gv',.05,top+.25,.05,lx+q,(top+.25)/2,-.5,M);for(let k=0;k<Math.floor(top/.34);k++)bx('gv',.4,.03,.03,lx,.4+k*.34,-.5,M);for(const y of[1.6,5.2,8.6])br('gv',V(lx,y,-.5),V(lx,y,-.14),.03,M);
   bx('gv',3.4,.06,1.1,lx-.6,top+.28,-.6,M);bx('st',3.4,.04,.04,lx-.6,top+1.2,-1.12,M);bx('st',3.4,.04,.04,lx-.6,top+.75,-1.12,M);for(const x of[-2,-.6,.8])bx('st',.04,.95,.04,lx+x,top+.76,-1.12,M)}
  const cw=bw*.62,ch=cw*96/1024,cy=top+.5+ch/2,ct=capT(b+1,SH[b].c),cm=new T.MeshBasicMaterial({map:ct,fog:false,color:new T.Color(1.05,1.05,1.05)});
  for(const z of[1,-1]){const cx=-bw*.19*z;bx('st',cw+.22,ch+.2,.1,cx,cy,.24*z,M);for(const o of[-3.2,3.2])bx('gv',.12,.3,.3,cx+o,top+.3,.2*z,M);bx('gv',cw+.3,.04,.18,cx,cy-ch/2-.12,.24*z,M);const cp=new T.Mesh(new T.PlaneGeometry(cw,ch),cm);cp.position.set(cx,cy,.296*z);if(z<0)cp.rotation.y=PI;g.add(cp)}
  {const ag=new T.PlaneGeometry(1,1);ag.rotateX(-PI/2);ag.scale(18,1,8.5);ag.translate(0,th.bord==='trottoir'?.165:.03,-1.1);ag.applyMatrix4(M);Lt.ao.push(ag)}
  for(const z of[.152,-.152]){const pl=new T.Mesh(new T.PlaneGeometry(bw,bh),mt);pl.position.set(0,by+bh/2,z);if(z<0)pl.rotation.y=PI;pl.userData.s=b;PRD.pick.push(pl);g.add(pl)}}
 // portique d'entrée au nom du projet
 {const g=new T.Group();g.position.copy(SPp[0]);g.lookAt(SPp[3]);P.add(g);g.updateMatrixWorld(true);const M=g.matrixWorld,nt=tex(1024,160,(x,w,h)=>{x.fillStyle='#111216';x.fillRect(0,0,w,h);x.fillStyle='#'+acc.getHexString();x.fillRect(0,h-12,w,12);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';const fs=Math.min(110,w*.9/(pj[0].length*.5));x.font=`800 ${fs}px "Saira Condensed",sans-serif`;x.fillText(pj[0],w/2,h/2)}),bm=new T.MeshBasicMaterial({map:nt,fog:false}),bW=2*W+3+(th.bord==='trottoir'?5:0),bH=(2*W+3)*160/1024;
  const ban=new T.Mesh(new T.BoxGeometry(2*W+3,bH,.4),[stM,stM,stM,stM,bm,bm]);ban.position.y=7.9;ban.castShadow=true;g.add(ban);bx('gv',bW,.1,.5,0,7.9+bH/2+.05,0,M);bx('st',bW,.16,.3,0,7.9-bH/2-.1,0,M);
  for(const sx of[-1,1]){const x=sx*bW/2;ib(x,0,9.4,M,.4);bx('st',.5,9.2,.12,x,4.7,0,M);bx('cn',1.5,.4,1.5,x,.2,0,M);br('gv',V(x,6.5,.1),V(x+sx*1.4,.4,-1.8),.07,M);bx('cn',.9,.35,.9,x+sx*1.4,.18,-1.8,M);bx('gl',.1,8.4,.08,x,4.6,.38,M);bx('gl',.1,8.4,.08,x,4.6,-.38,M)}}
 {const mkM=(l,mat,sh=true)=>{if(!Lt[l].length)return;const m=new T.Mesh(mergeGeometries(Lt[l].map(g=>g.index?g.toNonIndexed():g)),mat);m.castShadow=sh;m.receiveShadow=sh;P.add(m);Lt[l].forEach(q=>q.dispose())};mkM('st',stM);mkM('gv',gvM);mkM('cn',cnM);mkM('lp',lpM,false);mkM('gl',glM,false);if(Lt.ao.length)mkM('ao',new T.MeshBasicMaterial({map:D,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),false)}
 c.lampe=lampe;VIE.installe(c);c.lampe=lampe;decor(c);flore(c,once);
 /* la végétation attend la fin du décor : rien ne pousse sur ce qui se clique */
 const PQ=[];for(const n of['arbres','sapins','plante']){const f=c[n];c[n]=(...a)=>{PQ.push([f,a])}}
 try{mod.default&&mod.default(c)}catch(e){console.error(e.stack||e)}
 for(const [f,a] of PQ){const k=a.findIndex(Array.isArray),z=c.zone||[];a[k]=a[k].filter(q=>a[0]!=='fleurs'&&k&&q[4]!=null||!z.some(([x,y,r])=>{const d=Math.hypot(q[0]-x,q[1]-y);return d<r&&d>.5}));f(...a)}
 c.done();if(RL)leve(P,dh);VIE.pret(c);PRD.upd=upd;
 if(th.wet&&RFL&&K0.night){borrow(RFL,P);RFL.visible=true;/* la matrice du miroir contient sa propre position : on l'enlève pour lire le reflet au bon endroit */
  const f=RFL.onBeforeRender,m0=RFU.m.value,l=new T.Matrix4(),v=new T.Matrix4(),m=new T.Matrix4();SAV.rf=[f,m0];RFU.m.value=m;RFL.onBeforeRender=function(a,b,q){f.call(this,a,b,q);if(!l.equals(m0)){l.copy(m0);m.copy(m0).multiply(v.copy(this.matrixWorld).invert())}}}
 P.updateMatrixWorld(true);P.traverse(o=>{if(o.isMesh&&!o.userData.dyn&&!BOR.some(b=>b[0]===o)){let q=o,dy=false;while(q&&q!==P){if(q.userData.dyn||SPIN.some(s=>s[0]===q)){dy=true;break}q=q.parent}if(!dy)o.matrixAutoUpdate=false}});
 P.userData.c=c;P.userData.own=own;P.userData.rend=()=>rendre(P);return P}
/* soulève tout le décor selon le relief : objets isolés d'un bloc, grands maillages sommet par sommet */
function leve(P,dh){const M=new T.Matrix4(),v=new T.Vector3(),mv=(o,h)=>{if(!h)return;if(o.userData.dyn||o.userData.mobile){const g=new T.Group();g.userData.dyn=1;g.position.y=h;P.add(g);g.add(o)}else{o.position.y+=h}};
 const un=o=>{if(o.userData.nw||BOR.some(b=>b[0]===o)||o.isLight)return;const dx=o.position.x,dz=o.position.z;
  if(Math.abs(dx)>.01||Math.abs(dz)>.01){mv(o,dh(dx,dz));return}
  if(o.isInstancedMesh){const a=o.instanceMatrix.array;for(let i=0;i<o.count;i++)a[i*16+13]+=dh(a[i*16+12],a[i*16+14]);o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();return}
  if(o.isGroup||!o.geometry){if(o.userData.dyn)return;for(const q of [...o.children])un(q);return}
  const g=o.geometry;if(g.isInstancedBufferGeometry)return;if(!g.boundingSphere)g.computeBoundingSphere();const b=g.boundingSphere,plan=o.userData.plan;
  if(!o.userData.sol&&(plan||b.radius<9||o.userData.dyn)){mv(o,dh(b.center.x,b.center.z));return}
  let h=g;if(KG.has(g)){h=g.clone();o.geometry=h}const p=h.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+dh(p.getX(i),p.getZ(i)));p.needsUpdate=true;h.boundingSphere=null;h.boundingBox=null;h.computeBoundingSphere();if(o.userData.sol)h.computeVertexNormals()};
 for(const o of [...P.children])un(o)}
let SHD=null;const shared=()=>SHD||(SHD=texO(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.5,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}));
let GLO=null;const glo=()=>GLO||(GLO=texO(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,0,64,64,64);for(let k=0;k<=12;k++){const r=k/12;g.addColorStop(r,`rgba(255,255,255,${(Math.pow(1-r,2.2)).toFixed(3)})`)}x.fillStyle=g;x.fillRect(0,0,w,h)}));
/* ---------- aides de décor ---------- */
function decor(c){const th_=c.th,{P,rr,at,cap,wrap,vue,far,near,upd,own}=c,q4=new T.Quaternion(),M4=T.Matrix4;
 c.y=(x,z)=>c.hAt?c.hAt(x,z):0;
 /* arbres : liste [x, z, taille, teinte?] ; taille négative = arbuste */
 c.arbres=L=>{if(!L.length)return;const A=[],N=[],k=new T.Color();for(const [x,z,s,t,y=0] of L){A.push(x,c.y(x,z)-.06+c.dh(x,z)+y,z,s);if(t){k.set(t);N.push(k.r,k.g,k.b,1)}else N.push(0,0,0,0)}const m=broadImp(A,N);m.userData.dyn=m.userData.nw=1;P.add(m);return m};
 c.sapins=L=>{if(!L.length)return;const n=L.length,ip=new Float32Array(n*4),iv=new Float32Array(n*3);L.forEach(([x,z,s,row=0],k)=>{ip.set([x,c.y(x,z)-.15+c.dh(x,z),z,s],k*4);iv.set([rr()*TAU,row,.82+rr()*.3],k*3)});const m=firImp(ip,iv,n);m.userData.nw=1;P.add(m);return m};
 // bosquets au hasard : n arbres entre m0 et m1 mètres de la route
 c.semis=(n,m0,m1,o={})=>{const L=[];for(let t=0;t<n*5&&L.length<n;t++){let x,z;if(o.loin){const a=rr()*TAU,r=m0+Math.pow(rr(),.7)*(m1-m0);x=Math.cos(a)*r;z=Math.sin(a)*r}else{const i=rr()*NP|0,s=rr()<.5?-1:1,p=at(i,s*(m0+Math.pow(rr(),1.4)*(m1-m0)));x=p.x;z=p.z}
   if(o.ok&&!o.ok(x,z))continue;if(!far(x,z,o.min||W+6))continue;const [i,d]=near(x,z);if(d<26){const sd=c.SDp[i],p=c.SPp[i],s=(x-p.x)*sd.x+(z-p.z)*sd.z>0?1:-1;if(vue(i,s))continue}if(o.gr&&Math.sin(x*.045+j0)*Math.cos(z*.05)+.4*Math.sin(x*.13+z*.11)<(o.gr===true?0:o.gr))continue;L.push([x,z])}return L};const j0=c.j*2.3;
 /* public : {x, z, y?, a, p (pose), s?} ; couleurs au hasard */
 c.gens=(L,o={})=>{if(!L.length)return null;const pal=(o.pal||[0x2a3a5a,0x8a2a26,0xe8e2d4,0x3a6a4a,0xd8a030,0x5a5f66,0x1c1d22,0xb0543a,0x4a7fb0,0x7a4a8a]).concat([0x1f2430,0x3a3f4a,0x6a5a48,0x24344a],[0x1a1410,0x3a2416,0x6a4a24,0x8a8078]),n0=pal.length-8,g=new T.Group();g.userData.dyn=g.userData.nw=1;(o.g||P).add(g);
  const CR=crowd({T,LM,g,pal,near:o.near||(QL>1?26:18),hi:QL?1:0,lo:QL?0:-1,list:L.map(h=>({x:h.x,y:(h.y==null?c.y(h.x,h.z)+.05:h.y)+(o.g?0:c.dh(h.x,h.z)),z:h.z,a:h.a,p:h.p||0,s:h.s||.94+rr()*.1,k:h.k||[rr()*n0|0,n0+(rr()*4|0),n0+4+(rr()*4|0)],w:rr()}))});g.traverse(q=>{q.castShadow=o.ombre!==false&&QL>1&&L.length<160});let h=o.bras||0;CR.bras=v=>{h=v};upd.push((dt,t,b,cm)=>CR.upd(cm.position,t,typeof h==='function'?h(t):h));CR.g=g;return CR};
 /* voitures garées ou qui roulent : [x, z, cap, modèle, couleur] */
 c.autos=(L,o={})=>{const TR=G.traf();if(!TR||!L.length)return null;const V_=TR.V.filter(v=>!v.moto),by={};L.forEach(q=>(by[q[3]%V_.length]||(by[q[3]%V_.length]=[])).push(q));const out=[];
  for(const k in by){const v=V_[k],src=v.m.material,mt=once('car'+k,()=>{const m=new T.MeshPhysicalMaterial({vertexColors:true,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.25});m.onBeforeCompile=src._obc;m.userData.a=src.userData.a;m.customProgramCacheKey=()=>'traf2';return m}),g=(o.fin&&QL>0?v.lod[0][1][0]:v.far)||v.m.geometry;KG.add(g);const im=new T.InstancedMesh(g,mt,by[k].length),col=new T.Color();by[k].forEach((q,i)=>{im.setMatrixAt(i,new M4().compose(V(q[0],(q[5]||0)+(c.hAt&&!o.route?Math.max(0,c.y(q[0],q[1])+.09):0),q[1]),q4.setFromAxisAngle(UP,q[2]),V(1,1,1)));im.setColorAt(i,col.set(q[4]==null?0xffffff:q[4]))});im.castShadow=im.receiveShadow=true;im.computeBoundingSphere();im.userData.dyn=1;P.add(im);out.push(im)}
  return out};
 /* trafic d'en face : quelques véhicules qui tournent sur l'autre voie */
 c.trafic=(n=5,o={})=>{const TR=G.traf();if(!TR||RM)return;const V_=TR.V.filter(v=>!v.moto),cars=[];for(let k=0;k<n;k++){const v=V_[(k*(o.pas||1)+(o.k0||0))%V_.length],r=c.autos([[0,0,0,V_.indexOf(v),(o.col||[0xffffff,0xb8c0c8,0xd84030,0x3a6ab0,0x2a2d33,0xe0c060])[k%6]]],{fin:1,route:1});if(!r)return;const m=r[0];m.frustumCulled=false;m.userData.nw=1;const me=new T.Object3D();cars.push({m,o:me,u:(k+.5)/n,v:(o.v||9)*(.92+.16*rr())})}
  const p=V(0,0,0),tg=V(0,0,0),s=V(0,0,0),mm=new M4();upd.push((dt)=>{for(const q of cars){q.u=(q.u-q.v*dt/c.L+1)%1;c.cv.getPointAt(q.u,p);c.cv.getTangentAt(q.u,tg);s.crossVectors(tg,UP).normalize();p.addScaledVector(s,-2.6);p.y=c.dh(p.x,p.z);q4.setFromAxisAngle(UP,Math.atan2(-tg.x,-tg.z));if(c.relief)q4.multiply(q5.setFromAxisAngle(_X,Math.atan((c.dh(p.x+tg.x*2,p.z+tg.z*2)-c.dh(p.x-tg.x*2,p.z-tg.z*2))/4)*-1));mm.compose(p,q4,_1);q.m.setMatrixAt(0,mm);q.m.instanceMatrix.needsUpdate=true}});return cars};const _1=V(1,1,1),q5=new T.Quaternion(),_X=V(1,0,0);
 /* halos et nappes de lumière : [x, y, z, taille, couleur] */
 c.halos=(L,k=1)=>{if(!L.length)return;const g=new T.BufferGeometry(),n=L.length,p=new Float32Array(n*3),q=new Float32Array(n*3),s=new Float32Array(n),col=new T.Color();L.forEach((l,i)=>{p.set(l.slice(0,3),i*3);col.set(l[4]==null?0xffc98a:l[4]);q.set([col.r*k,col.g*k,col.b*k],i*3);s[i]=l[3]});g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(q,3));g.setAttribute('sz',new T.BufferAttribute(s,1));
  const m=once('halo',()=>new T.ShaderMaterial({uniforms:{t:{value:glo()},h:{value:1}},vertexShader:'attribute vec3 color;attribute float sz;varying vec3 vC;uniform float h;void main(){vC=color;vec4 v=modelViewMatrix*vec4(position,1.);v.z+=sz*.4;gl_PointSize=min(sz*h*projectionMatrix[1][1]/-v.z,512.);gl_Position=projectionMatrix*v;}',fragmentShader:'uniform sampler2D t;varying vec3 vC;void main(){float a=texture2D(t,gl_PointCoord).a;gl_FragColor=vec4(vC*a,1.);}',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.uniforms.h.value=R.domElement.height*.5;
  const o=new T.Points(g,m);o.renderOrder=9;o.frustumCulled=false;P.add(o);return o};
 c.nappes=(L,k=.5)=>{if(!L.length)return;const G1=[],col=new T.Color();for(const [x,z,r,cl,kk=1,y=th_.bord==='trottoir'?.17:.05] of L){const g=new T.PlaneGeometry(2*r,2*r).rotateX(-PI/2).translate(x,y,z);col.set(cl).multiplyScalar(k*kk);c.white(g);const a=g.attributes.color;for(let i=0;i<4;i++)a.setXYZ(i,col.r,col.g,col.b);G1.push(g)}const m=new T.Mesh(mergeGeometries(G1),once('nappe',()=>new T.MeshBasicMaterial({map:glo(),vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})));m.renderOrder=8;P.add(m);return m};
 /* lampadaires : tous les d mètres, des deux côtés en quinconce ; st : 'led', 'boule', 'lanterne' */
 c.lampes=(d=26,o={})=>{const st=o.st||'led',o1=o.o||W+1.1,L=[],n=Math.round(c.L/d),B=LM.mg(),E=LM.mg(),hi=o.h||(st==='led'?7.6:4.4),col=o.c==null?0xffc98a:o.c,dk=o.pied||0x2c3035;
  if(st==='led'){B.cyl(.16,.2,.5,0,.25,0,dk,8);B.cyl(.06,.1,hi,0,hi/2,0,dk,8);B.bar(V(0,hi-.1,0),V(0,hi+.35,1.7),.08,dk);B.box(.34,.09,1,0,hi+.4,2.0,dk);E.box(.26,.03,.86,0,hi+.345,2.0,0xffffff)}
  else if(st==='boule'){B.cyl(.14,.2,.6,0,.3,0,dk,10);B.cyl(.05,.07,hi,0,hi/2,0,dk,8);B.cyl(.12,.05,.12,0,hi,0,dk,10);E.add(new T.SphereGeometry(.26,14,10),0xffffff,LM.mx(0,hi+.28,0))}
  else{B.cyl(.16,.24,.7,0,.35,0,dk,8);B.cyl(.05,.08,hi,0,hi/2,0,dk,8);B.box(.5,.06,.08,0,hi-.5,0,dk);B.cyl(.2,.13,.05,0,hi,0,dk,6);B.cyl(.04,.27,.24,0,hi+.62,0,dk,6);for(let k=0;k<6;k++){const a=k*PI/3;B.bar(V(Math.cos(a)*.14,hi,Math.sin(a)*.14),V(Math.cos(a)*.22,hi+.5,Math.sin(a)*.22),.02,dk)}E.cyl(.17,.11,.42,0,hi+.26,0,0xffffff,6)}
  const g1=mergeGeometries(B.L),g2=mergeGeometries(E.L),lp=[],nap=[],hal=[];for(let k=0;k<n;k++){const i=wrap(k*NP/n+8),s=o.deux?0:k%2?1:-1;for(const e of s?[s]:[-1,1]){if(vue(i,e,30,8)&&st==='led')continue;const p=at(i,e*o1);lp.push([p.x,p.z,cap(i,e)]);const f=st==='led'?2:0;const lx=p.x+Math.sin(cap(i,e))*f,lz=p.z+Math.cos(cap(i,e))*f;nap.push([lx,lz,st==='led'?8.5:6.5,col]);hal.push([lx,hi+.3,lz,st==='led'?2.6:2.2,col])}}
  const f=(ob,k)=>{ob.position.set(lp[k][0],o.y==null?.12:o.y,lp[k][1]);ob.rotation.y=lp[k][2]};c.I(g1,c.archM,lp.length,f);const em=new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(c.night?4:1)});c.I(g2,em,lp.length,f).castShadow=false;if(c.night){c.nappes(nap,o.k||.34);c.halos(hal,.55)}return lp};
 /* enseigne ou affiche dessinée ; e = luminosité */
 c.pan=(w,h,px,draw,x,y,z,ry=0,o={})=>{const t=c.tex(px,Math.round(px*h/w),draw),e=o.e==null?1:o.e,m=o.mat?new T.MeshStandardMaterial({map:t,roughness:.7}):new T.MeshBasicMaterial({map:t,color:new T.Color(e,e,e),transparent:!!o.tr,depthWrite:!o.tr,blending:o.add?T.AdditiveBlending:T.NormalBlending,side:o.dbl?T.DoubleSide:T.FrontSide});const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=ry;if(o.mat)q.receiveShadow=true;(o.g||P).add(q);return q};
 c.neon=(txt,w,h,x,y,z,ry,col='#ff3b5c',o={})=>c.pan(w,h,o.px||512,(g,W2,H2)=>{const fs=Math.min(H2*.62,W2*1.75/Math.max(3,txt.length));if(o.bg){g.fillStyle=o.bg;g.fillRect(0,0,W2,H2);g.strokeStyle=col;g.lineWidth=H2*.03;g.strokeRect(H2*.05,H2*.05,W2-H2*.1,H2*.9)}g.font=`${o.wt||700} ${fs}px ${o.font||'"Saira Condensed",sans-serif'}`;g.textAlign='center';g.textBaseline='middle';g.shadowColor=col;g.lineJoin='round';for(const [b,l,s] of[[H2*.16,fs*.07,col],[H2*.06,fs*.06,col],[0,fs*.028,'#fff']]){g.shadowBlur=b;g.strokeStyle=s;g.lineWidth=l;g.strokeText(txt,W2/2,H2/2)}},x,y,z,ry,Object.assign({e:c.night?2.2:1.2,tr:!o.bg,add:!o.bg&&c.night,dbl:1},o));
 /* bannière, toile, plan d'eau */
 c.eau=(sh,y,o={})=>{const g=sh.extractPoints?new T.ShapeGeometry(sh,40).rotateX(-PI/2):sh,m=new T.Mesh(g,eauM(o.c,o));m.position.y=y;m.receiveShadow=true;m.renderOrder=6;m.userData.plan=1;P.add(m);return m};
 /* ---- ville : liste d'immeubles {x, z, ry, w, d, h, st, col, fh, by, rec} fondue par quartiers ---- */
 c.ville=(L,o={})=>{const Q={},n=o.sect||8;for(const b of L){const a=Math.floor((Math.atan2(b.z,b.x)/TAU+1)*n)%n;(Q[a]||(Q[a]=[])).push(b)}const m=facM(),col=new T.Color();
  for(const k in Q){const p=[],nr=[],fa=[],fb=[],cl=[],ix=[],gear=LM.mg();
   const quad=(a,b,h0,h1,nx,nz,W2,H2,s,B,u0=0)=>{const o=p.length/3;for(const [q,y,u] of[[a,h0,0],[b,h0,1],[b,h1,1],[a,h1,0]]){p.push(q[0],y,q[1]);nr.push(nx,0,nz);fa.push(u0+u*W2,y-B.y0,W2,H2);fb.push(s,B.st,B.fh,B.by);cl.push(col.r,col.g,col.b)}ix.push(o,o+1,o+2,o,o+2,o+3)};
   const bloc=(B,w,d,h0,h1,s,by,dx=0,dz=0)=>{const C=Math.cos(B.ry),Z=Math.sin(B.ry),X=(a,b)=>[B.x+(a+dx)*C+(b+dz)*Z,B.z-(a+dx)*Z+(b+dz)*C],w2=w/2,d2=d/2,E={y0:B.y0+(by<0?0:0),st:B.st,fh:B.fh,by:by<0?0:B.by},H=B.H;
    quad(X(-w2,d2),X(w2,d2),h0,h1,Z,C,w,H,s,E);quad(X(w2,d2),X(w2,-d2),h0,h1,C,-Z,d,H,s+1,E);quad(X(w2,-d2),X(-w2,-d2),h0,h1,-Z,-C,w,H,s+2,E);quad(X(-w2,-d2),X(-w2,d2),h0,h1,-C,Z,d,H,s+3,E);
    const o=p.length/3;for(const q of[X(-w2,d2),X(w2,d2),X(w2,-d2),X(-w2,-d2)]){p.push(q[0],h1,q[1]);nr.push(0,1,0);fa.push(0,0,1,1);fb.push(s,B.st,3,0);cl.push(col.r,col.g,col.b)}ix.push(o,o+1,o+2,o,o+2,o+3)};
   for(const b of Q[k]){const s=Math.floor(rr()*900),y0=(b.y||0)+c.dh(b.x,b.z),B={x:b.x,z:b.z,ry:b.ry||0,st:b.st||0,fh:b.fh||3.3,by:b.by||3,y0,H:b.h};col.set(b.col==null?0xb8ab98:b.col);const h=b.h,rc=b.rec||0;
    let w=b.w,d=b.d,h0=y0-(c.relief?3.5:.3),top=y0+(rc?h*(rc>1?.45:.62):h);const tier=(w,d,a,e)=>{bloc(B,w,d,a,e,s,1);if(B.st>.5){bloc(B,w+.5,d+.5,e-.55,e-.2,s,-1);bloc(B,w+.24,d+.24,e-.2,e+.55,s,-1)}else bloc(B,w+.1,d+.1,e,e+.8,s,-1)};
    tier(w,d,h0,top);if(rc){w*=.74;d*=.74;const t2=rc>1?y0+h*.78:y0+h;tier(w,d,top,t2);top=t2;if(rc>1){w*=.68;d*=.68;tier(w,d,top,y0+h);top=y0+h}}
    if(B.st>.5)bloc(B,b.w+.16,b.d+.16,y0+4.12,y0+4.42,s,-1);
    // toits : édicule, groupes froids, antenne, château d'eau
    if(QL>0||rr()<.4){const M=new M4().makeRotationY(B.ry).setPosition(B.x,top,B.z),ad=(g,q,m2)=>gear.add(g,q,new M4().multiplyMatrices(M,m2));ad(new T.BoxGeometry(w*.34,2.6,d*.36),0x9a958c,LM.mx(w*(rr()-.5)*.4,1.3,d*(rr()-.5)*.3));for(let e=0;e<2+rr()*2;e++)ad(new T.BoxGeometry(1.5,1.1,1.1),0xb4b8ba,LM.mx(w*(rr()-.5)*.7,1.0,d*(rr()-.5)*.7));
     if(h>34&&rr()<.7){const ah=6+rr()*9;ad(new T.CylinderGeometry(.06,.16,ah,5),0x8a8f94,LM.mx(0,2.6+ah/2,0))}else if(B.st>.5&&rr()<.3){const x=w*.25,z=-d*.2;ad(new T.CylinderGeometry(1.2,1.25,2.4,12),0x6a4e38,LM.mx(x,3.4,z));ad(new T.ConeGeometry(1.4,.9,12),0x4a3a2e,LM.mx(x,5.05,z));for(const e of[-.8,.8])for(const f of[-.8,.8])ad(new T.BoxGeometry(.12,2.2,.12),0x3a3a3a,LM.mx(x+e,1.1,z+f))}}}
   const g=new T.BufferGeometry();for(const [a,b,e] of[['position',p,3],['normal',nr,3],['fa',fa,4],['fb',fb,4],['color',cl,3]])g.setAttribute(a,new T.Float32BufferAttribute(b,e));g.setIndex(ix);const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;q.userData.nw=1;P.add(q);{const n0=P.children.length;gear.build(c.archM,P);for(let i=n0;i<P.children.length;i++)P.children[i].userData.nw=1}}};
 /* rues bordées d'immeubles le long de la boucle ; styles : liste [st, couleur, étages min, max] ; retrait devant les écrans */
 c.rue=(o={})=>{const L=[],S0=o.st||[[1,0xc9b79a,3,6]],f0=o.f||W+7;for(const s of o.cotes||[-1,1])for(let row=0;row<(o.rangs||1);row++){let m=row*7+4;while(m<c.L-6){const w=(o.w||12)+rr()*(o.dw||8),i=(m+w/2)/c.ds,v=vue(i,s,46,16);let of=(v?Math.max(f0,W+17):f0)+row*(o.pr||24);const d=o.d||13,[st,col,a,b]=S0[rr()*S0.length|0],p=at(i,s*(of+d/2));m+=w*(s<0?1.0:1.0)+(rr()<(o.trou||.08)?6+rr()*6:.25);
    if(!far(p.x,p.z,of+d/2-2.5))continue;if(o.ok&&!o.ok(p.x,p.z,i,s))continue;const fh=st===0?3.6:3.2+rr()*.3,n=a+(rr()*(b-a+1)|0)+(row?o.plus||3:0);L.push({x:p.x,z:p.z,ry:cap(i,s),w,d,h:4.6+n*fh+.6,st,col,fh,by:st===0?1.6:st===2?2.4:2.6+rr()*.6,rec:n>12&&rr()<.6?1+(rr()*2|0):0,i,s})}}return L};
 /* haies taillées : [matrice, x, longueur, z] ; volume bosselé couvert de feuilles */
 c.haies=(L,h=1.15,e=.75)=>{if(!L.length)return;const lt=once('feuT',()=>{const t=texO(256,256,(x,w,hh)=>{x.fillStyle='#1c2c12';x.fillRect(0,0,w,hh);let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<2600;i++){const X=r()*w,Y=r()*hh,l=18+r()*30;x.fillStyle=`hsl(${84+r()*28},${34+r()*22}%,${l*.75}%)`;for(const a of[0,w])for(const b of[0,hh]){x.beginPath();x.ellipse(X-a,Y-b,3+r()*3,2+r()*1.5,r()*3,0,7);x.fill()}x.beginPath();x.ellipse(X,Y,4+r()*4,2+r()*2,r()*3,0,7);x.fill()}});t.wrapS=t.wrapT=T.RepeatWrapping;return t}),hm=once('feuM',()=>new T.MeshStandardMaterial({map:lt,bumpMap:lt,bumpScale:3,roughness:.9,vertexColors:true,envMapIntensity:.7})),G1=[];
  for(const [M,x,l,z,ry] of L){const n=Math.max(2,Math.round(l/.5)),g=new T.BoxGeometry(l,h,e,n,3,2),p=g.attributes.position,u=g.attributes.uv,N=g.attributes.normal;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),k=Math.sin((X+x)*3.1+Y*5)*.045+Math.sin((X+x)*7.3+Z*9)*.03;p.setXYZ(i,X,Y+h/2+(Y>0?k:0),Z+Math.sign(Z)*k-(Y>h*.4?Math.sign(Z)*.06:0));u.setXY(i,Math.abs(N.getX(i))>.5?Z*.8:(X+x)*.8,Math.abs(N.getY(i))>.5?Z*.8:Y*.8)}g.computeVertexNormals();const cl=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const v=.55+.55*p.getY(i)/h;cl.set([v,v,v],i*3)}g.setAttribute('color',new T.BufferAttribute(cl,3));if(ry)g.rotateY(ry);g.translate(x,0,z);if(M)g.applyMatrix4(M);G1.push(g)}
  const m=new T.Mesh(mergeGeometries(G1),hm);m.castShadow=m.receiveShadow=true;P.add(m);return m};
 /* fontaine de pierre à deux vasques */
 c.fontaine=(x,z,s=1,y=.05)=>{const k=c.kit(x,y,z),q=(pr,sg)=>c.lathe(pr,sg||40).scale(s,s,s),ST=0xeadfcb;k.stone.add(q([[0,.02],[5.2,.02],[5.2,.3],[4.9,.34],[4.9,.75],[5.1,.8],[5.1,.92],[4.5,.92],[4.5,.3],[0,.3]]),ST);k.stone.add(q([[.9,.3],[.7,.5],[.42,.9],[.36,1.6],[.6,1.95],[2.1,2.2],[2.25,2.4],[2.1,2.42],[.5,2.2],[.34,2.5],[.26,3.1],[.42,3.3],[1.1,3.45],[1.18,3.6],[1.05,3.6],[.2,3.45],[.16,3.9],[.28,4.05],[.2,4.3],[0,4.4]]),ST);
  for(const [r,h] of[[4.5,.74],[2.05,2.38],[1.02,3.57]]){const m=c.eau(new T.CircleGeometry(r*s,32).rotateX(-PI/2),y+h*s,{c:0x1c4a52,k:1.6});m.position.x=x;m.position.z=z}
  if(!RM){const n=QL?420:160,p=new Float32Array(n*3),a=[],g=new T.BufferGeometry();for(let i=0;i<n;i++)a.push([rr()*TAU,rr(),rr()<.45?1:0,.75+rr()*.25]);g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({map:glo(),size:.22*s,color:0xeaf4ff,transparent:true,opacity:.5,depthWrite:false}));o.frustumCulled=false;o.position.set(x,y,z);o.userData.dyn=1;P.add(o);
   upd.push((dt,t,b,cm)=>{o.visible=Math.hypot(cm.position.x-x,cm.position.z-z)<170;if(!o.visible)return;for(let i=0;i<n;i++){const [an,f,k,v]=a[i],u=(t*.8+f)%1,r0=k?1.15:2.2,r1=(k?2:4.1)*v,h0=k?3.55:2.38,q=u;const r=r0+(r1-r0)*q,h=h0+(k?.25:.3)*q-(k?1.45:1.95)*q*q;p[i*3]=Math.cos(an)*r*s;p[i*3+1]=h*s;p[i*3+2]=Math.sin(an)*r*s}g.attributes.position.needsUpdate=true})}};
 /* pétales, confettis, braises, neige : petits quadrilatères qui tombent autour de la caméra */
 c.pluie=(n,cols,o={})=>{const s=o.s||.06,R=o.R||34,H=o.H||16,g=new T.PlaneGeometry(s*2,s*1.4),a=new Float32Array(n*4),q=new Float32Array(n*3),k=new T.Color(),ig=new T.InstancedBufferGeometry();ig.index=g.index;ig.setAttribute('position',g.attributes.position);for(let i=0;i<n;i++){a.set([rr()*2*R,rr()*H,rr()*2*R,rr()],i*4);k.set(cols[i%cols.length]);q.set([k.r,k.g,k.b],i*3)}ig.setAttribute('io',new T.InstancedBufferAttribute(a,4));ig.setAttribute('ic',new T.InstancedBufferAttribute(q,3));ig.instanceCount=n;
  const U={t:{value:0},cp:{value:V(0,0,0)},k:{value:new T.Vector4(R,H,o.v||.6,o.e||1)}},m=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,transparent:!!o.add,depthWrite:!o.add,blending:o.add?T.AdditiveBlending:T.NormalBlending,vertexShader:'attribute vec4 io;attribute vec3 ic;uniform float t;uniform vec3 cp;uniform vec4 k;varying vec3 vC;void main(){float w=io.w*6.28;vec3 p=io.xyz;p.y-=t*k.z*(.7+.6*io.w);p.x+=sin(t*.7+w)*1.2+t*.5;p.z+=cos(t*.6+w)*.9;vec3 b=vec3(k.x,0.,k.x);p.xz=mod(p.xz-cp.xz+k.x,2.*k.x)-k.x+cp.xz;p.y=mod(p.y,k.y);float a=t*(1.5+2.*io.w)+w;vec3 q=position;q.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*q.yz;q.xz=mat2(cos(a*.7),sin(a*.7),-sin(a*.7),cos(a*.7))*q.xz;vC=ic*k.w*(.75+.35*abs(cos(a)));gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}',fragmentShader:'varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}'});
  const e=new T.Mesh(ig,m);e.frustumCulled=false;e.userData.dyn=e.userData.nw=1;P.add(e);upd.push((dt,t,b,cm)=>{U.t.value=t%4000;U.cp.value.copy(cm.position)});return e};
 /* faisceaux de projecteurs qui balaient le ciel : [x, y, z, couleur, longueur, ouverture] */
 c.faisceaux=(L,k=.16)=>{const m=()=>once('fsc',()=>new T.ShaderMaterial({uniforms:{},vertexShader:'attribute vec3 color;varying vec3 vC,vN,vV;varying float vK;void main(){vC=color;vK=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 vC,vN,vV;varying float vK;void main(){float f=pow(abs(dot(vN,vV)),2.5);gl_FragColor=vec4(vC*f*vK*vK,1.);}',transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false})),O=[];for(const [x,y,z,cl,l=120,w=7] of L){const g=new T.CylinderGeometry(w,.35,l,20,1,true).translate(0,l/2,0);const q=g.attributes.uv;for(let i=0;i<q.count;i++)q.setY(i,1-q.getY(i));white(g,new T.Color(cl).multiplyScalar(k));const o=new T.Mesh(g,m());o.position.set(x,y,z);o.userData.dyn=1;o.frustumCulled=false;o.renderOrder=10;P.add(o);O.push(o)}
  upd.push((dt,t)=>O.forEach((o,i)=>{const q=RM?0:t;o.rotation.set(.38*Math.sin(q*.33+i*1.7)+.1,0,.42*Math.cos(q*.27+i*2.3))}));return O};
 /* écran géant : une capture du projet ou un film abstrait animé */
 c.film=(w,h,x,y,z,ry,o={})=>{const U={t:{value:0},k:{value:o.k||0},e:{value:o.e||(c.night?1.5:1)}},m=new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 vU;uniform float t,k,e;float h(float x){return fract(sin(x*91.7)*4375.5);}void main(){vec2 u=vU;float s=floor(t/4.+k*.37),f=fract(t/4.+k*.37),a=h(s+k),b=h(s*1.7+k+2.);vec3 A=.5+.5*cos(6.28*(a+vec3(0.,.33,.67))),B=.5+.5*cos(6.28*(a+.45+vec3(0.,.3,.6)));vec2 p=(u-.5)*vec2(${(w/h).toFixed(2)},1.);vec3 c=mix(A*.25,B*.9,smoothstep(-.5,.5,p.y+.2*sin(p.x*3.+t*.8+k)));
   if(b<.35){float r=length(p-vec2(.25*sin(t*.7),.05));c=mix(c,vec3(1.,.85,.6),smoothstep(.22,.2,r));for(int i=0;i<3;i++){float g=float(i);float y=-.12-.13*g+.07*sin(p.x*(4.+g*3.)+t*(.4+g*.3)+g*2.);c=mix(c,A*(.35-.1*g),smoothstep(.004,-.004,p.y-y));}}
   else if(b<.7){float n=0.;for(int i=0;i<14;i++){float g=float(i)/14.;float q=.12+.3*abs(sin(t*(2.+h(g)*3.)+g*9.));n+=smoothstep(.032,.028,abs(u.x-g-.035))*step(abs(p.y),q);}c=mix(c*.4,vec3(1.,.95,1.),n*.9);}
   else{float g=fract((p.x+p.y*.6)*2.-t*.35);c=mix(c,B*1.2,smoothstep(.48,.5,g));float d=max(abs(p.x)*1.7+p.y*.0,abs(p.y));c=mix(c,vec3(1.),step(max(-p.x-.13,abs(p.y)*1.15+p.x*.66-.13),0.)*.95);}
   c*=smoothstep(0.,.05,f)*smoothstep(1.,.95,f);vec2 g=fract(u*vec2(${Math.round(w*14)}.,${Math.round(h*14)}.));c*=.8+.2*step(.2,g.x)*step(.2,g.y);gl_FragColor=vec4(c*e,1.);}`});const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=ry;P.add(q);upd.push((dt,t)=>{U.t.value=RM?2:t%3600});return q};
 /* rocher : bloc bosselé (matière « sol » avec falaise) */
 c.rocher=(r,h,seed=1,det=3)=>{const g=new T.IcosahedronGeometry(1,det),p=g.attributes.position,n=(x,y,z)=>Math.sin(x*2.1+seed)*Math.cos(z*1.9+seed*2)*.5+Math.sin(y*3.3+x*2.7+seed)*.25+Math.sin(z*5.1+y*4.3+seed*3)*.12;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.32*n(x,y,z);p.setXYZ(i,x*r*k,y*h*k,z*r*k)}g.computeVertexNormals();return c.white(g)};
}
/* ---------- fin de visite ---------- */
function rendre(P){VIE.fin();for(const [o,p] of BOR.splice(0))p.add(o);sky.visible=true;DOME=null;PRD.grass=0;if(SAV){DZ.uSn.value.copy(SAV.uSn);DZ.uAu.value.copy(SAV.uAu);DZ.uRn.value.copy(SAV.uRn);MX.gor.copy(SAV.gor);MX.neige.value=30;[GF.uHT.value,GF.uO.value,GF.uCs.value,GF.uSz.value]=SAV.gf;RFU.k.value=SAV.rk;if(RFL){RFL.visible=SAV.rv;if(SAV.rf){RFL.onBeforeRender=SAV.rf[0];RFU.m.value=SAV.rf[1]}}SAV=null}
 const c=P.userData.c;if(c.envRT)c.envRT.dispose();const sh=new Set(Object.values(MC));P.traverse(o=>{if(o.isMesh||o.isPoints){if(o.geometry&&!KG.has(o.geometry))o.geometry.dispose();if(o.isInstancedMesh)o.dispose()}});for(const t of P.userData.own)t.dispose();for(const f of c.own)f.dispose&&f.dispose()}
/* dans une pièce fermée : ni soleil ni ciel, une lumière douce de plafond (même nombre de lampes, mêmes shaders) */
let ENVI=null,DSV=null;
function dedans(P,o){if(!o){if(!DSV)return;const [e,s,h,hc,gc,ex,cl]=DSV;P.environment=e;sunL.intensity=s;hemi.intensity=h;hemi.color.copy(hc);hemi.groundColor.copy(gc);K0.b.ex=ex;K0.b.cl=cl;DSV=null;return}
 if(!ENVI){const E=new T.Scene(),q=new T.Mesh(new T.SphereGeometry(10,24,16),ciel(T,{haut:0xe8e2d8,mil:0x8a857c,bas:0x4a4642,sk:0},K0.sv));E.add(q);ENVI=pmrem.fromScene(E,0);q.geometry.dispose();q.material.dispose()}
 if(!DSV)DSV=[P.environment,sunL.intensity,hemi.intensity,hemi.color.clone(),hemi.groundColor.clone(),K0.b.ex,K0.b.cl];P.environment=ENVI.texture;sunL.intensity=0;hemi.intensity=o.hi==null?.6:o.hi;hemi.color.set(o.hc==null?0xfff0dc:o.hc);hemi.groundColor.set(o.gc==null?0x6a5a4a:o.gc);K0.b.ex=o.ex||1;K0.b.cl=0}
G.dedans=dedans;
/* ---------- chaque image ---------- */
const fw=new T.Vector3();
function frame(dt,t,bike){if(!K0)return .6;const {b,sv,night}=K0,w=b.w,U=skyMat.uniforms;sky.position.copy(cam.position);if(DOME){DOME.position.copy(cam.position);DOME.material.uniforms.t.value=RM?0:t}U.w.value.set(...w);U.bgEx.value=b.bg;U.sunD.value.copy(sv);U.sunK.value=b.sk==null?w[0]+w[1]*.9:b.sk;U.moK.value=b.moK==null?night:b.moK;{const v=U.clV.value;v.x=.95*w[0]+.35*w[1];v.y=RM?0:t;v.z=.5;v.w=b.orage||0}U.snK.value=b.neige||0;
 cam.getWorldDirection(fw);fw.y=0;fw.normalize().multiplyScalar(SHX*.55).add(bike.position);sunL.position.copy(fw).addScaledVector(sv,90);sunL.position.y=Math.max(sunL.position.y,fw.y+22);sunL.target.position.copy(fw);
 FOGU.fogSunD.value.copy(sv);FOGU.fogSunC.value.set(b.sun).multiplyScalar(b.fs);FOGU.fogHg.value.set(b.fh==null?.0032:b.fh,(b.fy==null?cam.position.y-3:b.fy),b.f0||110);FOGU.uCl.value.set(t,QL===0||RM?0:b.cl==null?.55*w[0]+.32*w[1]:b.cl,0);
 GF.uC.value.set(bike.position.x,bike.position.z);WU.value=t;if(RFL&&RFL.parent&&RFL.visible){RFL.position.set(cam.position.x,.02,cam.position.z);RFU.k.value=PRD.th.wet*(PRD.th.miroir||2.8)}
 finM.uniforms.night.value=b.nk==null?night:b.nk;finM.uniforms.gold.value=b.gold==null?w[1]:b.gold;finM.uniforms.dayK.value=b.dayK==null?w[0]:b.dayK;finM.uniforms.ex.value=b.ex;brightM.uniforms.th.value=b.th;return b.hd}
return{build,frame:(dt,t,b)=>{const r=frame(dt,t,b);VIE.image(dt,t,b.position);return r},camera:VIE.camera,pick:VIE.pick,vie:VIE,photos:()=>Promise.all(Object.values(TP).map(o=>o.p)),K:()=>K0}}
