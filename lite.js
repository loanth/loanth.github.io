(()=>{'use strict';const $=s=>document.querySelector(s);
/* bascule vers la version roadbook (sans 3D) + CV : marchent même sans WebGL */
for(const id of['#lite-b','#lite-s'])$(id)&&$(id).addEventListener('click',()=>window.ltMode&&window.ltMode('rb'));
async function cvBlob(){try{const r=await fetch('assets/cv.pdf');if(r.ok&&/pdf/.test(r.headers.get('content-type')||'')){const b=await r.blob();if(b.size>1000)return b}}catch(e){}
 const j=await (await fetch('assets/cv.json')).json();return new Blob([Uint8Array.from(atob(j.pdf),c=>c.charCodeAt(0))],{type:'application/pdf'})}
for(const b of document.querySelectorAll('.cvdl'))b.addEventListener('click',async()=>{const t0=b.textContent;b.textContent='Préparation…';b.disabled=true;
 try{const u=URL.createObjectURL(await cvBlob()),a=document.createElement('a');a.href=u;a.download='Loan_Thomas_CV.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);b.textContent='CV téléchargé'}
 catch(e){b.textContent='Échec, réessaie'}setTimeout(()=>{b.textContent=t0;b.disabled=false},2500)});
})();
