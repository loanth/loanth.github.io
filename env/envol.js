/* Le monde réagit à la moto : oiseaux posés au bord de la route qui s'envolent à son approche, feuilles et papiers soulevés derrière elle.
   Deux dessins en tout : chaque oiseau et chaque feuille calcule son trajet dans le shader à partir de son heure de départ. */
const TAU=Math.PI*2;
/* oiseaux : [couleurs du dos, ventre, bec, taille, groupes, par groupe] ; souffle : [couleurs, taille, nombre par mètre] */
export const ESP={
 ktube:{oi:[[0x5a606c,0x7c828e,0x484c58],0x9098a4,0x2a2a2e,.34,6,7],so:[[0xe8e6e0,0xd8d0f0,0xf4c0e0],.16,.5]},
 osteo:{oi:[[0xf4f2ec,0xe8e4da],0xffffff,0xd88a30,.36,5,6],so:[[0xf8c4d8,0xf4a8c4,0xffe8f0],.11,1.3]},
 syncup:{oi:[[0x7a5a3c,0x8c6a48,0x5c4430],0xd8c8b0,0x3a3026,.24,6,9],so:[[0xf8c4d8,0xe8a030,0xffffff,0x9ac860],.11,1]},
 kitar:{oi:[[0x17181c,0x202228],0x1c1d22,0x101012,.5,5,5]},
 wonders:{oi:[[0xf0ece2,0xb8b4ac],0xffffff,0xc07050,.34,6,7]},
 gestimmo:{oi:[[0x1a1b20,0x24262c],0x202126,0x141416,.44,5,6],so:[[0xd8702a,0xe8a030,0xb83a22,0xc89040],.16,1.6]},
 cloud:{oi:[[0xffffff,0xf0f4fa],0xffffff,0xe0a040,.36,5,7]},
 plantes:{oi:[[0xd82a20,0x1e7ad0,0x20a850,0xf0b020],0xf0c030,0x2a2620,.42,6,5],so:[[0x5a8a30,0x88a840,0xb09038],.17,1]},
 jeux:{oi:[[0xffd23c,0xff8ab0,0x5ac8ff],0xffffff,0xff8a20,.38,5,6],cube:1},
 bbow:{oi:[[0xaab2bc,0x98a2ae],0xffffff,0xf0a020,.48,6,6]},
 compte:{oi:[[0x2c2024,0x3a2a2c],0x4a3634,0x1a1214,.34,5,6]},
 echecs:{oi:[[0xf6f2ec,0x1e1c24],0xe0dce4,0xc08a40,.36,5,8],so:[[0xf0b0d0,0xffd8e8,0xd8b0f0],.11,1]}};
export default function envol(G){const {T,PRD,RM,QL}=G;let c=null,O=null,S=null,last=0;
 /* oiseau d'un mètre, tourné vers +z ; w : place sur l'aile (0 au corps, 1 au bout), zo : 0 dos, 1 ventre, 2 bec et pattes */
 const oiseau=cube=>{const P=[],N=[],W=[],Z=[],I=[],put=(g,z,f)=>{const o=P.length/3,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));W.push(0);Z.push(typeof z==='function'?z(p.getY(i)):z)}const x=g.index;for(let i=0;i<(x?x.count:p.count);i++)I.push(o+(x?x.getX(i):i))},
   sp=(a,b,d,x,y,z,rx,zo)=>put((cube?new T.BoxGeometry(a*1.7,b*1.7,d*1.7):new T.SphereGeometry(1,QL?12:8,QL?8:6).scale(a,b,d)).rotateX(rx).translate(x,y,z),zo);
  sp(.15,.16,.34,0,.34,0,-.3,y=>y<.31?1:0);sp(.1,.1,.11,0,.57,.29,0,0);sp(.07,.1,.09,0,.47,.24,.4,y=>y<.44?1:0);put(new T.ConeGeometry(.028,.13,5).rotateX(Math.PI/2).translate(0,.56,.44),2);put(new T.BoxGeometry(.15,.025,.34).rotateX(.24).translate(0,.25,-.44),0);
  for(const e of[-1,1])put(new T.CylinderGeometry(.012,.012,.22,4).translate(e*.06,.11,.02),2);
  for(const e of[-1,1]){const o=P.length/3,n=QL?5:3;for(let i=0;i<=n;i++){const k=i/n,ch=.34*(1-k*k*.75),x=e*(.1+.85*k);for(const q of[.45,-.55]){P.push(x,.4,.06+q*ch-.1*k*k);N.push(0,1,0);W.push(k*.999+.001);Z.push(0)}if(i<n){const a=o+i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}}
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('w',new T.Float32BufferAttribute(W,1));g.setAttribute('zo',new T.Float32BufferAttribute(Z,1));g.setIndex(I);return g};
 const LUM='uniform vec3 sv,cs,ca;vec3 lum(vec3 n,vec3 c){return c*(ca*(.75+.25*n.y)+cs*max(0.,dot(n,sv)));}';
 const uL=()=>({sv:{value:new T.Vector3(0,1,0)},cs:{value:new T.Color(1,1,1)},ca:{value:new T.Color(.5,.5,.5)}});
 const nuee=e=>{const [dos,ven,bec,ta,ng,nb]=e.oi,n=ng*nb,g=oiseau(e.cube),a=new Float32Array(n*4),b=new Float32Array(n*4),cl=new Float32Array(n*3),k=new T.Color(),F=[];
  for(let q=0;q<ng;q++){const u=.075+.86*(q+.5*Math.random())/ng,i=Math.round(u*c.NP),s=q%2?1:-1,p=c.SPp[i],d=c.SDp[i],t=c.TGp[i],cx=p.x+d.x*s*(c.W-.7),cz=p.z+d.z*s*(c.W-.7),L=[];
   for(let j=0;j<nb;j++){const o=q*nb+j,al=(Math.random()-.5)*6.5,la=(Math.random()-.5)*2.6,x=cx+t.x*al+d.x*la,z=cz+t.z*al+d.z*la;a.set([x,c.dh(x,z)+.03,z,Math.random()*TAU],o*4);b.set([1e9,Math.random(),0,1],o*4);k.set(dos[o%dos.length]);cl.set([k.r,k.g,k.b],o*3);L.push(o)}F.push({x:cx,z:cz,s,d,t,L,t0:0})}
  const A=new T.InstancedBufferAttribute(a,4),B=new T.InstancedBufferAttribute(b,4).setUsage(T.DynamicDrawUsage);g.setAttribute('ia',A);g.setAttribute('ib',B);g.setAttribute('ic',new T.InstancedBufferAttribute(cl,3));g.instanceCount=n;
  const U={t:{value:0},ta:{value:ta*1.3},vt:{value:new T.Color(ven)},bc:{value:new T.Color(bec)},...uL()},m=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:`attribute float w,zo;attribute vec4 ia,ib;attribute vec3 ic;uniform float t,ta;uniform vec3 vt,bc;${LUM}varying vec3 vC;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
void main(){float e=max(0.,t-ib.x),f=smoothstep(0.,.3,e),sd=sign(position.x),h=fract(ib.y*7.7);vec3 v=position,n=normal;
if(w>0.){float b=sin(e*(21.+5.*h)+h*6.)*(.95-.35*smoothstep(2.,5.,e)),x=abs(v.x);vec3 o=vec3(sd*(.1+(x-.1)*cos(b)),v.y+(x-.1)*sin(b),v.z),p=vec3(sd*(.155-.07*w),.4-.07*w,v.z*.75-.06-.3*w);v=mix(p,o,f);n=normalize(mix(vec3(sd,.5,0.),vec3(-sin(b)*sd,cos(b),0.),f));}
else if(zo>1.5&&v.y<.24)v.y=mix(v.y,.24,f);
float q=floor(t*(.25+.3*h)+ib.y*9.),pi=(smoothstep(.35,.8,sin(t*(1.1+h)+ib.y*40.))*.75+.05*sin(t*9.+h*9.)*h)*(1.-f)-.25*f;v.yz=r2(pi)*(v.yz-vec2(.22,0.))+vec2(.22,0.);n.yz=r2(pi)*n.yz;
float a=mix(ia.w+1.6*fract(sin(q*12.9+ib.y*78.)*43758.5),atan(ib.z,ib.w),f);v.xz=r2(-a)*v.xz;n.xz=r2(-a)*n.xz;
float s=e*(2.4+2.*h)+e*e*.75;vec3 p=ia.xyz+vec3(ib.z*s,e*(1.5+1.3*h)+.35*e*e*smoothstep(.0,1.,e)*.6+.25*sin(e*3.+h*9.)*f,ib.w*s);
v*=ta*(.9+.2*h)*(1.-smoothstep(8.,10.,e));vC=lum(normalize(n),zo>1.5?bc:zo>.5?vt:ic*(1.-.35*w*w));gl_Position=projectionMatrix*viewMatrix*vec4(p+v,1.);}`,fragmentShader:'varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}'});
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.userData.dyn=o.userData.nw=1;c.P.add(o);return{F,B,U,o}};
 const souffle=e=>{const [cs,ta,dm]=e.so,n=QL>1?110:60,g=new T.InstancedBufferGeometry(),a=new Float32Array(n*4),b=new Float32Array(n*4),cl=new Float32Array(n*3),k=new T.Color();g.setAttribute('position',new T.Float32BufferAttribute([0,0,-.6,.3,.09,-.1,-.3,.09,-.1,0,.02,0,.2,.05,.34,-.2,.05,.34,0,.0,.62],3));g.setIndex([0,3,1,0,2,3,3,4,1,3,2,5,3,6,4,3,5,6]);
  for(let i=0;i<n;i++){a[i*4+3]=-1e9;k.set(cs[i%cs.length]);cl.set([k.r,k.g,k.b],i*3)}const A=new T.InstancedBufferAttribute(a,4).setUsage(T.DynamicDrawUsage),B=new T.InstancedBufferAttribute(b,4).setUsage(T.DynamicDrawUsage);g.setAttribute('ia',A);g.setAttribute('ib',B);g.setAttribute('ic',new T.InstancedBufferAttribute(cl,3));g.instanceCount=n;
  const U={t:{value:0},ta:{value:ta},...uL()},m=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:`attribute vec4 ia,ib;attribute vec3 ic;uniform float t,ta;${LUM}varying vec3 vC;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
void main(){float e=t-ia.w,h=ib.w,L=2.1+1.3*h,k=clamp(e/L,0.,1.),air=sin(3.1416*pow(k,.62));vec3 v=position*ta*(.7+.6*h),n=vec3(0.,1.,0.);float a=(e*(5.+6.*h)+h*40.)*(1.-k*k*.5)*step(k,.999)+h*40.*step(.999,k);v.yz=r2(a*air)*v.yz;n.yz=r2(a*air)*n.yz;v.xz=r2(h*30.+e*2.*air)*v.xz;
float d=(1.-exp(-1.7*e))/1.7;vec3 p=ia.xyz+vec3(ib.x*d,.03+ib.y*air,ib.z*d)+vec3(sin(e*5.+h*20.),0.,cos(e*4.3+h*31.))*.28*air;
v*=step(0.,e)*smoothstep(0.,.1,e)*(1.-smoothstep(5.,7.,e));vC=lum(n.y<0.?-n:n,ic);gl_Position=projectionMatrix*viewMatrix*vec4(p+v,1.);}`,fragmentShader:'varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}'}),o=new T.Mesh(g,m);o.frustumCulled=false;o.userData.dyn=o.userData.nw=1;c.P.add(o);return{A,B,U,o,n,dm,i:0,r:0}};
 const jour=(U,l)=>{U.sv.value.copy(l.sv);U.cs.value.copy(l.cs);const a=U.ca.value.copy(l.ca),g=(a.r*.3+a.g*.5+a.b*.2)*1.35;a.setRGB(a.r+(g-a.r)*.7,a.g+(g-a.g)*.7,a.b+(g-a.b)*.7)};
 return{monde(ctx,k){c=ctx;O=S=null;const e=ESP[k];if(!e)return;if(e.oi&&QL>0)O=nuee(e);if(e.so&&QL>0&&!RM)S=souffle(e)},fin(){c=O=S=null},get etat(){return{O,S}},
  /* l : soleil {sv, cs, ca} ; son(distance latérale, force) au moment de l'envol */
  image(t,dt,b,l,son){if(!c)return;const v=PRD.v,q=PRD.sens<0?-1:1;if(O){jour(O.U,l);O.U.t.value=RM?1:t;if(!RM&&!PRD.vis)for(const f of O.F){const x=f.x-b.x,z=f.z-b.z,d=Math.hypot(x,z);if(f.t0){if(d>75&&t-f.t0>11){f.t0=0;for(const i of f.L)O.B.setX(i,1e9);O.B.needsUpdate=true}continue}
     if(d<7+Math.abs(v)*.75&&Math.abs(v)>.8){f.t0=t;for(const i of f.L){const a=.5+Math.random()*.7,g=(.55+.7*Math.random())*Math.sign(v)*q,X=f.d.x*f.s*a+f.t.x*g,Z=f.d.z*f.s*a+f.t.z*g,n=Math.hypot(X,Z)||1;O.B.setXYZW(i,t+Math.random()*.45,O.B.getY(i),X/n,Z/n)}O.B.needsUpdate=true;if(son)son(f.s*q,1)}}}
   if(S){jour(S.U,l);S.U.t.value=t;if(!PRD.vis&&Math.abs(v)>4){S.r+=Math.min(1.2,Math.abs(v)*dt)*S.dm*Math.min(1,(Math.abs(v)-3)/9);const i=Math.max(0,Math.min(c.NP,Math.round(PRD.u*c.NP))),a=c.TGp[i],s=c.SDp[i],w=q*Math.sign(v);while(S.r>1){S.r--;const j=S.i=(S.i+1)%S.n,e=(Math.random()-.5)*2,o=e*1.5,r=-.6-Math.random()*1.6;const x=b.x+a.x*r*w+s.x*o,z=b.z+a.z*r*w+s.z*o,f=.18*Math.abs(v)+.6;S.A.setXYZW(j,x,c.dh(x,z),z,t);S.B.setXYZW(j,a.x*w*f+s.x*e*2.2,.35+Math.random()*.06*Math.abs(v)+.25,a.z*w*f+s.z*e*2.2,Math.random());S.A.needsUpdate=S.B.needsUpdate=true}}}}}}
