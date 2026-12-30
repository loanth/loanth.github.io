/* Optimisations de rendu, sans changement visuel : découpe des gros maillages, tri de l'herbe visible, objets minuscules au loin, envois de textures étalés. */

/* Un maillage fusionné sur toute la route est dessiné en entier même si un seul coin est visible.
   On répartit ses triangles par tranches le long de la route (mêmes sommets, index séparés) : la caméra et les ombres n'en dessinent que l'utile. */
export function splitStatic(T, S, cell = 110, min = 5000) {
  const big = [], c = new T.Vector3(), p = new T.Vector3();
  S.updateMatrixWorld(true);
  S.traverse(o => {
    if (!o.isMesh || !o.layers.mask || o.isInstancedMesh || o.isSkinnedMesh || !o.frustumCulled || Array.isArray(o.material) || !o.material.isMeshStandardMaterial || o.material.transparent) return;
    const g = o.geometry;
    if (g.isInstancedBufferGeometry || g.groups.length > 1 || !g.attributes.position || g.drawRange.start || g.drawRange.count !== Infinity) return;
    if ((g.index ? g.index.count : g.attributes.position.count) < min * 9) return;
    if (!g.boundingSphere) g.computeBoundingSphere();
    if (g.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis() > cell * 1.3) big.push(o);
  });
  for (const o of big) {
    const g = o.geometry, pos = g.attributes.position, ix = g.index, n = ix ? ix.count : pos.count, at = i => ix ? ix.getX(i) : i, cells = new Map();
    for (let i = 0; i < n; i += 3) {
      const a = at(i), b = at(i + 1), d = at(i + 2);
      c.fromBufferAttribute(pos, a).add(p.fromBufferAttribute(pos, b)).add(p.fromBufferAttribute(pos, d)).multiplyScalar(1 / 3).applyMatrix4(o.matrixWorld);
      const k = Math.floor(c.z / cell);
      let l = cells.get(k); if (!l) cells.set(k, l = []);
      l.push(a, b, d);
    }
    // tranches voisines trop légères : regroupées, pour ne pas multiplier les appels de dessin
    const parts = []; let cur = null;
    for (const k of [...cells.keys()].sort((a, b) => a - b)) { const l = cells.get(k); if (cur && cur.length < min * 3) for (const i of l) cur.push(i); else parts.push(cur = l); }
    if (parts.length < 2) continue;
    for (const l of parts) {
      const h = new T.BufferGeometry(), bb = new T.Box3();
      for (const k in g.attributes) h.setAttribute(k, g.attributes[k]);
      h.setIndex(new T.BufferAttribute(pos.count > 65535 ? new Uint32Array(l) : new Uint16Array(l), 1));
      for (const i of l) bb.expandByPoint(p.fromBufferAttribute(pos, i));
      h.boundingBox = bb; h.boundingSphere = bb.getBoundingSphere(new T.Sphere()); h.boundingSphere.radius += 1;
      const m = new T.Mesh(h, o.material);
      m.castShadow = o.castShadow; m.receiveShadow = o.receiveShadow; m.renderOrder = o.renderOrder; m.layers.mask = o.layers.mask;
      if (o.customDepthMaterial) m.customDepthMaterial = o.customDepthMaterial;
      m.matrixAutoUpdate = false; m.raycast = () => {};
      // un changement de matériau sur l'original suit sur les morceaux
      Object.defineProperty(m, 'material', { get: () => o.material, set() {}, configurable: true });
      o.add(m);
    }
    o.layers.mask = 0;
  }
  return big.length;
}

/* même bruit que vnF() dans le shader des champs (entiers exacts : résultat identique sur la carte graphique) */
const mod = (a, b) => a - b * Math.floor(a / b), vnH = (x, y) => { const n = mod(x * 37 + y * 57, 289); return mod((n * 34 + 1) * n, 289) / 289; };
export function vnF(x, y) {
  const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g);
  return (vnH(i, j) * (1 - f) + vnH(i + 1, j) * f) * (1 - g) + (vnH(i, j + 1) * (1 - f) + vnH(i + 1, j + 1) * f) * g;
}

/* Herbe et fleurs : la tuile de touffes suit la caméra. On n'envoie que celles qui sont à la fois dans le rayon utile et dans le champ. */
export function grassCuller(T, GF) {
  const F = [], pv = new T.Matrix4(), fr = new T.Frustum(), last = new Float64Array(20);
  let dens = 1, dirty = true, turn = 0, still = 0, lx = 0, lz = 0; const P3 = 3, MG = 2.6;
  return {
    F,
    density(d) { if (d !== dens) { dens = d; dirty = true; } },
    /* a : décalages (x, z, angle, échelle) ; r : rayon d'une touffe à l'échelle 1 ; r0/r1 : anneau visible ; ex : attribut scalaire associé */
    add(g, a, { gt, r, r0 = 0, r1, ex = null, keep = null, mask = null }) {
      let n = a.length / 4;
      if (keep) { let k = 0; for (let j = 0; j < n; j++) if (keep(a, j)) { a.copyWithin(k * 4, j * 4, j * 4 + 4); k++; } n = k; }
      const A = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(T.DynamicDrawUsage); A.array.set(a.subarray(0, n * 4)); g.setAttribute('ofs', A);
      let E = null; if (ex) { E = new T.InstancedBufferAttribute(ex.slice(0, n), 1).setUsage(T.DynamicDrawUsage); g.setAttribute(ex.name_ || 'cel', E); }
      g.instanceCount = n;
      // répartition en trois lots de poids voisins
      const W3 = [0, 0, 0]; for (const f of F) W3[f.k] += f.n; const k = W3.indexOf(Math.min(...W3));
      F.push({ k, g, a: a.slice(0, n * 4), n, gt, r, r0, r1, A, E, ex, mask }); dirty = true;
    },
    run(cam) {
      cam.updateMatrixWorld(); pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse.copy(cam.matrixWorld).invert());
      const ux = GF.uC.value.x, uz = GF.uC.value.y; let same = !dirty; const e = pv.elements;
      for (let i = 0; i < 16; i++) if (Math.abs(last[i] - e[i]) > 1e-7) { same = false; last[i] = e[i]; }
      if (last[16] !== ux || last[17] !== uz) { same = false; last[16] = ux; last[17] = uz; }
      if (!GF.uHT) return;
      // un tiers des champs par image, avec une marge autour du champ de vision ; tout d'un coup après un saut ou un changement de densité
      const all = dirty || Math.abs(ux - lx) + Math.abs(uz - lz) > 6; if (same && !all) { if (still >= P3) return; still++; } else still = 0; dirty = false; lx = ux; lz = uz; turn = (turn + 1) % P3;
      fr.setFromProjectionMatrix(pv);
      const P = fr.planes, H = GF.uHT.value.image.data, W = GF.uSz.value.x, HH = GF.uSz.value.y, ox = GF.uO.value.x, oz = GF.uO.value.y, cx = GF.uCs.value.x, cz = GF.uCs.value.y;
      const q = []; for (let i = 0; i < 4; i++) q.push(P[i].normal.x, P[i].normal.y, P[i].normal.z, P[i].constant);
      const [a0, b0, c0, d0, a1, b1, c1, d1, a2, b2, c2, d2, a3, b3, c3, d3] = q;
      for (let fi = 0; fi < F.length; fi++) {
        const f = F[fi]; if (!all && f.k !== turn) continue;
        const { a, n, gt, r } = f, h = gt / 2, R1 = f.r1 * f.r1, R0 = f.r0 * f.r0, o = f.A.array, m = dens < 1 ? Math.round(n * dens) : n; let k = 0;
        for (let j = 0; j < m; j++) {
          const i = j * 4; let x = (a[i] - ux + h) % gt, z = (a[i + 1] - uz + h) % gt; if (x < 0) x += gt; if (z < 0) z += gt; x -= h; z -= h;
          const D = x * x + z * z; if (D > R1 || D < R0) continue; x += ux; z += uz;
          const gx = (x - ox) / cx, gz = (z - oz) / cz, ix = gx | 0, iz = gz | 0; if (ix < 0 || iz < 0 || ix > W - 2 || iz > HH - 2) continue;
          const u = gx - ix, w = gz - iz, t = (iz * W + ix) * 4, v = t + W * 4;
          const y = (H[t] * (1 - u) + H[t + 4] * u) * (1 - w) + (H[v] * (1 - u) + H[v + 4] * u) * w, s = -(r * a[i + 3] + MG);
          if (a0 * x + b0 * y + c0 * z + d0 < s || a1 * x + b1 * y + c1 * z + d1 < s || a2 * x + b2 * y + c2 * z + d2 < s || a3 * x + b3 * y + c3 * z + d3 < s || f.mask && !f.mask(x, z)) continue;
          const l = k * 4; o[l] = a[i]; o[l + 1] = a[i + 1]; o[l + 2] = a[i + 2]; o[l + 3] = a[i + 3]; if (f.E) f.E.array[k] = f.ex[j]; k++;
        }
        f.g.instanceCount = k;
        if (k) { f.A.updateRange.offset = 0; f.A.updateRange.count = k * 4; f.A.needsUpdate = true; if (f.E) { f.E.updateRange.offset = 0; f.E.updateRange.count = k; f.E.needsUpdate = true; } }
      }
    }
  };
}

/* Objets qui font moins de trois pixels à l'écran (un et demi pour ceux qui brillent) : inutile de les dessiner. Vérifiés par petits lots, image après image. */
export function tinyCuller(T, S) {
  let L = null, i = 0, C = 1; const s = new T.Sphere(), SC = [], PX = 1.6;
  /* maillage fixe et lourd : une version lointaine sera préparée au calme */
  const heavy = o => { const g = o.geometry; return !o.isInstancedMesh && !o.isSkinnedMesh && !g.isInstancedBufferGeometry && !Array.isArray(o.material) && !g.morphAttributes.position && g.attributes.normal && !g.drawRange.start && g.drawRange.count === Infinity && (g.index ? g.index.count : g.attributes.position.count) > 9000 ? { g0: g, cell: .45, mid: .15 } : null; };
  /* foule, pièces répétées : l'ensemble s'allège d'un bloc, selon la taille d'une pièce */
  const crowd = o => { const g = o.geometry, n = (g.index ? g.index.count : g.attributes.position.count); if (g.isInstancedBufferGeometry || Array.isArray(o.material) || !g.attributes.normal || g.morphAttributes.position || n < 600 || n * o.count < 120000 && !o.userData.mid) return null; if (!g.boundingSphere) g.computeBoundingSphere(); const r = g.boundingSphere.radius; return r > .3 && r < 4 ? { g0: g, cell: r * .09, mid: o.userData.mid, inst: 1 } : null; };
  return {
    /* 1 = normal ; au-delà, les petits objets et les détails disparaissent plus tôt */
    coarse(c) { C = c; },
    /* prépare les versions lointaines une par une, pendant les temps morts */
    async lods() {
      /* une demande par maillage et par finesse, réparties entre plusieurs fils */
      const A = new Map(), B = new Map(), ask = (M, l, c, o) => { if (!M.has(l.g0)) M.set(l.g0, farIndex(T, l.g0, c / o.matrixWorld.getMaxScaleOnAxis())); }, E = L.filter(e => e.l && !e.l.g && !e.l.no);
      for (const e of E) { ask(A, e.l, e.l.cell, e.o); if (e.l.mid) ask(B, e.l, e.l.mid, e.o); }
      for (const e of E) { const g = await A.get(e.l.g0); if (g) e.l.g = g; else e.l.no = 1; if (e.l.mid) e.l.m = await B.get(e.l.g0); }
    },
    maskOf: o => { const e = L && L.find(e => e.o === o); return o.userData.hors ? 0 : e ? e.m : o.layers.mask; },
    *variants() { for (const e of L || []) if (e.l) for (const g of [e.l.g, e.l.m]) if (g) yield [e.o, g]; },
    /* f(position caméra) : appelé à chaque image */
    each(f) { SC.push(f); },
    scan() {
      if (L) for (const e of L) { e.o.layers.mask = e.o.userData.hors ? 0 : e.m; if (e.l && (e.l.g || e.l.m)) e.o.geometry = e.l.g0; }
      L = []; S.traverse(o => {
        if (!(o.isMesh || o.isLine) || !o.frustumCulled || !o.layers.mask || !o.material || [].concat(o.material).some(m => m.isShaderMaterial)) return;
        if (o.isInstancedMesh) { if (!o.boundingSphere) o.computeBoundingSphere(); } else if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
        const l = o.userData.lod || (o.userData.lod = o.isInstancedMesh ? crowd(o) : !o.userData.net && o.geometry.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis() > 3 ? heavy(o) : null);
        L.push({ o, l, m: o.layers.mask, t: [].concat(o.material).some(m => m.isMeshBasicMaterial || m.emissiveIntensity > 1) ? .6 : 1.4, p: o.userData.pres });
      });
    },
    run(cam, hpx) {
      if (!L || !L.length) return; const k = hpx * .5 * cam.projectionMatrix.elements[5], c = cam.position;
      for (const f of SC) f(c);
      for (let n = Math.min(L.length, 240); n--;) {
        const e = L[i = (i + 1) % L.length], o = e.o; s.copy(o.isInstancedMesh ? o.boundingSphere : o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);
        o.layers.mask = o.userData.hors || s.radius >= 0 && s.radius * k < s.center.distanceTo(c) * e.t * (e.p ? Math.min(C, 1.2) : C) ? 0 : e.m; // moto et pilote (pres) : jamais allégés jusqu'à perdre le casque
        if (e.l && (e.l.g || e.l.m)) { // trois niveaux : complet, intermédiaire, lointain ; petite marge pour ne pas osciller
          const l = e.l, d = s.center.distanceTo(c) - s.radius, G = o.geometry, h = x => d > (x * k / PX) / C * (G === l.g0 ? 1 : G === l.g || x === l.mid ? .94 : 1);
          o.geometry = l.g && h(l.cell) ? l.g : l.m && h(l.mid) ? l.m : l.g0;
        }
      }
    }
  };
}

/* Version lointaine d'un maillage : mêmes sommets, index allégé. Les triangles plus petits qu'une maille (moins de deux pixels à cette distance) disparaissent ;
   les longues barres fines gardent leurs triangles d'origine. */
function farCalc({ p, m, ix, cell, big16 }) {
  const n = ix ? ix.length : p.length / 3, M = new Map(), out = [], id = new Float64Array(p.length / 3).fill(-1), big = 48 * cell * cell, flat = 12 * cell * cell, q = 1 / cell, rd = Math.round;
  const key = i => { let r = id[i]; if (r < 0) { const j = i * 3, k = ((((rd(p[j] * q) + 4096) * 8192 + rd(p[j + 1] * q) + 4096) * 8192 + rd(p[j + 2] * q) + 4096) * 27) + (rd(m[j]) + 1) * 9 + (rd(m[j + 1]) + 1) * 3 + rd(m[j + 2]) + 1; r = M.get(k); if (r === undefined) M.set(k, r = i); id[i] = r; } return r; };
  const same = (a, b) => rd(p[a * 3] * q) === rd(p[b * 3] * q) && rd(p[a * 3 + 1] * q) === rd(p[b * 3 + 1] * q) && rd(p[a * 3 + 2] * q) === rd(p[b * 3 + 2] * q);
  const len = (a, b) => { const x = p[a * 3] - p[b * 3], y = p[a * 3 + 1] - p[b * 3 + 1], z = p[a * 3 + 2] - p[b * 3 + 2]; return x * x + y * y + z * z; };
  for (let i = 0; i < n; i += 3) {
    const a = ix ? ix[i] : i, b = ix ? ix[i + 1] : i + 1, c = ix ? ix[i + 2] : i + 2;
    if (same(a, b) || same(b, c) || same(a, c)) { if (Math.max(len(a, b), len(b, c), len(a, c)) > big) out.push(a, b, c); continue; }
    // grande face (façade, panneau) : sommets d'origine, sinon elle avance de quelques centimètres et cache l'affiche posée devant
    if (Math.max(len(a, b), len(b, c), len(a, c)) > flat) out.push(a, b, c); else out.push(key(a), key(b), key(c));
  }
  return out.length > n * .7 ? null : big16 ? new Uint32Array(out) : new Uint16Array(out);
}
// calcul dans un fil séparé : la page ne s'arrête jamais pour ça
/* fils de calcul : autant que la machine le permet, sans prendre tous ses cœurs */
const NW = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1));
let FW = null;
export function farIndex(T, g, cell) {
  const P = g.attributes.position, N = g.attributes.normal;
  if (P.isInterleavedBufferAttribute || P.array.constructor !== Float32Array) return Promise.resolve(null);
  let nm = N.array; if (N.isInterleavedBufferAttribute) { if (N.data.stride !== 4 || N.data.array.constructor !== Int8Array) return Promise.resolve(null); nm = new Float32Array(N.count * 3); for (let i = 0, d = N.data.array; i < N.count; i++) for (let j = 0; j < 3; j++) nm[i * 3 + j] = d[i * 4 + j] / 127; } else if (N.normalized) return Promise.resolve(null);
  if (!FW) { FW = { L: [], k: 0 }; const u = URL.createObjectURL(new Blob([farCalc.toString() + ';onmessage=e=>{const r=farCalc(e.data);postMessage(r,r?[r.buffer]:[])}'], { type: 'text/javascript' })); for (let i = 0; i < NW; i++) { const w = new Worker(u); w.Q = []; w.onmessage = e => w.Q.shift().f(e); w.onerror = e => { const q = w.Q.shift(); if (q) q.ko(e); }; FW.L.push(w); } }
  return new Promise((ok, ko) => {
    /* le fil qui a le moins de sommets en attente */
    const w = FW.L.reduce((a, b) => (b.n || 0) < (a.n || 0) ? b : a), sz = P.count; w.n = (w.n || 0) + sz;
    const f = e => { w.n -= sz; if (!e.data) return ok(null); if (!g.boundingSphere) g.computeBoundingSphere(); const h = new T.BufferGeometry(); for (const k in g.attributes) h.setAttribute(k, g.attributes[k]); h.setIndex(new T.BufferAttribute(e.data, 1)); h.boundingSphere = g.boundingSphere; h.boundingBox = g.boundingBox; ok(h); };
    w.Q.push({ f, ko }); w.postMessage({ p: P.array, m: nm, ix: g.index ? g.index.array : null, cell, big16: P.count > 65535 });
  });
}
// à appeler quand tout est calculé
export const farDone = () => { if (FW) for (const w of FW.L) w.terminate(); FW = null; };

/* Gros objets semés sur toute la route (rochers) : seuls les proches sont dessinés en détail, les autres avec la version lointaine, et rien au-delà du visible. */
export function splitNear(T, S, TC, list, near = 70, far = 420, cell = .16) {
  const H = [], c = new T.Vector3(), last = new T.Vector3(1e9, 0, 0), m = new T.Matrix4();
  for (const o of list) { const a = o.instanceMatrix.array.slice(0, o.count * 16); o.frustumCulled = false; H.push({ o, a, n: o.count, f: null }); }
  const run = p => {
    if (last.distanceToSquared(p) < 36) return; last.copy(p);
    for (const h of H) {
      let i = 0, j = 0; const A = h.o.instanceMatrix.array, B = h.f && h.f.instanceMatrix.array;
      for (let k = 0; k < h.n; k++) { const x = h.a[k * 16 + 12] - p.x, z = h.a[k * 16 + 14] - p.z, d = Math.hypot(x, z), s = h.a.subarray(k * 16, k * 16 + 16); if (d < near || !B && d < far) A.set(s, i++ * 16); else if (d < far) B.set(s, j++ * 16); }
      h.o.count = i; h.o.visible = i > 0; h.o.instanceMatrix.needsUpdate = true; if (h.f) { h.f.count = j; h.f.visible = j > 0; h.f.instanceMatrix.needsUpdate = true; }
    }
  };
  TC.each(run);
  return async () => { for (const h of H) { const g = await farIndex(T, h.o.geometry, cell); if (!g) continue; const f = new T.InstancedMesh(g, h.o.material, h.n); f.frustumCulled = false; f.count = 0; f.receiveShadow = true; f.layers.mask = h.o.layers.mask; S.add(f); h.f = f; } last.x = 1e9; };
}

/* Envoie les textures à la carte graphique par tranches de quelques millisecondes : la page reste fluide. */
export async function uploadTextures(R, S, slice = 9) {
  let s1 = slice;
  const Q = new Set(), tx = v => { if (v && v.isTexture && !v.isRenderTargetTexture && v.image && !Q.has(v)) Q.add(v); };
  (Array.isArray(S) ? { traverse: f => S.forEach(f) } : S).traverse(o => { for (const m of o.material ? [].concat(o.material) : []) { for (const k in m) tx(m[k]); if (m.uniforms) for (const k in m.uniforms) tx(m.uniforms[k].value); } });
  let t = performance.now();
  for (const v of Q) {
    try { R.initTexture(v); } catch (e) {}
    // machine lente : tranches plus grosses, sinon l'attente entre deux images s'éternise
    if (performance.now() - t > s1) { const w = performance.now(); await new Promise(r => setTimeout(r)); t = performance.now(); s1 = Math.max(slice, Math.min(60, (t - w) * .4)); }
  }
}

/* Tout dessiner une fois avant le départ, par petits lots : la carte graphique reçoit chaque maillage, chaque version lointaine, chaque image et finit ses shaders.
   Sinon ce travail tombe pendant la conduite, au premier passage devant chaque décor. */
export async function warmDraw(T, R, S, cam, rt, TC, step = () => {}, slice = 24) {
  const L = [], vis = new Map(), lay = new Map(), cul = new Map(), geo = new Map(), show = o => { if (!o.visible) { vis.set(o, false); o.visible = true; } };
  S.traverse(o => { if (o.isLight) { let v = true; for (let q = o; q; q = q.parent) if (!q.visible) v = false; if (!v) { lay.set(o, o.layers.mask); o.layers.mask = 0; } } });
  S.traverse(o => { if (o.isReflector || o === S || !(o.isMesh || o.isLine || o.isPoints || o.isSprite) || !o.material) { if (o.isReflector) { lay.set(o, o.layers.mask); o.layers.mask = 0; } return; } L.push([o, TC.maskOf(o)]); });
  for (const [o] of L) { for (let q = o; q && q !== S; q = q.parent) show(q); lay.set(o, o.layers.mask); o.layers.mask = 0; cul.set(o, o.frustumCulled); o.frustumCulled = false; }
  const jobs = []; for (const [o, m] of L) jobs.push([o, m, null]); for (const [o, g] of TC.variants()) if (cul.has(o)) jobs.push([o, 1, g]);
  const auto = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; let n = 40, i = 0;
  const put = () => { for (const [o, m] of vis) o.visible = m; for (const [o, m] of lay) o.layers.mask = m; for (const [o, c] of cul) o.frustumCulled = c; vis.clear(); lay.clear(); cul.clear(); R.shadowMap.autoUpdate = auto; };
  try {
    while (i < jobs.length) {
      const t = performance.now(), B = jobs.slice(i, i + n), g0 = []; i += B.length;
      for (const [o, m, g] of B) { if (g) { g0.push([o, o.geometry]); o.geometry = g; } o.layers.mask = m || 1; }
      const old = R.getRenderTarget(); R.shadowMap.needsUpdate = true; R.setRenderTarget(rt()); try { R.render(S, cam); } catch (e) { console.warn('dessin', e); } R.setRenderTarget(old);
      for (const [o, g] of g0) o.geometry = g; for (const [o] of B) o.layers.mask = 0;
      /* attendre vraiment la carte graphique : sinon le travail s'empile et retombe après le départ */
      const gl = R.getContext(), f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); const t1 = performance.now(); do await new Promise(r => setTimeout(r)); while (gl.getSyncParameter(f, gl.SYNC_STATUS) !== gl.SIGNALED && performance.now() - t1 < 4000); gl.deleteSync(f);
      const d = performance.now() - t; n = Math.max(8, Math.min(160, d < slice ? n * 2 : d > slice * 3 ? n >> 1 : n)); step(i / jobs.length);
    }
  } finally { put(); }
  return jobs.length;
}

/* Reflets du ciel (PMREM), étalés sur plusieurs images. three.js refait tout d'un bloc et recompile un shader à chaque fois : un à-coup régulier sur la route.
   Ici : les six faces dans une image, puis un niveau de flou par image, et on échange les textures à la fin. */
export function skyEnv(T, R, G, scene, done) {
  const P = (1 + Math.sqrt(5)) / 2, I = 1 / P, v = (x, y, z) => new T.Vector3(x, y, z);
  const AX = [v(1, 1, 1), v(-1, 1, 1), v(1, 1, -1), v(-1, 1, -1), v(0, P, I), v(0, P, -I), v(I, 0, P), v(-I, 0, P), v(P, I, 0), v(-P, I, 0)];
  const cam = new T.PerspectiveCamera(90, 1, .1, 100), upS = [1, -1, 1, 1, 1, 1], fw = [1, 1, 1, -1, -1, -1];
  let rt = [], k = 0, i = -1;
  const wrap = f => { const t = R.getRenderTarget(), a = R.autoClear; R.autoClear = false; f(); R.autoClear = a; R.setRenderTarget(t); };
  function faces(o) {
    const s = G._cubeSize;
    for (let f = 0; f < 6; f++) {
      const c = f % 3; if (c === 1) { cam.up.set(0, 0, upS[f]); cam.lookAt(0, fw[f], 0); } else { cam.up.set(0, upS[f], 0); c ? cam.lookAt(0, 0, fw[f]) : cam.lookAt(fw[f], 0, 0); }
      const x = c * s, y = f > 2 ? s : 0; o.viewport.set(x, y, s, s); o.scissor.set(x, y, s, s); R.setRenderTarget(o); R.render(scene, cam);
    }
  }
  const blur = (o, n) => { const s = G._sigmas; G._blur(o, n - 1, n, Math.sqrt(s[n] * s[n] - s[n - 1] * s[n - 1]), AX[(n - 1) % 10]); };
  const end = () => { const o = rt[k]; i = -1; o.scissorTest = false; o.viewport.set(0, 0, o.width, o.height); o.scissor.set(0, 0, o.width, o.height); done(o.texture); k ^= 1; };
  return {
    get busy() { return i >= 0; },
    start(now) {
      if (!rt.length) { G._setSize(256); for (let q = 0; q < 2; q++) { const o = G._allocateTargets(); o.scissorTest = true; rt.push(o); } }
      i = 0; if (now) while (i >= 0) this.step();
    },
    step() {
      if (i < 0) return; const o = rt[k];
      G._setSize(256); o.scissorTest = true;
      wrap(() => { if (i === 0) faces(o); else blur(o, i); });
      if (++i >= G._lodPlanes.length) end();
    }
  };
}

/* Met en cache, trois par trois et en basse priorité, les ressources d'une visite avant le clic. Rien en connexion lente ou économie de données. */
export function prefetcher(zones) {
  const seen = new Set(), Q = []; let run = 0;
  const n = navigator.connection, ok = !(n && (n.saveData || /2g|3g/.test(n.effectiveType || '')));
  const push = u => { if (!seen.has(u)) { seen.add(u); Q.push(u); } };
  async function pump() { run++; while (Q.length) try { const a = await fetch(Q.shift(), { priority: 'low' }); await a.arrayBuffer(); } catch (e) {} run--; }
  return u => {
    if (!ok) return;
    for (const z of zones) if (!z.done && u >= z[0] && u < z[1]) {
      z.done = true; const d = 'assets/visite/';
      for (const p of z[2]) push('visite/' + p + '.js');
      for (const s of z[3]) for (const k of ['diff', 'nor', 'rough']) push(d + s + '_' + k + '.webp');
      for (const m of z[4]) { push(d + m + '.json'); for (const k of ['diff', 'nor', 'arm']) push(d + m + '_' + k + '.webp'); }
    }
    while (Q.length && run < 3) pump();
  };
}

/* Regroupe les petites pièces fixes d'un objet (boulons, tôles, montants) qui partagent la même matière : même image, bien moins d'appels de dessin.
   Laissés tels quels : pièces avec enfants, matières au shader personnalisé (elles lisent la position locale), pièces de « keep ». */
export function mergeStatic(T, merge, g, keep = []) {
  const B = new Map();
  for (const o of g.children) {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.children.length || !o.visible || keep.includes(o) || Array.isArray(o.material) || o.material.transparent || o.material._obc) continue;
    const a = o.geometry.attributes; if (!a.position || !a.normal || !a.uv) continue;
    const k = [o.material.uuid, o.castShadow, o.receiveShadow, o.renderOrder, o.layers.mask, !!(o.material.vertexColors && a.color)].join();
    if (!B.has(k)) B.set(k, []); B.get(k).push(o);
  }
  let n = 0;
  for (const L of B.values()) {
    if (L.length < 2) continue;
    const vc = L[0].material.vertexColors && L[0].geometry.attributes.color;
    const gs = L.map(o => {
      const s = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      for (const k of Object.keys(s.attributes)) if (!['position', 'normal', 'uv'].includes(k) && !(vc && k === 'color')) s.deleteAttribute(k);
      s.morphAttributes = {}; s.clearGroups(); o.updateMatrix(); return s.applyMatrix4(o.matrix);
    });
    const m = merge(gs, false); if (!m) continue;
    const o0 = L[0], o = new T.Mesh(m, o0.material);
    o.castShadow = o0.castShadow; o.receiveShadow = o0.receiveShadow; o.renderOrder = o0.renderOrder; o.layers.mask = o0.layers.mask;
    for (const q of L) g.remove(q); g.add(o); n += L.length - 1;
  }
  return n;
}

/* Une même image chargée plusieurs fois (murs en pierre, planches…) n'occupe qu'une seule place en mémoire vidéo. */
export function shareImages(T) {
  const P = T.TextureLoader.prototype, load = P.load, M = new Map();
  P.load = function (u, ok, pr, er) {
    return load.call(this, u, t => {
      if (this.manager === T.DefaultLoadingManager && /assets\/ph\//.test(u)) { const s = M.get(u); if (s && s.data) t.source = s; else M.set(u, t.source); }
      if (ok) ok(t);
    }, pr, er);
  };
}

/* Affiches des projets : petite image au loin, grande seulement quand on passe devant. draw(ctx, l, h, photo) peint l'affiche à n'importe quelle taille. */
export function posters(T, R, { near, far, load }) {
  const L = []; let todo = null;
  const paint = (e, w) => { const c = document.createElement('canvas'); c.width = w; c.height = w / 2; e.draw(c.getContext('2d'), w, w / 2, e.im || null); return c; };
  const put = (e, w, c) => { const old = e.t.image; e.t.dispose(); e.t.image = c; e.t.needsUpdate = true; e.w = w; if (old) old.width = old.height = 1; };
  /* photo décodée et réduite hors du fil principal : la peindre ne coûte presque plus rien */
  const photo = async src => {
    const im = new Image(); im.decoding = 'async'; im.src = src; await im.decode();
    const w = Math.min(im.naturalWidth, Math.round(near * .58)); try { return await createImageBitmap(im, { resizeWidth: w, resizeHeight: Math.round(w * im.naturalHeight / im.naturalWidth), resizeQuality: 'high' }); } catch (x) { return im; }
  };
  return {
    /* more : autres images, montrées tour à tour (toutes les 3 s) quand on est à moins de 80 m */
    add(t, pos, src, draw, more) { const e = { t, pos, src, draw, w: 0, im: null, st: 0, more, k: 0, tm: 0, ims: [] }; L.push(e); put(e, far, paint(e, far)); },
    /* une seule étape par appel : peindre, puis envoyer à la carte graphique au passage suivant */
    run(p, idle = true) {
      if (todo) { const { e, w, c } = todo; todo = null; put(e, w, c); try { R.initTexture(e.t); } catch (x) {} return; }
      for (const e of L) if (!e.st && e.pos.distanceTo(p) < load) { e.st = 1; photo(e.src).then(im => { e.im = im; e.st = 2; }).catch(() => { e.st = 4; }); return; }
      for (const e of L) {
        const d = e.pos.distanceTo(p), w = d < 95 ? near : d > 130 ? far : e.w;
        if (e.st === 2 || w !== e.w && idle) { if (e.st === 2) e.st = 3; todo = { e, w, c: paint(e, w) }; return; }
        if (idle && e.more && e.st === 3 && w === near && d < 80) {
          const n = performance.now(); if (!e.tm) { e.tm = n; e.ims[0] = e.im; }
          if (n - e.tm > 3000) { e.tm = n; const k = (e.k + 1) % e.more.length, ok = im => { e.ims[k] = im; e.im = im; e.k = k; e.st = 2; }; if (e.ims[k]) ok(e.ims[k]); else photo(e.more[k]).then(ok).catch(() => { e.more = null; }); return; }
        }
      }
    }
  };
}

/* rend la main au navigateur entre deux étapes de construction (sans le ralentissement des minuteries en arrière-plan) */
const mc = new MessageChannel(), wait = []; mc.port1.onmessage = () => wait.shift()();
export const breathe = () => new Promise(r => { wait.push(r); mc.port2.postMessage(0); });

/* Démarrage par étapes : on prépare d'abord les matières visibles au début de la route, puis les autres en arrière-plan, les plus proches de la moto en premier.
   Un objet dont la matière n'est pas prête est masqué (layers) ; ceux qui partagent une matière déjà prête restent visibles, même au loin. */
export function stager(T, R, S, cam, rt, r0) {
  const ok = new Set(), wait = new Map(), seen = new Set(), sp = new T.Sphere(), mats = o => [].concat(o.material);
  const center = o => {
    const g = o.geometry; if (!g) return null;
    if (o.isInstancedMesh) { if (!o.boundingSphere) o.computeBoundingSphere(); sp.copy(o.boundingSphere); } else { if (!g.boundingSphere) g.computeBoundingSphere(); sp.copy(g.boundingSphere); }
    return sp.radius >= 0 ? sp.applyMatrix4(o.matrixWorld) : null;
  };
  const shown = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const compile = l => {
    const p = { traverse: f => l.forEach(f), traverseVisible() {} }, t = R.getRenderTarget(); let q;
    R.setRenderTarget(rt()); try { q = R.compileAsync(p, cam, S); } catch (e) {} R.setRenderTarget(t);
    return Promise.race([q, new Promise(r => setTimeout(r, 20000))]).catch(() => {});
  };
  const api = {
    /* p0 : point de départ, null = tout préparer d'un coup */
    async near(p0) {
      S.updateMatrixWorld(); const L = [], late = [];
      S.traverse(o => {
        if (!o.material || !o.layers.mask || seen.has(o)) return; seen.add(o);
        let n = true; if (p0) { if (!o.frustumCulled && !o.isInstancedMesh) n = shown(o); else { const c = center(o); n = !c || c.center.distanceTo(p0) - c.radius < r0; } }
        for (const m of mats(o)) if (m.transparent && m.side === T.DoubleSide) m.forceSinglePass = true; /* sinon three.js prépare deux fois la matière à chaque image */
        if (n) { L.push(o); for (const m of mats(o)) ok.add(m); } else late.push(o);
      });
      for (const o of late) if (!mats(o).every(m => ok.has(m))) { wait.set(o, o.layers.mask); o.layers.mask = 0; }
      await compile(L); return L;
    },
    async far(pos, upload) {
      let n = 12;
      while (wait.size) {
        const t = performance.now();
        const E = [...wait.keys()].map(o => { const c = center(o); return [c ? c.center.distanceTo(pos()) - c.radius : 0, o]; }).sort((a, b) => a[0] - b[0]);
        const M = new Set(), L = []; for (const [, o] of E) { if (M.size < n) for (const m of mats(o)) M.add(m); if (mats(o).every(m => M.has(m) || ok.has(m))) L.push(o); }
        await compile(L); await upload(L);
        for (const m of M) ok.add(m); for (const o of L) { o.layers.mask = wait.get(o); wait.delete(o); }
        await new Promise(r => setTimeout(r, 16));
        // images lentes : de plus gros lots, sinon le fond de la route tarde
        n = performance.now() - t > 300 ? Math.min(24, n * 2) : 12;
      }
    },
    todo: 0,
    get left() { return wait.size + api.todo; }
  };
  return api;
}

/* Touffe d'herbe vue de loin : on garde une feuille sur deux (composantes séparées du maillage), élargie pour couvrir la même surface. */
export function thinGrass(T, g, wide = 1.75) {
  const P = g.attributes.position, ix = g.index; if (!ix || !P.array || P.isInterleavedBufferAttribute) return null;
  const n = P.count, up = new Int32Array(n).map((_, i) => i), root = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (let i = 0; i < ix.count; i += 3) { const a = root(ix.getX(i)); up[root(ix.getX(i + 1))] = a; up[root(ix.getX(i + 2))] = a; }
  const C = new Map(); for (let i = 0; i < ix.count; i += 3) { const r = root(ix.getX(i)); let c = C.get(r); if (!c) C.set(r, c = []); c.push(ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)); }
  if (C.size < 8) return null;
  const pos = new Float32Array(n * 3), out = []; for (let i = 0; i < n; i++) { pos[i * 3] = P.getX(i); pos[i * 3 + 1] = P.getY(i); pos[i * 3 + 2] = P.getZ(i); }
  let k = 0; for (const c of [...C.values()].sort((a, b) => b.length - a.length)) {
    if (k++ % 2) continue; out.push(...c);
    // élargie autour de son axe, tranche par tranche de hauteur
    const V = [...new Set(c)], S = new Map(); let y0 = 1e9, y1 = -1e9; for (const v of V) { y0 = Math.min(y0, P.getY(v)); y1 = Math.max(y1, P.getY(v)); }
    const h = (y1 - y0) / 6 || 1, key = v => Math.round((P.getY(v) - y0) / h); for (const v of V) { const q = S.get(key(v)) || [0, 0, 0]; q[0] += P.getX(v); q[1] += P.getZ(v); q[2]++; S.set(key(v), q); }
    for (const v of V) { const q = S.get(key(v)); if (q[2] < 2) continue; const x = q[0] / q[2], z = q[1] / q[2]; pos[v * 3] = x + (P.getX(v) - x) * wide; pos[v * 3 + 2] = z + (P.getZ(v) - z) * wide; }
  }
  const f = new T.BufferGeometry(); for (const a in g.attributes) f.setAttribute(a, g.attributes[a]); f.setAttribute('position', new T.BufferAttribute(pos, 3)); f.setIndex(out); f.userData = { avant: ix.count / 3, apres: out.length / 3, feuilles: C.size }; return f;
}

/* Décors entiers : au-delà de 650 m, brume et relief les cachent (mesuré point par point sur tout le trajet). Les très grands (userData.loin) restent. */
export function farGroups(T, max) {
  const L = [], b = new T.Box3();
  return {
    add(list, big = 1e9, mx = max) { for (const g of list) { if (!g.isGroup || g.userData.loin) continue; let light = 0; g.traverse(o => { if (o.isLight) light = 1; }); if (light) continue; b.setFromObject(g); const c = b.getCenter(new T.Vector3()); if (!isFinite(c.x) || b.getSize(new T.Vector3()).length() > big) continue; L.push({ g, c, r: Math.min(140, b.getSize(new T.Vector3()).length() / 2), v: true, mx: g.userData.max || mx }); } },
    run(p) { for (const e of L) { const d = Math.hypot(e.c.x - p.x, e.c.z - p.z) - e.r, v = d < e.mx + (e.v ? 15 : 0); if (v !== e.v) e.g.visible = e.v = v; } }
  };
}

/* Sommets identiques réunis (même place, même normale, même couleur…) : l'image ne change pas, la carte graphique calcule chaque sommet une seule fois.
   Calcul dans un fil séparé, après le départ. Par paquets de 4096 : les doubles sont voisins, et tout tient dans le cache du processeur. */
function weldCalc() {
  const H = new Int32Array(8192), V = new Uint32Array(4096), sz = 8191, CH = 4096; let L = [];
  const column = (b, s, c, e, R, S, off, f) => { for (let j = 0; j < s; j++) for (let i = 0, x = c * s + j, y = off + j; i < e; i++, x += s, y += S) { let w = b[x]; if (f && w === 0x80000000) w = 0; R[y] = w; const h = V[i]; V[i] = Math.imul((h ^ w) + (h >>> 15), 0x9E3779B1); } };
  onmessage = ({ data: q }) => {
    if (q.b) { L.push(q); return; } // un tableau à la fois, puis l'ordre de calcul
    const A = L; L = []; const n = q.n; let S = 0; for (const a of A) S += a.s; const R = new Uint32Array(CH * S), id = new Uint32Array(n), src = new Uint32Array(n); let m = 0;
    for (let c = 0; c < n; c += CH) {
      const e = Math.min(CH, n - c); let off = 0; H.fill(-1); V.fill(0); for (const a of A) { column(a.b, a.s, c, e, R, S, off, a.f); off += a.s; }
      for (let i = 0; i < e; i++) { const x = i * S, v = V[i]; let h = (v ^ v >>> 16) & sz; for (;;) { const g = H[h]; if (g < 0) { H[h] = m; src[m] = c + i; id[c + i] = m++; break; } const y = (src[g] - c) * S; let j = 0; while (j < S && R[x + j] === R[y + j]) j++; if (j === S) { id[c + i] = g; break; } h = h + 1 & sz; } }
    }
    if (m > n * .85) return postMessage(null);
    const out = A.map(({ b, s }) => { const d = new Uint32Array(m * s); for (let i = 0; i < m; i++) for (let j = 0, x = i * s, y = src[i] * s; j < s; j++) d[x + j] = b[y + j]; return d; });
    const ix = q.ix.map(I => { const c = I ? I.length : n, d = m > 65535 ? new Uint32Array(c) : new Uint16Array(c); for (let i = 0; i < c; i++) d[i] = id[I ? I[i] : i]; return d; });
    postMessage({ m, out, ix }, [...out, ...ix].map(x => x.buffer));
  };
}
export async function weldAll(T, S, slim, min = 1200) {
  const G = new Map(), own = new Map(), bad = new Set(), st = { avant: 0, apres: 0, lots: 0 }, seen = new Set(), data = a => a.isInterleavedBufferAttribute ? a.data : a;
  S.traverse(o => {
    const g = o.geometry, P = g && g.attributes && g.attributes.position; if (!P || seen.has(g)) return; seen.add(g); const A = g.attributes, K = Object.keys(A), n = P.count;
    let ok = o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !g.isInstancedBufferGeometry && !Object.keys(g.morphAttributes).length && n >= min && (!g.index || g.index.usage === T.StaticDrawUsage && !g.index.version && g.index.array.length === g.index.count) && !(g.groups.length && !g.index) && (g.index || !g.drawRange.start && g.drawRange.count === Infinity);
    for (const k of K) { const a = A[k], b = data(a), s = a.itemSize; if (b.isInstancedInterleavedBuffer || a.isInstancedBufferAttribute || b.usage !== T.StaticDrawUsage || b.version || a.count !== n || !b.array.length || !(b.array.constructor === Float32Array && b === a || b !== a && b.stride === 4 && a.offset === 0 && b.array.BYTES_PER_ELEMENT === 1)) ok = false; }
    let e = G.get(P); if (!e) G.set(P, e = { K: K.join(), A, L: [], n }); if (e.K !== K.join() || K.some(k => A[k] !== e.A[k])) ok = false; e.L.push(g);
    for (const k of K) { const w = own.get(A[k]); if (w && w !== e) { bad.add(w); bad.add(e); } own.set(A[k], e); } if (!ok) bad.add(e);
  });
  const url = URL.createObjectURL(new Blob(['(' + weldCalc + ')()'], { type: 'text/javascript' })), wait = () => new Promise(r => setTimeout(r)), todo = [...G.values()].sort((a, b) => b.n - a.n)[Symbol.iterator]();
  const run = async () => { const W = new Worker(url); try {
    for (const e of { [Symbol.iterator]: () => ({ next: () => todo.next() }) }) {
      if (bad.has(e)) continue; const K = Object.keys(e.A), src = K.map(k => e.A[k]); st.avant += e.n;
      for (const a of src) { const b = data(a), x = b.array; W.postMessage({ b: new Uint32Array(x.buffer, x.byteOffset, x.byteLength >> 2).slice(), s: b === a ? a.itemSize : 1, f: b === a }); if (x.byteLength > 4e6) await wait(); }
      const r = await new Promise((ok, ko) => { W.onerror = ko; W.onmessage = x => ok(x.data); W.postMessage({ n: e.n, ix: e.L.map(g => g.index ? g.index.array : null) }); });
      if (!r) { st.apres += e.n; continue; } st.apres += r.m; st.lots++;
      const N = src.map((a, i) => { const b = data(a), C = b.array.constructor, d = new C(r.out[i].buffer); return b === a ? new T.BufferAttribute(d, a.itemSize, a.normalized) : new T.InterleavedBufferAttribute(new T.InterleavedBuffer(d, 4), a.itemSize, 0, a.normalized); });
      src.forEach((a, i) => slim.swap(data(a), data(N[i])));
      for (const g of e.L) g.dispose();
      e.L.forEach((g, i) => { const old = g.index; K.forEach((k, j) => { g.attributes[k] = N[j]; }); g.setIndex(new T.BufferAttribute(r.ix[i], 1)); if (old) slim.swap(old, g.index); else slim.swap(data(src[0]), g.index, true); });
      if (e.n > 40000) await wait();
    }
  } finally { W.terminate(); } };
  await Promise.all(Array.from({ length: NW }, run)); URL.revokeObjectURL(url);
  return st;
}

/* Géométrie allégée : normales sur 8 bits (4 octets au lieu de 12), uv retirées si aucune image ne les lit.
   free() vide ensuite les copies gardées en mémoire vive, une fois la carte graphique servie. */
export function slimmer(T) {
  const M = new WeakMap(), all = new Set(), mark = b => { if (!all.has(b)) { all.add(b); b.onUploadCallback = function () { this.up = 1; if (this.fr) drop(this); }; } return b; };
  const drop = b => { b.array = new b.array.constructor(0); all.delete(b); };
  const pack = (a, C, k) => {
    let r = M.get(a); if (r !== undefined) return r;
    const s = a.array, n = a.count; r = a;
    if (s.constructor === Float32Array && !a.isInterleavedBufferAttribute && a.itemSize === 3 && a.usage === T.StaticDrawUsage && !a.version) {
      const d = new C(n * 4); let ok = true;
      for (let i = 0; i < n && ok; i++) for (let j = 0; j < 3; j++) { const v = s[i * 3 + j]; if (!(v <= 1.004 && v >= (k === 127 ? -1.004 : 0))) { ok = false; break; } d[i * 4 + j] = Math.max(-127, Math.min(k, Math.round(v * k))); }
      if (ok) r = new T.InterleavedBufferAttribute(new T.InterleavedBuffer(d, 4), 4, 0, true); // quatre composantes : format natif de Direct3D, pas de conversion au premier dessin
    }
    M.set(a, r); return r;
  };
  const plain = m => m.onBeforeCompile === T.Material.prototype.onBeforeCompile && !Object.values(m).some(v => v && v.isTexture);
  return {
    run(root, far) {
      root.traverse(o => {
        if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || Array.isArray(o.material)) return;
        const g = o.geometry, A = g.attributes; if (g.isInstancedBufferGeometry || !A.position || A.position.count < 300 || g.morphAttributes.position) return;
        if (!g.boundingSphere) g.computeBoundingSphere();
        if (A.normal) A.normal = pack(A.normal, Int8Array, 127);
        if (!far) return;
        if (A.uv && plain(o.material) && !(o.customDepthMaterial)) g.deleteAttribute('uv');
        for (const k in A) if (A[k].usage !== T.DynamicDrawUsage) mark(A[k].isInterleavedBufferAttribute ? A[k].data : A[k]);
        if (g.index) mark(g.index);
      });
    },
    /* un tableau en remplace un autre : il sera libéré de la même façon */
    swap(a, b, keep) { if (all.has(a) || keep && a.fr0) { mark(b); a.fr0 = 1; if (!keep) all.delete(a); } },
    free() { for (const b of [...all]) { if (b.version) continue; b.fr = 1; if (b.up) drop(b); } }
  };
}

/* Remplace une image légère par sa grande version sans arrêter la page : décodage hors du fil principal, envoi par bandes, une par image affichée. */
let FLIP = null;
const BMO = { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
/* téléchargement et décodage à l'avance, tous en même temps, hors du fil principal */
export const preBitmap = url => fetch(url).then(r => r.blob()).then(b => createImageBitmap(b, BMO)).catch(() => null);
/* pre : image déjà décodée ; quick : pendant le chargement, envoi en gros morceaux */
export async function swapTexture(T, R, t, url, pre, quick = () => false) {
  const O = BMO;
  if (FLIP === null) { FLIP = false; try { const d = new ImageData(1, 2); d.data.set([255, 0, 0, 255, 0, 0, 255, 255]); const b = await createImageBitmap(d, { imageOrientation: 'flipY' }), c = document.createElement('canvas'); c.width = 1; c.height = 2; const x = c.getContext('2d'); x.drawImage(b, 0, 0); FLIP = x.getImageData(0, 0, 1, 1).data[2] > 200; } catch (e) {} }
  const gl = R.getContext(), pr = R.properties.get(t); if (!FLIP || !t.flipY || !pr.__webglTexture) return false;
  const b = (pre && await pre) || await createImageBitmap(await (await fetch(url)).blob(), O), w = b.width, h = b.height; if (Math.max(w, h) > R.capabilities.maxTextureSize) { b.close(); return false; }
  const wait = () => new Promise(r => quick() ? setTimeout(r) : requestAnimationFrame(() => setTimeout(r))), srgb = t.colorSpace === T.SRGBColorSpace, G = R.state, mip = t.generateMipmaps, x = gl.createTexture(), W = { [T.RepeatWrapping]: gl.REPEAT, [T.ClampToEdgeWrapping]: gl.CLAMP_TO_EDGE, [T.MirroredRepeatWrapping]: gl.MIRRORED_REPEAT };
  const bind = () => { G.activeTexture(gl.TEXTURE0); G.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); };
  bind(); gl.texStorage2D(gl.TEXTURE_2D, mip ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, srgb ? gl.SRGB8_ALPHA8 : gl.RGBA8, w, h);
  for (let y = 0, st; y < h; y += st) { st = Math.max(16, Math.floor((quick() ? 4194304 : 786432) / w)); const n = Math.min(st, h - y); await wait(); bind(); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, w, n, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0); }
  await wait(); bind(); if (mip) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, W[t.wrapS]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, W[t.wrapT]);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, t.magFilter === T.NearestFilter ? gl.NEAREST : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : t.minFilter === T.NearestFilter ? gl.NEAREST : gl.LINEAR);
  const e = R.extensions.get('EXT_texture_filter_anisotropic'); if (e && t.anisotropy > 1) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(t.anisotropy, R.capabilities.getMaxAnisotropy()));
  const old = pr.__webglTexture; b.close(); await wait(); pr.__webglTexture = x; pr.__size = [w, h]; G.unbindTexture(); gl.deleteTexture(old); return true;
}

/* Ombre portée d'un objet fait de nombreuses pièces : une seule silhouette par partie mobile, sommets fusionnés à 1,5 cm près (la carte d'ombre est plus grossière). */
/* R : les silhouettes ne sont retenues que pendant le calcul des ombres, jamais dessinées dans l'image */
const PXY = { on: false };
export function shadowOnly(R, m) {
  if (!R.shadowMap._pxy) { const f = R.shadowMap.render; R.shadowMap._pxy = true; R.shadowMap.render = function (...a) { PXY.on = true; try { return f.apply(this, a); } finally { PXY.on = false; } }; }
  m.layers.test = l => PXY.on && (m.layers.mask & l.mask) !== 0;
}
export function shadowProxy(T, root, R, cell = .015) {
  const byP = new Map(), v = new T.Vector3(), mat = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false, shadowSide: T.DoubleSide }); let n = 0;
  root.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && o.castShadow && o.visible && !Array.isArray(o.material) && !o.material.transparent && !o.customDepthMaterial && o.geometry.attributes.position.array) { const l = byP.get(o.parent); l ? l.push(o) : byP.set(o.parent, [o]); } });
  for (const [p, l] of byP) {
    if (l.length < 2) continue; const M = new Map(), P = [], I = [];
    for (const o of l) {
      o.updateMatrix(); const a = o.geometry.attributes.position, ix = o.geometry.index, id = new Uint32Array(a.count);
      for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrix); const k = Math.round(v.x / cell) + ',' + Math.round(v.y / cell) + ',' + Math.round(v.z / cell); let q = M.get(k); if (q === undefined) { M.set(k, q = P.length / 3); P.push(v.x, v.y, v.z); } id[i] = q; }
      for (let i = 0, c = ix ? ix.count : a.count; i < c; i += 3) { const x = id[ix ? ix.getX(i) : i], y = id[ix ? ix.getX(i + 1) : i + 1], z = id[ix ? ix.getX(i + 2) : i + 2]; if (x !== y && y !== z && x !== z) I.push(x, y, z); }
      o.castShadow = false;
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeBoundingSphere();
    const m = new T.Mesh(g, mat); m.castShadow = true; m.renderOrder = 9; if (R) shadowOnly(R, m); p.add(m); n += l.length - 1;
  }
  return n;
}

/* Pièces fixes d'une même partie mobile, matières sans image : un seul maillage, réglages (couleur, rugosité, métal, vernis) rangés dans les sommets. */
export function packParts(T, root, keep = []) {
  const by = new Map(); let n = 0;
  /* images communes admises : une carte de rugosité et une de relief (paillettes) ; l'interrupteur est dans les sommets (attribut ex) */
  let RM = null, NM = null, NS = 0; root.traverse(o => { const m = o.material; if (o.isMesh && m && m.isMeshPhysicalMaterial && m.normalMap && m.roughnessMap && !m.map && !NM) { NM = m.normalMap; RM = m.roughnessMap; NS = m.normalScale.x; } });
  root.traverse(o => {
    const m = o.material; if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || !m || !m.isMeshPhysicalMaterial || !o.visible || o.children.length || !o.geometry.attributes.normal || !o.geometry.attributes.position.array) return;
    if (keep.includes(m) || m.normalMap && (m.normalMap !== NM || m.normalScale.x !== NS) || m.roughnessMap && m.roughnessMap !== RM || (m.normalMap || m.roughnessMap) && !o.geometry.attributes.uv) return;
    if (m.map || m.bumpMap || m.metalnessMap || m.alphaMap || m.aoMap || m.envMap || m.transparent || m.sheen || m.iridescence || m.transmission || m.vertexColors || m.side === T.BackSide || m.side && !m.normalMap || m.flatShading || m.polygonOffset || m.emissive.getHex() || m.envMapIntensity !== 1 && !m.roughnessMap || m.ior !== 1.5) return;
    o.updateMatrix(); if (o.matrix.determinant() <= 0) return;
    const k = o.renderOrder + ',' + o.receiveShadow + ',' + o.castShadow + ',' + o.layers.mask, q = by.get(o.parent) || by.set(o.parent, new Map()).get(o.parent), l = q.get(k); l ? l.push(o) : q.set(k, [o]);
  });
  let mat = null; const M2 = {}; const nm = new T.Matrix3(), v = new T.Vector3();
  for (const [p, q] of by) for (const l of q.values()) {
    if (l.length < 2) continue; let nv = 0, ni = 0; for (const o of l) { nv += o.geometry.attributes.position.count; ni += o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count; }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), K = new Float32Array(nv * 4), tx = l.some(o => o.material.normalMap || o.material.roughnessMap), U = tx && new Float32Array(nv * 2), X3 = tx && new Float32Array(nv * 3), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let a = 0, b = 0;
    const dbl = tx && l.some(o => o.material.side) ? 1 : 0;
    if (tx && !M2[dbl]) { const f = l[0].material.onBeforeCompile, mat2 = M2[dbl] = new T.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, normalMap: NM, roughnessMap: RM, normalScale: new T.Vector2(NS, NS), side: dbl ? T.DoubleSide : T.FrontSide }); mat2.onBeforeCompile = function (sh, r) {
      f.call(this, sh, r); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 pk;attribute vec3 ex;varying vec4 vPk;varying vec3 vEx;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPk=pk;vEx=ex;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vPk;varying vec3 vEx;').replace('#include <envmap_physical_pars_fragment>', T.ShaderChunk.envmap_physical_pars_fragment.replace(/envMapIntensity/g, 'vEx.x')).replace('#include <normal_fragment_maps>', T.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;', 'mapN.xy *= normalScale*vEx.z;'))
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vPk.x*mix(1.,texture2D(roughnessMap,vRoughnessMapUv).g,vEx.y);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vPk.y;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat=vPk.z;material.clearcoatRoughness=min(max(vPk.w,.0525)+geometryRoughness,1.);'); }; mat2.customProgramCacheKey = () => 'pack2'; }
    if (!tx && !mat) { const m0 = l[0].material, f = m0.onBeforeCompile; mat = new T.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1 }); mat.onBeforeCompile = function (sh, r) {
      f.call(this, sh, r); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 pk;varying vec4 vPk;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPk=pk;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vPk;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vPk.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vPk.y;')
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat=vPk.z;material.clearcoatRoughness=min(max(vPk.w,.0525)+geometryRoughness,1.);'); }; mat.customProgramCacheKey = () => 'pack1'; }
    for (const o of l) {
      const g = o.geometry, m = o.material, A = g.attributes.position, B = g.attributes.normal, X = g.index; nm.getNormalMatrix(o.matrix);
      for (let i = 0; i < A.count; i++) { const j = a + i; v.fromBufferAttribute(A, i).applyMatrix4(o.matrix).toArray(P, j * 3); v.fromBufferAttribute(B, i).applyMatrix3(nm).normalize().toArray(N, j * 3); C[j * 3] = m.color.r; C[j * 3 + 1] = m.color.g; C[j * 3 + 2] = m.color.b; K[j * 4] = m.roughness; K[j * 4 + 1] = m.metalness; K[j * 4 + 2] = m.clearcoat; K[j * 4 + 3] = m.clearcoatRoughness; if (tx) { const u = g.attributes.uv; if (u) { U[j * 2] = u.getX(i); U[j * 2 + 1] = u.getY(i); } X3[j * 3] = m.envMapIntensity; X3[j * 3 + 1] = m.roughnessMap ? 1 : 0; X3[j * 3 + 2] = m.normalMap ? 1 : 0; } }
      if (X) for (let i = 0; i < X.count; i++) I[b++] = a + X.getX(i); else for (let i = 0; i < A.count; i++) I[b++] = a + i;
      a += A.count; o.visible = false; o.layers.mask = 0;
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setAttribute('pk', new T.BufferAttribute(K, 4)); if (tx) { g.setAttribute('uv', new T.BufferAttribute(U, 2)); g.setAttribute('ex', new T.BufferAttribute(X3, 3)); } g.setIndex(new T.BufferAttribute(I, 1));
    const o = new T.Mesh(g, tx ? M2[dbl] : mat), r = l[0]; o.renderOrder = r.renderOrder; o.receiveShadow = r.receiveShadow; o.castShadow = r.castShadow; p.add(o); n += l.length - 1;
  }
  return n;
}

/* Arbres en image : contour à 8 côtés ajusté à chaque espèce (moitié moins de pixels calculés qu'un rectangle), calculé sur les atlas par portfolio-tools/hull.py.
   Les atlas changent = relancer l'outil. Le shader lit h0/h1 selon la rangée. */
const HULL = { fir: [[-.227,0,.227,0,.416,.148,.271,.514,.043,.996,-.043,.996,-.285,.484,-.416,.148],[-.305,0,.302,0,.497,.146,.067,.981,0,10,-.065,.982,-.440,.262,-.445,.109],[-.071,0,.071,0,.472,.186,.158,.964,0,.999,-.158,.964,-.379,.418,-.431,.167],[-.487,.630,-.055,0,.055,0,.487,.630,.497,.837,.140,.999,-.220,.993,-.494,.764]], broad: [[-.035,0,.035,0,.315,.372,.272,.725,.053,.997,-.054,.997,-.272,.720,-.315,.372],[-.477,.286,-.064,0,.064,0,.477,.286,.499,.477,.148,.921,-.281,.753,-.499,.477],[-.264,0,.052,0,.371,.205,.485,.424,.250,.986,-.064,10,-.295,.878,-.485,.424],[-.500,.411,-.428,0,.426,0,.500,.413,.500,.646,.360,.967,-.361,.967,-.500,.646]] };
export function impGeo(T, k) {
  const H = HULL[k], g = new T.InstancedBufferGeometry(), a = new Float32Array(32), b = new Float32Array(32), n = new Float32Array(24), ix = [];
  for (let i = 0; i < 8; i++) { a.set([H[0][i * 2], H[0][i * 2 + 1], H[1][i * 2], H[1][i * 2 + 1]], i * 4); b.set([H[2][i * 2], H[2][i * 2 + 1], H[3][i * 2], H[3][i * 2 + 1]], i * 4); n[i * 3 + 2] = 1; if (i > 1) ix.push(0, i - 1, i); }
  g.setIndex(ix); g.setAttribute('position', new T.BufferAttribute(new Float32Array(24), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(16), 2)); g.setAttribute('normal', new T.BufferAttribute(n, 3)); g.setAttribute('h0', new T.BufferAttribute(a, 4)); g.setAttribute('h1', new T.BufferAttribute(b, 4));
  return g;
}
/* La route descend les z : ranger les arbres par z décroissant les dessine du plus proche au plus lointain, les cachés ne sont plus calculés. */
export function byRoad(n, ip, others) {
  const o = Array.from({ length: n }, (_, i) => i).sort((p, q) => ip[q * 4 + 2] - ip[p * 4 + 2]);
  for (const [a, s] of [[ip, 4], ...others]) { const c = a.slice(0, n * s); for (let i = 0; i < n; i++) for (let j = 0; j < s; j++) a[i * s + j] = c[o[i] * s + j]; }
}

/* Doublure lointaine d'un décor fait de nombreuses pièces : au-delà de dist, ses pièces opaques et fixes sont remplacées par un seul maillage
   (couleur moyenne de chaque image, rugosité et métal dans les sommets, détails de moins de small mètres retirés).
   Restent dessinées à part : pièces lumineuses, transparentes, répétées, textes (grandes faces planes à image) et tout ce qui bouge (skip). */
/* hors de farTwin : une fonction créée dans add() garderait en mémoire tous ses tableaux de travail */
function VU() { this.up = 1; if (this.fr) this.array = new this.array.constructor(0); }
export function farTwin(T) {
  const L = []; let mat = null, x1 = null;
  const mean = t => { if (!t || !t.image || !(t.image.width || t.image.naturalWidth)) return null; if (t.userData.mean) return t.userData.mean; if (!x1) { const c = document.createElement('canvas'); c.width = c.height = 8; x1 = c.getContext('2d', { willReadFrequently: true }); }
    try { x1.clearRect(0, 0, 8, 8); x1.drawImage(t.image, 0, 0, 8, 8); const d = x1.getImageData(0, 0, 8, 8).data, c = new T.Color(); let r = 0, g = 0, b = 0, w = 0; for (let i = 0; i < 256; i += 4) { c.setRGB(d[i] / 255, d[i + 1] / 255, d[i + 2] / 255, T.SRGBColorSpace); const a = d[i + 3]; r += c.r * a; g += c.g * a; b += c.b * a; w += a; } return w ? t.userData.mean = [r / w, g / w, b / w] : null; } catch (e) { return null; } };
  /* matière qui fabrique sa propre lumière dans son shader (fenêtres éclairées, murs sous lampes) : à garder telle quelle */
  const glows = m => /Emissive/.test(m.onBeforeCompile.toString()) || /Lit|caGl/.test(m.customProgramCacheKey());
  return {
    L,
    add(g, dist, { skip = [], small = .12, big = 1e9 } = {}) {
      g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), m4 = new T.Matrix4(), nm = new T.Matrix3(), v = new T.Vector3(), P = [], N = [], C = [], K = [], I = [], I2 = [], parts = [], no = new Set(skip);
      const walk = o => {
        if (no.has(o) || !o.visible) return;
        if (o.isMesh && !o.children.length && !o.isInstancedMesh && !o.isSkinnedMesh && !Array.isArray(o.material)) {
          const m = o.material, G = o.userData.lod && o.userData.lod.g0 || o.geometry, A = G.attributes, n = A.position.count, q = m.isMeshStandardMaterial && !m.transparent && !m.alphaTest && !m.emissiveMap && !m.emissive.getHex() && !m.polygonOffset && m.side !== T.BackSide && !glows(m) && A.normal && (A.position.array ? A.position.array.length > 0 : true) && n < big && !(m.map && n <= 8), mc = q ? (m.map ? mean(m.map) : [1, 1, 1]) : null;
          if (mc) {
            m4.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(m4); const at = new Int32Array(n).fill(-1), X = G.index, cnt = X ? X.count : n, vc = m.vertexColors && A.color, pa = A.position, W = new Float64Array(n * 3), E = m4.elements;
            /* chaque sommet n'est placé qu'une fois, sans objets intermédiaires */
            for (let i = 0, d = pa.array, raw = !pa.isInterleavedBufferAttribute && !pa.normalized && d; i < n; i++) { const x = raw ? d[i * 3] : pa.getX(i), y = raw ? d[i * 3 + 1] : pa.getY(i), z = raw ? d[i * 3 + 2] : pa.getZ(i); W[i * 3] = E[0] * x + E[4] * y + E[8] * z + E[12]; W[i * 3 + 1] = E[1] * x + E[5] * y + E[9] * z + E[13]; W[i * 3 + 2] = E[2] * x + E[6] * y + E[10] * z + E[14]; }
            const cr = m.color.r * mc[0], cg = m.color.g * mc[1], cb = m.color.b * mc[2];
            const put = i => { if (at[i] >= 0) return at[i]; const k = at[i] = P.length / 3; P.push(W[i * 3], W[i * 3 + 1], W[i * 3 + 2]); v.fromBufferAttribute(A.normal, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z);
              C.push(cr * (vc ? vc.getX(i) : 1), cg * (vc ? vc.getY(i) : 1), cb * (vc ? vc.getZ(i) : 1)); K.push(m.roughness, m.metalness); return k; };
            for (let i = 0, xa = X && X.array; i + 2 < cnt; i += 3) { const p = X ? xa[i] : i, q1 = X ? xa[i + 1] : i + 1, r = X ? xa[i + 2] : i + 2, ax = W[p * 3], ay = W[p * 3 + 1], az = W[p * 3 + 2], bx = W[q1 * 3] - ax, by = W[q1 * 3 + 1] - ay, bz = W[q1 * 3 + 2] - az, cx = W[r * 3] - ax, cy = W[r * 3 + 1] - ay, cz = W[r * 3 + 2] - az, ex = cx - bx, ey = cy - by, ez = cz - bz;
              const e = Math.sqrt(Math.max(bx * bx + by * by + bz * bz, cx * cx + cy * cy + cz * cz, ex * ex + ey * ey + ez * ez)); if (e < small) continue; const nx = by * cz - bz * cy, ny = bz * cx - bx * cz, nz = bx * cy - by * cx, h = Math.sqrt(nx * nx + ny * ny + nz * nz) / e; if (h < small * .3) continue; I.push(put(p), put(q1), put(r)); if (e > .7 && h > .2) I2.push(at[p], at[q1], at[r]); }
            parts.push(o); return;
          }
        }
        o.children.forEach(walk);
      };
      g.children.slice().forEach(walk); if (parts.length < 4) return 0;
      if (!mat) { mat = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }); mat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 rm;varying vec2 vRm;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRm=rm;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRm;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vRm.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vRm.y;'); }; mat.customProgramCacheKey = () => 'twin1'; }
      const G = new T.BufferGeometry(), f = (k, w, s) => G.setAttribute(k, new T.Float32BufferAttribute(w, s)); f('position', P, 3); f('normal', N, 3); f('color', C, 3); f('rm', K, 2); G.setIndex(I); G.computeBoundingSphere();
      /* au-delà de 450 m : mêmes sommets, sans les triangles plus petits qu'un pixel ou deux */
      let g2 = null; if (I.length > 24e3 && I2.length < I.length * .8) { g2 = new T.BufferGeometry(); for (const k in G.attributes) g2.setAttribute(k, G.attributes[k]); g2.setIndex(I2); g2.boundingSphere = G.boundingSphere; }
      for (const g of [G, g2]) if (g) for (const b of [...Object.values(g.attributes), g.index]) b.onUploadCallback = VU;
      const o = new T.Mesh(G, mat); o.userData.net = 1; o.visible = false; g.add(o); const w = G.boundingSphere.center.clone().applyMatrix4(g.matrixWorld);
      L.push({ o, g1: G, g2, t2: I2.length / 3, vf: false, parts, w, r: G.boundingSphere.radius, dist, far: false, t: I.length / 3 }); return parts.length;
    },
    /* versions lointaines : une fois sur la carte graphique, leurs tableaux ne servent plus */
    free() { for (const e of L) for (const g of [e.g1, e.g2]) if (g) for (const b of [...Object.values(g.attributes), g.index]) if (b) { if (b.up) b.array = new b.array.constructor(0); else b.fr = 1; } },
    run(p) { for (const e of L) { const d = Math.hypot(e.w.x - p.x, e.w.z - p.z) - e.r, far = d > e.dist + (e.far ? -6 : 0); if (e.g2) { const vf = d > 450 + (e.vf ? -15 : 0); if (vf !== e.vf) { e.vf = vf; e.o.geometry = vf ? e.g2 : e.g1; } } if (far === e.far) continue; e.far = far; e.o.visible = far; for (const o of e.parts) o.visible = !far; } }
  };
}

/* Images peintes par le site : une fois sur la carte graphique, la copie en mémoire vive ne sert plus. On n'y garde qu'une référence faible :
   si un décor repeint encore cette image, il la tient lui-même et rien ne change ; sinon le navigateur la libère. */
export function freeCanvas(T, R, S) {
  const PR = R.properties, seen = new Set(), st = { n: 0, mo: 0, refs: [], manque: 0 };
  const add = t => {
    if (!t || !t.isTexture || !t.source || seen.has(t.source)) return; const c = t.source.data, p = PR.get(t); if (!(c instanceof HTMLCanvasElement) || !p.__webglTexture || p.__version !== t.version) return;
    seen.add(t.source); const w = c.width, h = c.height, r = new WeakRef(c), vide = { width: w, height: h };
    Object.defineProperty(t.source, 'data', { configurable: true, get: () => r.deref() || (st.manque++, vide), set(v) { Object.defineProperty(this, 'data', { value: v, writable: true, configurable: true }); } });
    st.n++; st.mo += w * h * 4 / 1048576; st.refs.push(r);
  }, um = u => { for (const k in u) { const v = u[k] && u[k].value; Array.isArray(v) ? v.forEach(add) : add(v); } }, M = new Set();
  S.traverse(o => { for (const m of [].concat(o.material || [], o.customDepthMaterial || [])) { if (M.has(m)) continue; M.add(m); for (const k in m) add(m[k]); if (m.uniforms) um(m.uniforms); const p = PR.get(m); if (p.uniforms) um(p.uniforms); } });
  return st;
}
