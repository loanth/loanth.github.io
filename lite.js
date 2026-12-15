(()=>{'use strict';const $=s=>document.querySelector(s);
/* lecture rapide + CV : marchent même sans WebGL */
const liteE=$('#lite'),htm=document.documentElement;
function lite(on){liteE.hidden=!on;htm.classList.toggle('lite-on',on);if(on){const lc=$('#lite-comp');if(lc&&!lc.childElementCount)for(const g of document.querySelectorAll('#p-comp .grp')){const k=g.cloneNode(true),c=k.querySelector('.chips');if(c&&c.dataset.c){c.textContent='';for(const t of c.dataset.c.split(',')){const sp=document.createElement('span');sp.textContent=t;c.appendChild(sp)}}lc.appendChild(k)}liteE.scrollTop=0;$('#lite-x').focus()}
 try{const u=new URL(location.href);if(on)u.searchParams.set('lite','');else u.searchParams.delete('lite');history.replaceState(null,'',u.toString().replace('lite=','lite').replace(/\?$/,''))}catch(e){}}
for(const id of['#lite-b','#lite-s'])$(id)&&$(id).addEventListener('click',()=>lite(true));
$('#lite-x').addEventListener('click',()=>lite(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!liteE.hidden)lite(false)});
if(/[?&]lite\b/.test(location.search))lite(true);
async function cvBlob(){try{const r=await fetch('assets/cv.pdf');if(r.ok&&/pdf/.test(r.headers.get('content-type')||'')){const b=await r.blob();if(b.size>1000)return b}}catch(e){}
 const j=await (await fetch('assets/cv.json')).json();return new Blob([Uint8Array.from(atob(j.pdf),c=>c.charCodeAt(0))],{type:'application/pdf'})}
for(const b of document.querySelectorAll('.cvdl'))b.addEventListener('click',async()=>{const t0=b.textContent;b.textContent='Préparation…';b.disabled=true;
 try{const u=URL.createObjectURL(await cvBlob()),a=document.createElement('a');a.href=u;a.download='Loan_Thomas_CV.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);b.textContent='CV téléchargé'}
 catch(e){b.textContent='Échec, réessaie'}setTimeout(()=>{b.textContent=t0;b.disabled=false},2500)});
})();
