/* bicylindre calé à 270° : le même générateur que l'ancien ScriptProcessor, mais sur le fil audio */
class Twin extends AudioWorkletProcessor{
 static get parameterDescriptors(){return[{name:'rT',defaultValue:1150,automationRate:'k-rate'},{name:'thr',defaultValue:0,automationRate:'k-rate'}]}
 constructor(){super();this.ph=0;this.rpm=1150;this.thr=0;this.env=0;this.nv=0;this.cyl=0}
 process(_,outs,P){const o=outs[0][0];if(!o)return true;const sr=sampleRate,P2=270/720,rT=P.rT[0],tT=P.thr[0];let{ph,rpm,thr,env,nv,cyl}=this;
  for(let k=0;k<o.length;k++){rpm+=(rT-rpm)*(30/sr);thr+=(tT-thr)*(20/sr);const p0=ph;ph+=rpm/120/sr;let f=false;if(ph>=1){ph-=1;f=true;cyl=0}else if(p0<P2&&ph>=P2){f=true;cyl=1}
   if(f)env=(.75+Math.random()*.25)*(cyl?.92:1)*(.55+thr*.6);const a=Math.min(1,rpm/9000),dec=Math.exp(-1/(sr*(.009+(.0035-.009)*a)));env*=dec;
   nv=nv*.6+(Math.random()*2-1)*.4;o[k]=env*(1+nv*(.35+thr*.4))}
  Object.assign(this,{ph,rpm,thr,env,nv,cyl});return true}}
registerProcessor('twin',Twin);
