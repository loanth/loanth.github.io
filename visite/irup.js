// IRUP : salle de master à Saint-Étienne. Un grand écran à diapositives et la maquette du projet de groupe.
export default async function(K,A){const {T,V,PI,F,B,QL}=K,P=new T.Scene(),W=12.4,D=10.4,H=3.5,hot=[];
const wins=[[-3.1,.25,2.75,2.85],[0,.25,2.75,2.85],[3.1,.25,2.75,2.85]];
const [floor,wall]=await Promise.all([K.surf('laminate_floor_02',2.2,{color:0xb9a88f}),K.surf('painted_plaster_wall',2.6,{color:0xefedea,roughness:.9})]);
// mur du fond habillé de tasseaux bois
const ceil=K.ceiling(P,W,D,H,null,0xd9d7d2);K.room(P,{w:W,d:D,h:H,floor,wall,ceil,wins,frame:0x2a2d32,skirt:0x2a2d32,su:.62,out:1.7});K.lights(P,{sun:2.1,sunC:0xffe6c4,from:[-9,8.6,3],hemi:.8,top:0xfaf6f0,bot:0xa3937e,box:9});
const m=K.acc(new T.MeshStandardMaterial({vertexColors:true,roughness:.5})),wd=K.acc(new T.MeshStandardMaterial({vertexColors:true,roughness:.62})),lm=K.acc(new T.MeshBasicMaterial({vertexColors:true}));
const wc=[0x9a6b42,0x8d6039,0xa6764b,0x94663d];for(let k=0;k*.11<W;k++){const x=-W/2+.06+k*.11,c=wc[(k*7)%4];if(Math.abs(x)<2.42){wd.box(.062,.6,.045,x,.35,-D/2+.045,c);wd.box(.062,.42,.045,x,3.29,-D/2+.045,c)}else wd.box(.062,H-.1,.045,x,H/2+.05,-D/2+.045,c)}m.box(W,H,.02,0,H/2,-D/2+.012,0x1d1a18);
for(const x of[-3.6,0,3.6]){m.rbox(.09,.07,7,.02,x,H-.42,.3,0x1c1d20);for(const z of[-2.6,3.2])m.bar(V(x,H-.4,z),V(x,H,z),.004,0x1c1d20);lm.box(.07,.006,6.9,x,H-.458,.3,0xffffff)}const lt=lm.mesh(P,false);lt.material.color.setRGB(3.2,2.9,2.5);
// tables, ordinateurs, fauteuils
const C=[],BL=[],R=QL===0?2:3;for(let r=0;r<R;r++)for(const x of[-2.9,2.9]){const z=-.35+r*1.95;wd.rbox(3.4,.04,.72,.012,x,.74,z,0xc79b6a);for(const s of[-1,1]){m.box(.05,.7,.05,x+s*1.55,.36,z-.28,0x24262a);m.box(.05,.7,.05,x+s*1.55,.36,z+.28,0x24262a);m.box(.05,.05,.6,x+s*1.55,.7,z,0x24262a)}BL.push([x,z,3.4,.8]);
  for(const dx of[-.85,.85]){const j=Math.sin(x*3+z*5+dx*7);C.push([x+dx+j*.05,0,z+.82+Math.abs(j)*.12,PI+j*.22]);BL.push([x+dx,z+.82,.6,.6]);if((r*2+dx+x|0)%3!==1){m.rbox(.34,.014,.24,.006,x+dx,.768,z+.05,0xb9bcc1);m.rbox(.34,.23,.01,.005,x+dx,.885,z-.1,0xb9bcc1,-.24);m.box(.3,.002,.1,x+dx,.776,z+.03,0x2a2c31)}else m.box(.21,.02,.29,x+dx,.77,z+.02,[0x2f4d6b,0x8a3a2a,0x4a5d3a][r],0,j*.4)}}
K.blobs(P,BL,.4);const cp=K.put(P,'SchoolChair_01',C,{color:0xb8bcc4});
await Promise.all([cp,K.put(P,'wall_clock',[[W/2-.01,2.7,2.6,-PI/2,1.2]])]);
// plante d'angle
{const g=K.acc(new T.MeshStandardMaterial({vertexColors:true,roughness:.6,side:T.DoubleSide}));m.cyl(.22,.17,.42,-5.6,.21,-4.4,0xe6e2da,20);m.cyl(.2,.2,.02,-5.6,.415,-4.4,0x2a2018,20);let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;for(let k=0;k<34;k++){const a=r()*6.28,l=.55+r()*.75,t=.25+r()*.75,L=[];const sh=new T.PlaneGeometry(.1+r()*.05,l,2,7);const p=sh.attributes.position;for(let i=0;i<p.count;i++){const v=(p.getY(i)+l/2)/l,ww=Math.sin(Math.min(1,v*1.02+.03)*PI)*1.1;p.setXYZ(i,p.getX(i)*ww,v*l*Math.cos(t*v),v*l*Math.sin(t*v)+Math.abs(p.getX(i))*.25)}sh.computeVertexNormals();g.add(sh,g.at(-5.6,.42,-4.4,0,a,0),[0x3f6b3a,0x4d7d42,0x345c33][k%3])}g.mesh(P)}
// grand écran : quatre diapositives
const sw=4.9,sh=2.36,sy=1.86,sz=-D/2+.12;m.rbox(sw+.07,sh+.07,.07,.015,0,sy,sz-.04,0x101114);let sl=0;
const S=[['Master EISI','Expert en ingénierie des systèmes d\'information','À l\'IRUP, Saint-Étienne. C\'est ma formation d\'aujourd\'hui, après la licence informatique de 2025.'],
 ['En alternance','L\'IRUP d\'un côté, Iveco Bus de l\'autre','J\'apprends à Saint-Étienne et je développe à Annonay, en parallèle.'],
 ['Projet de groupe','Escape game des 7 merveilles','Réalisé à cinq en M1 EISI, avec Next.js, PostgreSQL et Spline. La maquette est sur la table de droite.'],
 ['Et en freelance','Sites vitrines, applications, refontes, SEO','Tu as un projet ? Parlons-en, je te réponds vite.']];
const main=K.face(P,sw,sh,QL===0?1024:2048,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#1b2130');g.addColorStop(1,'#0f131c');x.fillStyle=g;x.fillRect(0,0,w,h);const [a,b,c]=S[sl];x.fillStyle='#ff5a3c';x.fillRect(w*.06,h*.13,w*.05,h*.018);x.textBaseline='alphabetic';x.fillStyle='#fbf6ec';x.font=`800 ${h*.22}px ${F}`;x.fillText(a,w*.06,h*.39);x.fillStyle='#e9dfc9';K.fit(x,b,w*.86,h*.105,F,600);x.fillText(b,w*.06,h*.535);x.fillStyle='#c6cbd6';x.font=`500 ${h*.068}px ${B}`;K.wrap(x,c,w*.06,h*.67,w*.8,h*.096);for(let k=0;k<4;k++){x.fillStyle=k===sl?'#ff5a3c':'#454c5c';x.fillRect(w*(.06+k*.045),h*.91,w*.036,h*.014)}},0,sy,sz,0,{e:1.15});
const slide=d=>{sl=(sl+d+4)%4;main.userData.draw();A.beep(740,.04);A.setCap(S[sl][0]+' : '+S[sl][1]+'. '+S[sl][2]);A.refresh()};
// maquette : la pyramide de Chichén Itzá, une des sept merveilles du jeu
const mx=4.55,mz=-3.05,ped=new T.Group();ped.position.set(mx,.92,mz);P.add(ped);m.rbox(1.15,.05,1.15,.015,mx,.895,mz,0xf0ede6);m.box(.95,.87,.95,mx,.435,mz,0x26282d);K.blobs(P,[[mx,mz,1.2,1.2]],.5);
{const g=K.acc(new T.MeshStandardMaterial({vertexColors:true,roughness:.85})),ston=[0xd7c49c,0xcdb98f,0xdccba6];g.cyl(.5,.5,.03,0,.015,0,0x7d9159,48);for(let k=0;k<9;k++){const s=.72-k*.062;g.box(s,.036,s,0,.05+k*.036,0,ston[k%3])}for(let q=0;q<4;q++){const a=q*PI/2;for(let k=0;k<18;k++){const d=.375-k*.0155;g.box(q%2?.05:.12,.018,q%2?.12:.05,Math.sin(a)*d,.04+k*.018,Math.cos(a)*d,0xe5d6b2)}}g.box(.2,.09,.2,0,.4,0,0xd7c49c);g.box(.23,.018,.23,0,.452,0,0xc4ae82);g.box(.07,.06,.01,0,.385,.101,0x3a3024);g.mesh(ped)}
const tag=K.face(P,.8,.2,768,(x,w,h)=>{x.fillStyle='#f6f1e7';x.fillRect(0,0,w,h);x.fillStyle='#16161a';x.textBaseline='middle';K.fit(x,'Escape game des 7 merveilles',w*.9,h*.36,F);x.fillText('Escape game des 7 merveilles',w*.05,h*.34);x.fillStyle='#5a544a';x.font=`500 ${h*.2}px ${B}`;x.fillText('Projet de groupe à cinq, M1 EISI',w*.05,h*.72)},mx,.985,mz+.5,0,{r:.7,rx:-.42});
m.mesh(P);wd.mesh(P);
main.userData.hit=()=>{if(A.on===1)slide(1);else A.go(1)};main.userData.tip='Le grand écran';ped.userData.hit=tag.userData.hit=()=>A.go(2);ped.userData.tip='La maquette';hot.push(main,ped,tag);
return{P,hot,title:'IRUP',sub:'Saint-Étienne, aujourd\'hui',ex:.8,from:{pos:[0,1.65,5],look:[0,1.6,-4]},
 upd(dt){if(!A.RM)ped.rotation.y+=dt*.22},
 spots:[{t:'La salle',pos:[-1.7,1.75,4.9],look:[.7,1.42,-3],posP:[0,1.8,5],lookP:[.2,1.5,-3],text:'Ma salle de master. Clique sur le grand écran ou sur la maquette.',enter(){A.on=0}},
  {t:'Le master',c:[0,sy,sz],n:[0,0,1],w:sw,h:sh+.1,text:'Master EISI, expert en ingénierie des systèmes d\'information, en alternance chez Iveco Bus.',enter(){A.on=1},leave(){A.on=0},acts:()=>[{t:'Diapo suivante',f:()=>slide(1)},...(sl===2?[{t:'Voir le projet',go:1,f:()=>A.project(4)}]:sl===3?[{t:'Me contacter',go:1,f:()=>A.contact()}]:[])]},
  {t:'Le projet de groupe',c:[mx,.98,mz],n:[-.2,.3,1],w:1.5,h:1.05,text:'L\'escape game des 7 merveilles, réalisé à cinq en M1 EISI.',acts:[{t:'Voir le projet',go:1,f:()=>A.project(4)}]}]}}
