/* panneau de mesures : tout reste sur l'écran, rien n'est envoyé */
export default function ({ R, AD, GT, RI, QL, QAUTO, close, get }) {
  const g = R.getContext(); let gpu = window.__GPU || '';
  try { const d = g.getExtension('WEBGL_debug_renderer_info'); gpu = String(g.getParameter(d ? d.UNMASKED_RENDERER_WEBGL : g.RENDERER)); } catch (e) {}
  gpu = gpu.replace(/^ANGLE \((.*)\)$/, '$1').replace(/\s*Direct3D11.*$/, ' (Direct3D 11)');
  const soft = /swiftshader|llvmpipe|software|basic render/i.test(gpu), ua = navigator.userAgent, m = ua.match(/(Firefox|Edg|OPR|Chrome|Version)\/(\d+)/g) || [];
  const nav = ((m.find(x => /Edg|OPR|Firefox/.test(x)) || m.find(x => /Chrome/.test(x)) || m[0] || '?') + (/Windows/.test(ua) ? ', Windows' : /Mac/.test(ua) ? ', Mac' : /Linux/.test(ua) ? ', Linux' : '')).replace('Edg/', 'Edge ').replace('Version/', 'Safari ').replace('/', ' ');
  const e = document.createElement('div'); e.id = 'diag'; e.setAttribute('role', 'region'); e.setAttribute('aria-label', 'Mesures de fluidité');
  e.style.cssText = 'position:fixed;left:12px;top:12px;z-index:60;padding:14px 16px;max-width:min(560px,calc(100vw - 24px));background:#0b0c10;color:#fff;font:600 15px/1.5 ui-monospace,Consolas,monospace;border:1px solid #555;border-radius:8px;white-space:pre-wrap;pointer-events:auto';
  const t = document.createElement('div'), b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'Fermer les mesures'; b.style.marginTop = '10px'; b.onclick = close; e.append(t, b); document.body.appendChild(e);
  let F = [], last = 0, lastDraw = 0, worst = { ms: 0 }, slowC = 0, slowA = 0, minD = 1e3; const pc = u => Math.round(u * 1000) / 10 + ' %';
  return {
    off() { e.remove(); },
    tick(now, js) {
      const d = last ? now - last : 0; last = now; if (!d || d > 3000 || document.hidden) return;
      const s = get(); F.push([now, d, js]); while (F.length && now - F[0][0] > 5000) F.shift(); if (d > 3) minD = Math.min(minD, d);
      if (s.started) { if (d > 50) s.left > 0 || s.lod !== 1 ? slowC++ : slowA++; if (d > worst.ms) worst = { ms: d, js, u: s.u, w: s.where }; }
      if (now - lastDraw < 500 || F.length < 3) return; lastDraw = now;
      const n = F.length, D = F.map(x => x[1]).sort((a, b) => a - b), J = F.map(x => x[2]).sort((a, b) => a - b), mean = D.reduce((a, b) => a + b, 0) / n, c = R.domElement;
      t.textContent = [
        `${(1000 / mean).toFixed(0)} images/s   pire sur 5 s : ${D[n - 1].toFixed(0)} ms`,
        `Processeur : ${J[n >> 1].toFixed(1)} ms par image, pire ${J[n - 1].toFixed(0)} ms`,
        `Carte graphique : ${GT.ms ? GT.ms.toFixed(1) + ' ms par image, pire ' + GT.max.toFixed(0) + ' ms' : 'temps non fourni par le navigateur'}`,
        `Pire à-coup : ${worst.ms.toFixed(0)} ms${worst.u != null ? ' (processeur ' + worst.js.toFixed(0) + ' ms) à ' + pc(worst.u) + ', ' + worst.w : ''}`,
        `À-coups de plus de 50 ms : ${slowC} pendant la préparation, ${slowA} après`,
        `Préparation : ${s.left > 0 ? s.left + ' objets restants' : s.lod === 1 ? 'terminée' : 'en cours'}, ${R.info.programs ? R.info.programs.length : '?'} programmes`,
        '',
        `Carte : ${gpu}${soft ? '\n>>> RENDU LOGICIEL : la carte graphique n\'est pas utilisée' : ''}`,
        `Navigateur : ${nav}, ${navigator.hardwareConcurrency || '?'} cœurs, ${navigator.deviceMemory || '?'} Go`,
        `Écran : ${innerWidth} x ${innerHeight}, échelle ${devicePixelRatio}, intervalle le plus court ${minD.toFixed(1)} ms`,
        `Image : ${c.width} x ${c.height}, qualité ${['basse', 'moyenne', 'haute'][QL]} (${QAUTO ? 'auto' : 'choisie'}), palier ${s.rung}/7, départ ${AD.st ?? '-'}, essai ${AD.cal ? 'processeur ' + AD.calC.toFixed(1) + ' ms, carte ' + AD.calG.toFixed(1) + ' ms' : '-'}`,
        `Scène : ${RI.c} appels, ${(RI.t / 1e6).toFixed(2)} M triangles, ${R.info.memory.textures} textures`,
        `Endroit : ${pc(s.u)}, ${s.where}, ${s.kmh} km/h`,
        `Version du site : ${document.lastModified}`
      ].join('\n');
    }
  };
}
