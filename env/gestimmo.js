// GestImmo (gestion immobilière) : un quartier résidentiel en plein jour, villas et maisons de ville, jardins, allées, voitures, panneaux « à vendre ».
export const theme={lum:{m:'jour'},road:0x2c2e33,line:0xf2f2ee,acc:0x2f7de0,bord:'trottoir'};
export default function build(c){const {T,V,PI,W,NP,rr,QL,SCR,at,cap,vue,LM,ARCH,sm,TAU,ds,L}=c,M4=T.Matrix4,{face}=ARCH,mul=(a,b)=>new M4().multiplyMatrices(a,b);
 const S1=(x,z)=>Math.sin(x*.011+1)*Math.cos(z*.013+.4),place=[0,0,46,.02,14,1];
 // deux niveaux de collines au-delà du quartier
 c.terrain({herbe:1,plat:42,plein:150,rel:(x,z,d)=>{const r=Math.hypot(x,z);return r<170?0:(S1(x,z)*7+Math.sin(x*.03+z*.021)*2.4+4)*sm(210,330,r)+sm(320,900,r)*(26+16*S1(x*.5,z*.5))},pads:[place],sansHerbe:(x,z,d)=>d<W+5.7});
 c.trottoir(5.2,{a:0xc3beb4,b:0xaaa59c});
 const drive=c.sol({ph:'beton',a:0xb7aea2,b:0x9d958a,dal:[.4,.2,.012],r:.88,det:.5}),dg=[],hedge=[],cars=[],trees=[],gens=[],sg=[];
 const TU=[0xc8b4a6,0xb09c90,0x9a8c84,0xd2c4b8],WC=[0xf3ece0,0xe8dcc6,0xf6f2ea,0xdfd3bd,0xead2b8,0xd8dcd8],SH=[0x5b7a86,0x7a8f6a,0x8a4a3c,0x3c5068,0x6a6f74];
 const fen=(k,F,a,e,f,g,st=0,fr=0xf4f1ea,D=.2)=>{const K=k.K;K.frame(F,a,e,f,g,-D+.05,fr,.055,f-a>1.6?3:2,1,.04);K.glass(F,a,e,f,g,-D+.03,[a-1,e-.95,f+1,e+1.8],st,4);K.box(k.stone,F,f-a+.24,.07,.3,(a+f)/2,e-.03,.03,0xe9e2d4)};
 // maison : façade sur la rue (+z), toit à deux pans ou toit plat, garage accolé
 const maison=(k,M,o)=>{const K=k.K,{w,d,n,col,q}=o,h=n*2.85+.25,b=k.plast,F=j=>mul(M,face(w,d,j)),fr=q%3===1?0x35383c:0xf4f1ea,sc=SH[q%SH.length],P=[[],[],[],[]],dx=w*.5-1.5;
  const op=[[-.55,.12,.55,2.3]];for(let l=0;l<n;l++)for(const x of l?[-dx,0,dx]:[-dx,dx]){const ww=l?.62:.95;op.push([x-ww,l*2.85+.95-(l?0:.25),x+ww,l*2.85+2.3])}
  const M0=F(0);K.wall(b,M0,-w/2,w/2,0,h,op,.2,col);
  op.forEach((p,i)=>{if(!i)return;fen(k,M0,...p,0,fr);if(q%3===0){const ww=(p[2]-p[0])/2,x=(p[0]+p[2])/2;for(const s of[-1,1])k.K.box(k.paint,M0,ww*.96,p[3]-p[1]+.04,.045,x+s*(ww*1.5+.06),(p[1]+p[3])/2,.04,sc)}});
  // porte, marquise, perron, applique
  K.box(k.paint,M0,1.04,2.12,.06,0,1.2,-.13,sc);K.box(k.paint,M0,.5,1.1,.03,0,1.55,-.09,0x2a3338);K.box(k.steel,M0,.03,.5,.05,.4,1.2,-.06,0xcfd2d4);K.box(k.conc,M0,2,.12,1.2,0,.06,.6,0xd8d2c6);K.box(k.conc,M0,1.8,.09,1.05,0,2.55,.5,0xf0ece4);for(const s of[-1,1])K.box(k.paint,M0,.07,2.45,.07,s*.8,1.24,.95,fr);
  for(const j of[1,2,3]){const Fj=F(j),l=j===2?w:d,H=[];for(let e=0;e<n;e++)for(const x of l>9?[-l*.27,l*.27]:[0])H.push(j===2&&!e?[x-1.3,.15,x+1.3,2.3]:[x-.6,e*2.85+.95,x+.6,e*2.85+2.2]);K.wall(b,Fj,-l/2,l/2,0,h,H,.2,col);for(const p of H)fen(k,Fj,...p,0,fr);K.box(k.stone,Fj,l+.05,.45,.05,0,.2,.0,0xb9b0a2)}
  K.box(k.stone,M0,w/2-.7,.45,.05,-w/4-.35,.2,0,0xb9b0a2);K.box(k.stone,M0,w/2-.7,.45,.05,w/4+.35,.2,0,0xb9b0a2);
  if(q%4===2){// toit-terrasse : acrotère, bardage bois, garde-corps
   k.conc.add(new T.BoxGeometry(w+.5,.28,d+.5),0xf2efe8,mul(M,LM.mx(0,h+.1,0)),0);k.conc.add(new T.BoxGeometry(w-.3,.3,d-.3),0x8a8780,mul(M,LM.mx(0,h+.13,0)),0);K.box(k.wood,M0,w*.36,h-.3,.07,w*.29,h/2,.045,0x9a6a40);const y=2.85;K.box(k.conc,M0,w*.62,.14,1.5,-w*.16,y,.75,0xe8e4da);for(let e=0;e<=14;e++)K.box(k.steel,M0,.025,.9,.025,-w*.47+e*w*.62/14,y+.5,1.42,0x2f3235);K.box(k.steel,M0,w*.62,.05,.05,-w*.16,y+.96,1.42,0x2f3235)}
  else{const t=.62,ov=.5,sl=Math.hypot(d/2+ov,(d/2+ov)*t),a=Math.atan(t),rh=d/2*t,cT=TU[q%4];for(const s of[-1,1]){const g=new T.BoxGeometry(w+.9,.14,sl),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*(w+.9),u.getY(i)*sl);k.tile.add(g,cT,mul(M,LM.mx(0,h+rh-(d/2+ov)*t/2+.12,s*(d/2+ov)/2,s*a,0,0)),0);
    k.paint.add(new T.BoxGeometry(w+.95,.2,.05),fr,mul(M,LM.mx(0,h-ov*t+.06,s*(d/2+ov+.02))),0);k.paint.add(new T.CylinderGeometry(.07,.07,w+.9,7),0x8f959a,mul(M,LM.mx(0,h-ov*t+.13,s*(d/2+ov+.1),0,0,PI/2)),0);k.tk.tri(b,mul(M,LM.mx(s*(w/2-.1),h-.02,0,0,PI/2,0)),d,rh,.2,col)}
   for(let x=-w/2;x<w/2;x+=.42)k.tile.add(new T.CylinderGeometry(.11,.13,.46,6),cT,mul(M,LM.mx(x+.2,h+rh+.16,0,0,0,PI/2)),.06);
   k.plast.add(new T.BoxGeometry(.8,1.9,.6),col,mul(M,LM.mx(w*.28,h+rh*.8+.5,-d*.12)),0);k.stone.add(new T.BoxGeometry(.98,.12,.78),0xe0d8c8,mul(M,LM.mx(w*.28,h+rh*.8+1.45,-d*.12)),0);
   if(n>1&&QL>0)for(const x of[-w*.24,w*.22]){const z=d*.27,y=h+rh-z*t+.12;k.paint.add(new T.BoxGeometry(.86,.06,1.24),0x3a3d40,mul(M,LM.mx(x,y+.09,z,a,0,0)),0);k.dark.add(new T.BoxGeometry(.7,.02,1.06),0x9fb4c4,mul(M,LM.mx(x,y+.13,z+.02,a,0,0)),0)}
   if(q%5===3)for(let e=0;e<3;e++)for(let f=0;f<2;f++){const z=d*.1+f*1.75+.6,x=-w*.3+e*1.12,y=h+rh-z*t+.12;k.paint.add(new T.BoxGeometry(1.06,.05,1.66),0x10182c,mul(M,LM.mx(x,y+.1,z,a,0,0)),0)}}
  // garage
  if(o.g){const gx=o.g*(w/2+1.75),Mg=mul(M,LM.mx(gx,0,.4)),f=j=>mul(Mg,face(3.4,6,j));K.wall(b,f(0),-1.7,1.7,0,2.75,[[-1.3,.02,1.3,2.2]],.2,col);for(const j of[1,2,3])K.wall(b,f(j),j===2?-1.7:-3,j===2?1.7:3,0,2.75,[],.2,col);for(let e=0;e<6;e++)K.box(k.paint,f(0),2.6,.34,.05,0,.2+e*.365,-.14,q%3===1?0x55595e:0xe6e2d8);k.conc.add(new T.BoxGeometry(3.8,.18,6.4),0xe4dfd4,mul(Mg,LM.mx(0,2.82,0)),0)}};
 // lots des deux côtés de la rue
 const kits=[...Array(6)].map(()=>c.kit());let q=0;
 for(const s of[-1,1]){const pas=s>0?19:20,n=Math.floor(L/pas);for(let e=0;e<n;e++){const i=(e+.5)/n*NP;if(vue(i,s,44,13))continue;q++;const of=W+5.2+(s>0?11.5:12.5)+rr()*1.5,p=at(i,s*of),a=cap(i,s),w=8.6+rr()*2.6,d=7.4+rr()*1.4,k=kits[Math.floor((i/NP)*6)%6],M=new M4().makeRotationY(a).setPosition(p.x,.0,p.z),X=(x,z)=>{const v=V(x,0,z).applyMatrix4(M);return[v.x,v.z]},g=rr()<.5?-1:1,qq=q*7+3;
   maison(k,M,{w,d,n:rr()<.62?2:1,col:WC[q*5%WC.length],q:qq,g});
   const zf=of-W-5.2;// distance façade-trottoir depuis le centre de la maison
   // allée de garage et chemin
   for(const [x,w2,z0] of[[g*(w/2+1.75),2.9,3.4],[0,1.3,d/2]]){const l=zf-z0+.1,b=new T.PlaneGeometry(w2,l).rotateX(-PI/2).translate(x,.03,z0+l/2);b.applyMatrix4(M);dg.push(c.white(b))}
   if(rr()<.72){const v=X(g*(w/2+1.75),zf-3.4);cars.push([v[0],v[1],a+(rr()<.5?0:PI),rr()*7|0,[0xffffff,0x9aa4ae,0x2c3440,0xb02a24,0x2f5f9a,0xd8c8a0][rr()*6|0],.02])}
   // haie taillée, muret et portillon côté rue, clôture entre voisins
   const x0=-pas/2+.4,x1=pas/2-.4,hx=[[x0,Math.min(g<0?-w/2-3.6:-.95,-.95)],[g<0?-w/2-.1:.95,-.95],[.95,g>0?w/2+.1:x1],[g>0?w/2+3.6:9,x1]].filter(([a,b])=>b-a>.6);
   for(const [a0,b0] of hx){const m=(a0+b0)/2,l=b0-a0;k.K.box(k.plast,M,l,.5,.2,m,.25,zf-.25,WC[q%6]);k.K.box(k.stone,M,l+.04,.07,.3,m,.53,zf-.25,0xe0d8c8);if(q%2){for(let x=a0+.08;x<b0;x+=.16)k.K.box(k.paint,M,.09,.75,.03,x,.92,zf-.25,0xf0ede6);for(const y of[.7,1.15])k.K.box(k.paint,M,l,.06,.03,m,y,zf-.28,0xe8e4dc)}else hedge.push([M,m,l,zf-.62])}
   hedge.push([M,x0-.4,.001,2,zf-1.2]);
   trees.push([...X(-g*(w/2+1.2),zf*.55+1),.55+rr()*.35],[...X((rr()-.5)*12,-d/2-5-rr()*4),.8+rr()*.5]);for(let e=0;e<4;e++)trees.push([...X((rr()-.5)*w,d/2+.8+rr()*.4),-(.2+rr()*.18)]);
   // boîte aux lettres, poubelle
   k.K.box(k.paint,M,.3,.36,.22,-1.35,1.05,zf-.2,0xb3241c);k.K.box(k.steel,M,.05,.9,.05,-1.35,.45,zf-.2,0x5a5f64);if(q%3===0){k.K.box(k.paint,M,.5,.85,.52,g*(w/2+.4),.5,zf-1,0x2f6a46);k.K.box(k.paint,M,.54,.08,.58,g*(w/2+.4),.96,zf-1,0xe0b020)}
   if(q%3===1)sg.push([M,-g*2.6,zf-1.5,q/3|0]);if(rr()<.3){const v=X(-g*(1.5+rr()*2),zf-2.6-rr()*2);gens.push({x:v[0],z:v[1],a:a+rr()*3,p:rr()*3|0})}}}
 if(dg.length){const m=new T.Mesh(c.mergeGeometries(dg),drive);m.receiveShadow=true;c.add(m)}
 c.haies(hedge.filter(h=>h[2]>.1));
 // panneaux d'agence
 {const tx=[['À VENDRE','#1f63c8'],['VENDU','#c8281e'],['À LOUER','#1f8a52']].map(([t,b])=>c.tex(512,360,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle=b;x.fillRect(0,0,w,h*.62);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='800 112px "Saira Condensed",sans-serif';x.fillText(t,w/2,h*.33);x.fillStyle=b;x.font='700 60px "Saira Condensed",sans-serif';x.fillText('GestImmo',w/2,h*.73);x.font='500 34px Saira,sans-serif';x.fillStyle='#333';x.fillText('Biens, prêts, interventions',w/2,h*.89)})),k=c.kit();
  for(const [M,x,z,n] of sg){k.K.box(k.paint,M,.09,2.5,.09,x,1.25,z,0xf4f2ec);const g=new T.PlaneGeometry(1.7,1.2),t=tx[n%3],m=new T.Mesh(g,new T.MeshStandardMaterial({map:t,roughness:.6,side:T.DoubleSide}));m.position.set(x,1.75,z+.07);m.applyMatrix4(M);m.castShadow=true;c.add(m)}}
 // cœur de quartier : immeubles autour d'une place plantée, fontaine
 {const R=[];for(let e=0;e<14;e++){const a=e/14*TAU,r=66;if(e%7===3)continue;R.push({x:Math.sin(a)*r,z:Math.cos(a)*r,ry:a+PI,w:22,d:13,h:4.6+(3+e%3)*3.25+.6,st:e%3===1?3:1,col:[0xe6d6ba,0xd8b894,0xf0e8d8,0xcfa88a][e%4],fh:3.25,by:2.8,i:0})}c.ville(R,{sect:4});
  const pl=new T.Mesh(c.white(new T.CircleGeometry(56,48).rotateX(-PI/2)),c.sol({ph:'gres',a:0xd8ccb6,b:0xc4b69e,dal:[.9,.6,.02],det:.4,r:.8}));pl.position.y=.05;pl.receiveShadow=true;c.add(pl);
  c.fontaine(0,0,1);for(let e=0;e<16;e++){const a=e/16*TAU;trees.push([Math.sin(a)*34,Math.cos(a)*34,1])}for(let e=0;e<(QL?26:12);e++){const a=rr()*TAU,r=12+rr()*30;gens.push({x:Math.sin(a)*r,z:Math.cos(a)*r,a:rr()*TAU,p:rr()*3|0})}}
 c.arbres(trees.concat(c.semis(QL?150:60,40,160,{gr:1,ok:(x,z)=>Math.hypot(x,z)>84})));c.sapins(c.semis(QL?420:160,300,760,{loin:1}).map(([x,z])=>[x,z,.8+rr()*.5,rr()*2|0]));
 c.lampes(34,{st:'boule',o:W+4.6,y:.12});c.gens(gens);c.autos(cars,{fin:QL>1,route:1});c.trafic(4)}
