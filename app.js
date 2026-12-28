import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {prefetcher,skyEnv,splitStatic,vnF,grassCuller,tinyCuller,uploadTextures,mergeStatic,shareImages,posters,breathe,stager} from './perf.js';
{
const $=s=>document.querySelector(s);
const T=THREE;shareImages(T);
{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PROJ=[
 ['Ktube','Plateforme de partage de vidéos : on y publie ses vidéos et on crée sa chaîne. Une appli mobile Android accompagne le site.','PHP · JavaScript · React Native','https://loan-thomas.com/ktube/'],
 ['Site pour ostéopathe','Site en ligne pour un ostéopathe, avec calendrier de rendez-vous interactif et statistiques.','PHP · MySQL · FullCalendar · Chart.js','https://loan-thomas.com/osteo/'],
 ['SyncUp','Un outil pour trouver la date idéale d\'un événement entre plusieurs personnes.','React · PostgreSQL','https://syncup.base44.app'],
 ['Kitar','Site pour guitaristes : sauvegarde en ligne des accords de ses chansons préférées.','React · PostgreSQL','https://kitar.loan-thomas.com'],
 ['Escape game des 7 merveilles','Escape game en ligne sur les sept merveilles du monde. Projet de groupe à cinq, en M1 EISI.','Next.js · PostgreSQL · Spline','https://7-wonders-escape.netlify.app'],
 ['GestImmo','Application de bureau pour gérer des biens immobiliers.','C# WPF · PostgreSQL','https://loan-thomas.com/portfolio/gestimmo.html'],
 ['Site cloud computing','Site vitrine d\'exemple pour un entrepreneur en cloud computing.','React','https://loan-thomas.com/googleworkspace/index.html'],
 ['GestPlantes','Catalogue de plantes avec visualisation et ajout au panier.','React','https://loan-thomas.com/gestplantes/'],
 ['GestJeux','Application web de mini-jeux.','PHP · HTML · CSS · JavaScript','https://loan-thomas.com/gestjeux/'],
 ['BB&OW','Blog pour consulter et lire des articles.','PHP · HTML · CSS · JavaScript','https://www.quentin-chirat.com/BBETOW/'],
 ['GestUti','Application de gestion des utilisateurs.','VB.NET · SQL Server','https://loan-thomas.com/portfolio/vb.html'],
 ['GestionCompte','Gestion de compte bancaire avec suivi financier avancé.','Application de gestion','https://loan-thomas.com/portfolio/compte.html'],
 ['Jeu d\'échecs','Un jeu d\'échecs complet, en Java.','Java','https://loan-thomas.com/portfolio/echec.html']
];
const P0=.36,P1=.80,PF=PROJ.map((_,i)=>P0+(P1-P0)*i/(PROJ.length-1));
const SECS=[
 {id:'intro',n:'Départ',a:0,b:.045},
 {id:'parcours',n:'Parcours',a:.07,b:.17,g:.08},
 {id:'comp',n:'Compétences',a:.19,b:.3,g:.2},
 {id:'projets',n:'Projets',a:.315,b:.333,g:.33},
 {id:'services',n:'Services',a:.83,b:.9,g:.84},
 {id:'contact',n:'Contact',a:.92,b:1.01,g:.935}
];
for(const c of document.querySelectorAll('.chips'))c.innerHTML=c.dataset.c.split(',').map((t,i)=>`<span style="animation-delay:${.2+i*.04}s">${t}</span>`).join('');

/* ---------- renderer ---------- */
const cv=$('#c');
const R=window.__R=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});R.debug.checkShaderErrors=/[?&]debug\b/.test(location.search);R.useLegacyLights=true;
const MOBUI=matchMedia('(pointer:coarse)').matches||Math.min(innerWidth,innerHeight)<700;
/* niveau de qualité : 2 haute, 1 moyenne, 0 basse. Choix manuel (localStorage lt-q) ou détection : carte graphique, cœurs, mémoire */
const QL=window.__QL=window.ltQ!=null?window.ltQ:(()=>{let o=null;try{o=localStorage.getItem('lt-q')}catch(e){}if(o==='0'||o==='1'||o==='2')return +o;
 let g='';try{const x=R.getContext(),d=x.getExtension('WEBGL_debug_renderer_info');g=String(d?x.getParameter(d.UNMASKED_RENDERER_WEBGL):x.getParameter(x.RENDERER))}catch(e){}window.__GPU=g;
 const c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||8;
 if(/swiftshader|llvmpipe|software|basic render|mali|adreno|powervr|gma|intel.*\b(hd|uhd) graphics/i.test(g)||c<=2||m<=2)return 0;
 if(/intel|iris|radeon(\(tm\))? graphics|vega \d\b|geforce (mx|gt )|mx\d{3}/i.test(g)||c<=4||m<=4||MOBUI)return 1;return 2})();
const QAUTO=(()=>{try{return !localStorage.getItem('lt-q')}catch(e){return true}})();
const MOB=MOBUI||QL===0;const DPR0=Math.min(devicePixelRatio,QL===2?1.25:1);let DPR=DPR0;R.setPixelRatio(DPR);R.setSize(innerWidth,innerHeight);
const HF=(R.capabilities.isWebGL2&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float')))||R.extensions.has('EXT_color_buffer_half_float')?T.HalfFloatType:T.UnsignedByteType;R.shadowMap.enabled=QL>0;R.shadowMap.type=QL===2?T.PCFSoftShadowMap:T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
const S=window.__S=new T.Scene();S.fog=new T.FogExp2(0xa9b6c4,.00085);
/* aerial perspective: exponential height fog + sun in-scattering (main scene only; project rides keep linear Fog) */
const FOGU={uCl:{value:new T.Vector3(0,0,0)},fogSunD:{value:new T.Vector3(0,1,0)},fogSunC:{value:new T.Color(0,0,0)},fogHg:{value:new T.Vector3(.0032,0,110)}};
{const SC=T.ShaderChunk;{const o='getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;';if(SC.lights_fragment_begin.includes(o))SC.lights_fragment_begin=SC.lights_fragment_begin.replace(o,'mix( 1.0, '+o.replace(' : 1.0;','')+', smoothstep( .5, .36, max( abs( vDirectionalShadowCoord[ i ].x - .5 ), abs( vDirectionalShadowCoord[ i ].y - .5 ) ) ) * smoothstep( 1.0, .8, vDirectionalShadowCoord[ i ].z ) ) : 1.0;')}
 SC.fog_pars_vertex='#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogV;\n#endif';
 SC.fog_vertex='#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogV=mvPosition.xyz;\n#endif';
 SC.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;varying float vFogDepth;varying vec3 vFogV;uniform vec3 uCl;\nfloat clH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float clN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(clH(i),clH(i+vec2(1,0)),f.x),mix(clH(i+vec2(0,1)),clH(i+vec2(1,1)),f.x),f.y);}\nfloat cloudSh(){if(uCl.y<.01)return 1.;vec3 wp=cameraPosition+vFogV*mat3(viewMatrix);vec2 q=wp.xz*.011+vec2(uCl.x*.03,uCl.x*.012);float n=clN(q)*.62+clN(q*2.3+7.1)*.38;return 1.-uCl.y*smoothstep(.52,.68,n);}\n#ifdef FOG_EXP2\nuniform float fogDensity;uniform vec3 fogSunD;uniform vec3 fogSunC;uniform vec3 fogHg;\n#else\nuniform float fogNear;uniform float fogFar;\n#endif\n#endif';
 SC.fog_fragment=`#ifdef USE_FOG
#ifdef FOG_EXP2
 {float fd=length(vFogV);vec3 wd=normalize(vFogV*mat3(viewMatrix));float k=fogHg.x*wd.y;
  float it=abs(k)<1e-5?fd:(1.-exp(clamp(-k*fd,-30.,10.)))/k;
  float od=fogDensity*exp(-fogHg.x*clamp(cameraPosition.y-fogHg.y,0.,400.))*it*smoothstep(0.,fogHg.z,fd);
  float ff=1.-exp(-od);float sd=max(dot(wd,fogSunD),0.);
  vec3 fc=fogColor+fogSunC*(pow(sd,6.)*.2+pow(sd,48.)*.7);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,ff);}
#else
 float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
#endif
#endif`;
 {const lc=T.ShaderChunk.lights_fragment_begin,k='getDirectionalLightInfo( directionalLight, directLight );';if(lc.includes(k))SC.lights_fragment_begin=lc.replace(k,k+'\n#ifdef USE_FOG\ndirectLight.color*=cloudSh();\n#endif');}
 const P=T.Material.prototype;
 Object.defineProperty(P,'onBeforeCompile',{configurable:true,get(){const u=this._obc;const f=function(sh,r){Object.assign(sh.uniforms,FOGU);if(u)u.call(this,sh,r)};f.toString=()=>u?u.toString():'';return f},set(v){this._obc=v}});}
const cam=new T.PerspectiveCamera(52,innerWidth/innerHeight,.1,6000);cam.layers.enable(1);S.add(cam);
const UP=new T.Vector3(0,1,0),PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z);
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const lerp=(a,b,k)=>a+(b-a)*k;
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const bar=$('#bar');const prog=p=>bar.style.width=p+'%';
const ANI=Math.min(R.capabilities.getMaxAnisotropy(),QL===0?4:QL===1?8:16);
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(QL===0&&Math.max(w,h)>1400?half(c):c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;return t}
/* qualité basse : grandes textures peintes à demi-taille, quatre fois moins de mémoire vidéo */
function half(c){const d=document.createElement('canvas');d.width=c.width>>1;d.height=c.height>>1;const x=d.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,d.width,d.height);return d}

/* ---------- post-processing (HDR, bloom, grade) ---------- */
const FQ=new T.Mesh(new T.PlaneGeometry(2,2)),FS=new T.Scene(),FC=new T.OrthographicCamera(-1,1,1,-1,0,1);FS.add(FQ);FQ.frustumCulled=false;
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const brightM=new T.ShaderMaterial({uniforms:{t:{value:null},th:{value:1}},vertexShader:VS,depthTest:false,
 fragmentShader:'uniform sampler2D t;uniform float th;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;if(!(c.r<1e4&&c.g<1e4&&c.b<1e4&&c.r>-1.&&c.g>-1.&&c.b>-1.))c=vec3(0.);c=min(c,vec3(40.));float l=dot(c,vec3(.2126,.7152,.0722));gl_FragColor=vec4(c*smoothstep(th,th*1.9,l),1.);}'});
const blurM=new T.ShaderMaterial({uniforms:{t:{value:null},d:{value:new T.Vector2()}},vertexShader:VS,depthTest:false,
 fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227027;c+=(texture2D(t,vUv+d*1.3846).rgb+texture2D(t,vUv-d*1.3846).rgb)*.3162162;c+=(texture2D(t,vUv+d*3.2308).rgb+texture2D(t,vUv-d*3.2308).rgb)*.0702703;gl_FragColor=vec4(c,1.);}'});
// screen-space ambient occlusion from the main depth buffer (QL>0, half resolution): contact shadows under everything on screen
const AOK=QL===2?12:QL===1?8:0,aoM=new T.ShaderMaterial({uniforms:{t:{value:null},d:{value:null},pj:{value:new T.Vector2(1,1)},nf:{value:new T.Vector2(.1,6000)},res:{value:new T.Vector2(1,1)}},vertexShader:VS,depthTest:false,
 fragmentShader:`uniform sampler2D d;uniform vec2 pj,nf,res;varying vec2 vUv;
float ld(float z){z=z*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
vec3 vp(vec2 uv){float z=ld(texture2D(d,uv).r);vec2 n=uv*2.-1.;return vec3(n.x*z/pj.x,n.y*z/pj.y,-z);}
void main(){float d0=texture2D(d,vUv).r;if(d0>.99995){gl_FragColor=vec4(1.);return;}
 vec3 P=vp(vUv);vec2 px=1./res;vec3 Px=vp(vUv+vec2(px.x,0.)),Py=vp(vUv+vec2(0.,px.y)),Pxm=vp(vUv-vec2(px.x,0.)),Pym=vp(vUv-vec2(0.,px.y));
 vec3 dx=abs(Px.z-P.z)<abs(Pxm.z-P.z)?Px-P:P-Pxm,dy=abs(Py.z-P.z)<abs(Pym.z-P.z)?Py-P:P-Pym;vec3 N=normalize(cross(dx,dy));if(dot(N,-P)<0.)N=-N;
 float z=-P.z,r=clamp(z*.05,.35,1.6),a0=fract(sin(dot(floor(vUv*res),vec2(12.9898,78.233)))*43758.5453)*6.283,occ=0.;
 for(int i=0;i<${AOK||1};i++){float t=(float(i)+.5)/${(AOK||1).toFixed(1)};float a=a0+float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*r*sqrt(t);vec2 uv=vUv+o*pj*.5/z;
  vec3 S=vp(uv),v=S-P;float l2=dot(v,v);occ+=max(dot(N,v)-.02*z*.02-.01,0.)/(l2+.05*r*r)*(1.-smoothstep(r*r,4.*r*r,l2));}
 float ao=clamp(1.-occ*r*1.6/${(AOK||1).toFixed(1)},0.,1.);ao=mix(1.,ao,1.-smoothstep(70.,160.,z));gl_FragColor=vec4(vec3(ao),1.);}`});
const finM=new T.ShaderMaterial({uniforms:{t:{value:null},b1:{value:null},b2:{value:null},gr:{value:null},ao:{value:null},aoK:{value:0},aoR:{value:new T.Vector2(1,1)},grK:{value:0},flK:{value:0},spd:{value:0},ex:{value:1},time:{value:0},night:{value:0},gold:{value:0},dayK:{value:0},res:{value:new T.Vector2(1,1)}},vertexShader:VS,depthTest:false,
 fragmentShader:`uniform sampler2D t,b1,b2,gr,ao;uniform float spd,ex,time,night,grK,flK,aoK,gold,dayK;uniform vec2 res,aoR;varying vec2 vUv;
vec3 agxC(vec3 x){vec3 x2=x*x,x4=x2*x2;return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;}
vec3 agx(vec3 v){const mat3 m=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
 const float mn=-12.47393,mx=4.026069;v=m*max(v,vec3(1e-10));v=clamp(log2(v),mn,mx);v=(v-mn)/(mx-mn);v=agxC(v);
 float lu=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.38));v=lu+1.38*(v-lu);
 const mat3 mi=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=mi*v;return clamp(pow(max(v,0.),vec3(2.2)),0.,1.);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 c=vUv-.5;float r=length(c*vec2(res.x/res.y,1.));
 vec3 col=vec3(0.);float bl=spd*.022*smoothstep(.2,.75,r);
 if(spd>.03){for(int i=0;i<8;i++){float k=float(i)/7.;col+=texture2D(t,vUv-c*k*bl).rgb;}col/=8.;}else{col=texture2D(t,vUv).rgb;}
 {vec2 px=1./res;vec3 nb=min(texture2D(t,vUv+vec2(px.x,0.)).rgb,vec3(6.))+min(texture2D(t,vUv-vec2(px.x,0.)).rgb,vec3(6.))+min(texture2D(t,vUv+vec2(0.,px.y)).rgb,vec3(6.))+min(texture2D(t,vUv-vec2(0.,px.y)).rgb,vec3(6.));col+=clamp((col-nb*.25)*.3*(1.-spd*.02),-.25*col,.25*col+.05);}
 float ca=(.001+spd*.0015)*r;col.r=texture2D(t,vUv-c*ca).r*.5+col.r*.5;col.b=texture2D(t,vUv+c*ca).b*.5+col.b*.5;
 if(aoK>0.){vec2 q=aoR;float o=texture2D(ao,vUv).r*.4+(texture2D(ao,vUv+vec2(q.x,0.)).r+texture2D(ao,vUv-vec2(q.x,0.)).r+texture2D(ao,vUv+vec2(0.,q.y)).r+texture2D(ao,vUv-vec2(0.,q.y)).r)*.15;col*=mix(1.,o,aoK);}
 col+=texture2D(b1,vUv).rgb*.19+texture2D(b2,vUv).rgb*.3;
 col+=texture2D(gr,vUv).rgb*grK*vec3(1.,.86,.66);
 vec2 g=1.-vUv,gv=(vec2(.5)-g)*.5;vec3 fl=vec3(0.);for(int i=1;i<4;i++){vec2 o=g+gv*float(i);float wg=pow(max(0.,1.-length(vec2(.5)-o)/.707),5.);fl+=texture2D(b2,o).rgb*wg*vec3(.7+.15*float(i),.8,1.1-.15*float(i));}
 float hl=smoothstep(.04,0.,abs(length((g-.5)*vec2(res.x/res.y,1.))-.32));fl+=texture2D(b2,.5+(g-.5)*.6).rgb*hl*.6;col+=fl*flK;
 if(!(col.r<1e4&&col.g<1e4&&col.b<1e4&&col.r>-1.&&col.g>-1.&&col.b>-1.))col=vec3(0.);col=aoK>=0.?agx(min(col,vec3(60.))*ex*1.42):aces(min(col,vec3(60.))*ex);
 float l=dot(col,vec3(.299,.587,.114));
 col+=mix(vec3(-.006,.004,.026),vec3(.03,.012,-.025),smoothstep(.12,.8,l))*(1.+night);
 col=pow(max(col,0.),vec3(1./2.2));
 col=mix(col,col*col*(3.-2.*col),.22+.3*gold+.16*dayK);
 // plein jour : ombres froides, lumières légèrement chaudes, couleurs plus franches
 if(dayK>0.){float l3=dot(col,vec3(.299,.587,.114));col+=dayK*mix(vec3(-.018,-.004,.022),vec3(.025,.012,-.02),smoothstep(.15,.7,l3));col=mix(vec3(l3),col,1.+.12*dayK);col=max(col-.025*dayK,0.)/(1.-.025*dayK);}
 // heure dorée : ombres bleu-sarcelle, hautes lumières orangées, noirs plus denses, saturation
 if(gold>0.){float l2=dot(col,vec3(.299,.587,.114));col+=gold*mix(vec3(-.035,-.004,.04),vec3(.065,.022,-.05),smoothstep(.12,.72,l2));col=mix(vec3(l2),col,1.+.16*gold);col=max(col-.04*gold,0.)/(1.-.04*gold);}
 col=mix(col,vec3(l),-.06);
 // étalonnage film : chroma compressée sur les teintes trop vives (feuillages, ciel), noirs denses, épaule douce des hautes lumières
 {float mxc=max(col.r,max(col.g,col.b)),mnc=min(col.r,min(col.g,col.b)),sat=(mxc-mnc)/max(mxc,1e-4),l4=dot(col,vec3(.299,.587,.114));col=mix(vec3(l4),col,1./(1.+1.1*max(sat-.42,0.)));
  col=max(col-.018,0.)/(.982);col=col/(1.+.18*max(col-.75,0.));
  col=mix(col,col*vec3(1.02,1.,.97),smoothstep(.45,.9,l4)*(1.-night));col=mix(col,col*vec3(.97,1.,1.04),(1.-smoothstep(.05,.35,l4))*(1.-night));}
 col*=1.-smoothstep(.4,1.1,r)*(.3+night*.2);
 col+=(hs(vUv*res+fract(time))-.5)*.028;
 gl_FragColor=vec4(col,1.);}`});
const grM=new T.ShaderMaterial({uniforms:{t:{value:null},sp:{value:new T.Vector2(.5,.5)}},vertexShader:VS,depthTest:false,
 fragmentShader:'uniform sampler2D t;uniform vec2 sp;varying vec2 vUv;void main(){vec2 d=(vUv-sp)/36.;vec2 uv=vUv;float w=1.;vec3 c=vec3(0.);for(int i=0;i<36;i++){c+=texture2D(t,uv).rgb*w;w*=.95;uv-=d;}gl_FragColor=vec4(c/36.,1.);}'});
const AD0={lv:0};let rtM,rtA,rtB,rtC,rtD,rtO=null;
function makeRT(){const w=Math.floor(innerWidth*DPR),h=Math.floor(innerHeight*DPR);[rtM,rtA,rtB,rtC,rtD].forEach(r=>r&&r.dispose());
 rtM=new T.WebGLRenderTarget(w,h,{type:HF,samples:R.capabilities.isWebGL2&&!MOB&&!(AD0.lv>1)?2:0});
 if(AOK&&R.capabilities.isWebGL2){rtM.depthTexture=new T.DepthTexture(w,h);rtM.depthTexture.type=T.UnsignedIntType;if(rtO)rtO.dispose();rtO=new T.WebGLRenderTarget(w>>1,h>>1,{depthBuffer:false});aoM.uniforms.res.value.set(w>>1,h>>1);finM.uniforms.aoR.value.set(1/(w>>1),1/(h>>1))}
 const o={type:HF,depthBuffer:false};rtA=new T.WebGLRenderTarget(w>>1,h>>1,o);rtB=new T.WebGLRenderTarget(w>>1,h>>1,o);rtC=new T.WebGLRenderTarget(w>>3,h>>3,o);rtD=new T.WebGLRenderTarget(w>>3,h>>3,o);
 finM.uniforms.res.value.set(w,h)}
makeRT();
const pass=(m,src,dst)=>{m.uniforms.t.value=src;FQ.material=m;R.setRenderTarget(dst);R.render(FS,FC)};
let _shF=null;const RI=window.__ri={c:0,t:0};let shF=0;
/* allègement en direct quand la machine ne suit pas : 0 rien, 1 sans occlusion ambiante, 2 sans MSAA + herbe à 65 %, 3 herbe à 35 % */
let LV=0;const FRGL=[];function setLV(v){LV=AD0.lv=AD.lv=Math.max(0,Math.min(3,v));for(const q of FRGL)q.visible=LV<1;GC.density([1,1,.65,.35][LV]);const n=LV>1||MOB||!R.capabilities.isWebGL2?0:2;if(rtM.samples!==n)makeRT()}
function render(){const sk=LV>1?3:LV>0||QL===1?2:1;R.shadowMap.autoUpdate=sk===1;if(sk>1&&shF++%sk===0)R.shadowMap.needsUpdate=true;if(!PRS){GC.run(cam);if(BLD.rdy)TC.run(cam,innerHeight*DPR)}if(VIEW===2&&!PRS&&(mirF++&1)===0){R.setRenderTarget(mirRT);R.render(S,mirCam)}R.setRenderTarget(rtM);R.render(PRS||S,cam);RI.c=R.info.render.calls;RI.t=R.info.render.triangles;
 if(LV>0)finM.uniforms.aoK.value=0;else if(rtO&&rtM.depthTexture){const c0=PRS?cam:cam;aoM.uniforms.d.value=rtM.depthTexture;aoM.uniforms.pj.value.set(c0.projectionMatrix.elements[0],c0.projectionMatrix.elements[5]);aoM.uniforms.nf.value.set(c0.near,c0.far);pass(aoM,null,rtO);finM.uniforms.ao.value=rtO.texture;finM.uniforms.aoK.value=window.__noao?0:.9}
 pass(brightM,rtM.texture,rtA);
 blurM.uniforms.d.value.set(1/rtA.width,0);pass(blurM,rtA.texture,rtB);blurM.uniforms.d.value.set(0,1/rtA.height);pass(blurM,rtB.texture,rtA);
 blurM.uniforms.d.value.set(1/rtC.width,0);pass(blurM,rtA.texture,rtC);blurM.uniforms.d.value.set(0,1/rtC.height);pass(blurM,rtC.texture,rtD);
 blurM.uniforms.d.value.set(2/rtC.width,0);pass(blurM,rtD.texture,rtC);blurM.uniforms.d.value.set(0,2/rtC.height);pass(blurM,rtC.texture,rtD);
 if(finM.uniforms.grK.value>.005){const gt=QL===2?rtB:rtC;pass(grM,rtA.texture,gt);finM.uniforms.gr.value=gt.texture}else finM.uniforms.gr.value=rtD.texture;
 finM.uniforms.b1.value=rtA.texture;finM.uniforms.b2.value=rtD.texture;pass(finM,rtM.texture,null)}

/* ---------- road & world (photo textures) ---------- */
const pts=[];
for(let i=0;i<48;i++)pts.push(V(Math.sin(i*.55)*34+Math.sin(i*.19+1)*60,Math.sin(i*.33)*4+Math.sin(i*.12)*7,-i*48));
const curve=new T.CatmullRomCurve3(pts,false,'catmullrom',.5);
const L=curve.getLength(),N=1000,SP=curve.getSpacedPoints(N);
const TG=SP.map((_,i)=>curve.getTangentAt(i/N)),SD=TG.map(t=>new T.Vector3().crossVectors(t,UP).normalize());
const PX=new Float32Array(N+1),PZ=new Float32Array(N+1);SP.forEach((p,i)=>{PX[i]=p.x;PZ[i]=p.z});
const near=(x,z)=>{let bi=0,bd=1e18;for(let i=0;i<=N;i+=2){const dx=x-PX[i],dz=z-PZ[i],q=dx*dx+dz*dz;if(q<bd){bd=q;bi=i}}return[bi,Math.sqrt(bd)]};
const nz=(x,z)=>{let a=0,f=.006,am=22;for(let o=0;o<5;o++){a+=Math.sin(x*f+o*1.7+Math.cos(z*f*.7))*Math.cos(z*f*1.13+o*2.3)*am;f*=2.03;am*=.45}return a};
const gh0=(x,z,ry,d)=>ry-.25+sm(9,80,d)*(nz(x,z)*.3+2+Math.min(d,500)*.025)+sm(200,520,d)*Math.max(0,nz(x*.5,z*.5))*1.2;
// finish: flat belvedere plaza at the end of the road, then the ground falls away into a valley
const SEu=(L-26)/L,PE=curve.getPointAt(SEu),TE=curve.getTangentAt(SEu).setY(0).normalize(),PC=PE.clone().addScaledVector(TE,12),PR=16;
const gh=(x,z,ry,d)=>{let y=gh0(x,z,ry,d);const px=x-PC.x,pz=z-PC.z,pd=Math.hypot(px,pz),al=px*TE.x+pz*TE.z,lat=Math.abs(-px*TE.z+pz*TE.x);
 for(const e of EX)if(e.flat){const dd=Math.hypot(x-e.x,z-e.z);if(dd<e.r+9)y=lerp(e.y-.2,y,sm(e.r,e.r+9,dd))}
 if(d<W+6)y=Math.min(y,ry-.06+Math.max(0,d-W-.8)*.3);// une plate-forme (pit lane, maison) ne doit jamais recouvrir la chaussée
 {const [al,lt]=tunLoc(x,z);if(al>.3&&al<TUN.len+8&&Math.abs(lt)<TUN.hw+5)y=Math.min(y,SP0.y-1.2)}
 y=lerp(PC.y-.3,y,sm(PR+1,PR+14,pd));if(al>PR+1){const k=sm(420,120,lat);y-=(sm(PR+1,PR+26,al)*22+sm(PR+26,220,al)*48)*k}return lakeY(x,z,gorgeY(x,z,y))};
const nearEnd=(x,z,r)=>Math.hypot(x-PC.x,z-PC.z)<r||inGorge(x,z,8)||EX.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+r-PR);
const W=5.2,BC=[['#d42d12','#fff'],['#f2ede2','#16151a'],['#1d5f5a','#fff'],['#f0a323','#16151a'],['#23252b','#fff']];
const lamps=[],emis=[],PLM=[];let roadM;const RFU={t:{value:null},m:{value:new T.Matrix4()},k:{value:0}};let RFL=null;
// bruit de valeur 128 × 128 lu en une seule lecture de texture (au lieu de quatre hachages par octave)
const NZT=(()=>{const n=128,d=new Uint8Array(n*n);let q=4711;for(let i=0;i<d.length;i++){q=(q*16807)%2147483647;d[i]=(q>>8)&255}const t=new T.DataTexture(d,n,n,T.RedFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return{value:t}})();
/* couleur des prairies : une seule fonction pour le sol, les brins et les touffes lointaines, pour que l'herbe se fonde dans le terrain
   (w : position, dd : distance à la route, rk : part de rocher) ; demande les uniformes uAu et uW */
const MEDGL=`uniform sampler2D uNz;float mdN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(uNz,(i+f+.5)/128.).r;}
vec2 bH2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
// bocage : cellules de Voronoï (parcelles) ; renvoie id, distance au bord
vec3 bVo(vec2 x){vec2 n=floor(x),f=fract(x),mg,mr;float md=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=bH2(n+g),r=g+o-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;}}
 md=8.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 g=mg+vec2(i,j),o=bH2(n+g),r=g+o-f;if(dot(mr-r,mr-r)>1e-5)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}
 return vec3(bH2(n+mg),md);}
vec3 medCol(vec2 w,float dd,float rk){
#ifdef MEDV
float a=mdN(w*.55);
#else
float a=mdN(w*.55)*.6+mdN(w*1.7)*.4;
#endif
float b=mdN(w*.11+7.),c=mdN(w*.035+3.),d=mdN(w*.013+19.);
 vec3 g=mix(vec3(.082,.128,.034),vec3(.128,.158,.042),d);g=mix(g,vec3(.062,.12,.036),smoothstep(.5,.8,b)*.7);g=mix(g,vec3(.2,.172,.072),smoothstep(.55,.85,c)*.55);g*=.78+.44*a;
 float za=(1.-smoothstep(uAu.x-40.,uAu.x+20.,w.y))*smoothstep(uAu.y-20.,uAu.y+40.,w.y);g=mix(g,vec3(.185,.15,.046)*(.7+.6*a),za*.5);
 // parcelles agricoles au-delà de la bande proche de la route : cultures, labours, fauche, haies sombres
 float bk=smoothstep(30.,70.,dd)*(1.-smoothstep(.2,.6,rk));if(bk>.001){vec2 wq=w/72.;wq+=.18*vec2(sin(wq.y*2.3),cos(wq.x*1.9));vec3 vo=bVo(wq);float id=vo.x,ed=vo.z*72.,an=id*6.283,rw=sin(dot(w,vec2(cos(an),sin(an)))*(1.6+id*1.4)),t=fract(id*7.31);vec3 fc;
  if(t<.28)fc=vec3(.74,.62,.3)*(.92+.08*rw);else if(t<.42)fc=vec3(.38,.27,.17)*(.85+.15*rw);else if(t<.55)fc=vec3(.6,.62,.32)*(.94+.06*rw);else if(t<.7)fc=vec3(.42,.55,.22)*(.9+.1*rw);else fc=vec3(.33,.45,.18);
  vec3 cr=mix(g,fc*(.72+.16*fract(id*13.7)),.78);cr=mix(cr,g*vec3(.86,.98,.78)*(.8+.3*a),(1.-smoothstep(.6,2.4,ed+.9*mdN(w*.21)))*.85);g=mix(g,cr,bk);}
 return g*(1.+.26*(mdN(w*.06-vec2(uW*.2,uW*.12))-.5));}`; // dernière ligne : rafales de vent qui courent sur les prés
const TX={},WU={value:0},GT=MOB?46:60,GF={uW:WU,uC:{value:new T.Vector2()}},GC=grassCuller(T,GF),TC=tinyCuller(T,S);
const windy=(mt,H,amp)=>{mt.onBeforeCompile=sh=>{sh.uniforms.uW=WU;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uW;').replace('#include <begin_vertex>',`#include <begin_vertex>
 #ifdef USE_INSTANCING
 vec2 wp=instanceMatrix[3].xz;
 #else
 vec2 wp=vec2(0.);
 #endif
 float wk=pow(clamp(transformed.y/${H.toFixed(3)},0.,1.),1.6)*${amp.toFixed(3)},ph=uW*1.7+wp.x*.06+wp.y*.045;
 transformed.x+=(sin(ph)*.7+.3*sin(ph*2.9+transformed.z*3.))*wk;transformed.z+=(cos(ph*.83)*.5+.3*sin(ph*3.3+transformed.x*3.))*wk;`)};mt.customProgramCacheKey=()=>'w'+H+'_'+amp};
const ribbon=(a,b,y,uScale)=>{const pos=[],uv=[],idx=[];let d=0;
 for(let i=0;i<=N;i++){if(i)d+=SP[i].distanceTo(SP[i-1]);const p=SP[i],s=SD[i];
  pos.push(p.x+s.x*a,p.y+y,p.z+s.z*a,p.x+s.x*b,p.y+y,p.z+s.z*b);uv.push(0,d/uScale,1,d/uScale);
  if(i<N){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
function build(){
 // asphalt (photo) + painted lines overlay + gravel shoulders
 for(const k of['asph','asphN','asphR']){TX[k].repeat.set(2,1)}
 roadM=new T.MeshStandardMaterial({map:TX.asph,normalMap:TX.asphN,roughnessMap:TX.asphR,roughness:1,normalScale:new T.Vector2(QL>0?1.6:.8,QL>0?1.6:.8),envMapIntensity:.7});
 roadM.onBeforeCompile=sh=>{sh.uniforms.uSn=DZ.uSn;sh.uniforms.uRn=DZ.uRn;sh.uniforms.rfT=RFU.t;sh.uniforms.rfM=RFU.m;sh.uniforms.rfK=RFU.k;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying float vRu,vRv;varying vec3 vRp;uniform mat4 rfM;varying vec4 vRf;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRu=uv.x;vRv=uv.y*10.;vRp=position;vRf=rfM*modelMatrix*vec4(position,1.);');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying float vRu,vRv;varying vec3 vRp;uniform vec4 uSn,uRn;float gZs,gRn,gPd,gTar=0.;uniform sampler2D rfT;uniform float rfK;varying vec4 vRf;float rh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rh(i),rh(i+vec2(1.,0.)),f.x),mix(rh(i+vec2(0.,1.)),rh(i+vec2(1.,1.)),f.x),f.y);}
float rWt(){float a=(vRu-.25)/.075,b=(vRu-.75)/.075;return exp(-a*a)+exp(-b*b);}
vec2 rh2(vec2 p){return vec2(rh(p),rh(p+19.7));}
vec3 rVo(vec2 p){vec2 i=floor(p),f=fract(p),mr=vec2(0.),mi=vec2(0.);float md=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),r=g+rh2(i+g)-f;float d=dot(r,r);if(d<md){md=d;mr=r;mi=i+g;}}md=8.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=vec2(x,y),r=g+rh2(i+g)-f;if(dot(mr-r,mr-r)>1e-5)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}return vec3(md,mi);}`)
  .replace('#include <map_fragment>',`#include <map_fragment>
  {float wt=rWt(),mc=rn(vRp.xz*.045)*.6+rn(vRp.xz*.31)*.4;
   diffuseColor.rgb*=(1.-.3*wt*(.6+.4*rn(vRp.xz*vec2(.9,.15))))*(.8+.4*mc);
   float ed=1.-smoothstep(.0,.07,min(vRu,1.-vRu));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.4,.35)*(.8+.4*rn(vRp.xz*2.)),ed*.45);
   gZs=(1.-smoothstep(uSn.x-50.,uSn.x+30.,vRp.z))*smoothstep(uSn.y-30.,uSn.y+50.,vRp.z);{float se=1.-smoothstep(.0,.2,min(vRu,1.-vRu)+(rn(vRp.xz*.6)-.5)*.09),sl=gZs*se*(.5+.5*rn(vRp.xz*.35))*(1.-.8*wt);diffuseColor.rgb*=1.-.3*gZs;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.62,.68)*(.8+.35*rn(vRp.xz*1.7)),sl*.8);}
   vec2 pc=floor(vec2(vRp.z/13.,vRu*2.));float ph=rh(pc+7.);if(ph>.8){float q=fract(vRp.z/13.);float inr=smoothstep(.1,.12,q)*(1.-smoothstep(.55,.57,q));diffuseColor.rgb*=1.-.22*inr;}
   ${QL>0?`{float W2=${(2*W).toFixed(2)},x=vRu*W2,y=vRv;
    {float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,.12)*.84;diffuseColor.rgb=(diffuseColor.rgb-l*.8)*2.2+l*.8;vec2 gq=vRp.xz*90.;float gf=1.-smoothstep(.25,.8,length(fwidth(gq))),gs=rh(floor(gq)),gv=rn(gq*.5);diffuseColor.rgb*=mix(1.,.72+.75*gv+(gs>.86?.6:0.),gf*.85);}
    float sk=floor(y/140.+rn(vec2(y*.004,3.))*.6),sA=rh(vec2(sk,4.1));vec3 tn=sA<.33?vec3(.78,.79,.82):sA<.7?vec3(1.):vec3(1.12,1.08,1.02);float jn=abs(fract(y/140.+rn(vec2(y*.004,3.))*.6)-.5)*140.;
    diffuseColor.rgb*=tn*(1.-.25*(1.-smoothstep(.02,.06,70.-jn)));
    vec2 pci=floor(vec2(y/9.,x/(W2*.5)));float pr=rh(pci+3.3);if(pr>.84){vec2 pf=fract(vec2(y/9.,x/(W2*.5)));vec2 lo=vec2(.12+.2*rh(pci+1.),.08+.25*rh(pci+2.)),hi=vec2(.6+.3*rh(pci+5.),.6+.35*rh(pci+6.));vec2 dd=min(pf-lo,hi-pf)*vec2(9.,W2*.5);float ins=min(dd.x,dd.y);if(ins>0.){diffuseColor.rgb*=pr>.93?.6:1.3;float sm_=1.-smoothstep(.0,.035,ins);gTar=max(gTar,sm_);}}
    vec2 cq=vec2(y*.85,x*1.05);cq+=vec2(rn(cq*.9),rn(cq*.9+9.))*1.1+vec2(rn(cq*3.1),rn(cq*3.1+4.))*.22;vec3 vo=rVo(cq);float cw=fwidth(vo.x)*1.1+.018,ck=(1.-smoothstep(cw*.4,cw,vo.x))*step(.45,rh(vo.yz+.5))*smoothstep(.8,.92,rn(vec2(y,x)*.035+2.)+.1*rWt())*(1.-smoothstep(.035,.1,fwidth(vo.x)));
    float lg=abs(x-W2*.5+.35*sin(y*.21)+.2*sin(y*.067));float lw=fwidth(lg)+.025;ck=max(ck,(1.-smoothstep(lw*.35,lw,lg))*smoothstep(.35,.55,rn(vec2(y*.03,1.))));
    gTar=max(gTar,ck);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.035,.04),gTar*.55);}`:''}
   gRn=(1.-smoothstep(uRn.x-40.,uRn.x+25.,vRp.z))*smoothstep(uRn.y-25.,uRn.y+40.,vRp.z);gPd=gRn*smoothstep(.5,.78,rn(vRp.xz*vec2(.16,.05))*.7+wt*.35+rn(vRp.xz*.9)*.12);diffuseColor.rgb*=(1.-.38*gRn)*(1.-.35*gPd);}`)
  .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
  roughnessFactor*=(1.-.28*rWt())*(1.-.2*gZs);roughnessFactor=max(roughnessFactor,.42);roughnessFactor=mix(roughnessFactor,.5,gTar*.85);roughnessFactor=mix(roughnessFactor,.26,gRn*.75);roughnessFactor=mix(roughnessFactor,.2,gPd);`)
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nonPerturbedNormal,gPd*.9));')
  // pluie : vrai reflet du décor (miroir rendu à basse résolution), net dans les flaques, brouillé ailleurs, fresnel rasant
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  if(rfK>0.&&gRn>.01){vec4 q=vRf;q.xy+=normal.xy*q.w*(.012+.03*(1.-gPd));vec3 rc=texture2DProj(rfT,q).rgb;float fr=pow(1.-clamp(dot(normalize(vViewPosition),nonPerturbedNormal),0.,1.),4.);totalEmissiveRadiance+=rc*rfK*gRn*(.32+.68*gPd)*(.3+.7*fr)*1.1;}`)};
 roadM.customProgramCacheKey=()=>'roadw5';
 const road=new T.Mesh(ribbon(-W,W,.04,10),roadM);road.receiveShadow=true;road.renderOrder=4;/* route, sol puis ciel dessinés après le reste : on ne calcule pas ce qui est caché */road.layers.set(1);S.add(road);
 // miroir de la route mouillée (zone de pluie seulement, QL>0) : rendu du décor inversé, échantillonné par le shader de la route
 if(QL>0&&!MOB&&Reflector){RFL=new Reflector(new T.PlaneGeometry(400,400),{textureWidth:Math.round(innerWidth*(QL===2?.45:.3)),textureHeight:Math.round(innerHeight*(QL===2?.45:.3)),clipBias:.05});RFL.rotation.x=-PI/2;RFL.material.colorWrite=false;RFL.material.depthWrite=false;RFL.renderOrder=-5;RFL.frustumCulled=false;RFL.visible=false;S.add(RFL);RFU.t.value=RFL.getRenderTarget().texture;RFU.m.value=RFL.material.uniforms.textureMatrix.value}
 const lt=tex(256,1024,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(240,236,226,.92)';x.fillRect(14,0,10,h);x.fillRect(w-24,0,10,h);x.fillRect(123,0,10,420);
  x.globalCompositeOperation='destination-out';for(let i=0;i<9000;i++){x.fillStyle=`rgba(0,0,0,${.15+Math.random()*.5})`;x.fillRect(Math.random()*w,Math.random()*h,1,1+(Math.random()<.2))}x.globalCompositeOperation='source-over'});
 lt.wrapT=T.RepeatWrapping;
 // QL>0 : peinture thermoplastique réelle — billes de verre (scintillement), usure par plaques, salissure, rétroréflexion de nuit dans le phare
 const ltM=()=>{const m=new T.MeshStandardMaterial({map:lt,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});if(QL===0)return m;
  m.roughness=.42;m.emissive=new T.Color(1,.96,.86);m.emissiveIntensity=0;emis.push([m,0,.55]);m.customProgramCacheKey=()=>'lnw1';
  m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLw;').replace('#include <project_vertex>','#include <project_vertex>\nvLw=(modelMatrix*vec4(transformed,1.)).xyz;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLw;float lH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float lN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(lH(i),lH(i+vec2(1,0)),f.x),mix(lH(i+vec2(0,1)),lH(i+1.),f.x),f.y);}')
    .replace('#include <map_fragment>','#include <map_fragment>\nfloat ln1=lN(vLw.xz*.35)*.55+lN(vLw.xz*2.3)*.3+lN(vLw.xz*11.)*.15;float pf=smoothstep(30.,3.,length(vViewPosition));diffuseColor.a*=smoothstep(.12,.3,ln1)*(1.-pf*.4*smoothstep(.45,.75,lN(vLw.xz*48.))*smoothstep(.2,.6,lN(vLw.xz*6.)));diffuseColor.rgb*=mix(vec3(.72,.68,.6),vec3(1.),smoothstep(.3,.7,lN(vLw.xz*1.1+7.)))*(.9+.1*lN(vLw.xz*40.));')
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec2 c=floor(vLw.xz*55.);float b=lH(c);float fd=smoothstep(25.,4.,length(vViewPosition));normal=normalize(normal+fd*step(.82,b)*vec3(lH(c+3.1)-.5,lH(c+7.7)-.5,0.)*1.4);}')
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=smoothstep(75.,6.,length(vViewPosition))*(.75+.5*lH(floor(vLw.xz*55.)));')};return m};
 const lines=new T.Mesh(ribbon(-W,W,.06,24),ltM());lines.receiveShadow=true;S.add(lines);
 {const r2=new T.Mesh(extRibbon(-W,W,.04,10),roadM);r2.receiveShadow=true;S.add(r2);const l2=new T.Mesh(extRibbon(-W,W,.06,24),lines.material);S.add(l2);for(const sd of[-1,1]){const qm=new T.MeshStandardMaterial({color:0x6d6a66,roughness:.95,map:TX.grav,normalMap:TX.gravN,normalScale:new T.Vector2(1.3,1.3)});TX.gravMs.push(qm);const q=new T.Mesh(extRibbon(sd<0?-TUN.hw-.3:W,sd<0?-W:TUN.hw+.3,.02,4),qm);q.receiveShadow=true;S.add(q)}}
 TX.grav.repeat.set(1,1);
 const gvT=TX.grav.clone();gvT.wrapS=gvT.wrapT=T.RepeatWrapping;gvT.repeat.set(2.7,3.3);gvT.anisotropy=ANI;gvT.needsUpdate=true;
 const GVU={t:{value:new T.DataTexture(new Uint8Array([128,128,128,255]),1,1)},k:{value:0}};GVU.t.value.needsUpdate=true;const gms=[-1,1].map(sd=>{const mt=new T.MeshStandardMaterial({map:gvT,normalMap:TX.gravN,normalScale:new T.Vector2(1.4,1.4),color:new T.Color(.62,.6,.54),roughness:1,transparent:true,depthWrite:false});if(QL===0)TX.gravMs.push(mt);
  mt.onBeforeCompile=sh=>{sh.uniforms.uSn=DZ.uSn;sh.uniforms.uGv=GVU.t;sh.uniforms.uGk=GVU.k;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying float vSu;varying vec2 vSw;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSu=uv.x;vSw=position.xz;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vSu;varying vec2 vSw;uniform vec4 uSn;uniform sampler2D uGv;uniform float uGk;float sh1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float sn1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sh1(i),sh1(i+vec2(1.,0.)),f.x),mix(sh1(i+vec2(0.,1.)),sh1(i+vec2(1.,1.)),f.x),f.y);}')
    .replace('#include <map_fragment>',`#include <map_fragment>
    {float e=${sd<0?'1.-vSu':'vSu'};float nn=sn1(vSw*.9)*.5+sn1(vSw*3.7)*.3+sn1(vSw*.2)*.4;
     diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),diffuseColor.rgb,.3)*vec3(1.05,1.,.88)*(.8+.5*nn);diffuseColor.a*=1.-smoothstep(.2,.95,e+(nn-.55)*.7);diffuseColor.rgb*=1.-.45*smoothstep(.8,1.,1.-e);
     {float gk=uGk*(1.-smoothstep(.12,.5,e+(nn-.55)*.6));vec3 gc=texture2D(uGv,vMapUv*1.6).rgb;gc=(gc-.5)*1.6+.5;gc=max(gc,0.)*vec3(1.02,.97,.88)*(.75+.35*nn)*.56;diffuseColor.rgb=mix(diffuseColor.rgb,gc,gk);diffuseColor.a=mix(diffuseColor.a,1.,gk);}
     float zs=(1.-smoothstep(uSn.x-50.,uSn.x+30.,vSw.y))*smoothstep(uSn.y-30.,uSn.y+50.,vSw.y);if(zs>.001){// neige repoussée par le chasse-neige : bourrelet sale côté route, neige propre vers l'extérieur
      vec3 sl=mix(vec3(.4,.38,.36)*(.7+.5*nn),vec3(.82,.86,.93)*(.92+.1*nn),smoothstep(.15,.75,e+(nn-.5)*.5));sl=mix(sl,vec3(.22,.21,.2),(1.-smoothstep(.0,.18,e))*smoothstep(.4,.7,nn)*.7);diffuseColor.rgb=mix(diffuseColor.rgb,sl,zs);diffuseColor.a=mix(diffuseColor.a,1.,zs);}}`)};
  mt.customProgramCacheKey=()=>'shds'+sd;return mt});
 // QL>0 : gravier photo Poly Haven « gravel » (CC0), grain fin et net
 if(QL>0){const ld=new T.TextureLoader(),sw=(t,cs)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2.4,3);t.anisotropy=ANI;if(cs)t.colorSpace=T.SRGBColorSpace};
  ld.load('assets/ph/gravel_diff.webp',t=>{sw(t,1);for(const m of gms){m.map=t;m.color.setRGB(1.05,1.,.92);m.needsUpdate=true}});ld.load('assets/ph/gravel_nor_gl.webp',t=>{sw(t);for(const m of gms){m.normalMap=t;m.normalScale.set(1.2,1.2);m.needsUpdate=true}});ld.load('assets/ph/gravel_floor_02_diff.webp',t=>{sw(t,1);GVU.t.value=t;GVU.k.value=1})}
 for(const sd of[-1,1]){const g=new T.Mesh(ribbon(sd<0?-W-3.2:W,sd<0?-W:W+3.2,.02,4),gms[(sd+1)/2]);g.renderOrder=1;g.receiveShadow=true;S.add(g)}
 // terrain with blended photo grass / rock
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;SP.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z)});
 const pad=700,gg=new T.PlaneGeometry(x1-x0+pad*2,z1-z0+pad*2,200,380);gg.rotateX(-PI/2);gg.translate((x0+x1)/2,0,(z0+z1)/2);
 const ga=gg.attributes.position,DD=new Float32Array(ga.count),uvA=gg.attributes.uv;
 for(let i=0;i<ga.count;i++){const X=ga.getX(i),Z=ga.getZ(i),[n,dd]=near(X,Z);ga.setY(i,gh(X,Z,SP[n].y,dd));DD[i]=dd;uvA.setXY(i,X/7,Z/7)}
 gg.computeVertexNormals();
 const nm=gg.attributes.normal,rk=new Float32Array(ga.count),col=new Float32Array(ga.count*3),c=new T.Color();
 for(let i=0;i<ga.count;i++){const ny=nm.getY(i);rk[i]=Math.min(1,sm(.93,.78,ny)+sm(5,2,DD[i]-W)*.0);
  const dirt=sm(9,6.5,DD[i]);c.setRGB(1,1,1).lerp(new T.Color(.62,.6,.48),dirt*.2);col.set([c.r,c.g,c.b],i*3)}
 gg.setAttribute('rk',new T.BufferAttribute(rk,1));gg.setAttribute('dd',new T.BufferAttribute(DD,1));gg.setAttribute('color',new T.BufferAttribute(col,3));
 TX.grass.repeat.set(1,1);
 const tm=new T.MeshStandardMaterial({map:TX.grass,normalMap:TX.grassN,vertexColors:true,roughness:.95,envMapIntensity:1.1,normalScale:new T.Vector2(1.2,1.2)});if(QL>0)new T.TextureLoader().load('assets/ph/grass_ground_diff.webp',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;t.repeat.set(2.2,2.2);tm.map=t;tm.needsUpdate=true});
 tm.onBeforeCompile=sh=>{sh.uniforms.rockMap={value:TX.rock};sh.uniforms.uW=WU;sh.uniforms.uNz=NZT;Object.assign(sh.uniforms,DZ);sh.uniforms.uGc={value:new T.Vector4(GBR.x,GBR.z,GA_.x,GA_.z)};sh.uniforms.uGs={value:new T.Vector2(GS_.x,GS_.z)};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float rk,dd;varying float vRk,vDd;varying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRk=rk;vDd=dd;vWp=(modelMatrix*vec4(position,1.)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D rockMap;uniform vec4 uSn,uAu,uGc;uniform vec2 uGs;varying float vRk,vDd;varying vec3 vWp;float gSn;\nuniform float uW;\n'+MEDGL+'')
   .replace('#include <map_fragment>',`{vec2 gd=vWp.xz-uGc.xy;if(abs(dot(gd,uGc.zw))<41.&&abs(dot(gd,uGs))<950.)discard;}
    float vdT=length(vViewPosition);vec4 g1=texture2D(map,vMapUv);vec4 g2=texture2D(map,vMapUv*.21+.31);vec4 sampledDiffuseColor=mix(g1,g2,mix(.4,.85,smoothstep(12.,55.,vdT)));
    // grain de la photo ramené à une moyenne de 1, posé sur la couleur commune des prairies ; plus sombre au pied des brins proches
    {vec3 tm_=texture2D(map,vMapUv,9.).rgb;const vec3 lw=vec3(.3,.59,.11);float lm=dot(tm_,lw),dt=dot(sampledDiffuseColor.rgb,lw)/lm;vec3 ch=sampledDiffuseColor.rgb/max(tm_,vec3(.01));
     sampledDiffuseColor.rgb=medCol(vWp.xz,vDd,vRk)*mix(vec3(clamp(dt,.25,2.)),clamp(ch,.25,2.),.35)*mix(.6,1.,smoothstep(8.,42.,vdT));}
    vec4 rc=texture2D(rockMap,vWp.xz/9.);sampledDiffuseColor=mix(sampledDiffuseColor,rc,smoothstep(.15,.65,vRk));
    diffuseColor*=sampledDiffuseColor;
    float nzs=sin(vWp.x*.07+sin(vWp.z*.05)*2.)*cos(vWp.z*.06)*4.;float zs=(1.-smoothstep(uSn.x-50.,uSn.x+30.,vWp.z))*smoothstep(uSn.y-30.,uSn.y+50.,vWp.z);
    float sn=max(zs*.95,smoothstep(30.,40.,vWp.y+nzs))*(1.-smoothstep(.3,.85,vRk)*.65);gSn=sn;{float sw=sin(vWp.x*.9+sin(vWp.z*.7)*1.5)*sin(vWp.z*.8+cos(vWp.x*.6)*1.3);vec3 snc=vec3(.86,.9,.98)*(.93+.07*sw+.04*sin(vWp.x*.21)*sin(vWp.z*.19));${QL>0?`{float dn=snN(vWp.xz*.7)*.6+snN(vWp.xz*2.3)*.4,dr=1.-smoothstep(${(W+3).toFixed(1)},${(W+15).toFixed(1)},vDd+(dn-.5)*4.);snc=mix(snc,vec3(.52,.5,.47)*(.75+.4*dn),dr*.7);snc=mix(snc,vec3(.3,.29,.27),dr*dr*smoothstep(.55,.8,dn)*.6);}`:''}diffuseColor.rgb=mix(diffuseColor.rgb,snc,sn);}
`)
   .replace('float gSn;','float gSn;float snN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 k=vec2(127.1,311.7);return mix(mix(fract(sin(dot(i,k))*43758.5),fract(sin(dot(i+vec2(1.,0.),k))*43758.5),f.x),mix(fract(sin(dot(i+vec2(0.,1.),k))*43758.5),fract(sin(dot(i+1.,k))*43758.5),f.x),f.y);}\nfloat snH(vec2 p){vec2 d=vec2(.8,.6);float w=snN(p*.09)*3.;vec2 q=vec2(dot(p,d)+w,dot(p,vec2(-d.y,d.x)));float m=smoothstep(.3,.8,snN(p*.05+9.));float r=snN(vec2(q.x*.85,q.y*.2))*.6+snN(vec2(q.x*1.9+4.,q.y*.45+2.))*.4;vec2 o=vec2(.54*p.x-.84*p.y,.84*p.x+.54*p.y);return .03*m*r*r+.014*snN(o*.8+snN(p*.31)*2.)+.012*snN(o*2.7)+.5*snN(o*.045)+.16*snN(o*.13+5.);}')
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    // neige : ondulations sculptées par le vent, bosses, creux bleutés, rugosité de neige poudreuse
    if(gSn>.01){vec2 p=vWp.xz;float e=.12,h0=snH(p),hx=snH(p+vec2(e,0.)),hz=snH(p+vec2(0.,e));float kS=3.4*(1.-.8*smoothstep(8.,50.,length(vViewPosition)));vec3 nW=normalize(vec3(-(hx-h0)/e*kS,1.,-(hz-h0)/e*kS));
     vec3 nV=normalize((viewMatrix*vec4(nW,0.)).xyz),uV=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);normal=normalize(mix(normal,nonPerturbedNormal,gSn)+gSn*(nV-uV));
     float hol=smoothstep(.34,.12,h0);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.78,.86,1.05),gSn*hol*.9);roughnessFactor=mix(roughnessFactor,.68,gSn);}`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    if(gSn>.01){float gh_=fract(sin(dot(floor(vWp.xz*60.),vec2(127.1,311.7)))*43758.5453);float spk=step(.993,gh_)*(.4+.6*fract(gh_*91.7+dot(vViewPosition,vec3(.9,1.3,.7))*.6))*(1.-smoothstep(6.,34.,length(vViewPosition)));totalEmissiveRadiance+=gSn*(vec3(.03,.05,.1)*.8+spk*vec3(1.1,1.15,1.3));}`)};
 const ground=new T.Mesh(gg,tm);ground.renderOrder=5;ground.receiveShadow=true;S.add(ground);
 const m=new T.Matrix4(),q=new T.Quaternion(),sc=new T.Vector3(),v=new T.Vector3();
 const place=(min,span,pw,clear)=>{for(let t=0;t<40;t++){const i=(rnd()*N)|0,side=rnd()<.5?-1:1,off=min+Math.pow(rnd(),pw)*span;v.copy(SP[i]).addScaledVector(SD[i],side*off);const [n,dd]=near(v.x,v.z);if(dd<clear||nearEnd(v.x,v.z,PR+4))continue;v.y=gh(v.x,v.z,SP[n].y,dd);return true}return false};
 // conifères poussés aiguille par aiguille (épicéa, jeune épicéa, sapin, pin sylvestre ; outils bake/ft.html), 8 angles avec normales
 const groves=[];for(let g=0;g<80;g++){const i=(rnd()*N)|0,sd=rnd()<.5?-1:1;groves.push([i,sd,W+9+rnd()*110])}
 {const NT=MOB?900:1700,DN=MOB?260:620,HV=new T.Vector4(19.304,14.336,11.723,11.035),ip=new Float32Array((NT+DN)*4),iv=new Float32Array((NT+DN)*3);let k=0;
  for(let j=0;j<NT*3&&k<NT;j++){const [gi,sd,go]=groves[j%groves.length];const i=Math.min(N,Math.max(0,gi+((rnd()-.5)*30|0))),off=go+(rnd()-.5)*32;
   v.copy(SP[i]).addScaledVector(SD[i],sd*off);const [n,dd]=near(v.x,v.z);if(dd<W+7||nearEnd(v.x,v.z,PR+12))continue;v.y=gh(v.x,v.z,SP[n].y,dd)-.12;
   const row=rnd()<.7?(rnd()<.55?0:1):(rnd()<.72?2:3),s=row<2?.62+rnd()*.42:1.5+rnd()*1.1;
   ip.set([v.x,v.y,v.z,s],k*4);iv.set([rnd()*6.283,row,.82+rnd()*.3],k*3);k++}
  // forêt de sapins sur la montagne du départ : bosquets sur les pentes douces, lisière en altitude, rien au-dessus du portail ni sur les falaises
  {const K=k+DN;for(let t=0;t<DN*14&&k<K;t++){const a0=rnd()*6.283,r0=Math.sqrt(rnd())*DR*.9,al=DCa+Math.cos(a0)*r0,lt=Math.sin(a0)*r0;if(al<6&&Math.abs(lt)<TUN.hw+14)continue;
    const h=domeH(al,lt);if(h<1.5||h>46+nz(al*.05,lt*.05)*10)continue;const sl=Math.hypot(domeH(al+1.5,lt)-domeH(al-1.5,lt),domeH(al,lt+1.5)-domeH(al,lt-1.5))/3;if(sl>.95)continue;
    const grp=nz(al*.045+3,lt*.045)+.25*nz(al*.2,lt*.2);if(grp<-.05+sl*.35)continue;v.copy(SP0).addScaledVector(TG0,-al).addScaledVector(SD0,lt);v.y=SP0.y+h-.35;
    const row=rnd()<.75?(rnd()<.6?0:1):(rnd()<.85?2:3),s=(row<2?.62+rnd()*.42:1.4+rnd()*1.1)*(1-.35*sm(25,46,h));ip.set([v.x,v.y,v.z,s],k*4);iv.set([rnd()*6.283,row,.78+rnd()*.3],k*3);k++}}
  const g=new T.InstancedBufferGeometry();const pg=new T.PlaneGeometry(1,1);pg.translate(0,.5,0);g.index=pg.index;g.setAttribute('position',pg.attributes.position);g.setAttribute('uv',pg.attributes.uv);g.setAttribute('normal',pg.attributes.normal);
  g.setAttribute('ip',new T.InstancedBufferAttribute(ip,4));g.setAttribute('iv',new T.InstancedBufferAttribute(iv,3));g.instanceCount=k;
  // sous-bois : arbustes Poly Haven (searsia_lucida, rangée 4 de l'atlas des feuillus) au pied et en lisière des sapins
  if(QL>0){const SB=[];for(let j=0;j<k;j++){if(rnd()>(MOB?.35:.7))continue;const n=2+(rnd()*2|0);for(let q=0;q<n;q++){const a=rnd()*6.283,r=1.2+rnd()*5,x=ip[j*4]+Math.cos(a)*r,z=ip[j*4+2]+Math.sin(a)*r;SB.push(x,ip[j*4+1]-.08,z,-(1+rnd()*.9))}}if(SB.length)S.add(broadImp(SB,null))}
  const mt=new T.MeshStandardMaterial({map:TX.imp,roughness:.95,envMapIntensity:QL>0?.22:.55,side:T.DoubleSide});
  mt.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uHv:{value:HV},nMap:{value:TX.impN},uW:WU},DZ);if(QL>0)sh.uniforms.lfT={value:leafTile('fir')};
   sh.vertexShader=sh.vertexShader.replace('#include <shadowmap_vertex>','#include <shadowmap_vertex>\n#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0\nvDirectionalShadowCoord[0].z-=.0046*Hs*.3*(1.-position.y*.7);\n#endif').replace('#include <common>','#include <common>\nattribute vec4 ip;attribute vec3 iv;uniform vec4 uHv,uSn;uniform float uW;varying float vFr,vRow,vYaw,vTn,vSn,vHs;varying vec2 vQ,vDd;')
    .replace('#include <beginnormal_vertex>','vec2 tc=cameraPosition.xz-ip.xz;float tl=max(length(tc),1e-3);vec2 dd=tc/tl;vec3 objectNormal=vec3(dd.x,0.,dd.y);')
    .replace('#include <begin_vertex>',`vec4 sel=vec4(equal(vec4(iv.y),vec4(0.,1.,2.,3.)));float Hs=dot(sel,uHv)*ip.w;
 vec3 rg=vec3(dd.y,0.,-dd.x);vec3 transformed=ip.xyz+rg*(position.x*Hs*.5)+vec3(0.,position.y*Hs,0.);
 float sw=position.y*position.y*.012*Hs;transformed.x+=sin(uW*1.1+ip.x*.05)*sw;transformed.z+=cos(uW*.9+ip.z*.05)*sw*.7;
 vDd=dd;vHs=Hs;vFr=mod((atan(dd.x,dd.y)-iv.x)/6.2831853*8.+16.,8.);vSn=(1.-smoothstep(uSn.x-50.,uSn.x+30.,ip.z))*smoothstep(uSn.y-30.,uSn.y+50.,ip.z);vRow=iv.y;vYaw=iv.x;vTn=iv.z;vQ=uv;`);
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D nMap,lfT;varying float vFr,vRow,vYaw,vTn,vSn,vHs;varying vec2 vQ,vDd;float vRim=0.,vSup=0.;float sH2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float sN2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sH2(i),sH2(i+vec2(1.,0.)),f.x),mix(sH2(i+vec2(0.,1.)),sH2(i+1.),f.x),f.y);}')
    .replace('#include <map_fragment>',`float f0=floor(vFr),ft=fract(vFr);float hz=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
 float fA=mod(f0+(ft>.5?1.:0.),8.);vec2 iuv=vec2((fA+clamp(vQ.x,.004,.996))/8.,(3.-vRow+clamp(vQ.y,.002,.998))/4.);
 vec4 sc=texture2D(map,iuv);${QL>0?LEAFN('vec2(vHs*.5,vHs)','1.3','smoothstep(-.02,.03,sb.g-sb.r)'):''}${QL===2?`
#ifdef FRG
if(sc.a<.05||sc.a>=.5)discard;diffuseColor.a=smoothstep(.03,.5,sc.a);
#else
if(sc.a<.5)discard;
#endif
`:QL?'if(sc.a<.22)discard;diffuseColor.a=smoothstep(.22,.6,sc.a);':'if(sc.a<.42)discard;'}vRim=1.-smoothstep(.22,.75,sc.a);diffuseColor.rgb*=sc.rgb*vTn*mix(vec3(.41,.485,.36),vec3(.53,.55,.33),fract(vYaw*7.31)*.8)*mix(.58,1.,smoothstep(.0,.55,vQ.y))*(.82+.18*smoothstep(.0,.35,abs(vQ.x-.5)));`)
    .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
 {vec3 tn=texture2D(nMap,iuv).xyz*2.-1.;float cy=cos(vYaw),sy=sin(vYaw);vec3 nw=normalize(vec3(tn.x*cy+tn.z*sy,tn.y,-tn.x*sy+tn.z*cy)+vec3(0.,.25,0.));${QL>0?'{float cx=clamp((vQ.x-.5)*4./(1.25-vQ.y),-1.,1.);vec3 cn=normalize(vec3(vDd.y,0.,-vDd.x)*cx+vec3(vDd.x,0.,vDd.y)*sqrt(1.-cx*cx*.95)+vec3(0.,.35,0.));nw=normalize(mix(nw,cn,.45)+(vec3(vDd.y,0.,-vDd.x)*(ld.g-.5)+vec3(0.,ld.b-.5,0.))*1.4*lk);diffuseColor.rgb*=1.9*(.55+.6*smoothstep(-.35,.7,tn.y))*mix(.72,1.12,abs(cx));}':''}normal=normalize((viewMatrix*vec4(nw,0.)).xyz);
  float sbr=sN2(vQ*vec2(17.,31.)+vYaw*9.)*.65+sN2(vQ*vec2(43.,71.)+vYaw*5.)*.35;float sup=smoothstep(.06,.44,tn.y*.75+nw.y*.25+(sbr-.5)*.7+(vQ.y-.4)*.12)*.85;vSup=vSn*sup;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.87,.98),vSn*sup*.92);}`).replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+(QL>0?'reflectedLight.indirectDiffuse*=mix(vec3(.72,.86,.62),vec3(1.),vSn);reflectedLight.indirectSpecular*=.5;\n#if NUM_DIR_LIGHTS>0\n{vec3 vv=normalize(vViewPosition);float tr=pow(max(dot(-vv,directionalLights[0].direction),0.),3.)*.8+.2;reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.9,1.05,.55)*directionalLights[0].color*tr*.3*(1.-vSn);float bl=pow(max(dot(-vv,directionalLights[0].direction),0.),2.);reflectedLight.indirectDiffuse+=diffuseColor.rgb*(vec3(.1,.12,.14)+vec3(1.,.95,.7)*directionalLights[0].color*bl*(.25+.9*vRim)*(1.-.88*vSup));reflectedLight.indirectDiffuse+=vec3(.16,.19,.26)*vSup;}\n#endif':''))};
  mt.customProgramCacheKey=()=>'imp8';if(QL===1)mt.alphaToCoverage=true;
  const dm=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:TX.imp,alphaTest:.5,side:T.DoubleSide});
  dm.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uHv:{value:HV},uW:WU});
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 ip;attribute vec3 iv;uniform vec4 uHv;uniform float uW;varying float vFr,vRow;varying vec2 vQ;')
    .replace('#include <begin_vertex>',`vec2 tc=cameraPosition.xz-ip.xz;float tl=max(length(tc),1e-3);vec2 dd=tc/tl;
 vec4 sel=vec4(equal(vec4(iv.y),vec4(0.,1.,2.,3.)));float Hs=dot(sel,uHv)*ip.w;
 vec3 rg=vec3(dd.y,0.,-dd.x);vec3 transformed=ip.xyz+rg*(position.x*Hs*.5)+vec3(0.,position.y*Hs,0.);
 vFr=mod((atan(dd.x,dd.y)-iv.x)/6.2831853*8.+16.,8.);vRow=iv.y;vQ=uv;`).replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vFr,vRow;varying vec2 vQ;')
    .replace('#include <map_fragment>',`float fA=mod(floor(vFr)+(fract(vFr)>.5?1.:0.),8.);vec2 iuv=vec2((fA+clamp(vQ.x,.004,.996))/8.,(3.-vRow+clamp(vQ.y,.002,.998))/4.);if(texture2D(map,iuv).a<.5)discard;`)};
  dm.customProgramCacheKey=()=>'impd1';
  const tm=new T.Mesh(g,mt);tm.customDepthMaterial=dm;tm.frustumCulled=false;tm.receiveShadow=true;tm.castShadow=true;impFringe(tm,mt,'imp8');S.add(tm)}
 // photo-scanned plants (grass, flowers, ferns) and mossy rocks, all swaying in the wind
 const meshesOf=(g,re)=>{const a=[];if(g)g.traverse(o=>{if(o.isMesh&&(!re||re.test(o.name)))a.push(o)});return a};
 const prep=mt=>{if(mt.userData.ok)return;mt.userData.ok=1;mt.alphaTest=.5;mt.transparent=false;mt.side=T.DoubleSide;mt.envMapIntensity=.5};
 const scatter=(list,cnt,pos,s0,s1,{wind=0,H=1,shadow=false,dy=0,snow=false}={})=>list.forEach(o=>{prep(o.material);if(wind&&!o.material.userData.w){o.material.userData.w=1;windy(o.material,H,wind)}
  if(snow&&!o.material.userData.sn){o.material.userData.sn=1;const mt=o.material;mt.onBeforeCompile=sh=>{Object.assign(sh.uniforms,DZ);   // snow caps on the photoscanned rocks inside the snow zone
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSw;varying float vSny;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSw=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;vSny=normalize(mat3(modelMatrix*instanceMatrix)*normal).y;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uSn;varying vec3 vSw;varying float vSny;').replace('#include <color_fragment>',`#include <color_fragment>
 {float zs=(1.-smoothstep(uSn.x-50.,uSn.x+30.,vSw.z))*smoothstep(uSn.y-30.,uSn.y+50.,vSw.z);float cap=smoothstep(.05,.45,vSny+.18*sin(vSw.x*7.3)*sin(vSw.z*6.1));diffuseColor.rgb=mix(diffuseColor.rgb*mix(1.,.75,zs),vec3(.86,.9,.98),zs*cap*.96);}`)};mt.customProgramCacheKey=()=>'rksn1';mt.needsUpdate=true}
  const im=new T.InstancedMesh(o.geometry,o.material,cnt);let n=0;
  for(let j=0;j<cnt;j++){if(!pos())continue;const s=s0+rnd()*(s1-s0);sc.set(s,s*(.8+rnd()*.45),s);q.setFromAxisAngle(UP,rnd()*6);v.y+=dy*s;m.compose(v,q,sc);im.setMatrixAt(n++,m)}
  im.count=n;im.receiveShadow=true;im.castShadow=shadow;S.add(im)});
 const edge=()=>place(W+1.9,30,1.6,W+1.7);
 const grove=()=>{for(let t=0;t<20;t++){const [gi,sd,go]=groves[(rnd()*groves.length)|0];const i=Math.min(N,Math.max(0,gi+((rnd()-.5)*30|0)));v.copy(SP[i]).addScaledVector(SD[i],sd*(go+(rnd()-.5)*34));const [n,dd]=near(v.x,v.z);if(dd<W+3||nearEnd(v.x,v.z,PR+6))continue;v.y=gh(v.x,v.z,SP[n].y,dd);return true}return false};
 // dense grass field: GPU-wrapped tile that follows the camera, glued to the terrain via a height/distance texture
 {const GW=256,GHt=1024,gx0=x0-75,gz0=z0-75,cx=(x1-x0+150)/(GW-1),cz=(z1-z0+150)/(GHt-1),dat=new Float32Array(GW*GHt*4);
  for(let i=0;i<GW*GHt;i++)dat[i*4+1]=999;
  for(let i=0;i<=N;i++){const p=SP[i],ix0=Math.max(0,Math.floor((p.x-62-gx0)/cx)),ix1=Math.min(GW-1,Math.ceil((p.x+62-gx0)/cx)),iz0=Math.max(0,Math.floor((p.z-62-gz0)/cz)),iz1=Math.min(GHt-1,Math.ceil((p.z+62-gz0)/cz));
   for(let iz=iz0;iz<=iz1;iz++){const dz=gz0+iz*cz-p.z;for(let ix=ix0;ix<=ix1;ix++){const dx=gx0+ix*cx-p.x,d=Math.sqrt(dx*dx+dz*dz),k=(iz*GW+ix)*4+1;if(d<dat[k])dat[k]=d}}}
  {const r0=PR+40;for(let iz=0;iz<GHt;iz++){const z=gz0+iz*cz;if(Math.abs(z-PC.z)>r0)continue;for(let ix=0;ix<GW;ix++){const x=gx0+ix*cx,h=Math.hypot(x-PC.x,z-PC.z);if(h>r0)continue;const k=(iz*GW+ix)*4+1;dat[k]=Math.min(dat[k],Math.max(0,W+(h-PR-1.2)))}}
   for(const e of EX){const r1=e.flat?e.r-2:e.r+2;for(let iz=0;iz<GHt;iz++){const z=gz0+iz*cz;if(Math.abs(z-e.z)>r1)continue;for(let ix=0;ix<GW;ix++){const x=gx0+ix*cx,h=Math.hypot(x-e.x,z-e.z);if(h>r1)continue;if(!e.flat){const [al,lt]=tunLoc(x,z);if(domeH(al,lt)<9)continue}const k=(iz*GW+ix)*4+1;dat[k]=Math.min(dat[k],e.flat?Math.max(0,W+(h-r1)):0)}}}}
  decoGrass(dat,GW,GHt,gx0,gz0,cx,cz);
  const gw=200,gzS=380,TW=x1-x0+pad*2,TZ=z1-z0+pad*2,tx0=(x0+x1)/2-TW/2,tz0=(z0+z1)/2-TZ/2,sx=TW/gw,sz=TZ/gzS;
  const hAt=(X,Z)=>{const fx=(X-tx0)/sx,fz=(Z-tz0)/sz,ix=Math.min(gw-1,Math.max(0,Math.floor(fx))),iz=Math.min(gzS-1,Math.max(0,Math.floor(fz))),u=fx-ix,w=fz-iz,R=gw+1;
   const ha=ga.getY(iz*R+ix),hb=ga.getY((iz+1)*R+ix),hc=ga.getY((iz+1)*R+ix+1),hd=ga.getY(iz*R+ix+1);return u+w<=1?ha+(hd-ha)*u+(hb-ha)*w:hc+(hb-hc)*(1-u)+(hd-hc)*(1-w)};
  for(let iz=0;iz<GHt;iz++)for(let ix=0;ix<GW;ix++){const k=(iz*GW+ix)*4;dat[k]=hAt(gx0+ix*cx,gz0+iz*cz)}
  const ht=new T.DataTexture(dat,GW,GHt,T.RGBAFormat,T.FloatType);ht.minFilter=ht.magFilter=T.NearestFilter;ht.needsUpdate=true;
  Object.assign(GF,{uHT:{value:ht},uO:{value:new T.Vector2(gx0,gz0)},uCs:{value:new T.Vector2(cx,cz)},uSz:{value:new T.Vector2(GW,GHt)}})}
 const field=(list,total,s0,s1,amp,dmin,gt=GT,ck='')=>{list=list.filter(o=>o.geometry.attributes.position.count<1100);if(!list.length)return;
  // densité selon la qualité ; en dessous de « haute », seules les touffes les plus légères
  if(QL<2){const lt=list.filter(o=>o.geometry.attributes.position.count<520);if(lt.length)list=lt}const cnt=Math.round(total*(MOB?(QL===0?.6:1):QL===1?.3:.42)/list.length);
  list.forEach(o=>{const g=new T.InstancedBufferGeometry();g.index=o.geometry.index;for(const a of['position','normal','uv'])g.setAttribute(a,o.geometry.attributes[a]);g.instanceCount=cnt;
   o.geometry.computeBoundingBox();const H=Math.max(.05,o.geometry.boundingBox.max.y);
   const a=new Float32Array(cnt*4);for(let j=0;j<cnt;j++)a.set([(rnd()-.5)*gt,(rnd()-.5)*gt,rnd()*6.283,s0+rnd()*(s1-s0)],j*4);const bs_=o.geometry.boundingBox.getBoundingSphere(new T.Sphere());GC.add(g,a,{gt,r:bs_.center.length()+bs_.radius+amp*1.4,r1:gt*.49,keep:ck.startsWith('fl')?(a,j)=>{const f=a[j*4+2]*7.31;return f-Math.floor(f)>=.449}:null,mask:ck.startsWith('fl')?(x,z)=>vnF(x*.07+ +ck.slice(2),z*.07+ +ck.slice(2))*.7+vnF(x*.29,z*.29)*.3>.598:null});
   const mt=o.material.clone();prep(mt);mt.normalMap=null;mt.envMapIntensity=1.2;mt.alphaTest=.38;mt.alphaToCoverage=!MOB&&QL===2;mt.color.setRGB(1.04,1.2,.8);if(ck.startsWith('fl'))mt.color.setRGB(1.,.92,.95);mt.onBeforeCompile=sh=>{Object.assign(sh.uniforms,GF,DZ,{uNz:NZT,gfH:{value:H},gfF:{value:ck.startsWith('fl')?+ck.slice(2):0}});sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vGy,vGh;varying vec3 vMc;').replace('#include <normal_fragment_begin>','float faceDirection=1.0;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(.38,1.,smoothstep(0.,.4,vGy))*mix(vec3(.8,.98,.76),vec3(1.15,1.05,.78),vGh);'+(ck.startsWith('f')?'':'diffuseColor.rgb=mix(diffuseColor.rgb,vMc*mix(.42,1.55,vGy)*mix(.78,1.24,vGh),.72);'));
    sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 ofs;varying float vGy,vGh;varying vec3 vMc;uniform vec4 uAu;uniform float uW;
#define MEDV
${MEDGL}
float vnH(vec2 i){float n=mod(i.x*37.+i.y*57.,289.);return mod((n*34.+1.)*n,289.)/289.;}float vnF(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vnH(i),vnH(i+vec2(1.,0.)),f.x),mix(vnH(i+vec2(0.,1.)),vnH(i+1.),f.x),f.y);}
uniform vec2 uC,uO,uCs,uSz;uniform sampler2D uHT;uniform float gfH,gfF;
vec2 hs(vec2 w){vec2 g=(w-uO)/uCs,i=floor(g),f=g-i,t=(i+.5)/uSz,d=1./uSz;vec2 a=texture2D(uHT,t).rg,b=texture2D(uHT,t+vec2(d.x,0.)).rg,c=texture2D(uHT,t+vec2(0.,d.y)).rg,e=texture2D(uHT,t+d).rg;return mix(mix(a,b,f.x),mix(c,e,f.x),f.y);}`)
     .replace('#include <beginnormal_vertex>','vGy=clamp(position.y/gfH,0.,1.);vGh=fract(sin(ofs.z*91.7+ofs.w*13.1)*437.5);float cr=cos(ofs.z),sr=sin(ofs.z);mat2 rot2=mat2(cr,-sr,sr,cr);vec3 objectNormal=normalize(vec3(normal.x*.35,1.,normal.z*.35));')
     .replace('#include <begin_vertex>',`vec2 wq=uC+mod(ofs.xy-uC+${(gt/2).toFixed(1)},${gt.toFixed(1)})-${(gt/2).toFixed(1)};vec2 hd=hs(wq);float dc=length(wq-uC);${ck.startsWith('f')?'vMc=vec3(0.);':'vMc=medCol(wq,hd.y,0.);'}
 float kk=ofs.w*smoothstep(${dmin.toFixed(2)},${(dmin+1.4).toFixed(2)},hd.y)*(1.-smoothstep(${(gt*.34).toFixed(1)},${(gt*.49).toFixed(1)},dc));
${ck.startsWith('fl')?'kk*=smoothstep(.6,.76,vnF(wq*.07+gfF)*.7+vnF(wq*.29)*.3)*step(.45,fract(ofs.z*7.31));':''}
 vec3 transformed=position*kk;transformed.xz=rot2*transformed.xz;
 float wk=pow(clamp(position.y/gfH,0.,1.),1.6)*${amp.toFixed(3)}*kk,ph=uW*1.7+wq.x*.06+wq.y*.045;
 transformed.x+=(sin(ph)*.7+.3*sin(ph*2.9+position.z*30.))*wk;transformed.z+=(cos(ph*.83)*.5+.3*sin(ph*3.3+position.x*30.))*wk;
 transformed+=vec3(wq.x,hd.x-.04,wq.y);`)};
   // hauteur et décalage en uniformes : toutes les herbes partagent le même programme
   mt.customProgramCacheKey=()=>['gf2',amp,dmin,gt,ck.startsWith('fl')?'fl':ck].join('_');
   const fm=new T.Mesh(g,mt);fm.frustumCulled=false;fm.receiveShadow=true;fm.layers.set(1);S.add(fm);window.__fm=fm})};
 field(meshesOf(MODELS.grass,/small_a|small_b|tall_a|tall_b|tall_c|mid_b/),MOB?3000:8500,4,6.5,.06,W+1.7);
 // QL>0 : pelouse dense de brins 3D près de la caméra (touffes de 14 brins courbés et effilés), comble les trous entre les touffes photo
 if(QL>0&&!MOB){const bl=[],bu=[],BS=3,NB=20;let sd=11;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let b=0;b<NB;b++){const a=rr()*6.283,r=Math.sqrt(rr())*.3,bx=Math.cos(a)*r,bz=Math.sin(a)*r,yw=rr()*6.283,h=.1+rr()*.3,w=.0032+rr()*.0042,bend=.25+rr()*.55,cy=Math.cos(yw),sy=Math.sin(yw);
   for(let k=0;k<=BS;k++){const f=k/BS,y=h*f*(1-.18*f*bend),fw=f*f*bend*h*.55,ww=w*(1-f*.92);for(const sx of[-1,1]){const lx=sx*ww,lz=fw;bl.push(bx+lx*cy-lz*sy,y,bz+lx*sy+lz*cy);bu.push((b%7+.5)/7,f)}}}
  const pos=new Float32Array(bl),idx=[],uv=new Float32Array(pos.length/3*2),VB=(BS+1)*2;for(let b=0;b<NB;b++)for(let k=0;k<BS;k++){const o=b*VB+k*2;idx.push(o,o+1,o+2,o+1,o+3,o+2)}
  uv.set(bu);
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(pos,3));bg.setAttribute('uv',new T.BufferAttribute(uv,2));bg.setIndex(idx);bg.computeVertexNormals();
  // 7 teintes de brins (vert sombre au pied, pointe plus claire ou sèche) ; field() impose la couleur, la teinte vient donc de la map
  const bt=tex(16,64,(x,w,h)=>{const C=[['#2e3e16','#667f32'],['#34441a','#74883a'],['#2a3c14','#5c782c'],['#444820','#9a9050'],['#30461a','#6c8636'],['#36481c','#7a9040'],['#484c24','#a89c5c']];for(let k=0;k<7;k++){const g_=x.createLinearGradient(0,h,0,0);g_.addColorStop(0,'#1c2a0c');g_.addColorStop(.2,C[k][0]);g_.addColorStop(1,C[k][1]);x.fillStyle=g_;x.fillRect(k*w/7,0,w/7+1,h)}});
  const bm=new T.MeshStandardMaterial({map:bt,roughness:.95,side:T.DoubleSide});
  field([new T.Mesh(bg,bm)],QL===2?15000:9000,.8,1.35,.045,W+1.5,32,'bl');
  // étage intermédiaire : touffes plus larges et plus légères (9 brins, 2 segments), de la moto jusqu'à ~55 m
  const ml=[],mu=[],mi=[];for(let b=0;b<9;b++){const a=rr()*6.283,r=Math.sqrt(rr())*.42,bx=Math.cos(a)*r,bz=Math.sin(a)*r,yw=rr()*6.283,h=.16+rr()*.26,w=.009+rr()*.009,bend=.3+rr()*.6,cy=Math.cos(yw),sy=Math.sin(yw),o=ml.length/3;
   for(let k=0;k<=2;k++){const f=k/2,y=h*f*(1-.18*f*bend),fw=f*f*bend*h*.55,ww=w*(1-f*.9);for(const sx of[-1,1]){const lx=sx*ww;ml.push(bx+lx*cy-fw*sy,y,bz+lx*sy+fw*cy);mu.push((b%7+.5)/7,f)}}
   for(let k=0;k<2;k++){const q=o+k*2;mi.push(q,q+1,q+2,q+1,q+3,q+2)}}
  const mg=new T.BufferGeometry();mg.setAttribute('position',new T.Float32BufferAttribute(ml,3));mg.setAttribute('uv',new T.Float32BufferAttribute(mu,2));mg.setIndex(mi);mg.computeVertexNormals();
  field([new T.Mesh(mg,bm)],QL===2?52000:40000,.9,1.65,.04,W+1.6,84,'bm')}
 // touffes d'herbe et mauvaises herbes qui mordent sur le gravier du bas-côté (posées une fois, par tronçons de 60 m, visibles à moins de 160 m)
 if(QL>0||!MOB){const tp=[],tu=[],ti=[];let sd0=5;const rr=()=>(sd0=(sd0*16807)%2147483647)/2147483647;
  // rosette au sol (plantain / pissenlit) : 8 feuilles en ellipse à plat, légèrement relevées
  if(QL>0)for(const [cx,cz,R] of[[.05,-.03,1],[-.14,.1,.7]]){const nL=8;for(let l=0;l<nL;l++){const a=l/nL*6.283+rr()*.4,ln=(.07+rr()*.05)*R,wd=(.018+rr()*.012)*R,ca=Math.cos(a),sa=Math.sin(a),o=tp.length/3;
    for(let k=0;k<=3;k++){const f=k/3,ww=wd*Math.sin(Math.min(1,f*1.15)*PI)+.002,y=.006+f*ln*.28-f*f*ln*.12,d=f*ln;for(const sx of[-1,1]){tp.push(cx+ca*d-sa*sx*ww,y,cz+sa*d+ca*sx*ww);tu.push((l%2?4.5:2.5)/7,.35+f*.5)}}
    for(let k=0;k<3;k++){const q=o+k*2;ti.push(q,q+1,q+2,q+1,q+3,q+2)}}}
  for(let b=0;b<(QL>0?52:40);b++){const a=rr()*6.283,r=Math.sqrt(rr())*.22,bx=Math.cos(a)*r,bz=Math.sin(a)*r,yw=rr()*6.283,h=.06+rr()*.28,w=QL>0?.005+rr()*.007:.0035+rr()*.0045,bend=QL>0?.5+rr()*.8:.3+rr()*.6,cy=Math.cos(yw),sy=Math.sin(yw),o=tp.length/3;
   for(let k=0;k<=3;k++){const f=k/3,y=h*f*(1-.2*f*bend),fw=f*f*bend*h*.6,ww=w*(1-f*.9);for(const sx of[-1,1]){const lx=sx*ww;tp.push(bx+lx*cy-fw*sy,y,bz+lx*sy+fw*cy);tu.push((b%7+.5)/7,f)}}
   for(let k=0;k<3;k++){const q=o+k*2;ti.push(q,q+1,q+2,q+1,q+3,q+2)}}
  const tg=new T.BufferGeometry();tg.setAttribute('position',new T.Float32BufferAttribute(tp,3));tg.setAttribute('uv',new T.Float32BufferAttribute(tu,2));tg.setIndex(ti);{const nn=new Float32Array(tp.length);for(let k=0;k<tp.length;k+=3){const x=tp[k],z=tp[k+2],l=Math.hypot(x,z)||1;nn[k]=x/l*.15;nn[k+1]=.99;nn[k+2]=z/l*.15}tg.setAttribute('normal',new T.Float32BufferAttribute(nn,3))}
  const tt=tex(16,64,(x,w,h)=>{const C=[['#55662a','#98a848'],['#66702e','#bcb062'],['#4c6624','#88a442'],['#7a7440','#d2c27e'],['#52702a','#94b24c'],['#6a7232','#aeb25a'],['#7e7844','#d8ca90']];for(let k=0;k<7;k++){const g_=x.createLinearGradient(0,h,0,0);g_.addColorStop(0,'#3e4a1c');g_.addColorStop(.3,C[k][0]);g_.addColorStop(1,C[k][1]);x.fillStyle=g_;x.fillRect(k*w/7,0,w/7+1,h)}});
  const rn2=x=>{const i=Math.floor(x),f=x-i,h=k=>{const v=Math.sin(k*127.1)*43758.5;return v-Math.floor(v)},w=f*f*(3-2*f);return h(i)*(1-w)+h(i+1)*w};
  const tmt=new T.MeshStandardMaterial({map:tt,roughness:.95,side:T.DoubleSide});tmt.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.0;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};tmt.customProgramCacheKey=()=>'vgtuf2';const dm=L/N,seg=Math.max(4,Math.round(60/dm)),m4=new T.Matrix4(),q=new T.Quaternion(),sc=V(1,1,1),o=V(0,0,0),VG=[];
  for(let i0=0;i0<N;i0+=seg){const M=[];for(let i=i0;i<Math.min(N,i0+seg);i++){const u=i/N;if(u<.035||Math.abs(u-DU.bridge)<.014||Math.abs(u-PITU)<.012)continue;const snow=u>DU.snow[0]&&u<DU.snow[1];if(snow)continue;
    for(const sd of[-1,1]){const cl=rn2(i*.07+sd*5);const n=Math.round(((QL===2?60:36)*cl*cl+8)*dm/9);for(let k=0;k<n;k++){const t=rr(),lat=W+.12+Math.pow(rr(),.8)*1.7,p0=SP[i],p1=SP[Math.min(N,i+1)];
      o.set(lerp(p0.x,p1.x,t)+SD[i].x*sd*lat,lerp(p0.y,p1.y,t)+.01,lerp(p0.z,p1.z,t)+SD[i].z*sd*lat);const k2=(1-sm(.2,1.8,lat-W))*.5+.6;q.setFromAxisAngle(UP,rr()*6.283);sc.setScalar((.7+rr()*.9)*k2);m4.compose(o,q,sc);M.push(m4.clone())}}}
   if(!M.length)continue;const I=new T.InstancedMesh(tg,tmt,M.length);M.forEach((m,j)=>I.setMatrixAt(j,m));I.computeBoundingSphere();I.receiveShadow=true;I.layers.set(1);S.add(I);VG.push(I)}
  DECO.vg=VG}
 // prairies fleuries : taches de coquelicots, marguerites, bleuets, boutons d'or (4 espèces, masque de bruit par espèce)
 {const ft=tex(320,64,(x,w,h)=>{x.clearRect(0,0,w,h);const g_=x.createLinearGradient(0,h,0,0);g_.addColorStop(0,'#1a2a0a');g_.addColorStop(1,'#4f7a25');x.fillStyle=g_;x.fillRect(0,0,64,h);
   const P=(cx,n,r,rw,c,c2,cr,cc)=>{x.save();x.translate(cx,32);for(let k=0;k<n;k++){x.rotate(6.283/n);x.fillStyle=k%2?c:c2;x.beginPath();x.ellipse(r*.55,0,r*.55,rw,0,0,7);x.fill()}x.fillStyle=cc;x.beginPath();x.arc(0,0,cr,0,7);x.fill();x.restore()};
   P(96,5,30,15,'#a8180e','#b8200f',6,'#1a0d08');P(160,16,28,4.5,'#e8e6de','#f2f0ea',7,'#d8a418');P(224,9,27,7,'#4058a8','#4c66b8',5,'#2a2a5a');P(288,5,24,11,'#dcb420','#e6c02a',5,'#a07810')});
  const fg=sp=>{const pos=[],uv=[],idx=[];let sd=37+sp*11;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647,Q=(a,b,c,d,u0,u1)=>{const o=pos.length/3;pos.push(...a,...b,...c,...d);uv.push(u0,0,u1,0,u1,1,u0,1);idx.push(o,o+1,o+2,o,o+2,o+3)};
   for(let f=0;f<5;f++){const a=rr()*6.283,r=Math.sqrt(rr())*.34,bx=Math.cos(a)*r,bz=Math.sin(a)*r,h=.22+rr()*.3,lx=(rr()-.5)*.08,lz=(rr()-.5)*.08,w=.006,u0=(sp+1)/5+.004,u1=(sp+2)/5-.004,hs=sp===3?.026:sp===0?.038:.03;
    Q([bx-w,0,bz],[bx+w,0,bz],[bx+lx+w,h,bz+lz],[bx+lx-w,h,bz+lz],.02,.18);const tx=bx+lx,tz=bz+lz,yw=rr()*3.14,c=Math.cos(yw)*hs,s_=Math.sin(yw)*hs;
    Q([tx-c,h-hs,tz-s_],[tx+c,h-hs,tz+s_],[tx+c,h+hs,tz+s_],[tx-c,h+hs,tz-s_],u0,u1);Q([tx+s_,h-hs,tz-c],[tx-s_,h-hs,tz+c],[tx-s_,h+hs,tz+c],[tx+s_,h+hs,tz-c],u0,u1);
    Q([tx-hs,h+.004,tz-hs],[tx+hs,h+.004,tz-hs],[tx+hs,h+.004,tz+hs],[tx-hs,h+.004,tz+hs],u0,u1)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
  const fm=new T.MeshStandardMaterial({map:ft,roughness:.8,side:T.DoubleSide});
  for(let sp=0;sp<4;sp++)field([new T.Mesh(fg(sp),fm)],QL===2?7000:QL===1?11000:6000,.85,1.3,.05,W+1.8,64,'fl'+(sp*17))}
 BLD.late=()=>{field(meshesOf(MODELS.grass2),(MOB?2000:6000)*(QL===2?.6:.35),4,6,.05,W+1.8);
 field(meshesOf(MODELS.flower),MOB?350:1100,2.6,3.6,.04,W+2.2,GT,'fw');
 scatter(meshesOf(MODELS.fern),Math.round((MOB?50:140)*(QL===2?1:.5)),grove,1.5,2.5,{wind:.05,H:.45});
 scatter(meshesOf(MODELS.rocks),Math.round((MOB?10:22)*(QL===2?1:.6)),()=>place(W+3.2,45,1.4,W+2.8),.45,1.5,{shadow:QL===2,dy:-.18,snow:true})};
 // far grass: photo clump cards (from the same scan) extend the meadow to the horizon around the camera
 if(TX.gcard){const G2=MOB?110:170,cnt=MOB?9000:24000,qa=[];for(const r of[0,PI/2]){const q=new T.PlaneGeometry(1,.36);q.translate(0,.17,0);q.rotateY(r);qa.push(q)}
  const qg=mergeGeometries(qa),g=new T.InstancedBufferGeometry();g.index=qg.index;for(const a of['position','normal','uv'])g.setAttribute(a,qg.attributes[a]);g.instanceCount=cnt;
  const a=new Float32Array(cnt*4),cl=new Float32Array(cnt);for(let j=0;j<cnt;j++){a.set([(rnd()-.5)*G2,(rnd()-.5)*G2,rnd()*6.283,.9+rnd()*.9],j*4);cl[j]=(rnd()*5)|0}
  GC.add(g,a,{gt:G2,r:.75,r0:GT*.3,r1:G2*.49,ex:cl});
  const mt=new T.MeshStandardMaterial({map:TX.gcard,alphaTest:.45,side:T.DoubleSide,roughness:.95,envMapIntensity:1.2,color:new T.Color(1,1,1)});
  const n0=GT*.3,n1=GT*.44;
  mt.onBeforeCompile=sh=>{Object.assign(sh.uniforms,GF,DZ,{uNz:NZT});sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMc;').replace('#include <normal_fragment_begin>','float faceDirection=1.0;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <map_fragment>','vec4 sampledDiffuseColor=texture2D(map,vMapUv);{float l_=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11));sampledDiffuseColor.rgb=vMc*mix(clamp(l_/.075,.45,1.7),1.,smoothstep(15.,70.,length(vViewPosition)))*mix(.62,1.22,vMapUv.y);}diffuseColor*=sampledDiffuseColor;');
   sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 ofs;attribute float cel;varying vec3 vMc;uniform vec2 uC,uO,uCs,uSz;uniform sampler2D uHT;uniform float uW;uniform vec4 uAu;
#define MEDV
${MEDGL}
vec2 hs(vec2 w){vec2 g=(w-uO)/uCs,i=floor(g),f=g-i,t=(i+.5)/uSz,d=1./uSz;vec2 a=texture2D(uHT,t).rg,b=texture2D(uHT,t+vec2(d.x,0.)).rg,c=texture2D(uHT,t+vec2(0.,d.y)).rg,e=texture2D(uHT,t+d).rg;return mix(mix(a,b,f.x),mix(c,e,f.x),f.y);}`)
    .replace('#include <uv_vertex>','#include <uv_vertex>\n vMapUv.x=(vMapUv.x+cel)/5.;')
    .replace('#include <beginnormal_vertex>','float cr=cos(ofs.z),sr=sin(ofs.z);mat2 rot2=mat2(cr,-sr,sr,cr);vec3 objectNormal=vec3(0.,1.,0.);')
    .replace('#include <begin_vertex>',`vec2 wq=uC+mod(ofs.xy-uC+${(G2/2).toFixed(1)},${G2.toFixed(1)})-${(G2/2).toFixed(1)};vec2 hd=hs(wq);float dc=length(wq-uC);vMc=medCol(wq,hd.y,0.);
 float kk=ofs.w*smoothstep(${(W+1.8).toFixed(2)},${(W+3.2).toFixed(2)},hd.y)*smoothstep(${n0.toFixed(1)},${n1.toFixed(1)},dc)*(1.-smoothstep(${(G2*.36).toFixed(1)},${(G2*.49).toFixed(1)},dc))*(1.-.45*smoothstep(30.,70.,dc));
 vec3 transformed=position*kk;transformed.xz=rot2*transformed.xz;float ph=uW*1.7+wq.x*.06+wq.y*.045;transformed.x+=sin(ph)*.06*position.y*kk*2.;
 transformed+=vec3(wq.x,hd.x-.05,wq.y);`)};
  mt.customProgramCacheKey=()=>'gcard2';const fm=new T.Mesh(g,mt);fm.frustumCulled=false;fm.receiveShadow=true;fm.layers.set(1);S.add(fm);window.__fm=fm}

 // posts with reflectors
 // balise de bord J6 : profil triangulaire à coins arrondis (face plate vers la chaussée), bande noire en tête, catadioptre orange
 const bzP=(r,y0,y1,f)=>{const sh=new T.Shape(),P=[[0,-r*1.15],[r*1.1,r*.55],[-r*1.1,r*.55]],k=.32;for(let j=0;j<3;j++){const a2=P[j],b2=P[(j+1)%3],c2=P[(j+2)%3],s0=[a2[0]+(c2[0]-a2[0])*k,a2[1]+(c2[1]-a2[1])*k],s1=[a2[0]+(b2[0]-a2[0])*k,a2[1]+(b2[1]-a2[1])*k];j?sh.lineTo(s0[0],s0[1]):sh.moveTo(s0[0],s0[1]);sh.quadraticCurveTo(a2[0],a2[1],s1[0],s1[1])}sh.closePath();const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:f});g.rotateX(-PI/2);g.translate(0,y0-.5,0);g.deleteAttribute('uv');return g};
 const NP=Math.floor(N/9)*2,posts=new T.InstancedMesh(mergeGeometries([bzP(.075,0,.66,3),bzP(.0755,.86,1,3)]),new T.MeshStandardMaterial({color:0xf0eee8,roughness:.42,envMapIntensity:.8}),NP);
 const reflM=new T.MeshStandardMaterial({color:0xff5a1f,emissive:0xff3b1f,emissiveIntensity:.4,roughness:.3}),blk=new T.InstancedMesh(bzP(.076,.66,.86,3),new T.MeshStandardMaterial({color:0x121214,roughness:.5}),NP),rfG=new T.BoxGeometry(.075,.1,.006);rfG.translate(0,.26,.091*1.0);const refl=new T.InstancedMesh(rfG,reflM,NP);emis.push([reflM,.4,3]);
 let pk=0;const bq=new T.Quaternion(),b1=V(1,1,1);for(let i=0;i<N&&pk<NP;i+=9)for(const sd of[-1,1]){v.copy(SP[i]).addScaledVector(SD[i],sd*(W+2.1));v.y+=nearEnd(v.x,v.z,PR+2)?-50:.5;bq.setFromAxisAngle(UP,Math.atan2(-TG[i].x,-TG[i].z));m.compose(v,bq,b1);posts.setMatrixAt(pk,m);blk.setMatrixAt(pk,m);refl.setMatrixAt(pk,m);pk++}
 posts.castShadow=true;S.add(posts,blk,refl);
 // street lamps
 const NLm=Math.floor(N/38),poleM=new T.MeshStandardMaterial({color:0x5a5d62,metalness:.7,roughness:.45}),bulbM=new T.MeshStandardMaterial({color:0xfff0cf,emissive:0xffc77a,emissiveIntensity:0});emis.push([bulbM,0,9]);
 // tapered galvanised mast on a plinth, swan-neck arm, flat LED luminaire with a glowing lens
 const lmG=(()=>{const lp=[[.0,0],[.2,0],[.2,.06],[.17,.1],[.16,.45],[.13,.5],[.115,.56],[.095,4],[.075,6.55],[0,6.62]].map(([r,y])=>new T.Vector2(r,y)),ma=new T.LatheGeometry(lp,14);
  const cv=new T.CubicBezierCurve3(V(0,6.4,0),V(0,7.25,0),V(0,7.25,.6),V(0,7.12,1.55)),ar=new T.TubeGeometry(cv,16,.055,8,false);
  const hs=new T.SphereGeometry(1,18,10);hs.scale(.26,.075,.5);hs.translate(0,7.1,1.85);const cap=new T.CylinderGeometry(.06,.06,.12,8);cap.rotateX(PI/2);cap.translate(0,7.12,1.5);
  [ma,ar,hs,cap].forEach(g=>{g.deleteAttribute('uv')});return mergeGeometries([ma,ar.toNonIndexed().index?ar:ar,hs,cap].map(g=>g.index?g.toNonIndexed():g))})();
 const lnG=new T.CylinderGeometry(.2,.2,.02,20);lnG.scale(1,1,2.1);lnG.translate(0,7.03,1.87);
 const pole=new T.InstancedMesh(lmG,poleM,NLm),arm=null,bulb=new T.InstancedMesh(lnG,bulbM,NLm);
 for(let j=0;j<NLm;j++){const i=20+j*38,sd=j%2?1:-1;v.copy(SP[i]).addScaledVector(SD[i],sd*(W+2.7));const o=new T.Object3D();o.position.copy(v);o.lookAt(v.clone().addScaledVector(SD[i],-sd));o.updateMatrix();pole.setMatrixAt(j,o.matrix);bulb.setMatrixAt(j,o.matrix);lamps.push(new T.Vector3(0,6.8,1.87).applyMatrix4(o.matrix))}
 pole.castShadow=true;S.add(pole,bulb);
 // night: warm light pools of the street lamps on the road + cat's-eye reflectors that flash back the headlight (2 draw calls)
 {const pg=[],qq=new T.Quaternion(),mm=new T.Matrix4(),ps=new T.Vector3();
  for(let j=0;j<NLm;j++){const i=20+j*38,sd=j%2?1:-1;ps.copy(SP[i]).addScaledVector(SD[i],sd*(W-1.6));ps.y+=.085;qq.setFromAxisAngle(UP,Math.atan2(TG[i].x,TG[i].z));mm.compose(ps,qq,new T.Vector3(1,1,1.25));const q=new T.PlaneGeometry(15,15);q.rotateX(-PI/2);q.applyMatrix4(mm);pg.push(q)}
  const lt_=tex(128,128,(x,w,h)=>{const gr=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(255,190,110,.62)');gr.addColorStop(.35,'rgba(255,170,90,.28)');gr.addColorStop(.7,'rgba(255,150,70,.07)');gr.addColorStop(1,'rgba(255,150,70,0)');x.fillStyle=gr;x.fillRect(0,0,w,h)});
  const pm_=new T.Mesh(mergeGeometries(pg),new T.MeshBasicMaterial({map:lt_,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:true,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));pm_.frustumCulled=false;pm_.visible=false;pm_.renderOrder=3;S.add(pm_);PLM.push(pm_);
  const ce=[];for(let i=2;i<N;i+=3)for(const sd of[-1,1,0]){if(sd===0&&i%6)continue;if(nearEnd(SP[i].x,SP[i].z,PR+2))continue;ce.push([i,sd])}
  const cem=new T.MeshStandardMaterial({color:0xffffff,roughness:.4,emissive:0xffffff,emissiveIntensity:0}),cei=new T.InstancedMesh(new T.BoxGeometry(.11,.035,.11),cem,ce.length),cc_=new T.Color();emis.push([cem,0,1]);
  cem.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float zv=max(-vViewPosition.z,.001),dz=length(vViewPosition);float cone=smoothstep(.62,.18,abs(vViewPosition.x)/dz*1.)*smoothstep(95.,10.,dz)*smoothstep(2.,5.,dz);totalEmissiveRadiance=diffuseColor.rgb*totalEmissiveRadiance*cone*9.;}')};
  cem.customProgramCacheKey=()=>'cateye';
  ce.forEach(([i,sd],k)=>{ps.copy(SP[i]).addScaledVector(SD[i],sd*(W-.8));ps.y+=.075;qq.setFromAxisAngle(UP,Math.atan2(TG[i].x,TG[i].z));mm.compose(ps,qq,new T.Vector3(1,1,1));cei.setMatrixAt(k,mm);cei.setColorAt(k,sd<0?cc_.setHex(0xff9a22):sd>0?cc_.setHex(0xe8f2ff):cc_.setHex(0xffffff))});cei.frustumCulled=false;S.add(cei)}
 return {x0,x1,z0,z1};
}

/* ---------- sky: three photographed skies blended through the ride ---------- */
const HD=[{u:.6,v:136/512,rot:-.239},{u:.336,v:238/512,rot:.025},{u:.35,v:.3,rot:0}];
const sunDirOf=h=>{const th=2*PI*(h.u-.5-h.rot),el=(.5-h.v)*PI;return V(Math.cos(el)*Math.cos(th),Math.sin(el),Math.cos(el)*Math.sin(th)).normalize()};
const SUN=[sunDirOf(HD[0]),sunDirOf(HD[1]),TE.clone().multiplyScalar(.95).addScaledVector(new T.Vector3().crossVectors(TE,UP).normalize(),.36).add(V(0,.2,0)).normalize()];
const skyFrag=`uniform sampler2D d0,d1,d2;uniform vec3 w,rot,sunD;uniform float sunK,bgEx,maxV,fy,rg,rbK;uniform vec3 rbD;uniform vec4 clV;uniform vec3 clC;uniform float snK,moK,mtK;uniform sampler2D mC,mN;
// relief sculpté (assets/mt_*) : il remplace les collines floues des photos ; le bas du ciel est étiré depuis au-dessus de leurs crêtes
vec2 eqS(vec3 d,float r,float R,float E){float el=asin(clamp(d.y,-1.,1.));el=el<E?R+max(el,0.)*(1.-R/E):el;return vec2(fract(atan(d.z,d.x)/6.2831853+.5+r),abs(fy-(el/3.14159265+.5)));}
float cH(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float cN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cH(i),cH(i+vec2(1,0)),f.x),mix(cH(i+vec2(0,1)),cH(i+vec2(1,1)),f.x),f.y);}
const mat2 cM=mat2(1.6,1.2,-1.2,1.6);
float cF(vec2 p,int n){float s=0.,a=.5;for(int i=0;i<5;i++){if(i>=n)break;s+=a*cN(p);p=cM*p;a*=.5;}return s;}
float cB(vec2 p,int n){float s=0.,a=.5;for(int i=0;i<4;i++){if(i>=n)break;s+=a*(1.-abs(cN(p)*2.-1.));p=cM*p+vec2(1.7,9.2);a*=.5;}return s;}
float cD(vec2 p,float cv){vec2 q=p+.55*vec2(cN(p*.6+4.1),cN(p*.6+9.7));float b=cF(q,4),e=cB(q*2.7+vec2(3.7,1.3),3);float v=b*.74+e*.42-.12-.05*sin(p.x*.21+p.y*.13);return smoothstep(cv,cv+.11,v);}vec3 tx(sampler2D s,vec2 uv){vec4 t=texture2D(s,uv);return rg>.5?t.rgb*(255./256.)*exp2(t.a*255.-128.):t.rgb;}varying vec3 vP;
vec2 eq(vec3 d,float r){return vec2(fract(atan(d.z,d.x)/6.2831853+.5+r),abs(fy-(asin(clamp(d.y,-1.,1.))/3.14159265+.5)));}
void main(){vec3 d=normalize(vP);vec3 c=vec3(0.);
 vec4 mm=vec4(0.);vec2 mu=vec2(0.);float mel=degrees(asin(clamp(d.y,-1.,1.)));if(mtK>.5&&mel<24.){mu=vec2(atan(d.z,d.x)/6.2831853+.5,clamp((max(mel,.12)+2.)/26.015625,.002,.998));mm=texture2D(mC,mu);}
 bool sk0=mm.a<.996;
 if(mtK>.5){if(sk0){if(w.x>.001)c+=w.x*min(tx(d0,eqS(d,rot.x,.49,.72)),vec3(maxV));if(w.y>.001)c+=w.y*min(tx(d1,eqS(d,rot.y,.285,1.)),vec3(maxV));if(w.z>.001)c+=w.z*min(tx(d2,eqS(d,rot.z,.385,1.2)),vec3(maxV));}}
 else{c+=w.x*min(tx(d0,eq(d,rot.x)),vec3(maxV));c+=w.y*min(tx(d1,eq(d,rot.y)),vec3(maxV));c+=w.z*min(tx(d2,eq(d,rot.z)),vec3(maxV));}
 float hL=mtK>.5?1.:dot(c,vec3(.3,.45,.25)),cl0=mtK>.5?.1:.15,cl1=mtK>.5?.32:.34;if(mtK>.5)c*=mix(vec3(1.),vec3(.62,.8,1.04),w.x*(1.-smoothstep(.1,.75,d.y)));
 if(mtK<.5&&snK>.001&&d.y>-.02){// zone de neige : les reliefs du panorama (pas le ciel) se couvrent de neige, davantage en altitude et sur les zones claires
  float sk=1.-smoothstep(.42,.62,hL),sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));sk*=1.-smoothstep(.55,.7,d.y*2.+hL);
  vec2 q=vec2(atan(d.z,d.x)*40.,d.y*90.);float n=cN(q)*.6+cN(q*2.7)*.4,line=smoothstep(.02,.1,d.y+(n-.5)*.06)*.85+.15;
  float cov=clamp(line*(.6+.5*smoothstep(.05,.26,hL))+(n-.5)*.4,0.,1.)*sk*snK*(.6+.4*smoothstep(.03,.12,hL));
  vec3 snc=vec3(.8,.84,.93)*(.26+2.1*hL)*(.85+.3*n)+vec3(.1,.07,.05)*w.y*hL;c=mix(c,snc,cov);}
 c*=bgEx;{float up=smoothstep(.02,.55,d.y);c*=mix(vec3(1.),vec3(.82,.94,1.14),up*w.x);vec2 hz=normalize(d.xz+1e-4),sz=normalize(sunD.xz+1e-4);float az=max(dot(hz,sz),0.),lo=exp(-max(d.y,0.)*5.);c+=w.y*bgEx*(vec3(1.,.42,.12)*pow(az,4.)*lo*.55+vec3(.9,.5,.3)*lo*.12);c*=mix(vec3(1.),vec3(1.05,.92,.86),w.y*(1.-up));}if(rbK>.001){float ag=degrees(acos(clamp(dot(d,rbD),-1.,1.))),h=smoothstep(-.01,.06,d.y)*(1.-smoothstep(.35,.7,d.y));float t1=(42.4-ag)/2.6,t2=(ag-50.6)/3.2;vec3 b1=clamp(vec3(1.-abs(t1*3.-.4),1.-abs(t1*3.-1.4),1.-abs(t1*3.-2.5)),0.,1.)*step(0.,t1)*step(t1,1.),b2=clamp(vec3(1.-abs(t2*3.-.4),1.-abs(t2*3.-1.4),1.-abs(t2*3.-2.5)),0.,1.)*step(0.,t2)*step(t2,1.);float dk=smoothstep(42.6,44.,ag)*(1.-smoothstep(49.,50.6,ag));c=c*(1.-.1*dk*rbK*h)+rbK*h*bgEx*(b1*.16+b2*.06)*(.6+.4*dot(c,vec3(.33)));}if(clV.x>.001&&d.y>(clV.w>.5?.015:.1)&&sk0){
  // cumulus deck: ray hits a plane, 2-scale fbm density, self-shadow toward the sun (two taps), silver lining, horizon fade
  vec2 p=d.xz/(d.y+.06)*.9+vec2(clV.y*.012,clV.y*.005);float cv=clV.z,dn=cD(p,cv);
  if(dn>.002){vec2 sd=normalize(sunD.xz+1e-4)*(.09+.05*(1.-sunD.y));float d1=cD(p+sd,cv),d2=cD(p+sd*2.4,cv);
   float sh=exp(-(d1*1.25+d2*.85)),edge=1.-dn,mu=max(dot(d,sunD),0.);
   vec3 amb=mix(vec3(.5,.56,.66),vec3(.42,.36,.42),w.y)*(1.-clV.w*.35);
   vec3 col=amb+clC*(sh*1.05+edge*.35)+clC*pow(mu,10.)*edge*2.2;col*=.78+.22*smoothstep(.0,.35,d.y);
   float hz=smoothstep(clV.w>.5?.015:cl0,clV.w>.5?.2:cl1,d.y)*max(smoothstep(.3,.36,d.y),smoothstep(clV.w>.5?.12:.44,clV.w>.5?.3:.6,hL)),a=clamp(dn*1.15,0.,1.)*hz*clV.x;
   c=mix(c,col*bgEx,a*.93);}
  {vec2 r=d.xz/(d.y+.03)*.28+vec2(clV.y*.004,0.);r=vec2(r.x*.35+r.y*.9,r.y*.35-r.x*.9);float ci=cF(vec2(r.x*.25,r.y*3.),4)*cF(r*1.3+2.,3);ci=smoothstep(.16,.34,ci)*smoothstep(.12,.4,d.y)*max(smoothstep(.34,.42,d.y),smoothstep(.44,.6,hL))*(1.-dn)*clV.x*(1.-clV.w);
   c=mix(c,(vec3(.82,.86,.92)+clC*.35)*bgEx,ci*.45);}
 }
 if(clV.w>.001){// orage : nimbostratus sombre et bas, bases déchiquetées, éclaircie pâle au loin, rideaux de pluie sous la couche
  float yy=max(d.y,0.);vec2 p=d.xz/(yy+.08)*.55+vec2(clV.y*.02,clV.y*.008);float b=cF(p*.7,5),fr=cB(p*2.3+vec2(5.1,2.7),3);
  vec3 st=mix(vec3(.2,.22,.26),vec3(.46,.49,.54),smoothstep(.35,.75,b))*(.82+.3*fr);st=mix(st,vec3(.55,.58,.62),exp(-yy*9.)*.55);
  vec2 hz=normalize(d.xz+1e-4);float sh=cN(vec2(atan(hz.y,hz.x)*30.,0.))*.6+cN(vec2(atan(hz.y,hz.x)*90.,1.))*.4,ra=smoothstep(.55,.8,sh)*exp(-abs(d.y-.02)*22.)*.5;
  st=mix(st,vec3(.3,.33,.37),ra);float k=clV.w*smoothstep(-.03,.06,d.y)*max(max(smoothstep(.2,.32,d.y),smoothstep(.4,.6,hL)),.38*smoothstep(.05,.2,d.y)*(.6+.4*fr));c=mix(c,st*bgEx*1.25,clamp(k,0.,1.)*.96);}
 float mo=1.-mm.a;
 if(mm.a>.004){// versants : lumière du moment, ombres de nuages, neige, brume de vallée et voile bleuté avec la distance
  vec4 q=texture2D(mN,mu);vec3 n=vec3(q.r*2.-1.,0.,q.g*2.-1.);n.y=sqrt(max(1.-dot(n.xz,n.xz),.02));n=normalize(n);float ds=q.b*q.b*13.5+1.5,lam=max(dot(n,sunD),0.);
  vec2 wp=d.xz/max(length(d.xz),1e-3)*ds;float cs=1.;if(w.z<.99&&lam>.01)cs-=.6*smoothstep(.36,.58,cF(wp*.55+vec2(clV.y*.012,clV.y*.005),2))*(1.-w.z);
  vec3 al=mm.rgb;if(snK>.001){float nn=cN(mu*vec2(900.,130.)),sc=snK*smoothstep(.3,.62,n.y+(nn-.5)*.35)*(.5+.5*smoothstep(1.,7.,mel));al=mix(al,vec3(.8,.84,.9),sc*.85);}
  vec3 sc3=w.x*vec3(1.95,1.78,1.52)+w.y*vec3(3.4,1.55,.62)+w.z*vec3(1.5,1.9,2.9),am=w.x*vec3(.3,.41,.6)+w.y*vec3(.34,.33,.5)+w.z*vec3(.35,.45,.75);
  vec3 M=al*(sc3*lam*cs*(1.-clV.w)+am*(.55+.45*n.y)*(1.+clV.w*.5));
  float az=max(dot(normalize(d.xz+1e-4),normalize(sunD.xz+1e-4)),0.);
  vec3 hz=w.x*vec3(.36,.5,.74)+w.y*(vec3(.42,.33,.42)+vec3(.75,.36,.1)*pow(az,5.))+w.z*vec3(.17,.21,.33);hz=mix(hz,vec3(.5,.54,.58),clV.w*.8);
  float vb=mel>6.?0.:(exp(-max(mel,0.)*.62)-.024)*(.35+.65*cF(vec2(mu.x*70.+clV.y*.006,mel*.5),2)),f=1.-exp(-ds*(.045+.12*clV.w+.05*snK+.03*w.y)*exp(-mel*.045));
  M=mix(M,hz,clamp(f+vb*.75,0.,1.));c=mix(c,M*bgEx,mm.a);}
 float s=max(dot(d,sunD),0.);c+=sunK*(mo*pow(s,4000.)*25.+pow(s,300.)*(.25+.55*mo)+pow(s,28.)*.1+pow(s,6.)*.02);
 // pleine lune : disque net avec mers sombres, assombrissement au bord, halo bleuté dans l'air
 if(moK>0.){vec3 mx=normalize(cross(sunD,vec3(0.,1.,0.))),my=cross(mx,sunD);vec2 q=vec2(dot(d,mx),dot(d,my))/.016;float r=length(q);
  if(r<1.2&&s>0.){float mr=.62+.38*smoothstep(.2,.9,sin(q.x*3.1+1.3)*sin(q.y*2.7-.4)*.5+.5+.25*sin(q.x*9.+q.y*7.));float limb=sqrt(max(1.-r*r,0.));
   c=mix(c,vec3(1.,.97,.9)*3.2*mr*(.55+.45*limb),moK*mo*(1.-smoothstep(.96,1.,r)));}
  c+=moK*vec3(.55,.65,.9)*(pow(s,2500.)*1.2+pow(s,220.)*.22+pow(s,22.)*.05);}
 gl_FragColor=vec4(c,1.);}`;
const skyVert='varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const mkSky=(ex,maxV)=>new T.ShaderMaterial({uniforms:{d0:{value:null},d1:{value:null},d2:{value:null},w:{value:new T.Vector3(1,0,0)},rot:{value:new T.Vector3(HD[0].rot,HD[1].rot,HD[2].rot)},sunD:{value:new T.Vector3()},sunK:{value:0},moK:{value:0},fy:{value:0},rg:{value:0},bgEx:{value:ex},maxV:{value:maxV},rbK:{value:0},rbD:{value:new T.Vector3(0,-1,0)},snK:{value:0},mtK:{value:0},mC:{value:null},mN:{value:null},clV:{value:new T.Vector4(0,0,.5,0)},clC:{value:new T.Color(1,1,1)}},vertexShader:skyVert,fragmentShader:skyFrag,side:T.BackSide,depthWrite:false,fog:false});
const skyMat=mkSky(1.35,10),envMat=mkSky(1,300);
const sky=new T.Mesh(new T.SphereGeometry(4500,48,24),skyMat);sky.renderOrder=6;sky.frustumCulled=false;S.add(sky);
const pmrem=new T.PMREMGenerator(R),envS=new T.Scene();envS.add(new T.Mesh(new T.SphereGeometry(10,48,24),envMat));
let envK=-1;const envG=skyEnv(T,R,pmrem,envS,t=>{S.environment=t});function updEnv(u,force){if(!force)envG.step();const k=Math.round(u*(QL===2?40:QL===1?20:10));if(!force&&k===envK)return;const far=force||Math.abs(k-envK)>2&&envK>=0;if(envG.busy&&!far)return;envK=k;envG.start(far)}
const clouds=new T.Group();

/* ---------- lights ---------- */
const hemi=new T.HemisphereLight(0xcfe3ff,0x6b5a3a,.35);S.add(hemi);
const sunL=new T.DirectionalLight(0xfff0d8,2.6);sunL.castShadow=true;sunL.shadow.mapSize.set(QL<1?1024:QL<2?2048:4096,QL<1?1024:QL<2?2048:4096);
const SHX=QL===2?54:QL===1?36:24;Object.assign(sunL.shadow.camera,{left:-SHX,right:SHX,top:SHX,bottom:-SHX,near:1,far:220});sunL.shadow.camera.updateProjectionMatrix();sunL.shadow.bias=-.0003;sunL.shadow.normalBias=.08;S.add(sunL,sunL.target);

/* ---------- bike: GSX-8S-like naked, full black, built to real dimensions ---------- */
const bike=new T.Group(),pitch=new T.Group(),lean=new T.Group();bike.add(pitch);pitch.position.z=-.72;pitch.add(lean);lean.position.z=.72;S.add(bike);
/* qualité basse (sans ombres portées) : ombre douce sous la moto pour qu'elle ne flotte pas */
if(QL===0){const bs=new T.Mesh(new T.PlaneGeometry(1.15,2.5),new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){float d=length(u);gl_FragColor=vec4(0.,0.,0.,.85*(1.-smoothstep(.45,1.,d)));}'}));bs.rotation.x=-Math.PI/2;bs.position.set(0,.075,0);bs.renderOrder=20;bike.add(bs)}
const Ph=(c,o={})=>new T.MeshPhysicalMaterial(Object.assign({color:c,metalness:.2,roughness:.5},o));
let bkS=7;const bkr=()=>(bkS=(bkS*16807)%2147483647)/2147483647;
const bkNoise=tex(128,128,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const v=90+bkr()*90|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(bkr()*w,bkr()*h,1+bkr()*1.5,1+bkr()*1.5)}});bkNoise.wrapS=bkNoise.wrapT=T.RepeatWrapping;bkNoise.colorSpace=T.NoColorSpace;
const bkStitch=tex(256,256,(x,w,h)=>{x.fillStyle='#1b1b1d';x.fillRect(0,0,w,h);x.strokeStyle='#0a0a0b';x.lineWidth=5;x.beginPath();x.rect(2,2,w-4,h-4);x.stroke();
 x.strokeStyle='#4a4b50';x.lineWidth=1.4;x.setLineDash([5,4]);x.beginPath();x.rect(12,12,w-24,h-24);x.stroke();x.setLineDash([]);
 for(let i=0;i<4000;i++){const v=22+bkr()*14|0;x.fillStyle=`rgb(${v},${v},${v+2})`;x.fillRect(bkr()*w,bkr()*h,1.4,1.4)}});bkStitch.wrapS=bkStitch.wrapT=T.RepeatWrapping;
// exhaust header heat tint: u runs along the pipe (head end blue/violet -> bronze -> darker gold at the collector)
const bkPipeT=tex(256,16,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#4a5486');g.addColorStop(.08,'#6e5f80');g.addColorStop(.2,'#8a6a46');g.addColorStop(.6,'#7a5636');g.addColorStop(1,'#5e4630');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`rgba(${bkr()<.5?0:255},${bkr()<.5?0:255},${bkr()<.5?0:255},.06)`;x.fillRect(bkr()*w,bkr()*h,2+bkr()*6,1)}});
// roughness variation (subtle blotches + fine scratches), multiplies the material roughness
const bkRough=tex(256,256,(x,w,h)=>{x.fillStyle='#e6e6e6';x.fillRect(0,0,w,h);for(let i=0;i<70;i++){const g=x.createRadialGradient(0,0,0,0,0,1),v=170+bkr()*85|0;x.save();x.translate(bkr()*w,bkr()*h);x.scale(10+bkr()*40,10+bkr()*40);g.addColorStop(0,`rgba(${v},${v},${v},.5)`);g.addColorStop(1,`rgba(${v},${v},${v},0)`);x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,PI*2);x.fill();x.restore()}
 for(let i=0;i<260;i++){const v=140+bkr()*110|0,a=bkr()*PI;x.strokeStyle=`rgba(${v},${v},${v},.35)`;x.lineWidth=.6;x.beginPath();const px=bkr()*w,py=bkr()*h,l=4+bkr()*18;x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}});bkRough.wrapS=bkRough.wrapT=T.RepeatWrapping;bkRough.colorSpace=T.NoColorSpace;bkRough.repeat.set(3,3);
const matte=Ph(0x111214,{metalness:.25,roughness:.55,clearcoat:.35,clearcoatRoughness:.3,roughnessMap:bkRough}),
 gloss=Ph(0x0e0f11,{metalness:.4,roughness:.42,clearcoat:.5,clearcoatRoughness:.24,envMapIntensity:.95,roughnessMap:bkRough}),
 graph=Ph(0x1c1d20,{metalness:.55,roughness:.5,bumpMap:bkNoise,bumpScale:.5,roughnessMap:bkRough}),satin=Ph(0x2e2f34,{metalness:.85,roughness:.34}),
 chrome=Ph(0xd8d8dc,{metalness:1,roughness:.14}),stanch=Ph(0xc4c7cd,{metalness:1,roughness:.2}),
 rubber=Ph(0x111112,{metalness:0,roughness:.86}),seatM=Ph(0x1a1a1c,{roughness:.78,map:bkStitch,bumpMap:bkStitch,bumpScale:1.4,sheen:1,sheenColor:new T.Color(0x3a3a3e),sheenRoughness:.55}),
 visor=Ph(0x030305,{metalness:.25,roughness:.07,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.85}),pipe=Ph(0xffffff,{metalness:1,roughness:.34,map:bkPipeT}),
 alu=Ph(0xc4c6cb,{metalness:1,roughness:.28}),
 lensM=new T.MeshStandardMaterial({color:0xffffff,emissive:0xeaf2ff,emissiveIntensity:3}),tailM=new T.MeshStandardMaterial({color:0x330000,emissive:0xff1a00,emissiveIntensity:3}),
 ambM=new T.MeshStandardMaterial({color:0x553300,emissive:0xff8a00,emissiveIntensity:.15}),ambN=ambM.clone(),ambP=ambM.clone(),
 dashM=new T.MeshStandardMaterial({color:0x111111,emissive:0x9ad8ff,emissiveIntensity:.9});
const plas=Ph(0x131416,{metalness:.15,roughness:.58,bumpMap:bkNoise,bumpScale:.45,clearcoat:.4,clearcoatRoughness:.32,envMapIntensity:1.15,roughnessMap:bkRough}),steel=Ph(0x1a1b1e,{metalness:.7,roughness:.4,roughnessMap:bkRough}),
 casing=Ph(0x2a2b30,{metalness:.7,roughness:.44,bumpMap:bkNoise,bumpScale:.7,roughnessMap:bkRough}),wheelM=Ph(0x1a1b1e,{metalness:.7,roughness:.34,clearcoat:.3,clearcoatRoughness:.3,roughnessMap:bkRough}),
 clearM=new T.MeshPhysicalMaterial({color:0xffd9a0,roughness:.05,metalness:0,clearcoat:1,transmission:0,transparent:true,opacity:.85,emissive:0xff8a00,emissiveIntensity:.15});
// --- realism pass (QL>0): metallic-flake paint on tank/shrouds/tail, cast-alloy engine cases, satin graphite frame, machined alloy
if(QL>0){const fl=tex(512,512,(x,w,h)=>{const im=x.createImageData(w,h),d=im.data;for(let i=0;i<w*h;i++){const a=Math.random()*6.283,r=Math.random()<.35?Math.random()*.9:0;d[i*4]=128+Math.cos(a)*r*127;d[i*4+1]=128+Math.sin(a)*r*127;d[i*4+2]=255;d[i*4+3]=255}x.putImageData(im,0,0)});
 fl.colorSpace=T.NoColorSpace;fl.wrapS=fl.wrapT=T.RepeatWrapping;fl.repeat.set(14,14);
 for(const m of[gloss,plas]){m.color.setHex(m===gloss?0x1d1f24:0x16171b);m.metalness=.62;m.roughness=m===gloss?.36:.48;m.normalMap=fl;m.normalScale=new T.Vector2(.16,.16);m.bumpMap=null;m.clearcoat=1;m.clearcoatRoughness=m===gloss?.05:.16;m.envMapIntensity=m===gloss?2.3:1.9;m.needsUpdate=true}
 const cast=tex(256,256,(x,w,h)=>{x.fillStyle='#7a7a7a';x.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=60+Math.random()*140|0;x.fillStyle=`rgba(${v},${v},${v},.35)`;x.beginPath();x.arc(Math.random()*w,Math.random()*h,.5+Math.random()*1.6,0,7);x.fill()}});cast.colorSpace=T.NoColorSpace;cast.wrapS=cast.wrapT=T.RepeatWrapping;cast.repeat.set(4,4);
 casing.color.setHex(0x46484e);casing.metalness=.78;casing.envMapIntensity=1.7;casing.roughness=.5;casing.bumpMap=cast;casing.bumpScale=1.1;casing.clearcoat=.25;casing.clearcoatRoughness=.4;casing.needsUpdate=true;
 steel.color.setHex(0x2b2d33);steel.envMapIntensity=1.6;steel.metalness=.75;steel.roughness=.36;steel.clearcoat=.6;steel.clearcoatRoughness=.2;steel.needsUpdate=true;
 wheelM.color.setHex(0x1e1f23);wheelM.envMapIntensity=1.8;wheelM.clearcoat=.8;wheelM.clearcoatRoughness=.08;wheelM.roughness=.3;wheelM.needsUpdate=true;
 rubber.roughness=.78;rubber.sheen=.35;rubber.sheenColor=new T.Color(0x2a2a2c);rubber.needsUpdate=true}
bkNoise.repeat.set(5,5);seatM.map.repeat.set(2,5);seatM.bumpMap.repeat.set(2,5);
emis.push([lensM,3,12],[tailM,3,8]);gloss.side=T.DoubleSide;
const mirRT=new T.WebGLRenderTarget(256,128,{type:HF}),mirCam=new T.PerspectiveCamera(42,2,.4,QL===2?400:180);let mirF=0;mirRT.texture.repeat.x=-1;mirRT.texture.offset.x=1;
const mirM=new T.MeshBasicMaterial({map:mirRT.texture,toneMapped:false,fog:false,color:0x9aa0a8});
const mesh=(g,mt,par=lean)=>{const o=new T.Mesh(g,mt);o.castShadow=true;o.receiveShadow=true;par.add(o);return o};
const put=(o,x,y,z,rx=0,ry=0,rz=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return o};
const orient=(o,a,b)=>{const d=new T.Vector3().subVectors(b,a);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(UP,d.normalize());return o};
const tube=(a,b,r,mt,par,r2)=>orient(mesh(new T.CylinderGeometry(r2??r,r,a.distanceTo(b),14),mt,par),a,b);
const limb=(a,b,r,mt,par,g)=>orient(mesh(g||new T.CapsuleGeometry(r,Math.max(.01,a.distanceTo(b)),8,20),mt,par),a,b);
const ext=(pts,depth,mt,bv=.02,par=lean)=>{const g=new T.ExtrudeGeometry(new T.Shape(pts.map(([z,y])=>new T.Vector2(z,y))),{depth,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:4,curveSegments:10});g.translate(0,0,-depth/2);g.rotateY(-PI/2);g.computeVertexNormals();return mesh(g,mt,par)};
const lathe=(pts,mt,par,seg=48)=>{const g=new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),seg);g.rotateZ(PI/2);return mesh(g,mt,par)};
const bx=(a,b,w,h,mt,par=lean)=>{const d=new T.Vector3().subVectors(b,a),o=mesh(new T.BoxGeometry(w,h,d.length()),mt,par);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d.normalize());return o};
const curveT=(ps,r,mt,par=lean,seg=40)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ps),seg,r,10),mt,par);
// --- smooth sculpting helpers (bk_) ---
const bkRB=(w,h,d,r,mt,par=lean,seg=0)=>mesh(new RoundedBoxGeometry(w,h,d,seg||(Math.max(w,h,d)>.12?2:1),Math.min(r,w/2-1e-4,h/2-1e-4,d/2-1e-4)),mt,par);
// rounded-corner extrusion of a [z,y] polygon, thin in x (plates, brackets)
const bkRext=(pts,depth,mt,bv=.006,cr=.03,par=lean)=>{const sh=new T.Shape(),n=pts.length,P=pts.map(([a,b])=>new T.Vector2(a,b));
 for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],k1=Math.min(cr,a.distanceTo(b)*.45)/a.distanceTo(b),k2=Math.min(cr,c.distanceTo(b)*.45)/c.distanceTo(b),s=b.clone().lerp(a,k1),e=b.clone().lerp(c,k2);i?sh.lineTo(s.x,s.y):sh.moveTo(s.x,s.y);sh.quadraticCurveTo(b.x,b.y,e.x,e.y)}
 const g=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:5,curveSegments:14});g.translate(0,0,-depth/2);g.rotateY(-PI/2);return mesh(g,mt,par)};
const bkCR=(a,b,c,d,u)=>.5*(2*b+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u);
// station: [cx,cy,z,tilt,halfWidth,topExt,botExt,squareness]; LS(z,yBottom,yTop,halfWidth,cx,n)
const LS=(z,y0,y1,hw,cx=0,n=2.6)=>[cx,(y0+y1)/2,z,0,hw,(y1-y0)/2,(y1-y0)/2,n];
function bkLoftG(st,o={}){const sub=o.sub??4,N=o.N??28,m=st.length,rows=[];
 for(let i=0;i<m-1;i++)for(let s=0;s<sub;s++){const u=s/sub,r=[];for(let k=0;k<8;k++)r.push(bkCR(st[Math.max(0,i-1)][k],st[i][k],st[i+1][k],st[Math.min(m-1,i+2)][k],u));rows.push(r)}
 rows.push(st[m-1].slice());const R=rows.length,pos=[],uv=[],idx=[],W=N+1;
 rows.forEach((r,ri)=>{const [px,py,pz,a,w,t,b,n]=r,ca=Math.cos(a),sa=Math.sin(a),e=2/Math.max(1,n);
  for(let j=0;j<=N;j++){const th=j/N*PI*2,c=Math.cos(th),s=Math.sin(th),X=Math.max(w,.0004)*Math.sign(c)*Math.abs(c)**e,Y=Math.max(s>0?t:b,.0004)*Math.sign(s)*Math.abs(s)**e;pos.push(px+X,py+Y*ca,pz-Y*sa);uv.push(o.sw?(o.uo||0)+ri/(R-1)*(o.vS??1):j/N*(o.uS??1),o.sw?j/N:ri/(R-1)*(o.vS??1))}});
 const f0=st[0],f1=st[m-1],fl=((f1[0]-f0[0])*0+(f1[1]-f0[1])*Math.sin(f0[3])+(f1[2]-f0[2])*Math.cos(f0[3]))<0;
 for(let ri=0;ri<R-1;ri++)for(let j=0;j<N;j++){const a=ri*W+j,b=a+1,c=a+W,d=c+1;if(fl)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c)}
 if(o.cap!==false){const mk=ri=>{const r=rows[ri];pos.push(r[0],r[1],r[2]);return pos.length/3-1},ap0=mk(0),ap1=mk(R-1);
  for(let j=0;j<N;j++){const a=j,b=j+1,c=(R-1)*W+j,d=c+1;if(fl){idx.push(ap0,a,b,ap1,d,c)}else{idx.push(ap0,b,a,ap1,c,d)}}uv.push(.5,0,.5,1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const nm=g.attributes.normal;for(let ri=0;ri<R;ri++){const a=ri*W,b=a+N,x=nm.getX(a)+nm.getX(b),y=nm.getY(a)+nm.getY(b),z=nm.getZ(a)+nm.getZ(b),l=Math.hypot(x,y,z)||1;nm.setXYZ(a,x/l,y/l,z/l);nm.setXYZ(b,x/l,y/l,z/l)}
 return g}
const bkLoft=(st,mt,par=lean,o)=>mesh(bkLoftG(st,o),mt,par);
// faceted (flat-shaded, angular) loft for body panels: station [z,halfWidthBottom,halfWidthTop,y0,y1,cx,chamfer]; ring = chamfered trapezoid, sharp creases between stations
function bkFacetG(st,cap=true,o={}){const sub=o.sub??1,CN=o.cols??1,bu=o.bulge??0,n=8,
 ring=([z,B,Tw,y0,y1,cx,c,sk=0])=>{c=Math.min(c,(y1-y0)*.4,B*.95,Tw*.95);const ct=cx+sk;return[cx+B,y0+c,z,ct+Tw,y1-c,z,ct+Tw-c*.8,y1,z,ct-Tw+c*.8,y1,z,ct-Tw,y1-c,z,cx-B,y0+c,z,cx-B+c*.8,y0,z,cx+B-c*.8,y0,z]},
 R0=st.map(ring),m=R0.length,rows=[];
 // smooth (Catmull-Rom) interpolation of every ring vertex along the body; the 8 panel edges stay sharp creases
 for(let i=0;i<m-1;i++)for(let s=0;s<sub;s++){const u=s/sub,r=[];for(let k=0;k<24;k++)r.push(bkCR(R0[Math.max(0,i-1)][k],R0[i][k],R0[i+1][k],R0[Math.min(m-1,i+2)][k],u));rows.push(r)}
 rows.push(R0[m-1].slice());
 const pos=[],uv=[],idx=[],V3=T.Vector3;let vc=0;
 const cen=r=>{let x=0,y=0,z=0;for(let k=0;k<n;k++){x+=r[k*3]/n;y+=r[k*3+1]/n;z+=r[k*3+2]/n}return[x,y,z]};
 for(let k=0;k<n;k++){const k2=(k+1)%n,base=vc;
  rows.forEach((r,ri)=>{const c=cen(r),ax=r[k*3],ay=r[k*3+1],az=r[k*3+2],bx=r[k2*3],by=r[k2*3+1],bz=r[k2*3+2],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1;let nx=dy/L,ny=-dx/L;if(nx*((ax+bx)/2-c[0])+ny*((ay+by)/2-c[1])<0){nx=-nx;ny=-ny}
   for(let j=0;j<=CN;j++){const t=j/CN,bg=bu*Math.sin(PI*t)*L;pos.push(ax+dx*t+nx*bg,ay+dy*t+ny*bg,az+(bz-az)*t);uv.push((k+t)/n,ri/(rows.length-1));vc++}});
  const q=[];for(let ri=0;ri<rows.length-1;ri++)for(let j=0;j<CN;j++){const a=base+ri*(CN+1)+j,b=a+1,c2=a+CN+1,d=c2+1;q.push(a,b,c2,b,d,c2)}
  // orient outward using the middle quad
  {const a=q[Math.floor(q.length/12)*6],b=q[Math.floor(q.length/12)*6+1],c2=q[Math.floor(q.length/12)*6+2],P=i=>new V3(pos[i*3],pos[i*3+1],pos[i*3+2]),nm=P(b).sub(P(a)).cross(P(c2).sub(P(a))),mid=P(a).add(P(b)).add(P(c2)).multiplyScalar(1/3),cc=cen(rows[Math.min(rows.length-1,Math.floor(Math.floor(q.length/12)/CN))]);
   if(nm.dot(mid.sub(new V3(...cc)))<0)for(let i=0;i<q.length;i+=3){const t=q[i+1];q[i+1]=q[i+2];q[i+2]=t}}
  idx.push(...q)}
 if(cap)for(const ri of[0,rows.length-1]){const r=rows[ri],c=cen(r),b0=vc;for(let k=0;k<n;k++){pos.push(r[k*3],r[k*3+1],r[k*3+2]);uv.push(k/n,ri?1:0);vc++}
  const sgn=ri?1:-1;for(let k=1;k<n-1;k++){const A=new V3(r[0],r[1],r[2]),B=new V3(r[k*3],r[k*3+1],r[k*3+2]),C=new V3(r[k*3+3],r[k*3+4],r[k*3+5]),nm=B.sub(A).cross(C.sub(A)),oz=ri?(rows[ri][2]-rows[ri-1][2]):(rows[0][2]-rows[1][2]);
   if(nm.z*oz<0)idx.push(b0,b0+k+1,b0+k);else idx.push(b0,b0+k,b0+k+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
const bkFacet=(st,mt,par=lean,cap,o)=>mesh(bkFacetG(st,cap,o),mt,par);
// carrosserie tendue : surface portée par des rails 3D (lissée le long des rails, pli franc mais adouci à chaque rail, légère galbe entre deux) ;
// lip = retour vers l'intérieur sur les deux bords, pour que la tôle ait une épaisseur ; sx = côté (les x des rails sont donnés pour le côté +)
function bkRails(rails,mt,sx=1,{nu=QL>0?6:3,bulge=.05,lip=.018,par=lean}={}){
 const m=rails[0].length,shift=(R,d)=>R.map(([x,y,z])=>[Math.max(0,x-d),y,z]),Q=lip?[shift(rails[0],lip),...rails,shift(rails[rails.length-1],lip)]:rails;
 const at_=(R,i,u)=>[0,1,2].map(k=>bkCR(R[Math.max(0,i-1)][k],R[i][k],R[i+1][k],R[Math.min(m-1,i+2)][k],u));
 const vs=QL>0?[0,.05,.28,.5,.72,.95]:[0,.08,.5,.92],pos=[],uv=[],idx=[],V3=T.Vector3,NU=(m-1)*nu,S1=Q.length-1;let W=0;
 for(let a=0;a<=NU;a++){const i=Math.min(m-2,Math.floor(a/nu)),u=a/nu-i,P=Q.map(R=>at_(R,i,u)),u2=Math.min(1,u+.02),u1=u2-.04,T_=Q.map(R=>{const p=at_(R,i,Math.max(0,u1)),q=at_(R,i,u2);return[q[0]-p[0],q[1]-p[1],q[2]-p[2]]});W=0;
  const add=(x,y,z,v)=>{pos.push(x*sx,y,z);uv.push(a/NU,v);W++};
  for(let k=0;k<S1;k++){const A=P[k],B=P[k+1],d=new V3(B[0]-A[0],B[1]-A[1],B[2]-A[2]),L=d.length(),t=new V3(...T_[k]).add(new V3(...T_[k+1])),n=d.clone().cross(t).normalize();
   let my=0;for(const p_ of P)my+=p_[1]/P.length;if(n.x*(A[0]+B[0])*.5+n.y*((A[1]+B[1])*.5-my)*.6<0)n.negate();const b=lip&&(k===0||k===S1-1)?0:bulge*L;
   for(const v of vs){const g=b*4*v*(1-v);add(A[0]+d.x*v+n.x*g,A[1]+d.y*v+n.y*g,A[2]+d.z*v+n.z*g,(k+v)/S1)}}
  const E=P[S1];add(E[0],E[1],E[2],1)}
 for(let a=0;a<NU;a++)for(let j=0;j<W-1;j++){const p0=a*W+j,p1=p0+1,p2=p0+W,p3=p2+1;idx.push(p0,p1,p2,p1,p3,p2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 // orientation : les normales doivent s'écarter du plan médian et de la hauteur moyenne
 {const N_=g.attributes.normal,P_=g.attributes.position;let my=0,q=0;for(let i=0;i<P_.count;i++)my+=P_.getY(i)/P_.count;for(let i=0;i<P_.count;i++)q+=N_.getX(i)*P_.getX(i)+N_.getY(i)*(P_.getY(i)-my)*.6;if(q<0){for(let i=0;i<idx.length;i+=3){const t=idx[i+1];idx[i+1]=idx[i+2];idx[i+2]=t}g.setIndex(idx);g.computeVertexNormals()}}
 return mesh(g,mt,par)}
const bkPair=(rails,mt,o)=>{const R={};for(const sx of[-1,1])R[sx]=bkRails(rails,mt,sx,o);return R};
// textures: drilled disc, chain links, radiator core, tyre
const discT=tex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#b9bcc2';x.beginPath();x.arc(128,128,127,0,PI*2);x.arc(128,128,82,0,PI*2,true);x.fill();
 for(let i=0;i<360;i++){x.fillStyle=`rgba(${i%2?60:255},${i%2?60:255},${i%2?60:255},.05)`;x.beginPath();x.arc(128,128,126-(i%45),0,PI*2);x.stroke()}
 for(let k=0;k<3;k++)for(let i=0;i<18;i++){const a=i/18*PI*2+k*.12,r=94+k*12;x.clearRect(128+Math.cos(a)*r-3,128+Math.sin(a)*r-3,6,6)}
 x.fillStyle='#1a1b1d';x.beginPath();x.arc(128,128,82,0,PI*2);x.arc(128,128,30,0,PI*2,true);x.fill();
 for(let i=0;i<6;i++){const a=i/6*PI*2;x.clearRect(128+Math.cos(a)*56-12,128+Math.sin(a)*56-12,24,24)}});
const discM=Ph(0xffffff,{map:discT,metalness:1,roughness:.3,alphaTest:.5,side:T.DoubleSide});
const chainT=tex(64,16,(x,w,h)=>{x.fillStyle='#0c0c0e';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){const px=i*16;x.fillStyle=i%2?'#74767c':'#93959b';x.fillRect(px+1,1,14,3);x.fillRect(px+1,12,14,3);x.fillStyle='#2a2b2f';x.fillRect(px+2,4,12,8);x.fillStyle='#b4b6bc';x.beginPath();x.arc(px+4,8,2,0,PI*2);x.arc(px+12,8,2,0,PI*2);x.fill()}});chainT.wrapS=chainT.wrapT=T.RepeatWrapping;
const chainM=Ph(0xffffff,{map:chainT,metalness:.9,roughness:.45});
const bkPlateT=tex(256,128,(x,w,h)=>{x.fillStyle='#e9e7de';x.fillRect(0,0,w,h);x.fillStyle='#1b3f9a';x.fillRect(0,0,22,h);x.fillStyle='#fff';x.font='700 12px Arial';x.textAlign='center';x.fillText('F',11,h*.5+4);
 x.fillStyle='#141414';x.font='900 50px "Arial Narrow",Arial,sans-serif';x.textBaseline='middle';x.fillText('AA-000-AA',w*.54,h*.52);x.strokeStyle='#141414';x.lineWidth=5;x.strokeRect(2.5,2.5,w-5,h-5);x.fillStyle='rgba(60,50,40,.12)';for(let i=0;i<260;i++)x.fillRect(bkr()*w,h*.55+bkr()*h*.45,2+bkr()*3,1+bkr()*2)});
const plateM=Ph(0xffffff,{map:bkPlateT,roughness:.45,metalness:0});
const radT=tex(256,256,(x,w,h)=>{x.fillStyle='#0b0b0c';x.fillRect(0,0,w,h);x.strokeStyle='#3a3c42';x.lineWidth=1;for(let i=0;i<w;i+=2){x.beginPath();x.moveTo(i+.5,8);x.lineTo(i+.5,h-8);x.stroke()}x.fillStyle='#040404';for(let j=8;j<h-8;j+=14)x.fillRect(0,j,w,3);x.strokeStyle='#585a60';x.lineWidth=2;for(let j=8;j<h-8;j+=14){x.beginPath();x.moveTo(0,j+10);x.lineTo(w,j+10);x.stroke()}x.fillStyle='#2a2b2f';x.fillRect(0,0,w,8);x.fillRect(0,h-8,w,8);x.fillRect(0,0,8,h);x.fillRect(w-8,0,8,h)});
// tyre: sidewall lettering + tread pattern (also used as bump map); canvas is wide so 1 px ~ 1 mm
const tyreT=tex(2048,256,(x,w,h)=>{x.fillStyle='#151516';x.fillRect(0,0,w,h);
 x.strokeStyle='#0a0a0b';x.lineWidth=2;for(let i=0;i<96;i++){const px=i/96*w;for(const s of[-1,1]){x.beginPath();x.moveTo(px,h*.5);x.lineTo(px+s*-18,h*.5+s*h*.15);x.lineTo(px+s*-26,h*.5+s*h*.22);x.stroke()}}
 x.lineWidth=3;for(const yy of[.44,.56]){x.beginPath();x.moveTo(0,h*yy);x.lineTo(w,h*yy);x.stroke()}
 x.fillStyle='#1d1e20';x.font='700 22px Arial,sans-serif';x.textBaseline='middle';x.fillText('SPORT RADIAL   TUBELESS   120/70 ZR17 M/C (58W)   ROTATION ->   '.repeat(3),20,h*.84);
 x.save();x.font='900 40px Arial,sans-serif';x.fillStyle='#262729';x.fillText('BATTLAX  HYPERSPORT   BATTLAX  HYPERSPORT   ',w*.3,h*.15);x.restore();
 x.fillStyle='#212224';x.fillRect(0,h*.06,w,2);x.fillRect(0,h*.94,w,2)});tyreT.wrapS=T.RepeatWrapping;
const tyreM=Ph(0xffffff,{map:tyreT,bumpMap:tyreT,bumpScale:1.2,metalness:0,roughness:.88});
// suspension groups: front (fork lowers + wheel) slides along the fork axis, rear swings about the pivot
const WR=.31,FZ=.74,RZ=-.725,FT=V(0,1.0,.47),FA=V(0,WR,FZ),FD=new T.Vector3().subVectors(FT,FA).normalize(),PV=V(0,.46,-.17);
const frontS=new T.Group();frontS.position.copy(FA);lean.add(frontS);
const rearS=new T.Group();rearS.position.copy(PV);lean.add(rearS);
const wheels=[];
// slim twin-Y spokes: five pairs, each pair diverging from the hub and rejoining the rim; machined (lighter) edges come from the bevel
const bkSpoke=(()=>{const gs=[];const mk=(a0,a1,w0,w1)=>{const r0=.05,r1=.216,P=[[a0-w0,r0],[a0+w0,r0],[a1+w1,r1],[a1-w1,r1]],sh=new T.Shape();P.forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));
  const g=new T.ExtrudeGeometry(sh,{depth:.016,bevelEnabled:true,bevelThickness:.004,bevelSize:.003,bevelSegments:2,curveSegments:1});g.translate(0,0,-.008);g.rotateY(PI/2);return g};
 const stem=(()=>{const sh=new T.Shape();[[-.015,.05],[.015,.05],[.018,.115],[-.018,.115]].forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));const g=new T.ExtrudeGeometry(sh,{depth:.016,bevelEnabled:true,bevelThickness:.004,bevelSize:.003,bevelSegments:2,curveSegments:1});g.translate(0,0,-.008);g.rotateY(PI/2);return g})();
 const leg=(sg)=>{const P=[[sg*.003-.012,.11],[sg*.003+.012,.11],[sg*.062+.017,.216],[sg*.062-.017,.216]],sh=new T.Shape();P.forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));const g=new T.ExtrudeGeometry(sh,{depth:.016,bevelEnabled:true,bevelThickness:.004,bevelSize:.003,bevelSegments:2,curveSegments:1});g.translate(0,0,-.008);g.rotateY(PI/2);return g};
 const base=[stem,leg(-1),leg(1)];
 // a short web joining the two legs at the hub
 const web=new T.CylinderGeometry(.062,.07,.026,20);web.rotateZ(PI/2);
 for(let k=0;k<5;k++)for(const b of base){const g=b.clone();g.rotateX(k/5*PI*2+.2);gs.push(g)}
 gs.push(web);return mergeGeometries(gs.map(q=>q.index?q.toNonIndexed():q))})();
const bkTyreProf=(R,w)=>{const k=w/.058,c=[[-.04,-.088],[-.054,-.076],[-.058,-.05],[-.053,-.026],[-.038,-.01],[-.018,-.002],[0,0],[.018,-.002],[.038,-.01],[.053,-.026],[.058,-.05],[.054,-.076],[.04,-.088]];
 return new T.SplineCurve(c.map(([a,d])=>new T.Vector2(a*k,R+d))).getPoints(30).map(p=>[p.y,p.x])};
function wheel(par,pos,w,front){const g=new T.Group();g.position.copy(pos);par.add(g);wheels.push(g);
 lathe(bkTyreProf(WR,w),tyreM,g,72);
 lathe([[WR-.09,-w*.92],[WR-.083,-w*.86],[WR-.092,-w*.7],[WR-.103,-w*.3],[WR-.105,0],[WR-.103,w*.3],[WR-.092,w*.7],[WR-.083,w*.86],[WR-.09,w*.92]],wheelM,g,64);
 for(const sx of[-1,1])put(mesh(new T.TorusGeometry(WR-.084,.0035,6,64),alu,g),sx*w*.86,0,0,0,PI/2);
 const sp=mesh(bkSpoke,wheelM,g);sp.position.x=front?-.004:0;
 put(mesh(new T.CylinderGeometry(.052,.058,w*1.5,28),wheelM,g),0,0,0,0,0,PI/2);
 for(const sx of[-1,1]){put(mesh(new T.CylinderGeometry(.03,.03,w*1.9,20),satin,g),0,0,0,0,0,PI/2)}
 if(front){for(const sx of[-1,1]){put(mesh(new T.CylinderGeometry(.155,.155,.006,64),discM,g),sx*.078,0,0,0,0,PI/2);put(mesh(new T.CylinderGeometry(.066,.066,.012,24),satin,g),sx*.072,0,0,0,0,PI/2);
   // disc carrier ring + floating bobbins
   put(mesh(new T.CylinderGeometry(.088,.088,.008,28,1,true),satin,g),sx*.078,0,0,0,0,PI/2);
   for(let i=0;i<6;i++){const a=i/6*PI*2+.3;put(mesh(new T.CylinderGeometry(.0085,.0085,.016,8),alu,g),sx*.078,Math.sin(a)*.088,Math.cos(a)*.088,0,0,PI/2)}}}
 else{put(mesh(new T.CylinderGeometry(.12,.12,.006,48),discM,g),-.085,0,0,0,0,PI/2);
  for(let i=0;i<5;i++){const a=i/5*PI*2;put(mesh(new T.CylinderGeometry(.009,.009,.016,8),alu,g),-.085,Math.sin(a)*.07,Math.cos(a)*.07,0,0,PI/2)}
  const tg=[];const base=new T.CylinderGeometry(.095,.095,.01,40);base.rotateZ(PI/2);tg.push(base);for(let i=0;i<41;i++){const b=new T.BoxGeometry(.008,.02,.012);b.translate(0,.102,0);b.rotateX(i/41*PI*2);tg.push(b)}
  put(mesh(mergeGeometries(tg.map(q=>q.index?q.toNonIndexed():q)),satin,g),.1,0,0)}
 return g}
// front end
const wheelF=wheel(frontS,V(0,0,0),.058,true);
// front fender: swept arch over the tyre, sharp beak, stays to the fork lowers
{const st=[];for(let i=0;i<=9;i++){const f=i/9,th=.78+f*1.5,R=WR+.02-.004*Math.sin(f*PI),tw=.026+.05*Math.sin(f*PI*.9+.2);st.push([0,R*Math.sin(th),R*Math.cos(th),PI/2+th,.052+.02*Math.sin(f*PI*.8+.3),.012,.008,3.2])}
 bkLoft(st,plas,frontS,{sub:3,N:26});
 for(const sx of[-1,1])bx(V(sx*.092,.17,-.085),V(sx*.078,.315,.03),.012,.045,plas,frontS)}
// fork: fixed polished stanchions (gold) + black sliders moving with the wheel, radial calipers, axle
for(const sx of[-1,1]){const lo=V(sx*.098,0,0).addScaledVector(FD,.02),hi=V(sx*.098,0,0).addScaledVector(FD,.31);
 limb(lo,hi,.031,graph,frontS);
 bkRB(.034,.065,.07,.014,graph,frontS).position.set(sx*.098,.0,-.005);
 put(mesh(new T.CylinderGeometry(.021,.021,.03,18),alu,frontS),sx*.123,0,0,0,0,PI/2);
 const cal=new T.Group();cal.position.set(sx*.113,.085,-.12);cal.rotation.x=.55;frontS.add(cal);bkRB(.046,.125,.075,.02,graph,cal);bkRB(.049,.03,.022,.008,alu,cal).position.set(0,.025,.045);
 for(const yy of[-.02,.03])put(mesh(new T.CylinderGeometry(.007,.007,.05,10),alu,cal),0,yy,-.0,0,0,PI/2)}
for(const sx of[-1,1]){const top=V(sx*.098,0,0).add(FT).addScaledVector(FD,.03),bot=V(sx*.098,0,0).add(FA).addScaledVector(FD,.2);tube(bot,top,.0215,stanch);
 const cap=put(mesh(new T.CylinderGeometry(.027,.027,.02,18),alu),top.x,top.y+.012,top.z);cap.quaternion.setFromUnitVectors(UP,FD);
 const ab=mesh(new T.CylinderGeometry(.028,.034,.14,16),graph);orient(ab,V(sx*.098,0,0).add(FA).addScaledVector(FD,.205),V(sx*.098,0,0).add(FA).addScaledVector(FD,.3))}
{const q=new T.Quaternion().setFromUnitVectors(UP,FD);for(const k of[0,.2]){const c=FT.clone().addScaledVector(FD,-k);const o=bkRB(.25,.036,.088,.016,k?graph:satin,lean,3);o.position.copy(c);o.quaternion.copy(q)}
 tube(FT.clone().addScaledVector(FD,-.24),FT.clone().addScaledVector(FD,.03),.035,graph)}
// headlight: compact cowl with stacked LED units, DRL, flyscreen, indicators
// angular cowl: tall faceted mask, narrower at the bottom, with small side flaps under the indicators
const maskM=plas.clone();maskM.side=T.DoubleSide;
bkPair([[[0,1.02,.65],[0,.972,.712],[0,.9,.742],[0,.83,.75],[0,.772,.724]],[[.046,1.016,.646],[.062,.967,.704],[.064,.9,.733],[.054,.83,.741],[.026,.775,.72]],
 [[.082,1.004,.592],[.114,.95,.632],[.116,.888,.655],[.09,.822,.672],[.044,.766,.68]],[[.07,.985,.49],[.1,.94,.51],[.1,.88,.525],[.076,.82,.55],[.036,.76,.59]]],maskM,{lip:0,bulge:.03});
bkLoft([LS(.47,.83,.99,.06,0,3),LS(.6,.8,.99,.085,0,3),LS(.68,.8,.95,.07,0,3)],graph,lean,{sub:2,N:16});
put(bkRB(.1,.068,.034,.014,graph),0,.945,.716,-.2);put(bkRB(.082,.05,.016,.01,lensM),0,.945,.733,-.2);
put(bkRB(.1,.062,.034,.014,graph),0,.857,.748,-.03);put(bkRB(.08,.046,.016,.01,lensM),0,.857,.763,-.03);
for(const sx of[-1,1]){put(bkRB(.007,.1,.01,.003,lensM),sx*.071,.905,.728,-.1,0,sx*-.06);
 put(bkRB(.007,.036,.01,.003,lensM),sx*.055,.822,.74,.1,0,sx*-.42);
 tube(V(sx*.1,.925,.6),V(sx*.13,.915,.65),.006,graph);
 bkRB(.032,.028,.05,.012,sx<0?ambN:ambP,lean).position.set(sx*.14,.912,.665);}
{const vm=visor.clone();vm.side=T.DoubleSide;bkPair([[[0,1.098,.5],[0,1.075,.575],[0,1.024,.652]],[[.05,1.092,.5],[.052,1.069,.572],[.045,1.02,.648]],[[.086,1.05,.49],[.09,1.035,.545],[.08,1.006,.594]]],vm,{lip:0,bulge:.04})}
// TFT dash
const dashC=document.createElement('canvas');dashC.width=256;dashC.height=148;const dashX=dashC.getContext('2d'),dashT=new T.CanvasTexture(dashC);dashT.colorSpace=T.SRGBColorSpace;dashT.anisotropy=ANI;
dashM.map=dashT;dashM.emissiveMap=dashT;dashM.color.setHex(0xffffff);dashM.emissive.setHex(0xffffff);
function drawDash(kmh,gear,rpm,brk){const x=dashX,w=256,h=148;x.fillStyle='#05070a';x.fillRect(0,0,w,h);
 const n=24;for(let i=0;i<n;i++){const on=i/n<rpm;x.fillStyle=on?(i>n*.8?'#ff3b1f':i>n*.6?'#ffb020':'#5fd0ff'):'#1a2229';x.fillRect(12+i*9.6,12+Math.max(0,(i-12))*0,7,14+i*.5)}
 x.fillStyle='#eef6ff';x.font='700 68px Saira,Arial,sans-serif';x.textAlign='right';x.textBaseline='alphabetic';x.fillText(String(kmh),168,104);
 x.font='600 16px Saira,Arial,sans-serif';x.fillStyle='#8aa4b8';x.fillText('km/h',168,124);
 x.textAlign='center';x.font='800 46px Saira,Arial,sans-serif';x.fillStyle=gear==='N'?'#3ee07a':'#eef6ff';x.fillText(gear,214,100);x.font='600 13px Saira,Arial,sans-serif';x.fillStyle='#8aa4b8';x.fillText('GEAR',214,120);
 x.fillStyle='#8aa4b8';x.textAlign='left';x.font='600 13px Saira,Arial,sans-serif';x.fillText('GSX-8S',14,138);if(brk){x.fillStyle='#ff3b1f';x.fillText('ABS',80,138)}
 dashT.needsUpdate=true}
{const d=put(bkRB(.16,.1,.03,.012,graph),0,1.09,.53,.6);put(mesh(new T.PlaneGeometry(.142,.082),dashM,d),0,0,-.0156,0,PI)}
// handlebar, grips, levers, mirrors, reservoirs, brake lines
curveT([V(-.37,1.04,.4),V(-.2,1.03,.43),V(0,1.02,.45),V(.2,1.03,.43),V(.37,1.04,.4)],.011,steel,lean,24);
const mrS=(w,h)=>{const s=new T.Shape();for(let i=0;i<40;i++){const t=i/40*PI*2,c=Math.cos(t),sn=Math.sin(t);const x=w*Math.sign(c)*Math.abs(c)**.62*(1+.1*sn),y=h*Math.sign(sn)*Math.abs(sn)**.62;i?s.lineTo(x,y):s.moveTo(x,y)}s.closePath();return s};
for(const sx of[-1,1]){tube(V(sx*.27,1.037,.415),V(sx*.37,1.04,.4),.017,rubber);for(let i=0;i<5;i++)put(mesh(new T.TorusGeometry(.0175,.0025,5,14),rubber),sx*(.285+i*.017),1.0385+i*.0003,.411-i*.0027,0,PI/2-.15);
 put(mesh(new T.CylinderGeometry(.02,.02,.025,16),alu),sx*.385,1.04,.398,0,0,PI/2);
 bkRB(.05,.045,.05,.016,graph).position.set(sx*.24,1.04,.42);curveT([V(sx*.24,1.04,.44),V(sx*.3,1.03,.48),V(sx*.37,1.02,.47)],.006,satin,lean,8);
 bkRB(.04,.034,.045,.014,graph).position.set(sx*.19,1.075,.42);bkRB(.03,.03,.04,.01,satin).position.set(sx*.2,1.04,.45);
 curveT([V(sx*.2,1.05,.43),V(sx*.22,1.15,.42),V(sx*.27,1.22,.39)],.006,graph,lean,10);
 const mr=new T.Group();mr.position.set(sx*.3,1.235,.385);mr.rotation.set(.2,sx*-.25,0);lean.add(mr);
 const mg=new T.ExtrudeGeometry(mrS(.058,.04),{depth:.012,bevelEnabled:true,bevelThickness:.011,bevelSize:.009,bevelSegments:5,curveSegments:16});mg.translate(0,0,-.006);mesh(mg,plas,mr);
 const gg=new T.ShapeGeometry(mrS(.056,.038),20),gp=gg.attributes.position,gu=gg.attributes.uv;for(let i=0;i<gp.count;i++)gu.setXY(i,gp.getX(i)/.112+.5,gp.getY(i)/.076+.5);
 const gl2=put(new T.Mesh(gg,mirM),0,0,-.0215,0,PI);mr.add(gl2);
 curveT([V(sx*.22,1.04,.44),V(sx*.17,.95,.53),V(sx*.13,.7,.56)],.0045,graph,lean,16)}
curveT([V(.17,.72,.56),V(.12,.5,.62)],.0045,graph,lean,6);
// réservoir : arête centrale plate, épaules marquées, flancs creusés pour les genoux
gloss.side=T.DoubleSide;
bkPair([[[0,.868,-.125],[0,.96,0],[0,1.045,.12],[0,1.084,.25],[0,1.074,.38],[0,1.02,.5],[0,.962,.575]],
 [[.03,.866,-.125],[.05,.954,0],[.068,1.034,.12],[.078,1.07,.25],[.078,1.058,.38],[.066,1.006,.5],[.046,.95,.575]],
 [[.056,.838,-.128],[.09,.905,0],[.112,.962,.12],[.134,.992,.25],[.142,.985,.38],[.124,.952,.5],[.092,.915,.575]],
 [[.06,.8,-.13],[.088,.83,0],[.096,.84,.12],[.112,.85,.25],[.12,.85,.38],[.11,.85,.5],[.08,.85,.575]],
 [[.04,.775,-.13],[.07,.78,0],[.08,.78,.12],[.085,.78,.25],[.085,.78,.38],[.08,.79,.5],[.06,.8,.575]]],gloss,{lip:0,bulge:.045});
put(mesh(new T.CylinderGeometry(.04,.042,.012,28),alu),0,1.09,.285,-.04);put(mesh(new T.CylinderGeometry(.03,.03,.014,24),graph),0,1.095,.285,-.04);
for(let i=0;i<5;i++){const a=i/5*PI*2+.3;put(mesh(new T.CylinderGeometry(.0032,.0032,.014,6),satin),Math.cos(a)*.0355,1.0925,.285+Math.sin(a)*.0355,-.04)}
bkLoft([LS(.5,.8,.93,.07,0,3),LS(.35,.74,.86,.1,0,3),LS(.1,.72,.82,.085,0,3),LS(-.05,.74,.8,.07)],plas,lean,{sub:3,N:24});
// écopes : fer de lance vers l'avant, deux plis qui convergent à la pointe ; en dessous, joue de radiateur étroite à ouïe
const SHR=bkPair([[[.112,.955,.055],[.136,.978,.2],[.156,.978,.36],[.154,.952,.51],[.132,.9,.655]],
 [[.116,.92,.045],[.146,.925,.19],[.196,.922,.35],[.196,.902,.5],[.138,.888,.66]],
 [[.115,.872,.035],[.144,.846,.17],[.193,.806,.33],[.19,.815,.495],[.136,.874,.658]],
 [[.108,.842,.03],[.13,.79,.15],[.166,.722,.315],[.168,.752,.485],[.128,.864,.65]]],gloss,{bulge:.035});
bkPair([[[.15,.79,.6],[.166,.735,.565],[.168,.64,.555],[.142,.52,.49]],[[.156,.78,.575],[.19,.72,.505],[.192,.63,.49],[.152,.515,.455]],[[.15,.76,.53],[.176,.715,.41],[.176,.62,.405],[.142,.525,.41]]],plas,{bulge:.05});
for(const sx of[-1,1]){for(let i=0;i<3;i++)put(bkRB(.006,.05,.012,.0025,rubber),sx*.19,.7-i*.045,.45-i*.004,-.75,0,sx*.03);
 for(const[x,y,z]of[[.172,.95,.4],[.13,.945,.13],[.183,.78,.39]])put(mesh(new T.CylinderGeometry(.007,.007,.008,6),satin),sx*x,y,z,0,0,PI/2)}
// decals: grey SUZUKI + outlined 8S, projected onto the outer faces of the tank shrouds so they never overhang the bodywork; SUZUKI on the engine cover
const rdDecM=m=>new T.MeshStandardMaterial({map:m,transparent:true,roughness:.5,metalness:.35,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
const DEC_K=1422,DEC_Z=.43,DEC_Y=.82;
const shroudDecal=sx=>{const g=SHR[sx].geometry.toNonIndexed(),P=g.attributes.position,Nn=g.attributes.normal,pos=[],nor=[],uv=[];
 for(let i=0;i<P.count;i+=3){if((Nn.getX(i)+Nn.getX(i+1)+Nn.getX(i+2))*sx<1)continue;
  for(let k=i;k<i+3;k++){pos.push(P.getX(k),P.getY(k),P.getZ(k));nor.push(Nn.getX(k),Nn.getY(k),Nn.getZ(k));uv.push(.5-sx*(P.getZ(k)-DEC_Z)*DEC_K/512,.5+(P.getY(k)-DEC_Y)*DEC_K/512)}}
 const d=new T.BufferGeometry();d.setAttribute('position',new T.Float32BufferAttribute(pos,3));d.setAttribute('normal',new T.Float32BufferAttribute(nor,3));d.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return d};
for(const sx of[1,-1])mesh(shroudDecal(sx),rdDecM(tex(512,512,(x,w,h)=>{const px=z=>w/2-sx*(z-DEC_Z)*DEC_K,py=y=>h/2-(y-DEC_Y)*DEC_K;x.clearRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';
 x.save();x.translate(px(.445),py(.945));x.rotate(sx*.07);x.font='italic 800 32px "Arial Black",Arial,sans-serif';x.fillStyle='#c3c7ce';x.fillText('S U Z U K I',0,0,210);x.restore();
 x.font='italic 700 150px Georgia,"Times New Roman",serif';x.lineJoin='round';x.strokeStyle='#b4b8c0';x.lineWidth=7;x.strokeText('8S',px(.452),py(.857),180);x.strokeStyle='#17181b';x.lineWidth=2;x.strokeText('8S',px(.452),py(.857),180)})));
{const t=tex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#9a9ea6';x.font='900 36px "Arial Black",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.save();x.translate(128,128);x.rotate(-.18);x.fillText('SUZUKI',0,0);x.restore()});
 const pl=mesh(new T.CircleGeometry(.1,32),rdDecM(t));pl.position.set(-.2195,.45,-.03);pl.rotation.y=-PI/2}
// radiator: finned core + end tanks + frame, coolant hoses; each side is covered by an angular shroud with filleted edges and slanted vent slots
{const radM=new T.MeshStandardMaterial({map:radT,bumpMap:radT,bumpScale:1.6,roughness:.55,metalness:.55});
 const core=put(bkRB(.272,.23,.066,.012,radM),0,.64,.455,-.12);
 const fr=put(bkRB(.292,.012,.074,.005,graph),0,.762,.452,-.12);put(bkRB(.292,.012,.074,.005,graph),0,.518,.464,-.12);
 for(const sx of[-1,1]){put(bkRB(.016,.25,.07,.007,graph),sx*.148,.64,.455,-.12);put(mesh(new T.CylinderGeometry(.011,.011,.03,12),alu),sx*.148,.775,.45,0,0,PI/2).scale.set(1,1,1);
  curveT([V(sx*.15,.77,.44),V(sx*.17,.83,.38),V(sx*.13,.9,.28),V(sx*.1,.93,.2)],.012,rubber,lean,22);
  curveT([V(sx*.15,.52,.465),V(sx*.17,.47,.4),V(sx*.12,.42,.3)],.012,rubber,lean,16);
  for(const yy of[.77,.9])put(mesh(new T.CylinderGeometry(.0145,.0145,.014,10),satin),sx*(yy<.8?.158:.126),yy<.8?.8:yy,yy<.8?.41:.28,0,0,PI/2).scale.set(1,1,1)}}
// seat, pillion, tail, side covers, tail light
bkLoft([LS(-.07,.79,.868,.06,0,2.6),LS(-.14,.775,.852,.105,0,2.7),LS(-.24,.765,.845,.146,0,2.8),LS(-.35,.775,.856,.146,0,2.8),LS(-.42,.8,.888,.122,0,2.7),LS(-.45,.83,.9,.1,0,2.6)],seatM,lean,{sub:4,N:28,uS:1,vS:1});
bkLoft([LS(-.43,.85,.912,.09,0,2.6),LS(-.5,.858,.934,.118,0,2.7),LS(-.62,.885,.962,.104,0,2.7),LS(-.72,.915,.985,.08,0,2.6),LS(-.77,.94,.985,.055,0,2.4)],seatM,lean,{sub:4,N:26});
// coque arrière : lame relevée de chaque côté, dosseret central, feu à LED encastré
bkPair([[[.128,.8,-.2],[.13,.842,-.4],[.108,.912,-.62],[.066,.985,-.82],[.03,1.01,-.93]],[[.142,.778,-.19],[.15,.812,-.4],[.124,.88,-.62],[.074,.962,-.83],[.032,.998,-.945]],[[.118,.728,-.2],[.118,.768,-.4],[.092,.848,-.61],[.054,.94,-.82],[.026,.985,-.93]]],gloss,{bulge:.04,lip:.05});
bkLoft([LS(-.7,.9,.968,.066,0,2.8),LS(-.8,.94,1.0,.058,0,2.8),LS(-.9,.98,1.015,.036,0,2.6),LS(-.94,.992,1.01,.022,0,2.4)],plas,lean,{sub:3,N:22});
bkLoft([LS(-.3,.74,.79,.09,0,3),LS(-.55,.815,.87,.075,0,3),LS(-.8,.925,.955,.045,0,3)],graph,lean,{sub:2,N:16});
put(bkRB(.062,.012,.016,.005,tailM),0,.992,-.948,.35);for(const sx of[-1,1])put(bkRB(.012,.01,.05,.004,tailM),sx*.036,.988,-.928,-.25,sx*-.12);
// flancs sous la selle : triangle tendu entre le réservoir et le cadre
bkPair([[[.108,.83,-.01],[.124,.816,-.12],[.13,.795,-.27]],[[.122,.775,.01],[.144,.752,-.12],[.142,.748,-.29]],[[.108,.705,-.03],[.126,.668,-.13],[.116,.7,-.27]]],plas,{bulge:.05});
// frame (steel trellis, satin black), subframe, pivot plates, footpegs
for(const sx of[-1,1]){curveT([V(sx*.05,.97,.47),V(sx*.12,.9,.3),V(sx*.14,.78,.05),V(sx*.14,.6,-.12)],.023,steel,lean,24);
 curveT([V(sx*.05,.86,.5),V(sx*.11,.66,.42),V(sx*.13,.5,.3)],.019,steel,lean,14);
 bkRext([[-.06,.7],[-.24,.66],[-.28,.44],[-.22,.34],[-.08,.4],[-.02,.58]],.02,graph,.008,.04).position.x=sx*.145;
 curveT([V(sx*.135,.72,-.1),V(sx*.115,.755,-.36),V(sx*.075,.86,-.64)],.014,steel,lean,14);tube(V(sx*.14,.5,-.24),V(sx*.085,.825,-.56),.012,steel);tube(V(sx*.128,.61,-.37),V(sx*.122,.745,-.3),.01,steel);
 bkRext([[-.12,.5],[-.24,.485],[-.3,.4],[-.24,.345],[-.14,.37],[-.08,.43]],.012,alu,.004,.03).position.x=sx*.17;
 tube(V(sx*.17,.41,-.2),V(sx*.235,.41,-.2),.012,alu);put(mesh(new T.CylinderGeometry(.013,.013,.03,12),rubber),sx*.245,.41,-.2,0,0,PI/2);
 bkRext([[-.4,.62],[-.5,.58],[-.52,.48],[-.44,.46]],.01,graph,.003,.02).position.x=sx*.14;tube(V(sx*.14,.5,-.5),V(sx*.2,.5,-.5),.01,alu)}
put(mesh(new T.CylinderGeometry(.022,.022,.32,16),satin),PV.x,PV.y,PV.z,0,0,PI/2);
// rear shock with coil spring
{const a=V(.0,.78,-.22),b=V(0,.47,-.34);tube(a,b,.016,satin);const d=new T.Vector3().subVectors(b,a),L=d.length(),pts=[];for(let i=0;i<=120;i++){const f=i/120,ang=f*PI*2*8;pts.push(new T.Vector3(Math.cos(ang)*.034,.03+f*(L-.08),Math.sin(ang)*.034))}
 const sp=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),240,.0055,6),Ph(0x8a1a12,{metalness:.5,roughness:.35}));sp.position.copy(a);sp.quaternion.setFromUnitVectors(UP,d.normalize());sp.rotateX(PI)}
// parallel-twin engine: crankcase, forward-tilted cylinders (head, fins, cover), clutch/alternator covers, sump
{bkLoft([LS(.26,.36,.5,.1,0,2.6),LS(.15,.3,.54,.155,0,2.7),LS(.0,.27,.57,.172,0,2.8),LS(-.14,.29,.54,.165,0,2.8),LS(-.27,.35,.49,.12,0,2.6)],casing,lean,{sub:3,N:24});
 bkLoft([LS(.2,.22,.32,.1,0,2.6),LS(.06,.2,.34,.12,0,2.6),LS(-.1,.24,.32,.09,0,2.6)],casing,lean,{sub:3,N:20});
 for(const sx of[-1,1]){put(mesh(new T.CylinderGeometry(.04,.04,.1,18),graph),sx*.06,.3,.2);}
 const cy=new T.Group();cy.position.set(0,.62,.2);cy.rotation.x=.45;lean.add(cy);
 bkRB(.34,.2,.2,.04,casing,cy).position.y=-.04;
 for(let i=0;i<4;i++)bkRB(.35,.007,.212,.003,casing,cy,1).position.y=-.03+i*.03;
 bkRB(.35,.08,.225,.03,satin,cy).position.y=.12;
 bkRB(.335,.07,.2,.03,gloss,cy).position.y=.19;
 for(const sx of[-1,1])put(mesh(new T.CylinderGeometry(.016,.016,.05,12),alu,cy),sx*.1,.225,.0);
 const cov=(sx,r,m)=>{const l=lathe([[0,.05],[r*.5,.05],[r*.88,.044],[r*.98,.03],[r*1.02,.01],[r*1.03,0]],m,lean,48);l.scale.x=1;if(sx<0){l.position.set(-.17,.45,-.03)}else{l.position.set(.17,.45,-.03);l.rotation.z=PI}return l};
 cov(-1,.13,casing);cov(1,.115,casing);
 for(let i=0;i<10;i++){const a=i/10*PI*2;put(mesh(new T.CylinderGeometry(.007,.007,.008,8),alu),-.222,.45+Math.sin(a)*.112,-.03+Math.cos(a)*.112,0,0,PI/2)}
 put(mesh(new T.CylinderGeometry(.04,.04,.012,20),alu),.222,.44,.1,0,0,PI/2);
 put(mesh(new T.CylinderGeometry(.06,.06,.08,22),graph),0,.33,.12,PI/2);
 // oil filter, cover bolts, finned cases, hoses and harness
 put(mesh(new T.CylinderGeometry(.036,.036,.08,18),satin),.05,.27,.24,PI/2);
 for(let i=0;i<8;i++){const a=i/8*PI*2;put(mesh(new T.CylinderGeometry(.006,.006,.008,6),alu),.222,.44+Math.sin(a)*.085,.1+Math.cos(a)*.085,0,0,PI/2)}
 for(const r of[.075,.1])put(mesh(new T.TorusGeometry(r,.0025,4,28),satin),-.222,.45,-.03,0,PI/2);
 for(let i=0;i<5;i++)put(bkRB(.012,.2,.01,.003,casing,lean,1),-.06+i*.03,.37,.34,.25);
 for(const sx of[-1,1]){curveT([V(sx*.11,.74,.3),V(sx*.13,.7,.4),V(sx*.1,.66,.46)],.011,rubber,lean,10);curveT([V(sx*.06,.62,.2),V(sx*.09,.55,.3),V(sx*.1,.5,.42)],.008,graph,lean,10)}
 curveT([V(-.1,.84,.06),V(-.04,.8,.1),V(.04,.8,.1),V(.1,.84,.05)],.006,graph,lean,12)}
// rear brake reservoir + hose, bar cables and hoses
{const rv=put(mesh(new T.CylinderGeometry(.02,.02,.055,14),graph),-.145,.575,-.19);put(mesh(new T.CylinderGeometry(.021,.021,.012,14),satin),-.145,.608,-.19);
 curveT([V(-.145,.55,-.19),V(-.17,.5,-.18),V(-.178,.43,-.2)],.0045,graph,lean,8)}
for(const sx of[-1,1]){curveT([V(sx*.25,1.045,.44),V(sx*.2,1.01,.5),V(sx*.12,.98,.53),V(sx*.07,.93,.5)],.0042,rubber,lean,14);curveT([V(sx*.3,1.02,.42),V(sx*.24,.99,.52),V(sx*.13,.95,.56),V(sx*.06,.9,.52)],.0042,graph,lean,14)}
// exhaust: bronze headers to the underbelly collector/muffler, exit on the right
for(const sx of[-1,1]){curveT([V(sx*.07,.68,.36),V(sx*.075,.55,.46),V(sx*.065,.3,.4),V(sx*.04,.19,.16),V(sx*.01,.17,.0)],.021,pipe,lean,40);put(mesh(new T.CylinderGeometry(.03,.03,.012,16),satin),sx*.07,.675,.365,.45)}
bkLoft([LS(.28,.12,.26,.09,0,2.6),LS(.1,.12,.27,.1,0,2.6),LS(-.1,.14,.27,.09,-.02,2.6)],pipe,lean,{sub:3,N:24,sw:true,uo:.3,vS:.3});
bkLoft([LS(-.04,.145,.275,.08,-.03,2.6),LS(-.18,.15,.285,.082,-.06,2.6),LS(-.3,.17,.29,.06,-.1,2.6),LS(-.34,.19,.28,.048,-.115,2.6)],Ph(0x15161a,{metalness:.8,roughness:.35}),lean,{sub:3,N:24});
put(mesh(new T.CylinderGeometry(.044,.044,.02,24),Ph(0x050505,{roughness:.9})),-.115,.235,-.345,PI/2);
// swingarm, chain, hugger, plate hanger (rear suspension group)
let wheelR;{const RA=V(0,WR,RZ).sub(PV);wheelR=wheel(rearS,RA,.09,false);
 const A=(z,y,hw,t,b,cx)=>[cx,y,z,0,hw,t,b,2.8];
 for(const sx of[-1,1]){bkLoft([A(.03,0,.03,.07,.07,sx*.13),A(-.12,-.035,.033,.065,.06,sx*.13),A(-.3,-.09,.028,.052,.05,sx*.13),A(RA.z+.0,RA.y,.022,.042,.042,sx*.13)],Ph(0x121315,{metalness:.5,roughness:.5}),rearS,{sub:3,N:20});
  bkRB(.012,.06,.05,.006,alu,rearS).position.set(sx*.158,RA.y,RA.z+.008);put(mesh(new T.CylinderGeometry(.02,.02,.012,14),alu,rearS),sx*.165,RA.y,RA.z+.0,0,0,PI/2)}
 bkRB(.28,.045,.06,.016,Ph(0x121315,{metalness:.5,roughness:.5}),rearS).position.set(0,-.075,-.25);
 // lèche-roue plaqué sur le pneu, solidaire du bras oscillant
 {const st=[];for(let i=0;i<=8;i++){const f=i/8,th=.95+f*1.15,R=WR+.022;st.push([0,RA.y+R*Math.sin(th),RA.z+R*Math.cos(th),PI/2+th,.066+.012*Math.sin(f*PI),.01,.007,3.4])}bkLoft(st,plas,rearS,{sub:2,N:22});
  for(const sx of[-1,1])bx(V(sx*.082,RA.y+.27,RA.z+.19),V(sx*.118,-.05,-.18),.012,.03,plas,rearS)}
 // support de plaque pendu à la coque arrière : bras, plaque, éclaireur, catadioptre, clignotants
 const hG=new T.Group();lean.add(hG);bkLoft([[0,.955,-.83,-.9,.03,.012,.012,3],[0,.89,-.905,-.75,.026,.011,.011,3],[0,.8,-.965,-.4,.03,.01,.01,3],[0,.74,-.985,-.2,.04,.008,.008,3]],plas,hG,{sub:3,N:18});
 const pl=put(bkRB(.19,.125,.01,.006,graph,hG),0,.7,-1.0,.3);bkRB(.04,.012,.02,.005,lensM,pl).position.set(0,.07,-.006);
 const pp=new T.Mesh(new T.PlaneGeometry(.155,.09),plateM);pp.position.set(0,0,-.0075);pp.rotation.y=PI;pl.add(pp);
 bkRB(.03,.016,.01,.004,tailM,pl).position.set(0,-.06,-.01);
 for(const sx of[-1,1]){tube(V(sx*.02,.84,-.945),V(sx*.1,.845,-.955),.006,graph,hG);bkRB(.052,.02,.026,.009,sx<0?ambN:ambP,hG).position.set(sx*.122,.845,-.957)}}
const chainRuns=[];{const fs=V(.12,.43,-.06),rs=V(.12,WR,RZ);for(const s of[1,-1]){const c=bx(V(fs.x,fs.y+s*.048,fs.z),V(rs.x,rs.y+s*.097,rs.z),.012,.014,chainM);chainRuns.push(c)}
 put(mesh(new T.CylinderGeometry(.05,.05,.014,24),satin),fs.x,fs.y,fs.z,0,0,PI/2);chainT.repeat.set(7,1);
 bkRB(.008,.05,.44,.003,graph,lean,1).position.set(.135,.47,-.38)}
// --- realism pass 2 (QL>0): wavy drilled discs on floating carriers, shaped radial calipers with pistons + logo, machined muffler outlet
if(QL>0){
 // turned-steel finish: concentric lathe rings (roughness) + slight heat tint toward the inner track
 const trnR=tex(512,512,(x,w,h)=>{x.fillStyle='#5a5a5a';x.fillRect(0,0,w,h);for(let r=4;r<256;r+=1.3){const v=70+Math.random()*80|0;x.strokeStyle=`rgb(${v},${v},${v})`;x.lineWidth=.8;x.beginPath();x.arc(256,256,r,0,7);x.stroke()}});trnR.colorSpace=T.NoColorSpace;
 const trnC=tex(512,512,(x,w,h)=>{const gr=x.createRadialGradient(256,256,120,256,256,256);gr.addColorStop(0,'#8f8a84');gr.addColorStop(.35,'#9a9da3');gr.addColorStop(.75,'#a9acb2');gr.addColorStop(1,'#8e9197');x.fillStyle=gr;x.fillRect(0,0,w,h);for(let r=150;r<256;r+=2.2){x.strokeStyle=`rgba(${Math.random()<.5?40:255},${Math.random()<.5?40:255},${Math.random()<.5?50:255},.05)`;x.lineWidth=1;x.beginPath();x.arc(256,256,r,0,7);x.stroke()}});
 const discS=Ph(0xffffff,{map:trnC,roughnessMap:trnR,metalness:.72,roughness:.5,clearcoat:.15,envMapIntensity:.8});
 const carM=Ph(0x8d9096,{metalness:1,roughness:.32,clearcoat:.5,clearcoatRoughness:.15});
 const wavyG=(R,Ri,nw,amp,rings,th)=>{const sh=new T.Shape(),N=nw*10;for(let i=0;i<=N;i++){const a=i/N*PI*2,r=R-amp*.5+amp*.5*Math.cos(a*nw);i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
  const hl=new T.Path();hl.absarc(0,0,Ri,0,PI*2,true);sh.holes.push(hl);
  rings.forEach(([rr_,n,hr,off])=>{for(let k=0;k<n;k++){const a=k/n*PI*2+off,h=new T.Path();h.absarc(Math.cos(a)*rr_,Math.sin(a)*rr_,hr,0,PI*2,true);sh.holes.push(h)}});
  const g=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:true,bevelThickness:.0007,bevelSize:.0007,bevelSegments:1,curveSegments:6});g.translate(0,0,-th/2);
  const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.5+uv.getX(i)/(2*R),.5+uv.getY(i)/(2*R));g.rotateX(-PI/2);return g};
 const carG=(Ro,Ri,n)=>{const sh=new T.Shape();sh.absarc(0,0,Ro,0,PI*2,false);const hl=new T.Path();hl.absarc(0,0,Ri,0,PI*2,true);sh.holes.push(hl);
  for(let k=0;k<n;k++){const a0=k/n*PI*2+.2,a1=a0+PI*2/n*.62,r0=Ri+.009,r1=Ro-.008,h=new T.Path();h.absarc(0,0,r1,a1,a0,true);h.absarc(0,0,r0,a0,a1,false);h.closePath();sh.holes.push(h)}
  const g=new T.ExtrudeGeometry(sh,{depth:.007,bevelEnabled:true,bevelThickness:.0012,bevelSize:.0012,bevelSegments:2,curveSegments:10});g.translate(0,0,-.0035);g.rotateX(-PI/2);return g};
 const dF=wavyG(.155,.093,13,.009,[[.108,18,.0032,0],[.12,18,.0032,.09],[.132,18,.0032,.18],[.144,18,.0028,.27]],.0055),dR=wavyG(.12,.072,10,.008,[[.085,14,.0032,0],[.099,14,.0032,.11],[.111,14,.0028,.22]],.005);
 const cF=carG(.094,.03,6),cR=carG(.073,.03,5);
 const swap=(w,front)=>w.traverse(o=>{if(!o.isMesh)return;const gp=o.geometry.parameters||{};
  if(o.material===discM){o.geometry=front?dF:dR;o.material=discS;const c=new T.Mesh(front?cF:cR,carM);c.position.copy(o.position);c.rotation.copy(o.rotation);c.castShadow=true;o.parent.add(c)}
  else if(gp.openEnded&&Math.abs(gp.radiusTop-.088)<1e-4)o.visible=false});
 swap(wheelF,true);swap(wheelR,false);
 // calipers: rounded radial 4-piston body, bridge over the disc, visible pistons, NISSIN logo
 const lgT=tex(256,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#e8e8e8';x.font='italic 900 46px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('NISSIN',w/2,h/2+2)});
 const lgM=new T.MeshBasicMaterial({map:lgT,transparent:true,depthWrite:false,color:0xbfc2c6}),calM=Ph(0x18191c,{metalness:.55,roughness:.3,clearcoat:.9,clearcoatRoughness:.12});
 const calG=(()=>{const sh=new T.Shape(),H=.068,D=.04;sh.moveTo(-D,-H);sh.quadraticCurveTo(-D-.012,0,-D,H);sh.quadraticCurveTo(-D+.004,H+.012,-D+.018,H+.006);sh.lineTo(D-.006,H*.72);sh.quadraticCurveTo(D+.008,H*.6,D+.006,H*.35);
  sh.quadraticCurveTo(D+.012,0,D+.006,-H*.35);sh.quadraticCurveTo(D+.008,-H*.6,D-.006,-H*.72);sh.lineTo(-D+.018,-H-.006);sh.quadraticCurveTo(-D+.004,-H-.012,-D,-H);
  const g=new T.ExtrudeGeometry(sh,{depth:.017,bevelEnabled:true,bevelThickness:.005,bevelSize:.005,bevelSegments:3,curveSegments:8});g.translate(0,0,-.0085);g.rotateY(PI/2);return g})();
 frontS.traverse(o=>{if(o.isGroup&&o!==frontS&&Math.abs(o.rotation.x-.55)<1e-3&&o.children.length){const cal=o,sx=Math.sign(cal.position.x);cal.children.forEach(c=>c.visible=false);
  const dx=sx*.078-cal.position.x;for(const sd of[-1,1]){const b=new T.Mesh(calG,calM);b.position.set(dx+sd*.021,0,0);b.castShadow=true;cal.add(b);
    for(const yy of[-.03,.03]){const pi=new T.Mesh(new T.CylinderGeometry(.013,.013,.006,18).rotateZ(PI/2),alu);pi.position.set(dx+sd*.0105,yy,-.006);cal.add(pi)}}
  const br=new T.Mesh(new T.BoxGeometry(.048,.11,.016),calM);br.position.set(dx,0,.042);cal.add(br);
  for(const yy of[-.052,.052]){const bo=new T.Mesh(new T.CylinderGeometry(.0065,.0065,.064,10).rotateZ(PI/2),alu);bo.position.set(dx,yy,.03);cal.add(bo)}
  const lg=new T.Mesh(new T.PlaneGeometry(.075,.019),lgM);lg.position.set(dx+sd2(sx)*.0347,0,.004);lg.rotation.set(0,sx*PI/2,PI/2);cal.add(lg)}});
 function sd2(sx){return sx}
 // muffler outlet: machined alloy ring, perforated baffle, dark inner cone
 const pfT=tex(128,128,(x,w,h)=>{x.fillStyle='#2a2b2e';x.fillRect(0,0,w,h);x.fillStyle='#000';for(let r=10;r<60;r+=9)for(let k=0,n=Math.round(r*.55);k<n;k++){const a=k/n*PI*2;x.beginPath();x.arc(64+Math.cos(a)*r,64+Math.sin(a)*r,2.4,0,7);x.fill()}x.beginPath();x.arc(64,64,6,0,7);x.fill()});
 const ex=new T.Group();ex.position.set(-.115,.235,-.345);ex.rotation.x=PI/2;lean.add(ex);
 const ring=new T.Mesh(new T.TorusGeometry(.046,.007,10,40),alu);ring.rotation.x=PI/2;ring.position.y=-.012;ex.add(ring);
 const bf=new T.Mesh(new T.CircleGeometry(.041,40),Ph(0xffffff,{map:pfT,metalness:.8,roughness:.5}));bf.rotation.x=PI/2;bf.position.y=-.002;ex.add(bf);
 const sh=new T.Mesh(new T.CylinderGeometry(.05,.05,.11,30,1,true,PI*.15,PI*.9),Ph(0x0e0f11,{metalness:.7,roughness:.45,clearcoat:.4}));sh.position.y=.06;ex.add(sh);
 for(let k=0;k<3;k++){const sc=new T.Mesh(new T.CylinderGeometry(.0045,.0045,.006,8),alu);const a=PI*.25+k*PI*.3;sc.position.set(Math.cos(a)*.052,.03+k*.025,-Math.sin(a)*.052);sc.rotation.z=PI/2;ex.add(sc)}}
window.__bkTri=(()=>{let n=0,c=0;bike.traverse(o=>{if(o.isMesh){c++;n+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3}});return[c,n|0]})();
// rider: Joe Rocket Suzuki/Yoshimura leather jacket, dark jeans, black boots/gloves, matte black full-face helmet
const rdGrain=tex(256,256,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const v=rnd()<.5?20:235,r=.8+rnd()*1.9;x.fillStyle=`rgba(${v},${v},${v},${.05+rnd()*.12})`;x.beginPath();x.arc(rnd()*w,rnd()*h,r,0,PI*2);x.fill()}});
rdGrain.wrapS=rdGrain.wrapT=T.RepeatWrapping;
const rdGr=(a,b)=>{const t=rdGrain.clone();t.repeat.set(a,b);t.needsUpdate=true;return t};
// weld duplicated seam/pole vertices so normals are smooth
function rdSmooth(g){g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,mp=new Map(),k=i=>Math.round(p.getX(i)*1e4)+'_'+Math.round(p.getY(i)*1e4)+'_'+Math.round(p.getZ(i)*1e4);
 for(let i=0;i<p.count;i++){const q=k(i);let a=mp.get(q);if(!a){a=[0,0,0];mp.set(q,a)}a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i)}
 for(let i=0;i<p.count;i++){const a=mp.get(k(i)),l=Math.hypot(a[0],a[1],a[2])||1;n.setXYZ(i,a[0]/l,a[1]/l,a[2]/l)}return g}
// jacket texture: torso wraps 360deg; front centred at u=.75, back at u=.25
const JW=2048,JH=1280,JY0=-.10,JY1=.60,JRR=.235;
const jacketT=tex(JW,JH,(x,w,h)=>{
 const fx=(xm,cx)=>cx+Math.asin(Math.max(-1,Math.min(1,xm/JRR)))*w/(2*PI),fy=ym=>(JY1-ym)/(JY1-JY0)*h,FX=w*.75,BX=w*.25;
 const poly=(pts,col,cx,m)=>{x.fillStyle=col;x.beginPath();pts.forEach(([a,b],i)=>{const px=fx(m*a,cx),py=fy(b);i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.fill()};
 const both=(pts,col,cx)=>{poly(pts,col,cx,1);poly(pts,col,cx,-1)};
 const tx=(t,xm,ym,wm,hm,cx,o={})=>{x.save();x.translate(fx(xm,cx),fy(ym));if(o.rot)x.rotate(o.rot);x.font=`${o.it?'italic ':''}900 ${(hm*1829/.72)|0}px ${o.ff||'"Arial Black",Arial,sans-serif'}`;const mw=x.measureText(t).width;x.scale(wm*1387/mw,1);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
  if(o.st){x.lineWidth=o.lw||6;x.strokeStyle=o.st;x.strokeText(t,0,0)}if(o.fill!=='none'){x.fillStyle=o.fill||'#f4f1ea';x.fillText(t,0,0)}x.restore()};
 const RED='#c8161c',WH='#f2efe8',BK='#0b0b0d';
 x.fillStyle=BK;x.fillRect(0,0,w,h);
 // --- front: red yokes + side panels, white stripes
 both([[.07,.575],[.31,.55],[.31,-.10],[.115,-.10],[.16,.40],[.125,.44]],RED,FX);
 both([[.12,.37],[.16,.40],[.115,-.10],[.075,-.10]],WH,FX);
 // stitched seams
 x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=2;x.setLineDash([9,7]);for(const m of[1,-1]){x.beginPath();x.moveTo(fx(m*.07,FX),fy(.575));x.lineTo(fx(m*.125,FX),fy(.44));x.lineTo(fx(m*.16,FX),fy(.40));x.stroke()}x.setLineDash([]);
 x.strokeStyle='#2a2a2e';x.lineWidth=5;x.beginPath();x.moveTo(FX,fy(.585));x.lineTo(FX,fy(-.10));x.stroke();
 tx('SUZUKI',0,.335,.205,.07,FX);tx('YOSHIMURA',0,.255,.215,.05,FX);
 tx('ROCKET',0,.165,.2,.058,FX,{it:1,fill:BK,st:'#f4f1ea',lw:9});
 for(const m of[1,-1]){x.save();x.translate(fx(m*.125,FX),fy(.525));x.rotate(m*.24);x.fillStyle='#f4c400';x.fillRect(-52,-17,104,34);x.fillStyle='#111';x.font='italic 900 22px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('DUNLOP',0,1);x.restore()}
 // chest logos: alpinestars (viewer right), rocket badge (viewer left)
 tx('alpinestars',.085,.455,.065,.016,FX,{it:1,ff:'Arial,sans-serif'});
 x.fillStyle=WH;x.beginPath();x.arc(fx(-.1,FX),fy(.455),22,0,PI*2);x.fill();x.fillStyle=RED;x.beginPath();x.arc(fx(-.1,FX),fy(.455),15,0,PI*2);x.fill();tx('R',-.1,.455,.02,.025,FX,{fill:WH});
 // pocket zips + waist
 x.strokeStyle='rgba(120,120,128,.55)';x.lineWidth=3;for(const m of[1,-1]){x.beginPath();x.moveTo(fx(m*.15,FX),fy(.11));x.lineTo(fx(m*.13,FX),fy(-.08));x.stroke()}
 x.fillStyle=BK;x.fillRect(0,fy(-.075),w,h-fy(-.075));
 // --- back
 both([[.128,.41],[.178,.44],[.150,-.10],[.098,-.10]],RED,BX);
 both([[.098,.41],[.128,.41],[.098,-.10],[.068,-.10]],WH,BX);
 for(const m of[1,-1]){x.fillStyle=RED;x.beginPath();x.moveTo(fx(m*.15,BX),fy(.55));x.lineTo(fx(m*.2,BX),fy(.585));x.lineTo(fx(m*.19,BX),fy(.535));x.closePath();x.fill()}
 tx('SUZUKI',0,.47,.27,.08,BX);
 x.save();x.translate(BX,fy(.29));x.transform(1,0,-.22,1,0,0);x.fillStyle='#17171a';x.fillRect(-.085*1387,-.065*1829,.17*1387,.135*1829);x.strokeStyle='#f4f1ea';x.lineWidth=5;x.strokeRect(-.085*1387,-.065*1829,.17*1387,.135*1829);x.restore();
 tx('R',0,.30,.1,.115,BX,{it:1,fill:'#e0141a',st:'#f4f1ea',lw:5,rot:0});
 tx('GSX',0,.195,.14,.04,BX,{it:1,fill:WH,st:'#17171a',lw:5});
 tx('ROCKET',0,.075,.25,.07,BX,{it:1,fill:BK,st:'#f4f1ea',lw:10});
 // small rocket icon, top centre
 x.save();x.translate(BX,fy(.56));x.rotate(.6);x.fillStyle=WH;x.beginPath();x.ellipse(0,0,13,34,0,0,PI*2);x.fill();x.fillStyle=RED;x.beginPath();x.arc(0,-6,7,0,PI*2);x.fill();x.beginPath();x.moveTo(-10,24);x.lineTo(0,52);x.lineTo(10,24);x.fill();x.restore();
 // MotoGP waist tabs
 for(const m of[1,-1]){x.save();x.translate(fx(m*.17,BX),fy(-.035));x.fillStyle='#09090b';x.fillRect(-.05*1387,-.03*1829,.1*1387,.06*1829);x.strokeStyle='#777';x.lineWidth=3;x.strokeRect(-.05*1387,-.03*1829,.1*1387,.06*1829);x.fillStyle=WH;x.font='italic 900 24px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('MotoGP',0,2);x.fillStyle=RED;x.fillRect(-60,-.03*1829+6,120,5);x.restore()}
 x.fillStyle=BK;x.fillRect(0,fy(-.075),w,h-fy(-.075));
 x.fillStyle='#d0d0d4';x.fillRect(0,fy(-.075)-2,w,3);
 // collar white piping marker near neck
 x.fillStyle=WH;x.fillRect(0,0,w,5)});
// ---- rr: shared helpers (own PRNG so the world's random stream is untouched)
let rrS=7;const rr_=()=>(rrS=(rrS*16807)%2147483647)/2147483647;
const rdProf=(K,t)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];let s=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));s=s*s*(3-2*s);return a[1]+(b[1]-a[1])*s};
const rdG=(a,b)=>Math.exp(-(a*a)/(b*b));
// swept elliptical tube: (N+1) rings x (M+1) verts, u around, v along; positions refilled by rdSweepSet
function RdSweep(N,M){const g=new T.BufferGeometry(),n=(N+1)*(M+1),uv=new Float32Array(n*2),idx=[];
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){uv[(i*(M+1)+j)*2]=j/M;uv[(i*(M+1)+j)*2+1]=i/N}
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+1,c=a+M+1,d=c+1;idx.push(a,b,c,b,d,c)}
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(idx);
 g.N=N;g.M=M;g.cs=new Float32Array(M+1);g.sn=new Float32Array(M+1);for(let j=0;j<=M;j++){g.cs[j]=Math.cos(j/M*PI*2);g.sn[j]=Math.sin(j/M*PI*2)}return g}
const _ra=new T.Vector3(),_rb=new T.Vector3(),_rt=new T.Vector3(),_rn=new T.Vector3();
function rdSweepSet(g,P,RA,RB,ref){const N=g.N,M=g.M,pos=g.attributes.position.array,nor=g.attributes.normal.array;
 for(let i=0;i<=N;i++){const i0=i>0?i-1:0,i1=i<N?i+1:N,p0=P[i0],p1=P[i1];_rt.subVectors(p1,p0);const L=_rt.length()||1;_rt.multiplyScalar(1/L);
  _ra.copy(ref).addScaledVector(_rt,-ref.dot(_rt)).normalize();_rb.crossVectors(_rt,_ra);const dr=(RA[i1]-RA[i0])/L,c=P[i],ra=RA[i],rb=RB[i];
  for(let j=0;j<=M;j++){const cs=g.cs[j],sn=g.sn[j],k=(i*(M+1)+j)*3;
   pos[k]=c.x+_ra.x*cs*ra+_rb.x*sn*rb;pos[k+1]=c.y+_ra.y*cs*ra+_rb.y*sn*rb;pos[k+2]=c.z+_ra.z*cs*ra+_rb.z*sn*rb;
   _rn.set(0,0,0).addScaledVector(_ra,cs*rb).addScaledVector(_rb,sn*ra).normalize().addScaledVector(_rt,-dr).normalize();nor[k]=_rn.x;nor[k+1]=_rn.y;nor[k+2]=_rn.z}}
 g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true}
// static tube along a Catmull-Rom through key points; prof(t)->radius (before caps); capA/capB = round the ends
function rdTube(keys,prof,N,M,mt,par,o={}){const cv=new T.CatmullRomCurve3(keys,false,'centripetal'),P=[],RA=new Float32Array(N+1),RB=new Float32Array(N+1);
 for(let i=0;i<=N;i++){const t=i/N;P.push(cv.getPointAt(t));let r=prof(t);const cA=o.capA?Math.sqrt(Math.max(0,1-Math.pow(1-Math.min(1,t/o.capA),2))):1,cB=o.capB?Math.sqrt(Math.max(0,1-Math.pow(1-Math.min(1,(1-t)/o.capB),2))):1;r*=Math.min(cA,cB);RA[i]=r*(o.ea||1);RB[i]=r*(o.eb||1)}
 const g=RdSweep(N,M);rdSweepSet(g,P,RA,RB,o.ref||V(1,0,0));g.computeBoundingSphere();return mesh(g,mt,par)}
// ---- textures
const _cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const rdTexC=(c,srgb=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;return t};
// leather/skin grain + wrinkle helpers for bump canvases (mid grey = flat, dark = crease, light = ridge)
const rdPebble=(x,w,h,n,a)=>{for(let i=0;i<n;i++){const v=rr_()<.5?30:225,r=.8+rr_()*1.7;x.fillStyle=`rgba(${v},${v},${v},${a*(.4+rr_()*.6)})`;x.beginPath();x.arc(rr_()*w,rr_()*h,r,0,PI*2);x.fill()}};
const rdCrease=(x,x0,x1,y,amp,wd,al)=>{x.lineCap='round';const ph=rr_()*6;x.strokeStyle=`rgba(0,0,0,${al})`;x.lineWidth=wd;x.beginPath();for(let k=0;k<=24;k++){const px=x0+(x1-x0)*k/24,py=y+Math.sin(k*.9+ph)*amp+Math.sin(k*.37+ph*2)*amp*.6;k?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
 x.strokeStyle=`rgba(255,255,255,${al*.55})`;x.lineWidth=wd*.8;x.beginPath();for(let k=0;k<=24;k++){const px=x0+(x1-x0)*k/24,py=y+wd*1.2+Math.sin(k*.9+ph)*amp+Math.sin(k*.37+ph*2)*amp*.6;k?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()};
// jacket bump: same UV layout as jacketT (front u=.75, back u=.25)
const jacketB=rdTexC(_cv(JW,JH,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);rdPebble(x,w,h,16000,.16);
 const fx=(xm,cx)=>cx+Math.asin(Math.max(-1,Math.min(1,xm/JRR)))*w/(2*PI),fy=ym=>(JY1-ym)/(JY1-JY0)*h,FX=w*.75,BX=w*.25;
 // panel seams (groove + stitch)
 const seam=(pts,cx)=>{for(const m of[1,-1]){x.beginPath();pts.forEach(([a,b],i)=>{const px=fx(m*a,cx),py=fy(b);i?x.lineTo(px,py):x.moveTo(px,py)});x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=7;x.setLineDash([]);x.stroke();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2.5;x.setLineDash([10,8]);x.stroke();x.setLineDash([])}};
 seam([[.07,.575],[.125,.44],[.16,.40],[.115,-.10]],FX);seam([[.128,.41],[.178,.44],[.150,-.10]],BX);seam([[.12,.37],[.075,-.10]],FX);seam([[.098,.41],[.068,-.10]],BX);
 // zipper line + collar piping
 x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=8;x.beginPath();x.moveTo(FX,fy(.585));x.lineTo(FX,fy(-.10));x.stroke();
 // pocket zips
 x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=5;for(const m of[1,-1]){x.beginPath();x.moveTo(fx(m*.15,FX),fy(.11));x.lineTo(fx(m*.13,FX),fy(-.08));x.stroke()}
 // waist/hip wrinkles all round, stronger at the belly (front) and lower back
 for(let k=0;k<22;k++){const y=.02+k*.0085,cx=rr_()<.5?FX:BX,hw=w*(.1+rr_()*.17);rdCrease(x,cx-hw,cx+hw,fy(y)+(rr_()-.5)*10,2+rr_()*3,3+rr_()*3,.28+rr_()*.25)}
 for(let k=0;k<12;k++){const cx=[w*.5,0,w][k%3],hw=w*(.05+rr_()*.07);rdCrease(x,cx-hw,cx+hw,fy(.0+rr_()*.14),3,4,.3)}
 // chest folds + shoulder/armpit creases
 for(let k=0;k<8;k++){const cx=k&1?FX:BX,off=(k&2?1:-1)*w*.13;rdCrease(x,cx+off-w*.03,cx+off+w*.03,fy(.36+rr_()*.14),3,3,.22)}
 // MotoGP tabs / hem
 x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,fy(-.075)-3,w,5)}));
// sleeve: v=0 at the shoulder (canvas bottom), v=1 at the wrist (canvas top). circumference u is drawn around u=0/1.
const rdSlvT=mir=>rdTexC(_cv(512,1024,(x,w,h)=>{x.fillStyle='#0b0b0d';x.fillRect(0,0,w,h);
 const yy=t=>(1-t)*h;
 x.fillStyle='#c8161c';x.fillRect(0,yy(.43),w,h-yy(.43));x.fillStyle='#f2efe8';x.fillRect(0,yy(.43)-5,w,7);
 x.fillStyle='#8d9096';x.fillRect(0,yy(.06),w,3);
 const drawAt=cx=>{x.save();x.translate(cx,0);x.scale(1,1.65);
  x.save();x.translate(0,yy(.25)/1.65);if(mir)x.rotate(PI);x.fillStyle='#0d0d0f';x.fillRect(-36,-16,72,32);x.strokeStyle='#f2efe8';x.lineWidth=3;x.strokeRect(-36,-16,72,32);x.fillStyle='#e0141a';x.font='italic 900 22px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('GSX',0,0);x.restore();
  x.save();x.translate(0,yy(.34)/1.65);if(mir)x.rotate(PI);x.fillStyle='#f2efe8';x.fillRect(-44,-13,88,26);x.fillStyle='#d01c1c';x.fillRect(-40,-9,80,18);x.fillStyle='#fff';x.font='900 13px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('YOSHIMURA',0,1);x.restore();
  x.save();x.translate(0,yy(.76)/1.65);x.rotate(mir?PI/2:-PI/2);x.fillStyle='#f4f1ea';x.font='900 100px "Arial Black",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';const mw=x.measureText('SUZUKI').width;x.scale(240/mw,.62);x.fillText('SUZUKI',0,0);x.restore();
  x.restore()};
 drawAt(0);drawAt(w);
 // side seams (stitched)
 x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=2;x.setLineDash([8,6]);for(const u of[.27,.73]){x.beginPath();x.moveTo(u*w,0);x.lineTo(u*w,h);x.stroke()}x.setLineDash([]);
 // elbow: darker creased zone
 const gr=x.createLinearGradient(0,yy(.58),0,yy(.42));gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,'rgba(0,0,0,.25)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,yy(.58),w,yy(.42)-yy(.58));
 if(mir){/* handled by texture flip */}}));
const rdSlvB=rdTexC(_cv(512,1024,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);rdPebble(x,w,h,9000,.16);const yy=t=>(1-t)*h;
 for(let k=0;k<16;k++)rdCrease(x,w*.2,w*.8,yy(.43+k*.0085),3,3+rr_()*3,.3+rr_()*.25);
 for(let k=0;k<6;k++)rdCrease(x,0,w*.28,yy(.5+rr_()*.08),3,3,.25),rdCrease(x,w*.72,w,yy(.5+rr_()*.08),3,3,.25);
 for(let k=0;k<7;k++)rdCrease(x,w*.1,w*.9,yy(.8+rr_()*.14),3,3,.2);
 for(const u of[.27,.73,0,1]){x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=6;x.beginPath();x.moveTo(u*w,0);x.lineTo(u*w,h);x.stroke();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=2;x.setLineDash([8,6]);x.stroke();x.setLineDash([])}
 x.fillStyle='rgba(255,255,255,.3)';x.fillRect(0,yy(.43)-3,w,5)}),false);
// riding trousers: u around (outseam at u=0/1), v along the leg; solid black, the relief (folds, seams) is only in the bump map
const JK=.51;
const jeanLegT=rdTexC(_cv(256,512,(x,w,h)=>{x.fillStyle='#070708';x.fillRect(0,0,w,h);
 for(let i=0;i<w;i++){x.fillStyle=`rgba(${rr_()<.5?'26,26,28':'0,0,0'},${.1+rr_()*.2})`;x.fillRect(i,0,1,h)}}));
const jeanLegB=rdTexC(_cv(512,1024,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);const yy=t=>(1-t)*h;
 for(let i=0;i<w;i++){x.fillStyle=`rgba(${rr_()<.5?255:0},${rr_()<.5?255:0},${rr_()<.5?255:0},.05)`;x.fillRect(i,0,1,h)}
 x.lineWidth=1;for(let i=-h;i<w;i+=3){x.strokeStyle='rgba(255,255,255,.06)';x.beginPath();x.moveTo(i,0);x.lineTo(i+h*.5,h);x.stroke()}
 // soft folds: a blurred dark crease next to a blurred light ridge, slightly tilted, never wavy
 const fold=(u,t,l,tilt,wd,al)=>{const cy=yy(t);for(const[o,c]of[[0,'0,0,0'],[wd*1.1,'255,255,255']]){x.strokeStyle=`rgba(${c},${al})`;x.lineWidth=wd;x.beginPath();x.moveTo(u-l,cy+o-tilt*l);x.lineTo(u+l,cy+o+tilt*l);x.stroke()}};
 x.filter='blur(3px)';x.lineCap='round';
 for(let k=0;k<22;k++)fold(rr_()*w,JK-.09+rr_()*.18,22+rr_()*34,(rr_()-.5)*.35,4+rr_()*3,.28);      // knee
 for(let k=0;k<12;k++)fold(rr_()*w,.04+rr_()*.16,30+rr_()*40,(rr_()-.5)*.3,4+rr_()*3,.26);           // hip
 for(let k=0;k<5;k++)fold(rr_()*w,.2+rr_()*.14,35+rr_()*30,(rr_()-.5)*.3,4+rr_()*3,.15);
 for(let k=0;k<14;k++)fold(rr_()*w,.9+rr_()*.08,w*.18+rr_()*w*.2,(rr_()-.5)*.1,3+rr_()*2,.3);          // stacking above the boot
 for(let k=0;k<4;k++)fold(w*(.4+rr_()*.2),JK-.03+k*.014,55,0,6,.3);                                   // back of the knee
 x.filter='none';
 for(const u of[0,1,.5]){x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=5;x.beginPath();x.moveTo(u*w,0);x.lineTo(u*w,h);x.stroke()}
 x.setLineDash([6,1.4]);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.7;for(const u of[.026,.042,.974,.958,.49,.51]){x.beginPath();x.moveTo(u*w,0);x.lineTo(u*w,h);x.stroke()}x.setLineDash([])}),false);
const suit=Ph(0xffffff,{map:jacketT,bumpMap:jacketB,bumpScale:2.2,metalness:.02,roughness:.5,clearcoat:.2,clearcoatRoughness:.5});
const sleeveTL=rdSlvT(0),sleeveTR=rdSlvT(1);
const sleeveR=Ph(0xffffff,{map:sleeveTR,bumpMap:rdSlvB,bumpScale:2.2,metalness:.02,roughness:.5,clearcoat:.2,clearcoatRoughness:.5});
const sleeveL=Ph(0xffffff,{map:sleeveTL,bumpMap:rdSlvB,bumpScale:2.2,metalness:.02,roughness:.5,clearcoat:.2,clearcoatRoughness:.5});
// plis du cuir : relief calculé par dérivées écran (taille : plis horizontaux en accordéon ; manches : plis en anneaux au coude et au poignet)
const rdFold=(m,key,hx)=>{m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vFp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvFp=position;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vFp;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{'+hx+'vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition),r1=cross(dpy,normal),r2=cross(normal,dpx);float det=dot(dpx,r1);vec3 gr=sign(det)*(dFdx(fh)*r1+dFdy(fh)*r2);normal=normalize(abs(det)*normal-gr);}')};m.customProgramCacheKey=()=>key;return m};
rdFold(suit,'fold1','float y=vFp.y,f=smoothstep(.0,.07,y)*(1.-smoothstep(.17,.27,y))+.45*smoothstep(.36,.42,y)*(1.-smoothstep(.47,.52,y))*step(0.,-vFp.z);float fh=f*.0028*sin(y*150.+sin(vFp.x*31.)*2.4+sin(vFp.x*9.)*1.3);');
for(const m of[sleeveL,sleeveR])rdFold(m,'fold2','float v=vMapUv.y,f=exp(-pow((v-.5)/.07,2.))+.5*exp(-pow((v-.92)/.04,2.));float fh=f*.0019*sin(v*120.+sin(vMapUv.x*18.85)*2.6+sin(vMapUv.x*6.283)*1.5);');
const redL=Ph(0xc8161c,{bumpMap:rdGr(4,4),bumpScale:.8,roughness:.5,clearcoat:.22,clearcoatRoughness:.55});
const leather=Ph(0x0c0c0e,{metalness:.04,bumpMap:rdGr(3,3),bumpScale:.9,roughness:.5,clearcoat:.2,clearcoatRoughness:.5,sheen:.3,sheenRoughness:.5,sheenColor:new T.Color(0x4a4e55)}),glove=Ph(0x131315,{bumpMap:rdGr(5,5),bumpScale:1.2,roughness:.58,clearcoat:.12,sheen:.45,sheenRoughness:.55,sheenColor:new T.Color(0x5a5f66)});
const jeans=Ph(0xffffff,{map:jeanLegT,bumpMap:jeanLegB,bumpScale:2.4,roughness:.86,metalness:0,sheen:.1,sheenRoughness:.7,sheenColor:new T.Color(0x3a3b3f)});
const bootM=Ph(0x0f0f11,{bumpMap:rdGr(2,2),bumpScale:.8,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});
const bootSl=Ph(0x2a2b2f,{roughness:.45,metalness:.1,bumpMap:rdGr(4,4),bumpScale:.6,clearcoat:.3});
const soleT=rdTexC(_cv(128,128,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);x.fillStyle='#d8d8d8';for(let j=0;j<8;j++)for(let i=0;i<4;i++){x.fillRect(i*32+(j%2)*16+3,j*16+3,12,10)}x.fillStyle='#303030';x.fillRect(0,0,w,3)}),false);soleT.wrapS=soleT.wrapT=T.RepeatWrapping;soleT.repeat.set(3,2);
const soleM=Ph(0x0b0b0c,{metalness:0,roughness:.9,bumpMap:soleT,bumpScale:2.4});
const gloveF=(()=>{const t=rdTexC(_cv(64,128,(x,w,h)=>{x.fillStyle='#16161a';x.fillRect(0,0,w,h);x.strokeStyle='#050506';x.lineWidth=4;for(const v of[.33,.66]){x.beginPath();x.moveTo(0,v*h);x.lineTo(w,v*h);x.stroke()}x.strokeStyle='#5a5b62';x.lineWidth=1;x.setLineDash([3,2]);for(const v of[.33,.66]){for(const o of[-5,5]){x.beginPath();x.moveTo(0,v*h+o);x.lineTo(w,v*h+o);x.stroke()}}x.setLineDash([]);x.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<60;i++)x.fillRect(rr_()*w,rr_()*h,1.5,1.5)}));return Ph(0xffffff,{map:t,bumpMap:rdGr(5,5),bumpScale:1.2,roughness:.55,clearcoat:.12})})();
const helmCr=Ph(0x101013,{metalness:.2,roughness:.32,clearcoat:.7,clearcoatRoughness:.25});
const helmet=Ph(0x16171a,{metalness:.05,roughness:.5,clearcoat:.4,clearcoatRoughness:.42,sheen:.5,sheenRoughness:.45,sheenColor:new T.Color(0x6a6e78)});
const J=(x,y,z)=>V(x,y,z);
// ---- torso: sculpted body, UV wraps around (front u=.75, back u=.25)
const RT_K=[[-.10,.22,.158],[-.05,.212,.152],[.05,.2,.137],[.15,.21,.134],[.28,.243,.152],[.40,.262,.158],[.49,.24,.142],[.55,.15,.104],[.585,.082,.072],[.60,.073,.067]];
function rdTorsoP(y,f,cl=1,o=[0,0,0]){let i=0;const K=RT_K;while(i<K.length-2&&y>K[i+1][0])i++;const a=K[i],b=K[i+1],t=Math.min(1,Math.max(0,(y-a[0])/(b[0]-a[0]))),rx=a[1]+(b[1]-a[1])*t,rz=a[2]+(b[2]-a[2])*t;
 const ph=PI/2+f*PI*2,s=Math.sin(ph),c=Math.cos(ph);let X=rx*s*cl,Z=rz*c*cl,Y=y;
 if(c<0){Z-=.04*rdG(y-.31,.12)*Math.pow(-c,1.5)*rdG(X,.15);                 // back protector hump
  Z-=.016*rdG(y-.42,.06)*rdG(Math.abs(X)-.1,.05)*(-c);                       // shoulder blades
  X*=1-.05*rdG(y-.12,.07)*(-c)}                                              // lumbar taper
 if(c>0){Z+=.016*rdG(y-.33,.1)*c;Z+=.016*rdG(y-.39,.06)*rdG(Math.abs(X)-.085,.07)*c;Z+=.012*rdG(y-.08,.08)*c} // chest, pecs, belly
 Y+=.03*rdG(y-.47,.07)*Math.pow(Math.abs(s),3);                              // shoulder slope bump
 X*=1+.05*rdG(y-.46,.08)*Math.abs(s);                                        // deltoid base
 X*=1+.03*Math.max(0,(-.03-y)/.07);Z*=1+.04*Math.max(0,(-.03-y)/.07);        // hem flare
 return[X+o[0],Y+o[1],Z+o[2]]}
function rdTorso(){const NR=52,NS=72,pos=[],uv=[],idx=[];
 for(let j=-1;j<=NR;j++){const y=-.10+.70*Math.max(0,j)/NR,cl=j<0?.02:1;for(let i=0;i<=NS;i++){const f=i/NS;pos.push(...rdTorsoP(y,f,cl));uv.push(f,j<0?0:j/NR)}}
 const R=NS+1;for(let j=0;j<NR+1;j++)for(let i=0;i<NS;i++){const a=j*R+i,b=a+1,c=b+R,d=a+R;idx.push(a,b,c,a,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);return rdSmooth(g)}
// pelvis and legs (fixed on the bike), knee against the tank, ball of the foot on the peg
{const pv=put(mesh(new T.SphereGeometry(.14,32,20),jeans),0,.93,-.29);pv.scale.set(1.2,.72,1.02);
 for(const sx of[-1,1]){const hp=J(sx*.115,.93,-.28),kn=J(sx*.2,.76,.13),an=J(sx*.18,.5,-.17),dn=new T.Vector3().subVectors(an,kn).normalize();
  const L1=hp.distanceTo(kn),L2=kn.distanceTo(an),tk=L1/(L1+L2);
  const lg=[[0,.075],[.04,.106],[.2,.1],[tk*.7,.082],[tk-.05,.07],[tk,.068],[tk+.12,.066],[tk+.25,.06],[.9,.054],[1,.063]];
  // thigh+shin as one tube with a smooth knee; knee cap bulge via ellipse
  const k0=hp.clone().addScaledVector(kn.clone().sub(hp).normalize(),-.04),mid1=hp.clone().lerp(kn,.55).add(V(0,.012,0)),mid2=kn.clone().lerp(an,.45),endp=an.clone().addScaledVector(dn,.02);
  rdTube([k0,hp,mid1,kn,mid2,an,endp],t=>rdProf(lg,t),34,16,jeans,lean,{capA:.04,ref:V(sx,0,0),ea:1,eb:.94});
  // riding boot, worn over the trousers: tall shaft in its own frame (origin = ankle, y towards the knee, z = shin side)
  {const ay=dn.clone().negate(),ax=V(1,0,0).addScaledVector(ay,-ay.x).normalize(),bt=new T.Group();bt.position.copy(an);bt.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(ax,ay,new T.Vector3().crossVectors(ax,ay)));lean.add(bt);
   const SK=[[-.06,.05],[-.02,.057],[.03,.06],[.09,.067],[.16,.076],[.23,.079]],R=y=>rdProf(SK.map(([a,b])=>[(a+.06)/.29,b]),(y+.06)/.29),M=QL>0?28:16;
   // shell wrapped on the shaft between two heights, over an angular sector (0 = shin), with a thickness and rounded borders
   const shell=(y0,y1,a0,a1,th,mt,n=8,fn)=>{const pr=[];for(let k=0;k<=n;k++){const t=k/n,y=y0+(y1-y0)*t;pr.push(new T.Vector2(R(y)+(k===0||k===n?-.002:th*(fn?fn(t):1)),y))}return mesh(new T.LatheGeometry(pr,Math.max(6,Math.round(M*(a1-a0)/6.283)),a0,a1-a0),mt,bt)};
   shell(-.06,.232,0,PI*2,0,bootM,14);
   shell(.205,.24,0,PI*2,.006,bootM,6,t=>Math.sin(t*PI));                                                // padded collar
   shell(.045,.2,-.95,.95,.009,bootSl,10,t=>.55+.45*Math.sin(t*PI));                                    // shin guard
   shell(.075,.175,-.42,.42,.0145,bootM,8,t=>.4+.6*Math.sin(t*PI));                                     // raised spine of the guard
   for(const y0 of[-.03,.035])shell(y0,y0+.055,PI-1,PI+1,.007,bootM,QL>0?18:8,t=>.35+.65*Math.abs(Math.sin(t*PI*4)));   // heel and calf bellows
   shell(.115,.2,PI-.75,PI+.75,.007,bootSl,6,t=>.5+.5*Math.sin(t*PI));                                  // calf plate
   for(const y of[.06,.12,.18]){shell(y-.009,y+.009,-PI/2-1.15,PI/2+1.15,.0125,bootM,4);                 // straps and micro-metric buckles
    const bk=bkRB(.01,.024,.034,.004,satin,bt);bk.position.set(sx*(R(y)+.014),y,.004);const lv=bkRB(.007,.013,.026,.003,bootSl,bt);lv.position.set(sx*(R(y)+.02),y,.006)}
   for(const q of[1,-1]){const c=mesh(new T.SphereGeometry(.03,20,12),bootSl,bt);c.scale.set(.42,1.05,1);c.position.set(q*.05,-.012,-.004);const b=mesh(new T.CylinderGeometry(.011,.011,.006,16),satin,bt);b.rotation.z=PI/2;b.position.set(q*.063,-.012,-.004)}}   // ankle cups and pivots
  {const X=sx*.178,FK=[[-.3,.452,.054,1.08],[-.255,.458,.058,1.04],[-.19,.46,.056,.98],[-.12,.448,.05,.98],[-.06,.43,.042,1.02],[-.015,.416,.032,1.06],[.012,.408,.018,1.1]];   // rounded boot foot: lofted heel, instep, toe box
  rdTube(FK.map(f=>V(X,f[1],f[0])),t=>{const k=t*(FK.length-1),i=Math.min(FK.length-2,Math.floor(k)),f=k-i;return FK[i][2]+(FK[i+1][2]-FK[i][2])*f},22,14,bootM,lean,{ref:V(1,0,0),ea:.84,eb:1,capA:.12,capB:.18});
  }
  const so=ext([[-.315,.4],[-.315,.382],[-.2,.378],[-.03,.378],[.012,.388],[.016,.4],[-.03,.4],[-.2,.396]],.1,soleM,.008);so.position.x=sx*.178;
  // toe slider (hard plastic cap), heel cup, ankle protector, velcro strap + buckle, welt stitch
  {const X=sx*.178,sli=put(bkRB(.07,.026,.042,.012,bootSl),X,.412,-.006,.1);sli.scale.set(1,1,1);
   put(bkRB(.088,.05,.034,.016,bootM),X,.436,-.298,-.12);put(bkRB(.092,.02,.04,.008,bootSl),X,.405,-.3);
   put(bkRB(.014,.03,.075,.007,bootSl),X+sx*.04,.42,-.03,-.12);if(sx>0)put(bkRB(.06,.008,.05,.004,soleM),X,.462,-.04,.42);
   const sp=put(bkRB(.094,.014,.05,.005,bootM),X,.5,-.125,.62);put(bkRB(.02,.016,.016,.004,satin),X+sx*.03,.508,-.125,.62);
   for(const[zz,yy,rx]of[[-.07,.463,.55],[-.2,.532,.1]])put(bkRB(.092,.01,.038,.004,bootM),X,yy,zz,rx)}}}
// upper body pivots at the hip: tucks with speed, hangs into turns
const ub=new T.Group();ub.position.set(0,.93,-.27);lean.add(ub);
{mesh(rdTorso(),suit,ub);
 // front zipper (chrome teeth strip) with a small pull tab, collar stand with white piping
 {const keys=[];for(let k=0;k<=8;k++){const y=.58-k*.083;keys.push(V(...rdTorsoP(y,.75,1,[0,0,.004])))}const zp=rdTube(keys,t=>.0042,28,6,satin,ub,{ref:V(1,0,0)})}
 const collM=leather.clone();collM.side=T.DoubleSide;const col=mesh(new T.LatheGeometry([[.0745,.57],[.082,.598],[.086,.64],[.076,.648],[.071,.6]].map(([r,y])=>new T.Vector2(r,y)),36),collM,ub);col.scale.set(1,1,.92);
 const pip=put(mesh(new T.TorusGeometry(.079,.0035,6,40),Ph(0xf2efe8,{roughness:.5}),ub),0,.646,0,PI/2);pip.scale.set(1,.92,1)}
const hg=new T.Group();hg.position.set(0,.735,.035);hg.scale.setScalar(.91);ub.add(hg);
const HR=.145;
// helmet shell: sphere deformed into an elongated race shell with a chin bar and raised neck cut-out
const rdHdef=g=>{const p=g.attributes.position,sm=(e0,e1,v)=>{const t=Math.max(0,Math.min(1,(v-e0)/(e1-e0)));return t*t*(3-2*t)};
 // full-face shell from real proportions (units of HR): egg plan (narrow brow, full rear), crown dome, chin bar jutting forward,
 // squared superellipse sections, bottom edge rising from the chin to behind the ears and dropping a little at the nape
 const B=.86,Ct=1.0,Cb=1.06,Af=1.1,Ab=1.28,n=2.5;
 for(let i=0;i<p.count;i++){const x0=p.getX(i),y0=p.getY(i),z0=p.getZ(i),r=Math.hypot(x0,y0,z0)/HR,x=x0/HR/r,y=y0/HR/r,z=z0/HR/r;
  const bw=B*(1-.09*sm(0,1,z)+.03*sm(0,-.8,z)),C=y>0?Ct*(1-.04*sm(0,-1,z)):Cb,A=z>0?Af:Ab;
  let X=x*bw,Y=y*C,Z=z*A;const k=Math.pow(Math.pow(Math.abs(X/bw),n)+Math.pow(Math.abs(Y/C),n)+Math.pow(Math.abs(Z/A),n),1/n);X/=k;Y/=k;Z/=k;
  const lo=sm(0,-1,y),fr=sm(-.1,.8,z);
  Z+=.34*lo*fr*(1-.4*lo);Y-=.06*lo*fr;X*=1-.2*lo*fr;           // chin bar: forward and down, narrower
  if(z<0)Z*=1-.12*sm(-.2,-1,y);                                 // nape tucks in
  X*=1-.05*sm(.3,1,y);                                          // crown narrows a touch
  const yb=-Cb*(.7+.26*sm(-.2,.9,z)+.08*sm(-.4,-1,z));if(Y<yb)Y=yb+(Y-yb)*.15;   // neck opening edge
  p.setXYZ(i,X*HR*r,Y*HR*r,Z*HR*r)}return rdSmooth(g)};
// patch on the helmet sphere: azimuth a in [-A,A] (0 = front), polar angle between th0(a) and th1(a); r offset
const rdPatch=(A,th0,th1,off,NA=40,NV=10,a0=0)=>{const pos=[],idx=[];for(let i=0;i<=NA;i++){const a=-A+2*A*i/NA;for(let j=0;j<=NV;j++){const th=th0(a)+(th1(a)-th0(a))*j/NV,r=HR+off,aa=a+a0;pos.push(r*Math.sin(th)*Math.sin(aa),r*Math.cos(th),r*Math.sin(th)*Math.cos(aa))}}
 for(let i=0;i<NA;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+1,c=a+NV+1,d=c+1;idx.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return rdHdef(g)};
{const shg=new T.SphereGeometry(HR,72,52);shg.rotateY(-PI/2);mesh(rdHdef(shg),helmet,hg);
 const vA=1.38,vT=a=>1.0-.08*Math.pow(a/vA,2),vB=a=>1.96-.32*Math.pow(Math.abs(a)/vA,1.5);
 // eye port rim (matte), smoked visor following the shell, bottom edge gasket, visor pivot
 mesh(rdPatch(vA+.07,a=>vT(a)-.06,a=>vB(a)+.04,.0016),graph,hg);
 const vs=mesh(rdPatch(vA,vT,vB,.0045),visor,hg);vs.material=visor.clone();vs.material.side=T.DoubleSide;vs.material.envMapIntensity=1.7;vs.material.color.setHex(0x06080c);vs.material.roughness=.04;vs.material.metalness=.65;vs.material.iridescence=.6;vs.material.iridescenceIOR=1.5;vs.material.iridescenceThicknessRange=[250,420];
 mesh(rdPatch(vA,a=>vB(a)-.03,vB,.0062,40,2),graph,hg);
 mesh(rdPatch(vA,a=>vT(a),a=>vT(a)+.035,.0058,40,2),graph,hg);
 // brow ridge: a proud band over the eye port, sharp stepped edge
 mesh(rdPatch(vA+.12,a=>vT(a)-.2,a=>vT(a)-.012,.007,40,3),helmet,hg);
 // angular cheek plates + chin bar crease + chin vent
 
 // rear wing: broad swept spoiler, glossy smoke, on a short central pylon
 {const wm=helmCr;
  // discreet rear spoiler: a raised glossy duck-tail band across the back of the crown
  mesh(rdPatch(.55,a=>2.02+.12*Math.pow(Math.abs(a)/.55,2),a=>2.2+.05*Math.pow(Math.abs(a)/.55,2),.012,30,4,PI),wm,hg);mesh(rdPatch(.55,a=>2.2+.05*Math.pow(Math.abs(a)/.55,2),a=>2.24,.006,30,2,PI),graph,hg);
  // sharp crease plates on the sides of the shell (proud by 6 mm) leading back to the wing
  for(const sx of[-1,1]){mesh(rdPatch(.62,a=>1.05+.18*Math.abs(a)/.62,a=>1.8-.14*Math.abs(a)/.62,.006,30,8,sx*1.9),helmCr,hg);
   mesh(rdPatch(.4,a=>1.5,a=>1.56,.008,20,2,sx*2.25),graph,hg)}}
 // top vent + chin vent + cheek vents
 const nr=put(mesh(new T.TorusGeometry(.098,.022,10,32),rubber,hg),0,-.13,-.02,PI/2);nr.scale.set(1,1.15,1)}
// arms: two-bone IK from the shoulders to the grips; a custom swept tube is refilled each frame (19 rings x 15)
const SHL=[V(-.222,.468,0),V(.222,.468,0)],GRP=[V(-.33,1.04,.41),V(.33,1.04,.41)],ARM=[];
const RDN=18,RDM=14,slK=[[0,.076],[.08,.086],[.24,.08],[.42,.066],[.52,.06],[.62,.058],[.82,.049],[1,.042]];
for(let i=0;i<2;i++){const sx=i?1:-1,g=RdSweep(RDN,RDM),ua=mesh(g,i?sleeveR:sleeveL);ua.frustumCulled=false;
 const RA=new Float32Array(RDN+1),RB=new Float32Array(RDN+1),P=[];for(let k=0;k<=RDN;k++){const t=k/RDN,cp=Math.sqrt(Math.max(0,1-Math.pow(1-Math.min(1,t/.06),2)));RA[k]=rdProf(slK,t)*cp;RB[k]=RA[k]*.92;P.push(new T.Vector3())}
 const el=mesh(new T.SphereGeometry(.05,18,12),leather);el.scale.set(.8,.3,1.0);
 // gauntlet cuff of the glove, flared over the sleeve end
 const cl=new T.LatheGeometry([[.048,-.045],[.052,-.04],[.057,-.01],[.059,.025],[.052,.045],[.046,.044]].map(([r,y])=>new T.Vector2(r,y)),20),cf=mesh(cl,glove);
 for(const o of[ua,el,cf])o.userData.keep=1;ARM.push({ua,g,P,RA,RB,el,cf,ref:V(sx,.8,0)});
 // gloved hand wrapped around the grip: 4 curled fingers with knuckles, thumb, palm and knuckle guard
 const gx=sx*.325,cy=1.038,cz=.408;
 for(let k=0;k<4;k++){const x0=sx*(.298+.0205*k),R=.0262,r0=.0105-.0006*(k%3),keys=[V(x0,cy+.04,cz-.1),V(x0,cy+.02,cz-.062)];
  for(let a=.25;a<=4.5;a+=.5)keys.push(V(x0,cy+R*Math.sin(a),cz-R*Math.cos(a)));
  rdTube(keys,t=>r0*(1-.12*t)*(1+.12*rdG(t-.3,.06)+.1*rdG(t-.6,.05)),20,8,gloveF,lean,{capB:.12,ref:V(1,0,0)})}
 {const x0=sx*.268,R=.0245,keys=[V(x0+sx*.03,cy-.01,cz-.06)];for(let a=1.0;a<=4.2;a+=.5)keys.push(V(x0,cy+R*Math.sin(a),cz-R*Math.cos(a)));
  rdTube(keys,t=>.0125*(1-.15*t),16,8,glove,lean,{capA:.1,capB:.12,ref:V(1,0,0)})}
 const pm=put(mesh(new T.SphereGeometry(.046,20,14),glove),gx,1.056,.372);pm.scale.set(1.06,.58,1.25);
 const bk=put(mesh(new T.SphereGeometry(.04,18,12),glove),gx,1.07,.35);bk.scale.set(1.1,.55,1.4);
 // hard knuckle guard: curved shell with 3 raised ridges, wrist closure strap with buckle, thumb armour
 {const kg=put(bkRB(.088,.014,.052,.006,graph),gx,1.083,.397,.22);
  for(let k=0;k<3;k++)put(bkRB(.07,.006,.007,.002,gloveF),gx,1.092,.405-k*.011,.22);
  put(bkRB(.1,.018,.026,.007,glove),gx,1.0,.296,.2);put(bkRB(.026,.02,.02,.004,satin),gx+sx*.045,1.002,.296,.2);
  put(bkRB(.02,.012,.04,.005,graph),sx*.268,1.062,.36,.3)}
 for(let k=0;k<4;k++)put(mesh(new T.SphereGeometry(.0105,10,8),graph),sx*(.298+.0205*k),1.07,.412).scale.set(1,.7,1)}
const _s=new T.Vector3(),_d=new T.Vector3(),_p=new T.Vector3(),_e=new T.Vector3(),_w=new T.Vector3(),_z=new T.Vector3(),_u=new T.Vector3(),_q=new T.Vector3();
function arms(){armsP();bodyPose()}
function armsP(){ub.updateMatrix();for(let i=0;i<2;i++){const sx=i?1:-1,A=ARM[i],G=GRP[i];_s.copy(SHL[i]).applyMatrix4(ub.matrix);
 const l1=.3,l2=.31;_d.subVectors(G,_s);let d=_d.length();d=Math.min(d,l1+l2-.004);_d.normalize();const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));
 _p.set(sx*.85,-.5,-.15);_p.addScaledVector(_d,-_p.dot(_d)).normalize();_e.copy(_s).addScaledVector(_d,a).addScaledVector(_p,h);
 const W=_w.copy(G).addScaledVector(_d,-.075);_u.subVectors(_s,_e).normalize();_z.copy(_s).addScaledVector(_u,.04);
 const P=A.P,N=RDN;for(let k=0;k<=N;k++){const t=k/N,l0=2*(t-.5)*(t-1),l1_=-4*t*(t-1),l2_=2*t*(t-.5);P[k].set(_z.x*l0+_e.x*l1_+W.x*l2_,_z.y*l0+_e.y*l1_+W.y*l2_,_z.z*l0+_e.z*l1_+W.z*l2_)}
 rdSweepSet(A.g,P,A.RA,A.RB,A.ref);
 // elbow armour cup on the outer/upper side of the bend, cuff on the wrist
 _q.subVectors(W,_s).normalize();_u.copy(A.ref).addScaledVector(_q,-A.ref.dot(_q)).normalize();A.el.position.copy(_e).addScaledVector(_u,.05);A.el.quaternion.setFromUnitVectors(UP,_u);
 _q.subVectors(G,_e).normalize();A.cf.position.copy(G).addScaledVector(_q,-.088);A.cf.quaternion.setFromUnitVectors(UP,_q)}}
// realistic rider body: CC0 MakeHuman base mesh (male, athletic), skinned on a 20-bone rig; jacket/sleeves/jeans keep their textures (UVs baked per region)
const BODY={on:0};
fetch('assets/rider-body.json').then(r=>r.json()).then(d=>{
 const bones=d.bones.map(([n,p,h])=>{const b=new T.Bone();b.name=n;b.userData.h=V(...h);return b});
 d.bones.forEach(([n,p],i)=>{const b=bones[i];if(p<0)b.position.copy(b.userData.h);else{b.position.subVectors(b.userData.h,bones[p].userData.h);bones[p].add(b)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(d.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(d.uv,2));
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(d.si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(d.sw,4));
 const ix=[];d.g.forEach((a,k)=>{g.addGroup(ix.length,a.length,k);ix.push(...a)});g.setIndex(ix);g.computeVertexNormals();
 const sm=new T.SkinnedMesh(g,[suit,sleeveL,sleeveR,jeans]);sm.castShadow=sm.receiveShadow=true;sm.frustumCulled=false;
 const rg=new T.Group();rg.position.set(0,.93-d.bones[d.bones.findIndex(b=>b[0]=='ul.L')][2][1],-.276);lean.add(rg);rg.add(bones[0]);rg.add(sm);rg.updateMatrixWorld(true);sm.bind(new T.Skeleton(bones));
 const B={};bones.forEach(b=>B[b.name]=b);
 // hide the old procedural torso/sleeves/legs (keep helmet, gloves, boots)
 ub.children.forEach(c=>{if(c!==hg)c.visible=false});lean.children.forEach(c=>{if(c.material===jeans)c.visible=false});ARM.forEach(A=>{A.ua.visible=false;A.el.visible=false});
 hg.scale.setScalar(.82);Object.assign(BODY,{on:1,B,rg,hg0:hg.position.clone(),hd0:null});bodyPose()}).catch(()=>{});
const _bq=new T.Quaternion(),_bq2=new T.Quaternion(),_bm=new T.Matrix4(),_bv=new T.Vector3(),_bv2=new T.Vector3(),_bx=new T.Vector3(),_by=new T.Vector3(),_bz=new T.Vector3(),_be=new T.Euler();
// world rotation that maps the rest frame (dir,pole) of a bone onto (dir',pole'); rest bones carry no rotation
function bFrame(d,p,out){_bz.copy(d).normalize();_bx.copy(p).addScaledVector(_bz,-p.dot(_bz)).normalize();_by.crossVectors(_bz,_bx);return out.makeBasis(_bx,_by,_bz)}
const _bmA=new T.Matrix4(),_bmB=new T.Matrix4();
function bAim(b,d0,p0,d1,p1){bFrame(d1,p1,_bmA);bFrame(d0,p0,_bmB);_bmA.multiply(_bmB.transpose());_bq.setFromRotationMatrix(_bmA);
 b.parent.getWorldQuaternion(_bq2);const rq=BODY.rg.getWorldQuaternion(new T.Quaternion());_bq2.premultiply(rq.invert());b.quaternion.copy(_bq2.invert().multiply(_bq))}
function bRest(n){return BODY.B[n].userData.h}
function bWorld(n,out){BODY.B[n].getWorldPosition(out);return BODY.rg.worldToLocal(out)}
function ik2(a,b,c,T_,pole,l1,l2){// returns elbow position for a 2-bone chain from a towards T_
 const dd=_bv.subVectors(T_,a);let L=dd.length();L=Math.min(L,l1+l2-.002);dd.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x));
 const pp=pole.clone().addScaledVector(dd,-pole.dot(dd)).normalize();return a.clone().addScaledVector(dd,x).addScaledVector(pp,h)}
function bodyPose(){if(!BODY.on)return;const{B,rg}=BODY;ub.updateMatrix();
 const qU=_bq.setFromEuler(ub.rotation),I=new T.Quaternion();
 // torso: pelvis rolls a little, spine takes the tuck/lean progressively
 B.hip.quaternion.copy(I).slerp(qU,.25).multiply(_bq2.setFromAxisAngle(_bx.set(1,0,0),.17));B.sp1.quaternion.copy(I).slerp(qU,.3);B.sp2.quaternion.copy(I).slerp(qU,.3);B.sp3.quaternion.copy(I).slerp(qU,.25);
 B.neck.quaternion.copy(I).slerp(qU,-.35);
 rg.updateMatrixWorld(true);
 // legs: fixed knee against the tank and ball of the foot on the peg (lean frame -> rig frame)
 for(const s of['L','R']){const sx=s=='L'?1:-1,u=B['ul.'+s],l=B['ll.'+s];
  const K=rg.worldToLocal(lean.localToWorld(V(sx*.2,.76,.13))),A=rg.worldToLocal(lean.localToWorld(V(sx*.18,.5,-.17)));
  const h=bWorld('ul.'+s,new T.Vector3()),l1=bRest('ll.'+s).distanceTo(bRest('ul.'+s)),l2=bRest('ft.'+s).distanceTo(bRest('ll.'+s));
  const k=ik2(h,null,null,A,_bv2.copy(K).sub(h),l1,l2);
  bAim(u,_bv.subVectors(bRest('ll.'+s),bRest('ul.'+s)).clone(),V(0,0,1),k.clone().sub(h),V(0,.3,1));u.updateMatrixWorld(true);
  bAim(l,_bv.subVectors(bRest('ft.'+s),bRest('ll.'+s)).clone(),V(0,0,-1),A.clone().sub(k),V(0,-.2,-1));l.updateMatrixWorld(true)}
 // arms: two-bone IK from the shoulder to the wrist behind each grip
 for(let i=0;i<2;i++){const s=i?'L':'R',sx=i?1:-1,u=B['ua.'+s],l=B['la.'+s];
  const G=rg.worldToLocal(lean.localToWorld(GRP[i].clone())),sh=bWorld('ua.'+s,new T.Vector3());
  const dd=G.clone().sub(sh).normalize(),W=G.clone().addScaledVector(dd,-.075);
  const l1=bRest('la.'+s).distanceTo(bRest('ua.'+s)),l2=bRest('hd.'+s).distanceTo(bRest('la.'+s));
  const e=ik2(sh,null,null,W,V(sx*.85,-.5,-.15),l1,l2);
  bAim(u,_bv.subVectors(bRest('la.'+s),bRest('ua.'+s)).clone(),V(0,0,-1),e.clone().sub(sh),V(sx*.6,.5,-.3));u.updateMatrixWorld(true);
  bAim(l,_bv.subVectors(bRest('hd.'+s),bRest('la.'+s)).clone(),V(0,1,0),W.clone().sub(e),V(0,1,0));l.updateMatrixWorld(true)}
 // helmet follows the neck of the body
 const hp=bWorld('head',new T.Vector3());if(!BODY.hd0){BODY.hd0=1;BODY.hoff=null}
 hp.add(_bv.set(0,.046,.03).applyQuaternion(B.neck.getWorldQuaternion(_bq2)));rg.localToWorld(hp);ub.worldToLocal(hp);hg.position.copy(hp)}
const head=new T.SpotLight(0xf2f6ff,0,90,.5,.55,1);head.position.set(0,.9,.75);lean.add(head);head.target.position.set(0,-.4,16);lean.add(head.target);
const tail=new T.PointLight(0xff2a10,0,6,2);tail.position.set(0,.96,-1.0);lean.add(tail);
// bake static parts: merge meshes sharing a material inside each moving group (big draw-call saving)
function rdBake(root,bounds){root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),B=new Map(),dead=[],M4=new T.Matrix4();
 const take=o=>{if(o.userData.keep)return;if(o.isMesh){let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')g.deleteAttribute(k);
   if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));g.applyMatrix4(M4.multiplyMatrices(inv,o.matrixWorld));let a=B.get(o.material);if(!a)B.set(o.material,a=[]);a.push(g);dead.push(o)}
  for(const c of o.children)if(!bounds.has(c))take(c)};
 for(const c of root.children)if(!bounds.has(c))take(c);for(const o of dead)o.parent&&o.parent.remove(o);
 for(const[mt,gs]of B){const m=new T.Mesh(mergeGeometries(gs),mt);m.castShadow=!mt.transparent;m.receiveShadow=true;root.add(m)}}
{const la=cam.lookAt.bind(cam),p=new T.Vector3(),q=new T.Vector3();cam.lookAt=function(...a){const v=window.__rdv;if(v){bike.updateMatrixWorld(true);cam.position.copy(lean.localToWorld(p.set(v[0],v[1],v[2])));la(lean.localToWorld(q.set(v[3],v[4],v[5])));return}la(...a)}} // RDTEST
rdBake(hg,new Set());rdBake(ub,new Set([hg]));rdBake(wheelF,new Set());rdBake(wheelR,new Set());rdBake(frontS,new Set([wheelF]));rdBake(rearS,new Set([wheelR]));rdBake(lean,new Set([frontS,rearS,ub]));window.__rdTri=(()=>{let n=0,c=0;bike.traverse(o=>{if(o.isMesh){c++;n+=o.geometry.attributes.position.count/3}});return[c,n|0]})();

/* ---------- gates & billboards ---------- */
function wrapTxt(x,t,mw){const w=t.split(' '),out=[];let l='';for(const s of w){const tt=l?l+' '+s:s;if(x.measureText(tt).width>mw&&l){out.push(l);l=s}else l=tt}out.push(l);return out}
const at=f=>Math.min(N,Math.max(0,Math.round(f*N)));
const flags=[],boards=[],GATES=[],BB=[],LET=[];
/* ---------- landmarks: start tunnel, campus buildings, skill totems, service stalls ---------- */
const SP0=SP[0],TG0=TG[0].clone().setY(0).normalize(),SD0=new T.Vector3().crossVectors(TG0,UP).normalize();
const TUN={len:100,hw:7.6,wh:4.6,ah:4.2},DCa=74,DR=96;
const tunLoc=(x,z)=>{const dx=x-SP0.x,dz=z-SP0.z;return[-(dx*TG0.x+dz*TG0.z),dx*SD0.x+dz*SD0.z]};
const dhash=k=>{const q=Math.sin(k*127.1+311.7)*43758.5453;return q-Math.floor(q)};
const dbump=(al,lt,a0,l0,H,s1,s2,rot)=>{const c=Math.cos(rot),s=Math.sin(rot),u=(al-a0)*c+(lt-l0)*s,v=-(al-a0)*s+(lt-l0)*c;return H*Math.exp(-(u*u/(s1*s1)+v*v/(s2*s2))/3.2)};
const drdg=(x,y)=>1-Math.abs(nz(x,y)/14);
// natural mountain: a few warped anisotropic masses (two peaks, shoulders, a spur) + multi-octave ridged noise, soft strata only on the flanks
const domeH=(al,lt)=>{const r=Math.hypot(al-DCa,lt);let h=-20;
 if(r<=DR){const wx=al+nz(al*2.3+40,lt*2.3)*.45,wz=lt+nz(lt*2.3+90,al*2.3)*.45;
  const b=.92*Math.pow(Math.pow(dbump(wx,wz,DCa+10,-12,80,34,26,.5),4)+Math.pow(dbump(wx,wz,DCa-12,32,60,20,22,-.4),4)+Math.pow(dbump(wx,wz,DCa-34,-36,38,24,20,.2),4)+Math.pow(dbump(wx,wz,DCa+54,42,40,30,15,.9),4)+Math.pow(dbump(wx,wz,24,-4,34,28,38,0),4)+Math.pow(dbump(wx,wz,DCa-40,8,26,26,30,.3),4)+Math.pow(dbump(wx,wz,DCa+22,-64,32,28,15,-.3),4)+Math.pow(dbump(wx,wz,DCa+48,-6,22,22,40,0),4),.25);
  const rg=drdg(al*3+500,lt*3)*.55+drdg(al*6.3+9,lt*6.3)*.28+drdg(al*13+4,lt*13+2)*.14+drdg(al*27,lt*27+8)*.07;
  h=Math.max(0,b+(rg-.58)*15*sm(3,45,b)+nz(al*9,lt*9)*.05*sm(1,12,b))*sm(DR*.94,DR*.68,r)}
 const a=Math.abs(lt),hw=TUN.hw,rb=3*Math.sin(lt*.19+1)*Math.sin(lt*.061+.5)*sm(hw+2,hw+9,a);
 if(al<.2){if(a<hw+1.4)h=-20;else h=Math.min(h,(a-hw-1.4)*2.6,(al+5+rb)*3)}else if(a<hw+2.6&&al<TUN.len)h=Math.max(h,TUN.wh+TUN.ah+1.6);
 // soft noise-warped strata (varying thickness) blended in lightly: no regular terraces
 if(h>3&&al<130){const kz=sm(130,40,al)*sm(3,12,h)*.4,wy=h+nz(al*4+7,lt*4)*.2,lay=3.2+nz(al*1.5,lt*1.5+50)*.07+nz(wy*.9,al*.7)*.03,u=wy/lay,fl=Math.floor(u);
  h=lerp(h,lay*(fl+sm(.4,1,u-fl))-(wy-h),kz)+Math.sin(al*1.3+lt*.9)*Math.sin(lt*1.7-al*.8)*.2*kz;if(al>=.2&&a<hw+2.6&&al<TUN.len)h=Math.max(h,TUN.wh+TUN.ah+1.6)}
 return h};
const EX=[{x:SP0.x-TG0.x*DCa,z:SP0.z-TG0.z*DCa,r:DR-4,flat:false}];
/* ---------- limestone rock shading shared by the tunnel mountain and the gorge cliffs ---------- */
const ROCKN={value:null};{const t=new T.DataTexture(new Uint8Array([128,128,255,255]),1,1);t.needsUpdate=true;ROCKN.value=t;new T.TextureLoader().load(QL>0?'assets/ph/marble_cliff_03_nor_gl.webp':'assets/rock_face_nor_gl.webp',tx=>{tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=ANI;ROCKN.value=tx})}
const LIME_GLSL=`uniform sampler2D nrmMap;
vec3 triS(sampler2D t,vec3 p,vec3 w,float sc){return texture2D(t,p.zy*sc).rgb*w.x+texture2D(t,p.xz*sc).rgb*w.y+texture2D(t,p.xy*sc).rgb*w.z;}
vec3 triN(vec3 wp,vec3 n,vec3 w,float sc){vec3 tx=texture2D(nrmMap,wp.zy*sc).xyz*2.-1.,ty=texture2D(nrmMap,wp.xz*sc).xyz*2.-1.,tz=texture2D(nrmMap,wp.xy*sc).xyz*2.-1.;
 tx=vec3(tx.xy+n.zy,abs(tx.z)*n.x);ty=vec3(ty.xy+n.xz,abs(ty.z)*n.y);tz=vec3(tz.xy+n.xy,abs(tz.z)*n.z);return normalize(tx.zyx*w.x+ty.xzy*w.y+tz.xyz*w.z);}
vec3 limeCol(float lum,vec3 wp,vec3 wn,float hw,float bh,float ph){
 vec3 b=vec3(.36,.33,.29)*clamp(.3+.7*lum,.25,1.7);
 float yb=wp.y+1.3*sin(wp.x*.045+wp.z*.06)+.7*sin(wp.z*.11+wp.x*.05);
 float bi=floor(yb/2.4),bf=bh>=0.?1.:fract(yb/2.4),h1=bh>=0.?bh:fract(sin(bi*12.9898)*43758.5453),h2=fract(sin(bi*78.233)*12345.679);
 vec3 band=mix(vec3(.7,.68,.64),vec3(1.12,1.08,1.),h1);band=mix(band,band*vec3(1.12,.9,.66),step(.68,h2)*.55);
 band*=.5+.5*smoothstep(0.,.1,bf);band*=1.-.65*smoothstep(.72,1.,ph);band*=.92+.08*step(.5,fract(yb*2.1));
 float wall=1.-smoothstep(.5,.85,wn.y);
 float cc=wp.x*.83+wp.z*.56,sk=pow(sin(cc*2.7+sin(cc*.9)*2.)*.5+.5,5.),sk2=sin(cc*8.3+1.7)*.5+.5;
 float stk=smoothstep(.3,.8,sk*(.55+.6*sk2))*(.55+.45*sin(wp.y*.31+cc*1.3))*wall;
 float jc=abs(fract(cc*.17+sin(wp.y*.05)*.3+floor(wp.y/6.)*.37)-.5),crk=(1.-smoothstep(.0,.03,jc))*wall;
 vec3 r=b*band;r=mix(r,r*vec3(.42,.46,.5),stk*.9);r*=1.-.55*crk;
 float nv=.5+.5*sin(wp.x*.9+wp.y)*sin(wp.z*.8-wp.y*1.3);
 r=mix(r,vec3(.2,.26,.1)*(.7+.5*lum),smoothstep(.5,.8,wn.y)*smoothstep(.3,.7,nv)*.8*step(2.,hw));
 r*=.8+.36*(.5+.5*sin(wp.x*.21+wp.y*.4)*sin(wp.z*.19-wp.y*.33));
 r*=1.-.5*(1.-smoothstep(.2,2.6,hw));
 return r;}`;
const GSH=[];
/* ---------- décor : zones de la balade (pont, lac, village, météo) ---------- */
const DU={bridge:.488,lake:.355,vil:.605,cow:.245,cham:.69,rain:[.4,.465],snow:[.64,.74],aut:[.285,.395],mist:[0,.21]};
// a gorge crosses the road under a suspension bridge; a waterfall drops into it upstream
const GBi=at(DU.bridge),GBR=SP[GBi].clone(),GA_=TG[GBi].clone().setY(0).normalize(),GS_=new T.Vector3().crossVectors(GA_,UP).normalize(),GHW=27,GFALL=56;
const gLoc=(x,z)=>{const dx=x-GBR.x,dz=z-GBR.z;return[dx*GA_.x+dz*GA_.z,dx*GS_.x+dz*GS_.z]};
const gDepth=lt=>lerp(34,12,sm(GFALL-6,GFALL+4,lt));
// the river meanders inside the gorge (straight at the waterfall) and the wall tops run at varying distances from it
const gMc=lt=>(2.8*Math.sin(lt*.021+1)+1.3*Math.sin(lt*.057+2.3)+.5*Math.sin(lt*.13))*sm(6,26,Math.abs(lt-GFALL));
const gRun=(lt,sd)=>Math.max(6,Math.min(13,10+2.1*Math.sin(lt*.037+sd*1.9)+1.5*Math.sin(lt*.11+sd*4.1)+.8*Math.sin(lt*.29+sd)));
const gorgeY=(x,z,y)=>{const [al,lt]=gLoc(x,z);if(Math.abs(al)>GHW||Math.abs(lt)>950)return y;const w=sm(GHW,GHW-15,Math.abs(al))*sm(950,760,Math.abs(lt));return lerp(y,Math.min(y,GBR.y-gDepth(lt)+nz(x*4,z*4)*.03*sm(10,2,Math.abs(al))),w)};
const inGorge=(x,z,pad)=>{const [al,lt]=gLoc(x,z);return Math.abs(al)<GHW+pad&&Math.abs(lt)<950};
// gorge cliffs: finely tessellated layered-limestone walls (terraced strata, fracture blocks, bank rubble) replacing the coarse terrain inside the gorge
function gorgeCliffs(){const g=new T.Group();S.add(g);let sd0=77;const rr=()=>(sd0=(sd0*16807)%2147483647)/2147483647;
 const COLS=[];for(let k=-44;k<=44;k+=(Math.abs(k)<30?.75:2))COLS.push(k);const NC=COLS.length;
 const half=[0];{let l=0;while(l<950){l=Math.min(950,l+1.6+l*.02);half.push(l)}}const ROWS=[];for(let k=half.length-1;k>0;k--)ROWS.push(-half[k]);for(const l of half)ROWS.push(l);const NR=ROWS.length;
 const P3=(al,lt)=>v_.copy(GBR).addScaledVector(GA_,al).addScaledVector(GS_,lt);
 const ghAt=(al,lt)=>{const p=P3(al,lt),[n,d]=near(p.x,p.z);return gh(p.x,p.z,SP[n].y,d)};
 const rowInfo=lt=>{const wl=sm(950,760,Math.abs(lt));return{lt,wl,yL:ghAt(-GHW,lt),yR:ghAt(GHW,lt),yF:GBR.y-gDepth(lt)-.3}};
 const surf=(al,lt,ri,yTc)=>{const sd=al<0?-1:1,mc=gMc(lt)*ri.wl,A=Math.abs(al-mc),dw=sd*(al-mc),yT=yTc!==undefined?yTc:sd<0?ri.yL:ri.yR,fl=lerp(yT,ri.yF,ri.wl);
  const rn=(Math.sin(lt*.9+A*.6)*Math.sin(lt*.37-A*1.1)+Math.sin(lt*2.3+A*1.9)*.5)*.8*sm(3.5,6,A)*(1-sm(8,11,A));
  const bk=(1.1*sm(3,9,A)+rn)*ri.wl;surf.b=.5;surf.p=0;surf.s=0;if(A<=9)return Math.min(yT,fl+bk);
  const s=Math.min(1,Math.max(0,(dw-9)/gRun(lt,sd))),H=Math.max(.01,yT-(fl+1.1*ri.wl)),gg=1-Math.pow(1-s,1.2);let hh=H*gg;surf.s=s;
  const lay=3.6+Math.sin(lt*.013+sd)*.7,col=Math.floor(lt/6.5+Math.sin(lt*.05+sd*2)*2),fo=(dhash(col*1.7+sd*13)-.5)*lay*.6,u=(hh+fo+Math.sin(lt*.11+A*.3)*.25)/lay,fr=Math.floor(u),T2=lay*(fr+sm(.55,1,u-fr))-fo;
  const kt=sm(.02,.1,s)*(1-sm(.82,1,s));surf.b=dhash(fr+col*.3+sd*7);surf.p=sm(.55,1,u-fr)*kt;hh=lerp(hh,T2,kt)+Math.sin(lt*1.9+A*2.3)*Math.sin(A*1.7-lt*.8)*.22*kt;hh=Math.max(0,Math.min(H,hh));return fl+1.1*ri.wl+hh};
 const bd=new Float32Array(NR*NC*2),pos=new Float32Array(NR*NC*3),uv=new Float32Array(NR*NC*2),ya=new Float32Array(NR*NC),idx=[];
 for(let j=0;j<NR;j++){const lt=ROWS[j],ri=rowInfo(lt);for(let i=0;i<NC;i++){const al=COLS[i],A=Math.abs(al),yTc=A>=GHW?ghAt(al,lt):undefined,y=surf(al,lt,ri,yTc),p=P3(al,lt),k=j*NC+i;pos[k*3]=p.x;pos[k*3+1]=y;pos[k*3+2]=p.z;ya[k]=y;uv[k*2]=surf.s;bd[k*2]=surf.b;bd[k*2+1]=surf.p;uv[k*2+1]=y-(ri.yF+.9)}}
 for(let j=0;j<NR-1;j++)for(let i=0;i<NC-1;i++){const a=j*NC+i,b=a+1,c=a+NC,d=c+1;idx.push(a,c,b,b,c,d)}
 const col=new Float32Array(NR*NC*3);for(let j=0;j<NR;j++)for(let i=0;i<NC;i++){const k=j*NC+i,av=((i>0?ya[k-1]:ya[k])+(i<NC-1?ya[k+1]:ya[k])+(j>0?ya[k-NC]:ya[k])+(j<NR-1?ya[k+NC]:ya[k]))/4,ao=1-Math.min(.7,Math.max(-.2,(av-ya[k])*1.1));col[k*3]=col[k*3+1]=col[k*3+2]=ao}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('color',new T.BufferAttribute(col,3));geo.setAttribute('bed',new T.BufferAttribute(bd,2));geo.setIndex(idx);geo.computeVertexNormals();
 const nA=geo.attributes.normal;
 // bank rubble and fallen blocks (welded, displaced icospheres merged into the same geometry)
 const bg=[],bnum=MOB?44:80,fo=[];
 const rock=(x,z,cy,sx,sy,sz,ri,det,sq=.55)=>{const ph=rr()*6,ig=new T.IcosahedronGeometry(1,det),ip=ig.attributes.position,mp=new Map(),ix=[],nv=[];
  for(let k=0;k<ip.count;k++){const px=ip.getX(k),py=ip.getY(k),pz=ip.getZ(k),f=1+.22*Math.sin(px*3.1+ph)*Math.cos(pz*2.7+ph)+.14*Math.sin(py*5.3+ph*2)+.07*Math.sin((px+py+pz)*9);let q=py<0?py*sq:py;const key=Math.round(px*500)+'_'+Math.round(py*500)+'_'+Math.round(pz*500);let id=mp.get(key);if(id===undefined){id=nv.length/3;mp.set(key,id);const ox=px*f*sx,oz=pz*f*sz;nv.push(x+GA_.x*ox+GS_.x*oz,cy+q*f*sy,z+GA_.z*ox+GS_.z*oz)}ix.push(id)}
  const bgm=new T.BufferGeometry(),bu=new Float32Array(nv.length/3*2),bc=new Float32Array(nv.length).fill(.9);for(let k=0;k<nv.length/3;k++){bu[k*2]=.3;bu[k*2+1]=nv[k*3+1]-(ri.yF+.9)}
  bgm.setAttribute('position',new T.Float32BufferAttribute(nv,3));bgm.setAttribute('uv',new T.BufferAttribute(bu,2));bgm.setAttribute('color',new T.BufferAttribute(bc,3));bgm.setAttribute('bed',new T.BufferAttribute(new Float32Array(nv.length/3*2).fill(.5),2));bgm.setIndex(ix);bgm.computeVertexNormals();bg.push(bgm)};
 for(let b=0;b<bnum;b++){const lt=(rr()<.5?-1:1)*Math.pow(rr(),1.7)*420,sd=rr()<.5?-1:1,ri=rowInfo(lt),al=gMc(lt)*ri.wl+sd*(4+rr()*8);if(Math.abs(lt-GFALL)<9)continue;
  const R0=.7+Math.pow(rr(),2)*2.4,sx=R0*(.9+rr()*.6),sy=R0*(.8+rr()*.5),sz=R0*(.9+rr()*.6),cy=surf(al,lt,ri)+sy*.1,p=P3(al,lt);rock(p.x,p.z,cy,sx,sy,sz,ri,MOB?1:2)}
 // scree aprons at the foot of the walls
 for(let b=0,n=MOB?16:34;b<n;b++){const lt=(rr()*2-1)*Math.pow(rr(),1.3)*320,sd=rr()<.5?-1:1,ri=rowInfo(lt);if(Math.abs(lt-GFALL)<16)continue;const al=gMc(lt)*ri.wl+sd*(9.3+rr()*2.4),p=P3(al,lt);rock(p.x,p.z,surf(al,lt,ri)-.15,2.4+rr()*2.2,1.2+rr()*1.8,2.8+rr()*5,ri,MOB?1:2,.2)}
 // rock outcrops on the upper rims, so the walls blend into the grass
 for(let b=0,n=MOB?14:30;b<n;b++){const lt=(rr()*2-1)*Math.pow(rr(),1.2)*380,sd=rr()<.5?-1:1,ri=rowInfo(lt);if(Math.abs(lt-GFALL)<12||Math.abs(lt)<10)continue;const al=Math.max(-25.5,Math.min(25.5,gMc(lt)*ri.wl+sd*(9+gRun(lt,sd)+sd*0+rr()*3.2))),p=P3(al,lt),R0=1.1+Math.pow(rr(),1.5)*2.2;rock(p.x,p.z,surf(al,lt,ri)-.1,R0*(.9+rr()*.7),R0*(.7+rr()*.6),R0*(.9+rr()*.8),ri,MOB?1:2)}
 // boulders in the river, with foam rings and shoreline foam
 {const wy=ri=>ri.yF+1.22;for(let b=0,n=MOB?10:18;b<n;b++){const lt=rr()<.7?-215+rr()*245:85+rr()*180,ri=rowInfo(lt),al=gMc(lt)*ri.wl+(rr()-.5)*7,R0=.8+rr()*1.1,p=P3(al,lt),x=p.x,z=p.z;
   rock(x,z,ri.yF+.45,R0*(.9+rr()*.5),R0*(.7+rr()*.5),R0*(.9+rr()*.5),ri,MOB?1:2);const w=wy(ri);for(let q=0;q<3;q++)fo.push([x+(rr()-.5)*R0*1.4,w,z+(rr()-.5)*R0*1.4,R0*(1.7+q*.55+rr()*.5),R0*(2.2+q*.9+rr()),rr()*6.28])}
  for(let b=0,n=MOB?8:18;b<n;b++){const lt=(rr()*2-1)*Math.pow(rr(),1.3)*130;if(Math.abs(lt-GFALL)<20)continue;const ri=rowInfo(lt),sd=rr()<.5?-1:1,p=P3(gMc(lt)*ri.wl+sd*(5.4+rr()*.8),lt);fo.push([p.x,wy(ri),p.z,.9+rr()*.8,2.5+rr()*4,Math.atan2(GS_.x,GS_.z)+(rr()-.5)*.5])}
  if(fo.length){const ft=tex(128,128,(x,w,h)=>{const gr=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(.6,'rgba(255,255,255,.3)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out';for(let i=0;i<150;i++){x.fillStyle=`rgba(0,0,0,${.2+Math.random()*.6})`;x.beginPath();x.arc(Math.random()*w,Math.random()*h,1+Math.random()*5,0,7);x.fill()}});
   const fg=fo.map(([x,y,z,rx,rz,ry])=>{const q=new T.PlaneGeometry(2,2);q.rotateX(-PI/2);q.scale(rx,1,rz);q.rotateY(ry);q.translate(x,y,z);return q});
   const fm=new T.Mesh(mergeGeometries(fg),new T.MeshBasicMaterial({map:ft,transparent:true,depthWrite:false,color:0xe4eeee,opacity:.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));fm.renderOrder=2;g.add(fm)}}
 const mg=mergeGeometries([geo,...bg]);
 const gm=new T.MeshStandardMaterial({map:TX.rock,vertexColors:true,roughness:.93,envMapIntensity:.9});
 gm.onBeforeCompile=sh=>{sh.uniforms.nrmMap=ROCKN;sh.uniforms.grMap={value:TX.grass};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 bed;varying vec3 vWP,vWN;varying vec2 vS,vBd;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=position;vWN=normal;vS=uv;vBd=bed;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vWN;varying vec2 vS,vBd;uniform sampler2D grMap;\n'+LIME_GLSL)
   .replace('#include <map_fragment>',`vec3 bw=pow(abs(vWN),vec3(4.));bw/=bw.x+bw.y+bw.z;
    float lm=dot(triS(map,vWP,bw,.125),vec3(.3,.59,.11))/.29*(.6+.4*dot(triS(map,vWP,bw,.037),vec3(.3,.59,.11))/.29);
    ${QL>0?'lm*=.62+.76*dot(triS(map,vWP,bw,.47),vec3(.3,.59,.11))/.29;':''}vec3 rc=limeCol(lm,vWP,normalize(vWN),vS.y,vBd.x,vBd.y);${QL>0?'{float ao=smoothstep(.15,.6,lm);rc*=.55+.5*ao;}':''}
    vec3 gr=mix(texture2D(grMap,vWP.xz/7.).rgb,texture2D(grMap,vWP.xz/7.*.21+.31).rgb,.4)*vec3(.47,.74,.33)*(.85+.3*sin(vWP.x*.013+sin(vWP.z*.011)*2.)*cos(vWP.z*.017));
    float gw=smoothstep(.7,.92,vWN.y)*smoothstep(.55,.95,vS.x);rc=mix(rc,gr,gw);
    float mn=.5+.5*sin(vWP.x*.9+vWP.z*.7+vWP.y*.5)*sin(vWP.z*1.1-vWP.y*.8+1.);
    float lp=smoothstep(.8,.98,vS.x)*smoothstep(.25,.6,mn+.3*sin(vWP.y*.4)),ld=smoothstep(.6,.95,vBd.y)*smoothstep(.2,.6,mn)*.75,dp=(1.-smoothstep(2.,9.,vS.y))*.5*smoothstep(.2,.7,mn);
    rc=mix(rc,gr*.85,clamp(lp*.7+ld,0.,.85));rc=mix(rc,vec3(.09,.16,.07)*(.6+.6*mn),dp*(1.-gw));diffuseColor.rgb*=rc;`)
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 wn0=normalize(vWN),bw2=pow(abs(wn0),vec3(4.));bw2/=bw2.x+bw2.y+bw2.z;vec3 wn1=triN(vWP,wn0,bw2,.125)'+(QL>0?';wn1=normalize(wn1+triN(vWP,wn0,bw2,.47)-wn0)':'')+';normal=normalize((viewMatrix*vec4(mix(wn0,wn1,.85),0.)).xyz);}')};
 gm.customProgramCacheKey=()=>'gorge3';
 const cl=new T.Mesh(mg,gm);cl.castShadow=cl.receiveShadow=true;g.add(cl);
 // shrubs on ledges (collected here and by the tunnel) -> one instanced draw
 {let tries=0,got=0;const want=MOB?90:180;while(got<want&&tries++<4000){const j=Math.floor(Math.pow(rr(),1.6)*NR*.5)+(rr()<.5?0:Math.floor(NR*.5)),i=Math.floor(rr()*NC),k=j*NC+i,A=Math.abs(COLS[i]),ny=nA.getY(k);if(A<9.5||A>34||ny<.6||Math.abs(ROWS[j])>520||Math.abs(ROWS[j])<W+5)continue;
   GSH.push([pos[k*3],pos[k*3+1]-.15,pos[k*3+2],.3+rr()*.7,rr()]);got++}}
 {let tries=0,got=0;const want=MOB?60:150;while(got<want&&tries++<6000){const j=Math.floor(Math.pow(rr(),1.4)*NR*.5)+(rr()<.5?0:Math.floor(NR*.5)),i=Math.floor(rr()*NC),k=j*NC+i,A=Math.abs(COLS[i]),ny=nA.getY(k);if(A<10||A>26||ny<.3||ny>.78||Math.abs(ROWS[j])>420||Math.abs(ROWS[j])<W+5)continue;
   GSH.push([pos[k*3],pos[k*3+1]-.1,pos[k*3+2],.22+rr()*.5,rr()]);got++}}
 if(GSH.length&&QL>0){const SB=[];for(const q of GSH)SB.push(q[0],q[1]-.05,q[2],-(.35+q[3]*1.1));S.add(broadImp(SB,null))}
 else if(GSH.length){const sg=new T.IcosahedronGeometry(1,1),sp=sg.attributes.position,sn=sg.attributes.normal,sc2=new Float32Array(sp.count*3);for(let k=0;k<sp.count;k++){const px=sp.getX(k),py=sp.getY(k),pz=sp.getZ(k),f=1+.3*Math.sin(px*4.1+pz*3.3)*Math.cos(py*5.2)+.12*Math.sin((px+pz)*9);sn.setXYZ(k,px,py*.8,pz);sp.setXYZ(k,px*f,Math.max(py,-.25)*f*.75,pz*f);const d=.55+.65*Math.abs(Math.sin(px*13+pz*7+py*5))*(.6+.4*py);sc2[k*3]=d;sc2[k*3+1]=d;sc2[k*3+2]=d}sg.setAttribute('color',new T.BufferAttribute(sc2,3));
  const sm2=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:1,envMapIntensity:.5}),im=new T.InstancedMesh(sg,sm2,GSH.length),o=new T.Object3D(),c=new T.Color();
  GSH.forEach((q,k)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(0,q[4]*6.28,0);o.scale.set(q[3]*(1+q[4]*.4),q[3]*(.8+q[4]*.5),q[3]);o.updateMatrix();im.setMatrixAt(k,o.matrix);c.setRGB(.1+q[4]*.14,.19+q[4]*.14,.07+q[4]*.05);if(q[4]>.85)c.setRGB(.3,.26,.1);im.setColorAt(k,c)});im.castShadow=false;g.add(im)}
}
// lake on the right, just before the first project signs
const LKi=at(DU.lake),LK={r:31};{const p=SP[LKi].clone().addScaledVector(SD[LKi],W+52);LK.x=p.x;LK.z=p.z;LK.y=SP[LKi].y-1.3}
EX.push({x:LK.x,z:LK.z,r:LK.r+6,y:LK.y,flat:false,lake:true});
const lakeY=(x,z,y)=>{const d=Math.hypot(x-LK.x,z-LK.z);if(d>LK.r+18)return y;const yb=lerp(LK.y-2.6+nz(x*3,z*3)*.02,Math.max(y,LK.y+.45),sm(LK.r-5,LK.r+3,d));return lerp(yb,y,sm(LK.r+7,LK.r+18,d))};
// Ardèche stone village on the right
const VIL=[];{const i=at(DU.vil),c=SP[i].clone().addScaledVector(SD[i],W+48);let s2=91;const r2=()=>(s2=(s2*16807)%2147483647)/2147483647;
 const spots=[[0,0,'church'],[-14,-6],[13,-8],[-6,14],[11,12],[-22,10],[24,4],[2,-20],[-18,-20],[20,-20],[-28,-4]];
 for(const [a,b,k] of spots){const p=c.clone().addScaledVector(TG[i],a).addScaledVector(SD[i],b);const [n,d]=near(p.x,p.z);if(d<W+14)continue;
  const ch=k==='church',w=ch?8:6.5+r2()*3.5,dp=ch?15:6+r2()*2.5,h=ch?8.5:4.6+r2()*2.6;
  VIL.push({x:p.x,z:p.z,w,dp,h,ch,ry:Math.atan2(TG[i].x,TG[i].z)+(ch?0:(r2()-.5)*.5),y:gh0(p.x,p.z,SP[n].y,d),k:VIL.length});
  EX.push({x:p.x,z:p.z,r:Math.hypot(w,dp)/2+2.5,y:gh0(p.x,p.z,SP[n].y,d),flat:true})}}
// fermes isolées dans la campagne : corps de ferme + grange + remise (même rendu que le village)
{let s3=517;const r3=()=>(s3=(s3*16807)%2147483647)/2147483647;
 for(const [u,sd,off] of[[.112,-1,34],[.188,1,40],[.315,-1,36],[.452,1,38],[.565,-1,42],[.8,-1,36],[.915,1,40]]){const i=at(u),c=SP[i].clone().addScaledVector(SD[i],sd*(W+off)),yaw=Math.atan2(TG[i].x,TG[i].z)+(r3()-.5)*.6;
  if(EX.some(e=>Math.hypot(e.x-c.x,e.z-c.z)<e.r+16)||inGorge(c.x,c.z,30)||Math.hypot(c.x-LK.x,c.z-LK.z)<LK.r+20)continue;
  for(const [a,b,w,dp,h] of[[0,0,9+r3()*3,7+r3()*1.5,5.8+r3()*1.4],[13+r3()*2,-3,12+r3()*3,9,5],[-4,-10,6,5,3.6]]){const ca=Math.cos(yaw),sa=Math.sin(yaw),x=c.x+sa*a+ca*b*sd,z=c.z+ca*a-sa*b*sd,[n,d]=near(x,z);if(d<W+16)continue;const y=gh0(x,z,SP[n].y,d);
   VIL.push({x,z,w,dp,h,ch:false,ry:yaw,y,k:VIL.length});EX.push({x,z,r:Math.hypot(w,dp)/2+2.5,y,flat:true})}}}
// alpine chalets in the snow zone (QL>0): spots reserved early so trees and rocks keep clear of them
const CHL=[];if(QL>0)for(const [u,sd,off] of[[.652,1,26],[.668,-1,30],[.7,1,34],[.722,-1,24],[.733,1,44]]){const i=at(u),p=SP[i].clone().addScaledVector(SD[i],sd*(W+off)),[n,d]=near(p.x,p.z);if(d<W+16||EX.some(e=>Math.hypot(e.x-p.x,e.z-p.z)<e.r+9))continue;
 const dir=SD[i].clone().multiplyScalar(-sd);CHL.push({x:p.x,z:p.z,y:gh0(p.x,p.z,SP[n].y,d),ry:Math.atan2(dir.x,dir.z)+(CHL.length%2?.12:-.1),w:8+CHL.length%2*1.6,dp:7+(CHL.length%3)*.6});EX.push({x:p.x,z:p.z,r:9,y:gh0(p.x,p.z,SP[n].y,d),flat:true})}
const zOf=u=>SP[at(u)].z,DZ={uSn:{value:new T.Vector4(zOf(DU.snow[0]),zOf(DU.snow[1]),0,0)},uAu:{value:new T.Vector4(zOf(DU.aut[0]),zOf(DU.aut[1]),0,0)},uRn:{value:new T.Vector4(zOf(DU.rain[0]),zOf(DU.rain[1]),0,0)}};
function decoGrass(dat,GW,GHt,gx0,gz0,cx,cz){const [zA,zB]=[DZ.uSn.value.x,DZ.uSn.value.y];
 for(let iz=0;iz<GHt;iz++){const z=gz0+iz*cz;for(let ix=0;ix<GW;ix++){const x=gx0+ix*cx,k=(iz*GW+ix)*4+1;
  if((z<zA-10&&z>zB+10)||inGorge(x,z,3)||Math.hypot(x-LK.x,z-LK.z)<LK.r+5)dat[k]=0}}}
const M0=new T.Matrix4().makeBasis(SD0,UP,TG0.clone().negate()).setPosition(SP0);
const archPts=(hw,wh,ah,n=14)=>{const p=[[-hw,-.55],[-hw,wh]];for(let i=1;i<n;i++){const a=PI-i/n*PI;p.push([Math.cos(a)*hw,wh+Math.sin(a)*ah])}p.push([hw,wh],[hw,-.55]);return p};
// straight road continuation into the tunnel (same materials as the road)
const extRibbon=(a,b,y,us)=>{const pos=[],uv=[],idx=[],n=Math.ceil((TUN.len+4)/2);for(let k=0;k<=n;k++){const d=k*2;for(const q of[a,b]){const w=v_.copy(SP0).addScaledVector(TG0,-d).addScaledVector(SD0,q);pos.push(w.x,SP0.y+y,w.z)}uv.push(0,-d/us,1,-d/us);if(k<n){const j=k*2;idx.push(j,j+2,j+1,j+1,j+2,j+3)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
const v_=new T.Vector3();
function tunnel(){const g=new T.Group();S.add(g);const {len,hw,wh,ah}=TUN;
 // mountain over the tunnel: rocky dome, grassy where it flattens
 const st=1.5,nA=Math.ceil(DR*2/st),pos=[],uv=[],col=[],idx=[],VA=[],VL=[];
 for(let ia=0;ia<=nA;ia++)for(let il=0;il<=nA;il++){const al=DCa-DR+ia*st,lt=-DR+il*st,h=domeH(al,lt);VA.push(al);VL.push(lt);const w=v_.copy(SP0).addScaledVector(TG0,-al).addScaledVector(SD0,lt);pos.push(w.x,SP0.y+h,w.z);uv.push(w.x/9,w.z/9)}
 for(let ia=0;ia<nA;ia++)for(let il=0;il<nA;il++){const a=ia*(nA+1)+il,b=a+1,c=a+nA+1,d=c+1,q=[a,b,c,d];if(q.every(j=>Math.abs(VL[j])<TUN.hw+2.6)&&q.some(j=>VA[j]<.2)&&q.some(j=>VA[j]>=.2))continue;idx.push(a,c,b,b,c,d)}
 // rock face above the portal: stepped ledges (fills the gap the tunnel opening leaves in the mountain skin)
 const capV0=pos.length/3;
 {const alf=DCa-DR+Math.ceil((.2-(DCa-DR))/st-1e-9)*st,la=[];for(let il=0;il<=nA;il++){const lt=-DR+il*st;if(Math.abs(lt)<TUN.hw+2.6)la.push(lt)}
  const NL=4,Yb=8,cols=la.map(lt=>{const Yt=domeH(alf,lt),dh=(Yt-Yb)/NL;let a_=alf;const pts=[];for(let k=0;k<=NL;k++){const y=Yt-dh*k;pts.push([a_,y]);if(k<NL){pts.push([a_,y-dh*.86]);a_-=.25+dhash(k*7.3+Math.floor(lt/3.1)*1.9)*.55}}return pts});
  cols.forEach((pts,ci)=>{la[ci];pts.forEach(([al,y])=>{const w=v_.copy(SP0).addScaledVector(TG0,-al).addScaledVector(SD0,la[ci]);pos.push(w.x,SP0.y+y,w.z);uv.push(0,0)})});
  const PN=2*NL+1;for(let ci=0;ci<cols.length-1;ci++)for(let k=0;k<PN-1;k++){const a=capV0+ci*PN+k,b=a+1,c=a+PN,d=c+1;idx.push(a,c,b,b,c,d)}}
 const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(pos,3));dg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));dg.setIndex(idx);dg.computeVertexNormals();
 const nm=dg.attributes.normal;for(let i=capV0;i<nm.count;i++)nm.setXYZ(i,TG0.x,0,TG0.z);for(let i=0;i<nm.count;i++){col.push(i<capV0?1:.8,i<capV0?1:.8,i<capV0?1:.8)}{const W1=nA+1,yy=k=>pos[k*3+1];for(let ia=0;ia<=nA;ia++)for(let il=0;il<=nA;il++){const k=ia*W1+il,av=((il>0?yy(k-1):yy(k))+(il<nA?yy(k+1):yy(k))+(ia>0?yy(k-W1):yy(k))+(ia<nA?yy(k+W1):yy(k)))/4,ao=1-Math.min(.6,Math.max(-.12,(av-yy(k))*.55))*(1-.45*Math.min(1,nm.getY(k)));col[k*3]*=ao;col[k*3+1]*=ao;col[k*3+2]*=ao}}
 dg.setAttribute('color',new T.Float32BufferAttribute(col,3));
 const triM=o=>{const m=new T.MeshStandardMaterial(Object.assign({map:TX.rock,roughness:.95,envMapIntensity:1.15},o));m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vWN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vWN;').replace('#include <map_fragment>','vec3 bw=pow(abs(vWN),vec3(4.));bw/=bw.x+bw.y+bw.z;vec4 sampledDiffuseColor=texture2D(map,vWP.zy/11.)*bw.x+texture2D(map,vWP.xz/11.)*bw.y+texture2D(map,vWP.xy/11.)*bw.z;diffuseColor*=sampledDiffuseColor;')};m.customProgramCacheKey=()=>'tri';return m};
 const dmt=triM({vertexColors:true,side:T.DoubleSide}),dmo=dmt.onBeforeCompile;dmt.onBeforeCompile=sh=>{dmo(sh);sh.uniforms.nrmMap=ROCKN;
  sh.uniforms.uDm={value:new T.Vector3(SP0.y,SP0.x,SP0.z)};
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uDm;\nfloat mh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float mvn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mh(i),mh(i+vec2(1.,0.)),f.x),mix(mh(i+vec2(0.,1.)),mh(i+vec2(1.)),f.x),f.y);}float mfb(vec2 p){return mvn(p)*.5+mvn(p*2.03+7.)*.25+mvn(p*4.1+3.)*.125+mvn(p*8.3)*.0625;}\n'+LIME_GLSL).replace('diffuseColor*=sampledDiffuseColor;',`{float lm=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))/.29;vec3 wn0=normalize(vWN);float ny=wn0.y,hh=vWP.y-uDm.x;
  float n1=mfb(vWP.xz*.045),n2=mfb(vWP.xz*.16+3.),n3=mfb(vWP.xz*.8+9.);
  // exposed rock: noise-warped strata of varying thickness, weathering streaks, warm/grey beds
  float ys=vWP.y+20.*mfb(vWP.xz*.013)+5.*mfb(vWP.xz*.07+vWP.y*.03)+1.4*mfb(vWP.xz*.3+vWP.y*.2),ss=ys*.26+2.*mfb(vec2(ys*.04+vWP.x*.01,1.7))+.8*n2,bi=floor(ss),bf=fract(ss),t1=mh(vec2(bi,3.)),t2=mh(vec2(bi,9.));
  vec3 bd=mix(vec3(.84,.8,.74),vec3(1.04,1.,.94),t1);bd=mix(bd,bd*vec3(1.1,.93,.74),step(.72,t2)*.4);bd*=(.9+.1*smoothstep(0.,.25,bf))*(1.-.14*smoothstep(.8,1.,bf))*(.9+.2*smoothstep(.3,.7,n1));
  float wl=1.-smoothstep(.5,.85,ny);float stk=pow(mfb(vec2((vWP.x+vWP.z)*.5,vWP.y*.06)),3.)*1.7;
  vec3 rkc=vec3(.4,.37,.32)*clamp(.35+.65*lm,.3,1.5)*bd*(1.-.4*stk*wl)*(.75+.5*n3);
  // cover: forest on lower gentle flanks, meadow / alpine turf above, scree at the foot of the faces; rock stays at the portal cut and on steep or high ground
  float por=1.-smoothstep(10.,52.,length(vWP.xz-uDm.yz));
  float cv=smoothstep(.42,.62,ny+(n1-.5)*.26-smoothstep(42.,86.,hh+(n2-.5)*26.)*.34-por*.34);
  float fo=smoothstep(.3,.5,n1+(n2-.5)*.4+.1)*(1.-smoothstep(32.,56.,hh+(n2-.5)*16.))*smoothstep(.55,.75,ny);
  vec3 tur=mix(vec3(.2,.3,.1),vec3(.33,.31,.16),smoothstep(25.,70.,hh+(n1-.5)*30.))*(.75+.5*n3)*(.8+.4*n2);
  vec3 frs=mix(vec3(.05,.1,.05),vec3(.12,.19,.08),mfb(vWP.xz*1.7))*(.7+.6*mfb(vWP.xz*.45));
  vec3 cvc=mix(tur,frs,fo);
  vec3 scr=vec3(.42,.4,.35)*(.7+.5*n3)*(.8+.3*lm);float sc=smoothstep(.1,.45,cv)*(1.-smoothstep(.5,.9,cv))*(1.-smoothstep(30.,60.,hh));
  vec3 cr=mix(rkc,scr,sc*.8);cr=mix(cr,cvc,cv);
  sampledDiffuseColor.rgb=cr*.95;}
 diffuseColor*=sampledDiffuseColor;`)
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 wn0=normalize(vWN),bw2=pow(abs(wn0),vec3(4.));bw2/=bw2.x+bw2.y+bw2.z;normal=normalize((viewMatrix*vec4(mix(wn0,triN(vWP,wn0,bw2,.1),.8),0.)).xyz);}').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.2*(1.-smoothstep(.55,.9,vWN.y));')};dmt.customProgramCacheKey=()=>'dome2';
 const dome=new T.Mesh(dg,dmt);dome.castShadow=true;g.add(dome);
 // shrub tufts on the ledges of the portal face (drawn with the gorge shrubs)
 {let s3=313;const r3=()=>(s3=(s3*16807)%2147483647)/2147483647,nn2=dg.attributes.normal;let got=0,tr=0;while(got<(MOB?90:210)&&tr++<14000){const k=Math.floor(r3()*VA.length);if(VA[k]<2||VA[k]>120||Math.abs(VL[k])>110||nn2.getY(k)<(got<70?.55:.72)||pos[k*3+1]-SP0.y<(got<70?5:2)||pos[k*3+1]-SP0.y>52)continue;if(VA[k]<14&&Math.abs(VL[k])<hw+7)continue;GSH.push([pos[k*3],pos[k*3+1]-.15,pos[k*3+2],.3+r3()*.6,r3()]);got++}}
 // bore: concrete arch swept into the mountain, sodium lights, daylight at the far end
 const pr=archPts(hw,wh,ah,18).slice(1,-1),bnd=[.9,1.22,1.3,1.42];pr.unshift([-hw,0],...bnd.map(y=>[-hw,y]));pr.push(...bnd.slice().reverse().map(y=>[hw,y]),[hw,0]);let pl=[0];for(let i=1;i<pr.length;i++)pl.push(pl[i-1]+Math.hypot(pr[i][0]-pr[i-1][0],pr[i][1]-pr[i-1][1]));
 const tp=[],tu=[],ti=[],tcl=[],ns=Math.ceil(len/3);for(let k=0;k<=ns;k++){const d=k*len/ns;for(let i=0;i<pr.length;i++){const w=v_.copy(SP0).addScaledVector(TG0,-d).addScaledVector(SD0,pr[i][0]);tp.push(w.x,SP0.y+pr[i][1],w.z);tu.push(pl[i]/4,d/6);const pc_=pr[i][1]<1.25?.72+.28*Math.min(1,pr[i][1]/.9):pr[i][1]<1.36?.13:.64-.17*sm(wh,wh+ah,pr[i][1]),sk_=pc_*(.88+.12*Math.sin(d*.23+i*1.7)*Math.sin(d*.071+i));tcl.push(sk_,sk_*.99,sk_*.95)}
  if(k<ns)for(let i=0;i<pr.length-1;i++){const a=k*pr.length+i,b=a+1,c=a+pr.length,d2=c+1;ti.push(a,b,c,b,d2,c)}}
 const tg=new T.BufferGeometry();tg.setAttribute('position',new T.Float32BufferAttribute(tp,3));tg.setAttribute('uv',new T.Float32BufferAttribute(tu,2));tg.setAttribute('color',new T.Float32BufferAttribute(tcl,3));tg.setIndex(ti);tg.computeVertexNormals();
 // lining: light concrete panels (6 m rings), dirt drips; lit by fixture pools computed in the shader (inverse-square from the two LED rows)
 const ct=tex(512,512,(x,w,h)=>{x.fillStyle='#cfcdc6';x.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const c=150+Math.random()*80|0;x.fillStyle=`rgba(${c},${c},${c-8},.28)`;x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3)}
  for(let i=0;i<46;i++){const y=Math.random()*h,gr=x.createLinearGradient(0,y,w,y);const a=.03+Math.random()*.07;gr.addColorStop(0,'rgba(40,36,30,0)');gr.addColorStop(.3+Math.random()*.4,`rgba(40,36,30,${a})`);gr.addColorStop(1,'rgba(40,36,30,0)');x.fillStyle=gr;x.fillRect(0,y,w,1+Math.random()*7)}
  for(let i=0;i<7;i++){const xx=Math.random()*w,gr=x.createLinearGradient(xx,0,xx,h);gr.addColorStop(0,'rgba(60,50,40,0)');gr.addColorStop(.5,'rgba(60,50,40,.07)');gr.addColorStop(1,'rgba(60,50,40,0)');x.fillStyle=gr;x.fillRect(xx,0,6+Math.random()*30,h)}
  x.fillStyle='rgba(30,28,24,.6)';x.fillRect(0,0,w,3);x.fillRect(0,h-2,w,2);x.fillStyle='rgba(30,28,24,.28)';x.fillRect(0,0,2,h);x.fillStyle='rgba(255,255,255,.1)';x.fillRect(0,3,w,2)});ct.wrapS=ct.wrapT=T.RepeatWrapping;
 const cm=new T.MeshStandardMaterial({map:ct,roughness:.62,side:T.DoubleSide,vertexColors:true,envMapIntensity:.22,emissive:0xffffff,emissiveIntensity:1});
 cm.onBeforeCompile=sh=>{sh.uniforms.uTs=new T.Uniform(new T.Vector4(SP0.x,SP0.z,TG0.x,TG0.z));sh.uniforms.uTd=new T.Uniform(new T.Vector3(SD0.x,SD0.z,SP0.y));
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTw;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTw=position;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTw;uniform vec4 uTs;uniform vec3 uTd;').replace('#include <emissivemap_fragment>',`
  {vec2 q=vTw.xz-uTs.xy;float dl=-dot(q,uTs.zw),lt=dot(q,uTd.xy),yy=vTw.y-uTd.z,ph=mod(dl,6.)-3.;
   float cy=${wh.toFixed(2)}+${ah.toFixed(2)}*sqrt(max(0.,1.-pow(min(abs(lt)/${hw.toFixed(2)},1.),2.)));
   float d2=ph*ph+pow(abs(lt)-4.2,2.)+pow(yy-cy+.15,2.);float pool=1./(1.+d2*.16);
   float fade=smoothstep(-.5,6.,dl);totalEmissiveRadiance=diffuseColor.rgb*vec3(1.,.74,.45)*(1.5*pool+.08)*mix(1.,.55,smoothstep(1.4,1.6,yy)*0.);}`)};
 cm.customProgramCacheKey=()=>'tunlin';g.add(new T.Mesh(tg,cm));
 {const R=LM.rr,I=LM.mg(),E=LM.mg(),cY=x=>wh+ah*Math.sqrt(Math.max(0,1-(x/hw)**2)),em=(w,h,d,x,y,z,c,k)=>{const q=E.box(w,h,d,x,y,z,c),a=q.attributes.color;for(let i=0;i<a.array.length;i++)a.array[i]*=k};
  for(const sd of[-1,1]){
   I.box(.26,.34,len,sd*(W+.17),.17,len/2,0xb2afa8);I.box(1.7,.3,len,sd*(W+.3+.85),.15,len/2,0x9e9b94);  // kerb + service walkway
   I.box(.2,.05,len,sd*(W+.02),.025,len/2,0x26282a);for(let k=0;k<8;k++)I.box(.34,.06,.9,sd*(W+.02),.03,6+k*12.5,0x15171a);  // slot drain + grates
   for(const [y,c] of[[3.0,0x8c9096],[3.45,0x7b7f85]]){I.box(.34,.06,len,sd*(hw-.2),y,len/2,c);I.box(.3,.05,len,sd*(hw-.2),y+.05,len/2,0x17181a,0,0,0);for(let k=0;k<33;k++)I.box(.04,.4,.1,sd*(hw-.04),y-.2,1.5+k*3,0x6c7076)}  // cable trays + cables + brackets
   I.cyl(.075,.075,len,sd*(hw-.12),2.3,len/2,sd>0?0xa8321f:0x8a8f95,8,PI/2);  // fire main / pipe
   for(let k=0;k<4;k++){const d=12.5+k*25,s2=(k%2?-1:1);if(s2!==sd)continue;  // emergency niches: SOS telephone + extinguisher
    I.box(1.25,1.9,.16,sd*(hw-.06),1.35,d,0x3c4044);I.box(.6,.9,.06,sd*(hw-.15),1.7,d-.28,0xe0701a);I.box(.3,.5,.06,sd*(hw-.15),.95,d+.3,0xb02418);I.box(.55,.18,.06,sd*(hw-.15),2.12,d-.28,0xf2f2f2)}}
  for(let k=0;k<3;k++)for(const sd of[-1,1]){const d=18+k*30,x=sd*2.85,y=7.6;I.cyl(.55,.55,3.3,x,y,d,0xa4aab0,18,PI/2);I.cyl(.47,.47,3.36,x,y,d,0x121416,14,PI/2);I.cyl(.62,.62,.4,x,y,d-1.55,0x8d9399,18,PI/2);I.cyl(.62,.62,.4,x,y,d+1.55,0x8d9399,18,PI/2);I.box(.1,.8,.3,x,y+.85,d-.9,0x55595e);I.box(.1,.8,.3,x,y+.85,d+.9,0x55595e)}  // jet fans
  for(let k=0;k<Math.floor(len/6);k++)for(const sd of[-1,1]){const d=3+k*6,x=sd*4.2,y=cY(x)-.14;I.box(.56,.12,2.7,x,y+.02,d,0x3b3f44);em(.34,.06,2.4,x,y-.05,d,0xffc88a,4.2)}  // LED luminaires
  for(let k=0;k<4;k++){const d=12.5+k*25,sd=(k%2?-1:1);em(1.1,.34,.06,sd*(hw-.1),2.75,d,0x23d46a,1.8);em(.5,.06,.07,sd*(hw-.1),2.75,d,0xffffff,2.4)}  // green exit signs
  I.box(1.4,2.2,.12,-hw+.04,1.1,50,0x2e6b3d);I.box(1.6,.12,.14,-hw+.04,2.3,50,0xe6e6e6);em(1.1,.34,.06,-hw+.02,2.75,50,0x23d46a,2);
  for(let k=0;k<Math.floor(len/12);k++)for(const sd of[-1,1]){const d=6+k*12;em(.1,.07,.1,sd*(W+.17),.36,d,sd<0?0xff9a1a:0xe8f0ff,2.2);em(.05,.05,.4,sd*(hw-.04),.95,d+6,0x28e080,1.6)}  // cat's eyes + evacuation guide lights
  const im=I.build(new T.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.35,envMapIntensity:.2}),g,false,false);im.geometry.applyMatrix4(M0);
  const emm=E.build(new T.MeshBasicMaterial({vertexColors:true}),g,false,false);emm.geometry.applyMatrix4(M0)}
 // wet road: dark sheen + warm light pools and vertical lamp reflections under each luminaire (alpha decal, 1 draw)
 {const pt=tex(256,256,(x,w,h)=>{x.fillStyle='rgba(6,8,10,.26)';x.fillRect(0,0,w,h);for(const cx of[.25,.75]){let gr=x.createRadialGradient(cx*w,h/2,0,cx*w,h/2,h*.46);gr.addColorStop(0,'rgba(255,196,130,.5)');gr.addColorStop(.5,'rgba(255,170,100,.2)');gr.addColorStop(1,'rgba(255,170,100,0)');x.save();x.translate(cx*w,h/2);x.scale(.62,1);x.translate(-cx*w,-h/2);x.fillStyle=gr;x.fillRect(0,0,w,h);x.restore();
   gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,225,170,0)');gr.addColorStop(.5,'rgba(255,225,170,.32)');gr.addColorStop(1,'rgba(255,225,170,0)');x.fillStyle=gr;x.fillRect(cx*w-3,0,6,h)}});pt.wrapS=pt.wrapT=T.RepeatWrapping;
  const wr=new T.Mesh(extRibbon(-W,W,.075,6),new T.MeshBasicMaterial({map:pt,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));wr.renderOrder=2;g.add(wr)}
 const glow=new T.Mesh(new T.PlaneGeometry(2*hw,wh+ah),new T.MeshBasicMaterial({color:0xfff4e0,fog:false}));glow.position.copy(SP0).addScaledVector(TG0,-len);glow.position.y=SP0.y+(wh+ah)/2;glow.lookAt(SP0.x,glow.position.y,SP0.z);g.add(glow);
 // portal: board-formed concrete face (formwork boards, panel seams, tie holes, wet streaks), splayed wing walls, rock outcrops, lip, signage
 const rr=LM.rr,cc=LM.cv(2048,1024),cb=LM.cv(2048,1024),a=cc.getContext('2d'),b=cb.getContext('2d');
 a.fillStyle='#a9a69f';a.fillRect(0,0,2048,1024);b.fillStyle='rgb(128,205,0)';b.fillRect(0,0,2048,1024);
 for(let y=0;y<1024;y+=32){let x=-rr()*400;while(x<2048){const bl=380+rr()*520,v=(rr()-.5)*28;a.fillStyle=`rgb(${169+v|0},${166+v|0},${159+v|0})`;a.fillRect(x,y,bl,32);b.fillStyle=`rgb(${118+rr()*34|0},${198+rr()*34|0},0)`;b.fillRect(x,y,bl,32);
  for(let k=0;k<20;k++){a.fillStyle=rr()<.5?`rgba(60,55,48,${.04+rr()*.07})`:`rgba(240,235,225,${.04+rr()*.07})`;a.fillRect(x+rr()*bl,y+rr()*30,20+rr()*90,1)}
  a.fillStyle='rgba(40,36,30,.35)';a.fillRect(x,y,bl,1);a.fillRect(x+bl-1,y,1,32);b.fillStyle='rgb(55,225,0)';b.fillRect(x,y,bl,2);b.fillRect(x+bl-2,y,2,32);x+=bl}}
 for(let x=0;x<2048;x+=384){a.fillStyle=QL>0?'rgba(28,26,22,.2)':'rgba(28,26,22,.55)';a.fillRect(x,0,3,1024);b.fillStyle='rgb(40,225,0)';b.fillRect(x,0,3,1024)}for(let y=0;y<1024;y+=192){a.fillStyle=QL>0?'rgba(28,26,22,.18)':'rgba(28,26,22,.5)';a.fillRect(0,y,2048,3);b.fillStyle='rgb(45,225,0)';b.fillRect(0,y,2048,3)}
 for(let x=96;x<2048;x+=192)for(let y=96;y<1024;y+=192){const rg=a.createLinearGradient(0,y,0,y+90+rr()*160);rg.addColorStop(0,'rgba(120,72,40,.30)');rg.addColorStop(1,'rgba(120,72,40,0)');a.fillStyle=rg;a.fillRect(x-3,y,6,250);a.fillStyle='rgba(18,16,13,.9)';a.beginPath();a.arc(x,y,6,0,7);a.fill();b.fillStyle='rgb(25,235,0)';b.beginPath();b.arc(x,y,7,0,7);b.fill()}
 for(let k=0;k<90;k++){const x=rr()*2048,y0=rr()*600,l=200+rr()*600,w2=4+rr()*18,gr=a.createLinearGradient(0,y0,0,y0+l);gr.addColorStop(0,'rgba(34,32,28,0)');gr.addColorStop(.25,`rgba(34,32,28,${.12+rr()*.16})`);gr.addColorStop(1,'rgba(34,32,28,0)');a.fillStyle=gr;a.fillRect(x,y0,w2,l);
  const gb=b.createLinearGradient(0,y0,0,y0+l);gb.addColorStop(0,'rgba(128,70,0,0)');gb.addColorStop(.25,'rgba(128,70,0,.7)');gb.addColorStop(1,'rgba(128,70,0,0)');b.fillStyle=gb;b.fillRect(x,y0,w2,l)}
 for(let k=0;k<26;k++){a.fillStyle=`rgba(235,232,224,${.05+rr()*.08})`;a.beginPath();a.ellipse(rr()*2048,rr()*1024,20+rr()*70,10+rr()*30,0,0,7);a.fill()}
 const cm2=LM.tx(cc,true,true),ob=LM.tx(cb,false,true);for(const t of[cm2,ob])t.repeat.set(1/12.8,1/6.4);
 const pm=new T.MeshStandardMaterial({map:cm2,roughnessMap:ob,bumpMap:ob,bumpScale:2.4,roughness:1,metalness:0,vertexColors:true,envMapIntensity:.8});
 const sh=new T.Shape([[-hw-3.4,-.6],[hw+3.4,-.6],[hw+3.4,wh+ah+2.8],[-hw-3.4,wh+ah+2.8]].map(([x,y])=>new T.Vector2(x,y)));sh.holes.push(new T.Path(archPts(hw,wh,ah,20).map(([x,y])=>new T.Vector2(x,y))));
 const pg=new T.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:2,curveSegments:24});pg.translate(0,0,-1.3);
 const wing=sd=>{const ws=new T.Shape([new T.Vector2(0,-.6),new T.Vector2(9,-.6),new T.Vector2(9,2.4),new T.Vector2(0,wh+ah+2.8)]),wg=new T.ExtrudeGeometry(ws,{depth:.9,bevelEnabled:false});wg.translate(0,0,-.45);wg.rotateY(sd>0?.61:PI-.61);wg.translate(sd*(hw+3.4),0,-1.3-.2);return wg};
 const wg1=wing(1),wg2=wing(-1),pgs=[pg,wg1,wg2];for(const q of pgs){const ps=q.attributes.position,cl=new Float32Array(ps.count*3);for(let k=0;k<ps.count;k++){const y=ps.getY(k),kk=sm(-.6,1.8,y),gn=sm(0,2.4,y);cl[k*3]=lerp(.46,1,kk);cl[k*3+1]=lerp(.55,1,kk)*(1+.03*(1-gn));cl[k*3+2]=lerp(.4,1,kk)}q.setAttribute('color',new T.BufferAttribute(cl,3));q.applyMatrix4(M0)}
 const portal=new T.Mesh(mergeGeometries(pgs),pm);portal.castShadow=portal.receiveShadow=true;g.add(portal);
 if(QL>0){
  // dressed-stone portal facing (Poly Haven sandstone_blocks_05) instead of the gridded formwork concrete, with a ring of voussoirs and a keystone round the arch
  pm.bumpMap=null;pm.roughnessMap=null;pm.roughness=.9;const ld=new T.TextureLoader();
  ld.load('assets/ph/sandstone_blocks_05_diff.webp',t=>{t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;t.repeat.set(.36,.36);pm.map=t;pm.color.setRGB(1,.98,.95);pm.needsUpdate=true});
  ld.load('assets/ph/sandstone_blocks_05_nor_gl.webp',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;t.repeat.set(.36,.36);pm.normalMap=t;pm.normalScale=new T.Vector2(1.4,1.4);pm.needsUpdate=true});
  const vs=LM.mg(),n=17;for(let i=0;i<=n;i++){const a=PI-i/n*PI,c=Math.cos(a),s2=Math.sin(a),r0x=hw+.05,r0y=ah+.05,x=c*(r0x+.55),y=wh+s2*(r0y+.55),key=i===Math.round(n/2),L=key?1.5:1.1;
   const ang=Math.atan2(s2*r0x,c*r0y);vs.box(key?1.0:.78,L,.5,x,y+(key?.15:0),-1.56,key?0xe2d6bf:(i%2?0xcfc3ab:0xd8ccb4),0,0,ang-PI/2)}
  for(const sd of[-1,1]){for(let y=0;y<wh;y+=.62){const w2=(Math.round(y/.62)%2)?.9:.6;vs.box(w2,.56,.4,sd*(hw+.05+w2/2),y+.28,-1.52,0xd4c8b0)}
   vs.box(1.3,.5,.6,sd*(hw+.6),wh-.02,-1.6,0xe2d6bf)}
  vs.box(2*(hw+3.4)+.3,.38,.7,0,wh+ah+2.0,-1.6,0xd8ccb4);vs.box(2*(hw+3.4)+.5,.2,.85,0,wh+ah+2.29,-1.66,0xe2d6bf);
  const vm=vs.build(new T.MeshStandardMaterial({vertexColors:true,roughness:.88,map:pm.map}),g);vm.geometry.applyMatrix4(M0);
  ld.load('assets/ph/sandstone_blocks_05_diff.webp',t=>{t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.6,.6);vm.material.map=t;vm.material.needsUpdate=true})}
 const lm2=LM.mg();lm2.box(2*(hw+3.6),.5,1.7,0,wh+ah+3.05,-.65,0xb9b6ae);lm2.box(2*(hw+3.5),.12,.4,0,wh+ah+2.7,-1.45,0x8d8a83);for(const sd of[-1,1]){lm2.box(.5,wh+.6,.4,sd*(hw+.35),(wh-.6)/2+.0,-1.52,0x9a978f);lm2.box(.35,.35,.55,sd*(hw+1.6),wh+ah+1.1,-1.5,0x25282c);lm2.box(1.6,.2,.4,sd*(hw+1.9),wh+ah-.2,-1.55,0x25282c)}
 const lmb=lm2.build(LM.archM(),g);lmb.geometry.applyMatrix4(M0);
 const ring=new T.Shape(archPts(hw+.6,wh,ah+.6,22).map(([x,y])=>new T.Vector2(x,y)));ring.holes.push(new T.Path(archPts(hw,wh,ah,22).map(([x,y])=>new T.Vector2(x,y))));
 const rgg=new T.ExtrudeGeometry(ring,{depth:.5,bevelEnabled:false,curveSegments:24});rgg.translate(0,0,.3);rgg.scale(1,1,-1);rgg.applyMatrix4(M0);const rm=new T.MeshStandardMaterial({color:0xd8261a,roughness:.45,metalness:.2,emissive:0xff2a12,emissiveIntensity:0});emis.push([rm,0,1.2]);g.add(new T.Mesh(rgg,rm));
 const nt=tex(1024,160,(x,w,h)=>{x.fillStyle='#16161a';x.fillRect(0,0,w,h);x.fillStyle='#d8261a';x.fillRect(0,h-14,w,14);x.fillStyle='#f4f0e8';x.font='800 96px "Saira Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('LOAN THOMAS',w/2,h/2-4)});
 const npM=new T.MeshStandardMaterial({map:nt,bumpMap:nt,bumpScale:1.2,emissive:0xffffff,emissiveMap:nt,emissiveIntensity:0,roughness:.45,metalness:.1,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});emis.push([npM,.15,1.1]);
 const np=new T.Mesh(new T.PlaneGeometry(11,1.7),npM);np.position.set(0,wh+ah+1.35,-1.45);np.rotation.y=PI;np.applyMatrix4(M0);g.add(np);
 {const tsn=tex(256,160,(x,w,h)=>{x.fillStyle='#1d4f9a';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=6;x.strokeRect(5,5,w-10,h-10);x.fillStyle='#fff';x.beginPath();x.arc(w/2,60,36,PI,0);x.lineTo(w/2+36,84);x.lineTo(w/2-36,84);x.fill();x.fillStyle='#1d4f9a';x.beginPath();x.arc(w/2,60,22,PI,0);x.lineTo(w/2+22,84);x.lineTo(w/2-22,84);x.fill();x.fillStyle='#fff';x.font='700 30px Saira,sans-serif';x.textAlign='center';x.fillText('100 m',w/2,128)});
  for(const sd of[1]){const tp=new T.Mesh(new T.PlaneGeometry(1.8,1.12),new T.MeshStandardMaterial({map:tsn,roughness:.35,metalness:.2,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));tp.position.set(sd*(hw+1.9),4.2,-1.47);tp.rotation.y=PI;tp.applyMatrix4(M0);g.add(tp)}}
 const rl=new T.MeshStandardMaterial({color:0x220000,emissive:0xff2010,emissiveIntensity:3});for(const sd of[-1,1]){const bb=new T.Mesh(new T.SphereGeometry(.16,12,8),rl);bb.position.set(sd*(hw+1.6),wh+ah+1.4,-1.58);bb.applyMatrix4(M0);g.add(bb)}
 TUN.g=g}

/* campus: the schools and the company, as buildings along the road */
const CAMPUS=[
 {u:.092,sd:-1,kind:0,t:'Collège Sacré-Cœur',y:'2019',c:'Annonay',li:[0],d:'Fin du collège en 2019. Premier contact avec le métier : stage de 3e au service informatique du siège de Yesss Électrique, à Francheville.'},
 {u:.11,sd:1,kind:1,t:'Lycée Saint-Denis',y:'2022 · 2024',c:'Annonay',li:[1,2],d:'Bac STI2D mention assez bien en 2022, puis BTS SIO option SLAM en 2024. Stages à l\'Adapei (support et scripts PowerShell) et chez Iveco.'},
 {u:.128,sd:-1,kind:2,t:'Iveco Bus',y:'Depuis 2024',c:'Annonay',li:[3,4],d:'Alternant développeur : je crée des applications web pour les lignes de production. Licence informatique en alternance en 2025, puis le master.'},
 {u:.146,sd:1,kind:3,t:'IRUP',y:'Aujourd\'hui',c:'Saint-Étienne',li:[4],d:'Master EISI (expert en ingénierie des systèmes d\'information) en alternance, en parallèle de mon poste chez Iveco Bus.'}];
const BSZ=[[24,7.6,10],[28,11,11],[36,10,20],[20,13,14]],BOFF=W+19;
CAMPUS.forEach((b,k)=>{b.i=at(b.u);b.s=b.u*L;const [w,h,dp]=BSZ[b.kind];b.w=w;b.h=h;b.dp=dp;for(const sd of[-1,1]){const p=SP[b.i].clone().addScaledVector(SD[b.i],sd*BOFF);EX.push({x:p.x,z:p.z,r:Math.max(w,dp+14)/2+3,y:SP[b.i].y,flat:true})}});
const PICK=[],FACE2D=[];
function facade(w,h,o){return tex(o.px||512,Math.round((o.px||512)*h/w),(x,W2,H2)=>{x.fillStyle=o.bg;x.fillRect(0,0,W2,H2);if(o.rib){x.globalAlpha=.25;for(let i=0;i<W2;i+=6){x.fillStyle=i%12?'#fff':'#000';x.fillRect(i,0,2,H2)}x.globalAlpha=1}
 const cw=W2/o.cols,rh=H2/o.rows;for(let r=0;r<o.rows;r++)for(let c=0;c<o.cols;c++){if(o.skip&&o.skip(r,c))continue;const x0=c*cw+cw*o.mx,y0=r*rh+rh*o.my,ww=cw*(1-2*o.mx),hh=rh*(1-2*o.my);
  x.fillStyle=o.frame||'#2a2a2e';x.fillRect(x0-2,y0-2,ww+4,hh+4);const gr=x.createLinearGradient(x0,y0,x0+ww,y0+hh);gr.addColorStop(0,o.g0||'#5d7890');gr.addColorStop(1,o.g1||'#1d2733');x.fillStyle=gr;x.fillRect(x0,y0,ww,hh);
  if(o.lit){x.fillStyle=`rgba(255,${200+((r*7+c*13)%40)},140,${((r*31+c*17)%10)/10<.62?.9:0})`;x.fillRect(x0,y0,ww,hh)}x.fillStyle='rgba(255,255,255,.12)';x.fillRect(x0,y0,ww*.4,hh)}})}
function sign(txt,sub,w,h,bg,fg){return tex(1024,Math.round(1024*h/w),(x,W2,H2)=>{x.fillStyle=bg;x.fillRect(0,0,W2,H2);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const fs=Math.min(H2*(sub?.5:.66),W2/(txt.length*.52));x.font=`800 ${fs}px "Saira Condensed",sans-serif`;x.fillText(txt,W2/2,sub?H2*.4:H2/2+4);if(sub){x.globalAlpha=.8;x.font=`600 ${H2*.2}px Saira,sans-serif`;x.fillText(sub,W2/2,H2*.8)}})}
/* ---- lm_ realism kit: merged architecture parts, dirt/AO shader, canvas PBR maps (R=height G=rough B=metal) ---- */
const LM={};
{const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_p=new T.Vector3(),_s=new T.Vector3(1,1,1),_c=new T.Color(),_d=new T.Vector3();let sd=7;LM.rr=()=>(sd=(sd*16807)%2147483647)/2147483647;const rr=LM.rr;
 const mx=(x,y,z,rx=0,ry=0,rz=0)=>_m.compose(_p.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s);
 LM.mg=()=>{const L=[];return{L,
  add(g,c=0xffffff,m,jit=.05){if(g.index)g=g.toNonIndexed();if(m)g.applyMatrix4(m);for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')g.deleteAttribute(k);
   const n=g.attributes.position.count;if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));const cl=new Float32Array(n*3),j=1+(rr()-.5)*jit*2;_c.set(c);for(let i=0;i<n;i++){cl[i*3]=_c.r*j;cl[i*3+1]=_c.g*j;cl[i*3+2]=_c.b*j}g.setAttribute('color',new T.BufferAttribute(cl,3));L.push(g);return g},
  box(w,h,d,x,y,z,c,ry=0,rx=0,rz=0,uv){const g=new T.BoxGeometry(w,h,d);if(uv){const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*uv[0],u.getY(i)*uv[1])}return this.add(g,c,mx(x,y,z,rx,ry,rz))},
  cyl(rt,rb,h,x,y,z,c,seg=10,rx=0,ry=0,rz=0){return this.add(new T.CylinderGeometry(rt,rb,h,seg),c,mx(x,y,z,rx,ry,rz))},
  bar(a,b,t,c,t2){_d.subVectors(b,a);const l=_d.length();const g=new T.BoxGeometry(t,l,t2||t);_d.normalize();_q.setFromUnitVectors(UP,_d);_p.copy(a).addScaledVector(_d,l/2);_m.compose(_p,_q,_s);return this.add(g,c,_m)},
  build(mt,par,sh=true,rc=true){if(!L.length)return null;const g=mergeGeometries(L,false);L.forEach(x=>x.dispose());const o=new T.Mesh(g,mt);o.castShadow=sh;o.receiveShadow=rc;par.add(o);return o}}};
 LM.mx=mx}
LM.cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
LM.tx=(c,srgb,rep)=>{const t=new T.CanvasTexture(QL===0&&Math.max(c.width,c.height)>1400?half(c):c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping}return t};
// dirt/AO gradient at the base + low-frequency colour/roughness noise, object-space (works on merged vertex-coloured parts)
LM.cwT={value:null};{const t=new T.DataTexture(new Uint8Array([128,128,128,255]),1,1);t.needsUpdate=true;LM.cwT.value=t;if(QL>0)new T.TextureLoader().load('assets/ph/concrete_wall_008_pk.webp',tx=>{tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=ANI;tx.colorSpace=T.NoColorSpace;LM.cwT.value=tx})}
LM.dirt=(m,cw)=>{m.onBeforeCompile=sh=>{if(cw)sh.uniforms.cwT=LM.cwT;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLP;'+(cw?'varying vec3 vLN,vAx,vAy,vAz;':'')).replace('#include <begin_vertex>','#include <begin_vertex>\nvLP=position;'+(cw?'vLN=normal;vAx=normalize(normalMatrix*vec3(1.,0.,0.));vAy=normalize(normalMatrix*vec3(0.,1.,0.));vAz=normalize(normalMatrix*vec3(0.,0.,1.));':''));
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vLP;float lh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float ln3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(lh(i),lh(i+vec3(1,0,0)),f.x),mix(lh(i+vec3(0,1,0)),lh(i+vec3(1,1,0)),f.x),f.y),mix(mix(lh(i+vec3(0,0,1)),lh(i+vec3(1,0,1)),f.x),mix(lh(i+vec3(0,1,1)),lh(i+vec3(1,1,1)),f.x),f.y),f.z);}`+(cw?`
uniform sampler2D cwT;varying vec3 vLN,vAx,vAy,vAz;vec3 cwW;vec4 cwS(){vec3 n=normalize(vLN),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;cwW=w;vec2 sc=vec2(1./5.);
 vec4 a=texture2D(cwT,vLP.zy*sc),b=texture2D(cwT,vLP.xz*sc),c=texture2D(cwT,vLP.xy*sc);vec2 na=a.xy*2.-1.,nb=b.xy*2.-1.,nc=c.xy*2.-1.;
 vec3 o=normalize(vec3(n.x,na.y,na.x*sign(n.x))*w.x+vec3(nb.x,n.y,nb.y*sign(n.y))*w.y+vec3(nc.x*sign(n.z),nc.y,n.z)*w.z);
 return vec4(normalize(vAx*o.x+vAy*o.y+vAz*o.z),a.z*w.x+b.z*w.y+c.z*w.z);}vec4 cwV;`:''))
 .replace('#include <color_fragment>','#include <color_fragment>\nfloat dn=ln3(vLP*2.3)*.55+ln3(vLP*9.)*.3+ln3(vLP*31.)*.15;float dg=smoothstep(.0,1.5,vLP.y);diffuseColor.rgb*=(.82+.36*dn)*mix(.55,1.,dg);'+(cw?'cwV=cwS();diffuseColor.rgb*=(.3+1.4*cwV.w)*.6;':''))
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.22*(1.-dg)+.2*(dn-.5)'+(cw?'+.25*(.5-cwV.w)':'')+',.06,1.);');if(cw)sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(mix(normal,cwV.xyz*(gl_FrontFacing?1.:-1.),.85));')};m.customProgramCacheKey=()=>cw?'lmdirtcw':'lmdirt';return m};
LM.archM=()=>LM.dirt(new T.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:.04,envMapIntensity:.9}),QL>0);
LM.steelM=()=>LM.dirt(new T.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.75,envMapIntensity:1.1}));
LM.glassM=()=>new T.MeshStandardMaterial({color:0x5d768c,metalness:.92,roughness:.07,envMapIntensity:1.5});
// roof coverings: terracotta tiles / standing-seam zinc (2 m x 2 m repeat)
LM.roofMat=k=>{const cA=LM.cv(256,256),cB=LM.cv(256,256),a=cA.getContext('2d'),b=cB.getContext('2d'),r=LM.rr;
 if(k==='tile'){a.fillStyle='#8f4a30';a.fillRect(0,0,256,256);b.fillStyle='rgb(128,200,0)';b.fillRect(0,0,256,256);const rows=16,rh=256/rows,cols=8,cw=256/cols;
  for(let y=0;y<rows;y++)for(let c=-1;c<=cols;c++){const x0=c*cw+(y%2?cw/2:0),v=(r()-.5)*40;a.fillStyle=`rgb(${150+v|0},${70+v*.6|0},${46+v*.4|0})`;a.fillRect(x0+1,y*rh,cw-2,rh);
   const gr=a.createLinearGradient(0,y*rh,0,y*rh+rh);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(.4,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(255,225,190,.14)');a.fillStyle=gr;a.fillRect(x0+1,y*rh,cw-2,rh);
   const gb=b.createLinearGradient(0,y*rh,0,y*rh+rh);gb.addColorStop(0,'rgb(60,200,0)');gb.addColorStop(1,'rgb(235,190,0)');b.fillStyle=gb;b.fillRect(x0+1,y*rh,cw-2,rh);b.fillStyle='rgb(30,235,0)';b.fillRect(x0-1,y*rh,2,rh)}
  for(let i=0;i<260;i++){a.fillStyle=`rgba(${90+r()*40|0},${110+r()*40|0},${80+r()*30|0},${.12+r()*.18})`;a.fillRect(r()*256,r()*256,2+r()*5,1+r()*2)}}
 else{a.fillStyle='#a7acaf';a.fillRect(0,0,256,256);b.fillStyle='rgb(128,95,215)';b.fillRect(0,0,256,256);for(let x=0;x<256;x+=64){const v=(r()-.5)*14;a.fillStyle=`rgb(${167+v|0},${172+v|0},${175+v|0})`;a.fillRect(x,0,64,256);a.fillStyle='rgba(0,0,0,.35)';a.fillRect(x,0,3,256);a.fillStyle='rgba(255,255,255,.35)';a.fillRect(x+3,0,2,256);b.fillStyle='rgb(235,70,230)';b.fillRect(x,0,6,256)}
  for(let i=0;i<40;i++){const x=r()*256;const gr=a.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(60,55,45,.25)');gr.addColorStop(1,'rgba(60,55,45,0)');a.fillStyle=gr;a.fillRect(x,0,1+r()*2,256)}}
 const o=LM.tx(cB,false,true),m=new T.MeshStandardMaterial({map:LM.tx(cA,true,true),roughnessMap:o,metalnessMap:o,bumpMap:o,bumpScale:k==='tile'?2.2:1.2,roughness:1,metalness:1,vertexColors:true,envMapIntensity:.9});return LM.dirt(m)};
// facade canvases: colour + ORM(height/rough/metal) + night emissive; returns window list for 3D relief
LM.fac=(w,h,o)=>{const PW=o.px||1024,PH=Math.round(PW*h/w),S=PW/w,A=LM.cv(PW,PH),B=LM.cv(PW,PH),E=LM.cv(PW,PH),a=A.getContext('2d'),b=B.getContext('2d'),e=E.getContext('2d'),r=LM.rr;
 const X=m=>(m+w/2)*S,Y=m=>PH-m*S;
 const q=(x0,y0,x1,y1,col,hh,rg,mt)=>{const px=X(x0),py=Y(y1),pw=(x1-x0)*S,ph=(y1-y0)*S;a.fillStyle=col;a.fillRect(px,py,pw,ph);b.fillStyle=`rgb(${hh},${rg},${mt})`;b.fillRect(px,py,pw,ph)};
 const sh=(x0,y0,x1,y1,al)=>{const px=X(x0),py=Y(y1),pw=(x1-x0)*S,ph=(y1-y0)*S;a.fillStyle=`rgba(0,0,0,${al})`;a.fillRect(px,py,pw,ph)};
 const lines=(x0,y0,x1,y1,dx,dy,col,hh)=>{for(let y=y0;y<y1-1e-6;y+=dy)q(x0,y,x1,y+.012,col,hh,200,0);if(dx)for(let x=x0;x<x1-1e-6;x+=dx)q(x,y0,x+.012,y1,col,hh,200,0)};
 e.fillStyle='#000';e.fillRect(0,0,PW,PH);a.fillStyle=o.bg;a.fillRect(0,0,PW,PH);b.fillStyle='rgb(128,222,0)';b.fillRect(0,0,PW,PH);
 for(let i=0;i<PW*PH/60;i++){const v=r()*60|0;a.fillStyle=r()<.5?`rgba(255,255,255,${v/700})`:`rgba(0,0,0,${v/500})`;a.fillRect(r()*PW,r()*PH,1+r()*2,1+r()*2);b.fillStyle=`rgb(${100+r()*56|0},${200+r()*40|0},0)`;b.fillRect(r()*PW,r()*PH,2,2)}
 if(o.pre)o.pre({q,sh,lines,a,b,e,X,Y,S,w,h,r});
 const wins=[];(o.fl||[]).forEach(([y,hh],ri)=>{for(let c=0;c<o.cols;c++){const x=o.x0+c*o.dx;if(o.skip&&o.skip(ri,c,x))continue;wins.push({x,y,ww:o.ww,hh,r:ri,c})}});
 const fw=o.fw||.07;
 for(const {x,y,ww,hh} of wins){const x0=x-ww/2,x1=x+ww/2,y1=y+hh;
  q(x0-.07,y-.03,x1+.07,y1+.07,'#2c2824',50,215,0);                  // deep reveal
  if(o.shut){const sw=ww*.46;for(const sd2 of[-1,1]){const xa=sd2<0?x0-sw-.05:x1+.05;q(xa,y-.02,xa+sw,y1+.02,o.shut,150,170,0);for(let yy=y;yy<y1;yy+=.075)q(xa+.04,yy,xa+sw-.04,yy+.012,'#00000055',95,200,0);sh(xa,y-.02,xa+.03,y1+.02,.25)}}
  q(x0,y,x1,y1,o.frame,185,110,120);                                  // frame
  const px=X(x0+fw),py=Y(y1-fw),pw=(ww-2*fw)*S,ph=(hh-2*fw)*S,gr=a.createLinearGradient(px,py,px+pw*.6,py+ph);gr.addColorStop(0,o.g0);gr.addColorStop(.55,o.g1);gr.addColorStop(1,o.g2||o.g1);a.fillStyle=gr;a.fillRect(px,py,pw,ph);b.fillStyle='rgb(90,16,225)';b.fillRect(px,py,pw,ph);
  a.fillStyle='rgba(255,255,255,.10)';a.beginPath();a.moveTo(px,py+ph*.6);a.lineTo(px+pw*.5,py);a.lineTo(px+pw*.75,py);a.lineTo(px,py+ph*.95);a.fill();
  if(ww>1.05)q(x-fw*.5,y+fw,x+fw*.5,y1-fw,o.frame,185,110,120);if(hh>1.4)q(x0+fw,y+hh*.68,x1-fw,y+hh*.68+fw*.8,o.frame,185,110,120);
  q(x0-.1,y-.065,x1+.1,y,o.sill||'#d8d2c6',225,205,0);sh(x0-.1,y-.2,x1+.1,y-.065,.22);                // sill + drip shadow
  if(o.lintel)q(x0-.08,y1+.02,x1+.08,y1+.16,o.sill||'#d8d2c6',215,205,0);
  if(o.lit&&r()<o.lit){e.fillStyle=`rgb(${150+r()*12|0},${104+r()*24|0},${58+r()*28|0})`;e.fillRect(px,py,pw,ph)}
  const sg=a.createLinearGradient(0,Y(y-.02),0,Y(y-1.1));sg.addColorStop(0,'rgba(40,32,24,.22)');sg.addColorStop(1,'rgba(40,32,24,0)');a.fillStyle=sg;a.fillRect(X(x0+.1),Y(y-.065),(ww-.2)*S,1.0*S)}
 for(const d of(o.doors||[])){const x0=d.x-d.ww/2,x1=d.x+d.ww/2,hh=d.hh;
  if(d.t==='wood'){q(x0-.2,0,x1+.2,hh+.4,'#cfc3a8',205,215,0);q(x0,0,x1,hh,'#2b1d16',40,150,0);for(const sd2 of[0,1]){const xa=x0+sd2*d.ww/2;q(xa+.08,.1,xa+d.ww/2-.08,hh-.1,'#4a3224',170,130,0);q(xa+.2,.3,xa+d.ww/2-.2,hh*.5,'#3a281c',110,140,0);q(xa+.2,hh*.58,xa+d.ww/2-.2,hh-.25,'#3a281c',110,140,0)}
   a.fillStyle='#d6bf7a';a.fillRect(X(d.x)-5,Y(hh*.5),3,.16*S);a.fillRect(X(d.x)+2,Y(hh*.5),3,.16*S);q(x0,hh,x1,hh+.35,'#1d242c',80,40,230);q(x0,hh+.3,x1,hh+.35,'#cfc3a8',200,200,0);}
  else if(d.t==='glass'){q(x0-.1,0,x1+.1,hh+.12,'#4a5057',190,120,140);for(let k=0;k<4;k++){const xa=x0+k*d.ww/4;q(xa+.04,.05,xa+d.ww/4-.04,hh-.05,'#5d7488',60,14,235);q(xa,0,xa+.05,hh,'#3a3f45',200,120,140)}
   if(o.lit){e.fillStyle='rgb(150,120,84)';e.fillRect(X(x0),Y(hh),d.ww*S,hh*S)}q(x0,.9,x1,.96,'#aab0b6',200,90,200)}
  else if(d.t==='dock'){q(x0-.15,0,x1+.15,hh+.15,'#3a3d41',180,180,60);q(x0,0,x1,hh,'#c6cace',150,140,200);for(let y=.45;y<hh;y+=.45)q(x0,y,x1,y+.03,'#7d8288',90,210,100);q(x0+.25,hh*.72,x1-.25,hh*.72+.3,'#25303b',60,20,230);
   q(x0-.28,0,x0-.15,1.1,'#1b1b1b',150,230,0);q(x1+.15,0,x1+.28,1.1,'#1b1b1b',150,230,0);q(x0-.2,hh+.15,x1+.2,hh+.3,'#e0b020',180,200,0)}
  else if(d.t==='store'){q(x0,0,x1,hh,'#2e343a',200,100,150);const n=Math.round(d.ww/1.5);for(let k=0;k<n;k++){const xa=x0+.07+k*d.ww/n;q(xa,.12,xa+d.ww/n-.14,hh-.1,'#6d8aa2',60,14,235);if(o.lit&&r()<.8){e.fillStyle='rgb(150,120,84)';e.fillRect(X(xa),Y(hh-.1),(d.ww/n-.14)*S,(hh-.22)*S)}}
   const gr=a.createLinearGradient(X(x0),Y(hh),X(x1),Y(0));gr.addColorStop(0,'rgba(255,255,255,.18)');gr.addColorStop(.5,'rgba(255,255,255,0)');a.fillStyle=gr;a.fillRect(X(x0),Y(hh),d.ww*S,hh*S);q(x0,hh,x1,hh+.45,'#1e64b4',180,120,90)}}
 // weathering: dark base, rain streaks under sills/ledges, soft vertical stains
 const bg=a.createLinearGradient(0,Y(0),0,Y(1.3));bg.addColorStop(0,'rgba(36,30,22,.55)');bg.addColorStop(1,'rgba(36,30,22,0)');a.fillStyle=bg;a.fillRect(0,Y(1.3),PW,1.3*S);b.fillStyle='rgba(0,0,0,0)';
 const rg=b.createLinearGradient(0,Y(0),0,Y(1.0));rg.addColorStop(0,'rgba(0,255,0,.0)');
 for(let i=0;i<46;i++){const x=r()*PW,y0=r()*PH*.7,l=PH*(.08+r()*.25),gr=a.createLinearGradient(0,y0,0,y0+l);gr.addColorStop(0,'rgba(40,34,26,.0)');gr.addColorStop(.2,`rgba(40,34,26,${.06+r()*.08})`);gr.addColorStop(1,'rgba(40,34,26,0)');a.fillStyle=gr;a.fillRect(x,y0,1+r()*3,l)}
 return{map:LM.tx(A,true),orm:LM.tx(half(B),false),em:LM.tx(half(E),true),wins,bg:o.bg,frame:o.frame,sill:o.sill,fw:o.fw||.07}};
// ground plan under a campus building: lawn, forecourt with parking bays, pavement, kerb
LM.ground=(w,dp,o)=>{const GW=w+10,GD=dp+10,PW=1024,S=PW/GW,PH=Math.round(GD*S),c=LM.cv(PW,PH),x=c.getContext('2d'),r=LM.rr;
 const X=m=>(m+GW/2)*S,Z=m=>(m-2+GD/2)*S;     // plane is centred on z=2
 x.fillStyle='#5f7b3b';x.fillRect(0,0,PW,PH);for(let i=0;i<9000;i++){x.fillStyle=`rgba(${60+r()*50|0},${95+r()*55|0},${40+r()*30|0},.35)`;x.fillRect(r()*PW,r()*PH,2+r()*4,2+r()*4)}
 const fz0=dp/2+2.4,fz1=dp/2+7;x.fillStyle='#46484b';x.fillRect(X(-w/2-4),Z(fz0),(w+8)*S,(fz1-fz0)*S);for(let i=0;i<14000;i++){const v=60+r()*40|0;x.fillStyle=`rgba(${v},${v},${v+3},.4)`;x.fillRect(X(-w/2-4)+r()*(w+8)*S,Z(fz0)+r()*(fz1-fz0)*S,1+r()*2,1+r()*2)}
 x.fillStyle='rgba(20,20,22,.18)';for(let i=0;i<40;i++)x.fillRect(X(-w/2-4)+r()*(w+8)*S,Z(fz0)+r()*(fz1-fz0)*S,6+r()*30,2+r()*3);
 x.fillStyle='#e8e6df';for(let k=0;k<=Math.floor(w/2.6);k++){const xx=-w/2+k*2.6;x.fillRect(X(xx)-1,Z(fz0+1.1),2,3.3*S)}x.fillRect(X(-w/2)-1,Z(fz0+1.1),w*S,2);
 x.fillStyle='#c8c5bc';x.fillRect(X(-w/2-4),Z(fz1)-4,(w+8)*S,8);                                  // kerb
 x.fillStyle='#b4b1a8';x.fillRect(X(-w/2-1.5),Z(dp/2),(w+3)*S,2.4*S);x.fillStyle='rgba(0,0,0,.25)';for(let xx=-w/2-1.5;xx<w/2+1.5;xx+=1.5)x.fillRect(X(xx),Z(dp/2),1.5,2.4*S);
 x.fillStyle='#a6a39a';x.fillRect(X(-w/2-1),Z(-dp/2-1),(w+2)*S,(dp+1)*S);                         // skirt under footprint
 for(let i=0;i<5;i++){x.fillStyle='rgba(10,30,5,.22)';x.beginPath();x.ellipse(X((r()-.5)*(w+4)),Z(-dp/2-1.5+r()*2),30+r()*40,20+r()*20,0,0,7);x.fill()}
 const t=LM.tx(c,true);return t};
/* deciduous campus trees: trunk + branches, crossed alpha-tested leaf-cluster cards (one shared canvas leaf texture) */
const LEAF={};
function leafKit(){if(LEAF.m)return LEAF;
 let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 // feuillage peint en haute résolution : ~1600 vraies feuilles (limbe pointu, nervure, dégradé), plus sombres au cœur et plus claires en haut
 const TS=QL===0?512:1024,t=tex(TS,TS,(c,w,h)=>{c.clearRect(0,0,w,h);const q=w/1024;
  const leaf=(x,y,L,a,k)=>{c.save();c.translate(x,y);c.rotate(a);const W_=L*(.36+rn()*.12),hu=88+rn()*34-k*10,sa=38+rn()*22,li=Math.max(10,Math.min(62,18+k*30+rn()*10));
   const g=c.createLinearGradient(-W_,0,W_,0);g.addColorStop(0,`hsl(${hu},${sa}%,${li*.78}%)`);g.addColorStop(.5,`hsl(${hu},${sa}%,${li}%)`);g.addColorStop(1,`hsl(${hu},${sa}%,${li*.66}%)`);c.fillStyle=g;
   c.beginPath();c.moveTo(0,L*.5);c.quadraticCurveTo(W_*1.15,L*.05,0,-L*.5);c.quadraticCurveTo(-W_*1.15,L*.05,0,L*.5);c.fill();
   c.strokeStyle=`hsla(${hu},${sa}%,${Math.min(80,li*1.35)}%,.55)`;c.lineWidth=Math.max(1,L*.04);c.beginPath();c.moveTo(0,L*.5);c.lineTo(0,-L*.42);c.stroke();c.restore()};
  for(let i=0;i<1600;i++){const a=rn()*6.28,d=Math.pow(rn(),.6)*.46*w,x=w/2+Math.cos(a)*d,y=h/2+Math.sin(a)*d*.9,r=d/(.46*w);
   const k=Math.min(1,.15+.55*r+(h/2-y)/h*.6+rn()*.15)*(i<300?.45:1);leaf(x,y,(26+rn()*22)*q,a+PI/2+(rn()-.5)*1.4,k)}});
 LEAF.m=new T.MeshStandardMaterial({map:t,vertexColors:true,alphaTest:.5,side:T.DoubleSide,roughness:.88,envMapIntensity:.55});
 LEAF.m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.indirectDiffuse+=diffuseColor.rgb*.32;')};LEAF.m.customProgramCacheKey=()=>'leafc2';
 LEAF.d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:t,alphaTest:.5,side:T.DoubleSide});
 // one cluster = 3 crossed vertical cards + 1 tilted card; normals radiate from the crown centre for soft volume lighting
 LEAF.cl=(cx,cy,cz,r,ox,oy,oz,tint,yaw)=>{const out=[];const tc=new T.Color(tint);
  for(let k=0;k<5;k++){const g=new T.PlaneGeometry(r*2,r*1.8);if(k>=3){g.rotateX(-PI/2+(k===3?.3:-.3));g.rotateY(yaw+k)}else g.rotateY(yaw+k*PI/3);g.translate(cx,cy,cz);
   const P=g.attributes.position,N=new Float32Array(P.count*3),C=new Float32Array(P.count*3),n=new T.Vector3();
   for(let i=0;i<P.count;i++){n.set(P.getX(i)-ox,P.getY(i)-oy+.5*r,P.getZ(i)-oz).normalize();N.set([n.x,n.y,n.z],i*3);const sh=.75+.25*Math.min(1,Math.max(0,(P.getY(i)-oy)/(r*2)+.5));C.set([tc.r*sh,tc.g*sh,tc.b*sh],i*3)}
   g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(C,3));out.push(g)}
  return out};
 return LEAF}
// broadleaf trees: 8-angle impostor baked from Poly Haven tree_small_02 (CC0), albedo + object-space normals, wind sway
// QL2 : seconde passe « frange » des imposteurs d'arbres (alpha .05-.5 en vrai fondu, sans écrire la profondeur) : aiguilles et feuilles fines au lieu de blocs
/* feuillage de près : tuile de feuilles (ou d'aiguilles) calculée une fois, qui redessine les couronnes des imposteurs dès que l'atlas est agrandi à l'écran.
   r = éclat de la feuille, g/b = inclinaison, a = rang dans l'empilement (une feuille apparaît ou disparaît en entier au bord de la couronne) */
const LFX={};function leafTile(kind){if(LFX[kind])return LFX[kind];const n=512,d=new Uint8Array(n*n*4);let sd=kind==='fir'?91:17;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let i=0;i<n*n;i++){d[i*4]=70;d[i*4+1]=d[i*4+2]=128;d[i*4+3]=0}
 const leaf=(cx,cy,an,ln,wd,z,br,tx,ty)=>{const c=Math.cos(an),q=Math.sin(an),R=Math.ceil(ln+1);for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const u=(x*c+y*q)/ln;if(u<-1||u>1)continue;const v=(-x*q+y*c)/wd,e=Math.pow(1-u*u,.75)*(1-.25*u);if(Math.abs(v)>e)continue;
   const o=(((Math.round(cy)+y)&511)*n+((Math.round(cx)+x)&511))*4,rib=Math.abs(v)<.12?1.18:1,sh=br*(v>0?1.08:.86)*rib*(.82+.18*(u*.5+.5));
   d[o]=Math.min(255,sh*128);d[o+1]=Math.max(0,Math.min(255,128+(tx+v*.45)*90));d[o+2]=Math.max(0,Math.min(255,128+(ty+u*.2)*90));d[o+3]=Math.round(z*255)}};
 if(kind==='fir'){const NT=300;for(let t=0;t<NT;t++){const z=.06+.94*t/NT,cx=rr()*n,cy=rr()*n,an=-PI/2+(rr()-.5)*2.6,L=34+rr()*34,br=(.55+.6*z)*(.8+rr()*.4),tx=rr()-.5,ty=rr()-.5;
   for(let k=0;k<26;k++){const f=k/26,px=cx+Math.cos(an)*L*f,py=cy+Math.sin(an)*L*f,sg=k%2?1:-1,l=(9.5-4*f)*(.85+rr()*.3);leaf(px+Math.cos(an+sg*.75)*l,py+Math.sin(an+sg*.75)*l,an+sg*.75,l,1.35,z,br*(.85+rr()*.3),tx,ty)}}}
 else{const NL=1700;for(let t=0;t<NL;t++){const z=.05+.95*t/NL;leaf(rr()*n,rr()*n,PI/2+(rr()-.5)*3.4,15+rr()*9,6.5+rr()*4,z,(.5+.62*z)*(.8+rr()*.42),(rr()-.5)*1.1,(rr()-.5)*1.1)}}
 const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(4,ANI);t.needsUpdate=true;return LFX[kind]=t}
// à placer juste après la lecture de sc : remplace couleur et couverture par des feuilles nettes ; wm = taille de la carte en mètres
const LEAFN=(wm,tile,fol)=>`vec4 ld=vec4(.5);float mg=fwidth(iuv.y)*float(textureSize(map,0).y),lk=1.-smoothstep(.3,.95,mg);{ld=texture2D(lfT,vQ*${wm}/${tile}+vYaw*vec2(3.1,5.3));vec4 sb=texture2D(map,iuv,clamp(-log2(max(mg,.01))+.6,0.,3.5));lk*=${fol};
 float av=mix(sc.a,sb.a+(ld.a-.5)*.86,lk);sc.a=mix(av,clamp((av-.5)/max(fwidth(av),.04)+.5,0.,1.),lk);sc.rgb=mix(sc.rgb,mix(sb.rgb,sc.rgb,.4)*(.3+1.3*ld.r),lk);}
`;
function impFringe(me,m,key){if(QL<2)return;if(!m.userData.fr){const f=m.clone();f.userData={};f.transparent=true;f.depthWrite=false;f.onBeforeCompile=sh=>{m.onBeforeCompile(sh);sh.fragmentShader='#define FRG\n'+sh.fragmentShader};f.customProgramCacheKey=()=>key+'f';m.userData.fr=f}
 const q=new T.Mesh(me.geometry,m.userData.fr);q.frustumCulled=false;q.receiveShadow=true;q.layers.set(1);q.visible=LV<1;FRGL.push(q);me.add(q)}
const HIRES=[];let BRM=null;function broadImp(L,TN){const n=L.length/4;
 if(!BRM){const ld=new T.TextureLoader(),c=ld.load('assets/broad_imp_col_s.webp'),nm=ld.load('assets/broad_imp_nor_s.webp');HIRES.push([c,'broad_imp_col.webp'],[nm,'broad_imp_nor.webp']);c.colorSpace=T.SRGBColorSpace;c.anisotropy=ANI;
  const vs=(s0)=>s0.replace('#include <common>','#include <common>\nattribute vec4 ip;attribute float iy;attribute vec4 itn;uniform float uW;varying float vFr,vYaw,vSp,vHs;varying vec2 vQ,vDd;varying vec4 vTn;')
   .replace('#include <begin_vertex>',`vec2 tc=cameraPosition.xz-ip.xz;float tl=max(length(tc),1e-3);vec2 dd=tc/tl;vSp=ip.w<0.?3.:floor(fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5453)*3.);float Hs=(vSp<.5?7.8:vSp<1.5?6.4:vSp<2.5?7.1:4.87)*abs(ip.w);
 vec3 rg=vec3(dd.y,0.,-dd.x);vec3 transformed=ip.xyz+rg*(position.x*Hs)+vec3(0.,position.y*Hs*(vSp>2.5?.5:1.),0.);
 float sw=position.y*position.y*.02*Hs;transformed.x+=sin(uW*1.3+ip.x*.07)*sw;transformed.z+=cos(uW*1.1+ip.z*.07)*sw*.7;
 vDd=dd;vHs=Hs;vFr=mod((atan(dd.x,dd.y)-iy)/6.2831853*8.+16.,8.);vYaw=iy;vQ=uv;vTn=itn;`);
  const fA='float fA=mod(floor(vFr)+(fract(vFr)>.5?1.:0.),8.);vec2 iuv=vec2((fA+clamp(vQ.x,.004,.996))/8.,vSp>2.5?clamp(vQ.y,.004,.996)*384./2688.:(2688.-768.*(vSp+1.)+clamp(vQ.y,.004,.996)*768.)/2688.);';
  const m=new T.MeshStandardMaterial({map:c,roughness:.92,envMapIntensity:QL>0?.28:.55,side:T.DoubleSide});
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{nMap:{value:nm},uW:WU});if(QL>0)sh.uniforms.lfT={value:leafTile('broad')};sh.vertexShader=vs(sh.vertexShader).replace('#include <shadowmap_vertex>','#include <shadowmap_vertex>\n#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0\nvDirectionalShadowCoord[0].z-=.0046*Hs*.55*(1.-position.y*.35);\n#endif').replace('#include <beginnormal_vertex>','vec2 tc0=cameraPosition.xz-ip.xz;vec2 d0=tc0/max(length(tc0),1e-3);vec3 objectNormal=vec3(d0.x,0.,d0.y);');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D nMap,lfT;varying float vFr,vYaw,vSp,vHs;varying vec2 vQ,vDd;varying vec4 vTn;float bh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float bn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bh(i),bh(i+vec2(1.,0.)),f.x),mix(bh(i+vec2(0.,1.)),bh(i+vec2(1.,1.)),f.x),f.y);}')
    .replace('#include <map_fragment>',fA+'vec4 sc=texture2D(map,iuv);'+(QL>0?LEAFN('vec2(vHs,vHs*(vSp>2.5?.5:1.))','1.15','smoothstep(-.01,.05,sb.g-sb.r)'):'')+(QL===2?'\n#ifdef FRG\nif(sc.a<.05||sc.a>=.5)discard;diffuseColor.a=smoothstep(.03,.5,sc.a);\n#else\nif(sc.a<.5)discard;\n#endif\n':QL?'if(sc.a<.22)discard;':'if(sc.a<.45)discard;')+'{float l0=smoothstep(-.04,.03,sc.g-sc.r),lf=l0*vTn.a;if(vSp<2.5)sc.rgb*=mix(vec3(1.),vec3('+(QL>0?'.57,.54,.8':'.8,.78,1.')+'),l0);float lu=dot(sc.rgb,vec3(.3,.59,.11));'+(QL>0?'vec2 nq=vQ*vec2(5.,6.)+vYaw*3.7;float n1=bn(nq),n2=bn(nq*2.7+4.),n3=bn(vQ*vec2(1.6,2.)+vYaw);vec3 tc=vTn.rgb;float aut=step(.5,vTn.a)*smoothstep(.3,.6,tc.r-tc.g*.5);vec3 cY=vec3(.86,.6,.14),cB=vec3(.4,.22,.09),cG=vec3(.33,.42,.14),cR=vec3(.62,.16,.07);tc=mix(tc,cY,aut*smoothstep(.45,.85,n1)*.5);tc=mix(tc,cR,aut*smoothstep(.6,.9,n2)*.3);tc=mix(tc,cG,aut*smoothstep(.62,.92,n3)*.45*(1.-vQ.y*.6));tc=mix(tc,cB,aut*smoothstep(.55,.85,n2*n1*1.6)*.55);float tl=dot(tc,vec3(.3,.59,.11));tc=mix(vec3(tl),tc,.78);float dk=.62+.55*smoothstep(.15,.95,vQ.y)*(.7+.3*n2);sc.rgb=mix(sc.rgb,tc*(.07+lu*6.8)*dk,lf);':'sc.rgb=mix(sc.rgb,vTn.rgb*(.1+lu*5.),lf);')+'}diffuseColor.rgb*=sc.rgb*1.15;'+(QL===1?'diffuseColor.a=smoothstep(.22,.62,sc.a);':''))
    .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
 {vec3 tn=texture2D(nMap,iuv).xyz*2.-1.;float cy=cos(vYaw),sy=sin(vYaw);vec3 nw=normalize(vec3(tn.x*cy+tn.z*sy,tn.y,-tn.x*sy+tn.z*cy)+vec3(0.,.2,0.));${QL>0?'{vec2 cq=vec2((vQ.x-.5)*2.1,(vQ.y-.6)*2.3);float cr=min(dot(cq,cq),1.);vec3 cn=normalize(vec3(vDd.y,0.,-vDd.x)*cq.x+vec3(vDd.x,0.,vDd.y)*sqrt(1.-cr*.95)+vec3(0.,cq.y+.15,0.));nw=normalize(mix(nw,cn,.5)+(vec3(vDd.y,0.,-vDd.x)*(ld.g-.5)+vec3(0.,ld.b-.5,0.))*1.5*lk);diffuseColor.rgb*=(.5+.62*smoothstep(-.4,.75,tn.y))*mix(.7,1.12,smoothstep(.05,.8,cr))*mix(.72,1.08,smoothstep(.25,.85,vQ.y))*1.12;}':''}normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`)
    .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.indirectDiffuse+=diffuseColor.rgb*.18;'+(QL>0?'\n#if NUM_DIR_LIGHTS>0\n{vec3 vv=normalize(vViewPosition);float tr=pow(max(dot(-vv,directionalLights[0].direction),0.),3.)*.9+.22;reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,1.05,.7)*directionalLights[0].color*tr*.32;}\n#endif':''))};
  m.customProgramCacheKey=()=>'brimp8';if(QL===1)m.alphaToCoverage=true;
  const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:c,side:T.DoubleSide});
  d.onBeforeCompile=sh=>{sh.uniforms.uW=WU;sh.vertexShader=vs(sh.vertexShader).replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vFr,vYaw,vSp;varying vec2 vQ;varying vec4 vTn;').replace('#include <map_fragment>',fA+'if(texture2D(map,iuv).a<.5)discard;')};
  d.customProgramCacheKey=()=>'brimpd3';BRM={m,d}}
 const g=new T.InstancedBufferGeometry(),pg=new T.PlaneGeometry(1,1);pg.translate(0,.5,0);g.index=pg.index;g.setAttribute('position',pg.attributes.position);g.setAttribute('uv',pg.attributes.uv);g.setAttribute('normal',pg.attributes.normal);
 const iy=new Float32Array(n);for(let k=0;k<n;k++)iy[k]=(L[k*4]*1.7+L[k*4+2]*2.3)%6.283;
 g.setAttribute('ip',new T.InstancedBufferAttribute(new Float32Array(L),4));g.setAttribute('iy',new T.InstancedBufferAttribute(iy,1));g.setAttribute('itn',new T.InstancedBufferAttribute(TN?new Float32Array(TN):new Float32Array(n*4),4));g.instanceCount=n;
 const me=new T.Mesh(g,BRM.m);me.customDepthMaterial=BRM.d;me.frustumCulled=false;me.castShadow=me.receiveShadow=true;impFringe(me,BRM.m,'brimp8');return me}
function campus(){const rr=LM.rr,archM=LM.archM(),glassM=LM.glassM(),roofT=LM.roofMat('tile'),roofZ=LM.roofMat('zinc');
 const rtG=(w,h,d)=>{const s=new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(w/2,0),new T.Vector2(w/2,h)]),g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return g};
 const prismG=(w,h,d)=>{const s=new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(w/2,0),new T.Vector2(0,h)]),g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return g};
 CAMPUS.forEach((b,bi)=>{const {w,h,dp,kind}=b,i=b.i,g=new T.Group(),p=SP[i].clone().addScaledVector(SD[i],b.sd*BOFF);g.position.copy(p);g.position.y=SP[i].y-.05;S.add(g);g.lookAt(SP[i].x,g.position.y,SP[i].z);
  const mats=[],m=LM.mg(),rf=LM.mg(),gl=LM.mg(),LH=LM.mg(),zf=dp/2;let roofM=roofT;
  const lamp=(x,z,hh=6.2)=>{m.cyl(.07,.1,hh,x,hh/2,z,0x4a4e53,8);m.bar(new T.Vector3(x,hh,z),new T.Vector3(x,hh+.25,z+.9),.07,0x4a4e53);LH.box(.5,.1,.22,x,hh+.2,z+.95,0xfff0d0,0,.1);m.box(.5,.07,.26,x,hh+.27,z+.95,0x33363a)};
  const LV=[],BRD=[];const tree=(x,z,s=1)=>{g.updateMatrixWorld();const w=g.localToWorld(V(x,0,z));BRD.push(w.x,w.y,w.z,s*1.3)};   // photoscanned broadleaf impostor (Poly Haven tree_small_02)
  // clipped hedge: dark core + overlapping leaf-card clusters along it (shared painted foliage texture), slightly irregular top
  const hedge=(x,z,ww,dd)=>{m.box(ww-.1,.8,dd-.15,x,.4,z,0x22381c,0,0,0,undefined);const K=leafKit(),nC=Math.max(2,Math.round(ww/.55)),ct=[0x4f7a3a,0x5a8642,0x46703a,0x638e46];
   for(let k=0;k<nC;k++){const xx=x-ww/2+.3+(ww-.6)*k/(nC-1),ph=(xx*7.3+z*3.1)%6.28;for(let j=0;j<2;j++){const yy=.32+j*.38+.05*Math.sin(ph*3+j),zz=z+(j?0:(k%2?.12:-.12));
    LV.push(...K.cl(xx,yy,zz,.42+.06*Math.sin(ph+j),xx,yy-.3,z,ct[(k+j)%4],ph+j))}}};
  const flag=(x,z,cols)=>{m.cyl(.045,.07,9,x,4.5,z,0xc9ccd0,8);cols.forEach((c,k)=>m.box(.21,.9,.02,x+.16+k*.21,8.3,z,c));};
  const sills=(wins,zp,dz=.12)=>{for(const wn of wins)m.box(wn.ww+.26,.07,.26,wn.x,wn.y-.035,zp+dz,0xd8d2c6)};
  const sideWin=(rows,nC,ww,hh,fr,sc)=>{for(const sx of[-1,1])for(const [y] of rows)for(let k=0;k<nC;k++){const z=-zf+2.6+k*((dp-5.2)/Math.max(1,nC-1));m.box(.1,hh+.16,ww+.16,sx*(w/2+.04),y+hh/2,z,fr);gl.box(.06,hh,ww,sx*(w/2+.09),y+hh/2,z,0x5d768c);m.box(.2,.06,ww+.3,sx*(w/2+.1),y-.03,z,sc||0xd8d2c6)}};
  // ---- ground plan
  const gm=new T.MeshStandardMaterial({map:LM.ground(w,dp,kind),roughness:.92,polygonOffset:true,polygonOffsetFactor:-1}),pv=new T.Mesh(new T.PlaneGeometry(w+10,dp+10).rotateX(-PI/2),gm);pv.position.set(0,.02,2);pv.receiveShadow=true;g.add(pv);
  let fc,wins;
  if(kind===0){ // Collège Sacré-Cœur: rendered ochre stone building, tile gable roof, corner bell tower
   fc=LM.fac(w,h,{px:1536,bg:'#e0cfae',fl:[[.95,2.0],[4.3,2.0]],cols:8,x0:-9.6,dx:2.4,ww:1.15,frame:'#f5efe2',g0:'#8aa4b8',g1:'#35485a',shut:'#86957f',sill:'#cdbf9f',lit:.6,lintel:1,skip:(r,c)=>r===0&&c===4,doors:[{x:0,ww:1.9,hh:2.9,t:'wood'}],
    pre:({q,lines,sh,w:W3,h:H3})=>{q(-W3/2,0,W3/2,.75,'#8b8070',150,235,0);lines(-W3/2,0,W3/2,.75,1.1,.3,'#6b6154',90);q(-W3/2,3.45,W3/2,3.62,'#efe6d2',190,200,0);sh(-W3/2,3.3,W3/2,3.45,.18);q(-W3/2,H3-.32,W3/2,H3,'#efe6d2',200,200,0);sh(-W3/2,H3-.6,W3/2,H3-.32,.16)}});
   const wallC=0xe0cfae;m.box(w,h,dp,0,h/2,0,wallC,0,0,0);m.box(w+.16,.75,dp+.16,0,.375,0,0x8b8070);m.box(w+.5,.26,dp+.5,0,h-.13,0,0xefe6d2);m.box(w+.3,.14,dp+.3,0,3.5,0,0xefe6d2);
   for(const sx of[-1,1])for(let y=.4;y<h;y+=.45)m.box(.55,.32,.5,sx*(w/2-.1),y+(Math.round(y/.45)%2?.06:0),zf-.1+.04,0xcdb98f); // quoins
   const th=3.6,hs=dp/2,ang=Math.atan(th/hs),sl=(hs+.7)/Math.cos(ang);
   for(const sg of[-1,1]){const yc=h+th-(th/hs)*((hs+.7)/2),zc=sg*(hs+.7)/2;rf.box(w+1.5,.17,sl,0,yc+.085*Math.cos(ang),zc+sg*.085*Math.sin(ang),0xffffff,0,sg*ang,0,[(w+1.5)/4,sl/4]);
    if(QL>0){const tg=tileRoofG(w+1.5,sl,{p:.25,A:.022,r:.25,t:.03,us:4,ox:0,sx:QL>1?6:4,sr:2,prof:'mech'});if(sg<0)tg.rotateY(PI);rf.add(tg,0xffffff,LM.mx(0,yc+.17*Math.cos(ang)+.005,zc+sg*.17*Math.sin(ang),sg*ang,0,0),.0)}
    m.box(w+1.5,.2,.06,0,h-.5-.1,sg*(hs+.72),0xefe6d2);m.cyl(.065,.065,w+1.5,0,h-.62,sg*(hs+.78),0x80868a,8,0,0,PI/2);for(const sx of[-1,1])m.cyl(.045,.045,h-.5,sx*(w/2+.55),(h-.5)/2,sg*(hs+.85),0x80868a,6)}
   m.box(w+1.5,.3,.3,0,h+th+.05,0,0x7a3b27,0,PI/4);
   for(const sx of[-1,1])m.add(prismG(dp,th,.5),wallC,LM.mx(sx*(w/2-.25),h,0,0,PI/2,0));
   for(const x of[-6.4,-1.6,3.6]){const z0=hs-1.5,yb=h+th*(1-z0/hs);m.box(1.7,1.7,1.7,x,yb+.62,z0-.7,0xe0cfae);gl.box(.9,1.0,.05,x,yb+.7,z0+.17,0x5d768c);m.box(1.15,1.2,.06,x,yb+.7,z0+.14,0xf5efe2);m.add(prismG(2.1,.8,1.9),0x8b4a32,LM.mx(x,yb+1.47,z0-.62,0,0,0));m.box(1.9,.08,.12,x,yb+1.47,z0+.4,0xefe6d2)}
   for(const x of[-7,5.5]){m.box(.9,2.2,.9,x,h+th*.5+.9,-hs*.45,0x9a5a44);m.box(1.15,.16,1.15,x,h+th*.5+2.05,-hs*.45,0xb0a79b)}
   const tx0=w/2-1.2,tz0=hs-1;m.box(3.4,h+6,3.4,tx0,(h+6)/2,tz0,wallC);m.box(3.7,.3,3.7,tx0,3.6,tz0,0xefe6d2);m.box(3.7,.3,3.7,tx0,h+6,tz0,0xefe6d2);
   for(const [dx,dz,ry] of[[0,1.72,0],[0,-1.72,0],[1.72,0,PI/2],[-1.72,0,PI/2]]){gl.box(.9,1.8,.06,tx0+dx,h+4.2,tz0+dz,0x1d242c,ry);m.box(1.1,2.0,.05,tx0+dx*.99,h+4.2,tz0+dz*.99,0xe8dfc8,ry)}
   m.cyl(.62,.62,.07,tx0,h+1.2,tz0+1.74,0xf2eee4,20,PI/2);m.box(.04,.42,.02,tx0,h+1.32,tz0+1.79,0x222);m.box(.3,.04,.02,tx0+.1,h+1.2,tz0+1.79,0x222);
   m.add(new T.ConeGeometry(2.7,4.2,4),0x4d5358,LM.mx(tx0,h+8.2,tz0,0,PI/4,0));m.cyl(.04,.05,1.6,tx0,h+10.9,tz0,0xd6b560,6);m.box(.9,.1,.1,tx0,h+11.2,tz0,0xd6b560);
   // entrance portico + steps
   m.box(5.2,.18,2.2,0,.09,zf+1.05,0xb8b2a4);m.box(4.5,.18,1.6,0,.27,zf+.8,0xc2bcae);for(const sx of[-1,1]){m.cyl(.17,.2,3.2,sx*1.7,1.95,zf+1.35,0xefe6d2,12);m.box(.5,.2,.5,sx*1.7,.45,zf+1.35,0xdcd3be);m.box(.5,.2,.5,sx*1.7,3.65,zf+1.35,0xdcd3be)}
   m.box(4.4,.28,1.9,0,3.8,zf+1.1,0xefe6d2);m.add(prismG(4.6,.9,2.0),0xefe6d2,LM.mx(0,3.94,zf+1.05,0,0,0));
   sideWin([[.95],[4.3]],3,1.0,1.9,0xf5efe2);hedge(-w/2+4,zf+3,8,.9);hedge(w/2-7,zf+3,6,.9);flag(-w/2-2,zf+4,[0x1f3f8a,0xf2f2f2,0xd8261a]);flag(-w/2-3.4,zf+4,[0xf2f2f2,0xf2f2f2,0xf2f2f2]);tree(-w/2-4,zf-3,1.1);tree(w/2+4.5,-1,1.2);tree(w/2+4,6,.9);lamp(w/2+2.5,zf+5.5);
   wins=fc.wins;sills(wins,zf);b.sgW=8;b.sgH=1.0;b.sgY=3.62;b.sgZ=.3;b.sgX=-6.5}
  if(kind===1){ // Lycée Saint-Denis: render + blue ribbon windows, glazed stair bay, flat roof with solar panels and HVAC
   fc=LM.fac(w,h,{px:1792,bg:'#e8e9e5',fl:[[.9,1.7],[4.4,1.7],[7.9,1.7]],cols:12,x0:-12.1,dx:2.2,ww:1.9,frame:'#1f4f8a',fw:.09,g0:'#86a8c4',g1:'#2c4258',sill:'#f4f4f0',lit:.55,skip:(r,c)=>c>=5&&c<=6,doors:[{x:0,ww:3.4,hh:2.6,t:'glass'}],
    pre:({q,sh,lines,w:W3,h:H3,e,X,Y,S,a,b,r})=>{for(const y of[.9,4.4,7.9]){q(-W3/2,y-.55,W3/2,y-.05,'#d6dde4',175,190,0);q(-W3/2,y+1.7+.05,W3/2,y+2.15,'#d6dde4',175,190,0)}
     q(-2.3,0,2.3,H3-1.4,'#34506a',130,90,120);for(let k=0;k<4;k++){const x0=-2.25+k*1.15;q(x0,.2,x0+1.05,H3-1.6,'#6a8aa4',60,16,235)}for(const y of[3.5,7.0,9.0])q(-2.3,y,2.3,y+.12,'#d6dde4',200,100,150);
     for(let k=0;k<5;k++)q(-2.3+k*1.15-.04,.2,-2.3+k*1.15+.04,H3-1.5,'#cfd6dc',200,100,150);e.fillStyle='rgba(150,118,80,.9)';for(const y of[.4,3.9,7.4])for(let k=0;k<4;k++)if(r()<.7)e.fillRect(X(-2.25+k*1.15),Y(y+3.1),1.05*S,3*S)
     lines(-W3/2,0,W3/2,.4,1.4,.4,'#9a9a95',80);q(-W3/2,0,W3/2,.45,'#9d9d98',150,230,0)}});
   m.box(w,h,dp,0,h/2,0,0xe8e9e5);m.box(w+.5,1.5,dp+.5,0,h+.75,0,0x1f4f8a);m.box(w+.8,.16,dp+.8,0,h+1.58,0,0xdfe3e6);m.box(w-.4,.2,dp-.4,0,h+.06,0,0x45474a);
   for(const y of[3.55,7.05])m.box(w,.1,.6,0,y,zf+.28,0xf0f1ee);                                    // brise-soleil bands
   // glazed bay frame + canopy
   m.box(4.9,.16,.4,0,h-1.4,zf+.2,0xdfe3e6);for(const sx of[-1,1])m.box(.3,h-1.4,.45,sx*2.3,(h-1.4)/2,zf+.22,0xdfe3e6);
   m.box(9,.3,3.4,0,3.45,zf+1.7+.1,0x34383d);m.box(9.2,.08,3.6,0,3.62,zf+1.8,0xdfe3e6);for(const sx of[-4,4])m.cyl(.08,.08,3.3,sx,1.65,zf+3.1,0x5d6168,8);gl.box(8.4,.04,3.0,0,3.32,zf+1.8,0x5d768c);
   m.box(10,.12,4,0,.06,zf+1.9,0xb8b6ae);
   // roof: solar array, HVAC, lift overrun
   for(let k=0;k<7;k++)m.box(2.6,.08,1.5,-10+k*2.9,h+1.2,-dp/2+2.2,0x1f2f4a,0,-.35);for(let k=0;k<5;k++)m.box(.1,.9,.1,-10+k*2.9,h+.7,-dp/2+2.2,0x80868a);
   for(const x of[4,8,11]){m.box(2.4,1.3,1.6,x,h+.75,-1.5,0xc8ccd0);m.cyl(.5,.5,.12,x-.3,h+1.45,-1.5,0x2a2d30,14);m.box(.7,.5,.7,x+.8,h+1.0,-1.5,0xa9adb1);m.cyl(.14,.14,2.8,x,h+.4,.9,0x9aa0a5,8,0,0,PI/2)}
   m.box(3.2,2.8,3.2,-w/2+4,h+1.5,1,0xdfe3e6);m.box(3.5,.2,3.5,-w/2+4,h+2.95,1,0x45474a);m.cyl(.04,.05,4,w/2-3,h+3.5,-3,0x9aa0a5,6);
   sideWin([[.9],[4.4],[7.9]],4,1.5,1.5,0x1f4f8a);sills(fc.wins,zf,.1);
   hedge(-w/2+6,zf+3.2,10,.9);hedge(w/2-6,zf+3.2,10,.9);flag(-w/2-2,zf+3.5,[0x1f3f8a,0xf2f2f2,0xd8261a]);flag(-w/2-3.4,zf+3.5,[0x1f4f8a,0x1f4f8a,0x1f4f8a]);tree(-w/2-5,3,1.2);tree(w/2+5,-3,1.3);tree(w/2+4,7,1);lamp(-w/2+2,zf+5.8);lamp(w/2-2,zf+5.8);
   wins=fc.wins;b.sgW=12;b.sgH=1.0;b.sgY=h+.75;b.sgZ=.28;b.sgX=0}
  if(kind===2){ // Iveco Bus plant: clad hall, glazed offices, dock doors, sawtooth roof, a city bus in the yard
   fc=LM.fac(w,h,{px:2048,bg:'#c7cbce',fl:[[4.9,1.4]],cols:12,x0:-16.5,dx:3,ww:2.5,frame:'#59626b',g0:'#7e98ac',g1:'#2c3a47',sill:'#9aa1a8',lit:.5,
    doors:[{x:-11.5,ww:9,hh:3.4,t:'store'},{x:2.2,ww:3.4,hh:3.8,t:'dock'},{x:6.6,ww:3.4,hh:3.8,t:'dock'},{x:11,ww:3.4,hh:3.8,t:'dock'},{x:15.2,ww:2.4,hh:3.8,t:'dock'}],skip:(r,c,x)=>false,
    pre:({q,lines,sh,w:W3,h:H3,r})=>{q(-W3/2,0,W3/2,3.1,'#b3b7ba',165,205,0);for(let x=-W3/2;x<W3/2;x+=2.4)q(x,0,x+.03,3.1,'#6f7377',90,220,0);for(let y=3.1;y<H3;y+=.22){q(-W3/2,y,W3/2,y+.05,'#9fa4a8',175,150,150);q(-W3/2,y+.05,W3/2,y+.1,'#d6dadc',100,110,160)}
     q(-W3/2,3.1,W3/2,3.22,'#8a8f93',200,200,0);q(-W3/2,6.55,W3/2,7.2,'#1e64b4',190,120,120);q(-W3/2,7.2,W3/2,7.26,'#f0f2f4',200,100,200);sh(-W3/2,2.6,W3/2,3.1,.1)}});
   if(QL>0){// bardage nervuré : profil trapézoïdal (pas 30 cm), joints de panneaux, coulures ; relief calculé dans le shader (pas de texture)
    const cm=new T.MeshStandardMaterial({color:0xc3c8cc,roughness:.42,metalness:.55,envMapIntensity:1.2});cm.onBeforeCompile=sh=>{
     sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vCp;varying vec3 vCt;varying float vCs,vCa;').replace('#include <begin_vertex>','#include <begin_vertex>\nvCp=position;vCs=abs(normal.y)>.5?0.:1.;vCa=abs(normal.x)>.5?1.:0.;vCt=normalize(normalMatrix*(abs(normal.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.)));');
     sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vCp;varying vec3 vCt;varying float vCs,vCa;float cA;float ch(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+vec2(1,1)),f.x),f.y);}float cU;float cR(float u){float r=fract(u/.3);return smoothstep(.0,.07,r)-smoothstep(.36,.43,r);}')
      .replace('#include <color_fragment>','#include <color_fragment>\ncU=mix(vCp.x,vCp.z,step(.5,vCa));cA=vCs*(1.-smoothstep(.05,.11,fwidth(cU)/.3));{float y=vCp.y+'+(h/2).toFixed(2)+',rb=mix(.5,cR(cU),cA),st=cn(vec2(cU*3.,y*.35))*cn(vec2(cU*.7,y*.08)),sm=1.-smoothstep(.0,.9,abs(fract(y/3.)-.5)*2.-.95);float pid=floor(cU/1.2),fy=floor(y/3.),tn=.9+.16*ch(vec2(pid,fy)),fw=max(fwidth(cU),.004),sm2=1.-smoothstep(0.,fw*1.5,min(fract(cU/1.2),1.-fract(cU/1.2))*1.2);diffuseColor.rgb*=tn*(1.-.35*sm2*vCs)*(.86+.14*rb)*(1.-.22*st*smoothstep('+h.toFixed(1)+',2.,y))*(1.-.35*(1.-smoothstep(0.,1.2,y)));}')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float e=.012,d=(cR(cU+e)-cR(cU-e))/(2.*e);normal=normalize(normal-vCt*d*.05*cA);}')
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.25*cn(vec2(cU*1.3,vCp.y*.5))-.1,.2,.9);')};cm.customProgramCacheKey=()=>'clad1';
    const hb=new T.Mesh(new T.BoxGeometry(w,h,dp),cm);hb.position.y=h/2;hb.castShadow=hb.receiveShadow=true;g.add(hb);mats.push(cm)}else m.box(w,h,dp,0,h/2,0,0xc7cbce);
   m.box(w+.3,.3,dp+.3,0,h+.15,0,0xb4b8bb);m.box(w+.3,.9,.3,0,h+.45,zf+.1,0xa9adb1);m.box(w+.4,.12,.5,0,h+.94,zf+.1,0x8f9499);
   for(const x of[2.2,6.6,11,15.2])m.box(x===15.2?3.0:4.2,.25,1.6,x,4.55,zf+.8,0x3a3d41);
   for(const x of[2.2,6.6,11,15.2])for(const sx of[-1,1])m.bar(new T.Vector3(x+sx*1.9,4.4,zf+.1),new T.Vector3(x+sx*1.9,3.7,zf+1.5),.07,0x3a3d41);
   m.box(10,.3,2.4,-11.5,3.85,zf+1.2,0x5d6168);gl.box(9.6,.05,2.2,-11.5,3.7,zf+1.2,0x5d768c);for(let k=0;k<4;k++)m.cyl(.07,.07,3.7,-15.5+k*2.7,1.85,zf+2.3,0x5d6168,8);
   m.box(w,.12,3,0,.06,zf+1.5,0xa8a69f);
   // sawtooth roof facing front glass
   const nT=5,td=dp/nT,y0=h+.3;for(let k=0;k<nT;k++){const z0=-zf+k*td,z1=z0+td;const sl2=Math.hypot(td,2.4),an=Math.atan2(2.4,td);rf.box(w,.1,sl2,0,y0+1.2+.05,(z0+z1)/2,0xffffff,0,-an,0,[w/2,sl2/2]);gl.box(w-.4,2.3,.06,0,y0+1.2,z1-.03,0x5d768c);m.box(w,.14,.14,0,y0+2.45,z1-.05,0x8f9499);m.box(w,.12,.14,0,y0+.05,z1,0x6b7075);for(let x=-w/2;x<=w/2;x+=3)m.box(.1,2.4,.12,x,y0+1.2,z1-.02,0x6b7075);for(const sx of[-1,1])m.add(rtG(td,2.4,.18),0xaeb3b6,LM.mx(sx*(w/2-.1),y0,(z0+z1)/2,0,-PI/2,0))}
   for(const x of[-12,-7,8]){m.cyl(.45,.45,1.6,x,h+1.6,-3,0x9aa0a5,12);m.cyl(.62,.5,.2,x,h+2.5,-3,0x5d6168,12)}m.cyl(.3,.3,w*.5,0,h+3.3,-dp/2+1.5,0x9aa0a5,10,0,0,PI/2);m.box(3,1.6,2,-w/2+6,h+1.8,3,0xc8ccd0);m.cyl(.35,.35,4.5,w/2-4,h+2.3,-4,0x8a8f93,12);
   // yard: bus, bollards
   // city bus (low-floor, 12 m): glossy painted shell, flush dark glazing with black pillars, raked windscreen, glazed doors,
   // wheel arches with tyres and polished rims, LED lamps, roof HVAC pod, mirrors on stalks, blue livery band
   const bus=(ox,oz,ry)=>{const G=new T.Group();G.position.set(ox,0,oz);G.rotation.y=ry;g.add(G);
    const paint=new T.MeshPhysicalMaterial({color:0xf3f4f2,roughness:.28,metalness:.05,clearcoat:.9,clearcoatRoughness:.12,envMapIntensity:1.1}),
     blue=new T.MeshPhysicalMaterial({color:0x1e5fb0,roughness:.3,clearcoat:.9,clearcoatRoughness:.12}),dark=new T.MeshStandardMaterial({color:0x1c1f22,roughness:.6,metalness:.2}),
     glz=new T.MeshPhysicalMaterial({color:0x141c24,roughness:.04,metalness:.35,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2}),rub=new T.MeshStandardMaterial({color:0x141414,roughness:.92}),
     rim=new T.MeshStandardMaterial({color:0xc9ccd0,roughness:.22,metalness:.95}),led=new T.MeshStandardMaterial({color:0xffffff,emissive:0xfff4e0,emissiveIntensity:.6,roughness:.1}),
     red=new T.MeshStandardMaterial({color:0x7a0808,emissive:0xff1a10,emissiveIntensity:.4,roughness:.2});
    const add=(geo,mt,x,y,z,rx=0,ryy=0,rz=0)=>{const o=new T.Mesh(geo,mt);o.position.set(x,y,z);o.rotation.set(rx,ryy,rz);o.castShadow=o.receiveShadow=true;G.add(o);return o};
    const L2=12,H2=3.05,Wd=2.5,R=.35;const pr=new T.Shape();pr.moveTo(-L2/2+R,.3);pr.lineTo(L2/2-.25,.3);pr.quadraticCurveTo(L2/2,.3,L2/2,.6);pr.lineTo(L2/2+.05,2.5);pr.quadraticCurveTo(L2/2,H2,L2/2-.55,H2);
    pr.lineTo(-L2/2+.4,H2);pr.quadraticCurveTo(-L2/2,H2,-L2/2,H2-.4);pr.lineTo(-L2/2,.3+R);pr.quadraticCurveTo(-L2/2,.3,-L2/2+R,.3);
    // wheel arches cut out of the side profile
    for(const wx of[-3.3,3.6]){const hp=new T.Path();hp.absarc(wx,.62,.62,0,PI,false);pr.holes.push(hp)}
    const bg=new T.ExtrudeGeometry(pr,{depth:Wd-.2,bevelEnabled:true,bevelThickness:.1,bevelSize:.1,bevelSegments:4,curveSegments:16});bg.translate(0,0,-(Wd-.2)/2);add(bg,paint,0,0,0);
    // arch liners (dark half tubes) and tyres with rims and hub
    for(const wx of[-3.3,3.6])for(const sz of[-1,1]){add(new T.CylinderGeometry(.64,.64,.5,24,1,true,PI/2,PI),dark,wx,.62,sz*.98,PI/2,0,0).material.side=T.DoubleSide;
     add(new T.CylinderGeometry(.5,.5,.32,28).rotateX(PI/2),rub,wx,.5,sz*1.0);add(new T.CylinderGeometry(.31,.31,.34,20).rotateX(PI/2),rim,wx,.5,sz*1.0);add(new T.CylinderGeometry(.1,.1,.36,12).rotateX(PI/2),dark,wx,.5,sz*1.0)}
    // skirt + livery band
    for(const sz of[-1,1]){add(new T.PlaneGeometry(L2-.4,.28),dark,0,.48,sz*(Wd/2+.002),0,sz<0?PI:0,0);add(new T.PlaneGeometry(L2-.5,.16),blue,-.1,1.12,sz*(Wd/2+.003),0,sz<0?PI:0,0);
     // flush side glazing band and black pillars
     add(new T.PlaneGeometry(10.6,1.18),glz,-.35,2.15,sz*(Wd/2+.004),0,sz<0?PI:0,0);for(let k=0;k<8;k++)add(new T.PlaneGeometry(.09,1.2),dark,-5.5+k*1.48,2.15,sz*(Wd/2+.006),0,sz<0?PI:0,0)}
    // doors on the kerb side (+z): full height glass leaves with black frames
    for(const dx of[4.7,.4]){add(new T.PlaneGeometry(1.25,2.45),glz,dx,1.55,Wd/2+.008);add(new T.PlaneGeometry(.05,2.45),dark,dx,1.55,Wd/2+.01);for(const e of[-.62,.62])add(new T.PlaneGeometry(.05,2.45),dark,dx+e,1.55,Wd/2+.01)}
    // raked windscreen, destination display, rear window, lamps, mirrors, roof pod
    add(new T.PlaneGeometry(Wd-.1,2.0),glz,L2/2+.1,1.75,0,0,PI/2,0).rotation.set(0,PI/2,-.04);
    {const dsp=tex(512,64,(x,W2,H2)=>{x.fillStyle='#0b0b0b';x.fillRect(0,0,W2,H2);x.fillStyle='#ffb020';x.font='700 40px "Saira Condensed",sans-serif';x.textBaseline='middle';x.fillText('12  ANNONAY · GARE',16,34)});
     add(new T.PlaneGeometry(1.8,.24),new T.MeshStandardMaterial({map:dsp,emissive:0xffffff,emissiveMap:dsp,emissiveIntensity:.8}),L2/2+.13,2.88,0,0,PI/2,0)}
    add(new T.PlaneGeometry(Wd-.5,.9),glz,-L2/2-.11,2.35,0,0,-PI/2,0);
    for(const sz of[-1,1]){add(new T.BoxGeometry(.06,.14,.42),led,L2/2+.1,.85,sz*.82);add(new T.BoxGeometry(.06,.3,.16),red,-L2/2-.1,1.0,sz*1.0);
     const ma=add(new T.CylinderGeometry(.025,.025,.7,6),dark,L2/2+.1,2.65,sz*1.35,PI/2-.3*sz,0,0);add(new T.BoxGeometry(.12,.42,.22),dark,L2/2+.18,2.35,sz*1.62)}
    {const pd=new T.BoxGeometry(3.6,.32,1.7,1,1,1);add(pd,paint,-1,H2+.18,0);add(new T.BoxGeometry(3.4,.04,1.5),dark,-1,H2+.35,0)}
    mergeStatic(T,mergeGeometries,G)};
   bus(-w/2+9,zf+5.6,.05);
   for(let k=0;k<6;k++)m.cyl(.1,.1,.8,-w/2+2+k*1.4,.4,zf+3.2,0xe0b020,8);hedge(w/2-3,zf+3.8,8,.8);tree(-w/2-4,zf-2,1.2);tree(w/2+4,0,1.3);tree(w/2+4.5,7,1);lamp(0,zf+5.5);lamp(14,zf+5.5);lamp(-14,zf+5.5);
   wins=fc.wins;sills(wins,zf,.1);roofM=roofZ;b.sgW=14;b.sgH=2.1;b.sgY=8.5;b.sgZ=.12;b.sgX=0}
  if(kind===3){ // IRUP: glass curtain-wall block with fins, brise-soleil, red stair tower
   fc=LM.fac(w,h,{px:1792,bg:'#222831',fl:[[.5,2.8],[3.9,2.6],[7.1,2.6],[10.3,2.2]],cols:8,x0:-8.4,dx:2.4,ww:2.28,frame:'#c9ced4',fw:.06,g0:'#9cb8d2',g1:'#2a3d52',g2:'#17212e',sill:'#c9ced4',lit:.55,skip:(r,c)=>r===0&&(c===3||c===4),doors:[{x:0,ww:3.2,hh:2.6,t:'glass'}],
    pre:({q,lines,w:W3,h:H3})=>{for(const y of[3.3,6.5,9.7,12.5])q(-W3/2,y,W3/2,y+.6,'#2c3238',150,120,170);q(-W3/2,0,W3/2,.5,'#3a3f45',150,150,100);for(let x=-W3/2;x<W3/2;x+=2.4)q(x,0,x+.07,H3,'#c9ced4',200,100,160)}});
   m.box(w,h,dp,0,h/2,0,0x222831);for(let k=0;k<=8;k++)m.box(.1,h,.34,-9.6+k*2.4,h/2,zf+.18,0xc3c8ce);for(const y of[3.45,6.7,9.9,12.55])m.box(w,.08,.62,0,y,zf+.3,0xdfe3e6);
   m.box(w+.4,1.6,dp+.4,0,h+.8,0,0x9da3a9);m.box(w-.6,.1,dp-.6,0,h+.05,0,0x3d3f42);
   const rx=w/2-2;m.box(1.5,h+1.8,1.8,rx,(h+1.8)/2,zf+.8,0xc7261a);m.box(.1,h+1.8,.2,rx-.8,(h+1.8)/2,zf+1.7,0x7a1810);
   m.box(6.6,.26,3.4,0,3.0,zf+1.9,0x34383d);for(const sx of[-3,3])m.cyl(.09,.09,2.9,sx,1.5,zf+3.3,0xaab0b6,10);gl.box(6.2,.04,3.0,0,2.86,zf+1.9,0x5d768c);m.box(7.4,.12,4,0,.06,zf+2,0xb0aea6);
   gl.box(w*.5,2.6,dp*.5,0,h+.9+1.3,-1.5,0x2a3a4a);m.box(w*.5+.3,.2,dp*.5+.3,0,h+.9+2.7,-1.5,0xdfe3e6);for(let k=0;k<9;k++)m.box(w*.5,.09,.05,0,h+1.0+k*.28,dp/2-4.2,0x9da3a9);
   for(let k=0;k<6;k++)m.box(2.2,.07,1.4,-7+k*2.6,h+1.6,dp/2-1.6,0x1f2f4a,0,-.4);for(const x of[-6,5]){m.box(2.2,1.2,1.5,x,h+1.5,-dp/2+2,0xc8ccd0);m.cyl(.45,.45,.1,x,h+2.15,-dp/2+2,0x2a2d30,14)}m.cyl(.04,.05,5,-w/2+2,h+3.4,2,0x9aa0a5,6);
   sideWin([[.5],[3.9],[7.1],[10.3]],3,1.6,1.8,0x9da3a9);
   hedge(-w/2+3,zf+3,5,.8);tree(-w/2-4,2,1.2);tree(w/2+4,-4,1.3);tree(w/2+4,5,1);lamp(-6,zf+5.8);lamp(7,zf+5.8);
   wins=fc.wins;b.sgW=12;b.sgH=1.4;b.sgY=h+.8;b.sgZ=.4;b.sgX=-2}
  // ---- facade plane (PBR: ORM packed), build merged meshes
  const fM=new T.MeshStandardMaterial({map:fc.map,roughnessMap:fc.orm,metalnessMap:fc.orm,bumpMap:fc.orm,bumpScale:1.6,roughness:1,metalness:1,emissive:0xffffff,emissiveMap:fc.em,emissiveIntensity:0,envMapIntensity:1.25});mats.push(fM);if(QL>0){fM.onBeforeCompile=sh=>{sh.uniforms.cwT=LM.cwT;sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D cwT;').replace('#include <map_fragment>','#include <map_fragment>\n{vec4 cq=texture2D(cwT,vMapUv*vec2('+(w/5).toFixed(3)+','+(h/5).toFixed(3)+'));float lw=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb*=mix(1.,(.45+1.1*cq.z)*.82,smoothstep(.45,.75,lw));}');};fM.customProgramCacheKey=()=>'facCw'}
  const fp=new T.Mesh(new T.PlaneGeometry(w,h),fM);fp.position.set(0,h/2,zf+.012);fp.receiveShadow=true;g.add(fp);
  // real wall thickness: the facade is rebuilt as a solid skin standing 22 cm proud, with openings for every window; the painted
  // window (frame, glass, night light) stays on the back plane, so each opening reads as a deep recess with lit reveals and a stone sill
  if(QL>0){const D=.22,sh2=new T.Shape([V(-w/2,0),V(w/2,0),V(w/2,h),V(-w/2,h)].map(p=>new T.Vector2(p.x,p.y)));
   for(const wn of fc.wins){const x0=wn.x-wn.ww/2-.02,x1=wn.x+wn.ww/2+.02,y0=wn.y-.01,y1=wn.y+wn.hh+.02;sh2.holes.push(new T.Path([new T.Vector2(x0,y0),new T.Vector2(x0,y1),new T.Vector2(x1,y1),new T.Vector2(x1,y0)]))}
   const wg=new T.ShapeGeometry(sh2),wp=wg.attributes.position,wu=new Float32Array(wp.count*2);for(let k=0;k<wp.count;k++){wu[k*2]=(wp.getX(k)+w/2)/w;wu[k*2+1]=wp.getY(k)/h}wg.setAttribute('uv',new T.BufferAttribute(wu,2));wg.computeVertexNormals();
   const wm=new T.Mesh(wg,fM);wm.position.set(0,0,zf+.012+D);wm.receiveShadow=wm.castShadow=true;g.add(wm);
   const bgc=new T.Color(fc.bg||'#cccccc').multiplyScalar(.82).getHex(),slc=new T.Color(fc.sill||'#d8d2c6').getHex(),frc=new T.Color(fc.frame||'#ffffff').getHex();
   const fzz=zf+.012+D/2;
   // side and top returns so the thicker skin closes against the building box
   m.box(D,h,.0+D,-w/2+D/2-.0,h/2,fzz,bgc);m.box(D,h,D,w/2-D/2,h/2,fzz,bgc);m.box(w,.12,D,0,h-.06,fzz,bgc);
   for(const wn of fc.wins){const x0=wn.x-wn.ww/2-.02,x1=wn.x+wn.ww/2+.02,y0=wn.y-.01,y1=wn.y+wn.hh+.02,cw=x1-x0,ch=y1-y0;
    m.box(.03,ch,D,x0+.015,y0+ch/2,fzz,bgc);m.box(.03,ch,D,x1-.015,y0+ch/2,fzz,bgc);m.box(cw,.03,D,wn.x,y1-.015,fzz,new T.Color(bgc).multiplyScalar(.7).getHex());   // reveals (head darker: shade)
    m.box(cw+.16,.07,D+.1,wn.x,y0-.035,fzz+.05,slc);                                                       // projecting sill with drip
    m.box(cw-.04,.05,.05,wn.x,y0+.025,zf+.04,frc)}                                                          // bottom rail of the real frame
   // plinth band and a stepped cornice along the front
   m.box(w+.06,.62,D+.06,0,.31,fzz+.03,new T.Color(bgc).multiplyScalar(.62).getHex());m.box(w+.3,.2,D+.34,0,h-.1,fzz+.17,slc);m.box(w+.18,.1,D+.2,0,h-.25,fzz+.1,slc);
   // real glazing: reflective panes in every opening (semi-transparent so the painted interior and the night lights show through)
   {if(!LM.paneM)LM.paneM=new T.MeshPhysicalMaterial({color:0x3e4e5c,metalness:.1,roughness:.03,transparent:true,opacity:.42,envMapIntensity:2.2,clearcoat:1,clearcoatRoughness:.02,depthWrite:false});
    const pg=[];for(const wn of fc.wins){const q=new T.PlaneGeometry(wn.ww-.04,wn.hh-.04);q.translate(wn.x,wn.y+wn.hh/2,zf+.07);pg.push(q)}
    if(pg.length){const pm=new T.Mesh(mergeGeometries(pg),LM.paneM);pm.renderOrder=2;g.add(pm)}}
   b.sgZ=(b.sgZ||0)+D}
  m.build(archM,g);if(BRD.length)S.add(broadImp(BRD));if(LV.length){const lm=new T.Mesh(mergeGeometries(LV),LEAF.m);lm.customDepthMaterial=LEAF.d;lm.castShadow=lm.receiveShadow=true;g.add(lm)}rf.build(roofM,g);gl.build(glassM,g,false);
  // ---- name sign: backing box + letters printed with bump relief + night glow
  const sgW=b.sgW,sgH=b.sgH,st=sign(kind===2?'IVECO BUS':b.t.toUpperCase(),kind===3?'Saint-Étienne':null,sgW,sgH,kind===2?'#1e64b4':kind===3?'#d8261a':'#16161a','#ffffff');
  const sM2=new T.MeshStandardMaterial({map:st,bumpMap:st,bumpScale:1.6,emissive:0xffffff,emissiveMap:st,emissiveIntensity:0,roughness:.42,metalness:.1,envMapIntensity:1,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});mats.push(sM2);
  {const sm=LM.mg();sm.box(sgW+.3,sgH+.3,.2,0,0,0,0x2b2e33);for(const sx of[-1,1])sm.box(.1,.1,.35,sx*sgW*.4,sgH*.25,-.1,0x4a4e53);const sb=sm.build(archM,g);sb.position.set(b.sgX,b.sgY,zf+b.sgZ-.02);const sp=new T.Mesh(new T.PlaneGeometry(sgW,sgH),sM2);sp.position.set(b.sgX,b.sgY,zf+b.sgZ+.09);g.add(sp);
   const sl=LM.mg();for(const sx of[-.4,0,.4])sl.box(.14,.14,.55,sx*sgW,sgH/2+.28,.12,0x4a4e53);const sb2=sl.build(archM,g,false);sb2.position.set(b.sgX,b.sgY,zf+b.sgZ+.1)}
  // ---- year totem near the road: steel posts, framed double-sided print
  const tt=new T.Group(),tp=SP[i].clone().addScaledVector(SD[i],b.sd*(W+5));tt.position.copy(tp);tt.position.y=SP[i].y;const back=SP[Math.max(0,i-30)].clone().addScaledVector(SD[i],b.sd*1.5);back.y=tt.position.y;tt.lookAt(back);S.add(tt);
  const yt=tex(512,256,(x,W2,H2)=>{x.fillStyle='#16161a';x.fillRect(0,0,W2,H2);x.fillStyle='#d8261a';x.fillRect(0,0,14,H2);x.fillStyle='#ff3b1f';x.font='800 104px "Saira Condensed",sans-serif';x.textBaseline='middle';x.fillText(b.y,40,82);x.fillStyle='#f4f0e8';x.font='700 54px Saira,sans-serif';x.fillText(b.t,40,170);x.globalAlpha=.6;x.font='500 34px Saira,sans-serif';x.fillText(b.c+' · clique pour entrer',40,222)});
  const yM=new T.MeshStandardMaterial({map:yt,emissive:0xffffff,emissiveMap:yt,emissiveIntensity:.15,roughness:.4,envMapIntensity:.9});mats.push(yM);
  {const tm=LM.mg();tm.box(1.0,.5,.7,0,.2,-.15,0x8d8b86);for(const sx of[-1.5,1.5]){tm.cyl(.09,.09,3.9,sx,2.1,-.12,0x33373c,10);tm.box(.34,.04,.34,sx,.46,-.12,0x55595e);for(const [bx2,bz2] of[[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]])tm.cyl(.018,.018,.06,sx+bx2,.5,-.12+bz2,0xb0b4b8,6)}
   tm.box(4.3,.12,.3,0,2.28,-.1,0x2b2e33);tm.box(4.3,.12,.3,0,4.5,-.1,0x2b2e33);for(const sx of[-1,1])tm.box(.12,2.34,.3,sx*2.1,3.4,-.1,0x2b2e33);
   const tb=tm.build(archM,tt);const pf=new T.PlaneGeometry(4,2.1),pb=pf.clone().rotateY(PI);pf.translate(0,0,.04);pb.translate(0,0,-.24);const tg2=mergeGeometries([pf,pb]);const tpm=new T.Mesh(tg2,yM);tpm.position.y=3.4;tpm.castShadow=false;tt.add(tpm);tb.userData.b=bi;tpm.userData.b=bi;PICK.push(tb,tpm)}
  LH.build(lampM,g,false);
  g.traverse(o=>{if(o.isMesh){o.userData.b=bi;PICK.push(o)}});
  b.g=g;b.mats=mats;b.tt=tt;
  FACE2D.push({g,i,lat:BOFF,p0:g.position.clone(),q0:g.quaternion.clone(),sc:.62,dy:0,sd:b.sd},{g:tt,i,lat:W+5,p0:tt.position.clone(),q0:tt.quaternion.clone(),qt:tt.quaternion.clone(),sc:.8,dy:0,sd:b.sd})});
 }

/* skills: hot-air balloons, one per family, each towing a printed skill board */
const BALU=[.212,.234,.256,.278],BLAT=W+15,PITU=.858,PITLAT=W+14;
BALU.forEach(u=>{const i=at(u);for(const sd of[-1,1]){const p=SP[i].clone().addScaledVector(SD[i],sd*BLAT);EX.push({x:p.x,z:p.z,r:7,y:SP[i].y,flat:false})}});
{const i=at(PITU);for(const sd of[-1,1]){const p=SP[i].clone().addScaledVector(SD[i],sd*PITLAT);EX.push({x:p.x,z:p.z,r:23,y:SP[i].y,flat:true})}}
const BAL=[];
/* bp_: shared helpers for balloons + pit lane (canvas textures, normal maps, merged geometry accumulators) */
const bpQ=new T.Quaternion(),bpM4=new T.Matrix4(),bpP=new T.Vector3(),bpSc=new T.Vector3(),bpD=new T.Vector3();
let bpSeed=11;const bpR=()=>(bpSeed=(bpSeed*16807)%2147483647)/2147483647;
function bpCv(w,h,f,hm){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h,hm);return c}
function bpTx(c,srgb,rx,ry){const t=new T.CanvasTexture(QL===0&&Math.max(c.width,c.height)>1400?half(c):c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;t.wrapS=t.wrapT=T.RepeatWrapping;if(rx)t.repeat.set(rx,ry||rx);return t}
function bpNrm(cv,str,rx,ry){const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data,o=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d'),im=x.createImageData(w,h),q=im.data,H=(i,j)=>d[(((j+h)%h)*w+((i+w)%w))*4]/255;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=(H(i+1,j)-H(i-1,j))*str,dy=(H(i,j+1)-H(i,j-1))*str,l=1/Math.hypot(dx,dy,1),k=(j*w+i)*4;q[k]=(-dx*l*.5+.5)*255;q[k+1]=(dy*l*.5+.5)*255;q[k+2]=(l*.5+.5)*255;q[k+3]=255}
 x.putImageData(im,0,0);return bpTx(o,false,rx,ry)}
function bpAcc(){const L=[];
 const put=(geo,m,col,tile)=>{geo.applyMatrix4(m);const p=geo.attributes.position,n=geo.attributes.normal,u=geo.attributes.uv;
  if(col!=null){const c=new T.Color(col),a=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}geo.setAttribute('color',new T.BufferAttribute(a,3))}
  if(tile)for(let i=0;i<p.count;i++){const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i));let a,b;if(nx>=ny&&nx>=nz){a=p.getZ(i);b=p.getY(i)}else if(ny>=nz){a=p.getX(i);b=p.getZ(i)}else{a=p.getX(i);b=p.getY(i)}u.setXY(i,a/tile,b/tile)}
  L.push(geo)};
 return{L,put,
  box(w,h,d,x,y,z,col,tile){put(new T.BoxGeometry(w,h,d),bpM4.makeTranslation(x,y,z),col,tile)},
  sph(rx,ry,rz,x,y,z,col,sg){put(new T.SphereGeometry(1,sg||14,10),bpM4.compose(bpP.set(x,y,z),bpQ.identity(),bpSc.set(rx,ry,rz)),col)},
  cyl(a,b,r,col,seg){bpD.subVectors(b,a);const len=bpD.length();bpQ.setFromUnitVectors(UP,bpD.normalize());put(new T.CylinderGeometry(r,r,1,seg||7,1),bpM4.compose(bpP.copy(a).add(b).multiplyScalar(.5),bpQ,bpSc.set(1,len,1)),col)},
  mesh(mat,cast,rec){if(!L.length)return null;const m=new T.Mesh(mergeGeometries(L),mat);m.castShadow=!!cast;m.receiveShadow=rec!==false;return m}}}
/* wicker: over/under basket weave (hm=1 → height map) */
function bpWeave(x,w,h,hm){const cw=32,ch=16;x.fillStyle=hm?'#000':'#24160a';x.fillRect(0,0,w,h);
 for(let r=0;r<h/ch;r++)for(let c=0;c<w/cw;c++){const over=(c+r)%2===0,sh=.78+.22*bpR(),px=c*cw,py=r*ch;
  const col=(k)=>{if(hm)return`rgb(${k*(over?255:190)|0},${k*(over?255:190)|0},${k*(over?255:190)|0})`;const f=k*sh;return`rgb(${178*f|0},${126*f|0},${70*f|0})`};
  if(over){const gr=x.createLinearGradient(0,py,0,py+ch);gr.addColorStop(0,col(.35));gr.addColorStop(.5,col(1));gr.addColorStop(1,col(.3));x.fillStyle=gr;x.fillRect(px,py,cw,ch-1)}
  else{const gr=x.createLinearGradient(px,0,px+cw,0);gr.addColorStop(0,col(.3));gr.addColorStop(.5,col(.95));gr.addColorStop(1,col(.3));x.fillStyle=gr;x.fillRect(px+3,py-1,cw-6,ch+1)}}}
function bpBasket(){const g=new T.BoxGeometry(1.4,1.1,1.4,22,6,22),p=g.attributes.position,n=g.attributes.normal,IN=.56,RC=.14;
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const qx=Math.max(-IN,Math.min(IN,x)),qz=Math.max(-IN,Math.min(IN,z)),dx=x-qx,dz=z-qz,l=Math.hypot(dx,dz)||1;
  if(Math.abs(n.getY(i))<.5){x=qx+dx/l*RC;z=qz+dz/l*RC;n.setXYZ(i,dx/l,0,dz/l)}else{const s=Math.hypot(dx,dz);if(s>0){x=qx+dx/s*Math.min(s,RC);z=qz+dz/s*Math.min(s,RC)}}
  const sc=.9+.1*((y+.55)/1.1);p.setXYZ(i,x*sc,y,z*sc)}
 return g}
function bpRim(hw,rc,y){const P=[];[[1,1,0],[-1,1,.25],[-1,-1,.5],[1,-1,.75]].forEach(([sx,sz,a0])=>{for(let k=0;k<=4;k++){const a=(a0+k/16)*PI*2;P.push(new T.Vector3(sx*(hw-rc)+rc*Math.cos(a),y,sz*(hw-rc)+rc*Math.sin(a)))}});return new T.CatmullRomCurve3(P,true,'centripetal')}
function bpEnv(SG){const M=24*SG,R=MOB?32:QL===2?78:46,pts=[[1,-.8],[1,-.4],[1.06,0],[1.5,1.1],[2.7,2.7],[4,4.5],[4.85,6.3],[5.2,8],[5.1,9.5],[4.6,10.9],[3.7,12.1],[2.4,13],[1.2,13.4],[0,13.55]].map(([r,y])=>new T.Vector2(r,y)),sp=new T.SplineCurve(pts).getSpacedPoints(R);
 const pos=new Float32Array((R+1)*(M+1)*3),uv=new Float32Array((R+1)*(M+1)*2),idx=[];
 const HS=[.06,.17,.27,.5,.62,.74,.85].map(f=>f*14.35-.8);for(let a=0;a<=R;a++){const rr=Math.max(0,sp[a].x),y=sp[a].y,amp=(QL>0?.075:.05)*Math.min(1,rr/2.5);let hb=0;if(QL>0){let dm=9;for(const hy of HS)dm=Math.min(dm,Math.abs(y-hy));hb=-.016*Math.exp(-dm*dm/.08)*Math.min(1,rr/2)}for(let j=0;j<=M;j++){const th=j/M*PI*2,f=(j%SG)/SG,wr=QL>0&&y<2.4?.028*(1-Math.max(0,y+.8)/3.2)*Math.sin(th*72+y*3.)*Math.sin(th*17.+1.3):0,bl=1+amp*Math.sin(PI*f)+hb+wr,k=a*(M+1)+j;pos[k*3]=rr*bl*Math.sin(th);pos[k*3+1]=y;pos[k*3+2]=rr*bl*Math.cos(th);uv[k*2]=j/M;uv[k*2+1]=(y+.8)/14.35}}
 for(let a=0;a<R;a++)for(let j=0;j<M;j++){const A=a*(M+1)+j,B=A+1,C=A+M+1,D=C+1;idx.push(A,B,C,B,D,C)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 let nm=g.attributes.normal,e=Math.floor(R*.5)*(M+1)+3;if(nm.getX(e)*pos[e*3]+nm.getZ(e)*pos[e*3+2]<0){idx.reverse();g.setIndex(idx);g.computeVertexNormals();nm=g.attributes.normal}
 for(let a=0;a<=R;a++){const k0=a*(M+1),k1=k0+M,x=nm.getX(k0)+nm.getX(k1),y=nm.getY(k0)+nm.getY(k1),z=nm.getZ(k0)+nm.getZ(k1),l=Math.hypot(x,y,z)||1;nm.setXYZ(k0,x/l,y/l,z/l);nm.setXYZ(k1,x/l,y/l,z/l)}
 for(let j=0;j<=M;j++)nm.setXYZ(R*(M+1)+j,0,1,0);
 return g}
const bpEnvN=(()=>{let t=null;return()=>t||(t=(()=>{const w=MOB?768:1536,h=w/2,gw=w/24,c=bpCv(w,h,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);
  for(let i=0;i<h;i+=5){x.fillStyle=i%10?'rgba(255,255,255,.07)':'rgba(0,0,0,.09)';x.fillRect(0,i,w,2)}for(let i=0;i<w;i+=5){x.fillStyle=i%10?'rgba(255,255,255,.06)':'rgba(0,0,0,.08)';x.fillRect(i,0,2,h)}
  for(let k=0;k<=24;k++){const gr=x.createLinearGradient(k*gw-5,0,k*gw+5,0);gr.addColorStop(0,'rgba(128,128,128,0)');gr.addColorStop(.5,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(128,128,128,0)');x.fillStyle=gr;x.fillRect(k*gw-5,0,10,h)}
  for(const f of[.06,.17,.27,.5,.62,.74,.85]){const gr=x.createLinearGradient(0,f*h-4,0,f*h+4);gr.addColorStop(0,'rgba(128,128,128,0)');gr.addColorStop(.5,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(128,128,128,0)');x.fillStyle=gr;x.fillRect(0,f*h-4,w,8)}});return bpNrm(c,1.1)})())})();
function bpEnvTex(c1,c2,name){const w=MOB?1024:2048,h=w/2,n=24,gw=w/n;return bpTx(bpCv(w,h,(x,w,h)=>{
  for(let k=0;k<n;k++){x.fillStyle=k%2?c1:c2;x.fillRect(k*gw,0,gw+1,h);const gr=x.createLinearGradient(k*gw,0,(k+1)*gw,0);gr.addColorStop(0,'rgba(0,0,0,.3)');gr.addColorStop(.2,'rgba(0,0,0,0)');gr.addColorStop(.5,'rgba(255,255,255,.08)');gr.addColorStop(.8,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=gr;x.fillRect(k*gw,0,gw+1,h)}
  const gv=x.createLinearGradient(0,0,0,h);gv.addColorStop(0,'rgba(0,0,0,.28)');gv.addColorStop(.4,'rgba(0,0,0,0)');gv.addColorStop(.9,'rgba(255,255,255,.1)');x.fillStyle=gv;x.fillRect(0,0,w,h);
  x.fillStyle='rgba(18,18,22,.93)';x.fillRect(0,h*.33,w,h*.15);x.fillStyle='#f4f0e8';x.textAlign='center';x.textBaseline='middle';let fz=h*.11;x.font=`800 ${fz}px "Saira Condensed",sans-serif`;const tw=x.measureText(name.toUpperCase()).width;if(tw>w/3*.8){fz=fz*w/3*.8/tw;x.font=`800 ${fz}px "Saira Condensed",sans-serif`}for(let k=0;k<3;k++)x.fillText(name.toUpperCase(),w*(k+.5)/3,h*.405);
  x.fillStyle='rgba(235,230,214,.92)';for(let k=0;k<=n;k++){x.fillRect(k*gw-2.5,0,5,h);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(k*gw+2.5,0,1.5,h);x.fillStyle='rgba(235,230,214,.92)'}
  for(const f of[.06,.17,.27,.5,.62,.74,.85])x.fillRect(0,f*h-2.5,w,5);
  x.fillStyle='#232327';x.fillRect(0,h*.944,w,h*.06);x.fillStyle=c1;x.fillRect(0,h*.938,w,h*.008);x.fillStyle='#1c1c20';x.fillRect(0,0,w,h*.035);x.fillStyle=c1;x.fillRect(0,h*.035,w,h*.006)}),true)}
function balloons(){const gs=[...document.querySelectorAll('#p-comp .grp')],GC=[['#d8261a','#f4f0e8'],['#f0a323','#1d1d22'],['#178066','#f4f0e8'],['#2a64c8','#f4f0e8']],SG=MOB?2:4;
 bpSeed=11;
 const steel=new T.MeshStandardMaterial({color:0xcfd2d6,metalness:.95,roughness:.3,envMapIntensity:1.3}),rope=new T.MeshStandardMaterial({color:0x2a2520,roughness:.85});
 const wvT=bpTx(bpCv(512,512,bpWeave,0),true,3,2),wvN=bpNrm(bpCv(512,512,bpWeave,1),2.4,3,2),wickM=new T.MeshStandardMaterial({map:wvT,normalMap:wvN,normalScale:new T.Vector2(1.1,1.1),roughness:.88});
 const lt=bpTx(bpCv(256,64,(x,w,h)=>{x.fillStyle='#5b3620';x.fillRect(0,0,w,h);for(let i=0;i<2500;i++){const v=40+bpR()*40|0;x.fillStyle=`rgba(${v+50},${v+20},${v},.25)`;x.fillRect(bpR()*w,bpR()*h,2,2)}x.fillStyle='#d9c8a4';for(let i=0;i<w;i+=16)x.fillRect(i+2,h/2-1,9,3)}),true,18,1),leatherM=new T.MeshStandardMaterial({map:lt,roughness:.5,envMapIntensity:.8});
 const envG=bpEnv(SG),envN=bpEnvN();
 const prA=Math.hypot;
 gs.forEach((q,gi)=>{const name=q.querySelector('h3').textContent,sk=q.querySelector('.chips').dataset.c.split(','),[c1,c2]=GC[gi],u=BALU[gi],i=at(u),sd=gi%2?1:-1;
  const g=new T.Group();g.position.copy(SP[i]).addScaledVector(SD[i],sd*BLAT);const back=SP[Math.max(0,i-40)].clone().addScaledVector(SD[i],sd*4);back.y=g.position.y;g.lookAt(back);S.add(g);const fl=new T.Group();g.add(fl);
  const et=bpEnvTex(c1,c2,name);
  const em=new (QL>0?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({map:et,normalMap:envN,normalScale:new T.Vector2(.55,.55),roughness:.62,side:T.DoubleSide,emissive:0xffb070,emissiveMap:et,emissiveIntensity:0,envMapIntensity:.8});if(QL>0){em.sheen=.6;em.sheenRoughness=.45;em.sheenColor=new T.Color(1,1,1);em.clearcoat=.12;em.clearcoatRoughness=.35}
  em.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance*=2.4*mix(1.9,.22,smoothstep(0.,1.,vMapUv.y));');if(QL>0)sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n#if NUM_DIR_LIGHTS>0\n{vec3 vv=normalize(vViewPosition);float tr=pow(max(dot(-vv,directionalLights[0].direction),0.),4.);totalEmissiveRadiance+=diffuseColor.rgb*directionalLights[0].color*(tr*.55+.06);}\n#endif')};em.customProgramCacheKey=()=>'env'+QL;
  const env=new T.Mesh(envG,em);env.castShadow=true;fl.add(env);
  // basket: woven wicker body, leather-padded rims
  const bk=new T.Mesh(bpBasket(),wickM);bk.position.y=-2.6;bk.castShadow=true;fl.add(bk);
  const lg=[new T.TubeGeometry(bpRim(.72,.2,-2.05),72,.075,8,true),new T.TubeGeometry(bpRim(.66,.2,-3.12),56,.05,6,true)],lm=new T.Mesh(mergeGeometries(lg),leatherM);lm.castShadow=true;fl.add(lm);
  // steel: uprights, burner frame, tanks, burners + coils, rods, mouth ring
  const st=bpAcc(),rp=bpAcc(),V3=(x,y,z)=>new T.Vector3(x,y,z),FY=-1.05;
  for(const sx of[-1,1])for(const sz of[-1,1]){st.cyl(V3(sx*.66,-2.05,sz*.66),V3(sx*.66,FY,sz*.66),.035,null,7);st.cyl(V3(sx*.66,FY,sz*.66),V3(sx*.707,-.8,sz*.707),.016,null,5)}
  for(const sx of[-1,1]){st.cyl(V3(sx*.66,FY,-.66),V3(sx*.66,FY,.66),.03,null,6);st.cyl(V3(-.66,FY,sx*.66),V3(.66,FY,sx*.66),.03,null,6)}
  st.cyl(V3(-.66,FY,0),V3(.66,FY,0),.03,null,6);
  st.put(new T.TorusGeometry(1.0,.028,6,40).rotateX(PI/2),bpM4.makeTranslation(0,-.8,0));
  for(const sx of[-1,1]){st.put(new T.CapsuleGeometry(.17,.5,3,12),bpM4.makeTranslation(sx*.33,-2.25,0));st.cyl(V3(sx*.33,-1.84,0),V3(sx*.33,-1.74,0),.05,null,6);
   st.cyl(V3(sx*.18,FY,0),V3(sx*.18,-.78,0),.035,null,7);
   const hx=[];for(let k=0;k<=36;k++){const a=k/36*PI*2*3.2;hx.push(V3(sx*.18+.085*Math.cos(a),-1.02+k/36*.2,.085*Math.sin(a)))}st.put(new T.TubeGeometry(new T.CatmullRomCurve3(hx),72,.011,4),bpM4.identity());
   st.put(new T.TorusGeometry(.07,.016,5,12).rotateX(PI/2),bpM4.makeTranslation(sx*.18,-.76,0));
   rp.put(new T.TubeGeometry(new T.CatmullRomCurve3([V3(sx*.33,-1.78,0),V3(sx*.47,-1.5,.1),V3(sx*.3,-1.2,.05),V3(sx*.18,-1.04,0)]),14,.02,5),bpM4.identity())}
  for(const s of[-1,1]){rp.put(new T.TubeGeometry(new T.CatmullRomCurve3([V3(-.52,-2.02,s*.8),V3(0,-2.3,s*.84),V3(.52,-2.02,s*.8)]),12,.017,4),bpM4.identity());rp.put(new T.TubeGeometry(new T.CatmullRomCurve3([V3(s*.8,-2.02,-.52),V3(s*.84,-2.3,0),V3(s*.8,-2.02,.52)]),12,.017,4),bpM4.identity())}
  const stM=st.mesh(steel,true),rpM=rp.mesh(rope,false);fl.add(stM,rpM);
  const fm=new T.MeshBasicMaterial({color:0xffa040,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false,fog:false}),fg=new T.ConeGeometry(.2,1.1,10,1,true);fg.translate(0,.55,0);const flame=new T.Mesh(fg,fm);flame.position.y=-.85;fl.add(flame);
  // hanging skill board: framed banner printed on both faces
  const rows=Math.ceil(sk.length/2),bh=1.5+rows*.62,bw=7.2,bt=tex(1024,Math.round(1024*bh/bw),(x,w,h)=>{x.fillStyle='#f4f0e8';x.fillRect(0,0,w,h);x.fillStyle=c1==='#f4f0e8'?c2:c1;x.fillRect(0,0,w,150);x.fillStyle=gi===1?'#1d1d22':'#ffffff';x.font='800 92px "Saira Condensed",sans-serif';x.textBaseline='middle';x.fillText(name,40,78);
   x.fillStyle='#16161a';const fs=Math.min(58,(h-190)/rows*.62);x.font=`700 ${fs}px Saira,sans-serif`;sk.forEach((t,k)=>{const cx=k%2?w/2+20:40,cy=190+(Math.floor(k/2)+.5)*(h-210)/rows;x.fillStyle=gi===1?c1:c1==='#f4f0e8'?c2:c1;x.fillRect(cx,cy-fs*.18,14,14);x.fillStyle='#16161a';x.fillText(t,cx+30,cy)})
   ;if(QL>0){x.save();x.globalAlpha=.05;for(let k=0;k<h;k+=3){x.fillStyle=k%6?'#000':'#fff';x.fillRect(0,k,w,1)}x.globalAlpha=.035;for(let k=0;k<w;k+=3){x.fillStyle='#000';x.fillRect(k,0,1,h)}x.globalAlpha=1;x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=3;x.setLineDash([9,7]);x.strokeRect(16,16,w-32,h-32);x.setLineDash([]);const ey=(ex,ey_)=>{x.fillStyle='#8a8f96';x.beginPath();x.arc(ex,ey_,9,0,7);x.fill();x.fillStyle='#2a2c30';x.beginPath();x.arc(ex,ey_,5,0,7);x.fill()};const nx=Math.round(w/86),ny=Math.max(2,Math.round(h/86));for(let k=0;k<=nx;k++){ey(9+k*(w-18)/nx,9);ey(9+k*(w-18)/nx,h-9)}for(let k=1;k<ny;k++){ey(9,9+k*(h-18)/ny);ey(w-9,9+k*(h-18)/ny)}x.restore()}});
  const bm=new T.MeshStandardMaterial({map:bt,roughness:.55,emissive:0xffffff,emissiveMap:bt,emissiveIntensity:.08});const by=-4.2-bh/2;
  const bw0=QL>0?bw-.5:bw,bh0=QL>0?bh-.5:bh,pf=new T.PlaneGeometry(bw0,bh0,QL>0?56:1,QL>0?20:1);if(QL>0){const pa=pf.attributes.position;for(let k=0;k<pa.count;k++){const X=pa.getX(k),Y=pa.getY(k),ex=1-Math.pow(Math.abs(X)/(bw0/2),6),eyy=1-Math.pow(Math.abs(Y)/(bh0/2),6),sc=(Math.abs(Math.sin(X/(bw0/2)*PI*Math.round(bw0/.6)*.5))),ey2=(Math.abs(Math.sin(Y/(bh0/2)*PI*Math.round(bh0/.6)*.5)));pa.setZ(k,(.045*Math.sin(X*1.3+Y*.9)*Math.cos(Y*1.7-X*.4)+.03*Math.sin(X*3.1-Y*2.3))*ex*eyy+.018*((1-eyy)*sc+(1-ex)*ey2))}pf.computeVertexNormals()}const pb=pf.clone().rotateY(PI);pf.translate(0,0,.07);pb.translate(0,0,-.07);const board=new T.Mesh(mergeGeometries([pf,pb]),bm);if(QL>0){bm.roughness=.78;bm.emissiveIntensity=.05;bm.side=T.FrontSide}board.position.y=by;board.castShadow=true;const brd=new T.Group();fl.add(brd);brd.add(board);
  const bf=bpAcc(),tp=by+bh/2;if(QL>0){const hx=bw/2,hy=bh/2,R=.075;bf.cyl(V3(-hx-.1,tp,0),V3(hx+.1,tp,0),R,null,10);bf.cyl(V3(-hx-.1,by-hy,0),V3(hx+.1,by-hy,0),R,null,10);for(const sx of[-1,1])bf.cyl(V3(sx*hx,tp+.1,0),V3(sx*hx,by-hy-.1,0),R,null,10);
   const cord=(a_,b_)=>bf.cyl(a_,b_,.009,null,4),nx=Math.round((bw0)/.6),ny=Math.max(2,Math.round(bh0/.6));for(let k=0;k<=nx;k++){const X=-bw0/2+k*bw0/nx;cord(V3(X,tp-.25,0),V3(X*1.0,tp-.05,0));cord(V3(X,by-hy+.25,0),V3(X,by-hy+.05,0))}for(let k=1;k<ny;k++){const Y=by-bh0/2+k*bh0/ny;for(const sx of[-1,1])cord(V3(sx*(bw0/2),Y,0),V3(sx*(hx-.05),Y,0))}}else{bf.box(bw+.36,.2,.18,0,tp,0);bf.box(bw+.36,.2,.18,0,by-bh/2,0)}for(const sx of[-1,1]){if(QL===0)bf.box(.2,bh+.2,.18,sx*bw/2,by,0);
   for(const tx of[bw/2-.1,bw/2-2.2])bf.cyl(V3(sx*.5,-3.15,0),V3(sx*tx,tp+.1,0),.016,null,5);bf.cyl(V3(sx*.5,-3.2,0),V3(sx*.5,-3.1,0),.04,null,6)}
  const bfM=bf.mesh(steel,false);brd.add(bfM);
  const H0=-by+bh/2+3.4;fl.position.y=H0;
  BAL.push({g,fl,flame,em,bm,env,board,s:u*L,H0,ph:gi*1.7,gi,name,sk,c1,c2,i,sd});FACE2D.push({g,i,lat:W+11,p0:g.position.clone(),q0:g.quaternion.clone(),qt:g.quaternion.clone(),sc:.36,dy:.9-(H0-3.15)*.36,sd,bd:brd})})}

/* services: a pit lane, one lit garage box per service */
const PIT={g:null,boxes:[],bw:6.4,D:9,H:4.8,i:0};
function pitlane(){const sv=[...document.querySelectorAll('#p-services .svc div')].map(d=>d.textContent),i=at(PITU),sd=1,g=new T.Group();PIT.g=g;PIT.i=i;g.position.copy(SP[i]).addScaledVector(SD[i],sd*PITLAT);g.position.y=SP[i].y-.05;g.lookAt(SP[i].x,g.position.y,SP[i].z);S.add(g);
 bpSeed=5;const nb=sv.length,bw=6.4,LL=nb*bw+1.2,D=9,H=4.8,Zf=D/2,V3=(x,y,z)=>new T.Vector3(x,y,z),RED='#c8281c';
 const aIn=bpAcc(),aCo=bpAcc(),aMs=bpAcc(),aSt=bpAcc(),aLp=bpAcc();
 // textures
 const concF=(x,w,h,hm)=>{x.fillStyle=hm?'#808080':'#bdb9b0';x.fillRect(0,0,w,h);for(let k=0;k<9000;k++){const v=hm?100+bpR()*60|0:150+bpR()*70|0;x.fillStyle=hm?`rgb(${v},${v},${v})`:`rgba(${v},${v-3},${v-8},.35)`;x.fillRect(bpR()*w,bpR()*h,1+bpR()*2,1+bpR()*2)}
  x.fillStyle=hm?'#303030':'rgba(60,58,54,.5)';x.fillRect(0,0,w,3);x.fillRect(0,0,3,h);x.fillRect(0,h/2,w,2);for(const [a,b] of[[.25,.25],[.75,.25],[.25,.75],[.75,.75]]){x.beginPath();x.arc(a*w,b*h,5,0,PI*2);x.fill()}};
 const cT=bpTx(bpCv(512,512,concF,0),true),cN=bpNrm(bpCv(512,512,concF,1),1.6);
 const concM=new T.MeshStandardMaterial({map:cT,normalMap:cN,color:0xe6e2da,roughness:.85}),inM=new T.MeshStandardMaterial({map:cT,normalMap:cN,color:0xf2efe8,roughness:.6,emissive:0xffffff,emissiveMap:cT,emissiveIntensity:.3});emis.push([inM,.3,1]);
 const asT=bpTx(bpCv(512,512,(x,w,h)=>{x.fillStyle='#8a8a8e';x.fillRect(0,0,w,h);for(let k=0;k<14000;k++){const v=100+bpR()*90|0;x.fillStyle=`rgba(${v},${v},${v+3},.5)`;x.fillRect(bpR()*w,bpR()*h,1+bpR()*2,1+bpR()*2)}x.strokeStyle='rgba(20,20,22,.45)';x.lineWidth=2;for(let k=0;k<4;k++){x.beginPath();let px=bpR()*w,py=0;x.moveTo(px,py);for(let j=0;j<8;j++){px+=(bpR()-.5)*60;py+=h/8;x.lineTo(px,py)}x.stroke()}}),true);
 const asM=QL>0&&TX.asph?new T.MeshStandardMaterial({map:TX.asph,normalMap:TX.asphN,roughnessMap:TX.asphR,normalScale:new T.Vector2(.9,.9),color:0x9a9aa0,roughness:1,envMapIntensity:.7}):new T.MeshStandardMaterial({map:asT,roughness:.92,envMapIntensity:.6});
 if(QL>0){LM.dirt(concM,true);concM.color.setHex(0xb8b4ac)}
 const miscM=new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.25}),steelM=new T.MeshStandardMaterial({color:0xb9bdc2,metalness:.9,roughness:.35,envMapIntensity:1.2}),lampM=new T.MeshStandardMaterial({color:0x222222,emissive:0xfff2d8,emissiveIntensity:0});emis.push([lampM,.5,5]);
 // ground: apron, garage floor
 aIn.box(LL,.25,D+.4,0,.1,0,null,3);
 const apr=new T.Mesh(new T.BoxGeometry(LL+8,.25,9.4),asM);{const u=apr.geometry.attributes.uv,p=apr.geometry.attributes.position,n=apr.geometry.attributes.normal;for(let k=0;k<p.count;k++){u.setXY(k,(Math.abs(n.getY(k))>.5?p.getX(k):p.getX(k)+p.getZ(k))/5,(Math.abs(n.getY(k))>.5?p.getZ(k):p.getY(k))/5)}}apr.position.set(0,.1,9.4);apr.receiveShadow=true;g.add(apr);
 // shell: back wall, partitions, ceiling, canopy roof, lintels, pilasters
 aIn.box(LL,H,.4,0,H/2,-Zf,null,3);aIn.box(LL,.12,D,0,H-.06,0,null,3);
 for(let k=0;k<=nb;k++){const px=-LL/2+.6+bw*k;aIn.box(.3,H,D,px,H/2,0,null,3);aMs.box(.5,H,.5,px,H/2,Zf-.15,RED)}
 aCo.box(LL+1.4,.5,D+3.4,0,H+.25,1.3,null,3);
 for(let k=0;k<nb;k++){const x0=-LL/2+.6+bw*(k+.5);aCo.box(bw-.2,H-3.7,.5,x0,(3.7+H)/2,Zf-.25,null,3);aMs.box(bw-.2,.12,.52,x0,3.7,Zf-.25,'#2b2d31')}
 // pit wall + fence, lane markings
 if(QL>0){const nj=new T.Shape();nj.moveTo(-.4,0);nj.lineTo(.4,0);nj.lineTo(.4,.08);nj.lineTo(.27,.3);nj.lineTo(.14,1.2);nj.lineTo(-.14,1.2);nj.lineTo(-.27,.3);nj.lineTo(-.4,.08);nj.closePath();
   const ng=new T.ExtrudeGeometry(nj,{depth:LL+6,bevelEnabled:false});ng.rotateY(PI/2);ng.translate(-(LL+6)/2,.1,12.5);{const u=ng.attributes.uv,q=ng.attributes.position;for(let k=0;k<u.count;k++)u.setXY(k,q.getX(k)/3,(q.getY(k)+q.getZ(k))/3);const nm=new T.Mesh(ng,concM);nm.castShadow=nm.receiveShadow=true;g.add(nm)}aMs.box(LL+6,.1,.3,0,1.33,12.5,RED);
   // sponsor boards on the lane side + timing stands on the pit wall
   const SPN=['LOAN THOMAS','WEB · APPS · SEO','ANNONAY','SAINT-ÉTIENNE','DEV · DESIGN','PIT LANE 80'],spT=tex(2048,128,(x,w,h)=>{const n=SPN.length,cw=w/n;SPN.forEach((t,k)=>{x.fillStyle=k%2?'#f4f0e8':'#16161a';x.fillRect(k*cw,0,cw,h);x.fillStyle=k%2?'#d8261a':'#f4f0e8';x.textAlign='center';x.textBaseline='middle';x.font='800 70px "Saira Condensed",sans-serif';x.fillText(t,k*cw+cw/2,h/2+4)})});
   spT.wrapS=T.RepeatWrapping;spT.repeat.set(Math.round((LL+6)/18),1);for(const sz of[-1,1]){const sp=new T.Mesh(new T.PlaneGeometry(LL+6,.42),new T.MeshStandardMaterial({map:spT,roughness:.5}));sp.position.set(0,.9,12.5+sz*.205);sp.rotation.set(-sz*.145,sz<0?PI:0,0);g.add(sp)}
   for(const sx of[-.3,.05,.32]){const x=sx*LL;aMs.box(4.2,.1,1.6,x,3.2,12.3,'#1c1e22');for(const dx of[-1.9,1.9])aSt.cyl(V3(x+dx,1.3,12.6),V3(x+dx,3.2,12.6),.05,null,6);aMs.box(4,.08,.9,x,1.75,12.1,'#2b2e33');
    for(let k=0;k<4;k++){aMs.box(.7,.45,.06,x-1.35+k*.9,2.15,12.05,'#0d0e10');aLp.box(.62,.36,.02,x-1.35+k*.9,2.15,12.02,null)}
    for(let k=0;k<3;k++){aMs.box(.45,.06,.45,x-1.2+k*1.2,.75,11.5,'#202226');aSt.cyl(V3(x-1.2+k*1.2,.24,11.5),V3(x-1.2+k*1.2,.75,11.5),.03,null,5);aMs.box(.42,.5,.06,x-1.2+k*1.2,1.0,11.7,'#202226')}}
   // apron kit in front of each box: tyre stacks with red warmers, trolley, jack, cones, pit board
   for(let k=0;k<nb;k++){const x0=-LL/2+.6+bw*(k+.5);for(const [dx,n] of[[-2.2,4],[-1.55,3]])for(let t=0;t<n;t++){aMs.put(new T.CylinderGeometry(.31,.31,.24,18),bpM4.makeTranslation(x0+dx,.36+t*.25,Zf+1.4),'#141416');aMs.put(new T.CylinderGeometry(.33,.33,.2,18,1,true),bpM4.makeTranslation(x0+dx,.36+t*.25,Zf+1.4),k%2?'#d8261a':'#2b2e33')}
    aMs.box(1.1,.06,.6,x0+1.9,.62,Zf+1.3,'#9aa0a6');aMs.box(1.1,.06,.6,x0+1.9,.3,Zf+1.3,'#9aa0a6');for(const ex of[-.5,.5])for(const ez of[-.25,.25])aSt.cyl(V3(x0+1.9+ex,.24,Zf+1.3+ez),V3(x0+1.9+ex,.95,Zf+1.3+ez),.02,null,4);aMs.box(.5,.32,.4,x0+1.7,.82,Zf+1.3,RED);
    aMs.box(.25,.12,1.3,x0+.6,.32,Zf+2.2,RED);aSt.cyl(V3(x0+.6,.36,Zf+2.8),V3(x0+.6,1.1,Zf+3.4),.03,null,5);
    for(const cz of[0,1])aMs.put(new T.ConeGeometry(.16,.45,10),bpM4.makeTranslation(x0-.4+cz*.9,.45,Zf+4.4),'#f26a10')}}
 else{aCo.box(LL+6,1.1,.45,0,.65,12.5,null,3);aMs.box(LL+6,.12,.5,0,1.25,12.5,RED)}
 for(let x=-LL/2-2.8;x<=LL/2+2.9;x+=3.05)aSt.cyl(V3(x,1.2,12.5),V3(x,2.9,12.5),.04,null,6);aSt.cyl(V3(-LL/2-2.8,2.9,12.5),V3(LL/2+2.9,2.9,12.5),.03,null,6);
 const fT=bpTx(bpCv(64,64,(x,w,h)=>{x.strokeStyle='#aab0b6';x.lineWidth=3;x.beginPath();x.moveTo(0,0);x.lineTo(w,h);x.moveTo(w,0);x.lineTo(0,h);x.moveTo(-w,0);x.lineTo(0,h);x.moveTo(w,h);x.lineTo(2*w,0);x.moveTo(0,-h);x.lineTo(w,0);x.moveTo(0,h);x.lineTo(w,2*h);x.stroke()}),true,(LL+6)/.5,1.7/.5);
 const fence=new T.Mesh(new T.PlaneGeometry(LL+6,1.7),new T.MeshStandardMaterial({map:fT,alphaTest:.4,side:T.DoubleSide,roughness:.5,metalness:.6}));fence.position.set(0,2.05,12.5);g.add(fence);
 const DW=LL+6,DZ0=4.7,DZ1=13.6,dh=Math.round(2048*(DZ1-DZ0)/DW),dT=bpTx(bpCv(2048,dh,(x,w,h)=>{const mx=m=>(m+DW/2)*w/DW,mz=m=>(m-DZ0)*h/(DZ1-DZ0),pm=w/DW;x.strokeStyle='#f1eee6';x.fillStyle='#f1eee6';x.lineWidth=.22*pm;x.beginPath();x.moveTo(0,mz(11.5));x.lineTo(w,mz(11.5));x.stroke();x.lineWidth=.14*pm;x.setLineDash([1.6*pm,1.6*pm]);x.beginPath();x.moveTo(0,mz(9.5));x.lineTo(w,mz(9.5));x.stroke();x.setLineDash([]);
  x.textAlign='center';x.textBaseline='middle';x.font=`800 ${pm*1.9}px "Saira Condensed",sans-serif`;
  for(let k=0;k<nb;k++){const x0=-LL/2+.6+bw*(k+.5);x.lineWidth=.14*pm;x.strokeRect(mx(x0-bw/2+.6),mz(5.2),(bw-1.2)*pm,3.4*pm);x.globalAlpha=.85;x.fillText('0'+(k+1),mx(x0),mz(6.9));x.globalAlpha=1}
  for(const sx of[-1,1]){const cx=mx(sx*(LL/2+1.6)),cy=mz(10.4);x.strokeStyle='#d8261a';x.lineWidth=.22*pm;x.beginPath();x.arc(cx,cy,1.25*pm,0,PI*2);x.stroke();x.fillStyle='#f1eee6';x.font=`800 ${pm*1.1}px "Saira Condensed",sans-serif`;x.fillText('80',cx,cy+2)}}),true);
 const dec=new T.Mesh(new T.PlaneGeometry(DW,DZ1-DZ0),new T.MeshStandardMaterial({map:dT,transparent:true,depthWrite:false,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));dec.rotation.x=-PI/2;dec.position.set(0,.236,(DZ0+DZ1)/2);g.add(dec);
 // upper hospitality floor: glazed curtain wall set back over the boxes, slab edges, roof terrace railing, stair towers at both ends
 if(QL>0){const U0=H+.5,UH=3.4,uz=Zf-.6;aCo.box(LL,.35,D-.2,0,U0+.17,-.1,null,3);aCo.box(LL+.8,.4,D+1.2,0,U0+UH+.2,.4,null,3);aCo.box(LL,UH,.3,0,U0+UH/2,-Zf+.15,null,3);
  const gw=new T.Mesh(new T.PlaneGeometry(LL-.4,UH-.1),new T.MeshPhysicalMaterial({color:0x34414b,metalness:.55,roughness:.04,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6}));gw.position.set(0,U0+.35+UH/2-.1,uz);g.add(gw);
  for(let x=-LL/2+.2;x<=LL/2-.19;x+=1.6)aMs.box(.09,UH-.1,.14,x,U0+.3+UH/2-.05,uz+.03,'#2b2e33');aMs.box(LL-.4,.09,.14,0,U0+1.45,uz+.03,'#2b2e33');
  for(let x=-LL/2+1;x<LL/2;x+=3.2)aLp.box(2.2,.05,.25,x,U0+UH-.05,uz-1.4,null);
  for(let x=-LL/2+.6;x<LL/2;x+=2.2)aMs.box(1.6,.75,.06,x,U0+.75,uz-2.6,x%4<2?'#d8261a':'#e8e4da');
  for(let x=-LL/2+.3;x<=LL/2-.29;x+=1.4)aSt.cyl(V3(x,U0+UH+.4,Zf+.9),V3(x,U0+UH+1.4,Zf+.9),.025,null,5);aSt.cyl(V3(-LL/2+.3,U0+UH+1.4,Zf+.9),V3(LL/2-.3,U0+UH+1.4,Zf+.9),.035,null,6);
  const rg=new T.Mesh(new T.PlaneGeometry(LL-.6,.95),new T.MeshPhysicalMaterial({color:0xa8c0cc,transparent:true,opacity:.28,roughness:.05,metalness:.1,depthWrite:false}));rg.position.set(0,U0+UH+.88,Zf+.92);g.add(rg);
  for(const sx of[-1,1]){aCo.box(2.6,U0+UH+2.2,3.2,sx*(LL/2+1.5),(U0+UH+2.2)/2,-2.2,null,3);aMs.box(.06,U0+UH-.5,1.1,sx*(LL/2+2.81)-sx*.0,(U0+UH)/2+.6,-2.2,'#1c2228');aMs.box(2.7,.12,3.3,sx*(LL/2+1.5),U0+UH+2.26,-2.2,RED)}
  for(const sx of[-.35,0,.35])for(const dz of[0])aMs.box(2.4,.9,1.2,sx*LL,U0+UH+.85,-2.4+dz,'#9aa0a6')}
 // checker fascia + gantry truss + floodlights
 const ck=bpTx(bpCv(1024,32,(x,w,h)=>{for(let k=0;k<64;k++)for(let r=0;r<2;r++){x.fillStyle=(k+r)%2?'#111':'#f4f0e8';x.fillRect(k*16,r*16,16,16)}}),true,3,1),fas=new T.Mesh(new T.PlaneGeometry(LL+1.4,.5),new T.MeshStandardMaterial({map:ck,roughness:.6}));fas.position.set(0,H+.25,Zf+3.02);g.add(fas);
 const GZ=Zf+2.6,GY0=H+2.3,GY1=H+3.9;
 for(const px of[-LL/2-.5,-bw,bw,LL/2+.5]){aSt.cyl(V3(px,H+.5,GZ),V3(px,GY1+.1,GZ),.1,null,8)}
 aSt.cyl(V3(-LL/2-.5,GY0,GZ),V3(LL/2+.5,GY0,GZ),.07,null,6);aSt.cyl(V3(-LL/2-.5,GY1,GZ),V3(LL/2+.5,GY1,GZ),.07,null,6);
 for(let x=-LL/2-.5,k=0;x<LL/2+.4;x+=1.3,k++){aSt.cyl(V3(x,k%2?GY1:GY0,GZ),V3(x+1.3,k%2?GY0:GY1,GZ),.03,null,4);aSt.cyl(V3(x,GY0,GZ),V3(x,GY1,GZ),.03,null,4)}
 for(let k=0;k<nb;k++){const x0=-LL/2+.6+bw*(k+.5);for(const dx of[-1.2,0,1.2])aLp.box(.7,.18,.35,x0+dx,GY0-.2,GZ+.2,null);aSt.cyl(V3(x0,GY0,GZ),V3(x0,GY0-.2,GZ),.03,null,4)}
 for(const mx of[-LL/2-2.2,-LL/6,LL/6,LL/2+2.2]){aSt.cyl(V3(mx,.2,13.4),V3(mx,9,13.4),.1,null,8);for(const dx of[-.55,0,.55])aLp.box(.5,.22,.4,mx+dx,9.15,13.25,null)}
 // sign
 const stx=sign('PIT LANE · SERVICES',null,13,1.4,'#16161a','#ffffff'),sm2=new T.MeshStandardMaterial({map:stx,emissive:0xffffff,emissiveMap:stx,emissiveIntensity:.2,roughness:.4});emis.push([sm2,.2,1.1]);
 const sgn=new T.Mesh(new T.PlaneGeometry(13,1.4),sm2);sgn.position.set(0,(GY0+GY1)/2,GZ+.12);g.add(sgn);
 // number boards (atlas)
 const nT=bpTx(bpCv(1536,256,(x,w,h)=>{for(let k=0;k<nb;k++){x.fillStyle='#16161a';x.fillRect(k*256,0,256,256);x.strokeStyle='#d8261a';x.lineWidth=14;x.strokeRect(k*256+10,10,236,236);x.fillStyle='#f4f0e8';x.textAlign='center';x.textBaseline='middle';x.font='800 150px "Saira Condensed",sans-serif';x.fillText('0'+(k+1),k*256+128,120);x.font='600 34px Saira,sans-serif';x.fillText('STAND',k*256+128,214)}}),true),nM=new T.MeshStandardMaterial({map:nT,emissive:0xffffff,emissiveMap:nT,emissiveIntensity:.3,roughness:.5});emis.push([nM,.3,1.1]);
 const nbg=[];
 const shF=(x,w,h,hm)=>{const n=44,rh=h/n;x.fillStyle=hm?'#000':'#555';x.fillRect(0,0,w,h);for(let k=0;k<n;k++){const y=k*rh,gr=x.createLinearGradient(0,y,0,y+rh);if(hm){gr.addColorStop(0,'#fff');gr.addColorStop(.35,'#b0b0b0');gr.addColorStop(1,'#202020')}else{gr.addColorStop(0,'#eceff2');gr.addColorStop(.3,'#bcc2ca');gr.addColorStop(.85,'#8c929b');gr.addColorStop(1,'#5f656e')}x.fillStyle=gr;x.fillRect(0,y,w,rh-.5)}x.fillStyle=hm?'#808080':'#2a2d31';x.fillRect(0,h*.97,w,h*.03)};
 const shM=new T.MeshStandardMaterial({map:bpTx(bpCv(256,1024,shF,0),true),normalMap:bpNrm(bpCv(256,1024,shF,1),2.2),color:0xe8ecf2,metalness:.5,roughness:.42,envMapIntensity:1});

 // garages
 sv.forEach((n,k)=>{const x0=-LL/2+.6+bw*(k+.5);
  const pg=new T.PlaneGeometry(1.1,1.1),uu=pg.attributes.uv;for(let a=0;a<uu.count;a++)uu.setX(a,(k+uu.getX(a))/nb);pg.translate(x0,H+1.15,Zf+3.22);nbg.push(pg);aSt.cyl(V3(x0-.45,H+.5,Zf+3.1),V3(x0-.45,H+.62,Zf+3.1),.03,null,4);aSt.cyl(V3(x0+.45,H+.5,Zf+3.1),V3(x0+.45,H+.62,Zf+3.1),.03,null,4);
  // back wall painted panel (tool wall)
  const it=tex(768,576,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fbf7ee');gr.addColorStop(1,'#d9d2c2');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='rgba(60,60,64,.5)';for(let a=0;a<30;a++)for(let b=0;b<9;b++)x.fillRect(30+a*24,40+b*26,5,5);
   x.fillStyle='#8f949b';x.fillRect(0,h-170,w,170);x.fillStyle='#d8261a';x.fillRect(0,h-180,w,14);
   x.fillStyle='#3a3d42';for(let a=0;a<9;a++){x.save();x.translate(60+a*54,120+(a%3)*14);x.rotate(((a%5)-2)*.05);x.fillRect(-4,0,8,110-(a%4)*10);x.beginPath();x.arc(0,0,13,0,PI*2);x.fill();x.restore()}
   x.fillStyle='#d8261a';x.font='800 210px "Saira Condensed",sans-serif';x.globalAlpha=.9;x.fillText('0'+(k+1),w-290,230);x.globalAlpha=1;x.fillStyle='#16161a';x.fillRect(w-300,262,230,10)});
  const im=new T.MeshStandardMaterial({map:it,emissive:0xffffff,emissiveMap:it,emissiveIntensity:.35,roughness:.8});const bp=new T.Mesh(new T.PlaneGeometry(bw-.6,H-.3),im);bp.position.set(x0,H/2,-Zf+.22);g.add(bp);
  // header (service name, readable)
  const ht=tex(1024,160,(x,w,h)=>{x.fillStyle=k%2?'#16161a':'#d8261a';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.14)';x.fillRect(0,0,w,8);x.fillStyle='#f4f0e8';x.textAlign='center';x.textBaseline='middle';const fs=Math.min(92,w/(n.length*.48));x.font=`800 ${fs}px "Saira Condensed",sans-serif`;x.fillText(n.toUpperCase(),w/2,h/2+4)});
  const hm=new T.MeshStandardMaterial({map:ht,emissive:0xffffff,emissiveMap:ht,emissiveIntensity:.25,roughness:.4});emis.push([hm,.25,1.2]);
  aMs.box(bw-.4,1.12,.3,x0,H-.6,Zf+2.9,'#22252a');const hp=new T.Mesh(new T.PlaneGeometry(bw-.5,1),hm);hp.position.set(x0,H-.6,Zf+3.06);g.add(hp);
  // roller shutter
  const dm=new T.Mesh(new T.BoxGeometry(bw-.6,1.1,.1),shM);dm.scale.set(1,3.45/1.1,1);dm.position.set(x0,.25+3.45/2,Zf-.4);g.add(dm);
  PIT.boxes.push({k,name:n,x0,door:dm,back:bp,backM:im,head:hm});
  // interior: tool chests, tyre rack, covered bike on stands, strip lights
  const cx=x0-bw/2+1.0;aMs.box(1.15,1.0,.65,cx,.72,-Zf+.55,RED);aMs.box(1.2,.05,.7,cx,1.24,-Zf+.55,'#9aa0a6');aMs.box(1.0,1.75,.65,cx+1.2,.1+.875+.125,-Zf+.55,'#a21f16');
  for(let a=0;a<4;a++){aMs.box(1.0,.03,.02,cx,.35+a*.22,-Zf+.89,'#2a1512');aMs.box(.9,.03,.02,cx+1.2,.5+a*.4,-Zf+.89,'#2a1512');aMs.box(.2,.03,.03,cx,.4+a*.22,-Zf+.9,'#c9ccd0')}
  const rx=x0+1.9;for(const sx of[-1.05,1.05])for(const sz of[-.3,.3])aSt.cyl(V3(rx+sx,.22,-Zf+.55+sz),V3(rx+sx,1.9,-Zf+.55+sz),.03,null,5);
  for(const sy of[.6,1.25,1.9])aMs.box(2.2,.04,.75,rx,sy,-Zf+.55,'#4a4d52');
  for(const sy of[.6,1.25]){for(let a=0;a<3;a++){aMs.put(new T.TorusGeometry(.22,.1,8,20),bpM4.makeTranslation(rx-.7+a*.7,sy+.34,-Zf+.55),'#18181a')}}
  const bz=-.8;aMs.box(2.6,.02,3.4,x0,.23,bz+.1,'#2b2e33');
  const cov='#7f8da0',zr=bz-.725,zf=bz+.74;for(const z of[zr,zf])aMs.put(new T.TorusGeometry(.27,.1,8,18).rotateY(PI/2),bpM4.makeTranslation(x0,.38,z),'#18181a');
  aMs.sph(.26,.3,.62,x0,.86,zr+.1,cov);aMs.sph(.27,.28,.5,x0,.92,(zr+zf)/2,cov);aMs.sph(.28,.36,.55,x0,.82,zf-.2,cov);aMs.sph(.18,.32,.3,x0,.55,zf+.15,cov);aMs.sph(.1,.14,.4,x0,1.16,zf-.35,'#6a7686');
  for(const z of[zr,zf]){aSt.cyl(V3(x0-.4,.24,z),V3(x0-.4,.4,z),.03,null,5);aSt.cyl(V3(x0+.4,.24,z),V3(x0+.4,.4,z),.03,null,5);aSt.cyl(V3(x0-.4,.4,z),V3(x0+.4,.4,z),.025,null,5)}
  for(const lz of[-2.3,.2,2.6])aLp.box(3.2,.06,.3,x0,H-.15,lz,null);
  for(const sx of[-1,1])aLp.box(.06,.9,.4,x0+sx*(bw/2-.2),3.1,-2.0,null)});
 g.userData.bp=1;
 // meshes
 const meshes=[aIn.mesh(inM,true),aCo.mesh(concM,true),aMs.mesh(miscM,true,true),aSt.mesh(steelM,false),aLp.mesh(lampM,false,false)];meshes.forEach(m=>m&&g.add(m));
 const nbm=new T.Mesh(mergeGeometries(nbg),nM);g.add(nbm);
 FACE2D.push({g,i,lat:PITLAT,p0:g.position.clone(),q0:g.quaternion.clone(),sc:.55,dy:0,sd})}

/* skills: totems that rise from the ground as the bike comes (unused) */
const TOT=[];
function totems(){const gs=[...document.querySelectorAll('#p-comp .grp')],GC=['#ff3b1f','#f0a323','#3fb68b','#4aa3ff'],all=[];gs.forEach((q,gi)=>q.querySelector('.chips').dataset.c.split(',').forEach(n=>all.push([n,gi])));
 all.forEach(([n,gi],k)=>{const u=.206+k*(.078/(all.length-1)),i=at(u),sd=k%2?1:-1,g=new T.Group(),inner=new T.Group();g.add(inner);g.position.copy(SP[i]).addScaledVector(SD[i],sd*(W+3.3));const back=SP[Math.max(0,i-30)].clone().addScaledVector(SD[i],sd*1.5);back.y=g.position.y;g.lookAt(back);S.add(g);
  const t=tex(512,192,(x,W2,H2)=>{x.fillStyle='#121216';x.fillRect(0,0,W2,H2);x.fillStyle=GC[gi];x.fillRect(0,H2-16,W2,16);x.fillStyle='#f4f0e8';x.textAlign='center';x.textBaseline='middle';const fs=Math.min(84,W2/(n.length*.5));x.font=`800 ${fs}px "Saira Condensed",sans-serif`;x.fillText(n,W2/2,H2/2-6)});
  const m=new T.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.2,roughness:.4});const acc=new T.MeshStandardMaterial({color:0x111111,emissive:new T.Color(GC[gi]),emissiveIntensity:2});
  const body=new T.Mesh(new T.BoxGeometry(.5,2.2,.5),graph);body.position.y=1.1;body.castShadow=true;inner.add(body);const pl=new T.Mesh(new T.BoxGeometry(2.6,.98,.16),[graph,graph,graph,graph,m,graph]);pl.position.y=2.6;pl.castShadow=true;inner.add(pl);
  const st=new T.Mesh(new T.BoxGeometry(.06,2,.06),acc);st.position.set(0,1.1,.27);inner.add(st);
  TOT.push({inner,s:u*L,m});FACE2D.push({g,i,lat:W+3.3,p0:g.position.clone(),q0:g.quaternion.clone(),sc:1,dy:0,sd})})}

/* services: little stands with striped awnings */
function stalls(){const sv=[...document.querySelectorAll('#p-services .svc div')].map(d=>d.textContent);
 const aw=tex(256,128,(x,W2,H2)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#f4f0e8':'#d8261a';x.fillRect(i*32,0,32,H2)}x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,H2-14,W2,14)});
 const awM=new T.MeshStandardMaterial({map:aw,roughness:.8,side:T.DoubleSide}),wood=new T.MeshStandardMaterial({color:0xe9e2d4,roughness:.7});
 sv.forEach((n,k)=>{const u=.848+k*.0075,i=at(u),sd=k%2?1:-1,g=new T.Group();g.position.copy(SP[i]).addScaledVector(SD[i],sd*(W+5.4));g.lookAt(SP[i].x,g.position.y,SP[i].z);S.add(g);
  const add=(geo,mt,x,y,z,rx=0)=>{const m=new T.Mesh(geo,mt);m.position.set(x,y,z);m.rotation.x=rx;m.castShadow=m.receiveShadow=true;g.add(m);return m};
  add(new T.BoxGeometry(3.4,1.1,1.2),wood,0,.55,0);add(new T.BoxGeometry(3.6,.08,1.4),graph,0,1.12,0);for(const sx of[-1.65,1.65])for(const sz of[-.55,.55])add(new T.BoxGeometry(.1,2.6,.1),graph,sx,1.3,sz);
  add(new T.BoxGeometry(3.4,2.2,.08),wood,0,1.6,-.6);add(new T.PlaneGeometry(3.9,1.7),awM,0,2.75,.15,-PI/2+.42);
  const t=sign(n.toUpperCase(),null,3.4,.7,'#16161a','#ffffff'),sM=new T.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0,roughness:.5});emis.push([sM,.12,1]);add(new T.BoxGeometry(3.4,.7,.08),[graph,graph,graph,graph,sM,graph],0,3.55,-.2);
  const bm=new T.MeshStandardMaterial({color:0x222,emissive:0xffd9a0,emissiveIntensity:0});emis.push([bm,0,4]);for(const sx of[-1,0,1])add(new T.SphereGeometry(.07,8,6),bm,sx,2.35,.6);
  FACE2D.push({g,i,lat:W+5.4,p0:g.position.clone(),q0:g.quaternion.clone(),sc:1,dy:0,sd})})}

// steel lattice leg + box-truss beam builders (merged into one vertex-coloured mesh per gantry)
LM.lattice=(mg,x,z,wd,H,n,col)=>{const V=(a,b,c)=>new T.Vector3(a,b,c),hw=wd/2,ph=H/n,cn=[[-hw,-hw],[hw,-hw],[hw,hw],[-hw,hw]];
 for(const [a,b] of cn)mg.box(.1,H,.1,x+a,H/2,z+b,col);
 for(let k=0;k<=n;k++)for(let c=0;c<4;c++){const A=cn[c],B=cn[(c+1)%4];mg.bar(V(x+A[0],k*ph,z+A[1]),V(x+B[0],k*ph,z+B[1]),.05,col)}
 for(let k=0;k<n;k++)for(let c=0;c<4;c++){const A=cn[c],B=cn[(c+1)%4],s=(k+c)%2;mg.bar(V(x+(s?A[0]:B[0]),k*ph,z+(s?A[1]:B[1])),V(x+(s?B[0]:A[0]),(k+1)*ph,z+(s?B[1]:A[1])),.04,col)}};
LM.truss=(mg,x0,x1,yc,hh,dd,n,col)=>{const V=(a,b,c)=>new T.Vector3(a,b,c),pw=(x1-x0)/n;
 for(const sy of[-1,1])for(const sz of[-1,1])mg.bar(V(x0,yc+sy*hh/2,sz*dd/2),V(x1,yc+sy*hh/2,sz*dd/2),.1,col);
 for(let k=0;k<=n;k++){const x=x0+k*pw;for(const sz of[-1,1])mg.bar(V(x,yc-hh/2,sz*dd/2),V(x,yc+hh/2,sz*dd/2),.05,col);mg.bar(V(x,yc+hh/2,-dd/2),V(x,yc+hh/2,dd/2),.05,col);mg.bar(V(x,yc-hh/2,-dd/2),V(x,yc-hh/2,dd/2),.05,col)}
 for(let k=0;k<n;k++){const xa=x0+k*pw,xb=xa+pw,s=k%2;for(const sz of[-1,1])mg.bar(V(s?xa:xb,yc-hh/2,sz*dd/2),V(s?xb:xa,yc+hh/2,sz*dd/2),.04,col)}};
LM.footing=(mg,x,z,wd)=>{mg.box(wd+.8,.5,wd+.8,x,.2,z,0x9a9893);mg.box(wd+.3,.05,wd+.3,x,.47,z,0x5a5f66);for(const sx of[-1,1])for(const sz of[-1,1]){mg.cyl(.028,.028,.14,x+sx*(wd/2+.02),.55,z+sz*(wd/2+.02),0xb8bcc0,6);mg.box(.07,.04,.07,x+sx*(wd/2+.02),.52,z+sz*(wd/2+.02),0x8a8e93)}};
function gates(){const stripM=new T.MeshStandardMaterial({color:0x220000,emissive:0xff3b1f,emissiveIntensity:1});emis.push([stripM,1,6]);const stM=LM.steelM(),ST2=0x6b7077,GR=0x2b2e33;
 for(const s of SECS){if(s.g==null)continue;const i=at(s.g),p=SP[i],g=new T.Group();g.position.copy(p);g.lookAt(p.clone().add(TG[i]));S.add(g);
 const fin=s.id==='contact',LX=W+2.4,HL=8.6,st=LM.mg(),sp=LM.mg();
 const t=tex(1024,160,(x,w,h)=>{if(fin){for(let k=0;k<32;k++)for(let r=0;r<4;r++){x.fillStyle=(k+r)%2?'#111':'#f4f0e8';x.fillRect(k*32,r*40,32,40)}x.fillStyle='#c8200c';x.fillRect(150,18,724,124)}else{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#d8260f');gr.addColorStop(1,'#a8180a');x.fillStyle=gr;x.fillRect(0,0,w,h)}
  x.fillStyle='#fff';x.font='800 108px "Saira Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(fin?'Arrivée':s.n,w/2,h/2+6);
  x.fillStyle='rgba(0,0,0,.10)';for(let k=0;k<w;k+=5)x.fillRect(k,0,1,h);for(let k=0;k<h;k+=5)x.fillRect(0,k,w,1)});
 for(const sd of[-1,1]){const x=sd*LX;LM.lattice(st,x,0,.8,HL,9,ST2);LM.footing(st,x,0,.8);st.box(.95,.12,.95,x,HL+.06,0,GR);st.box(.5,.8,.3,x,1.4,-.55*sd*0-.55,0x7a8087);st.box(.52,.04,.32,x,1.82,-.55,GR);
  sp.box(.08,6.8,.08,x-sd*.5,3.9,-.5,0x220000);
  st.cyl(.03,.03,1.8,x,HL+.9,0,0xd8dade,6)}
 LM.truss(st,-LX-.4,LX+.4,HL-.55,1.0,.6,16,ST2);st.box(2*LX+1.2,.14,.9,0,HL+.02,0,GR);
 // LED cabinet hung under the truss: dark frame, banner printed on both faces
 st.box(2*W+5.5,1.6,.5,0,6.7,0,0x15171a);st.box(2*W+5.7,.1,.6,0,7.55,0,ST2);st.box(2*W+5.7,.1,.6,0,5.85,0,ST2);for(const sd of[-1,1]){st.box(.1,1.8,.6,sd*(W+2.8),6.7,0,ST2);for(const hx of[-4,0,4])st.bar(new T.Vector3(hx+sd*.01,7.55,0),new T.Vector3(hx,7.95,0),.05,ST2)}
 st.build(stM,g);sp.build(stripM,g,false);
 const b=new T.Mesh(new T.PlaneGeometry(2*W+5.2,1.45),new T.MeshBasicMaterial({map:t,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));b.position.set(0,6.7,-.26);b.rotation.y=PI;g.add(b);
 const b2=b.clone();b2.position.z=.26;b2.rotation.y=0;g.add(b2);GATES.push({g,b,b2,xw:new T.Vector3().crossVectors(UP,TG[i]).normalize()});
 for(const sd of[-1,1]){const fl=new T.Mesh(new T.PlaneGeometry(1.8,1,10,1),Ph(sd<0?0xc8200c:0xf4f0e8,{side:T.DoubleSide,roughness:.8}));fl.position.set(sd*LX,HL+1.5,.9);fl.rotation.y=-PI/2;g.add(fl);flags.push(fl)}}}
const PST=posters(T,R,{near:QL===2?2048:1024,far:512,load:520});
function billboards(){const stM=LM.steelM();PROJ.forEach((pr,j)=>{const i=at(PF[j]),side=j%2?-1:1,p=SP[i].clone().addScaledVector(SD[i],side*(W+7.5));const g=new T.Group();g.position.copy(p);
 const back=SP[Math.max(0,i-30)].clone().addScaledVector(SD[i],side*1.5);back.y=p.y;g.lookAt(back);S.add(g);
 const [bg,fg]=BC[j%BC.length];
 // affiche imprimée : capture du projet dans un écran à gauche, titre/description/technos à droite, lés de papier collés, usure (taille selon la distance, voir posters() dans perf.js)
 const BK=['ktube','osteo','syncup','kitar','wonders','gestimmo','cloud','plantes','jeux','bbow','gestuti','compte','echecs'][j];
 const draw=(x,w,h,img)=>{const k=w/1024;x.save();x.scale(k,k);w/=k;h/=k;x.fillStyle=bg;x.fillRect(0,0,w,h);const gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(0,'rgba(255,255,255,.14)');gr.addColorStop(1,'rgba(0,0,0,.22)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  const sx=28,sy=42,sw=560,sh=350;x.fillStyle='rgba(0,0,0,.35)';x.fillRect(sx+8,sy+12,sw+16,sh+16);x.fillStyle='#111216';x.fillRect(sx-6,sy-6,sw+12,sh+12);
  if(img){const ia=img.width/img.height,ta=sw/sh;let cw=img.width,ch=img.height,cx=0,cy=0;if(ia>ta){cw=ch*ta;cx=(img.width-cw)/2}else{ch=cw/ta}x.drawImage(img,cx,cy,cw,ch,sx,sy,sw,sh)}else{x.fillStyle='#24262c';x.fillRect(sx,sy,sw,sh)}
  const gl=x.createLinearGradient(sx,sy,sx+sw,sy+sh);gl.addColorStop(0,'rgba(255,255,255,.18)');gl.addColorStop(.35,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(sx,sy,sw,sh);
  x.fillStyle='#16171b';x.fillRect(sx-40,sy+sh+6,sw+80,14);x.fillStyle='#2a2c31';x.fillRect(sx+sw/2-50,sy+sh+6,100,5);
  const X0=622,TW=w-X0-30;x.fillStyle=fg;x.font='600 26px Saira,sans-serif';x.globalAlpha=.75;x.fillText((j+1)+' / '+PROJ.length,X0,74);x.globalAlpha=1;
  x.font='800 92px "Saira Condensed",sans-serif';const ln=wrapTxt(x,pr[0],TW);ln.slice(0,2).forEach((l,kk)=>x.fillText(l,X0,160+kk*84));const ty=160+Math.min(2,ln.length)*84-30;
  x.fillStyle=fg;x.fillRect(X0,ty,70,6);x.font='500 25px Saira,sans-serif';x.globalAlpha=.9;{const dl=wrapTxt(x,pr[1],TW),nl=ln.length>1?3:4;if(dl.length>nl){dl.length=nl;dl[nl-1]=dl[nl-1].replace(/[ ,.:;]*\S*$/,'')+'…'}dl.forEach((l,kk)=>x.fillText(l,X0,ty+46+kk*32))}
  x.font='600 26px Saira,sans-serif';x.globalAlpha=.85;wrapTxt(x,pr[2],TW).slice(0,2).forEach((l,kk)=>x.fillText(l,X0,h-62+kk*30));x.globalAlpha=1;
  for(let q=1;q<4;q++){const lx=q*w/4+(q%2?3:-2);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(lx,0,1.6,h);x.fillStyle='rgba(255,255,255,.1)';x.fillRect(lx+1.6,0,1,h)}
  let sd=j*97+5;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let q=0;q<160;q++){x.fillStyle=`rgba(${r()<.5?'40,32,20':'255,250,240'},${.03+r()*.05})`;x.fillRect(r()*w,r()*h,1+r()*3,6+r()*40)}
  const vg=x.createLinearGradient(0,h*.72,0,h);vg.addColorStop(0,'rgba(60,45,30,0)');vg.addColorStop(1,'rgba(60,45,30,.22)');x.fillStyle=vg;x.fillRect(0,0,w,h);x.restore()};
 const t=new T.CanvasTexture(document.createElement('canvas'));t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;PST.add(t,p,'assets/'+(BK==='kitar'?'m/':'proj/')+BK+'-0.webp',draw);
 // steel structure: cabinet frame, I-beam posts on concrete footings, raked rear legs, catwalk with handrail + ladder, flood-light arms
 const st=LM.mg(),lh=LM.mg(),V=(x,y,z)=>new T.Vector3(x,y,z),GR=0x2b2e33,S2=0x5d636b,CO=0x9a9893;
 st.box(9.6,.3,.5,0,8.0,-.2,GR);st.box(9.6,.3,.5,0,3.2,-.2,GR);for(const sx of[-1,1])st.box(.3,4.5,.5,sx*4.65,5.6,-.2,GR);st.box(9.8,.08,.7,0,8.19,-.15,S2);
 for(const sx of[-1,1]){const x=sx*3.2;st.box(.3,2.8,.06,x,1.9,-.08,S2);st.box(.3,2.8,.06,x,1.9,-.32,S2);st.box(.06,2.8,.24,x,1.9,-.2,S2);LM.footing(st,x,-.2,.5);
  st.bar(V(x,3.0,-.35),V(x,.4,-2.4),.14,S2);st.box(.9,.4,.9,x,.2,-2.4,CO);st.box(.4,.05,.4,x,.44,-2.4,S2)}
 st.bar(V(-3.2,1.7,-.35),V(3.2,1.7,-.35),.08,S2);st.bar(V(-3.2,.9,-.35),V(3.2,2.6,-.35),.05,S2);st.bar(V(3.2,.9,-.35),V(-3.2,2.6,-.35),.05,S2);
 st.box(9.6,.05,.85,0,3.08,.43,S2);for(let k=0;k<48;k++)st.box(.03,.06,.85,-4.7+k*.2,3.1,.43,GR);st.box(9.6,.12,.03,0,3.17,.86,S2);
 for(let k=0;k<7;k++)st.box(.04,1.0,.04,-4.5+k*1.5,3.6,.84,GR);st.box(9.2,.05,.05,0,4.1,.84,GR);st.box(9.2,.04,.04,0,3.65,.84,GR);for(const x of[-4.2,-1.4,1.4,4.2])st.bar(V(x,3.06,.8),V(x,2.35,-.12),.06,S2);
 for(const x of[3.55,3.85])st.box(.04,2.7,.04,x,1.75,.2,GR);for(let k=0;k<9;k++)st.box(.3,.03,.03,3.7,.65+k*.3,.2,GR);
 for(const x of[-3,0,3]){st.bar(V(x,8.15,-.1),V(x,8.5,.95),.06,S2);st.box(.58,.14,.32,x,8.5,1.02,GR,0,.45);lh.box(.48,.03,.22,x,8.4,1.05,0xfff0d0,0,.45)}
 st.build(stM,g);lh.build(lampM,g,false);
 const mt=new T.MeshPhysicalMaterial({map:t,roughness:.4,metalness:0,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.9,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});boards.push(mt);
 const pf=new T.PlaneGeometry(9,4.5),pb=pf.clone().rotateY(PI);pf.translate(0,5.6,0);pb.translate(0,5.6,-.4);g.add(new T.Mesh(pf,mt));
 // dos : tôle galvanisée à raidisseurs horizontaux, coulures de rouille, plaque d'immatriculation du panneau (et non plus l'affiche en miroir)
 if(!billboards.bk){const c=LM.cv(1024,512),n=LM.cv(1024,512),x=c.getContext('2d'),y=n.getContext('2d'),r=LM.rr;x.fillStyle='#8d9297';x.fillRect(0,0,1024,512);y.fillStyle='rgb(128,128,255)';y.fillRect(0,0,1024,512);
  for(let i=0;i<2600;i++){const v=120+r()*60|0;x.fillStyle=`rgba(${v},${v+3},${v+6},.18)`;x.fillRect(r()*1024,r()*512,2+r()*14,1+r()*3)}
  for(let k=1;k<6;k++){const yy=k*512/6|0;x.fillStyle='#6e7378';x.fillRect(0,yy-5,1024,10);x.fillStyle='#b4b9bd';x.fillRect(0,yy-5,1024,2);y.fillStyle='rgb(128,60,255)';y.fillRect(0,yy-6,1024,5);y.fillStyle='rgb(128,196,255)';y.fillRect(0,yy+1,1024,5)}
  for(let k=0;k<9;k++){const xx=60+k*113;x.fillStyle='#5f6469';x.fillRect(xx-3,0,6,512);for(let j=0;j<18;j++){x.fillStyle='#c9cdd0';x.beginPath();x.arc(xx,14+j*28.6,2.4,0,7);x.fill()}}
  for(let i=0;i<34;i++){const xx=r()*1024,yy=r()*512,l=30+r()*120,g2=x.createLinearGradient(0,yy,0,yy+l);g2.addColorStop(0,'rgba(120,70,30,.45)');g2.addColorStop(1,'rgba(120,70,30,0)');x.fillStyle=g2;x.fillRect(xx,yy,2+r()*4,l)}
  billboards.bk=new T.MeshStandardMaterial({map:LM.tx(c,true),normalMap:LM.tx(n,false),roughness:.55,metalness:.65,envMapIntensity:1.1})}
 g.add(new T.Mesh(pb,billboards.bk));
 BB.push({g,i,j,u:i/N,p0:g.position.clone(),q0:g.quaternion.clone(),qt:g.quaternion.clone()})})}
const lampM=new T.MeshStandardMaterial({color:0x333,emissive:0xfff0d0,emissiveIntensity:0});emis.push([lampM,0,6]);

/* ---------- finale: belvedere plaza, giant name letters, fireworks ---------- */
const FW={bursts:[],t:0,rk:[],salvo:0},GB={n:0};const GAR={e:0,d:19,q:new T.Quaternion()};const ZL=new T.PointLight(0xff2a10,0,16,2);S.add(ZL);const FL={n:0};window.__gar=GAR;const FIN={groups:[],t:0};let finK=0;
function finale(){const g=new T.Group();S.add(g);FIN.g=g;const SDE=new T.Vector3(-TE.z,0,TE.x);
 // plaza asphalt with its own tiling, curb ring, painted circle
 const pvC=LM.cv(1024,1024),pvB=LM.cv(1024,1024),pa_=pvC.getContext('2d'),pb_=pvB.getContext('2d'),rr=LM.rr;
 pa_.fillStyle='#b5b0a5';pa_.fillRect(0,0,1024,1024);pb_.fillStyle='rgb(150,190,0)';pb_.fillRect(0,0,1024,1024);
 for(let r=0;r<10;r++)for(let c=-1;c<10;c++){const x=c*102.4+(r%2?51.2:0),y=r*102.4,v=(rr()-.5)*34;pa_.fillStyle=`rgb(${181+v|0},${176+v|0},${166+v|0})`;pa_.fillRect(x+2,y+2,98,98);pb_.fillStyle=`rgb(${160+rr()*40|0},${170+rr()*40|0},0)`;pb_.fillRect(x+2,y+2,98,98);
  for(let k=0;k<30;k++){pa_.fillStyle=`rgba(${rr()<.5?'70,66,60':'235,232,224'},${.04+rr()*.08})`;pa_.fillRect(x+rr()*98,y+rr()*98,1+rr()*5,1+rr()*5)}if(rr()<.15){pa_.fillStyle='rgba(90,110,70,.18)';pa_.beginPath();pa_.ellipse(x+50,y+50,30,14,rr()*3,0,7);pa_.fill()}}
 for(let k=0;k<60;k++){pa_.fillStyle=`rgba(30,28,24,${.05+rr()*.08})`;pa_.beginPath();pa_.ellipse(rr()*1024,rr()*1024,10+rr()*40,5+rr()*20,rr()*3,0,7);pa_.fill()}
 const pa=LM.tx(pvC,true,true),pr=LM.tx(pvB,false,true);for(const t of[pa,pr])t.repeat.set(4,4);
 const pm=new T.MeshStandardMaterial({map:pa,roughnessMap:pr,bumpMap:pr,bumpScale:1.4,roughness:1,metalness:0,envMapIntensity:.8});
 const disc=new T.Mesh(new T.CircleGeometry(PR,72).rotateX(-PI/2),pm);disc.position.set(PC.x,PC.y+.035,PC.z);disc.receiveShadow=true;g.add(disc);
 const curb=new T.Mesh(new T.TorusGeometry(PR,.12,8,96).rotateX(PI/2),new T.MeshStandardMaterial({color:0xcfcac0,roughness:.8}));curb.position.set(PC.x,PC.y+.06,PC.z);curb.scale.y=.6;curb.receiveShadow=true;g.add(curb);
 const ring=new T.Mesh(new T.RingGeometry(PR*.55,PR*.55+.18,96).rotateX(-PI/2),new T.MeshStandardMaterial({color:0xf0ece2,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}));ring.position.set(PC.x,PC.y+.045,PC.z);g.add(ring);
 // checkered finish line painted across the road where the bike stops
 const ck=tex(512,64,(x,w,h)=>{for(let i=0;i<32;i++)for(let r=0;r<4;r++){x.fillStyle=(i+r)%2?'#141414':'#f2efe8';x.fillRect(i*16,r*16,16,16)}});
 const fl=new T.Mesh(new T.PlaneGeometry(2*W,1.4).rotateX(-PI/2),new T.MeshStandardMaterial({map:ck,roughness:.7,polygonOffset:true,polygonOffsetFactor:-3}));
 fl.position.copy(PE).addScaledVector(TE,2.5);fl.position.y+=.07;fl.rotation.y=Math.atan2(TE.x,TE.z);g.add(fl);
 // stone balustrade on the cliff edge: piers with caps, steel balusters, two handrails; period lamp posts around the plaza
 const rail=new T.MeshStandardMaterial({color:0x9aa0a6,metalness:.85,roughness:.35}),stoneM=new T.MeshStandardMaterial({color:0xb9b4a8,roughness:.85,bumpMap:null}),a0=Math.atan2(TE.z,TE.x),pts=[],nb=62,m4=new T.Matrix4(),pq=new T.Quaternion(),ps_=new T.Vector3(),one=new T.Vector3(1,1,1);
 const pierG=mergeGeometries([new T.BoxGeometry(.5,1.25,.5).translate(0,.625,0),new T.BoxGeometry(.66,.12,.66).translate(0,1.31,0),new T.BoxGeometry(.58,.3,.58).translate(0,.15,0)]);
 const balG=new T.CylinderGeometry(.022,.022,.92,6).translate(0,.5,0),np=Math.ceil(nb/5);
 const piers=new T.InstancedMesh(pierG,stoneM,np),bals=new T.InstancedMesh(balG,rail,nb-np);let pi_=0,bi_=0;
 for(let i=0;i<nb;i++){const a=a0+lerp(-1.75,1.75,i/(nb-1)),x=PC.x+Math.cos(a)*(PR-.6),z=PC.z+Math.sin(a)*(PR-.6);pts.push(new T.Vector3(x,0,z));m4.makeTranslation(x,PC.y,z);if(i%5===0)piers.setMatrixAt(pi_++,m4);else bals.setMatrixAt(bi_++,m4)}
 piers.count=pi_;bals.count=bi_;piers.castShadow=bals.castShadow=true;piers.receiveShadow=true;g.add(piers,bals);
 {const tg=[];for(const [hy,rd] of[[1.08,.05],[.32,.03]]){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p.x,PC.y+hy,p.z)));tg.push(new T.TubeGeometry(c,120,rd,8))}const tb=new T.Mesh(mergeGeometries(tg),rail);tb.castShadow=true;g.add(tb)}
 {const nl=10,poleG=mergeGeometries([new T.CylinderGeometry(.1,.14,.5,10).translate(0,.25,0),new T.CylinderGeometry(.05,.08,4.4,10).translate(0,2.7,0),new T.CylinderGeometry(.12,.1,.18,10).translate(0,.55,0),new T.BoxGeometry(.06,.06,.9).translate(0,4.85,.4)]),
  hdG=new T.BoxGeometry(.5,.1,.26).translate(0,4.75,.85),lpM=new T.MeshStandardMaterial({color:0x26292d,metalness:.6,roughness:.45}),lhM=new T.MeshStandardMaterial({color:0x333,emissive:0xfff0d0,emissiveIntensity:0});emis.push([lhM,0,5]);
  const poles=new T.InstancedMesh(poleG,lpM,nl),heads=new T.InstancedMesh(hdG,lhM,nl),la=[a0+PI-1.5,a0+PI-1.1,a0+PI-.7,a0+PI+.7,a0+PI+1.1,a0+PI+1.5,a0-1.2,a0-.4,a0+.4,a0+1.2];
  la.forEach((a,k)=>{const rd=k<6?PR-1.6:PR-2.4;ps_.set(PC.x+Math.cos(a)*rd,PC.y+.03,PC.z+Math.sin(a)*rd);pq.setFromEuler(new T.Euler(0,Math.atan2(-Math.cos(a),-Math.sin(a))+0,0));m4.compose(ps_,pq,one);poles.setMatrixAt(k,m4);heads.setMatrixAt(k,m4)});
  poles.castShadow=true;g.add(poles,heads)}
 // arrivée au col : garage-chalet où l'on entre à moto (la nuit et les aurores restent)
 const at=(f,sd,y=0)=>PC.clone().addScaledVector(TE,f).addScaledVector(SDE,sd).setY(PC.y+y),ryF=Math.atan2(-TE.x,-TE.z),ryB=Math.atan2(TE.x,TE.z);
 const metal=new T.MeshStandardMaterial({color:0x8d9298,metalness:.8,roughness:.4});
 /* ---------- garage-chalet du col : on y entre à moto ---------- */
 {const G=new T.Group();G.position.copy(at(2,0));G.rotation.y=Math.atan2(TE.x,TE.z);g.add(G);GAR.g=G;
  const WX=4.8,DZ=10,WH=4.2,RH=6.5,DW=4.6,DH=3.7,TH=.2,EV=.7,F=.04,rr=LM.rr,ST=[];
  // boîtes aux UV en mètres : les textures gardent la même échelle quelle que soit la taille
  const bxG=(w,h,d)=>{const q=new T.BoxGeometry(w,h,d),uv=q.attributes.uv,S=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*S[f][0],uv.getY(i)*S[f][1])}return q};
  const add=(geo,m,x,y,z,o={})=>{const me=new T.Mesh(geo,m);me.position.set(x,y,z);if(o.ry)me.rotation.y=o.ry;if(o.rx)me.rotation.x=o.rx;if(o.rz)me.rotation.z=o.rz;me.castShadow=o.sh!==false;me.receiveShadow=true;(o.p||G).add(me);if(!o.dyn)ST.push(me);return me};
  const box=(w,h,d,m,x,y,z,o)=>add(bxG(w,h,d),m,x,y,z,o);
  const cyl=(r1,r2,h,m,x,y,z,o={})=>add(new T.CylinderGeometry(r1,r2,h,o.seg||16,1,!!o.open),m,x,y,z,o);
  // ---- textures (bois, sol, tôle) ----
  const boards=(W,H,n,base,gap,hor,seed)=>{const hc=bpCv(W,H,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);x.fillStyle='#202020';const s=(hor?h:w)/n;for(let k=0;k<=n;k++)hor?x.fillRect(0,k*s-2,w,4):x.fillRect(k*s-2,0,4,h)});
   const c=bpCv(W,H,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);const s=(hor?h:w)/n;for(let k=0;k<n;k++){const v=(rr()-.5)*30;x.fillStyle=`rgba(${v>0?255:0},${v>0?225:0},${v>0?190:0},${Math.abs(v)/170})`;hor?x.fillRect(0,k*s,w,s):x.fillRect(k*s,0,s,h)}
    for(let k=0;k<1400;k++){x.fillStyle=`rgba(${rr()<.55?'25,14,6':'255,236,205'},${.025+rr()*.05})`;const L=20+rr()*140;hor?x.fillRect(rr()*w,rr()*h,L,1+rr()*1.5):x.fillRect(rr()*w,rr()*h,1+rr()*1.5,L)}
    x.fillStyle=gap;for(let k=0;k<=n;k++)hor?x.fillRect(0,k*s-1.5,w,3):x.fillRect(k*s-1.5,0,3,h);for(let k=0;k<n*2;k++){const cx=rr()*w,cy=rr()*h;x.fillStyle='rgba(60,32,14,.55)';x.beginPath();x.ellipse(cx,cy,hor?7+rr()*5:3+rr()*3,hor?3+rr()*3:7+rr()*5,0,0,7);x.fill();x.fillStyle='rgba(30,15,5,.6)';x.beginPath();x.ellipse(cx,cy,2,2,0,0,7);x.fill()}});
   return[bpTx(c,true,.5,.5),bpNrm(hc,2.2,.5,.5)]};
  const [eW,eN]=boards(512,512,8,'#3b2a1d','rgba(8,5,2,.9)',false),[iW,iN]=boards(512,512,11,'#9c8164','rgba(70,40,18,.7)',true),[cW,cN]=boards(512,512,9,'#8a6342','rgba(40,22,10,.75)',false);
  const extM=new T.MeshStandardMaterial({map:eW,normalMap:eN,normalScale:new T.Vector2(.8,.8),roughness:.88}),intM=new T.MeshStandardMaterial({map:iW,normalMap:iN,normalScale:new T.Vector2(.5,.5),roughness:.62}),
   ceilM=new T.MeshStandardMaterial({map:cW,normalMap:cN,normalScale:new T.Vector2(.5,.5),roughness:.7}),trimM=new T.MeshStandardMaterial({color:0xe6dfcd,roughness:.6}),beamM=new T.MeshStandardMaterial({color:0x5b3b22,roughness:.75}),
   blackM=new T.MeshStandardMaterial({color:0x1a1b1d,metalness:.6,roughness:.45}),chromeM=new T.MeshStandardMaterial({color:0xdfe3e6,metalness:1,roughness:.18}),redM=new T.MeshStandardMaterial({color:0xb3170c,metalness:.35,roughness:.32}),
   woodM=new T.MeshStandardMaterial({map:iW,color:0xd6b48a,roughness:.55}),rubM=new T.MeshStandardMaterial({color:0x161616,roughness:.9}),leaM=new T.MeshStandardMaterial({color:0x5a2d17,roughness:.42,metalness:.05});
  const flT=tex(1024,1024,(x,w,h)=>{x.fillStyle='#5f6266';x.fillRect(0,0,w,h);for(let k=0;k<260;k++){const v=rr()<.5?'rgba(40,42,45,':'rgba(140,144,150,';x.fillStyle=v+(.03+rr()*.05)+')';x.beginPath();x.ellipse(rr()*w,rr()*h,20+rr()*90,10+rr()*60,rr()*3,0,7);x.fill()}
   for(let k=0;k<5;k++){x.fillStyle='rgba(15,12,8,.22)';x.beginPath();x.ellipse(380+rr()*260,380+rr()*300,10+rr()*28,6+rr()*18,rr()*3,0,7);x.fill()}
   x.strokeStyle='#d9a400';x.lineWidth=10;x.setLineDash([36,18]);x.strokeRect(w/2-140,w*.3,280,w*.42);x.setLineDash([]);x.fillStyle='rgba(255,255,255,.04)';for(let k=0;k<w;k+=102)x.fillRect(k,0,2,h)});
  flT.wrapS=flT.wrapT=T.ClampToEdgeWrapping;const floorM=new T.MeshStandardMaterial({map:flT,roughness:.28,metalness:0,envMapIntensity:1.2});
  const rfC=bpCv(256,256,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let k=0;k<8;k++){const g_=x.createLinearGradient(k*32,0,k*32+32,0);g_.addColorStop(0,'#808080');g_.addColorStop(.45,'#808080');g_.addColorStop(.5,'#ffffff');g_.addColorStop(.55,'#808080');x.fillStyle=g_;x.fillRect(k*32,0,32,h)}});
  const roofM=new T.MeshStandardMaterial({color:0x2a2d32,metalness:.6,roughness:.42,normalMap:bpNrm(rfC,3,1,1)}),snowM=new T.MeshStandardMaterial({color:0xeef2f6,roughness:.85});
  const sN=dzStone(512,512,{seed:19,rows:5,sw:90,str:1.6}),plM=new T.MeshStandardMaterial({map:sN.map,normalMap:sN.nrm,roughness:.9});sN.map.repeat.set(.6,.6);sN.nrm.repeat.set(.6,.6);
  // QL>0 : bardage en planches à recouvrement photographiées (Poly Haven weathered_plank_siding) et soubassement en moellons (old_stone_wall), chargés après coup
  if(QL>0){const ld=new T.TextureLoader(),sw_=(m,f,k,rp,srgb)=>ld.load('assets/ph/'+f,t=>{if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;t.repeat.set(rp,rp);m[k]=t;m.needsUpdate=true});
   sw_(extM,'weathered_plank_siding_diff.webp','map',.42,true);sw_(extM,'weathered_plank_siding_nor_gl.webp','normalMap',.42);extM.color.setRGB(1.25,1.18,1.1);extM.normalScale.set(1.3,1.3);
   sw_(plM,'old_stone_wall_diff.webp','map',.45,true);sw_(plM,'old_stone_wall_nor_gl.webp','normalMap',.45);plM.normalScale=new T.Vector2(1.4,1.4)}
  // ---- murs : bardage sombre dehors, lambris clair dedans, soubassement en pierre ----
  const wall=(w,h,x,y,z,ry,inner)=>{box(w,h,TH,extM,x,y,z,{ry});const nx=Math.sin(ry)*inner,nz=Math.cos(ry)*inner;box(w-.02,h-.06,.03,intM,x+nx*(TH/2+.016),y+.03,z+nz*(TH/2+.016),{ry,sh:false})};
  wall(DZ,WH,WX,WH/2,DZ/2,PI/2,-1);wall(DZ,WH,-WX,WH/2,DZ/2,PI/2,1);
  const sw=(2*WX-DW)/2;wall(sw,WH,WX-sw/2,WH/2,0,0,1);wall(sw,WH,-WX+sw/2,WH/2,0,0,1);box(DW,WH-DH,TH,extM,0,DH+(WH-DH)/2,0);
  box(.34,.62,DZ+.34,plM,WX,.31,DZ/2);box(.34,.62,DZ+.34,plM,-WX,.31,DZ/2);for(const sd of[-1,1])box(sw+.17,.62,.34,plM,sd*(WX-sw/2+.085),.31,0);
  for(const x of[-1,1])for(const z of[0,DZ])box(.22,WH-.6,.22,trimM,x*(WX+.02),WH/2+.3,z);
  // pignons (bardage) et toit en tôle à joints debout, neige, rives
  const tri=new T.Shape();tri.moveTo(-WX-.1,0);tri.lineTo(WX+.1,0);tri.lineTo(0,RH-WH);tri.lineTo(-WX-.1,0);const tg=new T.ExtrudeGeometry(tri,{depth:TH,bevelEnabled:false});
  add(tg,extM,0,WH,-TH/2);
  const rL=Math.hypot(WX+EV,RH-WH),ra=Math.atan2(RH-WH,WX+EV);
  for(const sd of[-1,1]){const r=new T.Group();r.position.set(0,RH+.04,DZ/2);r.rotation.z=-sd*ra;G.add(r);const o={p:r};
   box(rL,.12,DZ+1.3,roofM,sd*rL/2,0,0,o);box(rL*.9,.09,DZ+1.1,snowM,sd*rL*.47,.1,0,o);add(new T.CylinderGeometry(.06,.06,DZ+1.1,8).rotateX(PI/2),snowM,sd*rL*.93,.11,0,o);
   box(rL,.22,.05,trimM,sd*rL/2,-.08,(DZ+1.3)/2,o);box(rL,.22,.05,trimM,sd*rL/2,-.08,-(DZ+1.3)/2,o);box(.05,.22,DZ+1.3,trimM,sd*rL,-.08,0,o);
   const ce=new T.Group();ce.position.set(0,-.3,0);r.add(ce);box(rL-.6,.03,DZ-.1,ceilM,sd*(rL-.6)/2,0,0,{p:ce,sh:false})}
  box(.26,.2,DZ+1.35,roofM,0,RH+.12,DZ/2);
  if(QL>0){// chevrons apparents sous l'avant-toit, pannes qui dépassent des pignons, cheminée en pierre avec chapeau, poutre de rive sculptée
   for(const sd of[-1,1])for(let z=-.5;z<=DZ+.5;z+=.9){const r=new T.Group();r.position.set(0,RH+.04,z);r.rotation.z=-sd*ra;G.add(r);box(rL+.05,.16,.12,beamM,sd*(rL/2+.05),-.17,0,{p:r})}
   for(const f of[.2,.5,.8])for(const sd of[-1,1]){const x=sd*(WX+EV)*f,y=RH-(RH-WH)*f*((WX+EV)/(WX+EV))+.02;box(.2,.24,DZ+2.1,beamM,x,y-.18,DZ/2)}
   box(.75,2.6,.75,plM,-WX*.45,RH-.2,DZ*.7);box(.92,.12,.92,blackM,-WX*.45,RH+1.15,DZ*.7);for(const q of[-1,1])box(.08,.3,.08,blackM,-WX*.45+q*.36,RH+1.0,DZ*.7+q*.36);}
  // charpente intérieure : entraits, faîtière
  for(const z of[1.6,5,8.4])box(2*WX-.1,.26,.2,beamM,0,WH-.13,z);box(.2,.26,DZ-.1,beamM,0,RH-.42,DZ/2);
  // rideau métallique (animé), coffre, encadrement
  const dT=tex(256,512,(x,w,h)=>{const g_=x.createLinearGradient(0,0,0,16);x.fillStyle='#5a6067';x.fillRect(0,0,w,h);for(let k=0;k<32;k++){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,k*16+13,w,3);x.fillStyle='rgba(255,255,255,.28)';x.fillRect(0,k*16,w,2)}x.fillStyle='rgba(80,40,20,.15)';for(let k=0;k<80;k++)x.fillRect(rr()*w,rr()*h,2+rr()*10,1)});
  const dM=new T.MeshStandardMaterial({map:dT,metalness:.45,roughness:.62}),door=new T.Mesh(new T.PlaneGeometry(DW-.1,DH).translate(0,-DH/2,0),dM);door.position.set(0,DH,.02);door.rotation.y=PI;door.castShadow=true;G.add(door);GAR.door=door;
  const dB=door.clone();dB.rotation.y=0;dB.position.z=-.02;G.add(dB);GAR.doorB=dB;box(DW+.3,.5,.5,blackM,0,DH+.22,.38);
  for(const x of[-1,1])box(.2,DH+.1,.26,trimM,x*(DW/2+.1),DH/2,-.04);box(DW+.6,.2,.26,trimM,0,DH+.1,-.04);
  // fenêtres : encadrements crème, croisillons, lumière chaude (dehors et dedans)
  const glM=new T.MeshStandardMaterial({color:0x2a2216,emissive:0xffc070,emissiveIntensity:0,roughness:.15});emis.push([glM,0,.75]);
  for(const [sd,z] of[[1,8.1],[-1,1.3]])for(const io of[1,-1]){const x=sd*(WX+io*(TH/2+.05)),ry=sd*io*PI/2;add(new T.PlaneGeometry(1.4,1.05),io>0?glM:GAR.wiM||(GAR.wiM=new T.MeshStandardMaterial({color:0x0a1216,roughness:.06,metalness:.3,emissive:0x0b1a24,emissiveIntensity:.6})),x,2.25,z,{ry,sh:false});
   const fx=sd*(WX+io*(TH/2+.08));box(.08,.12,1.62,trimM,fx,2.84,z,{sh:false});box(.08,.12,1.62,trimM,fx,1.66,z,{sh:false});box(.08,1.3,.12,trimM,fx,2.25,z-.75,{sh:false});box(.08,1.3,.12,trimM,fx,2.25,z+.75,{sh:false});box(.06,1.1,.05,trimM,fx,2.25,z,{sh:false});box(.06,.05,1.45,trimM,fx,2.25,z,{sh:false});
   if(io>0)box(.22,.06,1.7,trimM,sd*(WX+.15),1.58,z)}
  // enseigne néon et appliques
  const nT=tex(1024,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.font='italic 800 150px "Saira Condensed","Arial Narrow",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='#ff3b1f';x.shadowBlur=26;x.strokeStyle='#ff6a4d';x.lineWidth=9;x.strokeText("L'ATELIER",w/2,h/2+6);x.shadowBlur=0;x.strokeStyle='#ffe2d8';x.lineWidth=3;x.strokeText("L'ATELIER",w/2,h/2+6)});
  const nM=new T.MeshBasicMaterial({map:nT,transparent:true,depthWrite:false,color:new T.Color(2.4,2.1,2.1),toneMapped:false,fog:false});add(new T.PlaneGeometry(3.6,.9),nM,0,DH+1.05,-.16,{ry:PI,sh:false,dyn:true});GAR.neon=nM;
  box(3.9,1.05,.06,blackM,0,DH+1.05,-.12);
  const lpM=new T.MeshStandardMaterial({color:0x1a1a1a,emissive:0xffcf88,emissiveIntensity:0});emis.push([lpM,0,3.2]);
  for(const x of[-1,1]){const lx=x*(DW/2+.7);box(.06,.06,.32,blackM,lx,2.95,-.25);box(.22,.3,.22,lpM,lx,2.8,-.42,{sh:false});box(.28,.05,.28,blackM,lx,2.98,-.42);cyl(.02,.07,.08,blackM,lx,3.04,-.42)}
  // bois de chauffage sous l'avant-toit (côté droit)
  {const lg=new T.CylinderGeometry(.075,.075,.42,7).rotateZ(PI/2),lgM=new T.MeshStandardMaterial({color:0x6e4a2c,roughness:.95}),lgE=new T.MeshStandardMaterial({color:0xc49a6a,roughness:.9});
   for(let r=0;r<6;r++)for(let k=0;k<26;k++){const zz=1.4+k*.16+(r%2)*.08,yy=.68+r*.14;add(lg,lgM,-(WX+.42),yy,zz,{rz:0,ry:PI/2+(rr()-.5)*.08})}box(.5,.08,4.4,beamM,-(WX+.42),.6,3.5)}
   // baie vitrée du fond : 4 vantaux, les 2 du milieu coulissent ; pignon vitré ; terrasse avec brasero
   {const glzM=new T.MeshStandardMaterial({color:0x0d171b,roughness:.04,metalness:.2,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.8}),zG=DZ-.04,PW=WX/2;
    box(2*WX+.24,.1,.34,blackM,0,.05,zG);box(2*WX+.24,.18,.3,blackM,0,WH-.09,zG);for(const x of[-WX,WX])box(.14,WH,.3,blackM,x,WH/2,zG);for(const x of[-PW,PW])box(.08,WH-.2,.1,blackM,x,WH/2,zG+.08);
    for(const sd of[-1,1]){add(new T.PlaneGeometry(PW-.08,WH-.26),glzM,sd*(WX-PW/2),WH/2,zG+.08,{sh:false});box(PW-.1,.06,.06,blackM,sd*(WX-PW/2),WH/2-.2,zG+.08,{sh:false})}
    GAR.sl=[];for(const sd of[-1,1]){const q=new T.Group();q.position.set(sd*PW/2,0,zG-.07);q.userData.x0=PW/2;G.add(q);GAR.sl.push(q);const o={p:q,dyn:true,sh:false};add(new T.PlaneGeometry(PW-.1,WH-.3),glzM,0,WH/2,0,o);
     box(PW,.07,.06,blackM,0,.12,0,o);box(PW,.07,.06,blackM,0,WH-.15,0,o);for(const e of[-1,1])box(.07,WH-.28,.06,blackM,e*(PW/2-.035),WH/2,0,o);box(.03,.5,.05,chromeM,-sd*(PW/2-.14),1.1,-.05,o)}
    const gt=new T.Shape();gt.moveTo(-WX,0);gt.lineTo(WX,0);gt.lineTo(0,RH-WH-.02);gt.lineTo(-WX,0);add(new T.ShapeGeometry(gt),glzM,0,WH,zG,{sh:false});
    for(const x of[-PW,0,PW]){const h=(RH-WH)*(1-Math.abs(x)/WX);box(.08,h,.1,blackM,x,WH+h/2,zG)}const sl=Math.atan2(RH-WH,WX),sL=Math.hypot(WX,RH-WH);for(const sd of[-1,1])box(sL,.12,.12,blackM,sd*WX/2,WH+(RH-WH)/2,zG,{rz:-sd*sl});
    // terrasse : platelage, deux fauteuils face à la vallée, brasero
    box(2*WX+.2,.08,2.6,beamM,0,.04,DZ+1.35);for(let k=0;k<13;k++)box(.02,.005,2.6,blackM,-WX+k*.8,.085,DZ+1.35,{sh:false});
    for(const sd of[-1,1]){const cx=sd*1.7,cz=DZ+1.5,q=new T.Group();q.position.set(cx,.08,cz);q.rotation.y=-sd*.35;G.add(q);const o={p:q};
     box(.7,.06,.6,woodM,0,.38,0,o);box(.7,.75,.06,woodM,0,.72,.34,{p:q,rx:-.32});for(const e of[-1,1]){box(.08,.06,.75,woodM,e*.38,.62,.05,o);box(.06,.6,.06,woodM,e*.38,.3,-.25,o);box(.06,.42,.06,woodM,e*.38,.21,.3,o)}}
    const bp=new T.Group();bp.position.set(0,.08,DZ+2.15);G.add(bp);cyl(.42,.32,.32,blackM,0,.16,0,{p:bp,seg:20});cyl(.44,.44,.04,blackM,0,.33,0,{p:bp,seg:20,open:true});
    for(let k=0;k<5;k++){const a=k*1.25;add(new T.CylinderGeometry(.05,.05,.55,6).rotateZ(PI/2),new T.MeshStandardMaterial({color:0x4a2c18,roughness:.95}),Math.cos(a)*.12,.36,Math.sin(a)*.12,{p:bp,ry:a})}
    GAR.pit=G.localToWorld(new T.Vector3(0,.42,DZ+2.15))}
  // ---- intérieur ----
  box(2*WX-TH-.02,.02,DZ-TH-.02,floorM,0,F,DZ/2,{sh:false});
  // suspensions industrielles (abat-jour émaillé, ampoule qui brille)
  const shM=new T.MeshStandardMaterial({color:0x23403a,metalness:.5,roughness:.4,side:T.DoubleSide}),inM=new T.MeshBasicMaterial({color:new T.Color(1.15,1.02,.85),side:T.BackSide,toneMapped:false}),buM=new T.MeshBasicMaterial({color:new T.Color(2.8,2.4,1.7),toneMapped:false});
  for(const z of[2.4,5,7.6]){cyl(.008,.008,RH-.6-3.55,blackM,0,(RH-.6+3.55)/2,z,{sh:false,seg:6});cyl(.05,.33,.26,shM,0,3.42,z,{open:true,seg:24});cyl(.05,.32,.25,inM,0,3.42,z,{open:true,seg:24,sh:false});add(new T.SphereGeometry(.07,12,8),buM,0,3.3,z,{sh:false})}
  // établi (bois massif, pieds acier, étau, tiroirs) et panneau d'outils
  const bx0=(WX-.55);box(.82,.07,4.2,woodM,bx0,.95,4.6);box(.84,.05,4.1,blackM,bx0,.25,4.6);for(const z of[2.6,6.6])for(const dx of[-.34,.34])box(.06,.9,.06,blackM,bx0+dx,.47,z);
  for(let k=0;k<3;k++){box(.72,.22,.9,redM,bx0,.78-k*.24,5.9);box(.02,.03,.35,chromeM,bx0-.37,.79-k*.24,5.9,{sh:false})}
  box(.2,.12,.28,blackM,bx0-.32,1.05,3.1);box(.06,.16,.3,blackM,bx0-.46,1.06,3.1);box(.06,.16,.3,blackM,bx0-.2,1.06,3.1);add(new T.CylinderGeometry(.012,.012,.36,6).rotateX(PI/2),chromeM,bx0-.55,1.03,3.1);
  cyl(.07,.07,.2,redM,bx0,1.09,4.2);cyl(.02,.03,.12,chromeM,bx0,1.23,4.2);box(.45,.18,.24,redM,bx0+.05,1.08,5.2);box(.4,.02,.2,blackM,bx0+.05,1.18,5.2);
  const pT=tex(1024,512,(x,w,h)=>{x.fillStyle='#cfc8b8';x.fillRect(0,0,w,h);x.fillStyle='rgba(0,0,0,.22)';for(let i=12;i<w;i+=24)for(let j=12;j<h;j+=24){x.beginPath();x.arc(i,j,2.6,0,7);x.fill()}
   const sh=()=>{x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=6;x.shadowOffsetX=3;x.shadowOffsetY=4};sh();const steel=(a,b)=>{const g_=x.createLinearGradient(a,0,b,0);g_.addColorStop(0,'#6d737a');g_.addColorStop(.5,'#d7dce0');g_.addColorStop(1,'#80868d');return g_};
   for(let k=0;k<7;k++){const cx=60+k*44,L=150+k*16;x.save();x.translate(cx,40);x.fillStyle=steel(-7,7);x.beginPath();x.roundRect(-7,18,14,L,7);x.fill();x.beginPath();x.arc(0,14,17,0,7);x.fill();x.beginPath();x.arc(0,L+22,15,0,7);x.fill();x.fillStyle='#cfc8b8';x.shadowColor='transparent';x.fillRect(-6,-6,12,16);x.beginPath();x.arc(0,L+22,7,0,7);x.fill();sh();x.restore()}
   [['#c4150b',0],['#e6b800',1],['#c4150b',2],['#1d5fbf',3],['#e6b800',4]].forEach(([c,k])=>{const cx=420+k*42;x.fillStyle=c;x.beginPath();x.roundRect(cx-11,40,22,90,9);x.fill();x.fillStyle=steel(cx-3,cx+3);x.fillRect(cx-3,128,6,110+k*8)});
   for(let k=0;k<2;k++){const cx=680+k*110;x.fillStyle='#6b4a2d';x.beginPath();x.roundRect(cx-8,70,16,190,6);x.fill();x.fillStyle=steel(cx-40,cx+40);x.beginPath();x.roundRect(cx-42,48,84,30,6);x.fill()}
   x.fillStyle='#c4150b';x.beginPath();x.roundRect(890,60,90,150,10);x.fill();x.fillStyle='#222';x.fillRect(905,90,60,10);x.fillRect(905,130,60,10);x.fillStyle=steel(880,990);x.beginPath();x.roundRect(860,300,140,26,8);x.fill();
   for(let k=0;k<6;k++){x.fillStyle=k%2?'#2a5ea8':'#c4150b';x.beginPath();x.roundRect(60+k*130,350,96,60,8);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.fillRect(66+k*130,356,84,8)}});
  add(new T.PlaneGeometry(3.9,1.95),new T.MeshStandardMaterial({map:pT,roughness:.8}),(WX-TH/2-.04),2.15,4.6,{ry:-PI/2,sh:false});box(.06,.06,4,blackM,(WX-TH/2-.06),3.16,4.6,{sh:false});
  box(.34,.04,2.2,woodM,(WX-.3),3.32,3.6);for(let k=0;k<6;k++)cyl(.08,.08,.18,[redM,blackM,chromeM][k%3],(WX-.3),3.44,2.7+k*.36,{seg:12});
  // servante d'atelier : six tiroirs, poignées chromées, roulettes
  {const sx=(WX-.5),sz=7.7;box(.6,1,1.05,redM,sx,F+.54,sz);box(.64,.05,1.09,blackM,sx,F+1.06,sz);for(let k=0;k<6;k++){box(.02,.12,.95,redM,sx-.31,F+.2+k*.15,sz,{sh:false});box(.03,.025,.5,chromeM,sx-.33,F+.23+k*.15,sz,{sh:false})}
   for(const dz of[-.42,.42])for(const dx of[-.22,.22])cyl(.035,.035,.04,blackM,sx+dx,F+.02,sz+dz,{seg:10})}
  // pneus empilés près de la porte, cric, bidons
  {const tyG=new T.TorusGeometry(.3,.11,10,24).rotateX(PI/2);for(let k=0;k<4;k++)add(tyG,rubM,(WX-.55),F+.11+k*.22,1.0);for(let k=0;k<3;k++)cyl(.11,.11,.32,[redM,chromeM,new T.MeshStandardMaterial({color:0x2c6e3a,metalness:.4,roughness:.4})][k],(WX-.4),F+.16,1.75+k*.26,{seg:14})}
  // poêle à bois dans l'angle, conduit qui monte au plafond
  {const stM=new T.MeshStandardMaterial({color:0x151515,metalness:.55,roughness:.5}),px=(WX-.65),pz=DZ-.75;cyl(.34,.38,.9,stM,px,F+.55,pz,{seg:20});cyl(.38,.38,.05,stM,px,F+1.02,pz,{seg:20});for(const a of[0,2.1,4.2])box(.05,.12,.05,stM,px+Math.cos(a)*.3,F+.06,pz+Math.sin(a)*.3);
   cyl(.085,.085,3.4,stM,px,F+1.05+1.7,pz,{seg:12});const fireM=new T.MeshBasicMaterial({color:new T.Color(3,1.3,.35),toneMapped:false});add(new T.PlaneGeometry(.3,.22),fireM,px-.25,F+.58,pz-.24,{ry:PI/2+.8,sh:false,dyn:true});GAR.fire=fireM;
   box(1.2,.02,1.1,new T.MeshStandardMaterial({color:0x3a3a3a,roughness:.8}),px-.1,F+.012,pz-.05,{sh:false})}
  // galerie de projets : cadres noirs, passe-partout, légende
  const frameM=new T.MeshStandardMaterial({color:0x111111,roughness:.45}),matM=new T.MeshStandardMaterial({color:0xf2efe8,roughness:.8});GAR.pics=[];GAR.ph=GAR.ph||tex(2,2,(x)=>{x.fillStyle='#888';x.fillRect(0,0,2,2)});
  GAR.hit=[];[['ktube-0','Ktube',3.05,0],['wonders-0','Escape game',4.9,1],['osteo-0','Site ostéopathe',6.75,2],['gestimmo-0','GestImmo',8.6,3]].forEach(([n,cap,z,j])=>{const X=-(WX-.12);box(.05,1.21,1.7,frameM,X+.025,2.45,z,{sh:false});box(.01,1.09,1.58,matM,X+.055,2.45,z,{sh:false});
   const pm=new T.MeshStandardMaterial({color:0x222,roughness:.5,emissive:0xffffff,emissiveIntensity:0,map:GAR.ph,emissiveMap:GAR.ph});const pq_=add(new T.PlaneGeometry(1.4,.88),pm,X+.062,2.48,z,{ry:PI/2,sh:false,dyn:true});pq_.userData.pj=n.split('-')[0];pq_.userData.onPick=o=>{const j=PRJ.findIndex(q=>q.k===o.userData.pj);if(j>=0)enterPR(j)};pq_.userData.onHover=(o,h)=>{o.material.emissiveIntensity=h?.75:.3};GAR.hit.push(pq_);GAR.pics.push([pm,'assets/proj/'+n+'.webp']);
   const ct=tex(512,64,(c,w,h)=>{c.fillStyle='#1a1a1a';c.fillRect(0,0,w,h);c.fillStyle='#e9e4d8';c.font='600 34px Saira,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(cap,w/2,h/2+2)});add(new T.PlaneGeometry(.9,.11),new T.MeshStandardMaterial({map:ct,roughness:.6}),X+.03,1.72,z,{ry:PI/2,sh:false})});
  // coin salon : canapé chesterfield, table basse, tapis
  {const sx=1.6,sz=DZ-.95,rb=(w,h,d,m,x,y,z)=>add(new RoundedBoxGeometry(w,h,d,3,Math.min(w,h,d)*.3),m,x,y,z);rb(2.3,.42,.9,leaM,sx,F+.24,sz);for(const dx of[-.55,.55])rb(1.05,.2,.78,leaM,sx+dx,F+.52,sz+.02);rb(2.3,.62,.26,leaM,sx,F+.7,sz+.36);for(const dx of[-1.2,1.2])rb(.26,.66,.92,leaM,sx+dx,F+.4,sz);
   const rgT=tex(256,256,(x,w,h)=>{x.fillStyle='#6d1d14';x.fillRect(0,0,w,h);x.strokeStyle='#d9b46a';x.lineWidth=6;x.strokeRect(14,14,w-28,h-28);x.strokeStyle='rgba(20,10,5,.6)';x.lineWidth=3;x.strokeRect(32,32,w-64,h-64);for(let k=0;k<5;k++){x.fillStyle='rgba(217,180,106,.5)';x.beginPath();x.arc(w/2,h/2,18+k*16,0,7);x.stroke()}});
   add(new T.PlaneGeometry(2.6,1.7).rotateX(-PI/2),new T.MeshStandardMaterial({map:rgT,roughness:.95}),sx,F+.012,sz-1.3,{sh:false});box(1.1,.05,.6,woodM,sx,F+.42,sz-1.3);for(const dx of[-.48,.48])for(const dz of[-.24,.24])box(.04,.4,.04,blackM,sx+dx,F+.2,sz-1.3+dz);
   const hm=new T.Mesh(new T.SphereGeometry(.17,20,14),new T.MeshStandardMaterial({color:0x101112,metalness:.35,roughness:.2}));hm.scale.set(1,1.1,1.18);hm.position.set(sx+.25,F+.62,sz-1.3);hm.castShadow=true;G.add(hm);ST.push(hm)}
  // étagère à casques (mur gauche)
  {const hlM=new T.MeshStandardMaterial({color:0x111214,metalness:.3,roughness:.22});[[WX-.5,F+1.28,7.6,hlM],[WX-.6,1.18,6.4,redM]].forEach(([x,y,z,m])=>{const h=new T.Mesh(new T.SphereGeometry(.18,20,14),m);h.scale.set(1,1.1,1.18);h.position.set(x,y,z);h.rotation.y=-1.2;h.castShadow=true;G.add(h);ST.push(h)})}
  // cale de roue rouge au bout du tapis, sous la roue avant
  box(.42,.05,.7,redM,0,F+.03,6.6);
  // fusion des objets fixes par matériau : quelques appels de rendu au lieu de centaines
  {G.updateMatrixWorld(true);const inv=new T.Matrix4().copy(G.matrixWorld).invert(),by=new Map();for(const me of ST){if(Array.isArray(me.material))continue;const k=me.material;if(!by.has(k))by.set(k,[]);by.get(k).push(me)}
   for(const [m,L] of by){if(L.length<2)continue;const gs=[];let sh=false;for(const me of L){me.updateMatrixWorld(true);let q=me.geometry.index?me.geometry.toNonIndexed():me.geometry.clone();for(const a of Object.keys(q.attributes))if(a!=='position'&&a!=='normal'&&a!=='uv')q.deleteAttribute(a);q.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,me.matrixWorld));gs.push(q);sh=sh||me.castShadow;me.parent.remove(me)}
    const mg=mergeGeometries(gs);if(!mg){continue}const o=new T.Mesh(mg,m);o.castShadow=sh;o.receiveShadow=true;G.add(o)}}
  GAR.lp=G.localToWorld(new T.Vector3(0,3.25,5));GAR.light=ZL;
  GAR.cp=G.localToWorld(new T.Vector3(2.7,1.95,1.5));GAR.cl=G.localToWorld(new T.Vector3(-4.2,1.95,6.4));GAR.cp2=G.localToWorld(new T.Vector3(-1.5,1.75,3.2));GAR.cl2=G.localToWorld(new T.Vector3(.5,3.1,18));GAR.d=19.95;GAR.np=new T.Vector3();GAR.cx=new T.Vector3();GAR.ce1=G.localToWorld(new T.Vector3(-1.3,2.2,1.1));GAR.ce2=G.localToWorld(new T.Vector3(-1,1.9,-8.5));GAR.nq=new T.Quaternion();
   {const bz=(a,b,c,d,t,o)=>{const u=1-t;return o.set(u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],0,u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1])};
    GAR.pth=(e,o)=>e<.5?bz([0,5.95],[0,7.3],[2.9,7.3],[2.9,5.4],e/.5,o):bz([2.9,5.4],[2.9,2.4],[0,.8],[0,-14],(e-.5)/.5,o)}}
 /* ---------- flambeaux le long de la dernière ligne droite (s'allument au passage) + brasero ---------- */
 {const P=[],sI=[],sc=[],m4=new T.Matrix4(),pt=[];
  for(let k=0;k<10;k++){const sk=L-26-5-k*11,u=sk/L,p=curve.getPointAt(u),tg=curve.getTangentAt(u).setY(0).normalize(),n=new T.Vector3(-tg.z,0,tg.x);for(const sd of[-1,1]){const q=p.clone().addScaledVector(n,sd*(W+1.1));pt.push(q.clone());P.push(q.clone().setY(q.y+1.86));sI.push(sk-34);sc.push(.62)}}
  for(const sd of[-1,1]){const q=at(.4,sd*3.05,0);pt.push(q.clone());P.push(q.clone().setY(q.y+1.86));sI.push(L-26-6);sc.push(.62)}
  const poG=mergeGeometries([new T.CylinderGeometry(.03,.05,1.72,8).translate(0,.86,0),new T.CylinderGeometry(.17,.08,.24,10,1,true).translate(0,1.8,0),new T.TorusGeometry(.17,.018,6,16).rotateX(PI/2).translate(0,1.92,0),new T.CylinderGeometry(.09,.11,.08,8).translate(0,.04,0)]);
  const po=new T.InstancedMesh(poG,new T.MeshStandardMaterial({color:0x1c1b1a,metalness:.7,roughness:.5,side:T.DoubleSide}),pt.length);pt.forEach((q,i)=>{m4.makeTranslation(q.x,q.y,q.z);po.setMatrixAt(i,m4)});po.castShadow=true;g.add(po);
  P.push(GAR.pit.clone(),GAR.pit.clone().add(new T.Vector3(.12,0,.05)),GAR.pit.clone().add(new T.Vector3(-.1,0,-.06)));sI.push(-1,-1,-1);sc.push(1.1,.8,.75);
  const n=P.length,b=new T.PlaneGeometry(1,1).translate(0,.5,0),of=new Float32Array(n*3),ig=new Float32Array(n),sa=new Float32Array(n);P.forEach((p,i)=>{of.set([p.x,p.y,p.z],i*3);sa[i]=sc[i]});
  const aO=new T.InstancedBufferAttribute(of,3),aI=new T.InstancedBufferAttribute(ig,1),aS=new T.InstancedBufferAttribute(sa,1);aI.setUsage(T.DynamicDrawUsage);
  const mk=(geo)=>{const q=new T.InstancedBufferGeometry();q.index=geo.index;q.setAttribute('position',geo.attributes.position);q.setAttribute('uv',geo.attributes.uv);q.setAttribute('ofs',aO);q.setAttribute('ign',aI);q.setAttribute('sc',aS);q.instanceCount=n;return q};
  const fm=new T.ShaderMaterial({uniforms:{uT:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:'attribute vec3 ofs;attribute float ign,sc;varying vec2 vU;varying float vI,vS;void main(){vU=uv;vI=ign;vS=ofs.x*.37+ofs.z*.71;vec4 mv=viewMatrix*vec4(ofs,1.);float k=sc*(.3+.7*ign)*step(.01,ign);mv.xy+=position.xy*vec2(.55,1.)*k;gl_Position=projectionMatrix*mv;}',
   fragmentShader:'uniform float uT;varying vec2 vU;varying float vI,vS;void main(){float y=vU.y,x=(vU.x-.5)*2.,t=uT*1.6+vS;x+=sin(y*5.-t*7.)*.2*y+sin(y*11.-t*13.)*.08*y;float w=mix(.8,.02,pow(y,.75))*(.85+.15*sin(t*9.+y*4.));float d=abs(x)/w;float a=(1.-smoothstep(.3,1.,d))*smoothstep(0.,.1,y)*(1.-smoothstep(.5,1.,y+.12*sin(t*5.3)));float c=(1.-smoothstep(0.,.55,d))*(1.-smoothstep(.05,.55,y));gl_FragColor=vec4(mix(vec3(1.,.26,.03),vec3(1.,.8,.4),c)*a*vI*2.4,1.);}'});
  const gm=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:'attribute vec3 ofs;attribute float ign,sc;varying vec2 vU;varying float vI;void main(){vU=uv;vI=ign;vec3 p=ofs+vec3(position.x,0.,-position.y+.5)*vec3(6.5*sc,0.,6.5*sc);p.y=ofs.y-1.79+.09;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
   fragmentShader:'varying vec2 vU;varying float vI;void main(){float r=length(vU-.5)*2.;float a=pow(max(0.,1.-r),2.2)*.32*vI;gl_FragColor=vec4(vec3(1.,.45,.14)*a,1.);}'});
  const fo=new T.Mesh(mk(b),fm),go=new T.Mesh(mk(b),gm);fo.frustumCulled=go.frustumCulled=false;fo.renderOrder=2;g.add(go,fo);
  Object.assign(FL,{n,P,sI:Float32Array.from(sI),aI,ig,m:fm})}

 
 // fireworks pool
 const NPt=MOB?1600:3600,pos=new Float32Array(NPt*3),col=new Float32Array(NPt*3),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(col,3));
 const pm2=new T.PointsMaterial({size:MOB?2:1.7,map:puffT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false});
 const pts2=new T.Points(geo,pm2);FW.pm=pm2;pts2.frustumCulled=false;S.add(pts2);const lp2=new Float32Array(NPt*6),lc2=new Float32Array(NPt*6),lgeo=new T.BufferGeometry();lgeo.setAttribute('position',new T.BufferAttribute(lp2,3));lgeo.setAttribute('color',new T.BufferAttribute(lc2,3));
 const ls=new T.LineSegments(lgeo,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));ls.frustumCulled=false;S.add(ls);
 Object.assign(FW,{lp:lp2,lc:lc2,lgeo,pos,col,geo,n:NPt,vel:new Float32Array(NPt*3),life:new Float32Array(NPt),base:new Float32Array(NPt*3),next:0,SDE});
 {const n=MOB?500:1100,gp=new Float32Array(n*3),gc=new Float32Array(n*3),gg2=new T.BufferGeometry();gg2.setAttribute('position',new T.BufferAttribute(gp,3));gg2.setAttribute('color',new T.BufferAttribute(gc,3));
  const gm=new T.PointsMaterial({size:.22,map:puffT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending});const gpts=new T.Points(gg2,gm);gpts.frustumCulled=false;S.add(gpts);
  Object.assign(GB,{pos:gp,col:gc,geo:gg2,n,vel:new Float32Array(n*3),life:new Float32Array(n),base:new Float32Array(n*3),next:0})}
 // spark fountains in front of the letters
 FIN.gerbs=[];for(let i=0;i<6;i++){const q=PC.clone().addScaledVector(TE,1).addScaledVector(SDE,(i<3?-1:1)*(3.4+(i%3)*1.9));q.y=PC.y+.15;FIN.gerbs.push(q);const c=new T.Mesh(new T.CylinderGeometry(.16,.2,.3,12),graph);c.position.copy(q);c.position.y-=.02;g.add(c)}}
const _g2=new T.Vector3();const FWC=[[1,.25,.12],[1,.85,.5],[.9,.95,1],[1,.5,.15],[.5,.8,1]];
const fwQ=(P,p,v,l,c)=>{const i=P.next;P.next=(P.next+1)%P.n;P.pos.set([p.x,p.y,p.z],i*3);P.vel.set(v,i*3);P.life[i]=l;P.base.set(c,i*3)},fwP=(p,v,l,c)=>fwQ(FW,p,v,l,c);
function burst(c){const cc=FWC[(rnd()*FWC.length)|0],c2=FWC[(rnd()*FWC.length)|0],cnt=MOB?150:300,sp=9+rnd()*7,ring=rnd()<.3;
 for(let k=0;k<cnt;k++){let u=rnd()*2-1;if(ring)u*=.12;const a=rnd()*PI*2,r=Math.sqrt(1-u*u),s2=sp*(.8+rnd()*.2);fwP(c,[r*Math.cos(a)*s2,u*s2+2,r*Math.sin(a)*s2],1.7+rnd()*.9,k%3?cc:c2)}
 boom(cam.position.distanceTo(c)/340,.3+rnd()*.15)}
function fireworks(dt,on){if(!FW.n)return;FW.t-=dt;
 if(on&&FW.t<=0){FW.t=FW.salvo>0?.22:.4+rnd()*.8;if(FW.salvo>0)FW.salvo--;const c=new T.Vector3();if(FW.d2){c.copy(PE).addScaledVector(FW.sv,40+rnd()*25).addScaledVector(TE,(rnd()-.5)*50);c.y=PC.y+5+rnd()*7}else{c.copy(PC).addScaledVector(TE,26+rnd()*34).addScaledVector(FW.SDE,(rnd()-.5)*60);c.y=PC.y+13+rnd()*14;if(FW.lo){c.copy(PC).addScaledVector(TE,34+rnd()*40).addScaledVector(FW.SDE,(rnd()-.5)*46);c.y=PC.y+1.5+rnd()*7}}
  FW.rk.push({p:c.clone().setY(c.y-24),v:new T.Vector3(0,24/1.05,0),t:1.05,c})}
 for(let j=FW.rk.length-1;j>=0;j--){const r=FW.rk[j];r.t-=dt;r.p.addScaledVector(r.v,dt);fwP(r.p,[(rnd()-.5)*.6,-1-rnd(),(rnd()-.5)*.6],.45,[1,.7,.4]);if(r.t<=0){burst(r.c);FW.rk.splice(j,1)}}
 // gerbs: golden sparks
 if(on&&FIN.gerbs)FIN.gerbs.forEach((q0,gi)=>{const q=FW.d2?_g2.copy(PE).addScaledVector(TE,(gi-2.5)*3.2-1).addScaledVector(FW.sv,6.5).setY(PC.y+.15):q0;let e=dt*(MOB?40:80);while(e>0){if(e<1&&rnd()>e)break;e--;fwQ(GB,q,[(rnd()-.5)*1.4,6+rnd()*4,(rnd()-.5)*1.4],.8+rnd()*.6,[1,.62,.25])}})
 for(const P of[FW,GB]){if(!P.n)continue;const gain=P===FW?1.5+(1-NIGHT)*4:1.6+(1-NIGHT)*2,gr=P===FW?7:9.8;let any=false;for(let i=0;i<P.n;i++){const l=P.life[i];if(l<=0){if(P.col[i*3]!==0){P.col[i*3]=P.col[i*3+1]=P.col[i*3+2]=0;if(P.lc)P.lc[i*6]=P.lc[i*6+1]=P.lc[i*6+2]=0;any=true}continue}any=true;
  P.life[i]=l-dt;const j=i*3,dr=Math.exp(-dt*1.6);P.vel[j]*=dr;P.vel[j+1]=P.vel[j+1]*dr-gr*dt;P.vel[j+2]*=dr;P.pos[j]+=P.vel[j]*dt;P.pos[j+1]+=P.vel[j+1]*dt;P.pos[j+2]+=P.vel[j+2]*dt;
  const f=Math.min(1,l/1.2)*(1+.5*Math.sin(l*40+i)),k=f*f*gain;P.col[j]=P.base[j]*k;P.col[j+1]=P.base[j+1]*k;P.col[j+2]=P.base[j+2]*k;if(P.lp){const o=i*6;P.lp[o]=P.pos[j];P.lp[o+1]=P.pos[j+1];P.lp[o+2]=P.pos[j+2];P.lp[o+3]=P.pos[j]-P.vel[j]*.16;P.lp[o+4]=P.pos[j+1]-P.vel[j+1]*.16;P.lp[o+5]=P.pos[j+2]-P.vel[j+2]*.16;P.lc[o]=P.col[j];P.lc[o+1]=P.col[j+1];P.lc[o+2]=P.col[j+2]}}
 if(any){P.geo.attributes.position.needsUpdate=true;P.geo.attributes.color.needsUpdate=true;if(P.lgeo){P.lgeo.attributes.position.needsUpdate=true;P.lgeo.attributes.color.needsUpdate=true}}}}

/* ---------- start gantry with five lights ---------- */
const ST={lights:[],k:-1};
function startGate(){const i=at((S0+12)/L),p=SP[i],g=new T.Group();g.position.copy(p);g.lookAt(p.clone().add(TG[i]));S.add(g);ST.g=g;
 const st=LM.mg(),sp=LM.mg(),stM=LM.steelM(),ST2=0x6b7077,GR=0x23262a,LX=W+2.2,HL=8.6,V=(a,b,c)=>new T.Vector3(a,b,c);
 ST.strip=ST.strip||new T.MeshStandardMaterial({color:0x220000,emissive:0xff3b1f,emissiveIntensity:1.2});
 for(const sd of[-1,1]){const x=sd*LX;LM.lattice(st,x,0,.7,HL,9,ST2);LM.footing(st,x,0,.7);st.box(.85,.12,.85,x,HL+.06,0,GR);sp.box(.08,6.8,.08,x-sd*.45,3.9,-.45,0x220000)}
 LM.truss(st,-LX-.4,LX+.4,7.5,.9,.55,14,ST2);st.box(2*LX+1.2,.12,.8,0,7.99,0,GR);
 // light housing hung under the truss, hoods + rings around the five lenses
 st.box(6.8,1.3,.5,0,6.35,0,0x16181b);for(const hx of[-3,-1,1,3])st.bar(V(hx,7.05,0),V(hx,6.95,0),.06,ST2);st.box(6.9,.08,.6,0,7.0,0,ST2);
 for(let k=0;k<5;k++){const x=(2-k)*1.22;st.box(1.0,.06,.38,x,6.98,-.32,GR);st.box(.06,.5,.3,x-.5,6.75,-.28,GR);st.box(.06,.5,.3,x+.5,6.75,-.28,GR);st.add(new T.TorusGeometry(.45,.045,6,24),0x40454b,LM.mx(x,6.35,-.265,0,0,0))}
 // banner cabinet on top of the truss
 st.box(8.6,1.3,.34,0,8.9,0,0x16181b);for(const sx of[-3.6,-1.2,1.2,3.6])st.box(.12,.32,.2,sx,8.09,0,ST2);
 st.build(stM,g);sp.build(ST.strip,g,false);
 const t=tex(1024,128,(x,w,h)=>{for(let k=0;k<32;k++)for(let r=0;r<4;r++){x.fillStyle=(k+r)%2?'#111':'#f4f0e8';x.fillRect(k*32,r*32,32,32)}x.fillStyle='#c8200c';x.fillRect(250,10,524,108);x.fillStyle='#fff';x.font='800 96px "Saira Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('DÉPART',w/2,h/2+4);
  x.fillStyle='rgba(0,0,0,.10)';for(let k=0;k<w;k+=5)x.fillRect(k,0,1,h);for(let k=0;k<h;k+=5)x.fillRect(0,k,w,1)});
 const bn=new T.Mesh(new T.PlaneGeometry(8.2,1),new T.MeshBasicMaterial({map:t,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));bn.position.set(0,8.9,-.18);bn.rotation.y=PI;g.add(bn);
 const lg=new T.CircleGeometry(.4,32);for(let k=0;k<5;k++){const m=new T.MeshStandardMaterial({color:0x120404,roughness:.25,metalness:.3,emissive:0xff1a0a,emissiveIntensity:0});const l=new T.Mesh(lg,m);l.position.set((2-k)*1.22,6.35,-.27);l.rotation.y=PI;g.add(l);ST.lights.push(m)}
 ST.pl=ZL;g.updateMatrixWorld(true);ST.pw=g.localToWorld(new T.Vector3(0,6.2,-1.2))}

/* ---------- particles ---------- */
const puffT=tex(64,64,(x)=>{const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64)});
const SMK=[];for(let i=0;i<(MOB?36:70);i++){const q=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,opacity:0,color:0xe6e2dc}));q.userData.l=0;S.add(q);SMK.push(q)}
let smkE=0;function smoke(dt,rate,tan){smkE+=dt*rate;while(smkE>1){smkE--;const q=SMK.find(o=>o.userData.l<=0);if(!q)break;lean.localToWorld(q.position.set((rnd()-.5)*.3,.12,RZ-.05));q.userData.l=1;q.userData.v=new T.Vector3((rnd()-.5)*2.2,.5+rnd()*.9,(rnd()-.5)*2.2).addScaledVector(tan,-2.5-rnd()*2)}
 SMK.forEach(o=>{if(o.userData.l<=0){o.material.opacity=0;return}o.userData.l-=dt*.42;o.userData.v.multiplyScalar(Math.exp(-dt*.9));o.position.addScaledVector(o.userData.v,dt);const a=1-o.userData.l;o.scale.setScalar(.5+a*5.5);o.material.opacity=Math.max(0,o.userData.l)*.3*Math.min(1,a*6);o.material.color.setScalar(lerp(.92,.3,NIGHT))})}
/* ---------- jeu : traces, poussière, objets cachés, radars ---------- */
const toastE=document.createElement('div');toastE.className='toast';toastE.setAttribute('role','status');$('.ui').appendChild(toastE);let toastT=0;
function toast(h,d=3.6){if(innerWidth<=700)d=Math.min(d,2.8);toastE.innerHTML=h;toastE.classList.remove('on');void toastE.offsetWidth;toastE.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>toastE.classList.remove('on'),d*1000)}
const flashW=document.createElement('div');flashW.className='flashw';document.body.appendChild(flashW);
const eggE=document.createElement('button');eggE.className='egg';eggE.type='button';eggE.title='Objets cachés sur la route';$('.ui').appendChild(eggE);
// skid marks: a ring buffer of flat dark strips laid under the rear wheel
const NSK=MOB?220:420,skG=new T.PlaneGeometry(.17,1);skG.rotateX(-PI/2);
const skM=new T.MeshBasicMaterial({color:0x0b0b0c,transparent:true,opacity:.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const SKID=new T.InstancedMesh(skG,skM,NSK);SKID.count=0;SKID.frustumCulled=false;SKID.renderOrder=1;S.add(SKID);let skI=0,skL=null;const _sm=new T.Matrix4(),_sq=new T.Quaternion(),_ss=new T.Vector3(),_sp=new T.Vector3(),_sdir=new T.Vector3(),_rw=new T.Vector3();
function skid(pos,dir,len){{const uu=s/L;if(uu>DU.rain[0]-.004&&uu<DU.rain[1]+.004)return}dir=_sdir.copy(dir);_sp.copy(pos).addScaledVector(dir,-len/2);_sp.y+=.015;_sq.setFromUnitVectors(_ss.set(0,0,1),dir);_ss.set(1,1,Math.max(.05,len));_sm.compose(_sp,_sq,_ss);SKID.setMatrixAt(skI,_sm);skI=(skI+1)%NSK;SKID.count=Math.max(SKID.count,skI===0?NSK:skI);SKID.instanceMatrix.needsUpdate=true}
// dust kicked up from the shoulder or under hard braking
const DST=[];for(let i=0;i<(MOB?24:46);i++){const q=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,opacity:0,color:0xb59a74}));q.userData.l=0;S.add(q);DST.push(q)}
let dsE=0,wsE=0;function dustUpd(dt,rate,at_,tan,wr=0,sp=0){dsE+=dt*rate;wsE+=dt*wr;while(dsE>1||wsE>1){const w=wsE>1;if(w)wsE--;else dsE--;const q=DST.find(o=>o.userData.l<=0);if(!q)break;q.position.copy(at_).add(_sp.set((rnd()-.5)*.5,.1,(rnd()-.5)*.5));q.userData.l=1;q.userData.w=w;q.userData.v=w?new T.Vector3((rnd()-.5)*1.2,.7+rnd()*1.1,(rnd()-.5)*1.2).addScaledVector(tan,-1-sp*(.02+rnd()*.015)):new T.Vector3((rnd()-.5)*1.6,.3+rnd()*.7,(rnd()-.5)*1.6).addScaledVector(tan,-1.5-rnd()*2)}
 DST.forEach(o=>{if(o.userData.l<=0){o.material.opacity=0;return}const w=o.userData.w;o.userData.l-=dt*(w?1.4:.75);o.userData.v.multiplyScalar(Math.exp(-dt*1.2));o.position.addScaledVector(o.userData.v,dt);const a=1-o.userData.l;o.scale.setScalar(w?.35+a*2.6:.4+a*3.2);o.material.opacity=Math.max(0,o.userData.l)*(w?.5:.38)*Math.min(1,a*5);if(w)o.material.color.setRGB(lerp(.8,.3,NIGHT),lerp(.84,.32,NIGHT),lerp(.9,.36,NIGHT));else o.material.color.setRGB(lerp(.71,.22,NIGHT),lerp(.6,.2,NIGHT),lerp(.45,.18,NIGHT))})}
// hidden tokens
const EGGS=[{u:.052,l:1.8},{u:.118,l:-3.4},{u:.205,l:3.6},{u:.31,l:-3.6},{u:.47,l:3.6},{u:.6,l:-3.6},{u:.73,l:3.6},{u:.905,l:-3.6}];
let eggGot=[];try{eggGot=JSON.parse(localStorage.getItem('lt-eggs')||'[]')}catch(e){}
const eggSave=()=>{try{localStorage.setItem('lt-eggs',JSON.stringify(eggGot))}catch(e){}};
const eggTxt=()=>{eggE.innerHTML='<b aria-hidden="true">★</b> '+eggGot.length+'/'+EGGS.length;eggE.setAttribute('aria-label',eggGot.length+'/'+EGGS.length+' pièces cachées trouvées');eggE.title='Pièces cachées sur la route : '+eggGot.length+' sur '+EGGS.length};
eggE.onclick=()=>toast(eggGot.length>=EGGS.length?'Tous les objets sont trouvés. Ta moto est en finition or.':'<b>'+(EGGS.length-eggGot.length)+' objets cachés</b> brillent sur la route. Déporte-toi avec <kbd>←</kbd> <kbd>→</kbd> pour les attraper.',4.5);
const coinT=tex(256,256,(x,w,h)=>{const g=x.createRadialGradient(110,100,10,128,128,128);g.addColorStop(0,'#fff3b0');g.addColorStop(.55,'#f2b51e');g.addColorStop(1,'#9a6408');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.strokeStyle='rgba(120,70,0,.7)';x.lineWidth=10;x.beginPath();x.arc(128,128,104,0,7);x.stroke();x.fillStyle='#7a4a00';x.textAlign='center';x.textBaseline='middle';x.font='italic 900 150px "Saira Condensed",sans-serif';x.fillText('L',128,136)});
const coinM=new T.MeshStandardMaterial({map:coinT,metalness:.85,roughness:.28,emissive:0xffb020,emissiveIntensity:.5}),rimM=new T.MeshStandardMaterial({color:0xd9a019,metalness:.9,roughness:.3,emissive:0xff9a10,emissiveIntensity:.35});
const SPK=[];
function eggBuild(){const cg=new T.CylinderGeometry(.42,.42,.07,40);cg.rotateX(PI/2);const haloT=puffT;
 EGGS.forEach((e,k)=>{e.k=k;e.i=at(e.u);e.s=e.u*L;const g=new T.Group(),c=new T.Mesh(cg,[rimM,coinM,coinM]);g.add(c);const hl=new T.Sprite(new T.SpriteMaterial({map:haloT,color:0xffc040,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.55}));hl.scale.setScalar(2.2);g.add(hl);
  g.position.copy(SP[e.i]).addScaledVector(SD[e.i],e.l);g.position.y+=1.05;S.add(g);e.g=g;e.c=c;e.y0=g.position.y;e.got=eggGot.includes(k);g.visible=!e.got});eggTxt();if(eggGot.length>=EGGS.length)goldBike()}
function goldBike(){gloss.color.setHex(0xc89212);gloss.metalness=.8;gloss.roughness=.22}
function eggUpd(dt,t,ps,lat){for(const e of EGGS){if(e.got){if(e.fade>0){e.fade-=dt*1.6;e.g.position.y+=dt*3;e.g.scale.setScalar(1+(1-e.fade)*.8);e.c.rotation.y+=dt*20;if(e.fade<=0)e.g.visible=false}continue}
  e.c.rotation.y=t*2.4+e.k;e.g.position.y=e.y0+Math.sin(t*2+e.k)*.15;
  if(started&&Math.min(ps,s)-1.5<e.s&&Math.max(ps,s)+1.5>e.s&&Math.abs(lat-e.l)<1.35){e.got=true;e.fade=1;eggGot.push(e.k);eggSave();eggTxt();if(eggGot.length>=EGGS.length)ach('gold');eggE.classList.remove('pop');void eggE.offsetWidth;eggE.classList.add('pop');
   beep(988,.09);setTimeout(()=>beep(1319,.22),90);
   for(let i=0;i<24;i++)SPK.push({p:e.g.position.clone(),v:new T.Vector3((rnd()-.5)*6,rnd()*5+1,(rnd()-.5)*6),l:1});
   toast(eggGot.length>=EGGS.length?'<b>Les 8 objets sont trouvés !</b> Ta moto passe en finition or.':'<b>Objet caché '+eggGot.length+'/'+EGGS.length+'</b> trouvé. Continue d\'ouvrir l\'œil.');if(eggGot.length>=EGGS.length)goldBike()}}
 // sparkles
 const a=spkG.attributes.position.array;let n=0;for(let i=SPK.length-1;i>=0;i--){const q=SPK[i];q.l-=dt*1.4;if(q.l<=0){SPK.splice(i,1);continue}q.v.y-=dt*9;q.p.addScaledVector(q.v,dt)}
 for(const q of SPK){if(n>=120)break;a[n*3]=q.p.x;a[n*3+1]=q.p.y;a[n*3+2]=q.p.z;n++}spkG.setDrawRange(0,n);spkG.attributes.position.needsUpdate=true}
const spkG=new T.BufferGeometry();spkG.setAttribute('position',new T.BufferAttribute(new Float32Array(360),3));const spkP=new T.Points(spkG,new T.PointsMaterial({map:puffT,color:0xffd060,size:.32,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));spkP.frustumCulled=false;S.add(spkP);
// speed cameras: flash above 250 km/h
/* succès à débloquer (gardés dans le navigateur, liste dans le menu ≡) */
const ACH=[['flash','Souriez !','Se faire flasher'],['flash3','Abonné aux radars','3 flashs dans la même balade'],['wheel','Roue arrière','Tenir un wheelie 1,5 s'],['cow','Ami des vaches','Klaxonner près des vaches'],['photo','Photographe','Prendre une photo (P)'],['beam','Appel de phares','Faire un appel de phares (L)'],['pad','Manette en main','Piloter à la manette'],['end','Arrivée','Finir la balade'],['rec','Chrono','Battre ton record'],['gold','Finition or','Trouver les 8 objets cachés'],['visit','Visite guidée','Entrer dans les 4 bâtiments'],['fly','Baptême de l\'air','Voler en montgolfière']];
let achGot=[];try{achGot=JSON.parse(localStorage.getItem('lt-ach')||'[]')}catch(e){}let achE=null,achT=0;
function achList(){const l=document.querySelector('#goto-l .achl'),h=document.querySelector('#goto-l .achh');if(!l)return;h.textContent='Succès '+achGot.length+'/'+ACH.length;l.innerHTML=ACH.map(([k,n,d])=>{const g=achGot.includes(k);return`<li class="${g?'g':''}"><b aria-hidden="true">${g?'★':'☆'}</b><span><strong>${n}</strong><small>${d}</small></span><i class="sr">${g?'débloqué':'à débloquer'}</i></li>`}).join('')}
function ach(k){if(achGot.includes(k)||!started)return;const a=ACH.find(x=>x[0]===k);if(!a)return;achGot.push(k);try{localStorage.setItem('lt-ach',JSON.stringify(achGot))}catch(e){}achList();
 if(!achE){achE=document.createElement('div');achE.className='achp';achE.setAttribute('role','status');document.body.appendChild(achE)}achE.innerHTML='<b aria-hidden="true">★</b><span><small>Succès débloqué · '+achGot.length+'/'+ACH.length+'</small><strong>'+a[1]+'</strong></span>';achE.classList.remove('on');void achE.offsetWidth;achE.classList.add('on');clearTimeout(achT);achT=setTimeout(()=>achE.classList.remove('on'),3800);beep(1320,.08);setTimeout(()=>beep(1760,.12),110)}
const RAD=[{u:.3},{u:.625},{u:.79}];let radN=0;
/* cliché du radar : la moto est photographiée de face par le radar, 14 m avant lui (vue du radar, rendue juste après l'image normale, cachée par le flash) */
const RDD=14;let radQ=null;const rdCam=new T.PerspectiveCamera(20,4/3,.5,6000);rdCam.layers.enable(1);
function radSnap(q){radQ=null;try{const g=q.r.g;if(!g)return;g.updateWorldMatrix(true,false);rdCam.position.set(0,3.12,.4);g.localToWorld(rdCam.position);
 const tg=v1.copy(bike.position);tg.y+=.85;rdCam.lookAt(tg);rdCam.fov=Math.max(9,Math.min(26,2*Math.atan(2.6/rdCam.position.distanceTo(tg))*180/PI));
 const sv={p:cam.position.clone(),q:cam.quaternion.clone(),f:cam.fov,a:cam.aspect,n:cam.near,v:cam.view&&cam.view.enabled?{...cam.view}:null,s:finM.uniforms.spd.value,g:finM.uniforms.grK.value,l:finM.uniforms.flK.value};
 cam.position.copy(rdCam.position);cam.quaternion.copy(rdCam.quaternion);cam.near=.5;cam.clearViewOffset();const W0=R.domElement.width,H0=R.domElement.height;cam.fov=rdCam.fov*Math.max(1,(W0/H0)/(4/3)>1?1:(4/3)/(W0/H0));cam.aspect=W0/H0;cam.updateProjectionMatrix();finM.uniforms.spd.value=0;finM.uniforms.grK.value=0;finM.uniforms.flK.value=0;
 render();const ch=Math.min(H0,W0*.75),cw=ch*4/3,c=document.createElement('canvas');c.width=640;c.height=520;const x=c.getContext('2d');x.drawImage(R.domElement,(W0-cw)/2,(H0-ch)/2,cw,ch,0,40,640,480);
 cam.position.copy(sv.p);cam.quaternion.copy(sv.q);cam.fov=sv.f;cam.aspect=sv.a;cam.near=sv.n;if(sv.v)cam.setViewOffset(sv.v.fullWidth,sv.v.fullHeight,sv.v.offsetX,sv.v.offsetY,sv.v.width,sv.v.height);cam.updateProjectionMatrix();finM.uniforms.spd.value=sv.s;finM.uniforms.grK.value=sv.g;finM.uniforms.flK.value=sv.l;
 // retouche du cliché un peu plus tard : relire l'image tout de suite figerait la route
 setTimeout(()=>{try{const im=x.getImageData(0,40,640,480),d=im.data;for(let i=0;i<d.length;i+=4){let y=d[i]*.3+d[i+1]*.59+d[i+2]*.11;y=Math.max(0,Math.min(255,(y-120)*1.3+112+(Math.random()-.5)*20));d[i]=y;d[i+1]=y;d[i+2]=y*.94}x.putImageData(im,0,40);
 const gr=x.createRadialGradient(320,280,120,320,280,420);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=gr;x.fillRect(0,40,640,480);
 x.fillStyle='#111';x.fillRect(0,0,640,40);x.fillStyle='#f2c200';x.font='600 19px "Saira Condensed",monospace';x.textBaseline='middle';const dt=new Date(),z=n=>String(n).padStart(2,'0');
 x.fillText(`V ${q.kmh} KM/H   VMA 250   ${z(dt.getDate())}/${z(dt.getMonth()+1)}/${dt.getFullYear()}  ${z(dt.getHours())}:${z(dt.getMinutes())}:${z(dt.getSeconds())}   RADAR ${q.n}/3`,14,21);
 x.strokeStyle='rgba(242,194,0,.9)';x.lineWidth=2;const bx=320,by=300;x.beginPath();for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){x.moveTo(bx+sx*70,by+sy*100);x.lineTo(bx+sx*70-sx*20,by+sy*100);x.moveTo(bx+sx*70,by+sy*100);x.lineTo(bx+sx*70,by+sy*100-sy*20)}x.stroke();
 radCard(c,q)}catch(e){console.error(e)}},150)}catch(e){console.error(e)}}
/* album des flashs : les clichés de la session, dans le menu ≡ (clic = enregistrer) */
let RALB=[];try{RALB=JSON.parse(sessionStorage.getItem('lt-ralb')||'[]')}catch(e){}
function ralbShow(){const al=document.querySelector('#goto-l .ralb'),hh=document.querySelector('#goto-l .rah');if(!al)return;al.hidden=hh.hidden=!RALB.length;al.replaceChildren(...RALB.map(r=>{const a=document.createElement('a');a.href=r.u;a.download='flash-radar-'+r.k+'kmh.jpg';a.title='Flashé à '+r.k+' km/h · enregistrer';const im=new Image();im.src=r.u;im.alt='Cliché du radar, '+r.k+' km/h';a.append(im,Object.assign(document.createElement('span'),{textContent:r.k+' km/h'}));return a}))}
function ralbInit(){ralbShow()}
function ralbAdd(c,k){try{RALB.unshift({u:c.toDataURL('image/jpeg',.72),k});RALB=RALB.slice(0,6);try{sessionStorage.setItem('lt-ralb',JSON.stringify(RALB))}catch(e){}ralbShow()}catch(e){}}
let radE=null,rcT=0;function radCard(c,q){ralbAdd(c,q.kmh);if(!radE){radE=document.createElement('button');radE.type='button';radE.className='radp';radE.innerHTML='<span class="rpi"></span><span class="rpt">Cliché du radar · clic pour l\'enregistrer</span>';document.body.appendChild(radE);
  radE.onclick=()=>{const cv=radE._c;if(!cv)return;cv.toBlob(b=>{const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='flash-radar-'+radE._k+'kmh.jpg';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)},'image/jpeg',.9)}}
 c.setAttribute('role','img');c.setAttribute('aria-label','Photo du radar : moto flashée à '+q.kmh+' km/h');const sl=radE.querySelector('.rpi');sl.replaceChildren(c);radE._c=c;radE._k=q.kmh;radE.classList.remove('on');void radE.offsetWidth;radE.classList.add('on');clearTimeout(rcT);rcT=setTimeout(()=>radE.classList.remove('on'),8000)}
/* clignotants : s'allument tout seuls pendant un changement de file */
const BLK={sd:0,h:0};function blinkUpd(dt,t){if(Math.abs(laneV)>1.5){BLK.sd=-Math.sign(laneV)*(Math.cos(hd)<0?-1:1);BLK.h=.9}else BLK.h=Math.max(0,BLK.h-dt);const on=BLK.h>0&&((t*1.6)%1)<.55,k=on?7:.15;ambN.emissiveIntensity=BLK.sd<0?k:.15;ambP.emissiveIntensity=BLK.sd>0?k:.15}
/* radar pédagogique : affiche ta vitesse avec un smiley */
const PED={u:.165};function pedBuild(){const i=at(PED.u),g=new T.Group(),p=SP[i].clone().addScaledVector(SD[i],W+1.9);g.position.copy(p);g.position.y=SP[i].y-.2;S.add(g);g.lookAt(v2.copy(g.position).addScaledVector(TG[i],-1).addScaledVector(SD[i],-.25));PED.s=PED.u*L;
 const gry=new T.MeshStandardMaterial({color:0x8d9399,metalness:.6,roughness:.45}),wh=new T.MeshStandardMaterial({color:0xf3f3ef,roughness:.6});
 const box=(w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};const blk=new T.MeshStandardMaterial({color:0x1b1e22,metalness:.3,roughness:.42,envMapIntensity:1.1}),galv=new T.MeshStandardMaterial({color:0xa9aeb2,metalness:.85,roughness:.38});
 const ad=(geo,m,x,y,z,rx=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.x=rx;o.castShadow=true;o.receiveShadow=true;g.add(o);return o};
 // radar pédagogique réel : mât rond galvanisé, colliers, coffret batterie, boîtier anthracite arrondi, casquette, afficheur LED à points, panneau solaire incliné
 ad(new T.CylinderGeometry(.045,.05,3.5,16),galv,0,1.6,-.12);ad(new T.CylinderGeometry(.11,.13,.08,16),galv,0,-.1,-.12);
 for(const y of[2.35,3.12])ad(new T.CylinderGeometry(.058,.058,.07,16),galv,0,y,-.12),ad(new T.BoxGeometry(.06,.05,.1),galv,0,y,-.06);
 ad(new RoundedBoxGeometry(.3,.42,.16,3,.02),new T.MeshStandardMaterial({color:0x6f7579,metalness:.4,roughness:.5}),0,1.35,-.04);ad(new T.BoxGeometry(.3,.03,.18),galv,0,1.58,-.04);
 ad(new RoundedBoxGeometry(.82,1.12,.16,4,.05),blk,0,2.72,0);ad(new T.BoxGeometry(.84,.035,.2),blk,0,3.27,.06,-.25);
 for(const sx of[-1,1])ad(new T.BoxGeometry(.03,.62,.12),blk,sx*.41,2.92,.06);
 {const st=tex(256,192,(x,w,h)=>{x.fillStyle='#0d1a33';x.fillRect(0,0,w,h);for(let i=0;i<6;i++)for(let j=0;j<4;j++){const gr=x.createLinearGradient(0,j*48,0,j*48+46);gr.addColorStop(0,'#1d3561');gr.addColorStop(1,'#0e1d3d');x.fillStyle=gr;x.fillRect(i*42+3,j*48+2,39,45)}x.fillStyle='rgba(220,225,235,.55)';for(let i=0;i<=6;i++)x.fillRect(i*42+1,0,2,h);x.fillStyle='#c8ccd2';x.fillRect(0,0,w,3);x.fillRect(0,h-3,w,3)});
  const sp=ad(new T.BoxGeometry(.78,.03,.56),[galv,galv,new T.MeshStandardMaterial({map:st,metalness:.4,roughness:.18,envMapIntensity:1.4}),galv,galv,galv],0,3.62,-.18,-.62);
  ad(new T.CylinderGeometry(.02,.02,.42,8),galv,0,3.36,-.12);}
 wh.color.setHex(0x111316);
 const c=document.createElement('canvas');c.width=256;c.height=256;PED.c=c;PED.x=c.getContext('2d');const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;PED.tx=tx;
 const scr=new T.Mesh(new T.PlaneGeometry(.68,.68),new T.MeshBasicMaterial({map:tx,toneMapped:false}));scr.position.set(0,2.86,.082);ad(new T.PlaneGeometry(.72,.72),new T.MeshStandardMaterial({color:0x050607,roughness:.08,metalness:.2,envMapIntensity:1.5,transparent:true,opacity:.35}),0,2.86,.086);g.add(scr);
 const t2=document.createElement('canvas');t2.width=256;t2.height=48;const x2=t2.getContext('2d');x2.fillStyle='#14161a';x2.fillRect(0,0,256,48);x2.fillStyle='#e9e6dc';x2.font='700 30px "Saira Condensed",sans-serif';x2.textAlign='center';x2.textBaseline='middle';x2.fillText('VOTRE VITESSE',128,25);
 const lb=new T.Mesh(new T.PlaneGeometry(.86,.16),new T.MeshStandardMaterial({map:Object.assign(new T.CanvasTexture(t2),{colorSpace:T.SRGBColorSpace}),roughness:.6}));lb.position.set(0,2.32,.082);lb.scale.set(.8,.8,1);g.add(lb);PED.k=-1;pedDraw(0);mergeStatic(T,mergeGeometries,g)}
function pedDraw(k){const x=PED.x;if(!x)return;x.fillStyle='#08090b';x.fillRect(0,0,256,256);if(k<=0){x.fillStyle='#050607';x.fillRect(0,0,256,256);x.fillStyle='#15181b';for(let yy=0;yy<256;yy+=4)for(let xx=0;xx<256;xx+=4)x.fillRect(xx+1,yy+1,2,2);PED.tx.needsUpdate=true;return}const ok=k<=130,col=ok?'#3dff6a':'#ff3a2a';x.shadowColor=col;x.shadowBlur=14;x.fillStyle=col;x.strokeStyle=col;
 x.font='800 104px "Saira Condensed",monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(String(k),128,82);x.lineWidth=10;x.lineCap='round';x.beginPath();x.arc(128,190,46,0,PI*2);x.stroke();x.beginPath();x.arc(110,178,6,0,PI*2);x.arc(146,178,6,0,PI*2);x.fill();x.beginPath();
 if(ok)x.arc(128,190,26,.2*PI,.8*PI);else x.arc(128,222,26,1.2*PI,1.8*PI);x.stroke();x.shadowBlur=0;
 {const d=x.getImageData(0,0,256,256).data,P=4;x.fillStyle='#050607';x.fillRect(0,0,256,256);for(let yy=0;yy<256;yy+=P)for(let xx=0;xx<256;xx+=P){const o=((yy+2)*256+xx+2)*4,r=d[o],gg=d[o+1],b=d[o+2];if(r+gg+b<60){x.fillStyle='#101214';x.fillRect(xx+1,yy+1,2,2);continue}x.fillStyle=`rgb(${r},${gg},${b})`;x.beginPath();x.arc(xx+2,yy+2,1.7,0,7);x.fill()}}
 PED.tx.needsUpdate=true}
// péage : auvent au-dessus de la route, cabines sur les bas-côtés, barrières qui se lèvent quand la moto approche (télépéage)
const TOLL={u:.548,k:0,arms:[]};function tollBuild(){const i=at(TOLL.u),g=new T.Group();g.position.copy(SP[i]);g.rotation.y=Math.atan2(TG[i].x,TG[i].z);S.add(g);TOLL.s=TOLL.u*L;
 const cM=LM.dirt(new T.MeshStandardMaterial({color:0xd9d6cf,roughness:.7}),QL>0),dM=new T.MeshStandardMaterial({color:0x2a2c31,roughness:.38,metalness:.7,envMapIntensity:1.2}),gl=new T.MeshStandardMaterial({color:0x6f8fa0,roughness:.04,metalness:.6,transparent:true,opacity:.7,envMapIntensity:2}),yM=new T.MeshStandardMaterial({color:0xf2c230,roughness:.5}),ltM=new T.MeshStandardMaterial({color:0xffffff,emissive:0xfff4dc,emissiveIntensity:2.2});
 const sT=tex(1024,96,(x,w,h)=>{x.fillStyle='#16151a';x.fillRect(0,0,w,h);x.fillStyle='#d8321f';x.fillRect(0,h-12,w,12);x.fillStyle='#f4f1ea';x.font="800 62px 'Saira Condensed',Saira,sans-serif";x.textAlign='center';x.textBaseline='middle';x.fillText('PÉAGE  ·  TÉLÉPÉAGE  ·  BONNE ROUTE',w/2,h/2-4)});
 const box=(w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=QL>0;g.add(o);return o};
 const CW=2*W+7;box(CW,.5,6,cM,0,6.1,0);box(CW+.2,.12,6.2,dM,0,6.41,0);for(const x of[-W*.5,W*.5])for(const z of[-1.6,0,1.6])box(1.6,.05,.22,ltM,x,5.83,z);const fr=box(CW,.9,.12,new T.MeshStandardMaterial({map:sT,roughness:.6}),0,5.55,-3.06);fr.rotation.y=PI;box(CW,.9,.12,new T.MeshStandardMaterial({map:sT,roughness:.6}),0,5.55,3.06);
 for(const sx of[-1,1]){for(const z of[-2.4,2.4])box(.45,5.6,.45,cM,sx*(W+2.9),2.9,z);
  // cabine : socle béton, vitrage sur trois faces avec montants, toit débordant, îlot chasse-roue jaune et noir
  const bx=sx*(W+1.6);box(1.9,.22,3.4,cM,bx,.11,0);for(let k=0;k<7;k++)box(.06,.2,.47,yM,sx*(W+.68),.12,-1.4+k*.47).material=k%2?dM:yM;
  box(1.7,1.05,2.6,cM,bx,.75,0);box(1.62,1.25,2.52,gl,bx,1.9,0);for(const z of[-1.28,-.43,.43,1.28])for(const xx of[-.83,.83])box(.06,1.3,.06,dM,bx+xx,1.9,z);for(const xx of[-.83,.83])box(.06,.06,2.6,dM,bx+xx,2.55,0),box(.06,.06,2.6,dM,bx+xx,1.27,0);
  box(2.1,.16,3.1,dM,bx,2.66,0);box(1.95,.06,2.95,cM,bx,2.77,0);box(.5,.35,.12,new T.MeshStandardMaterial({color:0x111214,emissive:0x2fd35a,emissiveIntensity:1.6}),sx*(W+.75),1.9,-.8);
  const lamp=box(.22,.22,.08,new T.MeshStandardMaterial({color:0x220404,emissive:0xff2a12,emissiveIntensity:2}),sx*(W+.65),1.4,-1.33);
  const pv=new T.Group();pv.position.set(sx*(W+.7),1.05,-1.2);g.add(pv);const L_=W-.4,arm=new T.Mesh(new T.BoxGeometry(L_,.09,.09),new T.MeshStandardMaterial({map:tex(256,8,(x,w,h)=>{for(let k=0;k<8;k++){x.fillStyle=k%2?'#f4f1ea':'#d8321f';x.fillRect(k*w/8,0,w/8,h)}}),roughness:.5}));arm.position.x=-sx*L_/2;pv.add(arm);box(.3,1,.3,dM,sx*(W+.7),.5,-1.2);
  TOLL.arms.push({pv,sx,lamp,a:0})}
 mergeStatic(T,mergeGeometries,g)}
function tollUpd(dt){if(!TOLL.s)return;const d=TOLL.s-s,want=started&&d<45&&d>-12?1:0;if(want&&!TOLL.k){TOLL.k=1;beep(1560,.08);setTimeout(()=>beep(1980,.1),110)}else if(!want)TOLL.k=0;
 for(const A of TOLL.arms){A.a+=(want-A.a)*Math.min(1,dt*(want?3.2:1.4));A.pv.rotation.z=-A.sx*A.a*1.45;const gn=A.a>.6;A.lamp.material.emissive.setHex(gn?0x22ff55:0xff2a12)}}
let pedT=0;function pedUpd(dt,kmh){if(!PED.x)return;const d=PED.s-s;let k=d<160&&d>-8&&started?kmh:0;pedT-=dt;if(k!==PED.k&&(pedT<=0||!k)){pedT=.15;PED.k=k;pedDraw(k)}}
function radBuild(){const dk=new T.MeshStandardMaterial({color:0x15171a,roughness:.4}),cab=new T.MeshStandardMaterial({color:0xb7bcc0,metalness:.35,roughness:.42}),cab2=new T.MeshStandardMaterial({color:0x7d8388,metalness:.5,roughness:.45}),cnc=new T.MeshStandardMaterial({color:0x9a968e,roughness:.95}),glass=new T.MeshStandardMaterial({color:0x0b0d10,metalness:.3,roughness:.06,envMapIntensity:1.6}),lens=new T.MeshStandardMaterial({color:0x202328,metalness:.8,roughness:.25}),plate=new T.MeshStandardMaterial({color:0xe8e8e2,roughness:.5});
 RAD.forEach(r=>{r.i=at(r.u);r.s=r.u*L;const g=new T.Group(),p=SP[r.i].clone().addScaledVector(SD[r.i],W+2.2);g.position.copy(p);g.position.y=SP[r.i].y-.2;S.add(g);r.g=g;g.lookAt(v2.copy(g.position).addScaledVector(TG[r.i],-1).addScaledVector(SD[r.i],-.35));
  const ad=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;g.add(o);return o},box=(w,h,d,m,x,y,z,rx,ry,rz)=>ad(new T.BoxGeometry(w,h,d),m,x,y,z,rx,ry,rz),rb=(w,h,d,rad,m,x,y,z)=>ad(new RoundedBoxGeometry(w,h,d,3,rad),m,x,y,z),cy=(r0,r1,h,m,x,y,z,rx=0)=>ad(new T.CylinderGeometry(r0,r1,h,24),m,x,y,z,rx);
  // radar fixe moderne : socle béton, mât carré, cabine arrondie gris clair, vitre fumée, deux objectifs + flash, visière, ouïes, plaque
  box(1,.32,.8,cnc,0,.12,0);box(.86,.06,.66,cnc,0,.3,0);rb(.3,2.3,.3,.05,cab,0,1.45,0);box(.42,.12,.42,cab2,0,.4,0);
  rb(.78,1.18,.62,.09,cab,0,3.05,0);box(.8,.03,.64,cab2,0,2.62,0);box(.8,.03,.64,cab2,0,3.5,0);
  box(.6,.62,.02,glass,0,3.08,.312);box(.66,.68,.012,cab2,0,3.08,.305);
  cy(.085,.085,.05,lens,-.14,3.2,.3,PI/2);cy(.045,.045,.06,dk,-.14,3.2,.31,PI/2);cy(.085,.085,.05,lens,.14,3.2,.3,PI/2);
  const fm=new T.MeshStandardMaterial({color:0x2a2c30,emissive:0xffffff,emissiveIntensity:0,roughness:.2});r.fm=fm;cy(.1,.1,.04,fm,0,2.93,.315,PI/2);
  box(.86,.06,.5,cab2,0,3.66,.12,-.28);box(.8,.08,.66,cab,0,3.62,-.02);for(let k=0;k<5;k++)for(const sx of[-1,1])box(.012,.03,.4,dk,sx*.392,2.85+k*.06,0);
  box(.3,.08,.012,plate,0,2.72,.312);
  // panneau « contrôle automatique » 200 m avant (pictogramme radar)
  {const j=Math.max(0,r.i-Math.round(200/(L/N))),pp=SP[j].clone().addScaledVector(SD[j],W+2.6),sg=new T.Group();sg.position.copy(pp);sg.position.y=hAtG(pp.x,pp.z)-.1;sg.lookAt(sg.position.clone().addScaledVector(TG[j],-1));S.add(sg);
   const t=tex(256,384,(x,w,h)=>{x.fillStyle='#fbfbf6';x.fillRect(0,0,w,h);x.strokeStyle='#111';x.lineWidth=8;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#111';x.fillRect(78,70,100,74);x.fillStyle='#fbfbf6';x.beginPath();x.arc(108,107,18,0,7);x.fill();x.beginPath();x.arc(150,107,10,0,7);x.fill();x.fillStyle='#111';x.fillRect(116,144,24,40);
    x.strokeStyle='#111';x.lineWidth=6;for(const r2 of[34,50])x.beginPath(),x.arc(128,107,r2+30,-.5,.5),x.stroke();x.font='bold 34px Arial, sans-serif';x.textAlign='center';x.fillText('Contrôles',128,250);x.fillText('automatiques',128,292)});t.anisotropy=ANI;
   const pm=new T.Mesh(new T.PlaneGeometry(.8,1.2),new T.MeshStandardMaterial({map:t,roughness:.45}));pm.position.set(0,2.05,0);pm.castShadow=true;sg.add(pm);const bk=new T.Mesh(new T.PlaneGeometry(.8,1.2),cab2);bk.rotation.y=PI;bk.position.set(0,2.05,-.01);sg.add(bk);
   const po=new T.Mesh(new T.CylinderGeometry(.035,.035,2.7,8),cab2);po.position.set(0,1.3,-.03);sg.add(po)}
  r.k=0;mergeStatic(T,mergeGeometries,g)})}
const shut=()=>{if(!sound||!AC)return;boom(0,.25);beep(2400,.05)};
/* carte postale de fin : image de la scène + récap, à enregistrer ou partager */
function postcard(q){RUN.pc=null;try{const W0=R.domElement.width,H0=R.domElement.height,c=document.createElement('canvas');c.width=1200;c.height=630;const x=c.getContext('2d'),sc=Math.max(1200/W0,540/H0),w=W0*sc,h=H0*sc;
 x.drawImage(R.domElement,(1200-w)/2,(540-h)/2,w,h);x.fillStyle='#f4f1ea';x.fillRect(0,540,1200,90);x.fillStyle='#d8321f';x.fillRect(0,540,1200,5);
 x.fillStyle='#16171b';x.textBaseline='middle';x.font='800 40px "Saira Condensed",sans-serif';x.fillText('Balade avec Loan Thomas',30,587);
 x.font='600 22px "Saira",sans-serif';x.textAlign='right';x.fillStyle='#3a3c42';x.fillText([q.tm,'max '+q.v+' km/h',q.fl?q.fl+' flash'+(q.fl>1?'s':''):'aucun flash'].filter(Boolean).join('  ·  '),1170,575);x.fillStyle='#d8321f';x.fillText('loanth.github.io',1170,604);
 const e=document.createElement('div');e.className='radp pcard';e.setAttribute('role','dialog');e.setAttribute('aria-label','Carte postale de ta balade');c.setAttribute('role','img');c.setAttribute('aria-label','Carte postale : la moto à l\'arrivée, avec le récap de la balade');
 const b=(t,f)=>{const k=document.createElement('button');k.type='button';k.textContent=t;k.onclick=f;return k},nm='balade-loan-thomas.jpg',blob=()=>new Promise(r=>c.toBlob(r,'image/jpeg',.9));
 const sv=b('Enregistrer',async()=>{const u=URL.createObjectURL(await blob()),a=document.createElement('a');a.href=u;a.download=nm;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}),cl=b('×',()=>e.remove());cl.className='pcx';cl.setAttribute('aria-label','Fermer');
 const bar=document.createElement('div');bar.className='pcb';bar.append(Object.assign(document.createElement('span'),{textContent:'Ta carte postale'}),sv);
 if(navigator.canShare){const sh=b('Partager',async()=>{try{const f=new File([await blob()],nm,{type:'image/jpeg'});if(navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Ma balade sur le portfolio de Loan Thomas',url:'https://loanth.github.io/'})}catch(_){}});bar.append(sh)}
 document.querySelectorAll('.pcard').forEach(o=>o.remove());e.append(cl,c,bar);document.body.appendChild(e);requestAnimationFrame(()=>e.classList.add('on'));setTimeout(()=>{if(!e.matches(':hover,:focus-within'))e.classList.remove('on')},20000)}catch(err){console.error(err)}}
/* récap de balade : chrono, vitesse max, flashs, pièces ; record gardé dans le navigateur */
const RUN={t0:0,vmax:0,jump:false,done:false};
// fantôme du record : position enregistrée toutes les 0,5 s, rejouée en repère lumineux sur la route + écart en secondes
const GH={rec:[],nt:0,best:null,el:null,m:null,ut:0};try{const g=JSON.parse(localStorage.getItem('lt-ghost')||'null');if(Array.isArray(g)&&g.length>8)GH.best=g}catch(e){}
{const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(120,230,255,0)');gr.addColorStop(.35,'rgba(70,200,255,1)');gr.addColorStop(1,'rgba(120,230,255,.15)');x.strokeStyle=gr;x.lineWidth=18;x.lineCap='round';x.lineJoin='round';for(const y of[40,110,180]){x.beginPath();x.moveTo(18,y+50);x.lineTo(64,y);x.lineTo(110,y+50);x.stroke()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;GH.m=new T.Mesh(new T.PlaneGeometry(2,4.4).rotateX(-PI/2),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-4,fog:false}));GH.m.visible=false;GH.m.renderOrder=3;S.add(GH.m);GH.g=new T.Sprite(new T.SpriteMaterial({map:puffT,color:0x58d2ff,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));GH.g.scale.set(2.4,1.3,1);GH.g.position.set(0,.6,0);GH.m.add(GH.g)}
window.__gh=GH;GH.el=document.createElement('div');GH.el.className='ghd';GH.el.setAttribute('aria-hidden','true');$('.ui').appendChild(GH.el);
const _gp=new T.Vector3(),_gt=new T.Vector3(),_gs=new T.Vector3();
function ghostUpd(n){const on=GH.best&&RUN.t0&&!RUN.done&&!RUN.jump&&started&&cine<0&&!PRD.on;if(!on){if(GH.m.visible){GH.m.visible=false;GH.el.classList.remove('on')}return}
 const k=(n-RUN.t0)/500,i=Math.floor(k),B=GH.best;const sg=i>=B.length-1?B[B.length-1]:lerp(B[i],B[i+1],k-i);
 const near_=Math.abs(sg-s)<70&&sg<S1-12;GH.m.visible=near_;if(near_){const u=Math.min(.9999,sg/L);curve.getPointAt(u,_gp);curve.getTangentAt(u,_gt);_gs.crossVectors(_gt,UP).normalize();const lt=lane>0?lane-2.4:lane+2.4;GH.m.position.copy(_gp).addScaledVector(_gs,lt);GH.m.position.y+=.12;GH.m.rotation.set(0,Math.atan2(_gt.x,_gt.z),0);GH.m.material.opacity=(.8+.2*Math.sin(n/180))*sm(70,40,Math.abs(sg-s));GH.g.material.opacity=GH.m.material.opacity*.8}
 if(n>GH.ut){GH.ut=n+250;let j=0;while(j<B.length-1&&B[j]<s)j++;const d=(n-RUN.t0)/1000-j*.5;if(s-RUN.s0>40&&j<B.length-1){GH.el.innerHTML='Record <b>'+(d>0?'+':'−')+Math.abs(d).toFixed(1).replace('.',',')+' s</b>';GH.el.classList.toggle('ah',d<=0);GH.el.classList.add('on')}else GH.el.classList.remove('on')}}
function runUpd(ps,kmh){if(!started||cine>=0)return;const n=performance.now();if(!RUN.t0){RUN.t0=n;RUN.vmax=0;RUN.jump=false;RUN.f0=radN;RUN.s0=s;GH.rec=[+s.toFixed(1)];GH.nt=n+500}if(!RUN.done){while(n>=GH.nt&&GH.rec.length<1400){GH.rec.push(+s.toFixed(1));GH.nt+=500}}ghostUpd(n);if(Math.abs(s-ps)>120)RUN.jump=true;RUN.vmax=Math.max(RUN.vmax,kmh);
 if(!RUN.done&&s>S1-10){RUN.done=true;const sec=(n-RUN.t0)/1000,mm=Math.floor(sec/60),ss=Math.round(sec%60),tm=mm?mm+' min '+String(ss).padStart(2,'0')+' s':ss+' s';let best=0;try{best=+localStorage.getItem('lt-best')||0}catch(e){}
  if((s-RUN.s0)/Math.max(sec,.1)*3.6>290||RUN.s0>S0+200)RUN.jump=true;const rec=!RUN.jump&&sec>20&&(!best||sec<best);ach('end');if(rec&&best)ach('rec');if(rec)try{localStorage.setItem('lt-best',sec.toFixed(1));GH.rec.push(+s.toFixed(1));localStorage.setItem('lt-ghost',JSON.stringify(GH.rec));GH.best=GH.rec.slice()}catch(e){}
  const fl=radN-RUN.f0;setTimeout(()=>{RUN.pc={tm:RUN.jump?'':tm,v:RUN.vmax,fl}},4200);setTimeout(()=>toast('<b>Balade terminée</b>'+(RUN.jump?'':' en '+tm)+' · max '+RUN.vmax+' km/h · '+(fl?fl+' flash'+(fl>1?'s':''):'aucun flash')+' · '+eggGot.length+'/'+EGGS.length+' pièces'+(rec&&best?' · <b>nouveau record !</b>':!RUN.jump&&best&&!rec?' · record : '+Math.floor(best/60)+' min '+String(Math.round(best%60)).padStart(2,'0')+' s':''),7),2200)}
 else if(RUN.done&&s<S1-400){RUN.done=false;RUN.t0=0}}
function radUpd(dt,ps,kmh){pedUpd(dt,kmh);tollUpd(dt);runUpd(ps,kmh);for(const r of RAD){r.k=Math.max(0,r.k-dt*4);r.fm.emissiveIntensity=r.k*14;
  if(started&&cine<0&&ps<r.s-RDD&&s>=r.s-RDD&&kmh>(window.__radK||250)){r.k=1;radN++;radQ={r,kmh,n:RAD.indexOf(r)+1};ach('flash');if(radN-(RUN.f0||0)>=3)ach('flash3');flashW.classList.remove('on');void flashW.offsetWidth;flashW.classList.add('on');shut();
   toast('<b>Flashé à '+kmh+' km/h !</b> '+(radN<2?'Rassure-toi, pas de retrait de points sur ce portfolio.':radN<3?'Encore ? Le radar commence à te connaître.':'Record personnel. Tes photos sont jolies.'),4)}}}
/* ---------- décor : construction ---------- */
const DECO={};
const hAtG=(x,z)=>{const [n,d]=near(x,z);return gh(x,z,SP[n].y,d)};
// ---- dz helpers: merged geometry bag, normal maps from canvases, procedural stone / tile / wood ----
const dzM=(x,y,z,rx,ry,rz,sx,sy,sz)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0,'YXZ')),V(sx==null?1:sx,sy==null?1:sy,sz==null?1:sz));
function dzBag(){const L_=[];return{L:L_,add(g,m,c){g=g.index?g.toNonIndexed():g.clone();for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')g.deleteAttribute(k);
  if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));if(m)g.applyMatrix4(m);
  const P_=g.attributes.position,n=P_.count,cc=new Float32Array(n*3);for(let i=0;i<n;i++){const col=typeof c==='function'?c(P_.getX(i),P_.getY(i),P_.getZ(i)):(c||[1,1,1]);cc[i*3]=col[0];cc[i*3+1]=col[1];cc[i*3+2]=col[2]}
  g.setAttribute('color',new T.BufferAttribute(cc,3));L_.push(g);return g},
 mesh(mat,sh){const m=new T.Mesh(mergeGeometries(L_),mat);m.castShadow=m.receiveShadow=sh!==false;return m}}}
// box whose uv follow world metres (ut metres per texture repeat)
function dzBox(w,h,d,ut,sg){sg=sg||1;const g=new T.BoxGeometry(w,h,d,1,sg,1),uv=g.attributes.uv,sc=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]],cnt=[2*(sg+1),2*(sg+1),4,4,2*(sg+1),2*(sg+1)],ox=Math.random(),oy=Math.random();let i=0;
 for(let f=0;f<6;f++)for(let k=0;k<cnt[f];k++,i++)uv.setXY(i,uv.getX(i)*sc[f][0]/ut+ox,uv.getY(i)*sc[f][1]/ut+oy);return g}
/* flou appliqué une seule fois (et raccordé en mosaïque) au lieu d'un filtre sur chaque tracé : bien plus rapide */
function blurT(x,w,h,r){const t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').drawImage(x.canvas,0,0);x.filter=`blur(${r}px)`;for(const dx of[-w,0,w])for(const dy of[-h,0,h])x.drawImage(t,dx,dy);x.filter='none'}
function dzNrm(w,h,draw,str){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const d=x.getImageData(0,0,w,h).data,o=x.createImageData(w,h),H_=(i,j)=>d[(((j+h)%h)*w+((i+w)%w))*4]/255;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=(H_(i+1,j)-H_(i-1,j))*str,dy=(H_(i,j+1)-H_(i,j-1))*str,l=Math.hypot(dx,dy,1),k=(j*w+i)*4;o.data[k]=(-dx/l*.5+.5)*255;o.data[k+1]=(dy/l*.5+.5)*255;o.data[k+2]=(1/l*.5+.5)*255;o.data[k+3]=255}
 x.putImageData(o,0,0);const t=new T.CanvasTexture(c);t.anisotropy=ANI;t.wrapS=t.wrapT=T.RepeatWrapping;return t}
const dzRng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
// dry stone with mortar: colour + normal map, tiles seamlessly
function dzStone(w,h,o){o=o||{};const rr=dzRng(o.seed||7),rows=o.rows||14,rh=h/rows,pal=o.pal||[[184,168,142],[170,154,130],[196,180,154],[158,146,126],[178,162,136],[190,172,140]],st=[];
 for(let j=0;j<rows;j++){const ws=[];let sum=0;while(sum<w-30){const q=(o.sw||70)*(.55+rr()*.9);ws.push(q);sum+=q}let xx=-rr()*30;const sc=w/sum;for(const q of ws){st.push({x:xx,y:j*rh,w:q*sc,h:rh*(.9+rr()*.08),c:pal[rr()*pal.length|0],j:[rr()*14-7,rr()*12-6,rr()*10-5],hh:.45+rr()*.5});xx+=q*sc}}
 const each=(x,fn)=>{for(const s of st)for(const dx of[0,w])for(const dy of[0,h])fn(s,s.x+dx,s.y+dy)};
 const map=tex(w,h,x=>{x.fillStyle=o.mortar||'#7d7262';x.fillRect(0,0,w,h);each(x,(s,X,Y)=>{if(X>w+2||Y>h+2||X+s.w<-2||Y+s.h<-2)return;const g=x.createLinearGradient(0,Y,0,Y+s.h);const c=s.c,a=`rgb(${c[0]+s.j[0]+14|0},${c[1]+s.j[1]+12|0},${c[2]+s.j[2]+10|0})`,b=`rgb(${c[0]+s.j[0]-26|0},${c[1]+s.j[1]-26|0},${c[2]+s.j[2]-24|0})`;g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(X+2,Y+2,s.w-4,s.h-4,6):x.rect(X+2,Y+2,s.w-4,s.h-4);x.fill()});
  for(let k=0;k<w*h/70;k++){x.fillStyle=Math.random()<.5?'rgba(0,0,0,.09)':'rgba(255,255,255,.07)';x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}
  for(let k=0;k<26;k++){x.fillStyle='rgba(70,85,50,.12)';x.beginPath();x.ellipse(Math.random()*w,Math.random()*h,6+Math.random()*16,3+Math.random()*7,0,0,7);x.fill()}});
 const nrm=dzNrm(w,h,x=>{x.fillStyle='#161616';x.fillRect(0,0,w,h);each(x,(s,X,Y)=>{if(X>w+2||Y>h+2||X+s.w<-2||Y+s.h<-2)return;const v=s.hh*255|0;x.fillStyle=`rgb(${v},${v},${v})`;x.beginPath();x.roundRect?x.roundRect(X+3,Y+3,s.w-6,s.h-6,8):x.rect(X+3,Y+3,s.w-6,s.h-6);x.fill()});
  for(let k=0;k<w*h/40;k++){const v=Math.random()*70|0;x.fillStyle=`rgba(${v},${v},${v},.25)`;x.fillRect(Math.random()*w,Math.random()*h,2,2)}},o.str||2.6);
 return{map,nrm}}
// 3D tiled roof surface: x across (W), z down the slope (L, eave at +z), y = surface relief.
// canal profile (convex/concave courses, period p, amplitude A), courses of length r stepping down by t at each overlap,
// lower edge of each course slightly rounded; uv in metres / us so painted tile maps line up with the relief
function tileRoofG(W,L,o){o=o||{};const p=o.p||.533,A=o.A||.05,r=o.r||.267,t=o.t||.035,us=o.us||1.6,ox=o.ox||.133,sx=o.sx||6,sr=o.sr||3,prof=o.prof||'canal';
 const nx=Math.max(2,Math.round(W/p*sx)),nr=Math.max(1,Math.ceil(L/r)),pos=[],uv=[],idx=[];const cols=nx+1;let rows=0;
 const hX=x=>{const ph=2*PI*(x-ox)/p;return prof==='canal'?A*Math.cos(ph):A*(.5+.5*Math.cos(ph))**3};
 for(let k=0;k<nr;k++){const z0=-L/2+k*r,z1=Math.min(L/2,z0+r);for(let j=0;j<=sr;j++){const f=j/sr,z=z0+(z1-z0)*f,lift=t*(f<.85?f/.85:1-(f-.85)/.15*.35);
   for(let i=0;i<=nx;i++){const x=-W/2+W*i/nx;pos.push(x,hX(x)*(1-.25*(f>.9?1:0))+lift,z);uv.push(x/us,-z/us)}rows++}}
 for(let j=0;j<rows-1;j++)for(let i=0;i<nx;i++){const a=j*cols+i,b=a+1,c=a+cols,d=c+1;idx.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
// canal tiles (tuiles canal): alternating convex and concave courses, 6 columns x 6 rows per tile
function dzRoof(){const S_=512,cn=6,rn=6,cw=S_/cn,rh=S_/rn,rr=dzRng(11);const cols=[];for(let r=0;r<rn;r++)for(let c=0;c<cn;c++){const t=rr();cols.push([172+t*44,72+t*30,44+t*16,rr()<.12])}
 const map=tex(S_,S_,x=>{x.fillStyle='#4d2616';x.fillRect(0,0,S_,S_);for(let r=0;r<rn;r++)for(let c=0;c<cn;c++){const q=cols[r*cn+c],cv=c%2===0,X=c*cw,Y=r*rh,g=x.createLinearGradient(X,0,X+cw,0);const A=(f)=>`rgb(${q[0]*f|0},${q[1]*f|0},${q[2]*f|0})`;
   if(cv){g.addColorStop(0,A(.5));g.addColorStop(.35,A(1.12));g.addColorStop(.6,A(1.0));g.addColorStop(1,A(.45))}else{g.addColorStop(0,A(.95));g.addColorStop(.25,A(.55));g.addColorStop(.5,A(.38));g.addColorStop(.8,A(.62));g.addColorStop(1,A(.95))}
   x.fillStyle=g;x.fillRect(X,Y,cw,rh);const g2=x.createLinearGradient(0,Y,0,Y+rh);g2.addColorStop(0,'rgba(0,0,0,.0)');g2.addColorStop(.78,'rgba(0,0,0,.0)');g2.addColorStop(.9,'rgba(0,0,0,.5)');g2.addColorStop(1,'rgba(0,0,0,.1)');x.fillStyle=g2;x.fillRect(X,Y,cw,rh);
   if(q[3]){x.fillStyle='rgba(150,150,120,.35)';x.beginPath();x.ellipse(X+cw/2,Y+rh*.5,cw*.3,rh*.25,0,0,7);x.fill()}}
  for(let k=0;k<900;k++){x.fillStyle=Math.random()<.5?'rgba(0,0,0,.1)':'rgba(255,230,200,.07)';x.fillRect(Math.random()*S_,Math.random()*S_,2,2)}});
 const nrm=dzNrm(S_,S_,x=>{x.fillStyle='#000';x.fillRect(0,0,S_,S_);for(let r=0;r<rn;r++)for(let c=0;c<cn;c++){const cv=c%2===0,X=c*cw,Y=r*rh,g=x.createLinearGradient(X,0,X+cw,0);if(cv){g.addColorStop(0,'#303030');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#303030')}else{g.addColorStop(0,'#909090');g.addColorStop(.5,'#101010');g.addColorStop(1,'#909090')}
   x.fillStyle=g;x.fillRect(X,Y,cw,rh);const g2=x.createLinearGradient(0,Y,0,Y+rh);g2.addColorStop(0,'rgba(0,0,0,.35)');g2.addColorStop(.8,'rgba(0,0,0,0)');g2.addColorStop(.92,'rgba(0,0,0,.7)');g2.addColorStop(1,'rgba(0,0,0,.2)');x.fillStyle=g2;x.fillRect(X,Y,cw,rh)}},2.4);return{map,nrm}}
function dzWood(){const rr=dzRng(5),dr=(x,w,h,hm)=>{x.fillStyle=hm?'#8a8a8a':'#b8aa98';x.fillRect(0,0,w,h);for(let k=0;k<420;k++){const v=hm?60+rr()*160|0:120+rr()*110|0,px=rr()*w;x.fillStyle=hm?`rgb(${v},${v},${v})`:`rgba(${v},${v*.88|0},${v*.72|0},.45)`;x.fillRect(px,rr()*h,1+rr()*2,20+rr()*120)}for(let k=0;k<4;k++){x.fillStyle=hm?'#000':'rgba(30,20,10,.75)';x.fillRect(k*(w/4),0,3,h)}};
 return{map:tex(256,256,(x,w,h)=>dr(x,w,h,false)),nrm:dzNrm(256,256,(x,w,h)=>dr(x,w,h,true),2.2)}}
const dzEll=(rx,ry,rz,sg)=>new T.SphereGeometry(1,sg||16,Math.max(6,(sg||16)>>1)).scale(rx,ry,rz);
const dzTube=(a,b,r0,r1,sg)=>{const d=b.clone().sub(a),l=d.length(),g=new T.CylinderGeometry(r1,r0,l,sg||8,1,false);g.translate(0,l/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(UP,d.normalize()));g.translate(a.x,a.y,a.z);return g};
const dzN3=(x,y,z)=>Math.sin(x*3.1+Math.sin(y*2.3+z*1.7)*1.4)*Math.sin(z*2.7+Math.cos(x*1.9+y*2.9)*1.3)+Math.sin(y*3.7+z*2.1+x*.8)*.5;
/* générateur : chaque yield rend la main au navigateur pendant la construction (voir boot) */
function* deco(){
 const SH=(m)=>{m.castShadow=m.receiveShadow=true;return m};
 const stN=dzStone(512,512,{seed:7,rows:12,sw:56,str:1.5}),stoneM=new T.MeshStandardMaterial({map:stN.map,normalMap:stN.nrm,normalScale:new T.Vector2(.9,.9),roughness:.95});
 // village rubble stone: Poly Haven old_stone_wall (CC0) photo texture swapped in once loaded (same defines → no recompilation)
 if(QL>0){stoneM.vertexColors=true;const ld=new T.TextureLoader();ld.load('assets/ph/old_stone_wall_diff.webp',t=>{t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;stoneM.map=t;stoneM.color.setRGB(1.18,1.1,1.02)});
  ld.load('assets/ph/old_stone_wall_nor_gl.webp',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;stoneM.normalMap=t;stoneM.normalScale.set(1.4,1.4)})}
 const pyS=dzStone(512,512,{seed:3,rows:9,sw:110,pal:[[168,164,156],[150,146,140],[184,178,168],[160,152,140]],mortar:'#5d5a54',str:2.2}),pylM=new T.MeshStandardMaterial({map:pyS.map,normalMap:pyS.nrm,normalScale:new T.Vector2(.9,.9),roughness:.92});
 const wdT=dzWood(),detM=new T.MeshStandardMaterial({map:wdT.map,normalMap:wdT.nrm,vertexColors:true,roughness:.85});
 gorgeCliffs();
 /* --- suspension bridge --- */
 yield;{const g=new T.Group();S.add(g);const ry=GBR.y,i0=at(DU.bridge-.0125),i1=at(DU.bridge+.0125);
  const steel=new T.MeshStandardMaterial({color:0x3b3f45,metalness:.75,roughness:.45}),red=new T.MeshStandardMaterial({color:0x9a3220,metalness:.55,roughness:.5});
  // deck: steel box under the asphalt + lattice side trusses
  const strip=(a,b,ya,yb,flip)=>{const pos=[],uv=[],idx=[];let d=0;for(let i=i0;i<=i1;i++){if(i>i0)d+=SP[i].distanceTo(SP[i-1]);const p=SP[i],s=SD[i];pos.push(p.x+s.x*a,p.y+ya,p.z+s.z*a,p.x+s.x*b,p.y+yb,p.z+s.z*b);uv.push(d/4,0,d/4,1);if(i<i1){const k=(i-i0)*2;flip?idx.push(k,k+2,k+1,k+1,k+2,k+3):idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
   const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setAttribute('uv',new T.Float32BufferAttribute(uv,2));q.setIndex(idx);q.computeVertexNormals();return q};
  const trT=tex(512,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#8e2a1c';x.lineWidth=12;x.strokeRect(6,6,w-12,h-12);x.lineWidth=8;for(let k=0;k<4;k++){x.beginPath();x.moveTo(k*128,8);x.lineTo(k*128+128,h-8);x.moveTo(k*128+128,8);x.lineTo(k*128,h-8);x.stroke()}});trT.wrapS=T.RepeatWrapping;
  const trM=new T.MeshStandardMaterial({map:trT,alphaTest:.5,side:T.DoubleSide,metalness:.4,roughness:.55});
  const dk=new dzBag();for(const sd of[-1,1]){const a=sd*(W+2.55);dk.add(strip(a,a,-2.2,.02))}
  const trus=dk.mesh(trM);if(QL===0)g.add(trus);
  // QL>0: real riveted Warren trusses under the deck, 3D railings, dressed-stone pylons (Poly Haven sandstone_blocks_05)
  if(QL>0){const gus=[],segs=[],rails=[],Z1=V(0,0,1),dv=V(0,0,0),q=new T.Quaternion(),m4=new T.Matrix4(),seg=(L_,a2,b2,t,t2)=>L_.push([a2.clone(),b2.clone(),t,t2??t]);
   const at2=(f,lat,y)=>{const ix=Math.round(lerp(i0,i1,f)),p=SP[ix],sd=SD[ix];return V(p.x+sd.x*lat,p.y+y,p.z+sd.z*lat)};const np=Math.round(SP[i0].distanceTo(SP[i1])/2.6);
   for(const sd of[-1,1]){const lat=sd*(W+2.55);for(let k=0;k<np;k++){const f0=k/np,f1=(k+1)/np,T0=at2(f0,lat,-.3),T1=at2(f1,lat,-.3),B0=at2(f0,lat,-2.1),B1=at2(f1,lat,-2.1);
     seg(segs,T0,T1,.34,.42);seg(segs,B0,B1,.34,.42);for(const [yy,ff] of[[-.3,f0],[-2.1,f0]])for(const e2 of[-1,1]){const c0=at2(ff,lat+e2*.18,yy),dd=at2(f1,lat+e2*.18,yy).sub(c0).normalize();gus.push([c0.clone().addScaledVector(dd,-.36),c0.clone().addScaledVector(dd,.36),.02,.6])}seg(segs,B0,T0,.2);seg(segs,k%2?B0:T0,k%2?T1:B1,.18);
     if(sd>0){const O0=at2(f0,-lat,-2.1);seg(segs,B0,O0,.16);if(k%2===0)seg(segs,B0,at2(f1,-lat,-2.1),.1)}}
    seg(segs,at2(1,lat,-.3),at2(1,lat,-2.1),.2);
    const rl=sd*(W+2.05);for(let k=0;k<=np*2;k++){const f=k/(np*2);seg(rails,at2(f,rl,.05),at2(f,rl,1.12),.07)}
    for(const [y,t] of[[1.12,.09],[.62,.05],[.3,.05]])for(let k=0;k<np;k++)seg(rails,at2(k/np,rl,y),at2((k+1)/np,rl,y),t)}
   const mk=(L_,mt)=>{const I=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mt,L_.length);L_.forEach(([a2,b2,t,t2],j)=>{dv.subVectors(b2,a2);const ln=dv.length();q.setFromUnitVectors(Z1,dv.normalize());m4.compose(a2.clone().lerp(b2,.5),q,V(t,t2,ln+.02));I.setMatrixAt(j,m4)});I.castShadow=I.receiveShadow=true;g.add(I);return I};
   // acier peint vieilli : peinture oxyde passée, coulures de rouille verticales, écaillage aux arêtes, rouille plus rugueuse
   const trM=new T.MeshStandardMaterial({color:0x86301e,metalness:.35,roughness:.62});trM.customProgramCacheKey=()=>'trussw1';
   trM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTw;').replace('#include <project_vertex>','#include <project_vertex>\n{vec4 tw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\ntw=instanceMatrix*tw;\n#endif\nvTw=(modelMatrix*tw).xyz;}');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTw;float tH(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}float tN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(tH(i),tH(i+vec3(1,0,0)),f.x),mix(tH(i+vec3(0,1,0)),tH(i+vec3(1,1,0)),f.x),f.y),mix(mix(tH(i+vec3(0,0,1)),tH(i+vec3(1,0,1)),f.x),mix(tH(i+vec3(0,1,1)),tH(i+1.),f.x),f.y),f.z);}')
     .replace('#include <color_fragment>','#include <color_fragment>\nfloat tn=tN(vTw*1.3)*.6+tN(vTw*4.7)*.3+tN(vTw*17.)*.1;float st=tN(vec3(vTw.x*9.,vTw.y*.35,vTw.z*9.));float ru=smoothstep(.46,.66,tn*.7+st*.45);float fd=tN(vTw*.35);\ndiffuseColor.rgb*=mix(vec3(1.),vec3(1.12,1.,.92),fd)*(.82+.3*tn);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.085,.035)*(.7+.6*tN(vTw*31.)),ru);diffuseColor.rgb*=1.-.4*smoothstep(.58,.9,st)*(1.-ru);')
     .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.9,ru);')
     .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,.15,ru);')};
   mk(segs,trM);mk(gus,trM);mk(rails,new T.MeshStandardMaterial({color:0x2e3236,metalness:.7,roughness:.38}));
   const ld=new T.TextureLoader();ld.load('assets/ph/sandstone_blocks_05_diff.webp',t=>{t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;pylM.map=t;pylM.color.setRGB(1.05,1.02,.98)});
   ld.load('assets/ph/sandstone_blocks_05_nor_gl.webp',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;pylM.normalMap=t;pylM.normalScale.set(1.3,1.3)})}
  const sb=new dzBag();sb.add(strip(-W-2.6,W+2.6,-.35,-.35,true));sb.add(strip(-W-2.6,W+2.6,-2.2,-2.2,true));g.add(sb.mesh(steel));
  const rlT=tex(256,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#d9d4ca';x.fillRect(0,0,w,9);x.fillRect(0,30,w,5);for(let k=0;k<w;k+=32)x.fillRect(k,0,6,h)});rlT.wrapS=T.RepeatWrapping;
  const rlM=new T.MeshStandardMaterial({map:rlT,alphaTest:.5,side:T.DoubleSide,metalness:.6,roughness:.4}),rb=new dzBag();
  for(const sd of[-1,1]){const a=sd*(W+2);rb.add(strip(a,a,.05,1.15))}if(QL===0)g.add(rb.mesh(rlM,false));
  // expansion joints across the deck and kerbs
  yield;{const jb=new dzBag();for(const f of[0,.34,.67,1]){const ix=Math.round(lerp(i0,i1,f)),p=SP[ix],sd=SD[ix];jb.add(new T.BoxGeometry(2*(W+2.2),.03,.3),dzM(p.x,p.y+.04,p.z,0,Math.atan2(-sd.z,sd.x),0),[.2,.2,.22]);
    for(const e of[-1,1])jb.add(new T.BoxGeometry(.5,.07,.5),dzM(p.x+sd.x*e*(W+1.6),p.y+.07,p.z+sd.z*e*(W+1.6),0,Math.atan2(-sd.z,sd.x),0),[.5,.5,.5])}
   const jm=jb.mesh(new T.MeshStandardMaterial({vertexColors:true,metalness:.8,roughness:.4}),false);g.add(jm)}
  // QL>0 : trottoirs en béton surélevés (dalle, bordure chanfreinée, joints tous les 3 m, caniveau sombre au pied)
  if(QL>0){const sw=new dzBag(),swM=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide,color:new T.Color(.74,.73,.7)});LM.dirt(swM,true);
   for(const sd of[-1,1]){const k0=sd*(W+.08),k1=sd*(W+.2),o=sd*(W+2.15);const fl=sd<0;sw.add(strip(k0,k0,.02,.2,!fl),dzM(0,0,0),[.78,.77,.74]);sw.add(strip(k0,k1,.2,.215,fl),dzM(0,0,0),[.86,.85,.82]);sw.add(strip(k1,o,.215,.215,fl),dzM(0,0,0),[.72,.71,.68]);sw.add(strip(sd*(W-.25),k0,.025,.025,fl),dzM(0,0,0),[.16,.16,.17])}
   const swm=sw.mesh(swM);swm.receiveShadow=true;g.add(swm);
   const jt2=new dzBag();for(let ix=i0;ix<=i1;ix+=Math.max(1,Math.round(3/(L/N)))){const p=SP[ix],sd=SD[ix];for(const e of[-1,1])jt2.add(new T.BoxGeometry(1.95,.012,.025),dzM(p.x+sd.x*e*(W+1.18),p.y+.222,p.z+sd.z*e*(W+1.18),0,Math.atan2(-sd.z,sd.x),0),[.3,.3,.3])}
   g.add(jt2.mesh(new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),false))}
  // stone pylons at both rims (one merged mesh each), cables, hangers
  const H=21,cl=W+3.4,clc=W+2.6,pyl=[];
  for(const e of[-1,1]){const c=GBR.clone().addScaledVector(GA_,e*(GHW+1.5)),tw=new T.Group();tw.position.copy(c);tw.position.y=ry;tw.lookAt(c.clone().add(GA_).setY(ry));g.add(tw);tw.updateMatrixWorld(true);pyl.push(tw);(DECO.pyl=DECO.pyl||[]).push(tw);
   const tb=new dzBag(),bsh=y=>{const k=.82+.18*sm(-3,12,y);return[k,k,k]};
   for(const sd of[-1,1]){tb.add(dzBox(1.9,H+6,2.4,5,6),dzM(sd*cl,H/2-3,0),(x,y)=>bsh(y));tb.add(dzBox(2.3,.6,2.8,5),dzM(sd*cl,H+.3,0));tb.add(dzBox(2.1,.3,2.6,5),dzM(sd*cl,H-.95,0));tb.add(dzBox(2.1,.3,2.6,5),dzM(sd*cl,H-9,0));
    tb.add(new T.BoxGeometry(.9,.5,.9),dzM(sd*clc,H+.85,0),[.22,.22,.24])}
   tb.add(dzBox(cl*2,1.6,1.8,5),dzM(0,H-2.2,0));tb.add(new T.TorusGeometry(cl-.95,.55,10,32,PI),dzM(0,H-6.8,0,0,0,0,1,.42,1));tb.add(dzBox(cl*2,.9,1.6,5),dzM(0,H-10.8,0));
   tw.add(tb.mesh(pylM))}
  const cab=[],cb2=new dzBag(),ab=new dzBag();for(const sd of[-1,1]){const P=[],A=pyl[0].localToWorld(V(sd*clc,H+1.1,0)),B=pyl[1].localToWorld(V(sd*clc,H+1.1,0)),aA=A.clone().addScaledVector(GA_,-30),aB=B.clone().addScaledVector(GA_,30);aA.y=hAtG(aA.x,aA.z)+.4;aB.y=hAtG(aB.x,aB.z)+.4;
   for(let k=0;k<=24;k++){const f=k/24,p=A.clone().lerp(B,f);p.y=lerp(A.y,B.y,f)-(H-.6)*(1-Math.pow(2*f-1,2));P.push(p)}cab.push(P);
   for(const [a,b] of[[aA,A],[B,aB]])cb2.add(new T.TubeGeometry(new T.LineCurve3(a,b),4,.16,8));
   cb2.add(new T.TubeGeometry(new T.CatmullRomCurve3(P),72,.17,8));
   for(const a of[aA,aB])ab.add(dzBox(2.6,1.8,2.6,5),dzM(a.x,a.y,a.z,0,Math.atan2(GA_.x,GA_.z)))}
  let cbM=red;if(QL>0){const ct=tex(64,256,(x,w,h)=>{x.fillStyle='#8a2c1c';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(.5);for(let k=-40;k<40;k++){const y=k*9;const g_=x.createLinearGradient(0,y,0,y+9);g_.addColorStop(0,'#5a1a10');g_.addColorStop(.45,'#a8402a');g_.addColorStop(1,'#4a140c');x.fillStyle=g_;x.fillRect(-w*2,y,w*4,9)}x.restore();for(let i=0;i<220;i++){x.fillStyle=`rgba(${60+Math.random()*60|0},${30+Math.random()*20|0},20,${Math.random()*.25})`;x.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*5,1+Math.random()*3)}});ct.wrapS=ct.wrapT=T.RepeatWrapping;ct.repeat.set(120,1);ct.anisotropy=ANI;
   const cn=dzNrm(64,256,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(.5);for(let k=-40;k<40;k++){const g_=x.createLinearGradient(0,k*9,0,k*9+9);g_.addColorStop(0,'#202020');g_.addColorStop(.5,'#f0f0f0');g_.addColorStop(1,'#202020');x.fillStyle=g_;x.fillRect(-w*2,k*9,w*4,9)}x.restore()},2.2);cn.wrapS=cn.wrapT=T.RepeatWrapping;cn.repeat.copy(ct.repeat);
   cbM=new T.MeshStandardMaterial({map:ct,color:new T.Color(.62,.55,.52),normalMap:cn,normalScale:new T.Vector2(2,2),metalness:.45,roughness:.52,envMapIntensity:.9});steel.color.setHex(0x80868c);steel.metalness=.85;steel.roughness=.32}
  g.add(cb2.mesh(cbM));g.add(ab.mesh(pylM));
  const nh=Math.floor((GHW*2+3)/2.2),hg=new T.InstancedMesh(new T.CylinderGeometry(QL>0?.026:.04,QL>0?.026:.04,1,QL>0?6:5).translate(0,.5,0),steel,nh*2);let k=0;const m=new T.Matrix4();
  for(const P of cab){const c0=P[0],c1=P[P.length-1],cv=new T.CatmullRomCurve3(P);for(let j=1;j<nh;j++){const f=j/nh,cp=cv.getPointAt(f),lo=c0.clone().lerp(c1,f);lo.y=ry+.05;const h=cp.y-lo.y;if(h<.3)continue;m.makeScale(1,h,1).setPosition(lo.x,lo.y,lo.z);hg.setMatrixAt(k++,m);if(QL>0)(DECO.cbP=DECO.cbP||[]).push(cp.clone(),cv.getTangentAt(f))}}hg.count=k;g.add(hg);
  if(QL>0&&DECO.cbP){const P_=DECO.cbP,n2=P_.length/2,I=new T.InstancedMesh(new T.CylinderGeometry(.205,.205,.28,12),new T.MeshStandardMaterial({color:0x5e1c12,metalness:.7,roughness:.38}),n2),q=new T.Quaternion(),m2=new T.Matrix4();for(let j=0;j<n2;j++){q.setFromUnitVectors(UP,P_[j*2+1].clone().normalize());m2.compose(P_[j*2],q,V(1,1,1));I.setMatrixAt(j,m2)}I.castShadow=true;g.add(I);DECO.cbP=null}
  // river in the gorge (two levels, normal-mapped flowing water with bank foam) and the waterfall between them
  const rvN=dzNrm(256,256,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<340;i++){const px=Math.random()*w,py=Math.random()*h,v=Math.random()<.5?40+Math.random()*60|0:170+Math.random()*80|0,rw=2+Math.random()*7,rl=10+Math.random()*44;x.fillStyle=`rgb(${v},${v},${v})`;for(const dx of[-w,0,w])for(const dy of[-h,0,h]){x.beginPath();x.ellipse(px+dx,py+dy,rw,rl,0,0,7);x.fill()}}blurT(x,w,h,1.4)},4.2);
  const fT=tex(256,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(const side of[0,1])for(let i=0;i<220;i++){const e=Math.pow(Math.random(),2.2)*.2,px=(side?1-e:e)*w,py=Math.random()*h;x.fillStyle=`rgba(255,255,255,${.12+Math.random()*.5})`;x.beginPath();x.ellipse(px,py,2+Math.random()*7,4+Math.random()*14,0,0,7);x.fill()}
   for(let i=0;i<150;i++){x.fillStyle=`rgba(255,255,255,${.05+Math.random()*.2})`;x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,8+Math.random()*34)}});fT.wrapS=fT.wrapT=T.RepeatWrapping;
  const rvM=new T.MeshStandardMaterial({color:0x1d4048,roughness:.07,metalness:.15,normalMap:rvN,normalScale:new T.Vector2(.8,.8),emissive:0xe8f4f4,emissiveMap:fT,emissiveIntensity:.22,envMapIntensity:.8});
  const lv=[[-950,GFALL-6,34],[GFALL-6,950,12]];DECO.rv=[];
  for(const [a,b,dp] of lv){const len=b-a,rg=new T.PlaneGeometry(13,len,1,Math.ceil(len/7));rg.rotateX(-PI/2);const rm=rvM.clone();rm.emissiveMap=fT.clone();rm.emissiveMap.repeat.set(1,len/30);rm.emissiveMap.needsUpdate=true;rm.normalMap=rvN.clone();rm.normalMap.repeat.set(2.2,len/9);rm.normalMap.needsUpdate=true;
   const rv=new T.Mesh(rg,rm);rv.position.copy(GBR).addScaledVector(GS_,(a+b)/2);rv.position.y=ry-dp+.9;rv.lookAt(rv.position.clone().add(GA_));rv.rotateY(PI/2);rv.receiveShadow=true;g.add(rv);{rv.updateMatrixWorld(true);const mw=rv.matrixWorld,iw=mw.clone().invert(),pa=rg.attributes.position,vv=new T.Vector3();for(let k=0;k<pa.count;k++){vv.fromBufferAttribute(pa,k).applyMatrix4(mw);const [,l2]=gLoc(vv.x,vv.z);vv.addScaledVector(GA_,gMc(l2)*sm(950,760,Math.abs(l2)));vv.applyMatrix4(iw);pa.setXYZ(k,vv.x,vv.y,vv.z)}pa.needsUpdate=true;rg.computeBoundingSphere()}const sp=a<0?.6:.35;DECO.rv.push([rm.emissiveMap,sp],[rm.normalMap,sp*1.6])}
  const wfT=tex(128,512,(x,w,h)=>{const gr=x.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.12,'rgba(235,245,250,.8)');gr.addColorStop(.88,'rgba(235,245,250,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
   x.globalCompositeOperation='destination-out';for(let i=0;i<190;i++){x.fillStyle=`rgba(0,0,0,${Math.random()*.6})`;x.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*6,20+Math.random()*90)}x.globalCompositeOperation='source-over';for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${.2+Math.random()*.4})`;x.fillRect(10+Math.random()*(w-20),Math.random()*h,1+Math.random()*2,12+Math.random()*50)}});wfT.wrapS=wfT.wrapT=T.RepeatWrapping;
  const drop=22.5;DECO.wf=[];for(let L2=0;L2<3;L2++){const t2=wfT.clone();t2.needsUpdate=true;t2.repeat.set(1,1.2+L2*.6);t2.offset.x=L2*.3;const wm=new T.MeshBasicMaterial({map:t2,transparent:true,depthWrite:false,opacity:[.85,.6,.4][L2],color:0xdfeef2,side:T.DoubleSide});
   const wf=new T.Mesh(new T.PlaneGeometry(12-L2*1.2,drop,1,8),wm);wf.position.copy(GBR).addScaledVector(GS_,GFALL-6.4-L2*.45);wf.position.y=ry-34+.9+drop/2-L2*.2;wf.lookAt(wf.position.clone().addScaledVector(GS_,-1));g.add(wf);DECO.wf.push(t2)}
  // spray and mist at the foot of the fall: one Points object
  yield;{const NM=MOB?40:90,mp=new Float32Array(NM*3),mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(mp,3));const mo=new Float32Array(NM*4);for(let j=0;j<NM*4;j++)mo[j]=Math.random();
   const pts=new T.Points(mg,new T.PointsMaterial({map:puffT,color:0xf2f6f8,size:7.5,transparent:true,opacity:.3,depthWrite:false}));pts.frustumCulled=false;g.add(pts);DECO.mist={o:pts,mp,mo,n:NM,c:GBR.clone().addScaledVector(GS_,GFALL-8.4).setY(ry-33.5),A:GA_.clone(),S:GS_.clone()}}}
 /* --- lake: fresnel + ripple normals + shore foam, pontoon, reeds --- */
 yield;{const geo=new T.CircleGeometry(LK.r+3.5,72),lkN=dzNrm(512,512,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){const px=Math.random()*w,py=Math.random()*h,v=Math.random()<.5?60+Math.random()*50|0:150+Math.random()*80|0,rw=2+Math.random()*9;x.fillStyle=`rgb(${v},${v},${v})`;for(const dx of[-w,0,w])for(const dy of[-h,0,h]){x.beginPath();x.ellipse(px+dx,py+dy,rw,rw*(.35+Math.random()*.5),Math.random()*3,0,7);x.fill()}}blurT(x,w,h,1.2)},3.2);let lake;
  if(!MOB&&Reflector){lake=new Reflector(geo,{textureWidth:Math.round(innerWidth*.4),textureHeight:Math.round(innerHeight*.4),clipBias:.003,shader:{
    uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:WU,deep:{value:new T.Color(0x0b2229)},nmap:{value:lkN},R:{value:LK.r},C:{value:new T.Vector2(LK.x,LK.z)}},
    vertexShader:'uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;void main(){vUv=textureMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 color,deep;uniform sampler2D tDiffuse,nmap;uniform float time,R;uniform vec2 C;varying vec4 vUv;varying vec3 vW;void main(){vec2 p=vW.xz;vec3 n1=texture2D(nmap,p*.09+vec2(time*.011,time*.006)).xyz*2.-1.,n2=texture2D(nmap,p*.31-vec2(time*.019,-time*.012)).xyz*2.-1.,n3=texture2D(nmap,p*1.1+vec2(time*.03,-time*.02)).xyz*2.-1.;vec2 g=n1.xy+n2.xy*.6+n3.xy*.25;vec4 uv=vUv;uv.xy+=g*.014*uv.w;vec3 r=texture2DProj(tDiffuse,uv).rgb;vec3 V=normalize(cameraPosition-vW);vec3 N=normalize(vec3(g.x*.3,1.,g.y*.3));float fr=.06+.94*pow(1.-max(dot(V,N),0.),4.);float d=length(p-C);float sh=smoothstep(R-9.,R+1.,d);vec3 body=mix(deep,vec3(.13,.28,.24),sh*.8);vec3 col=mix(body,r*vec3(.86,.93,.95),clamp(fr+.1,0.,1.));float nn=texture2D(nmap,p*.17+time*.004).r*.6+texture2D(nmap,p*.5-time*.006).g*.4;float band=smoothstep(R-.4,R+.7,d)*(1.-smoothstep(R+1.5,R+2.6,d));float foam=band*smoothstep(.62,.86,nn+band*.1);float sl=smoothstep(R-3.,R+1.2,d);col=mix(col,mix(vec3(.11,.12,.08),vec3(.2,.17,.11),smoothstep(R,R+2.2,d))*(.8+.4*nn),sl*.75);col=mix(col,vec3(.62,.64,.58),foam*.25);col+=vec3(.9,.95,1.)*pow(max(g.x+g.y,0.),6.)*.06;float a=1.-smoothstep(R+1.7,R+3.2,d);gl_FragColor=vec4(col,a);}'}});
   lake.material.transparent=true;lake.material.depthWrite=false}
  else{lkN.repeat.set(9,9);lake=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x163640,roughness:.05,metalness:.7,normalMap:lkN,normalScale:new T.Vector2(.5,.5),transparent:true,opacity:.92}))}
  lake.rotation.x=-PI/2;lake.position.set(LK.x,LK.y,LK.z);lake.renderOrder=1;S.add(lake);DECO.lake=lake;if(lake.material.uniforms&&lake.material.uniforms.time)DECO.lakeU=lake.material.uniforms.time;DECO.lkN=MOB?lkN:null;
  // wooden pontoon (planks, posts, mooring rope) and a rowing boat: two draw calls
  const jt=new T.Group(),i=LKi,dir=V(LK.x-SP[i].x,0,LK.z-SP[i].z).normalize();jt.position.set(LK.x,LK.y+.35,LK.z).addScaledVector(dir,-(LK.r-4));jt.lookAt(LK.x,LK.y+.35,LK.z);S.add(jt);
  yield;{const jb=new dzBag(),rr=dzRng(21);for(let k=0;k<26;k++){const t=.9+rr()*.2;jb.add(dzBox(.34,.07,2.15,2),dzM(-.55+(k%2)*.02,0,-3+k*.46,0,0,0,1,1,1),[.55*t,.43*t,.3*t]);jb.add(dzBox(.34,.07,2.15,2),dzM(.55,0,-3+k*.46,0,0,0,1,1,1),[.5*t,.4*t,.28*t])}
   for(const xx of[-1.2,0,1.2])jb.add(dzBox(.14,.16,12.2,2),dzM(xx,-.17,3),[.3,.23,.17]);
   for(const zz of[-2.7,.8,4.3,7.8,9.1])for(const xx of[-1.25,1.25])jb.add(new T.CylinderGeometry(.11,.13,2.6,8),dzM(xx,-.9,zz+(xx>0?.3:0)),[.36,.3,.24]);
   jb.add(new T.TorusGeometry(.12,.02,5,10),dzM(1.25,.3,9.1,PI/2),[.8,.75,.6]);
   const pl=jb.mesh(detM);pl.position.z=0;jt.add(pl)}
  yield;{const bb=new dzBag(),hull=new T.SphereGeometry(1,20,10,0,PI*2,PI/2,PI/2).scale(.62,.42,1.7);bb.add(hull,dzM(0,.1,0),[.18,.36,.56]);bb.add(new T.TorusGeometry(1,.035,6,28).scale(.62,1.7,1).rotateX(PI/2),dzM(0,.1,0),[.82,.78,.7]);
   bb.add(dzBox(1.1,.05,.26,1),dzM(0,-.06,.2),[.5,.38,.25]);bb.add(dzBox(1.1,.05,.26,1),dzM(0,-.06,-.6),[.5,.38,.25]);
   const bo=bb.mesh(new T.MeshStandardMaterial({vertexColors:true,roughness:.5,side:T.DoubleSide}));bo.position.set(2.7,-.18,8);jt.add(bo);DECO.boat=bo}
  // cattails and reeds, clustered along the shore: one instanced mesh
  yield;{const rb=new dzBag(),rr=dzRng(8),NBL=QL>0?13:5;for(let b=0;b<NBL;b++){const a=(b/NBL-.5)*1.3+(rr()-.5)*.3,hh=(QL>0?.8+rr()*1.2:1.1+rr()*.9),bw=QL>0?.011+rr()*.012:.05+rr()*.025,dry=rr(),col=QL>0?[.2+dry*.28,.3+dry*.12,.1+dry*.06]:[.28+rr()*.12,.4+rr()*.1,.15];const sg=6,P=[],Nn=[],Ix=[];
    for(let q=0;q<=sg;q++){const t=q/sg,x=Math.sin(a)*t*.25+Math.sin(t*2.2)*.02*(b%2?1:-1)*t*3,y=t*hh,w=bw*(1-t*t*.92);P.push(x-w,y,0,x+w,y,0)}for(let q=0;q<sg;q++)Ix.push(q*2,q*2+1,q*2+2,q*2+1,q*2+3,q*2+2);
    const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(P,3));bg.setIndex(Ix);bg.computeVertexNormals();rb.add(bg,dzM((rr()-.5)*.12,0,(rr()-.5)*.12,0,b*2.399,0),col)}
   if(QL>0)for(let b=0;b<3;b++){const a=b*2.1,h_=1.35+b*.18,ox=Math.cos(a)*.07,oz=Math.sin(a)*.07;rb.add(new T.CylinderGeometry(.006,.009,h_+.25,4).translate(0,(h_+.25)/2,0),dzM(ox,0,oz,(b-1)*.05,0,(b-1)*.06),[.36,.4,.2]);rb.add(new T.CylinderGeometry(.026,.026,.22,7),dzM(ox+(b-1)*.06*h_*.5,h_,oz),[.24,.13,.07])}
   else for(let b=0;b<2;b++){const a=b*2.5;rb.add(new T.CylinderGeometry(.028,.028,1.5,5).translate(0,.75,0),dzM(0,0,0,0,0,0),[.3,.42,.18]);rb.add(dzEll(.045,.2,.045,6),dzM(Math.sin(a)*.02,1.5+.0,0),[.28,.15,.08])}
   const NRd=MOB?160:QL>0?520:340,rd=new T.InstancedMesh(mergeGeometries(rb.L),new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide}),NRd),m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();let k=0;
   for(let c=0;c<NRd/6&&k<NRd;c++){const a=Math.random()*6.283,r=LK.r+.2+Math.random()*2.6;const cx=LK.x+Math.cos(a)*r,cz=LK.z+Math.sin(a)*r;for(let j=0;j<6&&k<NRd;j++){const x=cx+(Math.random()-.5)*2.2,z=cz+(Math.random()-.5)*2.2,y=Math.max(LK.y-.5,hAtG(x,z)-.15);e.set((Math.random()-.5)*.25,Math.random()*6,(Math.random()-.5)*.25);const sc=.7+Math.random()*.9;m.compose(V(x,y,z),q.setFromEuler(e),V(sc,sc,sc));rd.setMatrixAt(k++,m)}}
   rd.count=k;rd.receiveShadow=true;S.add(rd)}}
 /* --- Ardèche village: dry-stone houses, canal-tile roofs, shutters, chimneys, church, field walls, lamps (merged: 4 draw calls) --- */
 yield;{const rf=dzRoof(),roofM=new T.MeshStandardMaterial({map:rf.map,normalMap:rf.nrm,normalScale:new T.Vector2(1.3,1.3),roughness:.82});
  const glowM=new T.MeshStandardMaterial({color:0x14181c,roughness:.2,metalness:.55,emissive:0xffb066,emissiveIntensity:0});emis.push([glowM,0,1.7]);
  const walls=new dzBag(),roofs=new dzBag(),det=new dzBag(),glow=new dzBag(),rr=dzRng(77);
  const SHC=[[.3,.5,.56],[.42,.56,.34],[.5,.34,.22],[.56,.66,.72],[.66,.32,.22]],LT=[1.12,1.09,1.02];
  const tri=(wd,hh,d)=>{const s=new T.Shape();s.moveTo(-wd/2,0);s.lineTo(wd/2,0);s.lineTo(0,hh);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/3.4,u.getY(i)/3.4);return g};
  const arch=(ww,wh,d,sc)=>{const s=new T.Shape();s.moveTo(-ww/2,-wh/2);s.lineTo(ww/2,-wh/2);s.lineTo(ww/2,wh/2-ww/2);s.absarc(0,wh/2-ww/2,ww/2,0,PI,false);s.closePath();const g=d?new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}):new T.ShapeGeometry(s,10);if(d){const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/3.4,u.getY(i)/3.4)}return g};
  // one window or door on a facade; (px,py,pz,yaw) is the facade point and outward direction in building space
  const opening=(HMb,px,py,pz,yaw,ww,wh,shut,door,archd)=>{const wm=(lx,ly,lz,sx2)=>HMb.clone().multiply(dzM(px,py,pz,0,yaw,0)).multiply(dzM(lx,ly,lz));
   if(archd){walls.add(arch(ww+.36,wh+.3,.14),wm(0,0,-.02),LT);glow.add(arch(ww,wh,0),wm(0,0,.14))}
   else{walls.add(dzBox(ww+.34,wh+.3,.1,3.4),wm(0,0,0),LT);
    if(door){det.add(dzBox(ww,wh,.07,1.2),wm(0,0,.07),[.34,.22,.13]);for(const q of[-1,1])det.add(dzBox(.05,wh,.04,1),wm(q*ww*.22,0,.11),[.2,.13,.08]);walls.add(dzBox(ww+.8,.2,.55,3.4),wm(0,-wh/2-.08,.25),[.9,.88,.84]);det.add(new T.SphereGeometry(.04,6,4),wm(ww*.35,0,.13),[.7,.6,.3])}
    else{glow.add(new T.PlaneGeometry(ww,wh),wm(0,0,.075));det.add(dzBox(.035,wh,.04,1),wm(0,0,.09),[.88,.86,.8]);det.add(dzBox(ww,.035,.04,1),wm(0,wh*.1,.09),[.88,.86,.8]);
     walls.add(dzBox(ww+.54,.1,.34,3.4),wm(0,-wh/2-.2,.12),[1.15,1.12,1.06]);walls.add(dzBox(ww+.44,.17,.2,3.4),wm(0,wh/2+.2,.08),[1.1,1.07,1])}
    if(shut)for(const q of[-1,1])det.add(dzBox(ww*.52,wh+.1,.05,1),wm(q*(ww/2+ww*.26+.2),0,.07),shut)
    // jardinière fleurie sous les fenêtres à volets (géraniums, lavande, pétunias)
    if(QL>0&&shut&&!door&&rr()<.75){det.add(dzBox(ww+.2,.2,.26,1),wm(0,-wh/2-.42,.24),[.42,.24,.14]);const FC=[[.85,.08,.1],[.95,.3,.45],[.6,.35,.85],[.98,.9,.92],[.9,.15,.25]],fc=FC[(rr()*FC.length)|0];
     for(let f=0;f<10;f++){const fx=(f/9-.5)*(ww+.1),lf=f%3===0;det.add(new T.IcosahedronGeometry(lf?.15:.13,0),wm(fx,-wh/2-.22+rr()*.1,.27+(rr()-.5)*.12),lf?[.12,.32,.08]:fc)}for(let f=0;f<4;f++)det.add(new T.IcosahedronGeometry(.1,0),wm((rr()-.5)*ww,-wh/2-.62-rr()*.25,.38),f%2?[.12,.32,.08]:fc)}}};
  const body=(HMb,w,dp,h,gy,o)=>{const tn=[1+(rr()-.5)*.1,1+(rr()-.5)*.07,1+(rr()-.5)*.13],gr=(x,y,z)=>{const k=lerp(.62,1,sm(gy,gy+2.4,y))*(.94+.06*sm(gy+h*.5,gy+h,y));return[tn[0]*k,tn[1]*k,tn[2]*k]};
   const rh=dp/2*.38,t=.38,ang=Math.atan(t),lx=w+.9,hr=dp/2+.45,sl=hr*Math.sqrt(1+t*t)+.08,M=(x,y,z,rx,ry,rz)=>HMb.clone().multiply(dzM(x,y,z,rx,ry,rz));
   walls.add(dzBox(w,h+.7,dp,3.4,4),M(0,(h-.7)/2,0),gr);walls.add(dzBox(w+.12,.5,dp+.12,3.4),M(0,.05,0),(x,y,z)=>{const q=gr(x,y,z);return[q[0]*.85,q[1]*.85,q[2]*.85]});
   for(let y=.3,j=0;y<h-.2;y+=.55,j++)for(const sx of[-1,1])for(const sz of[-1,1]){const a=j%2===0;walls.add(a?dzBox(.62,.26,.36,3):dzBox(.36,.26,.62,3),M(sx*(w/2-(a?.3:.17)+.03),y,sz*(dp/2-(a?.17:.3)+.03)),(x,yy,z)=>{const q=gr(x,yy,z);return[q[0]*LT[0],q[1]*LT[1],q[2]*LT[2]]})}
   for(const sx of[-1,1])walls.add(tri(dp,rh,.34),M(sx*(w/2-.17),h,0,0,PI/2,0),gr);
   const tcol=(x,y,z)=>{const q=Math.sin(Math.floor(x/.53)*12.99+Math.floor(z/.27)*78.23+Math.floor(y/.27)*37.7)*43758.5,f=q-Math.floor(q),v=.8+f*.32;return[v*(1+(f-.5)*.08),v,v*(1-(f-.5)*.1)]};
   for(const sd of[-1,1]){if(QL>0){const tg=tileRoofG(lx,sl,{sx:QL>1?6:4,sr:QL>1?3:2});if(sd<0)tg.rotateY(PI);roofs.add(tg,M(0,h+(rh-.45*t)/2+.02+.075,sd*hr/2,sd*ang,0,0).multiply(dzM(0,0,0,0,0,0)),tcol);
     roofs.add(dzBox(lx,.1,sl,1.6),M(0,h+(rh-.45*t)/2+.02-.02,sd*hr/2,sd*ang,0,0),[.5,.42,.4])}else
    roofs.add(dzBox(lx,.15,sl,1.6),M(0,h+(rh-.45*t)/2+.02,sd*hr/2,sd*ang,0,0),()=>{const v=.88+rr()*.0+.1;return[v,v,v]});walls.add(dzBox(w+.5,.2,.28,3.4),M(0,h-.12,sd*(dp/2+.08)),LT)}
   // génoise (two courses of tile ends under the eaves), zinc gutter and downpipes at the corners
   if(QL>0)for(const sd of[-1,1]){for(let k=0;k<2;k++)for(let x=-w/2-.1-k*.1;x<w/2+.1+k*.1;x+=.27){const tg=new T.CylinderGeometry(.11,.11,.24+k*.12,8,1,true,PI/2,PI);tg.rotateX(PI/2);roofs.add(tg,M(x+.135,h+.06+k*.17,sd*(dp/2+.1+k*.07)),tcol(x*5,k,sd))}
    det.add(new T.CylinderGeometry(.07,.07,lx,10,1,true,0,PI).rotateZ(PI/2).rotateX(PI/2),M(0,h+.26,sd*(hr+.02)),[.62,.64,.66]);
    det.add(new T.CylinderGeometry(.045,.045,h+.2,8),M(sd*(w/2+.32),(h+.2)/2,sd*(dp/2+.18)),[.6,.62,.64])}
   if(QL>0){for(let x=-lx/2;x<lx/2-.01;x+=.42){const rg=new T.CylinderGeometry(.16,.19,.46,10,1,true,-PI/2,PI);rg.rotateZ(PI/2);roofs.add(rg,M(x+.21,h+rh+.1,0),tcol(x*7,0,1))}}
   else roofs.add(dzBox(lx+.08,.2,.2,1.6),M(0,h+rh+.07,0,PI/4,0,0),[.95,.9,.88]);
   return{rh,M}};
  const lampPts=[],lampAt=(x,z)=>lampPts.push([x,z]);const VTR=[],VTN=[];
  for(const hs of VIL){yield;const gy=hs.y-.25,HM=new T.Matrix4().compose(V(hs.x,gy,hs.z),new T.Quaternion().setFromAxisAngle(UP,hs.ry),V(1,1,1)),sc=SHC[hs.k%SHC.length];
   if(hs.ch){const HN=HM.clone().multiply(dzM(0,0,0,0,-PI/2,0)),{rh,M}=body(HN,hs.dp,hs.w,hs.h,gy);
    for(const sd of[-1,1])for(const xx of[-4.6,0,4.6])opening(HN,xx,hs.h*.5,sd*hs.w/2,sd>0?0:PI,.9,2.5,null,false,true);
    const tz=hs.dp/2-1,TH=17,TM=(x,y,z,rx,ry,rz)=>HM.clone().multiply(dzM(x,y,z,rx,ry,rz));
    walls.add(dzBox(3.6,TH+.7,3.6,3.4,5),TM(0,(TH-.7)/2,tz),(x,y)=>{const k=lerp(.62,1,sm(gy,gy+2.4,y));return[k,k,k]});walls.add(dzBox(4.1,.3,4.1,3.4),TM(0,TH-.05,tz),LT);walls.add(dzBox(3.9,.3,3.9,3.4),TM(0,10.8,tz),LT);
    for(let q=0;q<4;q++){const yaw=q*PI/2,fx=Math.sin(yaw),fz=Math.cos(yaw),bm=TM(fx*1.8,13.6,tz+fz*1.8,0,yaw,0);walls.add(arch(1.5,2.6,.16),bm.clone().multiply(dzM(0,0,-.04)),LT);det.add(arch(1.1,2.3,0),bm.clone().multiply(dzM(0,0,.13)),[.03,.03,.035])}
    opening(HM,0,1.5,hs.dp/2-1+1.8,0,1.4,2.6,null,true,false);
    const sp=new T.ConeGeometry(2.95,4.8,4);sp.rotateY(PI/4);{const u=sp.attributes.uv;for(let i=0;i<u.count;u.setXY(i,u.getX(i)*3,u.getY(i)*3),i++);}roofs.add(sp,TM(0,TH+2.4,tz),[.85,.85,.9]);
    det.add(dzBox(.12,1.3,.12,1),TM(0,TH+5.2,tz),[.1,.1,.11]);det.add(dzBox(.6,.1,.1,1),TM(0,TH+5.5,tz),[.1,.1,.11]);
    for(const [a,b] of[[-3.6,-1],[3.4,1],[0,0]])lampAt(hs.x+Math.sin(hs.ry)*a,hs.z+Math.cos(hs.ry)*a);
    // platanes de la place autour de l'église
    if(QL>0||!MOB)for(let q=0;q<7;q++){const an=hs.ry+q/7*6.283+.3,r=13+rr()*3,x=hs.x+Math.sin(an)*r,z=hs.z+Math.cos(an)*r,[nn,d]=near(x,z);if(d<W+52)continue;VTR.push(x,hAtG(x,z)-.1,z,(1.05+rr()*.3)*2.1);VTN.push(.35,.52,.22,.2)}
    continue}
   const {rh,M}=body(HM,hs.w,hs.dp,hs.h,gy),nw=Math.max(2,Math.round(hs.w/2.8)),two=hs.h>5.5;
   for(const sd of[-1,1])for(let q=0;q<nw;q++){const x=(q+.5)*hs.w/nw-hs.w/2,door=sd>0&&hs.k%3===0&&q===nw>>1;
    opening(HM,x,door?1.15:1.85,sd*hs.dp/2,sd>0?0:PI,door?1.0:.8,door?2.1:1.25,door?null:sc,door,false);if(two)opening(HM,x,hs.h-1.55,sd*hs.dp/2,sd>0?0:PI,.8,1.2,sc,false,false)}
   for(const sx of[-1,1])opening(HM,sx*hs.w/2,1.85,0,sx>0?PI/2:-PI/2,.8,1.25,sc,false,false);
   // balcon en bois à l'étage, côté route ; arbres de jardin derrière la maison
   if(QL>0&&two){const bx=((nw>>1)+.5)*hs.w/nw-hs.w/2,by=hs.h-2.3,bz=hs.dp/2;det.add(dzBox(2.1,.1,.85,1),M(bx,by,bz+.42),[.36,.24,.14]);for(const q of[-1,1])det.add(dzBox(.1,.1,.85,1),M(bx+q*.7,by-.12,bz+.42),[.3,.2,.12]);
    det.add(dzBox(2.1,.07,.07,1),M(bx,by+1,bz+.82),[.36,.24,.14]);for(let q=0;q<=12;q++)det.add(dzBox(.045,.95,.045,1),M(bx-1.02+q*.17,by+.5,bz+.82),[.34,.22,.13]);for(const q of[-1,1]){det.add(dzBox(.07,.07,.8,1),M(bx+q*1.02,by+1,bz+.42),[.36,.24,.14]);for(let r=0;r<4;r++)det.add(dzBox(.045,.95,.045,1),M(bx+q*1.02,by+.5,bz+.1+r*.2),[.34,.22,.13])}}
   if(QL>0||!MOB){const gv=V(0,0,0);for(let t2=0;t2<2;t2++){gv.set((rr()-.5)*hs.w,0,-hs.dp/2-3-rr()*5).applyMatrix4(HM);if(near(gv.x,gv.z)[1]<W+30)continue;VTR.push(gv.x,hAtG(gv.x,gv.z)-.1,gv.z,(1+rr()*.45)*2.1);VTN.push(.3,.5,.2,.15*rr())}}
   walls.add(dzBox(.78,rh+1.3,.78,3.4),M(hs.w*.27,hs.h+(rh+1.3)/2-.55,0),(x,y,z)=>{const k=lerp(.8,1,sm(hs.h,hs.h+3,y));return[k,k*.97,k*.94]});walls.add(dzBox(1,.14,1,3.4),M(hs.w*.27,hs.h+rh+.8,0),LT);
   for(const q of[-1,1])det.add(new T.CylinderGeometry(.1,.13,.34,7),M(hs.w*.27+q*.2,hs.h+rh+1.04,0),[.6,.3,.2])}
  if(VTR.length)S.add(broadImp(VTR,VTN));
  // dry-stone terrace walls following the ground
  yield;{const i=at(DU.vil),yaw0=Math.atan2(TG[i].x,TG[i].z);
   const run=(ax,az,bx,bz,hh,th)=>{const len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(len/2.4)),yw=Math.atan2(bx-ax,bz-az);let px=ax,pz=az,py=hAtG(ax,az);
    for(let k=1;k<=n;k++){const nx=ax+(bx-ax)*k/n,nz2=az+(bz-az)*k/n,ny=hAtG(nx,nz2),sl=Math.hypot(nx-px,nz2-pz),pitch=-Math.atan2(ny-py,sl),h2=hh*(.92+rr()*.16);
     walls.add(dzBox(th,h2+.4,sl+.1,2.4,3),dzM((px+nx)/2,(py+ny)/2+(h2-.4)/2,(pz+nz2)/2,pitch,yw,0),()=>{const v=.82+rr()*.2;return[v,v,v*.97]});
     walls.add(dzBox(th+.14,.13,sl+.05,2.4),dzM((px+nx)/2,(py+ny)/2+h2+.02,(pz+nz2)/2,pitch,yw,0),[1.12,1.1,1.04]);px=nx;pz=nz2;py=ny}};
   for(let k=0;k<5;k++){const a=-34+k*15,c=SP[i].clone().addScaledVector(TG[i],a).addScaledVector(SD[i],W+12+(k%2)*3),yw=yaw0+(k%2?.05:-.04),dx=Math.sin(yw)*6,dz=Math.cos(yw)*6;run(c.x-dx,c.z-dz,c.x+dx,c.z+dz,1.05,.58)}
   for(const a of[-30,-8,14,36]){const c=SP[i].clone().addScaledVector(TG[i],a).addScaledVector(SD[i],W+14);run(c.x,c.z,c.x+SD[i].x*11,c.z+SD[i].z*11,.95,.52)}
   // street lamps along the road side of the village
   for(let a=-33;a<=33;a+=11)lampAt(SP[i].x+TG[i].x*a+SD[i].x*(W+2.6),SP[i].z+TG[i].z*a+SD[i].z*(W+2.6));
   for(const [x,z] of lampPts){const y=hAtG(x,z);det.add(new T.CylinderGeometry(.045,.07,4.4,6),dzM(x,y+2.2,z),[.1,.1,.11]);det.add(dzBox(.8,.05,.05,1),dzM(x+SD[i].x*-.0,y+4.35,z),[.1,.1,.11]);glow.add(new T.CylinderGeometry(.17,.12,.4,6),dzM(x,y+4.1,z),[1,1,1]);det.add(new T.ConeGeometry(.24,.18,6),dzM(x,y+4.4,z),[.1,.1,.11])}}
  // guirlandes de Noël sous les avant-toits (décembre et jusqu'au 6 janvier)
  yield;{const d0=new Date(),xm=d0.getMonth()===11||(d0.getMonth()===0&&d0.getDate()<=6);if(xm){const P=[],C=[],pal=[[1,.25,.15],[1,.75,.25],[.35,1,.45],[.4,.6,1],[1,.95,.8]],v=new T.Vector3();let q=0;
   for(const hs of VIL){if(hs.ch)continue;const HM=new T.Matrix4().compose(V(hs.x,hs.y-.25,hs.z),new T.Quaternion().setFromAxisAngle(UP,hs.ry),V(1,1,1)),nb=Math.round(hs.w/.42);
    const nd=Math.round(hs.dp/.42),add=(x,y,z)=>{v.set(x,y,z).applyMatrix4(HM);P.push(v.x,v.y,v.z);C.push(...pal[q++%pal.length])};for(const sd of[-1,1]){for(let k=0;k<=nb;k++){const f=k/nb;add((f-.5)*hs.w,hs.h-.12-.22*Math.sin(f*PI*3)**2,sd*(hs.dp/2+.32))}for(let k=1;k<nd;k++){const f=k/nd;add(sd*(hs.w/2+.06),hs.h-.25-.18*Math.sin(f*PI*2)**2,(f-.5)*hs.dp)}}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));
   const xmM=new T.PointsMaterial({size:.62,map:puffT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.9});const xp=new T.Points(g,xmM);xp.frustumCulled=true;S.add(xp);DECO.xmas=xmM}}
  // chalets: stone ground floor, log/plank upper floor, deep snow-loaded roof, balcony with balusters, lit windows, stone chimney
  if(CHL.length){const snow=new dzBag(),snM=new T.MeshStandardMaterial({color:0xeef3fb,roughness:.78,envMapIntensity:.8,emissive:new T.Color(.024,.04,.08)}),_snG=QL>0?(snM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSw;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvSw=(modelMatrix*vec4(transformed,1.)).xyz;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vSw;float s3h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float s3n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(s3h(i),s3h(i+vec3(1,0,0)),f.x),mix(s3h(i+vec3(0,1,0)),s3h(i+vec3(1,1,0)),f.x),f.y),mix(mix(s3h(i+vec3(0,0,1)),s3h(i+vec3(1,0,1)),f.x),mix(s3h(i+vec3(0,1,1)),s3h(i+vec3(1,1,1)),f.x),f.y),f.z);}').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 p=vSw*5.;float e=.15,h0=s3n(p)+.5*s3n(p*3.1),hx=s3n(p+vec3(e,0,0))+.5*s3n((p+vec3(e,0,0))*3.1),hy=s3n(p+vec3(0,e,0))+.5*s3n((p+vec3(0,e,0))*3.1),hz=s3n(p+vec3(0,0,e))+.5*s3n((p+vec3(0,0,e))*3.1);vec3 gV=(viewMatrix*vec4(hx-h0,hy-h0,hz-h0,0.)).xyz/e;normal=normalize(normal-gV*.13);{vec2 dw=normalize(vec2(.8,.6));float ph=dot(vSw.xz,dw)*7.+2.*s3n(vSw*.6),rp=cos(ph)*(.6+.4*s3n(vSw*.25));vec3 rg=(viewMatrix*vec4(dw.x,0.,dw.y,0.)).xyz;normal=normalize(normal-rg*rp*.07);}diffuseColor.rgb*=(.9+.14*h0)*vec3(.97,.98,1.02);}')},snM.customProgramCacheKey=()=>'snG2'):0,bumpG=()=>{const pts=[];for(let k=0;k<=12;k++){const r=k/12;pts.push(new T.Vector2(r,Math.exp(-4.2*r*r)-Math.exp(-4.2)*r))}pts.reverse();return new T.LatheGeometry(pts,20)},WD=[.62,.44,.3],WK=[.36,.24,.15];
   const chW=new dzBag();
   for(const c of CHL){const gy=c.y-.3,HM=new T.Matrix4().compose(V(c.x,gy,c.z),new T.Quaternion().setFromAxisAngle(UP,c.ry),V(1,1,1)),M=(x,y,z,rx,ry,rz)=>HM.clone().multiply(dzM(x,y,z,rx,ry,rz)),w=c.w,d=c.dp,H1=2.1,H2=2.8,rh=2.7,hd=d/2+1.1,ang=Math.atan(rh/(d/2)),sl=hd/Math.cos(ang);
    walls.add(dzBox(w,H1,d,3.4,2),M(0,H1/2,0),(x,y)=>{const k=lerp(.7,1,sm(gy,gy+1.6,y));return[k,k,k]});
    chW.add(dzBox(w-.06,H2,d-.06,1.4,3),M(0,H1+H2/2,0),[.78,.66,.55]);
    for(const sx of[-1,1]){chW.add(tri(d,rh,.25),M(sx*(w/2-.12),H1+H2,0,0,PI/2,0),[.72,.6,.5]);for(const sz of[-1,1])det.add(dzBox(.24,H2+.1,.24,1),M(sx*(w/2-.1),H1+H2/2,sz*(d/2-.1)),WK)}
    for(const sd of[-1,1]){const cy=H1+H2+rh/2-.05,cz=sd*hd/2;det.add(dzBox(w+1.6,.16,sl,1.2),M(0,cy,cz,sd*ang,0,0),WK);snow.add(dzBox(w+1.5,.42,sl-.05,1),M(0,cy+.28*Math.cos(ang),cz+sd*.28*Math.sin(ang),sd*ang,0,0),[1,1,1]);
     const eg=new T.CylinderGeometry(.22,.22,w+1.5,10,1);eg.rotateZ(PI/2);snow.add(eg,M(0,H1+H2+rh/2-sl/2*Math.sin(ang)+.12,sd*(hd)-sd*.02),[.97,.98,1])}
    {const rg=new T.CylinderGeometry(.32,.32,w+1.6,12,1);rg.rotateZ(PI/2);snow.add(rg,M(0,H1+H2+rh+.24,0),[1,1,1])}
    // balcony on the road side
    det.add(dzBox(w-.8,.16,1.4,1.2),M(0,H1+.08,d/2+.7),WK);for(let x=-w/2+.6;x<=w/2-.55;x+=.22)det.add(dzBox(.09,.95,.035,1),M(x,H1+.6,d/2+1.37),WD);det.add(dzBox(w-.8,.1,.12,1),M(0,H1+1.12,d/2+1.37),WK);snow.add(dzBox(w-.8,.1,.16,1),M(0,H1+1.21,d/2+1.37),[1,1,1]);
    for(const sx of[-1,1])det.add(dzBox(.14,.14,1.5,1),M(sx*(w/2-.45),H1-.1,d/2+.7),WK);
    // windows (lit at night), green shutters, front door
    for(const [x,y,zs] of[[-w/4,H1+1.5,1],[w/4,H1+1.5,1],[-w/4,H1+1.5,-1],[w/4,H1+1.5,-1],[-w/3,1.1,1],[w/3,1.1,-1],[0,1.1,-1]]){const mm=M(x,y,zs*(d/2+.03),0,zs>0?0:PI,0);
     glow.add(new T.PlaneGeometry(.95,1.15),mm.clone().multiply(dzM(0,0,.01)));det.add(dzBox(1.15,.1,.08,1),mm.clone().multiply(dzM(0,-.62,.04)),WK);det.add(dzBox(1.15,.1,.06,1),mm.clone().multiply(dzM(0,.62,.03)),WK);
     det.add(dzBox(.05,1.15,.05,1),mm.clone().multiply(dzM(0,0,.05)),[.85,.82,.75]);for(const q of[-1,1])det.add(dzBox(.5,1.2,.05,1),mm.clone().multiply(dzM(q*.76,0,.05)),[.24,.38,.26])}
    det.add(dzBox(1.1,2.0,.08,1.2),M(w/8,1.0,d/2+.04),[.4,.27,.16]);
    // chimney with snow cap
    walls.add(dzBox(.7,2.4,.7,3.4),M(w/4,H1+H2+rh-.3,-.6),LT);snow.add(dzBox(.82,.18,.82,1),M(w/4,H1+H2+rh+.98,-.6),[1,1,1]);
    // drift around the base
    snow.add(bumpG(),M(0,-.05,0).multiply(dzM(0,0,0,0,0,0,w*.75,.75,d*.8)),[.98,.99,1]);}
   const snm=snow.mesh(snM);S.add(snm);
   {const chM=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,color:0xffffff});const ld=new T.TextureLoader(),ldT=(f,k,srgb)=>ld.load('assets/ph/'+f,t=>{if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;t.repeat.set(1.25,1.25);chM[k]=t;if(k==='normalMap')chM.normalScale.set(1.4,1.4);chM.needsUpdate=true});ldT('weathered_plank_siding_diff.webp','map',true);ldT('weathered_plank_siding_nor_gl.webp','normalMap');const cm=chW.mesh(chM);cm.castShadow=cm.receiveShadow=true;S.add(cm)}
   // wind-shaped drifts in the snow fields
   const dg=bumpG(),dI=new T.InstancedMesh(dg,snM,MOB?40:120),m4=new T.Matrix4(),q4=new T.Quaternion();let nd=0;
   for(let t=0;t<900&&nd<dI.count;t++){const u=lerp(DU.snow[0]+.005,DU.snow[1]-.005,Math.random()),i=at(u),sd=Math.random()<.5?-1:1,off=W+6+Math.pow(Math.random(),1.4)*60,pp=SP[i].clone().addScaledVector(SD[i],sd*off),[nn,dd]=near(pp.x,pp.z);
    if(dd<W+5||nearEnd(pp.x,pp.z,PR+3))continue;pp.y=gh0(pp.x,pp.z,SP[nn].y,dd)-.12;const L4=3+Math.random()*7;q4.setFromAxisAngle(UP,Math.atan2(TG[i].x,TG[i].z)+(Math.random()-.5)*.6);m4.compose(pp,q4,V(L4*.35,.35+Math.random()*.7,L4));dI.setMatrixAt(nd++,m4)}
   dI.count=nd;dI.instanceMatrix.needsUpdate=true;dI.receiveShadow=true;dI.castShadow=false;S.add(dI)}
  const wm=walls.mesh(stoneM),rm=roofs.mesh(roofM),dm=det.mesh(detM),gm=glow.mesh(glowM,false);S.add(wm,rm,dm,gm)}
 /* --- ligne électrique rurale : poteaux en bois tous les ~45 m, traverse, 3 isolateurs, câbles en chaînette (change de côté par tronçon) --- */
 yield;{const dm=L/N,stp=Math.round(45/dm),ex=u=>u<.05||u>.968||Math.abs(u-DU.bridge)<.03||Math.abs(u-PITU)<.02||Math.abs(u-DU.vil)<.025||Math.abs(u-DU.lake)<.02||SECS.some(s=>s.g!=null&&Math.abs(u-s.g)<.01)||PF.some(f=>Math.abs(u-f)<.005);
  const poles=[],chains=[];let cur=null,ps=0;
  for(let i=Math.round(.05*N);i<=N;i+=stp){const u=i/N,sd=(Math.floor(u*6)%2)?1:-1;if(ex(u)||sd!==ps){if(cur&&cur.length>1)chains.push(cur);cur=null;ps=sd;if(ex(u))continue}
   const off=W+6.3+((i*7)%5)*.25,p=SP[i].clone().addScaledVector(SD[i],sd*off),[nn,d]=near(p.x,p.z);if(d<W+5.5||nearEnd(p.x,p.z,PR+10)||inGorge(p.x,p.z,8)){if(cur&&cur.length>1)chains.push(cur);cur=null;continue}
   p.y=hAtG(p.x,p.z)-.3;const yaw=Math.atan2(SD[i].x,SD[i].z),lean=((i*13)%7-3)*.006;const P={p,yaw,lean};poles.push(P);(cur=cur||[]).push(P)}
  if(cur&&cur.length>1)chains.push(cur);
  if(poles.length){const n=poles.length,wt=tex(64,512,(x,w,h)=>{x.fillStyle='#5b4a38';x.fillRect(0,0,w,h);for(let k=0;k<160;k++){const v=60+Math.random()*50|0;x.fillStyle=`rgba(${v+20},${v+8},${v-6},.5)`;x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,20+Math.random()*90)}
    const gr=x.createLinearGradient(0,h,0,0);gr.addColorStop(0,'rgba(30,22,14,.7)');gr.addColorStop(.08,'rgba(30,22,14,0)');x.fillStyle=gr;x.fillRect(0,0,w,h)});
   const wm=new T.MeshStandardMaterial({map:wt,roughness:.92}),im=new T.MeshStandardMaterial({color:0x8fa39a,roughness:.15,metalness:.1}),
    pg=new T.CylinderGeometry(.11,.15,9.6,QL>0?10:6,1).translate(0,4.8,0),ag=new T.BoxGeometry(1.9,.11,.11).translate(0,8.55,0),bg=new T.BoxGeometry(.05,.05,.9).rotateX(.0).translate(0,8.2,0),ig=new T.CylinderGeometry(.06,.08,.2,8).translate(0,.1,0);
   const PI_=new T.InstancedMesh(pg,wm,n),AI=new T.InstancedMesh(ag,wm,n),II=new T.InstancedMesh(ig,im,n*3),m4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),one=V(1,1,1),o=V(0,0,0),AT=[[-.8,8.61],[.8,8.61],[0,9.6]];
   poles.forEach((P,j)=>{e.set(P.lean,P.yaw+PI/2,P.lean*.6,'YXZ');q.setFromEuler(e);m4.compose(P.p,q,one);PI_.setMatrixAt(j,m4);AI.setMatrixAt(j,m4);P.m=m4.clone();
    AT.forEach(([ax,ay],k)=>{o.set(ax,ay,0).applyMatrix4(P.m);m4.compose(o,q,one);II.setMatrixAt(j*3+k,m4)})});
   for(const I of[PI_,AI,II]){I.castShadow=QL>0;I.receiveShadow=true;S.add(I)}
   // QL>0 : bois brut Poly Haven (rough_wood), poteau 14 pans avec tête chanfreinée, jambes de force, isolateurs en porcelaine à jupes, transformateurs, haubans
   if(QL>0){const ld=new T.TextureLoader(),lw=(f,k,rp)=>ld.load('assets/ph/'+f,t=>{if(k==='map')t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;t.repeat.set(...rp);wm[k]=t;if(k==='normalMap')wm.normalScale.set(1.6,1.6);wm.needsUpdate=true});
    wm.color.setRGB(.74,.66,.58);wm.map=null;pg.dispose();PI_.geometry=new T.CylinderGeometry(.105,.15,9.6,14,1).translate(0,4.8,0);
    {const ws=new T.TextureLoader();lw('rough_wood_diff.webp','map',[1,11]);lw('rough_wood_nor_gl.webp','normalMap',[1,11])}
    const bg2=new T.BoxGeometry(.07,.07,1.05).translate(0,0,.525),BI=new T.InstancedMesh(bg2,wm,n*2),cpG=new T.LatheGeometry([[0,.24],[.1,.2],[.18,.15],[.08,.13],[.16,.08],[.07,.06],[.14,.02],[.06,0]].map(([x,y])=>new T.Vector2(x*.6,y)),12),
     cpI=new T.InstancedMesh(cpG,new T.MeshStandardMaterial({color:0x8e8a82,roughness:.18,metalness:0}),n*3),tps=poles.filter((P,j)=>j%6===3),
     trG=new T.CylinderGeometry(.3,.3,.95,16).translate(0,0,0),trI=new T.InstancedMesh(trG,new T.MeshStandardMaterial({color:0x8a9094,metalness:.55,roughness:.5}),Math.max(1,tps.length)),q2=new T.Quaternion(),e2=new T.Euler();
    II.visible=false;
    poles.forEach((P,j)=>{for(const sx of[-1,1]){o.set(sx*.62,8.5,0).applyMatrix4(P.m);const t2=V(0,7.75,0).applyMatrix4(P.m);const d_=t2.clone().sub(o);q2.setFromUnitVectors(V(0,0,1),d_.clone().normalize());m4.compose(o,q2,V(1,1,d_.length()/1.05));BI.setMatrixAt(j*2+(sx>0),m4)}
     AT.forEach(([ax,ay],k)=>{II.getMatrixAt(j*3+k,m4);cpI.setMatrixAt(j*3+k,m4)})});
    tps.forEach((P,j)=>{o.set(0,7.1,.42).applyMatrix4(P.m);m4.compose(o,q.setFromEuler(e2.set(P.lean,P.yaw+PI/2,P.lean*.6,'YXZ')),one);trI.setMatrixAt(j,m4)});trI.count=tps.length;
    for(const I of[BI,cpI,trI]){I.castShadow=true;I.receiveShadow=true;S.add(I)}}
   // câbles : chaînette de 12 segments entre deux poteaux, flèche ~1 m
   const lp=[],a=V(0,0,0),b=V(0,0,0);for(const C of chains)for(let j=0;j<C.length-1;j++)for(const [ax,ay] of AT){a.set(ax,ay+.2,0).applyMatrix4(C[j].m);b.set(ax,ay+.2,0).applyMatrix4(C[j+1].m);const sg=.9+a.distanceTo(b)*.008;
    for(let k=0;k<12;k++){const f0=k/12,f1=(k+1)/12;lp.push(lerp(a.x,b.x,f0),lerp(a.y,b.y,f0)-sg*4*f0*(1-f0),lerp(a.z,b.z,f0),lerp(a.x,b.x,f1),lerp(a.y,b.y,f1)-sg*4*f1*(1-f1),lerp(a.z,b.z,f1))}}
   if(QL>0)for(const C of chains)for(const [E0,E1] of[[C[0],C[1]],[C[C.length-1],C[C.length-2]]]){a.set(0,8.45,0).applyMatrix4(E0.m);const dr=E0.p.clone().sub(E1.p).setY(0).normalize(),g2=E0.p.clone().addScaledVector(dr,4.2);g2.y=hAtG(g2.x,g2.z)+.05;lp.push(a.x,a.y,a.z,g2.x,g2.y,g2.z)}
   const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));const ln=new T.LineSegments(lg,new T.LineBasicMaterial({color:0x141516}));S.add(ln)}}
 /* --- signalisation routière : virages dangereux (A1a/A1b), limitations 80, entrée/sortie d'agglomération, poteaux galvanisés, dos gris --- */
 yield;{const dm=L/N,n2=Math.max(2,Math.round(25/dm)),ex=u=>u<.045||u>.97||Math.abs(u-DU.bridge)<.02||Math.abs(u-PITU)<.016||SECS.some(s=>s.g!=null&&Math.abs(u-s.g)<.008)||PF.some(f=>Math.abs(u-f)<.005);
  const tn=i=>{const a=TG[Math.max(0,i-n2)],b=TG[Math.min(N,i+n2)];return a.x*b.z-a.z*b.x},sg=[];let last=-1e9;
  for(let i=0;i<=N;i++){const t=tn(i),on=Math.abs(t)>.1;if(on&&i-last>Math.round(70/dm)){const j=i-Math.round(55/dm);if(j>0&&!ex(j/N))sg.push([j,t>0?'tl':'tr']);}if(on)last=i}
  for(let u=.07;u<.96;u+=.085){const i=at(u);if(!ex(u))sg.push([i,"v80"])}
  sg.push([at(DU.vil-.024),'agg'],[at(DU.vil+.024),'agf']);
  const mk=(k)=>tex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);if(k==='tl'||k==='tr'){x.lineJoin='round';x.fillStyle='#c8102e';x.beginPath();x.moveTo(128,10);x.lineTo(246,226);x.lineTo(10,226);x.closePath();x.fill();x.fillStyle='#fbfbf6';x.beginPath();x.moveTo(128,52);x.lineTo(212,204);x.lineTo(44,204);x.closePath();x.fill();
     x.save();if(k==='tl'){x.translate(256,0);x.scale(-1,1)}x.strokeStyle='#111';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(110,192);x.lineTo(110,150);x.quadraticCurveTo(110,118,140,112);x.stroke();x.fillStyle='#111';x.beginPath();x.moveTo(166,108);x.lineTo(136,90);x.lineTo(136,132);x.closePath();x.fill();x.restore()}
    else if(k==='v80'){x.fillStyle='#c8102e';x.beginPath();x.arc(128,128,122,0,7);x.fill();x.fillStyle='#fbfbf6';x.beginPath();x.arc(128,128,92,0,7);x.fill();x.fillStyle='#111';x.font='bold 112px Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('80',128,136)}
    else{x.fillStyle='#fbfbf6';x.fillRect(4,52,248,152);x.strokeStyle='#c8102e';x.lineWidth=12;x.strokeRect(14,62,228,132);x.fillStyle='#111';x.font='bold 33px Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('FÉLINES',128,118);
     if(k==='agf'){x.strokeStyle='#c8102e';x.lineWidth=12;x.beginPath();x.moveTo(24,186);x.lineTo(232,70);x.stroke()}else{x.font='24px Arial, sans-serif';x.fillText('Ardèche',128,160)}}
    // usure : poussière et rayures légères
    x.globalCompositeOperation='source-atop';for(let q=0;q<120;q++){x.fillStyle=`rgba(70,60,50,${Math.random()*.08})`;x.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*16,1+Math.random()*4)}x.globalCompositeOperation='source-over'});
  const pole=new T.InstancedMesh(new T.CylinderGeometry(.035,.035,2.6,8).translate(0,1.3,0),new T.MeshStandardMaterial({color:0x9ea3a6,metalness:.8,roughness:.4}),sg.length*2),m4=new T.Matrix4(),q=new T.Quaternion(),one=V(1,1,1),o=V(0,0,0);let np=0;
  const byK={};for(const [i,k] of sg)(byK[k]=byK[k]||[]).push(i);
  for(const k in byK){const L_=byK[k],tx=mk(k);tx.anisotropy=ANI;const fm=new T.MeshStandardMaterial({map:tx,alphaTest:.5,roughness:.45,metalness:.05}),bm=new T.MeshStandardMaterial({alphaMap:tx,alphaTest:.5,color:0x8c9094,metalness:.7,roughness:.5}),
    sz=k==='agg'||k==='agf'?[1.9,1.9]:[.95,.95],pg=new T.PlaneGeometry(sz[0],sz[1]),F=new T.InstancedMesh(pg,fm,L_.length),B=new T.InstancedMesh(pg.clone().rotateY(PI),bm,L_.length);
   L_.forEach((i,j)=>{const lat=W+2.75,p=SP[i].clone().addScaledVector(SD[i],lat),[nn,d]=near(p.x,p.z);const gy=hAtG(p.x,p.z);q.setFromAxisAngle(UP,Math.atan2(-TG[i].x,-TG[i].z)+.12);
    const two=k==='agg'||k==='agf',hy=two?1.75:2.05;for(const dx of two?[-.7,.7]:[0]){o.set(p.x+SD[i].x*dx,gy-.1,p.z+SD[i].z*dx);m4.compose(o,q,one);if(np<pole.count)pole.setMatrixAt(np++,m4)}
    o.set(p.x,gy+hy,p.z).addScaledVector(TG[i],.06);m4.compose(o,q,one);F.setMatrixAt(j,m4);o.addScaledVector(TG[i],.02);m4.compose(o,q,one);B.setMatrixAt(j,m4)});
   F.castShadow=B.castShadow=QL>0;S.add(F,B)}
  pole.count=np;pole.castShadow=QL>0;S.add(pole)}
 /* --- glissières de sécurité galvanisées (lisse en W, poteaux en C, écarteurs, catadioptres, extrémités enterrées) à l'extérieur des virages --- */
 yield;{const dm=L/N,n2=Math.max(2,Math.round(25/dm)),turn=new Float32Array(N+1),ex=u=>u<.04||u>.975||Math.abs(u-DU.bridge)<.022||Math.abs(u-PITU)<.018||Math.abs(u-DU.vil)<.022||SECS.some(s=>s.g!=null&&Math.abs(u-s.g)<.008)||PF.some(f=>Math.abs(u-f)<.004);
  for(let i=0;i<=N;i++){const a=TG[Math.max(0,i-n2)],b=TG[Math.min(N,i+n2)];turn[i]=a.x*b.z-a.z*b.x}
  const runs=[];for(const sd of[-1,1]){let st=-1;for(let i=0;i<=N+1;i++){const on=i<=N&&-turn[i]*sd>.12&&!ex(i/N);if(on&&st<0)st=i;if(!on&&st>=0){if((i-st)*dm>30)runs.push([sd,Math.max(0,st-3),Math.min(N,i+2)]);st=-1}}}
  const PRF=QL>0?[[.075,.425],[.065,.432],...Array.from({length:17},(_,k)=>{const t=k/16;return[.03*(1+Math.cos(4*PI*t)),.44+t*.32]}),[.065,.768],[.075,.775]]:[[.06,.44],[0,.5],[0,.55],[.06,.6],[0,.65],[0,.7],[.06,.76]],pos=[],uv=[],idx=[],pb=[],LAT=W+1.95;let vk=0;
  for(const [sd,i0,i1] of runs){const len=(i1-i0)*dm,stp=1/dm,b0=vk;let rows=0;
   for(let fi=i0;fi<=i1+1e-6;fi+=stp){const i=Math.min(N-1,Math.floor(fi)),t=fi-i,m=(fi-i0)*dm,px=lerp(SP[i].x,SP[i+1].x,t),pz=lerp(SP[i].z,SP[i+1].z,t),py=lerp(SP[i].y,SP[i+1].y,t),dx=lerp(SD[i].x,SD[i+1].x,t),dz=lerp(SD[i].z,SD[i+1].z,t),
     e=Math.min(m,len-m),dn=sm(0,4.5,e),fl=(1-dn)*.9;
    for(const [l,y] of PRF){const ll=LAT+l+fl,x=px+dx*sd*ll,z=pz+dz*sd*ll;pos.push(x,py+(y-.6)*(dn*.6+.4)+.6*dn-.04,z);uv.push(m/4,y*2.1)}rows++;
    if(Math.abs(m%2)<dm*.51&&dn>.98){const x=px+dx*sd*(LAT+.26),z=pz+dz*sd*(LAT+.26);pb.push([x,py,z,Math.atan2(dx,dz)])}}
   for(let r=0;r<rows-1;r++)for(let k=0;k<PRF.length-1;k++){const a1=b0+r*PRF.length+k,b1=a1+1,c1=a1+PRF.length,d1=c1+1;sd>0?idx.push(a1,b1,c1,b1,d1,c1):idx.push(a1,c1,b1,b1,c1,d1)}vk+=rows*PRF.length}
  if(idx.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
   // acier galvanisé : paillettes de zinc, coulures, poussière de route en bas
   const gt=tex(512,128,(x,w,h)=>{x.fillStyle='#a7abad';x.fillRect(0,0,w,h);for(let k=0;k<900;k++){const v=150+Math.random()*70|0;x.fillStyle=`rgba(${v},${v+2},${v+4},.35)`;x.fillRect(Math.random()*w,Math.random()*h,3+Math.random()*9,2+Math.random()*6)}
    for(let k=0;k<60;k++){x.fillStyle=`rgba(90,80,64,${.05+Math.random()*.12})`;x.fillRect(Math.random()*w,h*.55,2+Math.random()*5,h*.45)}const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(80,70,55,.45)');gr.addColorStop(.35,'rgba(80,70,55,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
    if(QL>0){const bo=(bx,v,r)=>{const by=h*(1-v);x.fillStyle='rgba(40,42,44,.75)';x.beginPath();x.arc(bx,by+1,r+1,0,7);x.fill();x.fillStyle='#8e9396';x.beginPath();x.arc(bx,by,r,0,7);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(bx-1,by-1,r*.45,0,7);x.fill()};
     x.fillStyle='rgba(30,30,32,.55)';x.fillRect(w-26,0,2,h);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(w-24,0,1,h);x.fillStyle='rgba(0,0,0,.08)';x.fillRect(w-26,0,26,h);
     for(const v of[.092,.428])for(const bx of[w-18,w-8,8,18])bo(bx>w/2?bx:bx,v,2.6);bo(w/2,.26,3.6);bo(4,.26,3.6)}});gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.anisotropy=ANI;
   const gm=new T.MeshStandardMaterial({map:gt,metalness:.7,roughness:.42,side:T.DoubleSide,envMapIntensity:1.2}),rm=new T.Mesh(g,gm);rm.castShadow=QL>0;rm.receiveShadow=true;S.add(rm);
   const np=pb.length,pg=QL>0?(()=>{const c=new T.Shape([[-.05,-.075],[.05,-.075],[.05,-.063],[-.038,-.063],[-.038,.063],[.05,.063],[.05,.075],[-.05,.075]].map(([x,y])=>new T.Vector2(x,y)));return new T.ExtrudeGeometry(c,{depth:1.15,bevelEnabled:false}).rotateX(-PI/2).translate(0,-.405,0)})():new T.BoxGeometry(.1,1.15,.15).translate(0,.17,0),pm=new T.InstancedMesh(pg,gm,np),sg_=new T.BoxGeometry(.2,.3,.12).translate(-.14,.6,0),sm_=new T.InstancedMesh(sg_,gm,np),cg=new T.BoxGeometry(.03,.09,.06).translate(-.33,.82,0),
    cm=new T.InstancedMesh(cg,new T.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:0,roughness:.3}),np),m4=new T.Matrix4(),q=new T.Quaternion(),o=V(0,0,0),one=V(1,1,1);
   pb.forEach(([x,y,z,a],j)=>{q.setFromAxisAngle(UP,a+PI/2);o.set(x,y-.4,z);m4.compose(o,q,one);pm.setMatrixAt(j,m4);sm_.setMatrixAt(j,m4);cm.setMatrixAt(j,m4)});
   for(const I of[pm,sm_])I.castShadow=QL>0,I.receiveShadow=true;S.add(pm,sm_,cm);emis.push([cm.material,0,.6])}}
 /* --- bocage : rangées d'arbres le long des parcelles lointaines (haies arborées), feuillage d'automne dans la zone d'automne, hors neige --- */
 yield;if(QL>0||!MOB){const L=[],TN=[],NR_=MOB?30:QL===2?70:45;let rows=0;
  for(let t=0;t<NR_*12&&rows<NR_;t++){const u=.03+Math.random()*.9,i=at(u);if(u>DU.snow[0]-.02&&u<DU.snow[1]+.02)continue;const sd=Math.random()<.5?-1:1,off=60+Math.pow(Math.random(),.8)*290,c0=SP[i].clone().addScaledVector(SD[i],sd*off);
   const an=Math.random()*6.283,dx=Math.cos(an),dz=Math.sin(an),nT=6+(Math.random()*10|0),sp=7+Math.random()*5,aut=u>DU.aut[0]&&u<DU.aut[1];let ok=0;
   for(let k=0;k<nT;k++){if(Math.random()<.18)continue;const x=c0.x+dx*(k-nT/2)*sp+(Math.random()-.5)*2.5,z=c0.z+dz*(k-nT/2)*sp+(Math.random()-.5)*2.5,[nn,d]=near(x,z);
    if(d<52||nearEnd(x,z,PR+30)||inGorge(x,z,25)||Math.hypot(x-LK.x,z-LK.z)<LK.r+12||(()=>{const [al,lt]=tunLoc(x,z);return Math.hypot(al-DCa,lt)<DR+10})()||EX.some(e=>Math.hypot(x-e.x,z-e.z)<e.r+8))continue;const y=gh(x,z,SP[nn].y,d)-.15,s=(1.6+Math.random()*1.2);
    L.push(x,y,z,s*2.1);if(aut){const pal=[0xc8501e,0xe08a1e,0xb02a18,0xd9a826];const c=new T.Color(pal[k%4]);TN.push(c.r,c.g,c.b,.7)}else TN.push(.3,.45,.2,.25*Math.random());ok++}
   if(ok)rows++}
  if(L.length)S.add(broadImp(L,TN))}
 /* --- autumn trees --- */
 yield;{const n=MOB?26:48;
  // photoscanned broadleaf impostors, leaves recoloured per tree into autumn tones
  const c=new T.Color(),pal=[0xc8501e,0xe08a1e,0xb02a18,0xd9a826,0x9a5a22],L=[],TN=[];let k=0;
  for(let t=0;t<n*8&&k<n;t++){const u=lerp(DU.aut[0],DU.aut[1],Math.random()),i=at(u),sd=Math.random()<.5?-1:1,off=W+9+Math.random()*38,p=SP[i].clone().addScaledVector(SD[i],sd*off);const [nn,d]=near(p.x,p.z);if(d<W+7||nearEnd(p.x,p.z,PR+6))continue;
   p.y=gh(p.x,p.z,SP[nn].y,d)-.1;const s=.9+Math.random()*.7;L.push(p.x,p.y,p.z,s*2.1);c.setHex(pal[k%pal.length]);TN.push(c.r,c.g,c.b,.85+Math.random()*.15);k++}
  if(k)S.add(broadImp(L,TN));
  // green broadleaf trees scattered in the meadows between the fir groves (same photoscanned impostor, summer foliage)
  yield;{const L2=[],T2=[];const nG=MOB?45:120;let g2=0;const zones=[[.03,.2],[.215,.28],[.41,.47],[.5,.6],[.76,.84]];
   for(let t=0;t<nG*10&&g2<nG;t++){const z=zones[g2%zones.length],u=lerp(z[0],z[1],Math.random()),i=at(u),sd=Math.random()<.5?-1:1,off=W+10+Math.pow(Math.random(),1.8)*45,p=SP[i].clone().addScaledVector(SD[i],sd*off);const [nn,d]=near(p.x,p.z);if(d<W+8||nearEnd(p.x,p.z,PR+8)||EX.some(e=>Math.hypot(e.x-p.x,e.z-p.z)<e.r+6))continue;
    p.y=gh(p.x,p.z,SP[nn].y,d)-.1;const s=1.4+Math.random()*.9;L2.push(p.x,p.y,p.z,s);const h=Math.random();T2.push(.32+.1*h,.5+.08*h,.2,.25*Math.random());g2++}
   if(g2)S.add(broadImp(L2,T2))}
  /* --- meadow dressing (QL>0): weathered split-rail fences along the road, round hay bales, roadside bushes, wildflower verges --- */
  if(QL>0){const FZ=[[.03,.2],[.215,.28],[.41,.47],[.76,.84]],m4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),sc=V(1,1,1),P0=[],RL=[],clearAt=(x,z,r)=>EX.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+r)||nearEnd(x,z,PR+4);
   const step=2.6/(SP[1].distanceTo(SP[0])*N),FO=W+5.2;for(const [u0,u1] of FZ)for(const sd of[-1,1]){let prev=null;for(let u=u0;u<u1;u+=step){const i=at(u),pp=SP[i].clone().addScaledVector(SD[i],sd*FO),[nn,d]=near(pp.x,pp.z);
     if(d<FO-1.2||clearAt(pp.x,pp.z,3)){prev=null;continue}pp.y=gh(pp.x,pp.z,SP[nn].y,d);P0.push(pp.x,pp.y,pp.z,(u*977+sd)%1);if(prev&&pp.distanceTo(prev)<4)RL.push(prev.clone(),pp.clone());prev=pp}}
   const wd=dzWood(),fM=new T.MeshStandardMaterial({map:wd.map,normalMap:wd.nrm,color:0x9a9184,roughness:.92});
   const pg=new T.CylinderGeometry(.075,.09,1.35,7);pg.translate(0,.62,0);const pI=new T.InstancedMesh(pg,fM,P0.length/4);
   for(let k=0;k<P0.length/4;k++){e.set((P0[k*4+3]-.5)*.08,P0[k*4+3]*6,(P0[k*4+3]-.5)*.06);q.setFromEuler(e);m4.compose(V(P0[k*4],P0[k*4+1],P0[k*4+2]),q,sc);pI.setMatrixAt(k,m4)}
   const rg=new T.BoxGeometry(.07,.11,1);const rI=new T.InstancedMesh(rg,fM,RL.length);const dv=V(0,0,0),Z1=V(0,0,1);
   for(let k=0;k<RL.length/2;k++){const a2=RL[k*2],b2=RL[k*2+1];dv.subVectors(b2,a2);const ln=dv.length();q.setFromUnitVectors(Z1,dv.normalize());
    for(const [h2,j] of[[.55,0],[1.05,1]]){m4.compose(V((a2.x+b2.x)/2,(a2.y+b2.y)/2+h2+(j?.02:0),(a2.z+b2.z)/2),q,V(1,1,ln+.12));rI.setMatrixAt(k*2+j,m4)}}
   for(const o of[pI,rI]){o.castShadow=o.receiveShadow=true;o.instanceMatrix.needsUpdate=true;S.add(o)}
   // round bales: straw texture on the round face, wrapped (white/green) or bare, standing in small groups in the fields
   const stw=tex(256,256,(x,w,h)=>{x.fillStyle='#b99a55';x.fillRect(0,0,w,h);for(let k=0;k<2200;k++){const v=130+Math.random()*100|0;x.strokeStyle=`rgba(${v},${v*.82|0},${v*.45|0},.55)`;x.lineWidth=1+Math.random();x.beginPath();const a3=Math.random()*7,r3=Math.random()*128;x.arc(128,128,r3,a3,a3+.3+Math.random()*.6);x.stroke()}}),
    stM=new T.MeshStandardMaterial({map:stw,roughness:.95,color:0xd8c58f}),wrM=new T.MeshPhysicalMaterial({color:0xe9ece6,roughness:.32,clearcoat:.5,clearcoatRoughness:.3,sheen:.4,sheenColor:new T.Color(0xffffff)});
   const bg=new T.CylinderGeometry(.75,.75,1.2,20,1);bg.rotateZ(PI/2);const bI=new T.InstancedMesh(bg,[stM,stM,stM].length?stM:stM,MOB?20:60),wI=new T.InstancedMesh(bg,wrM,MOB?10:30);let nb2=0,nw=0;
   for(let t=0;t<400&&(nb2<bI.count||nw<wI.count);t++){const z=FZ[t%FZ.length],u=lerp(z[0],z[1],Math.random()),i=at(u),sd=Math.random()<.5?-1:1,off=W+14+Math.random()*40,c0=SP[i].clone().addScaledVector(SD[i],sd*off);const wrap=Math.random()<.35;
    for(let g3=0;g3<3;g3++){const pp=c0.clone().add(V((Math.random()-.5)*6,0,(Math.random()-.5)*6)),[nn,d]=near(pp.x,pp.z);if(d<W+10||clearAt(pp.x,pp.z,3))continue;pp.y=gh(pp.x,pp.z,SP[nn].y,d)+.72;
     e.set(0,Math.random()*PI,0);q.setFromEuler(e);m4.compose(pp,q,sc);if(wrap&&nw<wI.count)wI.setMatrixAt(nw++,m4);else if(nb2<bI.count)bI.setMatrixAt(nb2++,m4)}}
   bI.count=nb2;wI.count=nw;for(const o of[bI,wI]){o.castShadow=o.receiveShadow=true;o.instanceMatrix.needsUpdate=true;S.add(o)}
   // bushes along the fence lines (small photoscanned broadleaf impostors)
   {const L3=[],T3=[];for(let k=0;k<P0.length/4;k+=5){if(Math.random()<.45)continue;const x=P0[k*4],z=P0[k*4+2];const [nn,d]=near(x,z);const ox=(Math.random()-.5)*2;L3.push(x+ox,P0[k*4+1]-.2,z+ox*.5,.42+Math.random()*.3);const h=Math.random();T3.push(.3+.1*h,.48+.1*h,.18,.3)}
    if(L3.length)S.add(broadImp(L3,T3))}
   // wildflower verge: crossed cards with painted blossoms (white, yellow, violet, red poppies)
   {const fl=tex(256,128,(x,w,h)=>{x.clearRect(0,0,w,h);const C=['#f4f2ea','#f3d33a','#9a7fd0','#d9321e','#ffffff'];for(let k=0;k<70;k++){const px=8+Math.random()*(w-16),py=h-Math.random()*h*.9;x.strokeStyle='rgba(70,110,40,.95)';x.lineWidth=1.4;x.beginPath();x.moveTo(px,h);x.quadraticCurveTo(px+(Math.random()-.5)*10,(h+py)/2,px,py);x.stroke();
      x.fillStyle=C[k%5];const r4=2+Math.random()*3.5;for(let a4=0;a4<5;a4++){x.beginPath();x.ellipse(px+Math.cos(a4*1.26)*r4,py+Math.sin(a4*1.26)*r4,r4*.8,r4*.5,a4*1.26,0,7);x.fill()}x.fillStyle='#e0a020';x.beginPath();x.arc(px,py,r4*.45,0,7);x.fill()}});
    const fM2=new T.MeshStandardMaterial({map:fl,alphaTest:.45,side:T.DoubleSide,roughness:.8});const cg=mergeGeometries([new T.PlaneGeometry(1.4,.7).translate(0,.35,0),new T.PlaneGeometry(1.4,.7).translate(0,.35,0).rotateY(PI/2)]);
    const NF=MOB?600:2200,fI=new T.InstancedMesh(cg,fM2,NF);let nf=0;for(let t=0;t<NF*3&&nf<NF;t++){const z=FZ[t%FZ.length],u=lerp(z[0],z[1],Math.random()),i=at(u),sd=Math.random()<.5?-1:1,off=W+2.6+Math.pow(Math.random(),1.5)*22,pp=SP[i].clone().addScaledVector(SD[i],sd*off),[nn,d]=near(pp.x,pp.z);
     if(d<W+2.2||clearAt(pp.x,pp.z,1))continue;pp.y=gh(pp.x,pp.z,SP[nn].y,d)-.05;e.set(0,Math.random()*PI,0);q.setFromEuler(e);const k5=.7+Math.random()*.6;m4.compose(pp,q,V(k5,k5,k5));fI.setMatrixAt(nf++,m4)}
    fI.count=nf;fI.instanceMatrix.needsUpdate=true;fI.receiveShadow=true;S.add(fI)}}}
 /* --- cows (red-pied) and chamois: smooth merged anatomy, vertex-coloured, 3 instanced draw calls per species --- */
 yield;{const cowCol=(x,y,z)=>{const m=sm(-.15,.12,dzN3(x*1.6+3,y*1.6,z*1.6+1));return[lerp(.94,.5,m),lerp(.91,.21,m),lerp(.85,.1,m)]},CW=[.95,.93,.88],PK=[.86,.62,.58],DKc=[.12,.1,.09],BR=[.42,.18,.09],HN=[.9,.86,.75];
  const cb=new dzBag(),ch=new dzBag(),ct=new dzBag(),P_=V(0,1.36,.8),TP=V(0,1.42,-.94),E=(g,x,y,z,rx,ry,rz,c)=>cb.add(g,dzM(x,y,z,rx,ry,rz),c);
  E(dzEll(.38,.44,.68,24),0,1.18,.1,0,0,0,cowCol);E(dzEll(.4,.42,.46,22),0,1.23,-.5,0,0,0,cowCol);E(dzEll(.35,.38,.52,20),0,.97,.02,0,0,0,cowCol);E(dzEll(.28,.26,.34,16),0,1.5,.55,0,0,0,cowCol);
  for(const sx of[-1,1]){E(dzEll(.1,.08,.12,8),sx*.27,1.62,-.52,0,0,0,cowCol);
   const fa=V(sx*.23,1.05,.6),fb=V(sx*.2,.52,.64),fc=V(sx*.2,.11,.6),ra=V(sx*.28,1.12,-.55),rb=V(sx*.2,.6,-.82),rc=V(sx*.19,.11,-.72);
   cb.add(dzTube(fa,fb,.13,.075,9),null,cowCol);cb.add(new T.SphereGeometry(.078,8,6),dzM(fb.x,fb.y,fb.z),CW);cb.add(dzTube(fb,fc,.07,.052,8),null,CW);cb.add(dzTube(fc,V(fc.x,0,fc.z+.02),.058,.07,8),null,DKc);
   cb.add(dzTube(ra,rb,.16,.085,9),null,cowCol);cb.add(new T.SphereGeometry(.085,8,6),dzM(rb.x,rb.y,rb.z),CW);cb.add(dzTube(rb,rc,.072,.052,8),null,CW);cb.add(dzTube(rc,V(rc.x,0,rc.z+.02),.058,.07,8),null,DKc);
   cb.add(dzTube(V(sx*.07,.7,-.55),V(sx*.07,.6,-.56),.018,.014,5),null,PK)}
  E(dzEll(.17,.14,.2,12),0,.76,-.6,0,0,0,PK);
  const cn=(x,y,z)=>cowCol(x,y+1.36,z+.8);
  ch.add(dzTube(V(0,0,0),V(0,-.12,.5),.23,.16,10),null,cn);ch.add(dzEll(.1,.18,.28,10),dzM(0,-.32,.2),cn);ch.add(dzEll(.17,.2,.23,14),dzM(0,-.14,.66),CW);ch.add(dzEll(.1,.04,.08,8),dzM(0,.04,.62),BR);
  ch.add(dzEll(.125,.11,.15,12),dzM(0,-.27,.86),PK);for(const sx of[-1,1]){ch.add(dzEll(.026,.02,.02,6),dzM(sx*.05,-.26,.99),DKc);ch.add(dzEll(.03,.03,.03,6),dzM(sx*.15,-.08,.74),DKc);ch.add(dzEll(.13,.035,.07,8),dzM(sx*.27,-.01,.6,0,0,-sx*.3),BR);
   ch.add(dzTube(V(sx*.14,.07,.6),V(sx*.25,.12,.58),.036,.028,6),null,HN);ch.add(dzTube(V(sx*.25,.12,.58),V(sx*.28,.25,.62),.028,.01,6),null,[.35,.3,.22])}
  ct.add(dzTube(V(0,0,0),V(0,-.5,-.05),.036,.026,5),null,BR);ct.add(dzTube(V(0,-.5,-.05),V(0,-.95,0),.026,.02,5),null,BR);ct.add(dzEll(.055,.16,.055,8),dzM(0,-1.05,0),[.3,.14,.08]);
  const aM=new T.MeshStandardMaterial({vertexColors:true,roughness:.88}),NC=6,mk=(bg,n)=>{const m=new T.InstancedMesh(mergeGeometries(bg.L),aM,n);m.castShadow=m.receiveShadow=true;S.add(m);return m};
  DECO.cowI={b:mk(cb,NC),h:mk(ch,NC),t:mk(ct,NC),P:P_,Tp:TP,list:[],cow:true};{const i=at(DU.cow);
   for(let k=0;k<NC;k++){const p=SP[i].clone().addScaledVector(TG[i],(k-2.5)*9+Math.random()*4).addScaledVector(SD[i],W+24+Math.random()*20);p.y=hAtG(p.x,p.z);DECO.cowI.list.push({p,yaw:Math.random()*6.28,ph:Math.random()*10,sc:.95+Math.random()*.15})}}
  // chamois: slimmer, tan coat with dark dorsal stripe, white face with dark eye band, hooked horns
  const CB=(x,y,z)=>{const dor=sm(.07,.0,Math.abs(x))*sm(.8,1.0,y),bel=sm(.78,.6,y),a=[.44,.3,.18],l=[.66,.5,.32],d=[.15,.11,.07];return a.map((v,q)=>lerp(lerp(v,l[q],bel*.7),d[q],dor*.9))};
  const hb=new dzBag(),hh=new dzBag(),HP=V(0,.98,.46),LG=[.2,.14,.09],DH=[.07,.06,.05];
  hb.add(dzEll(.17,.21,.38,18),dzM(0,.82,.16),CB);hb.add(dzEll(.17,.2,.3,16),dzM(0,.82,-.24),CB);hb.add(dzEll(.15,.17,.4,14),dzM(0,.72,0),CB);hb.add(dzEll(.09,.09,.05,8),dzM(0,.86,-.52),[.92,.9,.84]);hb.add(dzEll(.03,.05,.06,6),dzM(0,.88,-.58),DH);
  for(const sx of[-1,1]){const fa=V(sx*.1,.78,.3),fb=V(sx*.09,.4,.32),fc=V(sx*.09,.06,.31),ra=V(sx*.11,.8,-.3),rb=V(sx*.09,.42,-.42),rc=V(sx*.09,.06,-.36);
   hb.add(dzTube(fa,fb,.065,.04,7),null,LG);hb.add(dzTube(fb,fc,.036,.028,7),null,LG);hb.add(dzTube(fc,V(fc.x,0,fc.z+.015),.03,.036,6),null,DH);
   hb.add(dzTube(ra,rb,.085,.04,7),null,LG);hb.add(dzTube(rb,rc,.036,.028,7),null,LG);hb.add(dzTube(rc,V(rc.x,0,rc.z+.015),.03,.036,6),null,DH)}
  hh.add(dzTube(V(0,0,0),V(0,.08,.26),.105,.066,8),null,(x,y)=>CB(0,.9,0));hh.add(dzEll(.058,.07,.115,12),dzM(0,.1,.36),(x,y)=>Math.abs(y-.115)<.024?DH:[.93,.9,.82]);hh.add(dzEll(.04,.04,.06,8),dzM(0,.06,.47),DH);
  for(const sx of[-1,1]){hh.add(dzEll(.062,.02,.035,6),dzM(sx*.08,.155,.3,0,0,-sx*.4),CB(0,.9,0));hh.add(dzEll(.014,.014,.014,5),dzM(sx*.05,.12,.4),[0,0,0]);
   const q=[V(sx*.03,.17,.32),V(sx*.035,.3,.32),V(sx*.04,.355,.27),V(sx*.042,.33,.215)];for(let j=0;j<3;j++)hh.add(dzTube(q[j],q[j+1],.017-j*.003,.014-j*.003,5),null,DH)}
  const NH=5,ctp=[];DECO.chI={b:mk(hb,NH),h:mk(hh,NH),t:null,P:HP,list:[],cow:false};{const j=at(DU.cham);
   for(let k=0;k<NH;k++){const p=SP[j].clone().addScaledVector(TG[j],(k-2)*7+Math.random()*3).addScaledVector(SD[j],W+30+Math.random()*28);p.y=hAtG(p.x,p.z);DECO.chI.list.push({p,yaw:Math.atan2(-SD[j].x,-SD[j].z)+(Math.random()-.5)*1.4,ph:Math.random()*10,sc:1.1})}}
  dzPose(DECO.cowI,0);dzPose(DECO.chI,0)}
 /* --- birds that take off as the bike comes --- */
 yield;{const FL=[.115,.27,.43,.565,.755],NB=9,bg=new T.SphereGeometry(.09,6,4).scale(1,.8,2.2),wg=new T.PlaneGeometry(.34,.14).translate(.17,0,0).rotateX(-PI/2);
  const bm=new T.MeshStandardMaterial({color:0x26221f,roughness:.8,side:T.DoubleSide}),n=FL.length*NB;
  const B=new T.InstancedMesh(bg,bm,n),WL=new T.InstancedMesh(wg,bm,n),WR_=new T.InstancedMesh(wg,bm,n);for(const o of[B,WL,WR_]){o.frustumCulled=false;S.add(o)}
  DECO.birds={B,WL,WR:WR_,fl:FL.map((u,f)=>{const i=at(u),sd=f%2?1:-1,bs=[];for(let k=0;k<NB;k++){const p=SP[i].clone().addScaledVector(TG[i],(Math.random()-.5)*12).addScaledVector(SD[i],sd*(W+3+Math.random()*9));p.y=hAtG(p.x,p.z)+.08;bs.push({p0:p.clone(),p:p.clone(),v:new T.Vector3(),yaw:Math.random()*6.28,ph:Math.random()*6})}return{s:u*L,sd,i,st:0,t:0,bs}})}}
 /* --- weather & sky particles --- */
 yield;{const NR=MOB?500:1300,rp=new Float32Array(NR*6),rg=new T.BufferGeometry();rg.setAttribute('position',new T.BufferAttribute(rp,3));const ro=new Float32Array(NR*3);for(let k=0;k<NR*3;k++)ro[k]=Math.random();
  const rain=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xb9c4cf,transparent:true,opacity:0,depthWrite:false}));rain.frustumCulled=false;S.add(rain);DECO.rain={o:rain,rp,ro,n:NR};
  if(QL>0){// pluie réaliste : traînées instanciées étirées selon la vitesse relative goutte/caméra (calcul GPU), éclaboussures en couronne sur le sol autour de la caméra
   const RU={uT:{value:0},uC:{value:new T.Vector3()},uV:{value:new T.Vector3()},uK:{value:0}};
   const mk=(n,a)=>{const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1).translate(0,.5,0);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);const r=new Float32Array(n*4);for(let k=0;k<n*4;k++)r[k]=Math.random();g.setAttribute('rs',new T.InstancedBufferAttribute(r,4));g.instanceCount=n;return g};
   const sv=`attribute vec4 rs;uniform float uT,uK;uniform vec3 uC,uV;varying vec2 vU;varying float vA;`;
   const st=new T.ShaderMaterial({uniforms:RU,transparent:true,depthWrite:false,vertexShader:sv+`void main(){vec3 B=vec3(44.,26.,44.);float fs=8.5+rs.w*2.;
     vec3 p=rs.xyz*B;p.y-=uT*fs;p=uC+mod(p-uC+B*.5,B)-B*.5;vec3 vr=vec3(0.,-fs,0.)-uV;float sl=clamp(length(vr)*.06,.55,2.2);vec3 dir=normalize(vr);
     vec3 vd=normalize(p-cameraPosition),sd=normalize(cross(dir,vd));float wd=.0055+.0035*rs.x;vec3 w=p+sd*(position.x)*wd*(1.+length(p-cameraPosition)*.035)-dir*position.y*sl;
     vU=uv;float dd=length(p-cameraPosition);vA=uK*(.55+.45*rs.y)*smoothstep(.6,2.5,dd)*(1.-smoothstep(16.,22.,dd));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:`varying vec2 vU;varying float vA;void main(){float a=(1.-abs(vU.x*2.-1.))*smoothstep(0.,.25,vU.y)*smoothstep(1.,.6,vU.y);a*=a;gl_FragColor=vec4(vec3(.8,.85,.9),a*vA*.48);}`});
   const S1=new T.Mesh(mk(QL===2?14000:7000),st);S1.frustumCulled=false;S1.visible=false;S1.renderOrder=3;S.add(S1);
   const sp2=new T.ShaderMaterial({uniforms:Object.assign({},RU,GF),transparent:true,depthWrite:false,vertexShader:sv+`uniform vec2 uO,uCs,uSz;uniform sampler2D uHT;
vec2 hs(vec2 w){vec2 g=(w-uO)/uCs,i=floor(g),f=g-i,t=(i+.5)/uSz,d=1./uSz;vec2 a=texture2D(uHT,t).rg,b=texture2D(uHT,t+vec2(d.x,0.)).rg,c=texture2D(uHT,t+vec2(0.,d.y)).rg,e=texture2D(uHT,t+d).rg;return mix(mix(a,b,f.x),mix(c,e,f.x),f.y);}
void main(){float ph=fract(uT*(2.2+rs.w)+rs.z*7.),R=18.;vec2 o=(rs.xy-.5)*2.*R+floor(uT*(2.2+rs.w)+rs.z*7.)*vec2(7.31,3.17);vec2 q=uC.xz+mod(o-uC.xz+R,2.*R)-R;vec2 hd=hs(q);
 float onR=1.-smoothstep(${(W-.2).toFixed(2)},${(W+.4).toFixed(2)},hd.y);float r=.05+ph*.2;vec3 c=vec3(q.x,hd.x+.065,q.y);vec3 w=c+vec3((position.x)*2.*r,0.,(position.y-.5)*2.*r);
 vU=uv;vA=uK*onR*(1.-ph)*(1.-smoothstep(9.,R,length(q-cameraPosition.xz)));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:`varying vec2 vU;varying float vA;void main(){float d=length(vU-.5)*2.;float a=smoothstep(.55,.8,d)*(1.-smoothstep(.85,1.,d))+.5*(1.-smoothstep(0.,.35,d));gl_FragColor=vec4(vec3(.9,.92,.95),a*vA);}`});
   const S2=new T.Mesh(mk(QL===2?2200:1100),sp2);S2.frustumCulled=false;S2.visible=false;S2.renderOrder=3;S.add(S2);
   DECO.rain2={S1,S2,U:RU,lp:new T.Vector3()}}
  const NS=MOB?450:1100,sp=new Float32Array(NS*3),sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));const so=new Float32Array(NS*3);for(let k=0;k<NS*3;k++)so[k]=Math.random();
  // snow banks ploughed along both road edges (one merged strip, soft blue-white, dirty grey at the foot)
  yield;{const i0=at(DU.snow[0]-.004),i1=at(DU.snow[1]+.004),cs=[.1,.35,.7,1.05,1.4,1.8,2.25,2.8],pp=[],cc=[],ix=[],hs=(a,b)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q)};let vk=0;
   for(const sd of[-1,1]){const b0=vk,dm=L/N,stp=1.3/dm;for(let fi=i0;fi<=i1;fi+=stp){const i=Math.floor(fi),i2=Math.min(i+1,N),tt=fi-i,m=fi*dm,ch=Math.floor(m/2.6),f=sm(i0,i0+34,fi)*sm(i1,i1-34,fi),H=f*(.1+.62*Math.pow(.5+.5*Math.sin(m*.006+sd*2)*Math.sin(m*.021+1.3),1.3)+.2*hs(ch,sd)),wd=.75+.5*hs(ch,7+sd),pk=.3+.2*hs(ch,3),px=lerp(SP[i].x,SP[i2].x,tt),pz=lerp(SP[i].z,SP[i2].z,tt),py=lerp(SP[i].y,SP[i2].y,tt),dx=lerp(SD[i].x,SD[i2].x,tt),dz=lerp(SD[i].z,SD[i2].z,tt);for(let k=0;k<cs.length;k++){const t=cs[k]/(2.8*wd),o=cs[k]*(.85+.3*hs(m,k+sd)),sh=t<pk?Math.pow(Math.max(t,0)/pk,.7):Math.pow(Math.max(1-(t-pk)/(1-pk),0),1.4),lump=1+.9*(hs(m*.6,k+9*sd)-.5)+.45*Math.sin(m*.7+k*2.1)*Math.sin(m*.23+k);const x=px+dx*sd*(W+o),z=pz+dz*sd*(W+o);pp.push(x,py+.03+(k===0?.02:0)+H*sh*lump-(k===cs.length-1?.04:0),z);const dirt=Math.max(0,1-t*1.7)*(.4+.6*hs(m*.5,k*3+1)),w=.97-.5*dirt;cc.push(w*.9,w*.92,w*(1-.04*dirt));vk++}}
    const n=cs.length,rows=(vk-b0)/n;for(let r=0;r<rows-1;r++)for(let k=0;k<n-1;k++){const a1=b0+r*n+k,b1=a1+1,c1=a1+n,d1=c1+1;if(sd>0)ix.push(a1,b1,c1,b1,d1,c1);else ix.push(a1,c1,b1,b1,c1,d1)}}
   const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pp,3));bg.setAttribute('color',new T.Float32BufferAttribute(cc,3));bg.setIndex(ix);bg.computeVertexNormals();
   const bmM=new T.MeshStandardMaterial({vertexColors:true,color:0xffffff,roughness:.92,envMapIntensity:.5,emissive:0x182233,emissiveIntensity:.25});if(QL>0){bmM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSw;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvSw=(modelMatrix*vec4(transformed,1.)).xyz;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vSw;float s3h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float s3n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(s3h(i),s3h(i+vec3(1,0,0)),f.x),mix(s3h(i+vec3(0,1,0)),s3h(i+vec3(1,1,0)),f.x),f.y),mix(mix(s3h(i+vec3(0,0,1)),s3h(i+vec3(1,0,1)),f.x),mix(s3h(i+vec3(0,1,1)),s3h(i+vec3(1,1,1)),f.x),f.y),f.z);}').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 p=vSw*5.;float e=.15,h0=s3n(p)+.5*s3n(p*3.1),hx=s3n(p+vec3(e,0,0))+.5*s3n((p+vec3(e,0,0))*3.1),hy=s3n(p+vec3(0,e,0))+.5*s3n((p+vec3(0,e,0))*3.1),hz=s3n(p+vec3(0,0,e))+.5*s3n((p+vec3(0,0,e))*3.1);vec3 gV=(viewMatrix*vec4(hx-h0,hy-h0,hz-h0,0.)).xyz/e;normal=normalize(normal-gV*.13);{vec2 dw=normalize(vec2(.8,.6));float ph=dot(vSw.xz,dw)*7.+2.*s3n(vSw*.6),rp=cos(ph)*(.6+.4*s3n(vSw*.25));vec3 rg=(viewMatrix*vec4(dw.x,0.,dw.y,0.)).xyz;normal=normalize(normal-rg*rp*.07);}diffuseColor.rgb*=(.9+.14*h0)*vec3(.97,.98,1.02);}')};bmM.customProgramCacheKey=()=>'snG2b'}const bm_=new T.Mesh(bg,bmM);bm_.receiveShadow=true;bm_.frustumCulled=false;S.add(bm_)}
  const snM=new T.PointsMaterial({map:puffT,color:0xffffff,size:.16,transparent:true,opacity:0,depthWrite:false});snM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\ngl_PointSize=min(gl_PointSize,7.);')};const snow=new T.Points(sg,snM);snow.frustumCulled=false;S.add(snow);DECO.snow={o:snow,sp,so,n:NS};
  if(QL>0){// neige : flocons instanciés (GPU), chute lente 0,8-1,6 m/s, vent et tourbillons, tailles variées, gros flocons flous près de l'objectif, scintillement
   const SU={uT:{value:0},uC:{value:new T.Vector3()},uK:{value:0},uL:{value:new T.Color(1,1,1)}},n=QL===2?16000:8000,g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);
   const r=new Float32Array(n*4);for(let k=0;k<n*4;k++)r[k]=Math.random();g.setAttribute('rs',new T.InstancedBufferAttribute(r,4));g.instanceCount=n;
   const m=new T.ShaderMaterial({uniforms:SU,transparent:true,depthWrite:false,vertexShader:`attribute vec4 rs;uniform float uT;uniform vec3 uC;varying vec2 vU;varying float vA,vB;uniform float uK;
void main(){vec3 B=vec3(36.,20.,36.);float fs=.8+rs.w*.8;vec3 p=rs.xyz*B;p.y-=uT*fs;p.x+=uT*1.1+sin(uT*.7+rs.x*40.)*1.2;p.z+=sin(uT*.5+rs.z*30.)*.8+cos(uT*1.3+rs.y*20.)*.25;
 p=uC+mod(p-uC+B*.5,B)-B*.5;float dd=length(p-cameraPosition);float sz=(.035+.07*rs.w*rs.w)*(1.+smoothstep(2.,.4,dd)*.8);vB=smoothstep(2.,.5,dd);
 vec4 mv=viewMatrix*vec4(p,1.);mv.xy+=position.xy*sz*(1.+dd*.05);vU=uv;vA=uK*(.65+.35*sin(uT*3.+rs.x*60.))*smoothstep(.6,1.6,dd)*(1.-smoothstep(14.,18.,dd));gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying vec2 vU;varying float vA,vB;uniform vec3 uL;void main(){float d=length(vU-.5)*2.;float a=mix(1.-smoothstep(.45,1.,d),(1.-smoothstep(.1,1.,d))*.5,vB);gl_FragColor=vec4(uL,min(1.,a*vA*1.3));}`});
   const o=new T.Mesh(g,m);o.frustumCulled=false;o.visible=false;o.renderOrder=3;S.add(o);DECO.snow2={o,U:SU}}
  const lfT=tex(64,64,(x)=>{x.clearRect(0,0,64,64);x.fillStyle='#fff';x.beginPath();x.moveTo(32,2);x.quadraticCurveTo(62,30,32,62);x.quadraticCurveTo(2,30,32,2);x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;x.beginPath();x.moveTo(32,6);x.lineTo(32,60);x.stroke()});
  const NLf=MOB?60:150,lf=new T.InstancedMesh(new T.PlaneGeometry(.16,.16),new T.MeshStandardMaterial({map:lfT,alphaTest:.5,side:T.DoubleSide,roughness:.8}),NLf);const c=new T.Color(),pal=[0xd0561c,0xe39a22,0xb3301a,0xd8b030];
  for(let k=0;k<NLf;k++)lf.setColorAt(k,c.setHex(pal[k%4]));lf.frustumCulled=false;S.add(lf);const lo=new Float32Array(NLf*4);for(let k=0;k<lo.length;k++)lo[k]=Math.random();DECO.leaf={o:lf,lo,n:NLf};
  // morning mist banks in the low ground
  DECO.mistB=[];const q0=new T.Vector3();for(let t=0;t<400&&DECO.mistB.length<(MOB?16:34);t++){const u=lerp(.02,.24,Math.random()),i=at(u),sd=Math.random()<.5?-1:1,off=W+70+Math.random()*200,p=SP[i].clone().addScaledVector(SD[i],sd*off),s=40+Math.random()*60;const y=hAtG(p.x,p.z);if(y>SP[i].y+4||CAMPUS.some(b=>p.distanceTo(q0.copy(SP[b.i]).addScaledVector(SD[b.i],b.sd*BOFF))<s*.9+34))continue;   // un banc de brume ne coupe jamais un bâtiment
   const q=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,opacity:0,color:0xf4f6f7}));q.scale.set(s*1.8,s*.45,1);q.position.set(p.x,y+s*.17,p.z);q.userData={ph:Math.random()*6,o:.35+Math.random()*.25,x0:p.x};S.add(q);DECO.mistB.push(q)}
  // wet-road puddles: reflective decals that fade in during the rain zone, plus snow glints on the ground
  yield;{const pb=new dzBag(),rr=dzRng(31);for(let k=0;k<(MOB?10:22);k++){const u=lerp(DU.rain[0]+.003,DU.rain[1]+.01,rr()),i=at(u),lat=(rr()*2-1)*(W-1.6),p=SP[i].clone().addScaledVector(SD[i],lat),yaw=Math.atan2(TG[i].x,TG[i].z),rx=.7+rr()*1.3,rz=1.4+rr()*3.4,g=new T.CircleGeometry(1,24),ps=g.attributes.position,ph=rr()*6;
    for(let j=0;j<ps.count;j++){const x=ps.getX(j),y=ps.getY(j),a=Math.atan2(y,x),r=1+.2*Math.sin(a*3+ph)+.1*Math.sin(a*5+ph*2);ps.setXY(j,x*r*rx,y*r*rz)}
    g.rotateX(-PI/2);pb.add(g,dzM(p.x,p.y+.055,p.z,0,yaw,0))}
   const rpN=dzNrm(256,256,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);x.lineWidth=3;for(let c=0;c<9;c++){const cx=Math.random()*w,cy=Math.random()*h,r0=6+Math.random()*50;for(let q=0;q<3;q++){x.strokeStyle=`rgba(${q%2?40:230},${q%2?40:230},${q%2?40:230},.8)`;x.beginPath();x.arc(cx,cy,r0+q*5,0,7);x.stroke()}}},2.4);
   const pm=new T.MeshStandardMaterial({color:0x12171c,roughness:.02,metalness:.1,transparent:true,opacity:0,depthWrite:false,envMapIntensity:2.6,normalMap:rpN,normalScale:new T.Vector2(.09,.09),polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),pud=pb.mesh(pm,false);pud.visible=false;pud.renderOrder=2;S.add(pud);DECO.pud={o:pud,m:pm,t:rpN,tj:0};
   const NG=MOB?260:640,gp=new Float32Array(NG*3),gc=new Float32Array(NG*3),gph=new Float32Array(NG);for(let k=0;k<NG;k++){const u=lerp(DU.snow[0]+.004,DU.snow[1]-.004,rr()),i=at(u),sd=rr()<.5?-1:1,off=W+.6+Math.pow(rr(),1.5)*55,p=SP[i].clone().addScaledVector(SD[i],sd*off).addScaledVector(TG[i],(rr()-.5)*12);gp[k*3]=p.x;gp[k*3+1]=hAtG(p.x,p.z)+.06;gp[k*3+2]=p.z;gph[k]=rr()*100}
   const gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(gp,3));gg.setAttribute('color',new T.BufferAttribute(gc,3));const gl=new T.Points(gg,new T.PointsMaterial({map:puffT,vertexColors:true,size:.3,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));gl.frustumCulled=false;gl.visible=false;S.add(gl);DECO.glint={o:gl,gc,gph,n:NG}}
  // shooting stars
  DECO.ss=[];for(let k=0;k<3;k++){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(12),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array([4,4,5,1,4,4,5,1,.6,.7,1,0,.6,.7,1,0]),4));g.setIndex([0,1,2,1,3,2]);
   const o=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,side:T.DoubleSide}));o.frustumCulled=false;o.visible=false;S.add(o);DECO.ss.push({o,l:0,cd:1+k*1.7})}
  // aurora curtains beyond the finish
  const aM=new T.ShaderMaterial({uniforms:{mC:skyMat.uniforms.mC,t:{value:0},k:{value:0},C:{value:PC.clone().addScaledVector(TE,650)},A:{value:TE.clone()},Sd:{value:new T.Vector3().crossVectors(TE,UP).normalize()},h0:{value:PC.y+95}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
   vertexShader:'uniform float t,h0;uniform vec3 C,A,Sd;attribute float lay;varying vec2 vQ;varying float vL;varying vec3 vW;void main(){vQ=uv;vL=lay;float x=position.x;vec3 p=C+Sd*(x*1700.)+A*(sin(x*6.+t*.15+lay*2.)*140.+cos(x*15.-t*.11+lay)*45.+lay*160.)+vec3(0.,h0+(position.y+.5)*(300.-lay*50.)+sin(x*9.+t*.2)*25.+sin(x*3.1+lay)*30.,0.);vW=p-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
   // rideaux réalistes : rayons verticaux fins qui glissent, liseré inférieur net et brillant (frange rose), vert dominant, haut rouge-violet diffus, nœuds lumineux le long du rideau
   fragmentShader:'uniform float t,k;uniform sampler2D mC;varying vec2 vQ;varying float vL;varying vec3 vW;float h1(float p){return fract(sin(p*127.1)*43758.5453);}float n1(float p){float i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}'+
   'void main(){float x=vQ.x,s=vL*37.;float yb=.05*n1(x*38.+s+t*.05)+.03*n1(x*140.-t*.12+s);float y=max(vQ.y-yb,0.);'+
   'float ry=n1(x*260.+t*.45+s)*.5+n1(x*700.-t*1.1+s)*.25+n1(x*60.+t*.15+s)*.25;ry=pow(ry,1.7)*1.8;'+
   'float I=smoothstep(.25,.75,n1(x*7.+t*.025+s)*.6+n1(x*23.-t*.06+s)*.4);I=I*I*(.35+.65*n1(x*3.+s+t*.01));'+
   'float ed=smoothstep(0.,.012,vQ.y-yb)*(exp(-y*9.)*1.6+exp(-y*2.6)*.6+exp(-y*.9)*.12);'+
   'float a=ed*(.35+.65*ry)*I*smoothstep(.95,.45,vQ.y)*smoothstep(0.,.06,x)*smoothstep(1.,.94,x);'+
   'vec3 c=mix(vec3(.08,1.,.38),vec3(.1,.75,.42),smoothstep(.05,.3,y));c=mix(c,vec3(.7,.14,.32),smoothstep(.35,.8,y)*.8);c=mix(c,vec3(.45,.12,.65),smoothstep(.65,1.,y));c=mix(c,vec3(1.,.3,.55),smoothstep(.02,0.,y)*.55);'+
   'float gl=exp(-y*2.2)*.12*I*smoothstep(1.,.5,vQ.y)*smoothstep(0.,.1,x)*smoothstep(1.,.9,x);gl_FragColor=vec4((c*a+vec3(.05,.45,.2)*gl)*k*(1.55-vL*.35),1.);vec3 dv=normalize(vW);float me=degrees(asin(dv.y));if(me<24.)gl_FragColor*=1.-texture2D(mC,vec2(atan(dv.z,dv.x)/6.2831853+.5,(max(me,0.)+2.)/26.015625)).a;}'});
  const ag=new T.PlaneGeometry(1,1,360,1);const la=new Float32Array(ag.attributes.position.count);const ab=[];for(let l=0;l<3;l++){const g=ag.clone();g.setAttribute('lay',new T.BufferAttribute(la.map(()=>l),1));ab.push(g)}
  const au=new T.Mesh(mergeGeometries(ab),aM);au.frustumCulled=false;au.renderOrder=-.5;au.visible=false;S.add(au);DECO.au={o:au,m:aM}}
}
/* ---------- décor : animation, météo ---------- */
const _dm=new T.Matrix4(),_dm2=new T.Matrix4(),_dq=new T.Quaternion(),_de=new T.Euler(),_dv=new T.Vector3(),_ds=new T.Vector3(1,1,1),_dw=new T.Vector3();let rainN=null,wet=0;
const _za=new T.Matrix4(),_zb=new T.Matrix4(),_zq=new T.Quaternion(),_zq2=new T.Quaternion(),_ze=new T.Euler(),_zv=new T.Vector3(),_zs=new T.Vector3();
function dzPose(D,tt){for(let k=0;k<D.list.length;k++){const c=D.list[k],g=.5+.5*Math.sin(tt*.35+c.ph),br=1+.007*Math.sin(tt*1.6+c.ph*3);
  _zq.setFromAxisAngle(UP,c.yaw);_zs.set(c.sc,c.sc*br,c.sc);_za.compose(c.p,_zq,_zs);D.b.setMatrixAt(k,_za);let nx,ny;
  if(D.cow){nx=lerp(-.12,.75,sm(.3,.7,g))+Math.sin(tt*3+c.ph)*.03*g;ny=Math.sin(tt*.2+c.ph*2)*.12*(1-g)}else{ny=Math.sin(tt*.4+c.ph)*.6;nx=Math.max(0,Math.sin(tt*.23+c.ph))*.5}
  _ze.set(nx,ny,0,'YXZ');_zq2.setFromEuler(_ze);_zb.compose(D.P,_zq2,_zv.set(1,1,1)).premultiply(_za);D.h.setMatrixAt(k,_zb);
  if(D.t){_ze.set(.15,0,Math.sin(tt*2.2+c.ph)*.35,'YXZ');_zq2.setFromEuler(_ze);_zb.compose(D.Tp,_zq2,_zv.set(1,1,1)).premultiply(_za);D.t.setMatrixAt(k,_zb)}}
 D.b.instanceMatrix.needsUpdate=D.h.instanceMatrix.needsUpdate=true;if(D.t)D.t.instanceMatrix.needsUpdate=true}
function decoUpd(dt,t,u,spd){if(!DECO.rain)return;const tt=RM?0:t;if(DECO.vg)for(const I of DECO.vg)I.visible=I.boundingSphere.center.distanceTo(cam.position)<I.boundingSphere.radius+150;
 // water
 if(DECO.rv)for(const [x,sp] of DECO.rv)x.offset.y=tt*sp;if(DECO.wf)DECO.wf.forEach((x,k)=>x.offset.y=tt*(1.4+k*.6));
 if(DECO.mist&&Math.abs(s-DU.bridge*L)<260){const D=DECO.mist,a_=D.mp,o=D.mo;for(let k=0;k<D.n;k++){const ph=o[k*4+3]*6.28,f=((o[k*4]+tt*(.05+o[k*4+1]*.06))%1);const r=(o[k*4+1]-.5)*9+Math.sin(tt*.6+ph)*1.2;a_[k*3]=D.c.x+D.S.x*(r*.2-f*2)+D.A.x*(o[k*4+2]-.5)*11;a_[k*3+1]=D.c.y+f*16;a_[k*3+2]=D.c.z+D.S.z*(r*.2-f*2)+D.A.z*(o[k*4+2]-.5)*11}D.o.geometry.attributes.position.needsUpdate=true;D.o.material.opacity=.3+.06*Math.sin(tt*.8)}
 if(DECO.boat){DECO.boat.rotation.z=Math.sin(tt*.9)*.04;DECO.boat.rotation.x=Math.sin(tt*.7+1)*.02}
 if(DECO.pyl)for(const p of DECO.pyl)p.visible=!(VIEW===1&&b2k>.3&&cam.position.distanceTo(p.position)<34);
 DECO.lake.visible=Math.abs(s-DU.lake*L)<(VIEW===1?600:380);if(DECO.lakeU)DECO.lakeU.value=tt;
 // animals (idle: grazing, tail swish, breathing)
 if(Math.abs(s-DU.cow*L)<400)dzPose(DECO.cowI,tt);
 if(Math.abs(s-DU.cham*L)<400)dzPose(DECO.chI,tt);
 // birds
 {const D=DECO.birds;let n=0;for(const f of D.fl){const ds=f.s-s;
   if(f.st===0&&started&&Math.abs(ds)<32&&spd>4){f.st=1;f.t=0;for(const b of f.bs){_dv.copy(SD[f.i]).multiplyScalar(f.sd*(2+Math.random()*3));b.v.set(_dv.x+(Math.random()-.5)*3,4+Math.random()*3,_dv.z+(Math.random()-.5)*3).addScaledVector(TG[f.i],(Math.random()-.3)*5)}}
   if(f.st===1){f.t+=dt;if(f.t>14)f.st=2}
   if(f.st===2&&Math.abs(ds)>260){f.st=0;for(const b of f.bs)b.p.copy(b.p0)}
   for(const b of f.bs){let fl=0,pitch=0;if(f.st===1){b.v.y+=dt*(1.2-b.v.y*.15);b.p.addScaledVector(b.v,dt);b.yaw=Math.atan2(b.v.x,b.v.z);pitch=-Math.atan2(b.v.y,Math.hypot(b.v.x,b.v.z))*.6;fl=Math.sin(tt*24+b.ph)*.9}
    else if(f.st===0){b.p.y=b.p0.y+Math.max(0,Math.sin(tt*5+b.ph*3))**8*.12;fl=.05;if(!RM&&Math.sin(tt*.7+b.ph)>.9)b.yaw+=dt*2}
    const vis=f.st!==2;_ds.setScalar(vis?1:0);_dq.setFromEuler(_de.set(pitch,b.yaw,0,'YXZ'));_dm.compose(b.p,_dq,_ds);D.B.setMatrixAt(n,_dm);
    _dm2.makeRotationZ(fl+.15).premultiply(_dm);D.WR.setMatrixAt(n,_dm2);_dm2.makeRotationZ(PI-fl-.15).premultiply(_dm);D.WL.setMatrixAt(n,_dm2);n++}}
  for(const o of[D.B,D.WL,D.WR])o.instanceMatrix.needsUpdate=true}
 // weather amounts along the ride
 const rk=RM?0:sm(DU.rain[0]-.012,DU.rain[0]+.006,u)*sm(DU.rain[1]+.012,DU.rain[1]-.006,u),sk=RM?0:sm(DU.snow[0]-.012,DU.snow[0]+.008,u)*sm(DU.snow[1]+.012,DU.snow[1]-.008,u),ak=RM?0:sm(DU.aut[0]-.01,DU.aut[0]+.01,u)*sm(DU.aut[1]+.01,DU.aut[1]-.01,u),mk=sm(.26,.16,u);
 const W2=sm(DU.rain[0]-.012,DU.rain[0]+.006,u)*sm(DU.rain[1]+.04,DU.rain[1]+.004,u);wet+=(W2-wet)*Math.min(1,dt*1.5);
 {const r=skyMat.uniforms.rbD.value;r.set(-sunV.x,0,-sunV.z).normalize().multiplyScalar(.978);r.y=-.208}skyMat.uniforms.rbK.value=RM?0:sm(DU.rain[1]-.004,DU.rain[1]+.012,u)*sm(DU.rain[1]+.07,DU.rain[1]+.04,u);if(DECO.xmas)DECO.xmas.opacity=(.45+.55*Math.max(sm(.5,.62,u),NIGHT))*(RM?1:.85+.15*Math.sin(t*2.3));if(DECO.pud){const P_=DECO.pud;P_.o.visible=wet>.03;P_.m.opacity=.78*sm(.05,.7,wet);if(P_.o.visible&&!RM){P_.tj-=dt;if(P_.tj<0){P_.tj=.09;P_.t.offset.set(Math.random(),Math.random())}}}
 roadM.roughness=lerp(1,.2,wet);roadM.color.setScalar(lerp(1,.55,wet));roadM.envMapIntensity=lerp(.7,1.9,wet);
 S.fog.color.lerp(ca.setHex(0x7d8791),rk*.75).lerp(cb.setHex(0xd9dee3),mk*.55).lerp(ca.setHex(0xc9d3dc),sk*.4);hemi.color.copy(S.fog.color);
 {if(RFL){const on=rk>.03&&VIEW!==1;RFL.visible=on;RFU.k.value=rk;if(on){RFL.position.set(cam.position.x,(bike?bike.position.y:cam.position.y-1.4)+.045,cam.position.z)}}const fr=lerp(lerp(lerp(1700,780,mk),430,rk),650,sk);S.fog.density=1.1/(fr*(1+.9*DW1*(1-rk)*(1-sk))*(1+.45*(1-DW1)*(1-NIGHT)*(1-mk)*(1-rk)*(1-sk)));FOGU.fogHg.value.set(lerp(.0032,.0012,rk+sk),cam.position.y-3,lerp(110,40,rk));FOGU.fogSunC.value.multiplyScalar(1-rk-.5*sk)}
 sunL.intensity*=1-.75*rk-.3*sk;skyMat.uniforms.bgEx.value*=1-.5*rk;skyMat.uniforms.sunK.value*=1-rk;skyMat.uniforms.snK.value=QL>0||!MOB?sk:0;{const v=skyMat.uniforms.clV.value;v.z=.5-.32*rk-.12*sk-.06*mk;v.w=rk;v.x=Math.max(v.x,rk*.95)}
 for(const q of DECO.mistB){const k=mk*(.75+.25*Math.sin(tt*.3+q.userData.ph));q.material.opacity=q.userData.o*k;q.visible=k>.01;q.position.x=q.userData.x0+Math.sin(tt*.05+q.userData.ph)*8}
 // rain streaks
 if(DECO.rain2){const D=DECO.rain2,on=rk>.01;D.S1.visible=D.S2.visible=on;D.U.uT.value=tt;D.U.uK.value=rk;D.U.uC.value.copy(cam.position);if(dt>0)D.U.uV.value.subVectors(cam.position,D.lp).divideScalar(Math.max(dt,1/120)).clampLength(0,80);D.lp.copy(cam.position)}
 {const R0=DECO.rain,on=rk>.01&&!DECO.rain2;R0.o.visible=on;if(on){const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,bx=46,by=30,sl=.05+spd*.0015;R0.o.material.opacity=.42*rk;
   for(let k=0;k<R0.n;k++){const o=R0.ro,x=cx-bx/2+((o[k*3]*bx-cx)%bx+bx)%bx,y=cy+by/2-((o[k*3+1]*by+tt*24)%by),z=cz-bx/2+((o[k*3+2]*bx-cz)%bx+bx)%bx;R0.rp.set([x,y,z,x+sl,y+.75,z],k*6)}R0.o.geometry.attributes.position.needsUpdate=true}}
 if(sound&&AC){try{if(!rainN){const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;const sr=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();sr.buffer=b;sr.loop=true;f.type='bandpass';f.frequency.value=2200;f.Q.value=.35;g.gain.value=0;sr.connect(f);f.connect(g);g.connect(MG);sr.start();rainN=g}
  rainN.gain.setTargetAtTime(rk*.014,AC.currentTime,.3)}catch(e){}}else if(rainN&&AC)rainN.gain.setTargetAtTime(0,AC.currentTime,.1);
 if(DECO.snow2){const D=DECO.snow2,on=sk>.01;D.o.visible=on;D.U.uT.value=tt;D.U.uK.value=sk;D.U.uC.value.copy(cam.position);D.U.uL.value.copy(hemi.color).multiplyScalar(.5).add(ca.setRGB(.95,.97,1).multiplyScalar(.6+.4*(1-NIGHT)))}
 // snow
 {const S0_=DECO.snow,on=sk>.01&&!DECO.snow2;S0_.o.visible=on;if(on){S0_.o.material.opacity=.95*sk;const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,b=40,by=24;
   for(let k=0;k<S0_.n;k++){const o=S0_.so,ph=o[k*3]*6.28;const x=cx-b/2+((o[k*3]*b+Math.sin(tt*.6+ph)*1.2-cx)%b+b)%b,y=cy+by/2-((o[k*3+1]*by+tt*(1.1+o[k*3+2]))%by),z=cz-b/2+((o[k*3+2]*b-cz)%b+b)%b;S0_.sp.set([x,y,z],k*3)}S0_.o.geometry.attributes.position.needsUpdate=true}}
 // snow glints on the ground
 {const G=DECO.glint,on=sk>.02;G.o.visible=on;if(on){const c=G.gc;for(let k=0;k<G.n;k++){const ph=G.gph[k],v=Math.pow(Math.max(0,Math.sin(tt*2.1+ph)*Math.sin(tt*.9+ph*3.1)),4)*sk*1.2;c[k*3]=v;c[k*3+1]=v;c[k*3+2]=v*1.05}G.o.geometry.attributes.color.needsUpdate=true}}
 // falling leaves
 {const F=DECO.leaf,on=ak>.01;F.o.visible=on;if(on){const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,b=34,by=12;
   for(let k=0;k<F.n;k++){const o=F.lo,ph=o[k*4+3]*6.28,x=cx-b/2+((o[k*4]*b+Math.sin(tt*1.3+ph)*.8+tt*.6-cx)%b+b)%b,y=cy+by*.6-((o[k*4+1]*by+tt*(.9+o[k*4+2]*.7))%by),z=cz-b/2+((o[k*4+2]*b-cz)%b+b)%b;
    _dq.setFromEuler(_de.set(tt*2+ph,tt*1.3+ph*2,Math.sin(tt*3+ph)));_ds.setScalar(ak);_dm.compose(_dv.set(x,y,z),_dq,_ds);F.o.setMatrixAt(k,_dm)}F.o.instanceMatrix.needsUpdate=true}}
 // shooting stars
 for(const q of DECO.ss){if(q.l>0){q.l-=dt/q.life;const f=1-q.l,hd=_dv.copy(q.p).addScaledVector(q.d,f*q.len),tl=_dw.copy(q.p).addScaledVector(q.d,Math.max(0,f*q.len-q.len*.35*Math.min(1,f*3)));
   const a=q.o.geometry.attributes.position,n=hd.clone().sub(tl).cross(v_.subVectors(hd,cam.position)).normalize().multiplyScalar(1.4*Math.sin(Math.min(1,q.l*2)*PI/2));
   a.setXYZ(0,hd.x+n.x,hd.y+n.y,hd.z+n.z);a.setXYZ(1,hd.x-n.x,hd.y-n.y,hd.z-n.z);a.setXYZ(2,tl.x,tl.y,tl.z);a.setXYZ(3,tl.x,tl.y,tl.z);a.needsUpdate=true;if(q.l<=0)q.o.visible=false;continue}
  q.cd-=dt;if(q.cd<0&&NIGHT>.55&&!RM){q.cd=1.5+Math.random()*4;cam.getWorldDirection(_dv);_dv.y=0;_dv.normalize();const az=Math.atan2(_dv.x,_dv.z)+(Math.random()-.5)*1.6,el=.35+Math.random()*.45;
   q.p=cam.position.clone().add(V(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(900));q.d=V(Math.cos(az)*(Math.random()<.5?1:-1),-.35-Math.random()*.3,-Math.sin(az)*(Math.random()<.5?1:-1)).normalize();q.len=160+Math.random()*180;q.life=.7+Math.random()*.6;q.l=1;q.o.visible=true}}
 // aurora at the finish
 {const k=NIGHT*sm(.86,.96,u);DECO.au.o.visible=k>.01;DECO.au.m.uniforms.k.value=k*.85*(1+.6*(GAR.ins||0));DECO.au.m.uniforms.t.value=tt}}
// confetti at the finish line
const NCF=MOB?160:320,cfP=new Float32Array(NCF*3),cfC=new Float32Array(NCF*3),cfV=new Float32Array(NCF*3),cfB=new Float32Array(NCF*3),cfL=new Float32Array(NCF),cfG=new T.BufferGeometry();cfG.setAttribute('position',new T.BufferAttribute(cfP,3));cfG.setAttribute('color',new T.BufferAttribute(cfC,3));
const cfM=new T.PointsMaterial({size:.1,vertexColors:true,depthWrite:true,fog:true});const cfPts=new T.Points(cfG,cfM);cfPts.frustumCulled=false;S.add(cfPts);const CFC=[[.85,.08,.04],[.95,.93,.9],[.05,.05,.06],[1,.72,.1]];
function confetti(){for(let i=0;i<NCF;i++){const q=PE.clone().addScaledVector(TE,2.5+(rnd()-.5)*3).addScaledVector(new T.Vector3(-TE.z,0,TE.x),(rnd()-.5)*2*W);cfP.set([q.x,q.y+5+rnd()*3,q.z],i*3);const a=rnd()*PI*2,sp=2+rnd()*5;cfV.set([Math.cos(a)*sp,3+rnd()*5,Math.sin(a)*sp],i*3);cfL[i]=4+rnd()*2;cfB.set(CFC[(rnd()*4)|0],i*3)}}
function confettiUpd(dt,t){for(let i=0;i<NCF;i++){const j=i*3;if(cfL[i]<=0){cfP[j+1]=-1e4;continue}cfL[i]-=dt;const d=Math.exp(-dt*2.2);cfV[j]*=d;cfV[j+2]*=d;cfV[j+1]=cfV[j+1]*d-2.4*dt*(cfV[j+1]>-1.2?1:0);
  cfP[j]+=(cfV[j]+Math.sin(t*3+i)*.6)*dt;cfP[j+1]+=cfV[j+1]*dt;cfP[j+2]+=(cfV[j+2]+Math.cos(t*2.6+i)*.6)*dt;const f=.55+.45*Math.sin(t*14+i*1.7);cfC[j]=cfB[j]*f;cfC[j+1]=cfB[j+1]*f;cfC[j+2]=cfB[j+2]*f}
 cfG.attributes.position.needsUpdate=cfG.attributes.color.needsUpdate=true}
const bounce=x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375};
const puffs=[];for(let i=0;i<40;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,opacity:0,color:0xd8d2c8}));s.userData.l=0;S.add(s);puffs.push(s)}
const NL=90,lp=new Float32Array(NL*6),ld=[];
for(let i=0;i<NL;i++){const a=rnd()*PI*2,r=1.6+rnd()*4;ld.push([Math.cos(a)*r,Math.sin(a)*r*.7,-5-rnd()*70])}
const lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(lp,3));
const lineM=new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending});
const lines=new T.LineSegments(lg,lineM);lines.frustumCulled=false;cam.add(lines);
const ffG=new T.BufferGeometry(),ffp=[];for(let i=0;i<700;i++){const k=(rnd()*N)|0,sd=rnd()<.5?-1:1,o=W+3+rnd()*30;ffp.push(SP[k].x+SD[k].x*sd*o,SP[k].y+.5+rnd()*4,SP[k].z+SD[k].z*sd*o)}
ffG.setAttribute('position',new T.Float32BufferAttribute(ffp,3));
const ffM=new T.PointsMaterial({color:0xffd36a,size:.4,map:puffT,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending});S.add(new T.Points(ffG,ffM));
const dustG=new T.BufferGeometry(),dp=new Float32Array(600*3);for(let i=0;i<600;i++)dp.set([(rnd()-.5)*60,rnd()*14,(rnd()-.5)*60],i*3);dustG.setAttribute('position',new T.BufferAttribute(dp,3));
const dustM=new T.PointsMaterial({color:0xfff3d6,size:.07,map:puffT,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending});const dust=new T.Points(dustG,dustM);S.add(dust);

/* ---------- day cycle (photographed skies) ---------- */
const ca=new T.Color(),cb=new T.Color(),sunV=new T.Vector3();let NIGHT=0;
const FOGC=[new T.Color(0x9db3cc),new T.Color(0xc89a74),new T.Color(0x1c2029)];let DW1=0;
function day(u){const a=sm(.42,.62,u),b=sm(.8,.95,u),w0=1-a,w1=a*(1-b),w2=b;DW1=w1;
 for(const M of[skyMat,envMat])M.uniforms.w.value.set(w0,w1,w2);
 skyMat.uniforms.bgEx.value=1.35*w0+1.12*w1+.16*w2;envMat.uniforms.bgEx.value=(w0+w1)+.25*w2;
 sunV.copy(SUN[0]).multiplyScalar(w0).addScaledVector(SUN[1],w1).addScaledVector(SUN[2],w2).normalize();
 skyMat.uniforms.sunD.value.copy(sunV);skyMat.uniforms.sunK.value=w0+w1*.9;skyMat.uniforms.moK.value=sm(.6,1,w2);
 for(const M of[skyMat]){const v=M.uniforms.clV.value;v.x=RM?.85*w0+.3*w1:.95*w0+.35*w1;v.y=RM?0:performance.now()/1000;v.z=.5;v.w=0;M.uniforms.clC.value.setRGB(1,.97,.92).lerp(ca.setRGB(1.25,.62,.32),w1)}
 S.fog.color.copy(FOGC[0]).multiplyScalar(w0).add(ca.copy(FOGC[1]).multiplyScalar(w1)).add(cb.copy(FOGC[2]).multiplyScalar(w2));
 sunL.color.setHex(0xfff1dc).lerp(ca.setHex(0xffa868),w1).lerp(cb.setHex(0x8aa0ff),w2);
 sunL.intensity=3.1*w0+3.3*w1+.85*w2;hemi.intensity=.1*w0+.06*w1+.2*w2;FOGU.fogSunD.value.copy(sunV);FOGU.fogSunC.value.copy(sunL.color).multiplyScalar(.5*w0+.5*w1+.04*w2);FOGU.uCl.value.y=QL===0||RM?0:.55*w0+.32*w1;FOGU.uCl.value.x=performance.now()/1000;
 const night=NIGHT=b;ffM.opacity=night;head.intensity=.6+night*9;head.angle=lerp(.5,.32,night);head.penumbra=lerp(.55,1,night);head.target.position.set(0,-.55,26);tail.intensity=night*.7;dustM.opacity=.4*(1-night)+.1;
 hemi.color.copy(S.fog.color);hemi.groundColor.setHex(0x3a3424);
 PLM.forEach(o=>{o.material.opacity=night*.95;o.visible=night>.02}); boards.forEach(m=>m.emissiveIntensity=night*.5);emis.forEach(([m,d,n])=>m.emissiveIntensity=lerp(d,n,night));
 finM.uniforms.night.value=night;finM.uniforms.gold.value=w1;finM.uniforms.dayK.value=w0;finM.uniforms.ex.value=lerp(.95-.22*w1,1.35,night);brightM.uniforms.th.value=lerp(1.7+1.6*w1,.9,night);
 updEnv(u);return night}

/* ---------- HUD ---------- */
const gs=$('#gsvg');{let h='<path d="M34.4 120 A70 70 0 1 1 155.6 120" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="10" stroke-linecap="round"/><path id="garc" d="M34.4 120 A70 70 0 1 1 155.6 120" fill="none" stroke="#ff3b1f" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/>';
 for(let i=0;i<=12;i++){const a=(-210+i*20)*PI/180,r1=62,r2=i%2?57:53;h+=`<line x1="${95+Math.cos(a)*r1}" y1="${85+Math.sin(a)*r1}" x2="${95+Math.cos(a)*r2}" y2="${85+Math.sin(a)*r2}" stroke="rgba(255,255,255,.55)" stroke-width="2"/>`}
 gs.innerHTML=h+'<line id="ndl" x1="95" y1="55" x2="95" y2="30" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'}
const garc=$('#garc'),ndl=$('#ndl'),kmhE=$('#kmh'),gearE=$('#gear'),odoE=$('#odo');
const S0=6,S1=L-26;
const toProg=f=>Math.min(1,Math.max(0,(f*L-S0)/(S1-S0)));
window.__crv={curve,L,W};window.__to=f=>{scrollTo({top:toProg(f)*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'});window.__snap=1};
const goF=f=>{const m=document.documentElement.scrollHeight-innerHeight;scrollTo({top:toProg(f)*m,behavior:RM?'auto':'smooth'})};
const nav=$('#nav'),ms=$('#mapsvg');
SECS.forEach(s=>{if(s.id==='intro')return;const b=document.createElement('button');b.textContent=s.n;b.style.left=(toProg(s.g??s.a)*100)+'%';b.onclick=()=>goF(s.a+.006);b.dataset.id=s.id;nav.appendChild(b)});
{let mnx=1e9,mxx=-1e9;SP.forEach(p=>{mnx=Math.min(mnx,p.x);mxx=Math.max(mxx,p.x)});
 // x = progression le long de la route : même échelle que les boutons, les points projets et le remplissage
 const mp=i=>[(toProg(i/N)*1000).toFixed(1),(4+(SP[i].x-mnx)/(mxx-mnx)*26).toFixed(1)];
 let d='M'+mp(0).join(' ');for(let i=6;i<=N;i+=6)d+='L'+mp(i).join(' ');
 ms.setAttribute('viewBox','0 0 1000 34');
 ms.innerHTML=`<path d="${d}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="7" vector-effect="non-scaling-stroke"/><path d="${d}" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="2.5" vector-effect="non-scaling-stroke"/><clipPath id="mclip"><rect id="mdone" x="-4" y="-10" width="0" height="60"/></clipPath><path d="${d}" clip-path="url(#mclip)" fill="none" stroke="#ff3b1f" stroke-width="3" vector-effect="non-scaling-stroke"/>`+
  PF.map(f=>`<circle cx="${mp(at(f))[0]}" cy="${mp(at(f))[1]}" r="2.2" fill="#f0a323"/>`).join('')}
const mdone=$('#mdone');

/* ---------- audio ---------- */
let AC=null,eng=null,sound=false,MG=null;const sndB=$('#snd'),volR=$('#volr'),volW=$('#vol');
let VOL=(()=>{const v=parseFloat(localStorage.getItem('lt-vol'));return isFinite(v)?Math.max(0,Math.min(1,v)):.4})();
const volG=()=>VOL*VOL*1.6;  // perceptual curve: default .4 → .26 of full level
function setVol(v,save){VOL=v;if(volR){volR.value=Math.round(v*100);volR.style.setProperty('--v',Math.round(v*100)+'%')}if(MG)MG.gain.setTargetAtTime(volG(),AC.currentTime,.05);if(save)try{localStorage.setItem('lt-vol',String(v))}catch(e){}
 if(v>0&&!sound&&save)audio(true);else if(v===0&&sound&&save)audio(false)}
if(volR){setVol(VOL);volR.oninput=()=>setVol(volR.value/100,true)}
function audio(on){sound=on;sndB.classList.toggle('off',!on);
 if(on&&!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=volG();MG.connect(AC.destination);eng=twin(AC)}catch(e){sound=false;sndB.classList.add('off')}}
 if(on&&VOL<.02)setVol(.4,true);if(on&&volW){volW.classList.add('show');clearTimeout(volW._t);volW._t=setTimeout(()=>volW.classList.remove('show'),3500)}
 if(AC&&AC.state==='suspended')AC.resume().catch(()=>{})}
sndB.onclick=()=>audio(!sound);
/* parallel twin, 270° crank: two power pulses per 720°, spaced 270° then 450°.
   One cycle is rendered at 1000 rpm and looped; playbackRate follows the revs. */
function twin(ac){const sr=ac.sampleRate,st={rT:1150,thr:0};let ph=0,rpm=1150,thr=0,env=0,nv=0,cyl=0;const P2=270/720;
 // générateur sur le fil audio (AudioWorklet) ; repli ScriptProcessor si indisponible
 const inN=ac.createGain();const legacy=()=>{
 const sp=ac.createScriptProcessor(1024,0,1);sp.connect(inN);
 sp.onaudioprocess=e=>{const o=e.outputBuffer.getChannelData(0);for(let k=0;k<o.length;k++){rpm+=(st.rT-rpm)*(30/sr);thr+=(st.thr-thr)*(20/sr);const p0=ph;ph+=rpm/120/sr;let f=false;if(ph>=1){ph-=1;f=true;cyl=0}else if(p0<P2&&ph>=P2){f=true;cyl=1}
   if(f)env=(.75+Math.random()*.25)*(cyl?.92:1)*(.55+thr*.6);const dec=Math.exp(-1/(sr*lerp(.009,.0035,Math.min(1,rpm/9000))));env*=dec;
   nv=nv*.6+(Math.random()*2-1)*.4;o[k]=env*(1+nv*(.35+thr*.4))}};
 };
 if(ac.audioWorklet&&window.AudioWorkletNode){ac.audioWorklet.addModule('twin-worklet.js').then(()=>{const n=new AudioWorkletNode(ac,'twin',{numberOfInputs:0,outputChannelCount:[1]}),pr=n.parameters;
   const set=(k,v)=>{st['_'+k]=v;const p=pr.get(k);if(p)p.value=v};st._rT=st.rT;st._thr=st.thr;delete st.rT;delete st.thr;
   Object.defineProperty(st,'rT',{get:()=>st._rT,set:v=>set('rT',v)});Object.defineProperty(st,'thr',{get:()=>st._thr,set:v=>set('thr',v)});set('rT',st._rT);set('thr',st._thr);n.connect(inN)}).catch(legacy)}else legacy();
 const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=35;
 const body=ac.createBiquadFilter();body.type='bandpass';body.frequency.value=105;body.Q.value=2.2;const bg=ac.createGain();bg.gain.value=2;
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1100;lp.Q.value=.6;const lg=ac.createGain();lg.gain.value=.7;
 const pk=ac.createBiquadFilter();pk.type='peaking';pk.frequency.value=220;pk.gain.value=4;pk.Q.value=1.1;
 const ws=ac.createWaveShaper(),cv=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;cv[i]=Math.tanh(x*1.8)}ws.curve=cv;
 const g=ac.createGain();g.gain.value=0;
 inN.connect(hp);hp.connect(body);body.connect(bg);bg.connect(pk);hp.connect(lp);lp.connect(lg);lg.connect(pk);pk.connect(ws);ws.connect(g);g.connect(MG);
 return{st,g,pop:0}}
let nzB=null;function boom(d,v){if(!sound||!AC)return;try{if(!nzB){nzB=AC.createBuffer(1,AC.sampleRate*1.4|0,AC.sampleRate);const a=nzB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,4)}
 const b=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();b.buffer=nzB;b.playbackRate.value=.7+Math.random()*.3;f.type='lowpass';f.frequency.value=520;g.gain.value=v;b.connect(f);f.connect(g);g.connect(MG);b.start(AC.currentTime+Math.min(d,.6))}catch(e){}}
let sfB=null;function sfx(k,v=1){if(!sound||!AC||v<.02)return;try{if(!sfB){sfB=AC.createBuffer(1,AC.sampleRate*3|0,AC.sampleRate);const a=sfB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 const c=AC.currentTime,f=AC.createBiquadFilter(),g=AC.createGain();let src;if(k==='buzz'){src=AC.createOscillator();src.type='sawtooth';src.frequency.value=100+Math.random()*20}else{src=AC.createBufferSource();src.buffer=sfB;src.playbackRate.value=k==='door'?.5:1}
 src.connect(f);f.connect(g);g.connect(MG);const env=(a,h,r,pk)=>{g.gain.setValueAtTime(.0001,c);g.gain.exponentialRampToValueAtTime(pk*v,c+a);g.gain.setValueAtTime(pk*v,c+a+h);g.gain.exponentialRampToValueAtTime(.0001,c+a+h+r);src.start(c);src.stop(c+a+h+r+.05)};
 if(k==='door'){f.type='lowpass';f.frequency.value=300;f.Q.value=4;env(.12,1.7,.4,.55)}else if(k==='whoosh'){f.type='bandpass';f.Q.value=.9;f.frequency.setValueAtTime(220,c);f.frequency.exponentialRampToValueAtTime(1500,c+.4);env(.05,.12,.5,.4)}
 else if(k==='slide'){f.type='bandpass';f.Q.value=.7;f.frequency.value=650;env(.35,1.3,.6,.1)}else if(k==='crk'){f.type='highpass';f.frequency.value=1600+Math.random()*2600;env(.002,.004,.02+Math.random()*.06,.12+Math.random()*.25)}
 else if(k==='buzz'){f.type='bandpass';f.frequency.value=1700;f.Q.value=1.5;env(.005,.09,.05,.06)}}catch(e){}}
function beep(fq,du){if(!sound||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),c=AC.currentTime;o.type='square';o.frequency.value=fq;g.gain.setValueAtTime(.0001,c);g.gain.exponentialRampToValueAtTime(.07,c+.01);g.gain.exponentialRampToValueAtTime(.0001,c+du);o.connect(g);g.connect(MG);o.start(c);o.stop(c+du+.05)}catch(e){}}

/* ---------- input ---------- */
const keys={};let mx=0,my=0;
const KM={KeyQ:'q',KeyE:'e',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'};
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;const k=KM[e.code];if(k){keys[k]=1;e.preventDefault()}});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)keys[k]=0});
/* klaxon (H) : deux tons, comme un vrai klaxon de moto */
let hornT=0;function horn(){const n=performance.now();if(n-hornT<350||!sound||!AC)return;hornT=n;hornNear();try{const c=AC.currentTime,f=AC.createBiquadFilter(),g=AC.createGain();f.type='bandpass';f.frequency.value=900;f.Q.value=.8;f.connect(g);g.connect(MG);for(const fq of[415,494]){const o=AC.createOscillator();o.type='square';o.frequency.value=fq;o.connect(f);o.start(c);o.stop(c+.5)}g.gain.setValueAtTime(.0001,c);g.gain.exponentialRampToValueAtTime(.22,c+.015);g.gain.setValueAtTime(.22,c+.36);g.gain.exponentialRampToValueAtTime(.0001,c+.46)}catch(e){}}
addEventListener('keydown',e=>{if(e.code==='KeyH'&&!e.repeat&&!(e.target.closest&&e.target.closest('input,textarea')))horn()});
/* les vaches répondent au klaxon */
let mooT=0;function moo(){if(!sound||!AC)return;try{const c=AC.currentTime+.35,o=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),f2=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o2.type='sawtooth';
 o.frequency.setValueAtTime(128,c);o.frequency.linearRampToValueAtTime(150,c+.35);o.frequency.linearRampToValueAtTime(96,c+1.4);o2.frequency.setValueAtTime(129.5,c);o2.frequency.linearRampToValueAtTime(151,c+.35);o2.frequency.linearRampToValueAtTime(97,c+1.4);
 f.type='bandpass';f.frequency.setValueAtTime(420,c);f.frequency.linearRampToValueAtTime(820,c+.5);f.frequency.linearRampToValueAtTime(380,c+1.4);f.Q.value=3;f2.type='lowpass';f2.frequency.value=1600;
 o.connect(f);o2.connect(f);f.connect(f2);f2.connect(g);g.connect(MG);g.gain.setValueAtTime(.0001,c);g.gain.exponentialRampToValueAtTime(.5,c+.18);g.gain.setValueAtTime(.5,c+1.05);g.gain.exponentialRampToValueAtTime(.0001,c+1.5);o.start(c);o2.start(c);o.stop(c+1.6);o2.stop(c+1.6)}catch(e){}}
function hornNear(){const n=performance.now();if(!started||n-mooT<4000)return;const dc=Math.abs(s/L-DU.cow)*L,dh=Math.abs(s/L-DU.cham)*L;
 if(dc<90){mooT=n;moo();ach('cow');toast(['<b>Meuuuh.</b> Les vaches te saluent.','<b>Meuuuh !</b> Elles n\'aiment pas trop le bruit.','<b>Meuh…</b> Elles ont l\'habitude des motards.'][Math.random()*3|0],3)}
 else if(dh<90){mooT=n;toast('<b>Les chamois</b> lèvent la tête, puis retournent brouter.',3)}}
/* appel de phares (L) */
let hbT=-9;addEventListener('keydown',e=>{if(e.code==='KeyL'&&!e.repeat&&!(e.target.closest&&e.target.closest('input,textarea'))){hbT=performance.now()/1000;ach('beam')}});
const hbK=t=>{const d=t-hbT;return d<0||d>.75?0:(d<.22||(d>.4&&d<.62)?1:0)};
/* mode photo (P) : enregistre l'image 3D telle quelle, sans l'interface */
let phT=0;function photo(){const n=performance.now();if(n-phT<800||!started)return;phT=n;try{render();R.domElement.toBlob(b=>{if(!b)return;const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='loan-thomas-moto-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.jpg';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)},'image/jpeg',.92)}catch(e){return}
 sfx('crk',1.6);ach('photo');const f=document.createElement('div');f.className='phf';f.setAttribute('aria-hidden','true');document.body.appendChild(f);setTimeout(()=>f.remove(),600)}
addEventListener('keydown',e=>{if(e.code==='KeyP'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!(e.target.closest&&e.target.closest('input,textarea')))photo()});
/* manette (API Gamepad) : stick gauche / gâchettes = vitesse, stick gauche = file, stick droit = caméra, A = klaxon, Y = vue */
const GP={k:{},b:[],on:false};addEventListener('gamepadconnected',()=>{GP.on=true});
function pollGP(){if(!GP.on||!navigator.getGamepads)return;const p=[...navigator.getGamepads()].find(x=>x&&x.connected);if(!p)return;const a=p.axes,B=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.3)),dz=v=>Math.abs(v||0)>.35?v:0;
 const w={u:B(7)||B(12)||dz(a[1])<0,d:B(6)||B(13)||dz(a[1])>0,l:B(14)||dz(a[0])<0,r:B(15)||dz(a[0])>0,q:dz(a[2])<0,e:dz(a[2])>0};let act=false;
 for(const k in w){if(w[k]){keys[k]=1;GP.k[k]=1;act=true}else if(GP.k[k]){keys[k]=0;GP.k[k]=0}}
 const pr=[B(0),B(3),B(2)];if(pr[0]&&!GP.b[0])horn();if(pr[2]&&!GP.b[2])hbT=performance.now()/1000;if(pr[1]&&!GP.b[1]&&typeof setView==='function')setView((VIEW+1)%3);if(pr[0]||pr[1])act=true;GP.b=pr;if(act){LACT=performance.now();ach('pad')}}
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
const ray=new T.Raycaster(),pv2=new T.Vector2(),tlLi=[...document.querySelectorAll('#p-parcours .tl li')],bat=$('#p-bat');
const ACT=[];function pickA(e){if(PRD.on||!ACT.length)return null;pv2.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(pv2,cam);const h=ray.intersectObjects(ACT,true)[0];if(!h||h.distance>220)return null;let o=h.object;while(o&&!o.userData.onPick)o=o.parent;return o}
function pickB(e){pv2.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(pv2,cam);if(PRD.on){const h=ray.intersectObjects(PRD.pick||[],false)[0];return h&&h.distance<120?h.object.userData.s:-1}const h=ray.intersectObjects(PICK,false)[0];return h&&h.distance<260?h.object.userData.b:-1}
function openBat(bi){const b=CAMPUS[bi];batOpen=bi;$('#bt-y').textContent=b.y+' · '+b.c;$('#bt-t').textContent=b.t;$('#bt-d').textContent=b.d;bat.classList.remove('on');void bat.offsetWidth;bat.classList.add('on')}
function closeBat(){batOpen=-1;bat.classList.remove('on')}
/* visites : entrer dans les bâtiments, monter en ballon (modules visite/*, chargés à la demande). Pendant une visite, VIS.f remplace la boucle et la vallée n'est plus dessinée. */
const VIS={f:null};let visP=null;
const visit=()=>visP||(visP=import('./visite/index.js').then(m=>m.default({T,R,S,cam,PI,V,QL,MOB,RM,ANI,VIS,$,W,SP,SD,N,L,TX,BAL,PROJ,PRJ,pmrem,mergeGeometries,RoundedBoxGeometry,finM,brightM,WU,render,bike,poseBike(p,a){bike.position.copy(p);bike.rotation.set(0,a,0);lean.rotation.z=0;lean.position.set(0,0,0);pitch.rotation.x=0;ub.visible=true;ub.rotation.set(.3,0,0);hg.rotation.set(-.05,-.35,0);arms();head.intensity=0;tail.intensity=0},toast,sfx,beep,ach,enterPR,
 sky:()=>skyMat.uniforms.d0.value,scene:P=>{PRS=P},toRT:()=>R.setRenderTarget(rtM),keep:t=>t===skyMat.uniforms.d0.value,shots:k=>PMAN?Promise.resolve(PMAN[k]||[]):fetch('assets/proj/manifest.json').then(r=>r.json()).then(m=>(PMAN=PMAN||m)[k]||[]),
 begin(){VOF=VOFa=0;cam.clearViewOffset();closeBat();if(hovB>=0)hovB=-1;for(const k in keys)keys[k]=0;if(eng&&AC)eng.g.gain.setTargetAtTime(0,AC.currentTime,.25)},
 end(u){for(const k in keys)keys[k]=0;LACT=performance.now();if(u!=null)window.__to(u);else window.__snap=1},
 outdoor(t,l){WU.value=RM?0:t+Math.sin(t*.31)*1.3;FOGU.uCl.value.x=t;cam.getWorldDirection(v2);GF.uC.value.set(cam.position.x+v2.x*GT*.3,cam.position.z+v2.z*GT*.3);sky.position.copy(cam.position);const f=_shF||(_shF=new T.Vector3());f.set(v2.x,0,v2.z).normalize().multiplyScalar(SHX*.55).add(cam.position);if(l)f.y=l.y;sunL.position.copy(f).addScaledVector(sunV,90);sunL.target.position.copy(f);finM.uniforms.time.value=t;finM.uniforms.grK.value=finM.uniforms.flK.value=finM.uniforms.spd.value=0},
 contact(m){window.__iaContact?window.__iaContact(m):goF(1)},fail(o){if(o.bi!=null)openBat(o.bi);else if(o.bal!=null&&window.__ia)window.__ia.card('b',o.bal);else if(o.k!=null&&window.__ia)window.__ia.card('p',o.k)}})).catch(e=>{visP=null;throw e}));
/* porte d'entrée de chaque bâtiment (repère du bâtiment) : la caméra marche jusque-là */
const DOORX=[0,0,2.2,0],VKEY=['college','lycee','iveco','irup'];
function enterBat(bi){const b=CAMPUS[bi];if(!started||PRD.on||VIS.f||cine>=0)return;b.g.updateMatrixWorld();const at=(z,y)=>b.g.localToWorld(V(DOORX[bi],y,b.dp/2+z));visit().then(v=>v.enter(VKEY[bi],{bi,door:{p:at(2.1,1.75),l:at(-5,1.6),arc:.6}})).catch(e=>{console.warn('visite',e);openBat(bi)})}
/* fichiers des visites, demandés en douce quand la moto approche : [de, à, pages, matières, meubles] */
const PREV=prefetcher([[.045,.2,['index','kit','college'],['herringbone_parquet','painted_plaster_wall'],['SchoolChair_01','SchoolDesk_01','metal_office_desk','wall_clock','wooden_bookshelf_worn']],
 [.06,.2,['lycee','irup'],['laminate_floor_02'],[]],[.075,.2,['iveco'],['concrete_floor_02'],['industrial_pastic_container','industrial_storage_cart','metal_tool_chest','utility_box_01']],
 [.17,.32,['index','kit','nacelle'],['hessian_230'],[]],[.76,.92,['index','kit','stand'],['concrete_floor_02','painted_plaster_wall'],['industrial_storage_cart','metal_tool_chest','old_tyre']]]);
window.__visit=visit;window.__enterBat=enterBat;
$('#bt-x').onclick=closeBat;
const uiHit=e=>e.target.closest&&e.target.closest('.panel,button,a,input,textarea,.map,#start,#pr,#lb');
let hovT=0;addEventListener('pointermove',e=>{const n=performance.now();if(VIS.f||n-hovT<90||!started||uiHit(e))return;hovT=n;const ao=pickA(e);if(ao!==hovA){if(hovA&&hovA.userData.onHover)hovA.userData.onHover(hovA,false);hovA=ao;if(ao&&ao.userData.onHover)ao.userData.onHover(ao,true)}const b=ao?0:pickB(e);if(b!==hovB||ao){hovB=b;document.body.style.cursor=(b>=0||ao)?'pointer':''}});let hovA=null;
addEventListener('pointerdown',e=>{if(VIS.f||!started||uiHit(e)||e.button>0)return;drag={x:e.clientX};dragMv=0});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;drag.x=e.clientX;dragMv+=Math.abs(dx);yawT=Math.max(-1.35,Math.min(1.35,yawT-dx*.0055))});
for(const ev of['pointerup','pointercancel','blur'])addEventListener(ev,()=>{drag=null});
addEventListener('click',e=>{if(VIS.f||!started||uiHit(e)||dragMv>8||!lbE.hidden)return;const ao=pickA(e);if(ao){ao.userData.onPick(ao,e);return}const b=pickB(e);if(b>=0)PRD.on?openLB(b):enterBat(b)});
addEventListener('resize',()=>{if(VIS.f)R.shadowMap.needsUpdate=true;R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();makeRT()});
{const f=$('#cf'),st=$('#cf-s');f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),n=String(d.get('n')||'').trim(),em=String(d.get('e')||'').trim(),m=String(d.get('m')||'').trim();
 if(!n||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)||!m){st.textContent='Remplis ton nom, un e-mail valide et ton message.';return}
 const to=f.dataset.to;if(!to){st.textContent='Le formulaire sera actif très bientôt.';return}
 location.href='mailto:'+to+'?subject='+encodeURIComponent('Contact portfolio : '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+' <'+em+'>');st.textContent='Ton logiciel de messagerie s\'ouvre avec le message prêt. Sinon, copie mon adresse ci-dessous.'}
 $('#cf-cp').onclick=()=>{const to=f.dataset.to;(navigator.clipboard?navigator.clipboard.writeText(to):Promise.reject()).then(()=>{st.textContent='Adresse copiée : '+to},()=>{st.textContent='Mon adresse : '+to})}}
{const NW=matchMedia('(max-width:700px)');document.addEventListener('click',e=>{if(!NW.matches)return;const p=e.target.closest('.panel.sec');if(!p)return;if(e.target.closest('a,button,input,textarea,select,label,.tl li')&&!e.target.closest('h2'))return;if(p.classList.contains('open')&&!e.target.closest('h2'))return;p.classList.toggle('open');p.scrollTop=0})}
$('#pj-a').onclick=()=>enterPR(curPj);$('#pj-ib').onclick=()=>enterPR(curPj);
$('#again').onclick=()=>scrollTo({top:0,behavior:RM?'auto':'smooth'});

/* ---------- aller directement à… ---------- */
{const gb=$('#goto-b'),gp=$('#goto'),gl=$('#goto-l');let h='';const it=(f,t)=>`<button type="button" data-f="${f}">${t}</button>`;
 h+='<div class="h">Sections</div>'+SECS.map(s=>it(s.id==='intro'?0:s.a+.006,s.n)).join('');
 h+='<div class="h">Études et entreprise</div>'+CAMPUS.map(b=>it(b.u-.015,b.t)).join('');
 h+='<div class="h">Projets</div>'+PROJ.map((p,j)=>it(PF[j]-.02,p[0])).join('');
 const QN=['Basse','Moyenne','Haute'];h+='<div class="h">Qualité graphique</div><div class="qsel" role="group" aria-label="Qualité graphique">'+[['a','Auto ('+QN[QL].toLowerCase()+')'],['2','Haute'],['1','Moyenne'],['0','Basse']].map(([k,t])=>`<button type="button" data-q="${k}" aria-pressed="${QAUTO?k==='a':k===String(QL)}">${t}</button>`).join('')+'</div>';
 if(matchMedia('(pointer:fine)').matches){const K=(k,t)=>`<li><span>${k.split(' ').map(x=>`<kbd>${x}</kbd>`).join(' ')}</span>${t}</li>`;h+='<div class="h">Clavier</div><ul class="kb">'+K('↑ ↓','avancer, reculer')+K('← →','changer de file')+K('Q E','tourner la caméra')+K('C','changer de vue')+K('H','klaxon')+K('P','photo de la scène')+K('L','appel de phares')+K('?','ouvrir ce menu')+K('Échap','fermer')+'</ul>'}
 h+='<div class="h achh">Succès</div><ul class="achl"></ul>';h+='<div class="h rah" hidden>Album des flashs</div><div class="ralb" hidden></div>';
 gl.innerHTML=h;ralbInit();achList();const tog=o=>{gp.hidden=!o;gb.setAttribute('aria-expanded',o)};addEventListener('keydown',e=>{if(e.key!=='?'||(e.target.closest&&e.target.closest('input,textarea'))||PRD.on)return;e.preventDefault();tog(gp.hidden);if(!gp.hidden){const f=gl.querySelector('button');f&&f.focus()}});
 gl.addEventListener('click',e=>{const q=e.target.closest('[data-q]');if(!q)return;e.stopPropagation();try{if(q.dataset.q==='a')localStorage.removeItem('lt-q');else localStorage.setItem('lt-q',q.dataset.q)}catch(_){}location.reload()},true);
 gb.onclick=()=>tog(gp.hidden);gl.onclick=e=>{const b=e.target.closest('button');if(!b)return;const f=+b.dataset.f;f?goF(f):scrollTo({top:0,behavior:RM?'auto':'smooth'});tog(false)};
 addEventListener('keydown',e=>{if(e.key==='Escape')tog(false)});addEventListener('pointerdown',e=>{if(!gp.hidden&&!e.target.closest('#goto,#goto-b'))tog(false)})}
/* ---------- mini-carte ---------- */
const MM=(()=>{const c=$('#mm'),x=c.getContext('2d'),Z=c.width,bs=document.createElement('canvas');bs.width=bs.height=Z;const b=bs.getContext('2d');
 let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;SP.forEach(p=>{a0=Math.min(a0,p.x);a1=Math.max(a1,p.x);b0=Math.min(b0,p.z);b1=Math.max(b1,p.z)});
 const sc=Z*.8/Math.max(a1-a0,b1-b0),cx=(a0+a1)/2,cz=(b0+b1)/2,mp=p=>[Z/2-(p.x-cx)*sc,Z/2+(p.z-cz)*sc];
 const path=(i0,i1)=>{b.beginPath();for(let i=i0;i<=i1;i+=3){const [u,v]=mp(SP[i]);i===i0?b.moveTo(u,v):b.lineTo(u,v)}};
 b.lineCap=b.lineJoin='round';path(0,N);b.strokeStyle='rgba(0,0,0,.45)';b.lineWidth=11;b.stroke();b.strokeStyle='rgba(255,255,255,.55)';b.lineWidth=5;b.stroke();
 const col={parcours:'#f2ede2',comp:'#f0a323',projets:'#ff3b1f',services:'#5fd0c4',contact:'#c6ff3d'};
 SECS.forEach(s=>{if(!col[s.id])return;path(at(s.a),at(s.id==='projets'?P1+.02:Math.min(1,s.b)));b.strokeStyle=col[s.id];b.lineWidth=5;b.stroke()});
 const dot=(f,r,cl)=>{const [u,v]=mp(SP[at(f)]);b.beginPath();b.arc(u,v,r,0,7);b.fillStyle=cl;b.fill()};
 PF.forEach(f=>dot(f,3.4,'#fff'));CAMPUS.forEach(k=>dot(k.u,4,'#f2ede2'));dot(0,6,'#c6ff3d');dot(1,6,'#ff3b1f');
 c.addEventListener('click',e=>{const r=c.getBoundingClientRect(),u=(e.clientX-r.left)/r.width*Z,v=(e.clientY-r.top)/r.height*Z;let bi=0,bd=1e9;for(let i=0;i<=N;i+=2){const [a,q]=mp(SP[i]),d=(a-u)**2+(q-v)**2;if(d<bd){bd=d;bi=i}}goF(bi/N)});
 let lt=0;return(t,f,hd)=>{if(t-lt<.1)return;lt=t;x.clearRect(0,0,Z,Z);x.drawImage(bs,0,0);const i=at(f),[u,v]=mp(SP[i]),tg=TG[i],ang=Math.atan2(tg.z*sc,-tg.x*sc)+(hd>PI/2?PI:0);
  x.save();x.translate(u,v);x.rotate(ang);x.beginPath();x.moveTo(13,0);x.lineTo(-8,-8);x.lineTo(-4,0);x.lineTo(-8,8);x.closePath();x.fillStyle='#ff3b1f';x.strokeStyle='#fff';x.lineWidth=2.5;x.fill();x.stroke();x.restore()}})();

/* ---------- « Voir le projet » : une balade dans l'univers de chaque projet ---------- */
const PRJ=[
 {k:'ktube',n:2,top:0x05050a,bot:0x3a0a16,fog:0x14060c,fn:60,ff:420,gr:['#0d0b10','#e3192f',1],road:0x16141a,line:0xff2a3c,sun:0xff8a9a,si:.5,hi:.25,night:1,props:'ktube'},
 {k:'osteo',n:3,top:0xc9b8a3,bot:0xf6efe6,fog:0xd6c8b2,fn:150,ff:950,gr:['#bfae8f','#a89472',2],road:0x6f6a62,line:0xffffff,sun:0xfff1dc,si:2.1,hi:.5,props:'zen'},
 {k:'syncup',n:3,top:0x7c5cf0,bot:0xf3efff,fog:0xd6cdfa,fn:150,ff:950,gr:['#cfc4f5','#8b6cf0',3],road:0x3d3566,line:0xd946ef,sun:0xffffff,si:2.4,hi:.6,props:'syncup'},
 {k:'kitar',n:0,top:0x2a1240,bot:0xff9a3c,fog:0xc96d44,fn:120,ff:800,gr:['#6b3e1f','#4a2a14',4],road:0x2b1a12,line:0xf2d08a,sun:0xffb070,si:2.2,hi:.4,props:'kitar'},
 {k:'wonders',n:1,top:0x1b1033,bot:0xe8964a,fog:0xc08250,fn:130,ff:900,gr:['#d9a35f','#c48d4c',5],road:0x5a4632,line:0xffe2a8,sun:0xffb36b,si:2.4,hi:.35,props:'wonders'},
 {k:'gestimmo',n:4,top:0x4f8fd8,bot:0xdfeaf5,fog:0xbccbdb,fn:160,ff:1000,gr:['#8d9096','#7b7e84',6],road:0x2c2e33,line:0xffffff,sun:0xfff4e0,si:2.8,hi:.45,props:'city'},
 {k:'cloud',n:3,top:0x1d4ed8,bot:0xdbeafe,fog:0xc9dcfa,fn:150,ff:950,gr:['#f4f8ff','#dbe7ff',7],road:0x334155,line:0x60a5fa,sun:0xffffff,si:2.6,hi:.7,props:'cloud'},
 {k:'plantes',n:2,top:0x9bd08a,bot:0xf3f7da,fog:0xcfdcb2,fn:130,ff:900,gr:['#5b7a3a','#4a6630',8],road:0x5b4a3a,line:0xf5e6c4,sun:0xfff0d0,si:2.5,hi:.5,props:'plants'},
 {k:'jeux',n:4,top:0x060312,bot:0x2c0a4a,fog:0x12061f,fn:60,ff:460,gr:['#05030a','#22d3ee',9],road:0x0b0912,line:0xff2bd6,sun:0x9b7bff,si:.5,hi:.2,night:1,props:'arcade'},
 {k:'bbow',n:3,top:0x07070d,bot:0x3b1d5c,fog:0x1a0f2a,fn:60,ff:460,gr:['#17161c','#f97316',10],road:0x1c1b22,line:0xf97316,sun:0xc4a1ff,si:.7,hi:.25,night:1,props:'gym'},
 {k:'gestuti',n:4,top:0x2563eb,bot:0xe8f0ff,fog:0xc4d3ec,fn:150,ff:950,gr:['#b9c2cf','#97a3b6',11],road:0x334155,line:0x93c5fd,sun:0xffffff,si:2.6,hi:.6,props:'users'},
 {k:'compte',n:2,top:0x0b3d2c,bot:0xb9f2cf,fog:0x8fcaa6,fn:130,ff:900,gr:['#1f5c43','#174a35',12],road:0x1d2622,line:0xfacc15,sun:0xfff3c4,si:2.4,hi:.45,props:'money'},
 {k:'echecs',n:4,top:0x3b4252,bot:0xc9ced8,fog:0x8d95a3,fn:150,ff:950,gr:['#d8d4cc','#1d1d22',13],road:0x3a3a40,line:0xf2efe8,sun:0xfff4e6,si:2.5,hi:.45,props:'chess'}];
const PRD={on:false,j:-1,u:0,v:24,lane:1.6,lean:0,curve:null,L:1,yaw:0};let PRS=null;
const prE=$('#pr'),fadeE=$('#fade');
function groundTex(a,b,kind){return tex(512,512,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.strokeStyle=b;x.fillStyle=b;let r=kind*97+3;const rr=()=>(r=(r*16807)%2147483647)/2147483647;
 if(kind===1||kind===9){x.lineWidth=2;x.globalAlpha=.7;for(let i=0;i<=w;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}}
 else if(kind===13){for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)x.fillRect(i*64,j*64,64,64)}
 else if(kind===3){x.lineWidth=2;x.globalAlpha=.5;for(let i=0;i<=w;i+=128){x.strokeRect(i+4,4,120,120)}for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.strokeRect(i*128+6,j*128+6,116,116);x.font='600 22px Saira';x.fillText(String(1+((i+j*4)*7)%30),i*128+14,j*128+32)}}
 else if(kind===2){x.globalAlpha=.35;x.lineWidth=3;for(let i=0;i<h;i+=14){x.beginPath();for(let k=0;k<=w;k+=16)x.lineTo(k,i+Math.sin(k*.05+i)*3);x.stroke()}}
 else if(kind===4){x.globalAlpha=.4;for(let i=0;i<h;i+=32){x.fillRect(0,i,w,2);for(let k=0;k<6;k++){x.fillRect(rr()*w,i+4,rr()*120,1)}}}
 else if(kind===6||kind===11){x.globalAlpha=.25;x.lineWidth=2;for(let i=0;i<=w;i+=128){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}}
 else{x.globalAlpha=.35;for(let i=0;i<1400;i++){x.fillRect(rr()*w,rr()*h,1+rr()*3,1+rr()*3)}}})}
/* ---- realism helpers (shared, built once; never disposed) ---- */
const PRT={};
function prNoise(n,oct,sd){const h=new Float32Array(n*n);let s=sd,amp=1,tot=0;const rs=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let o=0;o<oct;o++){const g=4<<o,gv=new Float32Array(g*g);for(let i=0;i<g*g;i++)gv[i]=rs();
  for(let y=0;y<n;y++){const fy=y/n*g,y0=Math.floor(fy),ty=fy-y0,sy=ty*ty*(3-2*ty);for(let x=0;x<n;x++){const fx=x/n*g,x0=Math.floor(fx),tx=fx-x0,sx=tx*tx*(3-2*tx);
   const a=gv[y0*g+x0],b=gv[y0*g+(x0+1)%g],c=gv[((y0+1)%g)*g+x0],d=gv[((y0+1)%g)*g+(x0+1)%g];h[y*n+x]+=amp*((a+(b-a)*sx)*(1-sy)+(c+(d-c)*sx)*sy)}}
  tot+=amp;amp*=.55}
 for(let i=0;i<h.length;i++)h[i]/=tot;return h}
function prShared(){if(PRT.gN)return PRT;const n=256,h=prNoise(n,5,7),h2=prNoise(n,3,19),h3=prNoise(n,4,31);
 const mk=(fn,srgb)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n);fn(im.data);x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 PRT.gN=mk(d=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=(h[y*n+(x+1)%n]-h[y*n+(x+n-1)%n])*16,dy=(h[((y+n-1)%n)*n+x]-h[((y+1)%n)*n+x])*16,l=Math.hypot(dx,dy,1),o=(y*n+x)*4;d[o]=(-dx/l*.5+.5)*255;d[o+1]=(-dy/l*.5+.5)*255;d[o+2]=(1/l*.5+.5)*255;d[o+3]=255}});
 PRT.gR=mk(d=>{for(let i=0;i<n*n;i++){const v=185+70*h2[i],o=i*4;d[o]=d[o+1]=d[o+2]=v;d[o+3]=255}});
 PRT.sR=mk(d=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,v=150+105*h3[i]+((x*7+y*13)%11)*1.5,o=i*4;d[o]=d[o+1]=d[o+2]=Math.min(255,v);d[o+3]=255}});
 PRT.cn=mk(d=>{for(let i=0;i<n*n;i++){const v=168+70*(h[i]-.5)+40*(h3[i]-.5)+(((i*2654435761)>>>0)%100)*.15,o=i*4;d[o]=v;d[o+1]=v*.99;d[o+2]=v*.96;d[o+3]=255}},1);
 PRT.gN.repeat.set(560,560);PRT.gR.repeat.set(560,560);PRT.cn.repeat.set(1,1);
 const mk2=(w,hh,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=hh;fn(c.getContext('2d'),w,hh);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;return t};
 PRT.blob=mk2(128,128,(x,w,hh)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.5,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,hh)});PRT.blob.colorSpace=T.SRGBColorSpace;
 PRT.shd=mk2(256,4,(x,w,hh)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#fff');g.addColorStop(.35,'#d8d8d8');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,w,hh)});PRT.shd.wrapS=T.ClampToEdgeWrapping;
 PRT.trk=mk2(128,256,(x,w,hh)=>{x.fillStyle='#000';x.fillRect(0,0,w,hh);let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(const cx of[.3,.7]){const g=x.createLinearGradient((cx-.13)*w,0,(cx+.13)*w,0);g.addColorStop(0,'#000');g.addColorStop(.5,'#fff');g.addColorStop(1,'#000');x.fillStyle=g;x.globalAlpha=1;x.fillRect((cx-.13)*w,0,.26*w,hh)}
  x.globalCompositeOperation='destination-out';for(let i=0;i<500;i++){x.fillStyle='rgba(0,0,0,'+(.2+r()*.5)+')';x.fillRect(r()*w,r()*hh,1+r()*3,2+r()*14)}});PRT.trk.colorSpace=T.SRGBColorSpace;
 return PRT}
/* worn paint: white strip texture with streaky holes (alpha-tested) */
function prWorn(w,h,half,sd){return tex(w,h,(x,W2,H2)=>{x.clearRect(0,0,W2,H2);x.fillStyle='#fff';x.fillRect(0,0,W2,half?H2*.5:H2);let s=sd;const r=()=>(s=(s*16807)%2147483647)/2147483647;x.globalCompositeOperation='destination-out';
 for(let i=0;i<260;i++){x.fillStyle='rgba(0,0,0,'+(.35+r()*.65)+')';const ww=1+r()*(W2*.4),hh=2+r()*(H2*.05);x.fillRect(r()*W2,r()*H2,ww,hh)}
 for(let i=0;i<5;i++){x.fillStyle='rgba(0,0,0,.9)';x.fillRect(0,r()*H2,W2,3+r()*10)}})}
/* profile sweep along the loop: prof=[[offset,y],..]; u=profile length/us, v=distance/vs */
function prSweep(SPp,SDp,NP,prof,us,vs){const pos=[],uv=[],idx=[],m=prof.length,cl=[0];let d=0;for(let k=1;k<m;k++)cl.push(cl[k-1]+Math.hypot(prof[k][0]-prof[k-1][0],prof[k][1]-prof[k-1][1]));
 for(let i=0;i<=NP;i++){const k=i%NP;if(i)d+=SPp[k].distanceTo(SPp[i-1]);const p=SPp[k],s=SDp[k];for(let q=0;q<m;q++){pos.push(p.x+s.x*prof[q][0],prof[q][1],p.z+s.z*prof[q][0]);uv.push(cl[q]/us,d/vs)}
  if(i<NP)for(let q=0;q<m-1;q++){const a=i*m+q,b=a+1,c=a+m,e=c+1;idx.push(a,b,c,b,e,c)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
/* world-space macro variation (+ anti-tiling second sample) injected into the map fragment */
function prMacro(m,amt,anti,key){m.onBeforeCompile=sh=>{
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vGW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvGW=(modelMatrix*vec4(transformed,1.)).xyz;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vGW;float mh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float mn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mh(i),mh(i+vec2(1.,0.)),f.x),mix(mh(i+vec2(0.,1.)),mh(i+vec2(1.,1.)),f.x),f.y);}`).replace('#include <map_fragment>',`
#ifdef USE_MAP
 float n1=mn(vGW.xz*.011),n2=mn(vGW.xz*.05+7.3),n3=mn(vGW.xz*.4);
 vec4 s1=texture2D(map,vMapUv);${anti?'vec4 s2=texture2D(map,vec2(vMapUv.y*1.37+.31,-vMapUv.x*1.37+.17));s1=mix(s1,s2,smoothstep(.35,.65,n1));':''}
 s1.rgb*=${(1-amt).toFixed(3)}+${(amt*2).toFixed(3)}*(n1*.5+n2*.35+n3*.15);
 diffuseColor*=s1;
#endif`)};m.customProgramCacheKey=()=>'prm'+key}
function buildPR(j){const th=Object.assign({},PRJ[j],(PRD.mod&&PRD.mod.theme)||{}),P=new T.Scene(),pj=PROJ[j];PRD.th=th;const D=prShared();
 P.background=null;
 // exponential height fog (same shader path as the main ride); keep near/far for env modules that read them
 P.fog=new T.FogExp2(th.fog,Math.min(.004,Math.max(.0012,2.1/th.ff)));P.fog.near=th.fn;P.fog.far=th.ff;PRD.fogK=th.night?.0036:.0028;
 {const sc=new T.Color(th.sun);const low=!th.night&&sc.r>sc.b*1.25;PRD.sv=low?V(72,26,36):th.night?V(40,70,25):V(55,48,30)}
 // themed image-based light: sky gradient + sun lobe + ground bounce, prefiltered once
 {const es=new T.Scene(),em=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color(th.top)},b:{value:new T.Color(th.bot)},g:{value:new T.Color(th.gr[0]).multiplyScalar(.55)},sc:{value:new T.Color(th.sun)},sd:{value:PRD.sv.clone().normalize()},k:{value:th.night?.5:1}},
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 a,b,g,sc,sd;uniform float k;varying vec3 vP;void main(){vec3 d=normalize(vP);vec3 c=mix(b,a,smoothstep(-.05,.7,d.y));c=mix(c,g,smoothstep(.0,-.25,d.y));c+=sc*pow(max(dot(d,sd),0.),24.)*1.6;gl_FragColor=vec4(c*k,1.);}'}),eg=new T.SphereGeometry(10,32,16);
  es.add(new T.Mesh(eg,em));const rt=pmrem.fromScene(es,0);P.environment=rt.texture;P.userData.envRT=rt;eg.dispose();em.dispose()}
 // sky dome
 const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color(th.top)},b:{value:new T.Color(th.bot)},night:{value:th.night?1:0},sd:{value:PRD.sv.clone().normalize()},sc:{value:new T.Color(th.sun)}},
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 a,b,sd,sc;uniform float night;varying vec3 vP;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,45.1)))*43758.5);}void main(){vec3 d=normalize(vP);float k=smoothstep(-.05,.6,d.y);vec3 c=mix(b,a,k);float sg=max(dot(d,sd),0.);c+=sc*(pow(sg,900.)*3.+pow(sg,40.)*.22+pow(sg,5.)*.06)*(night>.5?.15:1.);if(night>.5){vec3 q=floor(d*300.);float s=step(.997,h(q));c+=s*vec3(1.2)*k;}gl_FragColor=vec4(c*(night>.5?1.15:.95),1.);}'});
 const sky=new T.Mesh(new T.SphereGeometry(1500,32,16),skyM);sky.renderOrder=-1;P.add(sky);PRD.sky=sky;
 const hemi=new T.HemisphereLight(th.top,th.bot,th.hi*(th.night?2:1.3));P.add(hemi);const sun=new T.DirectionalLight(th.sun,th.si);sun.castShadow=true;sun.shadow.mapSize.set(MOB?1024:2048,MOB?1024:2048);Object.assign(sun.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:220});sunL.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.0003;sun.shadow.normalBias=.04;sun.shadow.radius=2.5;P.add(sun,sun.target);PRD.sun=sun;
 // closed loop road
 let sd=j*13+5;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;const pts=[];for(let i=0;i<12;i++){const a=i/12*PI*2,r=150+rr()*70;pts.push(V(Math.cos(a)*r,0,Math.sin(a)*r))}
 const cv=new T.CatmullRomCurve3(pts,true,'catmullrom',.5),NP=600,SPp=cv.getSpacedPoints(NP),TGp=SPp.map((_,i)=>cv.getTangentAt(i/NP)),SDp=TGp.map(t=>new T.Vector3().crossVectors(t,UP).normalize());PRD.curve=cv;PRD.L=cv.getLength();PRD.SP=SPp;PRD.SD=SDp;
 const rib=(a,b,y,vs=10)=>prSweep(SPp,SDp,NP,[[a,y],[b,y]],b-a,vs);
 // asphalt: shared photo set (colour/normal/roughness), tinted by theme, with patchy macro variation
 const rc=new T.Color(th.road),rl=Math.max(rc.r,rc.g,rc.b,.001),rt=rc.clone().multiplyScalar(1/rl).lerp(new T.Color(1,1,1),.55).multiplyScalar(Math.min(1.05,.34+Math.sqrt(rl)*1.5));
 const rm=new T.MeshStandardMaterial({color:rt,roughness:1,metalness:0,map:TX.asph,normalMap:TX.asphN,roughnessMap:TX.asphR,normalScale:new T.Vector2(.9,.9),envMapIntensity:th.night?.9:.6});prMacro(rm,.14,false,'r');
 const road=new T.Mesh(rib(-W,W,.05,2*W/2),rm);road.receiveShadow=true;P.add(road);
 // tyre tracks (dark polish) on both lanes
 {const tm=new T.MeshBasicMaterial({color:0x000000,alphaMap:D.trk,transparent:true,opacity:th.night?.4:.3,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const tg=mergeGeometries([prSweep(SPp,SDp,NP,[[-W*.62-1.3,.058],[-W*.62+1.3,.058]],2.6,12),prSweep(SPp,SDp,NP,[[W*.62-1.3,.058],[W*.62+1.3,.058]],2.6,12)]);P.add(new T.Mesh(tg,tm))}
 // worn markings tinted with the theme line colour
 const wE=prWorn(64,512,false,11+j),wD=prWorn(64,256,true,41+j);wE.wrapT=wD.wrapT=T.RepeatWrapping;const lk={color:th.line,roughness:.62,metalness:0,alphaTest:.42,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:th.line,emissiveIntensity:th.night?.9:0,envMapIntensity:.5};
 const lm=new T.MeshStandardMaterial(Object.assign({map:wE},lk));for(const a of[-W+.3,W-.45]){const m=new T.Mesh(rib(a,a+.15,.065,5),lm);m.receiveShadow=true;P.add(m)}
 {const dm=new T.MeshStandardMaterial(Object.assign({map:wD},lk));const m=new T.Mesh(rib(-.08,.08,.065,10),dm);m.receiveShadow=true;P.add(m)}
 // kerbs (concrete) + gravel shoulders fading into the ground
 {const cc=new T.Color(th.night?.5:.92,th.night?.5:.92,th.night?.55:.9).multiplyScalar(th.night?.5:1);
  const kg=mergeGeometries([prSweep(SPp,SDp,NP,[[W,.05],[W,.15],[W+.26,.15],[W+.33,.1],[W+.36,.03]],1.6,2),prSweep(SPp,SDp,NP,[[-W-.36,.03],[-W-.33,.1],[-W-.26,.15],[-W,.15],[-W,.05]],1.6,2)]);
  const km=new T.MeshStandardMaterial({map:D.cn,color:cc,roughness:.92,envMapIntensity:.6,side:T.DoubleSide});const kb=new T.Mesh(kg,km);kb.receiveShadow=kb.castShadow=true;P.add(kb);
  const gc=new T.Color(th.gr[0]).lerp(new T.Color(1,1,1),.5).multiplyScalar(th.night?.4:1.2);
  const sg=mergeGeometries([prSweep(SPp,SDp,NP,[[W+.3,.035],[W+3.6,.035]],3.3,3),prSweep(SPp,SDp,NP,[[-W-.3,.035],[-W-3.6,.035]],3.3,3)]);
  const sm3=new T.MeshStandardMaterial({map:TX.grav,color:gc,alphaMap:D.shd,transparent:true,depthWrite:false,roughness:1,side:T.DoubleSide,envMapIntensity:.4,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const sh2=new T.Mesh(sg,sm3);sh2.receiveShadow=true;P.add(sh2)}
 if(j===3){const sm2=new T.MeshStandardMaterial({color:0xe8e0cc,metalness:.9,roughness:.25,emissive:0xf2d08a,emissiveIntensity:.15});for(let k=0;k<6;k++){const a=-W+.9+k*(2*W-1.8)/5;P.add(new T.Mesh(rib(a-.03,a+.03,.09),sm2))}}
 // ground
 const gt=groundTex(th.gr[0],th.gr[1],th.gr[2]);gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(90,90);gt.anisotropy=ANI;
 const gmat=new T.MeshStandardMaterial({map:gt,normalMap:D.gN,roughnessMap:D.gR,normalScale:new T.Vector2(.45,.45),roughness:1,envMapIntensity:.55,emissive:th.props==='arcade'?0x22d3ee:0,emissiveMap:th.props==='arcade'?gt:null,emissiveIntensity:.5});prMacro(gmat,.17,true,'g');
 const gnd=new T.Mesh(new T.CircleGeometry(1400,64),gmat);gnd.rotation.x=-PI/2;gnd.receiveShadow=true;if(th.props!=='cloud')P.add(gnd);
 // screens: one billboard per capture, evenly spaced, facing the incoming rider
 const SHw=o=>{o.castShadow=o.receiveShadow=true;return o};
 // free spots away from the road and the screens
 const far=(x,z,m)=>{for(let i=0;i<NP;i+=3){const p=SPp[i];if((p.x-x)**2+(p.z-z)**2<m*m)return false}for(const q of scrPos)if((q.x-x)**2+(q.z-z)**2<14*14)return false;return true};
 const spot=(m0,m1,mind=11)=>{for(let t=0;t<60;t++){const i=(rr()*NP)|0,s=rr()<.5?-1:1,o=m0+rr()*(m1-m0),p=SPp[i].clone().addScaledVector(SDp[i],s*o);if(far(p.x,p.z,mind))return p}return null};
 const SH=PRD.shots||[],NS=SH.length,scrPos=[],acc=new T.Color(th.line);
 // materials: painted steel, galvanised rails, concrete, lamp lenses, accent LED
 const stM=new T.MeshStandardMaterial({color:0x3b4048,metalness:.7,roughness:.55,roughnessMap:D.sR,envMapIntensity:1}),gvM=new T.MeshStandardMaterial({color:0x9aa1a8,metalness:.85,roughness:.5,roughnessMap:D.sR,envMapIntensity:1.1}),cnM=new T.MeshStandardMaterial({color:th.night?0x777777:0xd8d4cc,map:D.cn,roughness:.95,envMapIntensity:.6});
 const frM=stM,glM=new T.MeshStandardMaterial({color:acc,emissive:acc,emissiveIntensity:th.night?2:.8}),lpM=new T.MeshStandardMaterial({color:0xfff2d6,emissive:0xfff0cf,emissiveIntensity:th.night?3.2:.7});
 const L={st:[],gv:[],cn:[],lp:[],gl:[],ao:[]},bx=(l,w,h,d,x,y,z,M,rx=0)=>{const g=new T.BoxGeometry(w,h,d);if(rx)g.rotateX(rx);g.translate(x,y,z);g.applyMatrix4(M);L[l].push(g)};
 const br=(l,a,b,r,M)=>{const d=b.clone().sub(a),len=d.length(),g=new T.CylinderGeometry(r,r,len,6,1);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(UP,d.normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);g.applyMatrix4(M);L[l].push(g)};
 const ib=(x,z,h,M,y0=.5)=>{bx('st',.05,h,.22,x,y0+h/2,z,M);for(const q of[-1,1])bx('st',.32,h,.05,x,y0+h/2,z+q*.12,M)};
 PRD.pick=[];PRD.scrU=[];const capT=(n,cap)=>tex(1024,96,(x,w,h)=>{x.fillStyle='#111216';x.fillRect(0,0,w,h);x.fillStyle='#'+acc.getHexString();x.fillRect(0,0,10,h);x.font='700 46px "Saira Condensed",sans-serif';x.textBaseline='middle';x.fillText(String(n).padStart(2,'0'),34,h/2+2);x.fillStyle='#f4f1ea';x.font='600 40px Saira,sans-serif';let t=cap||'';while(x.measureText(t).width>w-150&&t.length>4)t=t.slice(0,-2);if(t!==cap)t+='…';x.fillText(t,120,h/2+2)});
 const scrMat=tx=>new T.MeshBasicMaterial({map:tx,color:new T.Color(1.12,1.12,1.12),fog:false});
 const bw=13.6,bh=8.5,by=1.4,top=by+bh;
 for(let b=0;b<NS;b++){const i=Math.round((b+.62)/NS*NP)%NP,s=b%2?1:-1,g=new T.Group(),p=SPp[i].clone().addScaledVector(SDp[i],s*(W+3.4+bw*.32));g.position.copy(p);
  g.lookAt(SPp[(i-Math.round(32*NP/PRD.L)+NP)%NP].clone().addScaledVector(SDp[i],-s*1));P.add(g);g.updateMatrixWorld(true);scrPos.push(p);PRD.scrU.push(i/NP);const M=g.matrixWorld;
  const tx=SH[b].t,mt=scrMat(tx);
  // cabinet: back panel, raised bezel on both faces, LED underline
  bx('st',bw+.3,bh+.3,.26,0,by+bh/2,0,M);
  for(const z of[.1,-.1]){bx('st',bw+.7,.22,.4,0,top+.1,z,M);bx('st',bw+.7,.22,.4,0,by-.1,z,M);for(const x of[-1,1])bx('st',.22,bh+.2,.4,x*(bw/2+.24),by+bh/2,z,M)}
  for(const z of[.22,-.22])bx('gl',bw+.4,.05,.04,0,by-.12,z,M);
  // posts (I-beams) on concrete footings, raked rear legs, X bracing
  for(const sx of[-1,1]){const x=sx*bw/3;ib(x,0,by+.4,M);bx('cn',1.15,.5,1.15,x,.25,0,M);bx('gv',.7,.05,.7,x,.52,0,M);for(const qx of[-1,1])for(const qz of[-1,1])bx('gv',.07,.1,.07,x+qx*.28,.58,qz*.28,M);
   br('gv',V(x,3.2,-.14),V(x,.35,-3.3),.09,M);bx('cn',1,.4,1,x,.2,-3.3,M);bx('gv',.5,.04,.5,x,.42,-3.3,M);br('gv',V(x,1.0,-.14),V(x,1.0,-3.3),.045,M)}
  br('gv',V(-bw/3,.8,-.2),V(bw/3,2.8,-.2),.05,M);br('gv',V(bw/3,.8,-.2),V(-bw/3,2.8,-.2),.05,M);br('gv',V(-bw/3,2.8,-.2),V(bw/3,2.8,-.2),.06,M);
  // flood-lights on short arms (front and back face)
  for(const q of[1,-1])for(const x of[3.4,5.6]){const xx=x*q,zz=q;br('gv',V(xx,top+.2,.2*zz),V(xx,top+.95,1.55*zz),.05,M);br('gv',V(xx,top+.95,1.55*zz),V(xx,top+.4,.45*zz),.035,M);
   const hx=xx,hy=top+.98,hz=1.7*zz,a=.55*zz;bx('st',.52,.2,.34,hx,hy,hz,M,a);bx('lp',.42,.04,.26,hx,hy-Math.cos(a)*.11,hz-Math.sin(a)*.11,M,a)}
  // service ladder + top deck on the back of the right post
  {const lx=bw/3+1.0;for(const q of[-.2,.2])bx('gv',.05,top+.25,.05,lx+q,(top+.25)/2,-.5,M);for(let k=0;k<Math.floor(top/.34);k++)bx('gv',.4,.03,.03,lx,.4+k*.34,-.5,M);
   for(const y of[1.6,5.2,8.6])br('gv',V(lx,y,-.5),V(lx,y,-.14),.03,M);
   bx('gv',3.4,.06,1.1,lx-.6,top+.28,-.6,M);bx('st',3.4,.04,.04,lx-.6,top+1.2,-1.12,M);bx('st',3.4,.04,.04,lx-.6,top+.75,-1.12,M);for(const x of[-2,-.6,.8])bx('st',.04,.95,.04,lx+x,top+.76,-1.12,M)}
  // caption plate on stand-offs above the board (face stays unlit/readable)
  const cw=bw*.62,ch=cw*96/1024,cy=top+.5+ch/2,ct=capT(b+1,SH[b].c),cm=new T.MeshBasicMaterial({map:ct,fog:false,color:new T.Color(1.05,1.05,1.05)});
  for(const z of[1,-1]){const cx=-bw*.19*z;bx('st',cw+.22,ch+.2,.1,cx,cy,.24*z,M);for(const o of[-3.2,3.2])bx('gv',.12,.3,.3,cx+o,top+.3,.2*z,M);bx('gv',cw+.3,.04,.18,cx,cy-ch/2-.12,.24*z,M);
   const cp=new T.Mesh(new T.PlaneGeometry(cw,ch),cm);cp.position.set(cx,cy,.296*z);if(z<0)cp.rotation.y=PI;g.add(cp)}
  // ground contact shadow
  {const ag=new T.PlaneGeometry(1,1);ag.rotateX(-PI/2);ag.scale(18,1,8.5);ag.translate(0,.085,-1.1);ag.applyMatrix4(M);L.ao.push(ag)}
  for(const z of[.152,-.152]){const pl=new T.Mesh(new T.PlaneGeometry(bw,bh),mt);pl.position.set(0,by+bh/2,z);if(z<0)pl.rotation.y=PI;pl.userData.s=b;PRD.pick.push(pl);g.add(pl)}}
 // arch with the project's name: bake the posts into the same merged steel
 const arch=(()=>{const g=new T.Group();g.position.copy(SPp[0]);g.lookAt(SPp[3]);P.add(g);g.updateMatrixWorld(true);return g})();
 {const M=arch.matrixWorld,nt=tex(1024,160,(x,w,h)=>{x.fillStyle='#111216';x.fillRect(0,0,w,h);x.fillStyle='#'+acc.getHexString();x.fillRect(0,h-12,w,12);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';const fs=Math.min(110,w*.9/(pj[0].length*.5));x.font=`800 ${fs}px "Saira Condensed",sans-serif`;x.fillText(pj[0],w/2,h/2)}),bm=new T.MeshBasicMaterial({map:nt,fog:false});
  const ban=new T.Mesh(new T.BoxGeometry(2*W+3,(2*W+3)*160/1024,.4),[stM,stM,stM,stM,bm,bm]);ban.position.y=7.2;ban.castShadow=true;arch.add(ban);bx('gv',2*W+3.2,.1,.5,0,7.2+(2*W+3)*160/2048+.05,0,M);
  for(const sx of[-1,1]){const x=sx*(W+1.4);ib(x,0,8.9,M,.4);bx('st',.7,8.6,.12,x,4.4,0,M);bx('cn',1.5,.4,1.5,x,.2,0,M);bx('gv',.9,.05,.9,x,.42,0,M);br('gv',V(x,6.5,.1),V(x+sx*1.4,.4,-1.8),.07,M);bx('cn',.9,.35,.9,x+sx*1.4,.18,-1.8,M);const gl=new T.Mesh(new T.BoxGeometry(.1,8,.08),glM);gl.position.set(sx*(W+1.4),4.4,.38);arch.add(gl)}
  {const g2=new T.PlaneGeometry(1,1);g2.rotateX(-PI/2);g2.scale(2*W+6,1,5);g2.translate(0,.085,-.6);g2.applyMatrix4(M);L.ao.push(g2)}}
 {const mkM=(l,mat,sh=true)=>{if(!L[l].length)return;const m=new T.Mesh(mergeGeometries(L[l]),mat);m.castShadow=sh&&l!=='ao';m.receiveShadow=l!=='ao'&&l!=='lp'&&l!=='gl';P.add(m);L[l].forEach(q=>q.dispose())};
  mkM('st',stM);mkM('gv',gvM);mkM('cn',cnM);mkM('lp',lpM,false);mkM('gl',glM,false);
  if(L.ao.length){const am=new T.MeshBasicMaterial({map:D.blob,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});mkM('ao',am,false)}}
 // helpers for the environments
 const I=(geo,mat,n,f)=>{const m=new T.InstancedMesh(geo,mat,n),o=new T.Object3D();let c=0;for(let k=0;k<n;k++){if(f(o,k)===false)continue;o.updateMatrix();m.setMatrixAt(c++,o.matrix)}m.count=c;m.castShadow=m.receiveShadow=true;P.add(m);return m};
 const at2=(o,m0,m1,y=0,mind)=>{const p=spot(m0,m1,mind);if(!p)return false;o.position.set(p.x,y,p.z);o.rotation.set(0,rr()*6.28,0);o.scale.setScalar(1);return true};
 const SPIN=[];PRD.spin=SPIN;const Mt=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o));
 const lathe=(pr,seg=28)=>new T.LatheGeometry(pr.map(([r,y])=>new T.Vector2(r,y)),seg);
 const mod=PRD.mod||{},c={T,P,th,rr,spot,at2,I,Mt,lathe,SPIN,SHw,tex,puffT,PI,V,UP,W,NP,SPp,SDp,cv,upd:[],sky,sun,hemi,gnd,scrPos,far,RM,MOB,mergeGeometries,TX,ANI,groundTex,road,j};
 try{mod.default&&mod.default(c)}catch(e){console.error(e)}PRD.upd=c.upd;
 PRD.dir=sun;return P}
function prDispose(P){if(P.userData.envRT){P.userData.envRT.dispose();P.userData.envRT=null}const keep=new Set(Object.values(TX).concat(Object.values(PRT),[puffT]));P.traverse(o=>{if(o===bike)return;if(o.geometry&&o.geometry!==puffT)o.geometry.dispose();const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{for(const k of['map','emissiveMap','normalMap','roughnessMap','alphaMap'])if(x[k]&&!keep.has(x[k]))x[k].dispose()})})}
const ONF=[];const PMOD={};let PMAN=null,prBusy=false,prWarm=false;const slp=ms=>new Promise(r=>setTimeout(r,ms));
const PIMG={};let PMANP=null;
// fetch a project's decor module and screenshots once (decoded images kept), so entering it later is instant
function prefPR(j){j=(j+PROJ.length)%PROJ.length;const k=PRJ[j].k;if(PIMG[k])return PIMG[k];
 if(!PMANP)PMANP=fetch('assets/proj/manifest.json').then(r=>r.json()).catch(()=>({})).then(m=>PMAN=m);
 const md=PMOD[k]?Promise.resolve(PMOD[k]):import('./env/'+k+'.js').catch(e=>{console.error(e);return{}}).then(m=>PMOD[k]=m);
 return PIMG[k]=Promise.all([md,PMANP.then(m=>Promise.all((m[k]||[]).map(([f,c])=>new Promise(res=>{const im=new Image();im.decoding='async';im.onload=()=>(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(()=>res({im,c}));im.onerror=()=>res(null);im.src='assets/proj/'+f}))))]).then(r=>r[1])}
window.__prefPR=prefPR;
async function loadPR(j){const k=PRJ[j].k,ims=await prefPR(j);
 const sh=ims.filter(Boolean).map(({im,c})=>{const t=new T.Texture(im);t.colorSpace=T.SRGBColorSpace;t.anisotropy=ANI;t.needsUpdate=true;return{t,c}});
 let ex=[];try{ex=PMOD[k].screens?PMOD[k].screens({T,tex}):[]}catch(e){console.error(e)}return{mod:PMOD[k],shots:sh.filter(Boolean).concat(ex)}}
async function enterPR(j){if(prBusy||j<0)return;prBusy=true;VOF=VOFa=0;cam.clearViewOffset();if(!PRD.on){PRD.j0=(j+PROJ.length)%PROJ.length;PRD.fb=[FOGU.fogSunD.value.clone(),FOGU.fogSunC.value.clone(),FOGU.fogHg.value.clone()]}j=(j+PROJ.length)%PROJ.length;fadeE.classList.add('on');document.body.classList.add('pr-load');
 const [d]=await Promise.all([loadPR(j),slp(380)]);
 if(PRD.on){PRS.remove(bike);const P=PRS;PRS=null;prDispose(P)}else S.remove(bike);
 PRD.mod=d.mod;PRD.shots=d.shots;PRD.on=true;PRD.j=j;PRD.u=0;PRD.v=12;PRD.man=0;PRD.lane=1.6;PRD.near=-1;PRD.capOn=false;PRD.capI=-1;capE.classList.remove('on');PRD.intro=RM?1:0;PRS=buildPR(j);PRS.add(bike);prWarm=true;{const r0=R.getRenderTarget();R.setRenderTarget(rtM);let pc=null;try{pc=R.compileAsync(PRS,cam)}catch(e){}R.setRenderTarget(r0);if(pc)await Promise.race([pc,slp(3000)]);warm(PRS,cam)}prWarm=false;document.body.classList.add('pr-on');document.body.classList.remove('pr-load');document.documentElement.classList.add('pr-lock');
 const p=PROJ[j];$('#pr-n').textContent='Projet '+(j+1)+' sur '+PROJ.length;$('#pr-t').textContent=p[0];$('#pr-d').textContent=p[1];$('#pr-s').textContent=p[2];const A=$('#pr-a'),old=/loan-thomas\.com\/portfolio\//.test(p[3]);A.hidden=old;A.href=old?'#':p[3];
 const dots=$('#pr-dots');dots.textContent='';PRD.shots.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.title=(i+1)+' · '+(s.c||'');b.setAttribute('aria-label','Capture '+(i+1)+(s.c?' : '+s.c:''));b.onclick=()=>openLB(i);dots.appendChild(b)});
 $('#pr-g').hidden=!PRD.shots.length;$('#pr-g').textContent='Voir les captures ('+PRD.shots.length+')';
 prE.hidden=false;prE.classList.remove('mini');clearTimeout(PRD.mt);PRD.mt=setTimeout(()=>prE.classList.add('mini'),9000);cam.position.set(0,0,0);PRD.cam=null;setTimeout(()=>fadeE.classList.remove('on'),120);$('#pr-x').focus();prBusy=false;setTimeout(()=>{if(PRD.on){prefPR(j+1);prefPR(j-1)}},1500)}
window.__pr=j=>enterPR(j);window.__prU=u=>{PRD.u=u;PRD.cam=null};window.__prYaw=a=>{yawT=yaw=a;yawIdle=-1e9};window.__prV=v=>{PRD.v=v;PRD.man=1e9};window.__prx=()=>exitPR();
function exitPR(){if(!PRD.on||prBusy)return;closeLB();fadeE.classList.add('on');setTimeout(()=>{PRS.remove(bike);S.add(bike);const P=PRS;PRS=null;PRD.on=false;prDispose(P);if(PRD.fb){FOGU.fogSunD.value.copy(PRD.fb[0]);FOGU.fogSunC.value.copy(PRD.fb[1]);FOGU.fogHg.value.copy(PRD.fb[2])}prE.hidden=true;document.body.classList.remove('pr-on');document.documentElement.classList.remove('pr-lock');if(PRD.j!==PRD.j0)window.__to(PF[PRD.j]-.015);window.__snap=1;setTimeout(()=>fadeE.classList.remove('on'),150)},380)}
// lightbox for the screens
const capE=$('#pr-cap'),capN=$('#pr-cn'),capT=$('#pr-ct');capE.onclick=()=>openLB(PRD.capI);
const lbE=$('#lb'),lbC=$('#lb-c');let lbI=-1,lbF=null;
function openLB(i){const n=PRD.shots.length;if(!n)return;lbI=(i+n)%n;const s=PRD.shots[lbI],im=s.t.image;lbC.width=im.width;lbC.height=im.height;lbC.getContext('2d').drawImage(im,0,0);$('#lb-n').textContent=String(lbI+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');$('#lb-t').textContent=s.c||PROJ[PRD.j][0];
 if(lbE.hidden){lbF=document.activeElement;lbE.hidden=false;$('#lb-x').focus()}PRD.lb=true}
function closeLB(){if(lbE.hidden)return;lbE.hidden=true;lbE.classList.remove('zoom');PRD.lb=false;lbF&&lbF.focus&&lbF.focus()}
$('#lb-x').onclick=closeLB;lbC.onclick=e=>{e.stopPropagation();lbE.classList.toggle('zoom')};$('#lb-p').onclick=()=>openLB(lbI-1);$('#lb-nx').onclick=()=>openLB(lbI+1);lbE.addEventListener('click',e=>{if(e.target===lbE)closeLB()});
{let tx=null;lbE.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});lbE.addEventListener('touchend',e=>{if(tx==null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>50)openLB(lbI+(dx<0?1:-1))})}
$('#pr-g').onclick=()=>openLB(Math.max(0,PRD.near));$('#pr-pv').onclick=()=>enterPR(PRD.j-1);$('#pr-nx').onclick=()=>enterPR(PRD.j+1);
$('#pr-x').onclick=exitPR;addEventListener('keydown',e=>{if(!PRD.on)return;if(!lbE.hidden){if(e.key==='Escape')closeLB();else if(e.key==='ArrowRight')openLB(lbI+1);else if(e.key==='ArrowLeft')openLB(lbI-1);else return;e.preventDefault();e.stopImmediatePropagation();return}if(e.key==='Escape')exitPR()},true);
const _pi=new T.Vector3(),_pv=new T.Vector3(),_pt2=new T.Vector3(),_pc=new T.Vector3(),_pl=new T.Vector3();
function prFrame(dt,rdt,t){const th=PRD.th;let nr=-1,nd=1e9;for(let k=0;k<PRD.scrU.length;k++){const du=(((PRD.scrU[k]-PRD.u)%1)+1)%1*PRD.L,dd=du>PRD.L-10?du-PRD.L:du;if(dd>-10&&dd<nd){nd=dd;nr=k}}const near=nd<55;
 if(nr!==PRD.near){PRD.near=nr;[...$('#pr-dots').children].forEach((b,k)=>b.classList.toggle('on',k===nr))}
 {const sc=nr>=0&&nd<48&&nd>-6&&!PRD.lb;if(sc!==PRD.capOn||nr!==PRD.capI){PRD.capOn=sc;PRD.capI=nr;if(sc){const s=PRD.shots[nr];capN.textContent=String(nr+1).padStart(2,'0');capT.textContent=s.c||PROJ[PRD.j][0];capE.hidden=false;requestAnimationFrame(()=>capE.classList.add('on'))}else capE.classList.remove('on')}}
 if(PRD.lb)PRD.v*=Math.exp(-dt*4);else if(keys.u){PRD.v=Math.min(30,PRD.v+dt*9);PRD.man=3}else if(keys.d){PRD.v=Math.max(0,PRD.v-dt*12);PRD.man=3}else{PRD.man-=dt;if(PRD.man<=0)PRD.v+=((near?6.5:12.5)-PRD.v)*Math.min(1,dt*.9)}
 if(keys.l)PRD.lane-=dt*6;if(keys.r)PRD.lane+=dt*6;PRD.lane=Math.max(-W+1.2,Math.min(W-1.2,PRD.lane));
 PRD.u=(PRD.u+PRD.v*dt/PRD.L)%1;const cv=PRD.curve,p=cv.getPointAt(PRD.u,_pv),tg=cv.getTangentAt(PRD.u,_pt2),t2=cv.getTangentAt((PRD.u+.01)%1,_pc);side.crossVectors(tg,UP).normalize();
 bike.position.copy(p).addScaledVector(side,PRD.lane);bike.position.y=0;v1.copy(bike.position).add(tg);bike.lookAt(v1);
 const turn=tg.x*t2.z-tg.z*t2.x;PRD.lean+=(Math.max(-.6,Math.min(.6,turn*7*PRD.v/24))-PRD.lean)*Math.min(1,dt*4);lean.rotation.z=PRD.lean;pitch.rotation.x=0;lean.position.set(0,Math.sin(t*40)*.003,0);
 wheels.forEach(w=>w.rotation.x+=PRD.v*dt/WR);ub.visible=true;const tk=sm(14,30,PRD.v);ub.rotation.set(.36+tk*.3,0,PRD.lean*.32);hg.rotation.set(-(ub.rotation.x-.22)*.9,PRD.lean*.45,-PRD.lean*.15);arms();
 head.intensity=th.night?8:.6;tail.intensity=th.night?.7:0;
 if(keys.q)yawT+=rdt*1.1;if(keys.e)yawT-=rdt*1.1;if(keys.q||keys.e||drag)yawIdle=0;else yawIdle+=rdt;if(yawIdle>2.5)yawT*=Math.exp(-rdt*1.3);yaw+=(yawT-yaw)*Math.min(1,rdt*5);
 _pl.copy(bike.position).addScaledVector(tg,-(7.5+PRD.v*.04)).addScaledVector(UP,2.6).addScaledVector(side,-1.2);if(Math.abs(yaw)>1e-4)_pl.sub(bike.position).applyAxisAngle(UP,yaw).add(bike.position);
 if(!PRD.cam){PRD.cam=1;cam.position.copy(_pl)}cam.position.lerp(_pl,1-Math.exp(-dt*5));v2.copy(bike.position).addScaledVector(tg,10).addScaledVector(UP,1.3);if(PRD.intro<1){PRD.intro=Math.min(1,PRD.intro+Math.min(rdt,.1)/3.6);const k=sm(0,1,PRD.intro);_pi.copy(bike.position).addScaledVector(tg,30).addScaledVector(UP,62).addScaledVector(side,-55);cam.position.lerpVectors(_pi,_pl,k);v2.lerpVectors(bike.position,v2,k)}cam.lookAt(v2);cam.rotateZ(-PRD.lean*.15);
 const fov=(cam.aspect<1?72:54)+sm(8,30,PRD.v)*7;if(Math.abs(cam.fov-fov)>.05){cam.fov+=(fov-cam.fov)*Math.min(1,dt*3);cam.updateProjectionMatrix()}if(cam.near!==.1){cam.near=.1;cam.updateProjectionMatrix()}
 PRD.sky.position.copy(cam.position);FOGU.uCl.value.y=0;PRD.dir.position.copy(bike.position).add(PRD.sv);{const nc=th.night?.05:.3;FOGU.fogSunD.value.copy(PRD.sv).normalize();FOGU.fogSunC.value.set(th.sun).multiplyScalar(nc);FOGU.fogHg.value.set(PRD.fogK,-2,Math.max(30,th.fn*1.4))}PRD.dir.target.position.copy(bike.position);
 for(const f of PRD.upd)try{f(dt,t,bike.position,cam)}catch(e){}
 for(const [o,sp] of PRD.spin){if(o.isInstancedMesh)continue;o.rotation.y+=dt*sp*(RM?0:1);o.position.y+=Math.sin(t*1.3+o.id)*.004}
 const kmh=Math.round(PRD.v*3.6);kmhE.textContent=kmh;garc.setAttribute('stroke-dasharray',(kmh/299*100).toFixed(1)+' 100');ndl.setAttribute('transform',`rotate(${-120+kmh/299*240} 95 85)`);gearE.textContent=kmh<2?'N':Math.min(6,1+Math.floor(kmh/24));
 if(eng&&AC){const rpm=Math.min(1,((kmh%24)/24)*.7+.2+kmh/400);eng.st.rT=1150+rpm*9300;eng.st.thr=keys.u?1:.35;eng.g.gain.setTargetAtTime(sound?.34:0,AC.currentTime,.12)}
 finM.uniforms.night.value=th.night?1:0;finM.uniforms.ex.value=th.night?1.25:.8;brightM.uniforms.th.value=th.night?.9:1.9;finM.uniforms.grK.value=0;finM.uniforms.flK.value=0;finM.uniforms.spd.value=RM?0:sm(14,30,PRD.v)*.5;finM.uniforms.time.value=t;WU.value=t;
 render()}

/* ---------- loop ---------- */
const panels=Object.fromEntries(SECS.map(s=>[s.id,$('#p-'+s.id)])),pj=$('#p-proj'),navB=[...nav.children];
let yaw=0,yawT=0,yawIdle=9,drag=null,dragMv=0,hovB=-1,tlOn='',batOpen=-1,cine=-1,b2k=0,B2on=false,fT=0,cfDone=false,burn=0;const _lk=new T.Vector3(),_qy=new T.Quaternion(),_fw=new T.Vector3(),crP=new T.Vector3(),_o=new T.Object3D(),_pa=new T.Vector3(),_pt=new T.Vector3(),_cr=new T.Vector3();
let whS=0,hw=0,dive=0,hd=0,dirT=1,hold=0,dashL=0,s=S0,vel=0,acc=0,lane=1.8,laneV=0,leanA=0,wh=0,smx=0,smy=0,curPj=-2,last=performance.now(),spawn=0,started=false;
const fpQ=new T.Quaternion(),fpL=new T.Quaternion().setFromEuler(new T.Euler(-.3,PI,0,'YXZ'));let VIEW=0,vT=1;const vP=new T.Vector3(),vL=new T.Vector3();const vwB=$('#vw'),VN=['3D','2D','FPS'];const sP=new T.Vector3(),sL=new T.Vector3();const setView=m=>{VIEW=m;vT=0;document.body.classList.toggle('fps',m===2);cam.getWorldDirection(sL).multiplyScalar(8).add(cam.position).sub(bike.position);sP.copy(cam.position).sub(bike.position);vwB.textContent=VN[m];vwB.setAttribute('aria-label','Vue : '+VN[m]+'. Changer de vue');vwB.title='Vue actuelle : '+VN[m]+'. Changer de vue (touche C)'};vwB.onclick=()=>setView((VIEW+1)%3);addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;if(e.code==='KeyC'&&!e.repeat)setView((VIEW+1)%3)});
const camLook=new T.Vector3(),v1=new T.Vector3(),v2=new T.Vector3(),side=new T.Vector3(),root=document.documentElement;
function setPj(j){curPj=j;pj.classList.remove('on','open');if(j<0)return;setTimeout(()=>{if(curPj===j)prefPR(j)},400);const p=PROJ[j];
 $('#pj-n').textContent=(j+1)+' sur '+PROJ.length;$('#pj-t').textContent=p[0];$('#pj-d').textContent=p[1];$('#pj-s').textContent=p[2];
 const ib=$('#pj-ib'),im=$('#pj-i'),k=PRJ[j].k;ib.hidden=true;const show=()=>{const f=PMAN&&PMAN[k]&&PMAN[k][0];if(f&&curPj===j){im.src='assets/proj/'+f[0];im.alt=PROJ[j][0]+' : '+f[1];ib.hidden=false}};if(PMAN)show();else if(!MOB)fetch('assets/proj/manifest.json').then(r=>r.json()).then(m=>{PMAN=PMAN||m;show()}).catch(()=>{});
 void pj.offsetWidth;pj.classList.add('on')}
/* résolution adaptative : baisse si les images/s chutent, remonte quand ça va mieux ; au pire, propose la qualité basse ou le roadbook */
const AD={ema:1/60,t:0,ok:0,bad:0,asked:false,hold:3};window.__AD=AD;
/* on repart d'un cran plus haut que la dernière visite */
try{const l=QAUTO?+localStorage.getItem('lt-lv')||0:0;if(l>1){setLV(l-1);setTimeout(()=>{try{localStorage.removeItem('lt-lv')}catch(e){}},2e4)}}catch(e){}
function setDPR(d){d=Math.round(d*100)/100;if(Math.abs(d-DPR)<.01)return;DPR=d;R.setPixelRatio(DPR);R.setSize(innerWidth,innerHeight);makeRT()}
function adapt(rdt){if(document.hidden||prWarm||rdt>.5)return;AD.ema+=(rdt-AD.ema)*.06;AD.hold-=rdt;AD.t+=rdt;if(AD.hold>0||AD.t<1.2)return;AD.t=0;const fps=1/AD.ema,lo=DPR0*(QL===0?.6:.55),mid=DPR0*.8;
 // 30 images/s pile : souvent un plafond du navigateur (économie d'énergie), pas une carte à la peine → inutile de sacrifier l'image
 if(AD.cap){if(fps>27.5)return;AD.cap=0;AD.nocap=1;setLV(3);setDPR(lo);AD.hold=2;return}
 if(fps<42){AD.ok=0;if(DPR>mid+.01){setDPR(Math.max(mid,DPR*.84));AD.hold=1.5}else if(LV<2){setLV(LV+1);AD.hold=1.5}else if(DPR>lo+.01){setDPR(Math.max(lo,DPR*.84));AD.hold=1.5}else if(LV<3){setLV(3);AD.hold=1.5}
  else if(!AD.nocap&&Math.abs(fps-30)<.8){AD.cap=1;setLV(0);setDPR(DPR0);AD.hold=3}
  if(LV>1&&!AD.cap&&QAUTO)try{localStorage.setItem('lt-lv',LV)}catch(e){}}
 else if(fps>57){if(++AD.ok>=3&&DPR<DPR0){setDPR(Math.min(DPR0,DPR*1.1));AD.ok=0;AD.hold=2}}else AD.ok=0;
 if(fps<24&&DPR<=lo+.01&&LV>2){if(++AD.bad>=3&&!AD.asked){AD.asked=true;slowAsk()}}else AD.bad=0}
function slowAsk(){const d=document.createElement('div');d.className='slow';d.setAttribute('role','alertdialog');d.setAttribute('aria-label','Affichage lent');
 d.innerHTML='<p><b>Ton ordinateur a du mal avec la 3D.</b> Tu peux passer en qualité basse ou lire la version roadbook.</p><div class="row"></div>';const row=d.querySelector('.row');
 const b=(t,f,c)=>{const e=document.createElement('button');e.type='button';e.className='btn'+(c?' go':'');e.textContent=t;e.onclick=f;row.appendChild(e)};
 if(QL>0)b('Qualité basse',()=>{try{localStorage.setItem('lt-q','0')}catch(e){}location.reload()},true);b('Version roadbook',()=>window.ltMode&&window.ltMode('rb'),QL===0);b('Continuer',()=>d.remove());
 document.body.appendChild(d);setTimeout(()=>{const f=d.querySelector('button');f&&f.focus()},50)}
/* contexte WebGL perdu (carte graphique saturée, pilote relancé) : proposer une sortie */
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();R.domElement.style.background='#16171b';if(document.querySelector('.slow.lost'))return;document.querySelectorAll('.slow').forEach(x=>x.remove());const d=document.createElement('div');d.className='slow lost';d.setAttribute('role','alertdialog');d.setAttribute('aria-label','3D interrompue');
 d.innerHTML='<p><b>La 3D s\u2019est arrêtée.</b> La carte graphique a lâché. Recharge en qualité basse ou lis la version roadbook.</p><div class="row"></div>';const row=d.querySelector('.row');
 const b=(t,f,c)=>{const x=document.createElement('button');x.type='button';x.className='btn'+(c?' go':'');x.textContent=t;x.onclick=f;row.appendChild(x)};
 b('Recharger en qualité basse',()=>{try{localStorage.setItem('lt-q','0')}catch(_){}location.reload()},true);b('Version roadbook',()=>window.ltMode&&window.ltMode('rb'));
 document.body.appendChild(d);setTimeout(()=>{const f=d.querySelector('button');f&&f.focus()},50)},false);
/* au repos (aucune action depuis 6 s, moto arrêtée) : une image sur deux, la machine respire */
let LACT=performance.now(),FSK=0;let PNL=0,VOF=0,VOFa=0;for(const ev of['scroll','pointermove','pointerdown','keydown','wheel','touchstart'])addEventListener(ev,()=>{LACT=performance.now()},{passive:true});
function frame(now){requestAnimationFrame(frame);if(!BLD.rdy||document.documentElement.classList.contains('lite-on')){last=now;return}pollGP();const idl=started&&cine<0&&!PRD.on&&!VIS.f&&now-LACT>6000&&Math.abs(vel)<.5;if(idl&&(FSK^=1))return;const rdt=Math.min(.5,(now-last)/1000),dt=Math.min(.05,rdt);last=now;const t=now/1000;if(started&&!idl)adapt(rdt);if(VIS.f){VIS.f(dt,rdt,t);return}if(PRD.on){if(!prWarm)prFrame(dt,rdt,t);return}for(const f of ONF)try{f(dt,t)}catch(e){console.error(e);ONF.splice(ONF.indexOf(f),1)}
 const mh=root.scrollHeight-innerHeight;
 if(keys.u)scrollBy(0,dt*innerHeight*1.5);if(keys.d)scrollBy(0,-dt*innerHeight*1.8);
 const tS=S0+(mh>0?scrollY/mh:0)*(S1-S0);
 if(window.__snap){s=tS;window.__snap=0;if(GAR.xm){GAR.xm=GAR.x=0;fT=0}}if(window.__lane!=null){lane=window.__lane;window.__lane=null}
 const ps=s,pv=vel,gap=GAR.xm?0:tS-s;if(gap<-3)dirT=-1;else if(gap>3)dirT=1;const fk=RM?1:.05+.95*sm(-.5,.7,Math.cos(hd)*dirT);s+=gap*Math.min(1,dt*(RM?8:1.6)*fk);vel=(s-ps)/Math.max(dt,1e-3);acc+=((vel-pv)/Math.max(dt,1e-3)-acc)*Math.min(1,dt*6);
 const u=Math.min(.9999,s/L),p=curve.getPointAt(u),tan=curve.getTangentAt(u),t2=curve.getTangentAt(Math.min(1,u+.006));
 side.crossVectors(tan,UP).normalize();
 const pl=lane;if(keys.l)lane-=dt*7;if(keys.r)lane+=dt*7;lane=Math.max(-W+1.2,Math.min(W-1.2,lane));laneV+=((lane-pl)/Math.max(dt,1e-3)-laneV)*Math.min(1,dt*8);blinkUpd(dt,t);
 const spd=Math.abs(vel),sf=sm(0,260,spd);
 const hdT=dirT<0?PI:0,hdP=hd;if(RM){hd=hdT;hw=0}else{const dh=hdT-hd;hw+=(6*dh-4.9*hw)*Math.min(dt,.05);hw=Math.max(-2.4,Math.min(2.4,hw));hd+=hw*dt;}const hdV=(hd-hdP)/Math.max(dt,1e-3);
 const turn=(tan.x*t2.z-tan.z*t2.x)*Math.cos(hd);
 const leanT=Math.max(-.65,Math.min(.65,turn*5*sm(2,60,spd)+laneV*.07*Math.cos(hd)-hdV*.22));leanA+=(leanT-leanA)*Math.min(1,dt*5);
 bike.position.copy(p).addScaledVector(side,lane*Math.cos(hd)).addScaledVector(tan,Math.sin(hd)*2.2);{const c=Math.cos(hd),sn=Math.sin(hd);tan.multiplyScalar(c).addScaledVector(side,-sn).normalize();side.crossVectors(tan,UP).normalize()}
 v1.copy(bike.position).add(tan);bike.lookAt(v1);
 lean.rotation.z=leanA;
 const accF=acc*(dirT<0?-1:1);hold=(dirT>0?keys.u:keys.d)&&Math.abs(hd-hdT)<.15?hold+dt:0;const whT=RM?0:Math.max(sm(70,320,accF)*.42,hold>0&&hold<1.6&&spd<160?.4*sm(0,.25,hold)*sm(1.6,1.1,hold):0);wh+=(whT-wh)*Math.min(1,dt*(whT>wh?3.2:2.2));pitch.rotation.x=-wh;if(wh>.3){whS+=dt;if(whS>1.5)ach('wheel')}else whS=0;
 lean.position.y=spd<3?Math.sin(t*70)*.004:Math.sin(t*40)*.003*sf;
 wheels.forEach(w=>w.rotation.x+=Math.abs(vel)*dt/WR);
 const brk=RM?0:sm(25,180,-acc*(dirT<0?-1:1));dive+=((brk*.045-sm(80,320,acc)*.02)-dive)*Math.min(1,dt*6);
 frontS.position.copy(FA).addScaledVector(FD,-dive+(RM?0:Math.sin(t*23)*.004*sf));rearS.rotation.x=RM?0:Math.sin(t*17+1)*.012*sf;
 pitch.rotation.x=-wh+dive*.45;
 const tk=sm(70,240,spd);ub.rotation.set(.36+tk*.32+wh*.45,0,leanA*.32);hg.rotation.set(-(ub.rotation.x-.22)*.9,leanA*.45,-leanA*.15);if(GAR.pk>0){const k=GAR.pk;ub.rotation.x=lerp(ub.rotation.x,.1,k);hg.rotation.x=lerp(hg.rotation.x,.06,k);hg.rotation.y+=.8*k*(1-.75*(GAR.opn||0))}arms();
 chainT.repeat.x=10.5;chainT.offset.x=(chainT.offset.x+Math.abs(vel)*dt/.0635/4)%1;
 // camera: drag / Q-E turns it gently, it eases back when left alone
 if(keys.q)yawT+=rdt*1.1;if(keys.e)yawT-=rdt*1.1;if(keys.q||keys.e||drag)yawIdle=0;else yawIdle+=rdt;yawT=Math.max(-1.35,Math.min(1.35,yawT));if(yawIdle>2.5)yawT*=Math.exp(-rdt*1.3);yaw+=(yawT-yaw)*Math.min(1,rdt*5);
 const intro=sm(S0,S0+70,s),wide=innerWidth>800?1:0;
 v1.copy(bike.position).addScaledVector(tan,-1.6).addScaledVector(side,-5.2).addScaledVector(UP,1.25);
 v2.copy(bike.position).addScaledVector(tan,-(6+sf*1.2)).addScaledVector(UP,2.3+sf*.3).addScaledVector(side,smx*1.6-leanA*1.2);
 v1.lerp(v2,intro);if(!started)v1.addScaledVector(side,Math.sin(t*.35)*.5).addScaledVector(tan,Math.cos(t*.35)*.4);
 finK+=((started?sm(S1-34,S1-3,s):0)-finK)*Math.min(1,dt*1.5);
 if(LET.length||FW.n){const fw=finK>.35&&(GAR.xm||fT>8.5?tS:s)>S1-8;if(!fw&&fT>8.5&&!RM&&!GAR.xm&&GAR.pth){GAR.xm=1;GAR.x=0;hd=PI;hw=0;dirT=-1;lane=0}
  if(GAR.xm){if(fw){GAR.x-=rdt/1.4;if(GAR.x<=0)GAR.xm=GAR.x=0}else{GAR.x+=rdt/4.2;if(GAR.hx!=null)GAR.x=GAR.hx;if(GAR.x>=1){GAR.xm=GAR.x=0;fT=3}}}else if(fw)fT=Math.min(21,fT+rdt);else fT=Math.max(0,fT-rdt*3)}const XG=GAR.xm?GAR.x:0,xe=sm(0,.45,XG);const cr=RM?0:sm(0,7,fT);
 const DOOR=RM?(finK>.9?1:0):sm(1,3.2,fT),ENT=RM?DOOR:sm(3,8.5,fT),INS=(RM?DOOR:sm(5.5,10.5,fT))*(1-xe),OPN=(RM?INS:sm(16,19.5,fT))*(1-sm(0,.25,XG)),EC=ENT*(1-sm(.55,1,XG));GAR.ins=INS;GAR.opn=OPN;if(FIN.g&&!prWarm)FIN.g.visible=s>S1-260;GAR.pk=(RM?INS:sm(8.6,10.6,fT))*(1-sm(0,.12,XG));{const a=GAR.pf||0,b=fT,X=v=>(a<v&&b>=v)||(a>v&&b<=v);if(X(1)&&b>a||X(3.2)&&b<a)sfx('door',.8);if(b>a&&(X(.4)||X(.55)||X(.8)||X(.9)))sfx('buzz');if(X(16)&&b>a||X(19.5)&&b<a)sfx('slide');GAR.pf=b;
  if(INS>.4&&sound){GAR.ck=(GAR.ck||0)-rdt;if(GAR.ck<0){GAR.ck=.04+Math.random()*.3;sfx('crk',.35+.65*OPN)}}}
 if(GAR.sl){GAR.sl[0].position.x=-GAR.sl[0].userData.x0-OPN*2.2;GAR.sl[1].position.x=GAR.sl[1].userData.x0+OPN*2.2;if(OPN>.6&&!GAR.sv){GAR.sv=1;FW.salvo=18;FW.t=0}else if(OPN<.1)GAR.sv=0;FW.lo=INS>.5;if(FW.pm)FW.pm.size=(MOB?2:1.7)*(1-.45*INS);
  const on=INS>.9&&!PRD.on;if(on!==!!GAR.ac){GAR.ac=on;for(const h of GAR.hit){const i=ACT.indexOf(h);if(on&&i<0)ACT.push(h);else if(!on&&i>=0)ACT.splice(i,1)}if(on&&!GAR.tt){GAR.tt=1;setTimeout(()=>GAR.ac&&toast('Clique sur un cadre pour ouvrir le projet'),2500)}}}
 if(FL.n){FL.m.uniforms.uT.value=t;const A=FL.ig;let ch=0;for(let i=0;i<FL.n;i++){const si=FL.sI[i],tg=si<0?(OPN>.15?1:0):(started&&s>si?1:0),o=A[i];let v=tg>o?Math.min(1,o+rdt*1.4):tg<o?Math.max(0,o-rdt*.7):o;if(RM)v=tg;if(o<.02&&v>=.02&&!RM){const q=FL.P[i];sfx('whoosh',Math.max(0,1-cam.position.distanceTo(q)/45));for(let k=0;k<26;k++)fwQ(GB,q,[(rnd()-.5)*2.2,1.5+rnd()*3.5,(rnd()-.5)*2.2],.4+rnd()*.6,[1,.62,.22])}if(v!==o){A[i]=v;ch=1}}if(ch)FL.aI.needsUpdate=true}
 if(GAR.door){const k=1-.93*DOOR;GAR.door.scale.y=GAR.doorB.scale.y=k;if(finK>.001){ZL.position.copy(GAR.lp);ZL.color.setHex(0xffd9b4);ZL.distance=17;ZL.decay=1.6}else if(ST.pw){ZL.position.copy(ST.pw);ZL.distance=16;ZL.decay=2;if(cine<0)ZL.color.setHex(0xff2a10)}GAR.light.intensity=finK*(1.15+.9*INS)+NIGHT*finK*.3;const fl=.82+.18*Math.sin(t*13)*Math.sin(t*7.3);GAR.fire.color.setRGB(3*fl,1.25*fl,.32*fl);GAR.neon.color.setScalar(fT>.4&&fT<.55||fT>.8&&fT<.9?.35:2.3)}
 if(GAR.xm){const e=sm(0,1,XG),a=GAR.pth(e,_g2),b=GAR.pth(Math.min(1,e+.004),_lk);GAR.g.localToWorld(a);GAR.g.localToWorld(b);GAR.np.copy(bike.position);GAR.nq.copy(bike.quaternion);a.y=b.y=bike.position.y;
  const dm=GAR.lx?a.distanceTo(GAR.lx):0;(GAR.lx||(GAR.lx=new T.Vector3())).copy(a);bike.position.copy(a);if(b.distanceToSquared(a)>1e-8)bike.lookAt(b);const w=sm(.7,1,XG);bike.position.lerp(GAR.np,w);bike.quaternion.slerp(GAR.nq,w);wheels.forEach(q=>q.rotation.x+=Math.min(dm,.5)/WR)}
 else{if(GAR.lx)GAR.lx=null;if(ENT>0){_g2.copy(PE).addScaledVector(TE,GAR.d);_g2.y=bike.position.y;bike.position.lerp(_g2,ENT);_lk.copy(bike.position).add(TE);GAR.q.copy(bike.quaternion);bike.lookAt(_lk);bike.quaternion.slerp(GAR.q,1-ENT);wheels.forEach(w=>w.rotation.x+=(ENT-GAR.e)*GAR.d/WR)}}GAR.e=ENT;
 if(finK>.3&&GAR.pics&&!GAR.pl){GAR.pl=1;const L3=new T.TextureLoader();GAR.pics.forEach(([m,u])=>L3.load(u,x=>{x.colorSpace=T.SRGBColorSpace;m.map=m.emissiveMap=x;m.color.set(0xffffff);m.emissiveIntensity=.3}))}
 if(finK>.001){const a=PI*1.3+Math.sin(t*.13)*.45,R0=lerp(7,9.5,finK)+cr*2;v2.copy(bike.position).addScaledVector(side,Math.cos(a)*R0).addScaledVector(tan,Math.sin(a)*R0).addScaledVector(UP,1.6+finK*1.1+cr*.9);v1.lerp(v2,finK)}
 if(EC>0){v2.copy(bike.position).addScaledVector(TE,-6.5).addScaledVector(UP,2.2);v1.lerp(v2,sm(0,.3,EC));v1.lerp(GAR.cp,INS);if(OPN>0)v1.lerp(GAR.cp2,OPN*.9);if(INS>0)v1.addScaledVector(TE,Math.sin(t*.23)*.35*INS).y+=Math.sin(t*.17)*.12*INS}
 if(GAR.xm){const k=1-sm(.62,1,XG);GAR.cx.copy(XG<.4?GAR.cp:GAR.ce1).lerp(XG<.4?GAR.ce1:GAR.ce2,XG<.4?sm(0,.4,XG):sm(.4,.85,XG));v1.lerp(GAR.cx,k)}
 if(Math.abs(yaw)>1e-4&&INS<.5)v1.sub(bike.position).applyAxisAngle(UP,yaw).add(bike.position);
 cam.position.lerp(v1,1-Math.exp(-dt*(4+intro*8)));{const dv=v2.subVectors(cam.position,v1),dl=dv.length(),mx=lerp(6,1.2,intro);if(dl>mx)cam.position.copy(v1).addScaledVector(dv,mx/dl)}
 if(window.__side!=null){const a=window.__side,r=window.__dist||3.4;cam.position.copy(bike.position).addScaledVector(side,Math.cos(a)*r).addScaledVector(tan,Math.sin(a)*r).addScaledVector(UP,window.__h||1.05);camLook.set(bike.position.x,bike.position.y+.72,bike.position.z);}
 if(!RM&&sf>.4){cam.position.x+=(rnd()-.5)*.05*sf;cam.position.y+=(rnd()-.5)*.04*sf}
 v2.copy(bike.position).addScaledVector(UP,.85).addScaledVector(tan,1.4).addScaledVector(side,-1.3*wide);v1.copy(bike.position).addScaledVector(tan,8).addScaledVector(UP,1.2+smy*.6);v2.lerp(v1,intro);
 if(finK>.001){_cr.setFromMatrixColumn(cam.matrixWorld,0);v1.copy(bike.position).addScaledVector(TE,14+cr*2).addScaledVector(UP,2.3+cr*1.6).addScaledVector(_cr,-wide*(3+cr*2.5));v2.lerp(v1,finK)}
 if(EC>0){v1.copy(bike.position).addScaledVector(TE,6).addScaledVector(UP,1.1);v2.lerp(v1,sm(0,.3,EC));v2.lerp(GAR.cl,INS);if(OPN>0)v2.lerp(GAR.cl2,OPN)}
 if(GAR.xm){v1.copy(bike.position).addScaledVector(UP,.9);v2.lerp(v1,sm(0,.12,XG)*(1-sm(.62,1,XG)))}
 camLook.lerp(v2,1-Math.exp(-dt*12));{const dl=camLook.distanceTo(v2);if(dl>1)camLook.lerp(v2,1-1/dl)}{const pv=(GAR.ins||0)>.5?cam.position:bike.position;cam.lookAt(_lk.copy(camLook).sub(pv).applyAxisAngle(UP,yaw).add(pv))}if(window.__side==null)cam.rotateZ(-leanA*.18*intro);
 if(window.__cine!=null){cine=window.__cine;if(!window.__hold)window.__cine=null}
 
 const fov=window.__side!=null?38:VIEW===1?(cam.aspect<1?40:24):VIEW===2?(cam.aspect<1?90:78)+sf*6:(cam.aspect<1?70:50)+sf*10;if(Math.abs(cam.fov-fov)>.05){cam.fov+=(fov-cam.fov)*Math.min(1,dt*3);cam.updateProjectionMatrix()}
 {/* panneau ouvert à gauche : on décale l'image pour garder la moto au centre de la zone libre */const W=innerWidth,H=innerHeight,pr=Math.max(W*.04,16)+Math.min(470,W-32),tg=W>=760&&PNL&&VIEW!==2&&finK<.05&&window.__side==null?Math.min(pr/2,W*.22):0;
  VOF+=(tg-VOF)*Math.min(1,dt*(RM?60:2.2));const v=Math.round(VOF*2)/2;if(v!==VOFa){VOFa=v;if(v<.5)cam.clearViewOffset();else cam.setViewOffset(W,H,-v,0,W,H)}}
 vT=Math.min(1,vT+rdt*1.4);const vk=vT*vT*(3-2*vT);ub.visible=VIEW!==2;
 if(VIEW===1&&window.__side==null){const D=lerp(cam.aspect<1?15:18,cam.aspect<1?34:30,finK);v2.copy(bike.position).addScaledVector(UP,1.8).addScaledVector(tan,cam.aspect<1?.6:2.2);
  if(finK>.001){v1.copy(PE).addScaledVector(TE,(cam.aspect<1?0:7.5)-1).addScaledVector(UP,5.5);v1.y=PC.y+5.5;v2.lerp(v1,finK)}v1.copy(v2).addScaledVector(side,-D).addScaledVector(UP,2.8*D/18*(1-finK)+4.6*finK);
  vP.copy(sP).add(bike.position).lerp(v1,vk);vL.copy(sL).add(bike.position).lerp(v2,vk);cam.position.copy(vP).sub(vL).applyAxisAngle(UP,yaw*.45).add(vL);cam.lookAt(vL)}
 else if(VIEW===2&&window.__side==null){lean.updateWorldMatrix(true,false);v1.set(0,1.6-tk*.12,-.02+tk*.1);lean.localToWorld(v1);v2.copy(v1).addScaledVector(tan,12).addScaledVector(UP,-5.2);
  vP.copy(sP).add(bike.position).lerp(v1,vk);vL.copy(sL).add(bike.position).lerp(v2,vk);cam.position.copy(vP);cam.lookAt(vL);lean.getWorldQuaternion(fpQ).multiply(fpL);cam.quaternion.slerp(fpQ,vk);cam.quaternion.premultiply(_qy.setFromAxisAngle(UP,yaw*1.1))}
 else{vP.copy(cam.position);vL.copy(camLook)}
 // signs swing gently toward the camera (front or back face, both printed)
 const trk=(o,p,q0)=>{_fw.set(0,0,1).applyQuaternion(q0);const y0=Math.atan2(_fw.x,_fw.z),dx=cam.position.x-p.x,dz=cam.position.z-p.z;if(dx*dx+dz*dz>4e4){o.qt.copy(q0);return}let d=Math.atan2(dx,dz)-y0;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)>PI/2)d=Math.atan2(Math.sin(d-PI),Math.cos(d-PI));
  const yT=y0+Math.max(-.75,Math.min(.75,d));o.yc=o.yc==null?y0:o.yc+Math.atan2(Math.sin(yT-o.yc),Math.cos(yT-o.yc))*Math.min(1,rdt*2.5);o.qt.setFromAxisAngle(UP,o.yc)};
 for(const b of BB){trk(b,b.p0,b.q0);if(b2k<=.0005)b.g.quaternion.copy(b.qt)}for(const f of FACE2D)if(f.qt){trk(f,f.p0,f.q0);if(b2k<=.0005)f.g.quaternion.copy(f.qt)}
 // 2D: signs, gate banners and the name turn to face the side camera
 b2k+=((VIEW===1&&window.__side==null?1:0)-b2k)*Math.min(1,rdt*2.5);
 if(b2k>.0005||B2on){B2on=b2k>.0005;const k=b2k*b2k*(3-2*b2k);
  for(const b of BB){b.g.quaternion.copy(b.qt);b.u+=((curPj===b.j?Math.max(0,s-1.5)/L:b.i/N)-b.u)*Math.min(1,rdt*3);const uu=Math.min(.9999,Math.max(0,b.u));curve.getPointAt(uu,_pa);curve.getTangentAt(uu,_pt);_pt.cross(UP).normalize();const cs=Math.sign(-side.dot(_pt))||1;v1.copy(_pa).addScaledVector(_pt,-cs*(W+7.5));v1.y=_pa.y-2;b.g.position.lerpVectors(b.p0,v1,k);_o.position.copy(v1);_o.lookAt(v2.copy(v1).addScaledVector(side,-10));b.g.quaternion.slerpQuaternions(b.qt,_o.quaternion,k)}
  for(const G of GATES)G.g.visible=k<.35;if(ST.g)for(const c of ST.g.children)if(!c.isLight)c.visible=k<.35;
  for(const f of FACE2D){const cs=Math.sign(-side.dot(SD[f.i]))||1;v1.copy(SP[f.i]).addScaledVector(SD[f.i],-cs*f.lat);v1.y=f.p0.y+f.dy;f.g.position.lerpVectors(f.p0,v1,k);_o.position.copy(v1);_o.lookAt(v2.copy(v1).addScaledVector(side,-10));f.g.quaternion.slerpQuaternions(f.qt||f.q0,_o.quaternion,k);f.g.scale.setScalar(lerp(1,f.sc,k));if(f.bd)f.bd.visible=k<.05}
  for(const gg of FIN.groups){v1.copy(PE).addScaledVector(TE,-1).addScaledVector(side,8);v1.y=PC.y+gg.userData.y;gg.position.lerpVectors(gg.userData.p0,v1,k);_o.position.copy(v1);_o.lookAt(v2.copy(v1).addScaledVector(side,-10));gg.quaternion.slerpQuaternions(gg.userData.q0,_o.quaternion,k);gg.scale.setScalar(lerp(1,cam.aspect<1?.6:.78,k))}}
 // skill totems rise as the bike comes, campus lights up when near
 for(const q of BAL){const d=Math.abs(q.s-s),kk=sm(140,30,d);q.fl.position.y=q.H0+Math.sin(t*.45+q.ph)*.55;q.fl.rotation.z=Math.sin(t*.3+q.ph)*.03;const fk=kk*(.7+.3*Math.sin(t*23+q.ph))*(.6+.4*Math.sin(t*1.3+q.ph));q.flame.scale.set(1,.4+fk*1.4,1);q.flame.material.opacity=.25+fk*.7;q.em.emissiveIntensity=fk*.25+NIGHT*.3;q.bm.emissiveIntensity=.08+NIGHT*.35}
 for(const q of TOT){const d=q.s-s,kk=RM?1:sm(95,30,d)*(d>-160?1:sm(-260,-160,d));q.inner.position.y=-3.4*(1-kk);q.inner.visible=kk>.01;q.m.emissiveIntensity=.2+kk*.5+NIGHT*.4}
 {let nb=-1,nd=1e9;CAMPUS.forEach((b,bi)=>{const d=Math.abs(b.s-s);if(d<nd){nd=d;nb=bi}const k2=sm(120,25,d);if(b.mats)b.mats.forEach(m=>m.emissiveIntensity=k2*(.25+NIGHT*.9)+(hovB===bi?.6:0))});
  const on=nd<70&&started?CAMPUS[nb].li:[];if(String(on)!==tlOn){tlOn=String(on);tlLi.forEach((li,k)=>li.classList.toggle('on',on.includes(k)))}
  if(batOpen>=0&&(s/L<.06||s/L>.18))closeBat()}
 // name letters drop in one by one
 for(const o of LET){const tt=RM?1:Math.min(1,Math.max(0,(fT-o.userData.n*.11)/.9));o.visible=tt>0;o.position.y=o.userData.y0+(1-bounce(tt))*18;o.rotation.x=(1-tt)*(1-tt)*2.5}
 // start sequence: drone swoop, five red lights, burnout, launch
 let cb=0;if(cine>=0){cine+=rdt;const GO=3.6,on=cine<GO?Math.max(0,Math.min(5,Math.floor((cine-.6)/.6)+1)):5;
  if(cine<GO&&s-S0>3)cine=GO;
  if(on!==ST.k&&cine<GO){ST.k=on;if(on>0)beep(620,.22)}
  if(cine>=GO&&ST.k!==9){ST.k=9;beep(1240,.5);ST.lights.forEach(m=>m.emissive.setHex(0x22ff55));if(ST.pl)ST.pl.color.setHex(0x22ff55);if(s-S0<3)scrollTo({top:(.075*L-S0)/(S1-S0)*mh,behavior:'instant'})}
  ST.lights.forEach((m,k)=>m.emissiveIntensity=(cine<GO?k<on:cine<GO+3)?5:0);if(ST.pl)ST.pl.intensity=(cine<GO?on/5:cine<GO+3?1:0)*30;
  cb=cine>.4&&cine<GO+.3?1:0;if(cine>GO+3.2){cine=-1;ST.lights.forEach(m=>{m.emissive.setHex(0xff1a0a);m.emissiveIntensity=0});if(ST.pl){ST.pl.intensity=0;ST.pl.color.setHex(0xff2a10)}}}
 burn=Math.max(cb,finK>.9&&fT>1.4&&fT<4.2&&!RM?1:0);if(burn){wheels[1].rotation.x+=dt*48;lean.position.x=Math.sin(t*31)*.012}else lean.position.x=0;smoke(dt,burn*(MOB?16:30),tan);
 {const lat=lane*Math.cos(hd),rw=_rw.set(0,0,RZ);lean.localToWorld(rw);rw.y=bike.position.y;
  const sk=burn>0||(brk>.55&&spd>25)||(wh>.3&&accF>120);if(sk){const d=skL?skL.distanceTo(rw):1;if(!skL||d>.35||burn&&d>.05){if(skL&&d<3)skid(rw,v2.subVectors(rw,skL).normalize(),d+.02);else skid(rw,tan,.4);skL=(skL||new T.Vector3()).copy(rw)}}else skL=null;
  dustUpd(dt,(brk>.5&&spd>20?brk*26:0)+(Math.abs(lat)>W-1.6&&spd>15?sm(15,120,spd)*30:0)+burn*8,rw,tan,RM?0:wet*sm(12,45,spd)*(MOB?14:26),spd);
  eggUpd(dt,t,ps,lat);radUpd(dt,ps,Math.min(299,Math.round(spd*1.15)))}
 if(started&&!cfDone&&s>S1-7){cfDone=true;confetti()}else if(s<S1-60)cfDone=false;confettiUpd(dt,t);
 FW.d2=b2k>.5;if(FW.sv)FW.sv.copy(side);else FW.sv=side.clone();if(finK>.6&&!FW.on0){FW.on0=1;FW.salvo=6;FW.t=0}else if(finK<.3)FW.on0=0;
 const nr=VIEW===2?.03:.1;if(cam.near!==nr){cam.near=nr;cam.updateProjectionMatrix()}
 sky.position.copy(cam.position);dust.position.copy(bike.position);
 {const fw=_shF||(_shF=new T.Vector3());cam.getWorldDirection(fw);fw.y=0;fw.normalize().multiplyScalar(SHX*.55);fw.add(bike.position);if(PRS)fw.copy(bike.position);sunL.position.copy(fw).addScaledVector(sunV,90);sunL.position.y=Math.max(sunL.position.y,fw.y+22);sunL.target.position.copy(fw)}
 day(u);decoUpd(dt,t,u,spd);tailM.emissiveIntensity+=brk*7;fireworks(dt,finK>.6&&!RM);head.intensity*=(1-finK*.75)*(1-(GAR.pk||0));{const hk=hbK(t);if(hk){head.intensity=Math.max(head.intensity,3)*3.2;head.angle=.62}}
 if(VIEW===2){mirCam.position.copy(bike.position).addScaledVector(tan,-1.15).addScaledVector(UP,1.25);v1.copy(bike.position).addScaledVector(tan,-30).addScaledVector(UP,.9);mirCam.lookAt(v1);mirM.map=mirRT.texture;mirM.color.setHex(0x9aa0a8)}else{mirM.map=null;mirM.color.setHex(0x1a1d22)}mirM.needsUpdate=mirM.userData.v!==VIEW;mirM.userData.v=VIEW;
 // particles
 spawn+=dt*(4+spd*.25);const ex=v1.set(.17,.18,-.36);
 while(spawn>1){spawn--;const q=puffs.find(o=>o.userData.l<=0);if(!q)break;lean.localToWorld(q.position.copy(ex));q.userData.l=1;q.userData.v=new T.Vector3((rnd()-.5)*.6,.5+rnd()*.5,0).addScaledVector(tan,-spd*.04)}
 puffs.forEach(o=>{if(o.userData.l<=0){o.material.opacity=0;return}o.userData.l-=dt*1.3;o.position.addScaledVector(o.userData.v,dt);const a=1-o.userData.l;o.scale.setScalar(.25+a*.9);o.material.opacity=Math.max(0,o.userData.l)*.2;o.material.color.setScalar(lerp(.9,.25,NIGHT))});
 lineM.opacity=RM?0:sm(.6,1,sf)*(.12+NIGHT*.3);
 for(let i=0;i<NL;i++){const d=ld[i];d[2]+=spd*dt*.9;if(d[2]>-2)d[2]=-75;lp.set([d[0],d[1],d[2],d[0],d[1],d[2]-2-sf*6],i*6)}lg.attributes.position.needsUpdate=true;
 flags.forEach((f,i)=>{const a=f.geometry.attributes.position;for(let k=0;k<a.count;k++){const x=a.getX(k);a.setZ(k,Math.sin(t*6+x*3+i)*.18*(x+.9))}a.needsUpdate=true;f.geometry.computeVertexNormals()});
 clouds.children.forEach(c=>{c.position.x+=c.userData.v*dt;});dust.rotation.y=t*.02;
 // UI
 smx+=(mx-smx)*Math.min(1,dt*3);smy+=(my-smy)*Math.min(1,dt*3);root.style.setProperty('--mx',(-smx*14).toFixed(1)+'px');root.style.setProperty('--my',(-smy*10).toFixed(1)+'px');
 const uf=s/L;let act=null;for(const sc of SECS){const on=uf>=sc.a&&uf<sc.b;panels[sc.id].classList.toggle('on',on&&started&&!(cine>=0&&cine<3.6));if(!on)panels[sc.id].classList.remove('open');if(on)act=sc.id}
 let j=-1;for(let k=0;k<PF.length;k++)if(uf>PF[k]-.0285&&uf<PF[k]+.0085){j=k;break}if(!started)j=-1;if(j!==curPj)setPj(j);
 if(j>=0)act='projets';navB.forEach(b=>b.classList.toggle('on',b.dataset.id===act));window.__act=act;PNL=started&&(act||j>=0)&&!(cine>=0&&cine<3.6)?1:0;
 const kmh=Math.min(299,Math.round(spd*1.15));kmhE.textContent=kmh;garc.setAttribute('stroke-dasharray',(kmh/299*100).toFixed(1)+' 100');ndl.setAttribute('transform',`rotate(${-120+kmh/299*240} 95 85)`);
 gearE.textContent=kmh<2?'N':Math.min(6,1+Math.floor(kmh/48));if(t-dashL>.1){dashL=t;if(started&&cine<0)PST.run(p,Math.abs(vel)<400);PREV(uf);drawDash(kmh,gearE.textContent,Math.max(kmh<2?.08:((kmh%48)/48)*.8+.2,burn*(.6+.38*Math.abs(Math.sin(t*3.7)))),brk>.3)}odoE.textContent=((s-S0)/1000*4).toFixed(2).replace('.',',')+' km';
 MM(t,uf,hd);mdone.setAttribute('width',(4+toProg(s/L)*1000).toFixed(1));
 if(eng&&AC){const rpm=Math.max(kmh<2?.04:((kmh%48)/48)*.8+.2,burn*(.6+.38*Math.abs(Math.sin(t*3.7)))),rv=1150+rpm*9300,ct=AC.currentTime,thr=Math.max(burn,sm(-20,160,acc*(dirT<0?-1:1)));
  eng.st.rT=rv;eng.st.thr=thr;eng.g.gain.setTargetAtTime(sound?(.32+thr*.12+burn*.1)*(1-(GAR.pk||0)):0,ct,.12);
  eng.pop-=dt;if(sound&&!RM&&rpm>.45&&acc*(dirT<0?-1:1)<-60&&eng.pop<0){eng.pop=.08+Math.random()*.25;boom(0,.07+Math.random()*.08)}}
 WU.value=RM?0:t+Math.sin(t*.31)*1.3;cam.getWorldDirection(v2);GF.uC.value.set(cam.position.x+v2.x*GT*.3,cam.position.z+v2.z*GT*.3);
 {const sp=v2.copy(cam.position).addScaledVector(sunV,1000).project(cam);cam.getWorldDirection(v1);const vis=(1-NIGHT)*(v1.dot(sunV)>0?1:0)*sm(1.5,.7,Math.max(Math.abs(sp.x),Math.abs(sp.y)))*(started||true?1:0);
  grM.uniforms.sp.value.set(sp.x*.5+.5,sp.y*.5+.5);finM.uniforms.grK.value=vis*.1;finM.uniforms.flK.value=vis*.1}
 finM.uniforms.spd.value=RM?0:sf;finM.uniforms.time.value=t;
 render();if(radQ)radSnap(radQ);if(RUN.pc)postcard(RUN.pc)}

/* ---------- boot ---------- */
const goB=$('#go'),muteB=$('#mute');
const SFX=MOB?'_m.webp':'.webp';const ESFX=QL<2?'_s.png':'.png';
const opt=p=>p.catch(e=>{console.warn(e);return null});
/* modèles allégés : sommets quantifiés (positions/UV en 16 bits, normales en 8 bits), remis en flottants ici */
function unq(j){const q=Uint8Array.from(atob(j._qb),c=>c.charCodeAt(0)),bin=new Uint8Array(j.buffers[0].byteLength),qb=q.buffer;
 for(const e of j._q){if(e.t==='raw'){bin.set(q.subarray(e.s,e.s+e.n),e.o);continue}const f=new Float32Array(bin.buffer,e.o,e.n/4),c=e.c,m=f.length/c;
  if(e.t==='u16'){const u=new Uint16Array(qb,e.s,f.length);for(let i=0;i<m;i++)for(let k=0;k<c;k++)f[i*c+k]=e.mn[k]+u[i*c+k]/65535*e.r[k]}
  else{const u=new Int8Array(qb,e.s,f.length);for(let i=0;i<m;i++){const x=u[i*3]/127,y=u[i*3+1]/127,z=u[i*3+2]/127,l=Math.hypot(x,y,z)||1;f[i*3]=x/l;f[i*3+1]=y/l;f[i*3+2]=z/l}}}
 delete j._q;delete j._qb;return bin}
const NONRM=/^(grass|celandine)/;
async function glb(GL,n){const j=await (await fetch('assets/'+n+'/'+n+'.q.json')).json();const bin=unq(j);delete j.buffers[0].uri;if(NONRM.test(n))for(const m of j.materials)delete m.normalTexture;
 const js=new TextEncoder().encode(JSON.stringify(j));const jl=(js.length+3)&~3,bl=(bin.length+3)&~3,buf=new ArrayBuffer(12+8+jl+8+bl),dv=new DataView(buf),u8=new Uint8Array(buf);
 dv.setUint32(0,0x46546C67,true);dv.setUint32(4,2,true);dv.setUint32(8,buf.byteLength,true);dv.setUint32(12,jl,true);dv.setUint32(16,0x4E4F534A,true);u8.fill(32,20,20+jl);u8.set(js,20);
 dv.setUint32(20+jl,bl,true);dv.setUint32(24+jl,0x004E4942,true);u8.set(bin,28+jl);return GL.parseAsync(buf,'assets/'+n+'/')}
async function boot(){
 const LM=new T.LoadingManager();LM.onProgress=(u,l,t)=>prog(5+l/t*78);
 const TL=new T.TextureLoader(LM),GL=new GLTFLoader(LM);
 // les images arrivent pendant que la scène se construit et que les shaders compilent : on ne les attend (IMG) que juste avant la première image
 const IMG=[],tq=f=>{let t;IMG.push(new Promise(r=>{t=TL.load('assets/'+f,r,undefined,()=>{console.warn('image',f);r()})}));return t};
 const lt=(f,srgb=true)=>{const t=tq(f);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=ANI;return t};
 const bg=f=>{const t=tq(f);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t};
 const hd=f=>TL.loadAsync('assets/'+f).then(t=>{t.wrapS=T.RepeatWrapping;t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;return t});
 const fonts=Promise.race([document.fonts?Promise.all([document.fonts.load('800 80px "Saira Condensed"'),document.fonts.load('italic 900 80px "Saira Condensed"'),document.fonts.load('600 30px Saira')]):Promise.resolve(),new Promise(r=>setTimeout(r,2500))]);
  const r=await Promise.all([lt('aerial_grass_rock_diffuse.webp'),lt('aerial_grass_rock_nor_gl.webp',false),lt(QL>0?'ph/marble_cliff_03_diff.webp':'rock_face_diffuse.webp'),lt(QL>0?'ph/asphalt_01_diff'+(QL<2?'_s':'')+'.webp':'asphalt_02_diffuse.webp'),lt(QL>0?'ph/asphalt_01_nor_gl.webp':'asphalt_02_nor_gl.webp',false),lt(QL>0?'ph/asphalt_01_rough.webp':'asphalt_02_rough.webp',false),lt('gravel_road_diffuse.webp'),
  bg('alps_field_bg_m.webp'),null,null,hd('alps_field_env_s.png'),null,null,
  opt(glb(GL,'grass_medium_01')),null,null,null,null,
  lt('fir_imp_col_s.webp'),lt('fir_imp_nor_s.webp',false),lt('grass_cards.webp'),Promise.resolve(null),fonts]);
 Object.assign(TX,{grass:r[0],grassN:r[1],rock:r[2],asph:r[3],asphN:r[4],asphR:r[5],grav:r[6]});{const t=new T.DataTexture(new Uint8Array([128,128,255,255]),1,1);t.needsUpdate=true;TX.gravN=t;TX.gravMs=[];if(QL>0)new T.TextureLoader().loadAsync('assets/gravel_road_nor_gl.webp').then(n=>{n.wrapS=n.wrapT=T.RepeatWrapping;n.anisotropy=ANI;TX.gravN=n;for(const m of TX.gravMs){n.repeat.copy(m.map.repeat);m.normalMap=n}}).catch(()=>{})}
 const sc_=i=>r[i]&&r[i].scene;Object.assign(MODELS,{grass:sc_(13)});Object.assign(TX,{imp:r[18],impN:r[19],gcard:r[20]});if(r[20])r[20].wrapS=r[20].wrapT=T.ClampToEdgeWrapping;for(const q of[r[18],r[19]])q.wrapS=q.wrapT=T.ClampToEdgeWrapping;
 {const mt=(f,c)=>{const t=tq(f);if(c)t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.minFilter=T.LinearFilter;t.generateMipmaps=false;HIRES.push([t,f.replace('_s','')]);return t};Object.assign(skyMat.uniforms,{mC:{value:mt('mt_col_s.webp',1)},mN:{value:mt('mt_nor_s.webp')},mtK:{value:1}})}
 ['d0','d1','d2'].forEach((k,i)=>{skyMat.uniforms[k].value=r[7];envMat.uniforms[k].value=r[10]});envMat.uniforms.rg.value=1;
 const skies=()=>{if(QL===2)new T.TextureLoader().loadAsync('assets/alps_field_env.png').then(e=>{e.wrapS=T.RepeatWrapping;e.minFilter=e.magFilter=T.NearestFilter;e.generateMipmaps=false;try{R.initTexture(e)}catch(_){}envMat.uniforms.d0.value=e;envK=-1}).catch(()=>{});[['d1','champagne_castle_1'],['d2','rogland_clear_night']].forEach(([k,n])=>{const L2=new T.TextureLoader();Promise.all([L2.loadAsync('assets/'+n+'_bg'+SFX),L2.loadAsync('assets/'+n+'_env'+ESFX)]).then(([b,e])=>{b.colorSpace=T.SRGBColorSpace;b.wrapS=T.RepeatWrapping;b.minFilter=T.LinearFilter;b.generateMipmaps=false;e.wrapS=T.RepeatWrapping;e.minFilter=e.magFilter=T.NearestFilter;e.generateMipmaps=false;try{R.initTexture(b);R.initTexture(e)}catch(_){}skyMat.uniforms[k].value=b;envMat.uniforms[k].value=e;envK=-1}).catch(()=>{})})};
 prog(88);await new Promise(res=>setTimeout(res,30));
 {const done=new Set();bike.traverse(o=>{if(!o.isMesh)return;for(const m of[].concat(o.material)){if(!m||!m.isMeshStandardMaterial||done.has(m))continue;done.add(m);const ob=m._obc,ck=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,r){if(ob)ob.call(this,sh,r);sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n#ifdef FOG_EXP2\n{vec3 vv=normalize(vViewPosition);float fr=pow(1.-clamp(dot(normal,vv),0.,1.),3.);vec3 sd=normalize((viewMatrix*vec4(fogSunD,0.)).xyz);float bk=max(dot(sd,-vv),0.);reflectedLight.indirectSpecular+=fogSunC*fr*(.3+1.4*bk);}\n#endif')};
  m.customProgramCacheKey=function(){return (ck?ck.call(this):'')+'|rim'};m.needsUpdate=true}})}
 for(const f of[build,gates,startGate,billboards,tunnel,campus,balloons,pitlane,finale,eggBuild,radBuild,pedBuild,tollBuild]){f();await breathe()}for(const _ of deco())await breathe();splitStatic(T,S);prog(100);await breathe();
 // bouton utilisable tout de suite ; le ciel vient avant les shaders, sinon chaque matière est compilée deux fois (sans puis avec reflets)
 goB.disabled=muteB.disabled=false;goB.textContent='Démarrer le moteur';goB.focus();
 // modèles secondaires : demandés une fois la scène construite, ils ne disputent plus le réseau aux premiers fichiers
 const GL2=new GLTFLoader(),lateP=Promise.all([opt(glb(GL2,'grass_medium_02')),opt(glb(GL2,'celandine_01')),opt(glb(GL2,'fern_02')),opt(glb(GL2,'rock_moss_set_01'))]);
 // lien direct vers une section : on ne sait pas quelle partie de la route sera vue d'abord, tout est préparé
 const STG=stager(T,R,S,cam,()=>rtM,240),ST0=location.hash.length>1?null:SP[0],NEAR=[];window.__stg=STG;
 const wP=new Promise(r=>requestAnimationFrame(()=>setTimeout(r))).then(()=>{day(0);updEnv(0,true);return STG.near(ST0)});
 const iP=import('./interact.js').then(m=>m.default({T,S,R,cam,PI,V,UP,W,SP,SD,TG,N,L,at,tex,emis,graph,BAL,PIT,PICK,ACT,ONF,FACE2D,PROJ,PF,enterPR,goF,toast,RM,MOB:MOBUI,$,visit,VIS,state:()=>({s,u:s/L,started,view:VIEW,pr:PRD.on,bike:bike.position,lane})})).catch(e=>console.warn('interact',e));
 // rien n'est dessiné tant que les shaders compilent en parallèle et que les textures montent par tranches : la page de départ reste fluide
 const rP=Promise.all([wP,iP,...IMG]).then(([l])=>{NEAR.push(...l);updEnv(0,true);return STG.near(ST0)}).then(l=>uploadTextures(R,NEAR.concat(l))).catch(e=>console.warn('warm',e)).then(()=>{try{finM.uniforms.grK.value=.1;finM.uniforms.spd.value=0;render()}catch(e){console.warn('1re image',e)}BLD.rdy=true;skies()});
 cam.position.copy(SP[0]).add(V(-3,1.2,-5));camLook.copy(SP[0]);
 scrollTo(0,0);requestAnimationFrame(frame);
 rP.then(()=>STG.far(()=>bike.position,l=>uploadTextures(R,l,5))).then(()=>lateP).then(async L4=>{const old=new Set(S.children);const q=i=>L4[i]&&L4[i].scene;Object.assign(MODELS,{grass2:q(0),flower:q(1),fern:q(2),rocks:q(3)});try{BLD.late&&BLD.late()}catch(e){console.warn('late',e)}const nw=S.children.filter(o=>!old.has(o)&&o.visible);for(const o of nw)o.visible=false;await warmA();await uploadTextures(R,S);for(const o of nw)o.visible=true}).then(()=>new Promise(r=>(window.requestIdleCallback||(f=>setTimeout(f,60)))(r,{timeout:1500}))).then(()=>{TC.scan();HIRES.unshift([TX.imp,'fir_imp_col.webp'],[TX.impN,'fir_imp_nor.webp'],[r[7],'alps_field_bg.webp']);return hires()});
 const idle=window.requestIdleCallback||(f=>setTimeout(f,1));setTimeout(()=>idle(()=>PRJ.forEach((p,j)=>{if(!PMOD[p.k])import('./env/'+p.k+'.js').then(m=>PMOD[p.k]=PMOD[p.k]||m).catch(()=>{})})),9000);
/* lien direct vers une section (#parcours, #competences…) : on y va sans la cinématique de départ */
 const HS={parcours:'parcours',competences:'comp',projets:'projets',services:'services',contact:'contact'},HR=Object.fromEntries(Object.entries(HS).map(([k,v])=>[v,k]));
 window.ltHash=()=>HR[window.__act]?'#'+HR[window.__act]:'';
 const go=snd=>{audio(snd);started=true;document.body.classList.add('go');const S=SECS.find(x=>x.id===HS[location.hash.slice(1)]);if(S){cine=-1;setTimeout(()=>window.__to(S.a+.006),30)}else if(/^#projet-\d+$/.test(location.hash)){const j=+location.hash.slice(8)-1;if(j>=0&&j<PROJ.length){cine=-1;setTimeout(()=>{window.__to(PF[j]-.02);setTimeout(()=>enterPR(j),300)},30)}}else if(!RM)cine=0;$('#start').classList.add('off')};
 const st=(b,snd)=>{if(goB.disabled)return;goB.disabled=muteB.disabled=true;if(!BLD.rdy)b.textContent='Préparation…';rP.then(()=>go(snd))};
 goB.onclick=()=>st(goB,true);muteB.onclick=()=>st(muteB,false)}
const MODELS={},BLD={};
/* qualité haute : on démarre avec les versions légères, puis les grandes images les remplacent une à une, sans bloquer (sauf connexion lente ou économie de données) */
async function hires(){const n=navigator.connection;if(QL<2||n&&(n.saveData||/2g|3g/.test(n.effectiveType||'')))return;
 for(const[t,f]of HIRES)try{const i=new Image();i.src='assets/'+f;await i.decode();await new Promise(r=>(window.requestIdleCallback||(f=>setTimeout(f,60)))(r,{timeout:1500}));t.dispose();t.image=i;t.needsUpdate=true;R.initTexture(t)}catch(e){console.warn('hires',f)}}
/* shader warm-up: compile every program and upload every texture during loading, so the launch does not stall */
function warm(sc=S,c=cam){const hid=[],seen=new Set();sc.traverse(o=>{if(!o.visible){hid.push(o);o.visible=true}});
 const rt=R.getRenderTarget();R.setRenderTarget(rtM);try{R.compile(sc,c);R.render(sc,c)}catch(e){}R.setRenderTarget(rt);
 const tx=v=>{if(v&&v.isTexture&&!v.isRenderTargetTexture&&!seen.has(v)&&v.image){seen.add(v);try{R.initTexture(v)}catch(e){}}};
 sc.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of ms){for(const k in m)tx(m[k]);if(m.uniforms)for(const k in m.uniforms)tx(m.uniforms[k].value)}});
 hid.forEach(o=>o.visible=false)}
window.__warm=warm;
/* compilation parallèle (KHR_parallel_shader_compile) : le navigateur reste fluide pendant le chargement */
async function warmA(sc=S,c=cam){const hid=[];sc.traverse(o=>{if(!o.visible){hid.push(o);o.visible=true}});
 const rt=R.getRenderTarget();R.setRenderTarget(rtM);let p=null;try{p=R.compileAsync&&R.compileAsync(sc,c)}catch(e){}R.setRenderTarget(rt);hid.forEach(o=>o.visible=false);
 if(p)try{await Promise.race([p,new Promise(r=>setTimeout(r,20000))])}catch(e){}}
boot().catch(e=>{goB.textContent='Erreur de chargement 3D';const p=document.createElement('p');p.textContent=String(e&&e.message||e).slice(0,160);p.style.cssText='font-size:13px;opacity:.7';goB.parentNode.after(p);console.error(e)});
}
}

