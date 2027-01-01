/* Intérieurs des lieux visités : arêtes arrondies, matière des meubles (grain, trame, usure des arêtes) et lumière du plafond qui porte de vraies ombres douces. */
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
/* les boîtes de la taille d'un meuble perdent leurs arêtes vives */
export function adoucir(c,K){const {T,LM,QL}=c;if(QL<1||!LM.mx)return K;for(const q of['paint','wood','stone','dark','conc','steel']){const k=K[q];if(!k||k.doux)continue;const b0=k.box.bind(k);k.doux=1;k.box=(w,h,d,x,y,z,cl,ry=0,rx=0,rz=0,uv)=>{const a=Math.min(w,h,d),b=Math.max(w,h,d);if(uv||a<.022||b>4.2||b/a>60)return b0(w,h,d,x,y,z,cl,ry,rx,rz,uv);const r=Math.min(a*.24,q==='stone'?.03:.055);return k.add(new RoundedBoxGeometry(w,h,d,QL>1&&a>.2?2:1,r),cl,LM.mx(x,y,z,rx,ry,rz))}}return K}
/* meubles peints : ni métal ni plastique, petite trame visible de près */
export const matiere=(c)=>c.once_('intM',()=>{const m=new c.T.MeshStandardMaterial({vertexColors:true,roughness:.66,metalness:0,envMapIntensity:.9});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO,vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vN=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vO,vN;float iH(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float iN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(iH(i),iH(i+vec2(1.,0.)),f.x),mix(iH(i+vec2(0.,1.)),iH(i+vec2(1.,1.)),f.x),f.y);}`)
 .replace('#include <color_fragment>',`#include <color_fragment>
 vec3 iA=abs(vN);vec2 iU=iA.y>.6?vO.xz:iA.x>iA.z?vO.zy:vO.xy;float iD=1.-smoothstep(3.,9.,length(vViewPosition)),iS=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)),iT=(sin(iU.x*520.)*sin(iU.y*520.))*.5*smoothstep(.1,.3,iS)*iD,iG=iN(iU*3.1)*.6+iN(iU*17.)*.4;diffuseColor.rgb*=.86+.24*iG+iT*.16;`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(iG-.5)*.34+smoothstep(.1,.3,iS)*.12,.2,1.);')};m.customProgramCacheKey=()=>'intM1';return m});
/* lumière du plafond : la lampe du soleil descend dans la pièce, son plan proche passe sous le plafond */
const S={p:null};
export function plafond(c,o){S.p=o&&o.salle&&c.QL>0?o.salle:null;return !!S.p}
export function eclaire(T,sunL){if(!S.p)return false;const [x,y,z,,h]=S.p;S.v=S.v||new T.Vector3(.16,1,.13).normalize();sunL.target.position.set(x,y,z);sunL.position.set(x,y,z).addScaledVector(S.v,Math.max(2.2,h-.25));return true}
export const sol=()=>S.p?S.p[1]:null;
