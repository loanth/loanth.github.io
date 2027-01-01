/* Son des mondes, tout en WebAudio (aucun fichier) et calé sur l'image : roulement selon la chaussée et la vitesse, vent qui suit les mêmes
   rafales que les particules, ambiance propre à chaque monde, évènements placés à gauche ou à droite, feux qui crépitent de près,
   souffle au passage des écrans, accord à l'arrivée, écho dans la mine et en ville. */
import {AIR} from './cine.js';
/* sol : [fréquence, largeur, force, grain] ; vent : [force à l'arrêt, avec la vitesse] ; fond : [type, fréquence, Q, force, lenteur de la houle] ; ev : [sorte, pause min, pause max, force] ; echo : [durée, part] ; ar : accord d'arrivée */
const SONS={
 ktube:{sol:[1500,.5,.5,0],mouille:1,vent:[.05,.5],fond:[['bandpass',3800,.4,.05,0],['lowpass',160,.5,.28,.07]],ev:[['klaxon',9,22,.05],['goutte',.5,1.6,.05]],echo:[1.3,.22],ar:[220,277,330,415]},
 osteo:{sol:[900,.7,.7,1],vent:[.09,.5],fond:[['bandpass',2600,.6,.035,.11]],ev:[['oiseau',2,6,.06],['carillon',5,12,.05],['bambou',9,16,.11]],echo:[1.8,.16],ar:[294,330,440,494]},
 syncup:{sol:[1000,.6,.45,0],vent:[.1,.5],fond:[['bandpass',2200,.5,.03,.13]],ev:[['oiseau',1.2,4,.07],['abeille',6,14,.03]],echo:[1.1,.08],ar:[262,330,392,523]},
 kitar:{sol:[620,.6,.85,1],vent:[.24,.7],fond:[['bandpass',420,2.2,.1,.09]],ev:[['rapace',10,22,.05],['caillou',5,13,.07]],echo:[2.6,.26],ar:[165,220,247,330]},
 wonders:{sol:[760,.6,.75,1],vent:[.16,.55],fond:[['bandpass',5200,6,.02,.6]],ev:[['oiseau',3,8,.05],['carillon',12,24,.04]],echo:[2.1,.18],ar:[196,294,370,440]},
 gestimmo:{sol:[420,.9,.85,2],vent:[.17,.55],fond:[['bandpass',3000,.4,.05,.1]],ev:[['oiseau',3,8,.05],['cloche',16,30,.06],['bois',5,12,.07]],echo:[1.3,.12],ar:[247,311,370,494]},
 cloud:{sol:[1800,.4,.22,0],vent:[.28,.85],fond:[['bandpass',700,1.2,.08,.06]],ev:[['carillon',4,10,.04]],echo:[3.4,.34],ar:[330,415,494,622]},
 plantes:{sol:[520,.6,.7,1],vent:[.06,.4],fond:[['bandpass',5600,9,.05,.9],['bandpass',1500,.4,.035,.05]],ev:[['oiseau',.7,2.6,.08],['grenouille',2,6,.05],['goutte',1,3,.06],['rapace',12,26,.03]],echo:[1.5,.2],ar:[220,262,330,392]},
 jeux:{sol:[1300,.6,.4,0],vent:[.07,.4],fond:[],ev:[['bip',2,5,.035]],echo:[.9,.12],ar:[262,330,392,523]},
 bbow:{sol:[330,1.1,.9,2],vent:[.16,.55],fond:[['lowpass',900,.4,.3,.085],['bandpass',3600,.4,.06,.085]],ev:[['mouette',3,9,.07],['cloche',18,34,.035]],echo:[1.2,.08],ar:[262,330,440,523]},
 gestuti:{sol:[140,.9,.6,0],vent:[0,0],fond:[['lowpass',95,1.2,.5,.04]],ev:[['radio',6,14,.035]],echo:[2.4,.1],ar:[147,220,294,370]},
 compte:{sol:[560,.6,.8,1],vent:[.05,.3],fond:[['bandpass',230,3,.14,.05]],ev:[['goutte',.5,2.2,.11],['pioche',3,9,.08],['caillou',6,15,.07]],echo:[3.2,.5],ar:[196,247,294,392]},
 echecs:{sol:[1200,.6,.35,0],vent:[.1,.45],fond:[['bandpass',4700,8,.02,.7]],ev:[['hibou',7,16,.06],['cloche',14,28,.06],['carillon',7,15,.035]],echo:[2.3,.24],ar:[220,262,330,440]}};
export default function son(G){const {PRD,RM}=G;let K=null,c=null,N=null,ev=[],U0=-1,AR=0,CR=0,GR=0;const R=(a,b)=>a+Math.random()*(b-a);let BUF=null,IR={};
 const bruit=A=>{if(BUF&&BUF.sampleRate===A.sampleRate)return BUF;const n=A.sampleRate*4|0,b=BUF=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0),x=A.sampleRate*.2|0;for(let i=0;i<n;i++)d[i]=Math.random()*2-1;for(let i=0;i<x;i++){const k=i/x;d[n-x+i]=d[n-x+i]*Math.sqrt(1-k)+(Math.random()*2-1)*Math.sqrt(k)}return b};
 const rep=(A,s)=>{if(IR[s])return IR[s];const n=A.sampleRate*s|0,b=A.createBuffer(2,n,A.sampleRate);for(let h=0;h<2;h++){const d=b.getChannelData(h);let y=0;for(let i=0;i<n;i++){const k=i/n;y+=((Math.random()*2-1)-y)*(.75-.6*k);d[i]=y*Math.pow(1-k,3.2)}}return IR[s]=b};
 const filt=(A,t,f,q)=>{const b=A.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;return b},gain=(A,v)=>{const g=A.createGain();g.gain.value=v;return g};
 const boucle=(A,t,f,q,out,r=1)=>{const s=A.createBufferSource(),b=filt(A,t,f,q),g=gain(A,0);s.buffer=bruit(A);s.loop=true;s.playbackRate.value=r;s.connect(b);b.connect(g);g.connect(out);s.start(0,Math.random()*3);N.src.push(s);return{s,f:b,g}};
 function monte(s){const A=s.AC,o=gain(A,0),sec=filt(A,'lowpass',20000,.3);N={A,o,sec,src:[]};sec.connect(o);o.connect(s.MG);N.in=gain(A,1);N.in.connect(sec);const w=A.createConvolver(),wg=gain(A,K.echo[1]*2.2);w.buffer=rep(A,K.echo[0]);N.rv=gain(A,1);N.rv.connect(w);w.connect(wg);wg.connect(sec);N.in.connect(N.rv);
  N.sol=boucle(A,'bandpass',K.sol[0],K.sol[1],N.in);if(K.sol[3]){N.gr=boucle(A,'bandpass',K.sol[3]>1?180:2600,.8,N.in,.7)}if(K.mouille)N.eau=boucle(A,'highpass',2600,.4,N.in,1.1);N.vent=boucle(A,'lowpass',420,.7,N.in,.6);N.sif=boucle(A,'bandpass',900,5,N.in,.8);N.fd=K.fond.map(([t,f,q])=>boucle(A,t,f,q,N.in,.9));if(c.sfeux)N.feu=boucle(A,'lowpass',520,.6,N.in,.8)}
 /* petite voix : enveloppe courte, position stéréo, un peu d'écho */
 const voix=(pan,v,d,loin=.5)=>{const A=N.A,g=gain(A,0),t=A.currentTime+.01,p=A.createStereoPanner?A.createStereoPanner():null;g.gain.setValueAtTime(0,t);if(p){p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);p.connect(N.in)}else g.connect(N.in);const r=gain(A,loin);g.connect(r);r.connect(N.rv);setTimeout(()=>{try{g.disconnect();p&&p.disconnect();r.disconnect()}catch(e){}},(d+.6)*1000);return{A,g,t,v}};
 const osc=(z,ty,f,a,d,o={})=>{const {A,g,t,v}=z,s=A.createOscillator(),e=gain(A,0),t0=t+(o.w||0);s.type=ty;s.frequency.setValueAtTime(f,t0);if(o.f)s.frequency.exponentialRampToValueAtTime(o.f,t0+(o.df||d));e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(v*(o.v||1),t0+a);e.gain.exponentialRampToValueAtTime(.0001,t0+d);s.connect(e);g.gain.setValueAtTime(1,t);e.connect(g);s.start(t0);s.stop(t0+d+.05)};
 const coup=(z,f,q,d,o={})=>{const {A,g,t,v}=z,s=A.createBufferSource(),b=filt(A,o.t||'bandpass',f,q),e=gain(A,0),t0=t+(o.w||0);s.buffer=bruit(A);e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(v*(o.v||1),t0+(o.a||.003));e.gain.exponentialRampToValueAtTime(.0001,t0+d);if(o.f)b.frequency.exponentialRampToValueAtTime(o.f,t0+d);s.connect(b);b.connect(e);g.gain.setValueAtTime(1,t);e.connect(g);s.start(t0,Math.random()*3);s.stop(t0+d+.05)};
 const SR={
  oiseau(p,v){const z=voix(p,v,1.6,.6),f=R(2100,4200),n=2+Math.random()*5|0,d=R(.07,.14),m=Math.random();for(let i=0;i<n;i++)osc(z,'sine',f*(m<.5?1+.08*i:1-.05*i),.012,d*.85,{w:i*d*1.25,f:f*(m<.3?1.35:.78)})},
  carillon(p,v){const z=voix(p,v,3.4,.9),S=[1,1.122,1.335,1.498,1.782],n=1+Math.random()*3|0;for(let i=0;i<n;i++){const f=880*S[Math.random()*5|0];osc(z,'sine',f,.004,2.4,{w:i*R(.14,.4)});osc(z,'sine',f*2.76,.003,.9,{w:i*.2,v:.3})}},
  bambou(p,v){const z=voix(p,v,1,.8);coup(z,520,9,.16,{v:2.2});osc(z,'sine',310,.003,.2,{f:240});coup(z,700,9,.1,{w:.26,v:1})},
  abeille(p,v){const z=voix(p,v,2.2,.2);osc(z,'sawtooth',R(170,220),.7,2,{f:R(150,240)})},
  rapace(p,v){const z=voix(p,v,1.6,1.4);osc(z,'sawtooth',2300,.05,1.1,{f:1400,v:.35});osc(z,'sine',2350,.05,1.1,{f:1430})},
  caillou(p,v){const z=voix(p,v,1.6,1);let w=0;for(let i=0;i<5;i++){coup(z,R(1400,3200),6,.07,{w,v:1.6-i*.25});w+=R(.07,.2)}},
  cloche(p,v){const z=voix(p,v,5,1.1);[[1,1,4.4],[2.02,.55,3],[2.42,.4,2.2],[3.1,.25,1.5],[.5,.5,4.6]].forEach(([k,a,d])=>osc(z,'sine',392*k,.006,d,{v:a}))},
  bois(p,v){const z=voix(p,v,.7,.5);coup(z,1500,2,.05,{v:1.4});coup(z,900,2,.07,{w:.06})},
  grenouille(p,v){const z=voix(p,v,.9,.5),f=R(420,900);for(let i=0;i<4;i++)osc(z,'square',f,.008,.06,{w:i*.1,f:f*1.25,v:.4})},
  goutte(p,v){const z=voix(p,v,.9,1.3),f=R(900,1900);osc(z,'sine',f,.002,.13,{f:f*1.7,df:.06})},
  bip(p,v){const z=voix(p,v,.9,.4),S=[523,587,659,784,880],n=2+Math.random()*3|0;for(let i=0;i<n;i++)osc(z,'square',S[Math.random()*5|0],.004,.1,{w:i*.11,v:.5})},
  mouette(p,v){const z=voix(p,v,1.8,.5),n=2+Math.random()*3|0;for(let i=0;i<n;i++){osc(z,'sawtooth',1150,.04,.3,{w:i*.34,f:780,v:.3});osc(z,'sine',1180,.04,.3,{w:i*.34,f:800})}},
  radio(p,v){const z=voix(p,v,1.7,.2);osc(z,'sine',2475,.004,.18);coup(z,1700,1.2,.9,{w:.2,v:.6,a:.05});osc(z,'sine',2525,.004,.18,{w:1.15})},
  pioche(p,v){const z=voix(p,v,1.8,1.6),n=1+Math.random()*3|0;for(let i=0;i<n;i++){coup(z,3100,5,.05,{w:i*.55,v:1.5});osc(z,'sine',2150,.002,.5,{w:i*.55,v:.5});osc(z,'sine',3420,.002,.3,{w:i*.55,v:.3})}},
  hibou(p,v){const z=voix(p,v,1.9,1.2);osc(z,'sine',392,.06,.3,{f:370});osc(z,'sine',392,.08,.75,{w:.45,f:350})},
  klaxon(p,v){const z=voix(p,v*.7,1.2,1.4);osc(z,'sawtooth',349,.03,.4,{v:.4});osc(z,'sawtooth',440,.03,.4,{v:.4})}};
 const va=(p,v,d=.12)=>p.setTargetAtTime(v,N.A.currentTime,d);
 const coupe=()=>{if(!N)return;const n=N;N=null;try{n.o.gain.cancelScheduledValues(n.A.currentTime);n.o.gain.setTargetAtTime(0,n.A.currentTime,.12)}catch(e){}setTimeout(()=>{n.src.forEach(s=>{try{s.stop();s.disconnect()}catch(e){}});try{n.o.disconnect();n.in.disconnect();n.rv.disconnect()}catch(e){}},700)};
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&N)N.o.gain.setTargetAtTime(0,N.A.currentTime,.05)});
 return{envol(p,v){if(!N||!K)return;const z=voix(p*.6,v*.5,1.9,.5);for(let i=0;i<4;i++){let w=i*.07;for(let k=0;k<11;k++){coup(z,R(500,1100),1.1,.05,{w,v:.9*(1-k/14),a:.012});w+=R(.055,.09)}}},monde(ctx,k){coupe();c=ctx;K=SONS[k]||null;ev=K?K.ev.map(e=>({e,t:R(e[1]*.4,e[2]*.7)})):[];U0=-1;AR=0;CR=0},fin(){coupe();K=c=null},get etat(){return N&&{s:N.sol.g.gain.value,v:N.vent.g.gain.value,n:N.src.length}},
  image(dt,t,b,ins,cam){if(!K)return;const s=G.son();if(!s){if(N)va(N.o.gain,0,.05);return}if(s.AC.state!=='running')return;if(!N||N.A!==s.AC)monte(s);const v=Math.abs(PRD.v),k=Math.min(1,v/30),g=AIR.gust,W=K.vent;va(N.o.gain,.85,.3);va(N.sec.frequency,ins?620:20000,.25);
   /* roulement et vent : même vitesse et mêmes rafales que l'image */
   va(N.sol.g.gain,K.sol[2]*.34*Math.pow(k,1.25),.07);va(N.sol.f.frequency,K.sol[0]*(.65+.75*k),.1);if(N.gr){GR-=dt*v;let a=0;if(GR<=0){GR=K.sol[3]>1?R(1.1,1.5):R(.15,1.3);a=1}if(a&&v>1){const q=N.gr.g.gain,T0=N.A.currentTime;q.setTargetAtTime(K.sol[2]*(K.sol[3]>1?.55:.2)*(.35+k*.65)*R(.6,1.2),T0,.006);q.setTargetAtTime(0,T0+.035,.035)}}
   if(N.eau)va(N.eau.g.gain,.16*Math.pow(k,1.4));va(N.vent.g.gain,W[0]*(.35+1.1*g)+W[1]*.5*k*k,.18);va(N.vent.f.frequency,260+500*k+420*g,.2);va(N.sif.g.gain,W[0]*.55*g*g,.25);va(N.sif.f.frequency,620+560*g,.3);
   K.fond.forEach((f,i)=>{const h=f[4]?.45+.55*Math.pow(.5+.5*Math.sin(t*f[4]*6.283+i*.5),1.6):1;va(N.fd[i].g.gain,f[3]*h*(1+.5*g),.25)});
   if(N.feu){let d=1e9;for(const o of c.sfeux){const e=o.matrixWorld.elements,q=Math.hypot(e[12]-b.x,e[14]-b.z);if(q<d)d=q}const a=1/(1+Math.pow(d/7,2));va(N.feu.g.gain,.5*a,.15);CR-=dt;if(CR<0){CR=R(.05,.4);if(a>.05){const z=voix(R(-.4,.4),.22*a,.1,.1);coup(z,R(1800,4200),4,.03)}}}
   if(!ins)for(const q of ev){q.t-=dt;if(q.t<0){q.t=R(q.e[1],q.e[2]);SR[q.e[0]](R(-.9,.9),q.e[3]*R(.6,1.1))}}
   /* un écran ou le portique d'arrivée passe : souffle du bon côté, d'autant plus fort que la moto va vite */
   const u=PRD.u*c.NP;if(U0>=0&&v>5)for(const q of c.SCR)if((q.i-U0)*(q.i-u)<=0&&U0!==u){const z=voix(q.s*.75*(PRD.sens<0?-1:1),.2*k,.7,.3);coup(z,520,.8,.5,{f:210,a:.09,v:1.6})}U0=u;
   /* arrivée : l'accord du monde monte avec les derniers mètres */
   if(!AR&&PRD.uF&&PRD.u>PRD.uF-.012){AR=1;const z=voix(0,.05,6.5,1.2);K.ar.forEach((f,i)=>{osc(z,'triangle',f,1.1,5.6,{w:i*.16});osc(z,'sine',f*2,.9,4.4,{w:i*.16+.1,v:.35})})}else if(AR&&PRD.u<PRD.uF-.12)AR=0}}}
