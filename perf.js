/* Optimisations de rendu, sans changement visuel : découpe des gros maillages, tri de l'herbe visible, objets minuscules au loin, envois de textures étalés. */

/* Un maillage fusionné sur toute la route est dessiné en entier même si un seul coin est visible.
   On répartit ses triangles par tranches le long de la route (mêmes sommets, index séparés) : la caméra et les ombres n'en dessinent que l'utile. */
export function splitStatic(T, S, cell = 110, min = 5000) {
  const big = [], c = new T.Vector3(), p = new T.Vector3();
  S.updateMatrixWorld(true);
  S.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.frustumCulled || Array.isArray(o.material) || !o.material.isMeshStandardMaterial || o.material.transparent) return;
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
  let dens = 1, dirty = true;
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
      F.push({ g, a: a.slice(0, n * 4), n, gt, r, r0, r1, A, E, ex, mask }); dirty = true;
    },
    run(cam) {
      cam.updateMatrixWorld(); pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse.copy(cam.matrixWorld).invert());
      const ux = GF.uC.value.x, uz = GF.uC.value.y; let same = !dirty; const e = pv.elements;
      for (let i = 0; i < 16; i++) if (Math.abs(last[i] - e[i]) > 1e-7) { same = false; last[i] = e[i]; }
      if (last[16] !== ux || last[17] !== uz) { same = false; last[16] = ux; last[17] = uz; }
      if (same || !GF.uHT) return; dirty = false;
      fr.setFromProjectionMatrix(pv);
      const P = fr.planes, H = GF.uHT.value.image.data, W = GF.uSz.value.x, HH = GF.uSz.value.y, ox = GF.uO.value.x, oz = GF.uO.value.y, cx = GF.uCs.value.x, cz = GF.uCs.value.y;
      const q = []; for (let i = 0; i < 4; i++) q.push(P[i].normal.x, P[i].normal.y, P[i].normal.z, P[i].constant);
      const [a0, b0, c0, d0, a1, b1, c1, d1, a2, b2, c2, d2, a3, b3, c3, d3] = q;
      for (const f of F) {
        const { a, n, gt, r } = f, h = gt / 2, R1 = f.r1 * f.r1, R0 = f.r0 * f.r0, o = f.A.array, m = dens < 1 ? Math.round(n * dens) : n; let k = 0;
        for (let j = 0; j < m; j++) {
          const i = j * 4; let x = (a[i] - ux + h) % gt, z = (a[i + 1] - uz + h) % gt; if (x < 0) x += gt; if (z < 0) z += gt; x -= h; z -= h;
          const D = x * x + z * z; if (D > R1 || D < R0) continue; x += ux; z += uz;
          const gx = (x - ox) / cx, gz = (z - oz) / cz, ix = gx | 0, iz = gz | 0; if (ix < 0 || iz < 0 || ix > W - 2 || iz > HH - 2) continue;
          const u = gx - ix, w = gz - iz, t = (iz * W + ix) * 4, v = t + W * 4;
          const y = (H[t] * (1 - u) + H[t + 4] * u) * (1 - w) + (H[v] * (1 - u) + H[v + 4] * u) * w, s = -(r * a[i + 3] + .3);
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
  let L = null, i = 0; const s = new T.Sphere();
  return {
    scan() {
      if (L) for (const e of L) e.o.layers.mask = e.m;
      L = []; S.traverse(o => {
        if (!(o.isMesh || o.isLine) || !o.frustumCulled || !o.layers.mask || !o.material || [].concat(o.material).some(m => m.isShaderMaterial)) return;
        if (o.isInstancedMesh) { if (!o.boundingSphere) o.computeBoundingSphere(); } else if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
        L.push({ o, m: o.layers.mask, t: [].concat(o.material).some(m => m.isMeshBasicMaterial || m.emissiveIntensity > 1) ? .6 : 1.4 });
      });
    },
    run(cam, hpx) {
      if (!L || !L.length) return; const k = hpx * .5 * cam.projectionMatrix.elements[5], c = cam.position;
      for (let n = Math.min(L.length, 90); n--;) {
        const e = L[i = (i + 1) % L.length], o = e.o; s.copy(o.isInstancedMesh ? o.boundingSphere : o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);
        o.layers.mask = s.radius >= 0 && s.radius * k < s.center.distanceTo(c) * e.t ? 0 : e.m;
      }
    }
  };
}

/* Envoie les textures à la carte graphique par tranches de quelques millisecondes : la page reste fluide. */
export async function uploadTextures(R, S, slice = 9) {
  const Q = new Set(), tx = v => { if (v && v.isTexture && !v.isRenderTargetTexture && v.image && !Q.has(v)) Q.add(v); };
  S.traverse(o => { for (const m of o.material ? [].concat(o.material) : []) { for (const k in m) tx(m[k]); if (m.uniforms) for (const k in m.uniforms) tx(m.uniforms[k].value); } });
  let t = performance.now();
  for (const v of Q) {
    try { R.initTexture(v); } catch (e) {}
    if (performance.now() - t > slice) { await new Promise(r => setTimeout(r)); t = performance.now(); }
  }
}
