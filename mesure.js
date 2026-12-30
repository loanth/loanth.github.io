/* Page de mesure (?mesure) : tout reste sur l'écran, rien n'est envoyé. Relève chaque image de plus de 40 ms après le départ et ce qui l'a occupée. */
const F = {}, P = WebGL2RenderingContext.prototype; let js = 0, by = 0, tex = 0;
const wrap = (k, sz) => { const f = P[k]; P[k] = function (...a) { const t = performance.now(), r = f.apply(this, a), d = performance.now() - t; F[k] = (F[k] || 0) + d; if (sz) sz(a); return r; }; };
const big = a => { const x = a.find(v => v && typeof v === 'object' && (v.byteLength || v.width || v.naturalWidth)); if (x) by += x.byteLength || (x.naturalWidth || x.width) * (x.naturalHeight || x.height) * 4; };
for (const k of ['texImage2D', 'texSubImage2D', 'compressedTexSubImage2D', 'bufferData']) wrap(k, big);
wrap('bufferSubData', a => { by += a[4] ? a[4] * (a[2].BYTES_PER_ELEMENT || 1) : a[2].byteLength; });
for (const k of ['texStorage2D']) wrap(k, () => { tex++; });
for (const k of ['generateMipmap', 'compileShader', 'linkProgram', 'getProgramParameter', 'getShaderParameter', 'getProgramInfoLog', 'getActiveUniform', 'getUniformLocation', 'getActiveAttrib', 'readPixels', 'getBufferSubData', 'getQueryParameter', 'getSyncParameter', 'clientWaitSync', 'renderbufferStorageMultisample', 'checkFramebufferStatus', 'getParameter', 'getError', 'drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'clear', 'blitFramebuffer']) wrap(k);
const LT = []; try { new PerformanceObserver(l => { for (const e of l.getEntries()) LT.push([e.startTime, e.duration]); }).observe({ type: 'longtask' }); } catch (e) {}
const S = {}; export const sec = (k, f) => function (...a) { const t = performance.now(); try { return f.apply(this, a); } finally { S[k] = (S[k] || 0) + performance.now() - t; } };
const raf = window.requestAnimationFrame; window.requestAnimationFrame = f => raf.call(window, t => { const a = performance.now(); f(t); const d = performance.now() - a; js += d; if (f.name) S[f.name] = (S[f.name] || 0) + d; });
const t0 = performance.now();
export default function ({ R, AD, GT, QL, get }) {
  const e = document.createElement('div'); e.setAttribute('role', 'region'); e.setAttribute('aria-label', 'Mesures'); e.style.cssText = 'position:fixed;left:8px;top:8px;z-index:60;padding:10px 12px;max-width:62vw;background:#0b0c10;color:#fff;font:600 14px/1.4 Consolas,monospace;border:1px solid #555;white-space:pre-wrap;pointer-events:none'; document.body.appendChild(e);
  const L = []; let last = 0, go = 0, n = 0, pr = 0, rg = AD.r, w = 0, h = 0, gm = 0, gpu = window.__GPU || ''; const load = performance.now(); let D = [];
  const LD = (window.__LDT || []).filter((x, i, A) => i === 0 || x[0] !== A[i - 1][0]).map(x => x[0] + ':' + (x[1] / 1000).toFixed(1)).join('  ');
  const top = (o, k) => Object.entries(o).filter(x => x[1] > 3).sort((a, b) => b[1] - a[1]).slice(0, k).map(x => x[0] + ' ' + x[1].toFixed(0)).join(', ');
  const draw = () => {
    const v = L.slice().sort((a, b) => b.d - a.d).slice(0, 14).sort((a, b) => a.t - b.t), c = R.domElement;
    e.textContent = [`Étapes (% : s) ${LD}`, `Chargement ${((load) / 1000).toFixed(1)} s · ${gpu.replace(/^ANGLE \((.*)\)$/, '$1').slice(0, 70)}`, `Qualité ${QL}, palier ${AD.r} (départ ${AD.st}), image ${c.width}x${c.height}, essai carte ${AD.calG ? AD.calG.toFixed(1) : '?'} ms, processeur ${AD.calC ? AD.calC.toFixed(1) : '?'} ms`,
      `Carte ${GT.ms ? GT.ms.toFixed(1) : '?'} ms par image, pire ${GT.max.toFixed(0)} · ${D.length ? (1000 * D.length / D.reduce((a, b) => a + b, 0)).toFixed(0) : '?'} images/s · compression ${window.__cpt ? window.__cpt.n + (window.__cpt.done ? ' finie' : ' en cours') : 'non'}`,
      `${L.length} arrêts de plus de 40 ms en ${go ? ((performance.now() - go) / 1000).toFixed(0) : 0} s :`,
      ...v.map(x => `${x.t.toFixed(1)}s ${x.d.toFixed(0)}ms (js ${x.js.toFixed(0)}) à ${x.u} ${x.x}`)].join('\n');
  };
  const tick = now => {
    raf.call(window, tick); const s = get(); if (!s.started || document.hidden) { last = 0; for (const o of [F, S]) for (const k in o) delete o[k]; js = by = tex = 0; pr = R.info.programs.length; return; } if (!go) go = performance.now();
    if (last) {
      const d = now - last, c = R.domElement; D.push(d); if (D.length > 120) D.shift();
      if (d > 40) L.push({ t: (performance.now() - go) / 1000, d, js, u: (s.u * 100).toFixed(1) + '%', x: [top(F, 4), top(S, 4), by > 2e5 ? 'envoi ' + (by / 1e6).toFixed(1) + ' Mo' : '', tex ? tex + ' images' : '', R.info.programs.length !== pr ? 'shaders +' + (R.info.programs.length - pr) : '', AD.r !== rg ? 'palier ' + rg + '→' + AD.r : '', LT.length ? 'tâche ' + LT.map(x => x[1] | 0).join('/') : '', c.width !== w && w ? 'taille' : ''].filter(Boolean).join(' | ') });
      w = c.width; pr = R.info.programs.length; rg = AD.r;
    }
    last = now; for (const o of [F, S]) for (const k in o) delete o[k]; js = by = tex = 0; LT.length = 0; if (n++ % 30 === 0) draw();
  };
  raf.call(window, tick);
}
