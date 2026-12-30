/* Images compressées dans la mémoire vidéo (BC7, 4 fois plus petites, lues plus vite par la carte graphique).
   Tout se passe après le départ : chaque image déjà envoyée est relue par la carte, comprimée par un shader, puis remplacée, un petit morceau par image affichée.
   Une image repeinte plus tard repart d'elle-même en version normale. */
const VS = `#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;
/* BC7 mode 6 : deux couleurs RVBA sur 7 bits + 1, 16 nuances entre les deux */
const FS = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D t;uniform int lv;uniform ivec2 org;uniform int y0;uniform ivec2 sz;uniform bool srgb;
out uvec4 o;
const float W[16]=float[16](0.,4.,9.,13.,17.,21.,26.,30.,34.,38.,43.,47.,51.,55.,60.,64.);
vec4 P[16];
vec4 qz(vec4 e,bool op,out float pb){
 vec4 a=clamp(floor(e*.5+.5),0.,127.)*2.,b=clamp(floor((e-1.)*.5+.5),0.,127.)*2.+1.;
 vec4 da=a-e,db=b-e;if(op||dot(db,db)<dot(da,da)){pb=1.;return b;}pb=0.;return a;}
float fit(vec4 a,vec4 b,out float I[16]){
 vec4 d=b-a;float l=dot(d,d),s=l>0.?1./l:0.,E=0.;
 for(int i=0;i<16;i++){float k=floor(clamp(dot(P[i]-a,d)*s,0.,1.)*15.+.5);I[i]=k;vec4 c=floor(((64.-W[int(k)])*a+W[int(k)]*b+32.)/64.)-P[i];E+=dot(c,c);}
 return E;}
void main(){
 ivec2 bl=(ivec2(gl_FragCoord.xy)-org+ivec2(0,y0))*4;vec4 m=vec4(0.),lo=vec4(255.),hi=vec4(0.);
 for(int i=0;i<16;i++){vec4 c=texelFetch(t,min(bl+ivec2(i&3,i>>2),sz-1),lv);
  if(srgb)c.rgb=mix(c.rgb*12.92,1.055*pow(max(c.rgb,vec3(1e-6)),vec3(1./2.4))-.055,step(.0031308,c.rgb));
  c=floor(clamp(c,0.,1.)*255.+.5);P[i]=c;m+=c;lo=min(lo,c);hi=max(hi,c);}
 m/=16.;bool op=lo.a>254.5;
 mat4 C=mat4(0.);for(int i=0;i<16;i++){vec4 d=P[i]-m;C+=outerProduct(d,d);}
 /* départ : la colonne la plus forte, puis itérations vers l'axe principal */
 vec4 dg=vec4(C[0][0],C[1][1],C[2][2],C[3][3]);float mx=max(max(dg.x,dg.y),max(dg.z,dg.w));
 vec4 v=dg.x==mx?C[0]:dg.y==mx?C[1]:dg.z==mx?C[2]:C[3];
 for(int i=0;i<6;i++){float n=max(max(abs(v.x),abs(v.y)),max(abs(v.z),abs(v.w)));if(n<1e-6)break;v=C*(v/n);}
 float n=length(v);v=n>1e-6?v/n:vec4(0.);
 float a=1e9,b=-1e9;for(int i=0;i<16;i++){float k=dot(P[i]-m,v);a=min(a,k);b=max(b,k);}
 float p0,p1,q0,q1;float I[16],J[16];
 vec4 e0=qz(clamp(m+v*a,0.,255.),op,p0),e1=qz(clamp(m+v*b,0.,255.),op,p1);float E=fit(e0,e1,I);
 /* deux affinages par moindres carrés */
 for(int r=0;r<2;r++){
  float aa=0.,ab=0.,bb=0.;vec4 x=vec4(0.),y=vec4(0.);
  for(int i=0;i<16;i++){float w=W[int(I[i])]/64.,u=1.-w;aa+=u*u;ab+=u*w;bb+=w*w;x+=u*P[i];y+=w*P[i];}
  float D=aa*bb-ab*ab;if(abs(D)<1e-4)break;
  vec4 f0=qz(clamp((x*bb-y*ab)/D,0.,255.),op,q0),f1=qz(clamp((y*aa-x*ab)/D,0.,255.),op,q1);
  float F=fit(f0,f1,J);if(F>=E)break;E=F;e0=f0;e1=f1;p0=q0;p1=q1;I=J;}
 if(I[0]>7.5){vec4 s=e0;e0=e1;e1=s;float q=p0;p0=p1;p1=q;for(int i=0;i<16;i++)I[i]=15.-I[i];}
 uvec4 A=uvec4(e0)>>1u,B=uvec4(e1)>>1u;
 o.x=64u|(A.r<<7u)|(B.r<<14u)|(A.g<<21u)|((B.g&15u)<<28u);
 o.y=(B.g>>4u)|(A.b<<3u)|(B.b<<10u)|(A.a<<17u)|(B.a<<24u)|(uint(p0)<<31u);
 o.z=uint(p1)|(uint(I[0])<<1u);for(int i=1;i<8;i++)o.z|=uint(I[i])<<uint(i*4);
 o.w=0u;for(int i=8;i<16;i++)o.w|=uint(I[i])<<uint((i-8)*4);
}`;
/* contrôle : la première image comprimée est comparée à l'originale, au moindre écart anormal on garde tout comme avant */
const FC = `#version 300 es
precision highp float;uniform sampler2D t;uniform float l;out vec4 o;void main(){o=textureLod(t,gl_FragCoord.xy/32.,l);}`;
const BW = 2048;

/* gets() : objets three (scènes) à parcourir ; idle() : vrai quand on peut travailler */
export function compactTextures(T, R, gets, { BH = 64, idle = () => true, fast = false } = {}) {
  const gl = R.getContext(), ext = gl.getExtension('EXT_texture_compression_bptc'); if (!ext || !gl.fenceSync) return null;
  const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); return x; }, pg = gl.createProgram();
  gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg);
  const par = gl.getExtension('KHR_parallel_shader_compile'), PR = R.properties, seen = new WeakMap(), mine = new Set(), an = R.extensions.get('EXT_texture_filter_anisotropic'), aMax = R.capabilities.getMaxAnisotropy();
  const MIP = new Set([T.LinearMipmapLinearFilter, T.LinearMipmapNearestFilter, T.NearestMipmapLinearFilter, T.NearestMipmapNearestFilter]);
  const F = { [T.NearestFilter]: gl.NEAREST, [T.LinearFilter]: gl.LINEAR, [T.LinearMipmapLinearFilter]: gl.LINEAR_MIPMAP_LINEAR, [T.LinearMipmapNearestFilter]: gl.LINEAR_MIPMAP_NEAREST, [T.NearestMipmapLinearFilter]: gl.NEAREST_MIPMAP_LINEAR, [T.NearestMipmapNearestFilter]: gl.NEAREST_MIPMAP_NEAREST };
  const Wr = { [T.RepeatWrapping]: gl.REPEAT, [T.ClampToEdgeWrapping]: gl.CLAMP_TO_EDGE, [T.MirroredRepeatWrapping]: gl.MIRRORED_REPEAT };
  /* fly : lots en cours sur la carte, dans l'ordre ; quatre d'avance pendant le chargement, un seul en route */
  const NF = 4, pbs = []; let U, vao, fb, rt, buf, dead = false, job = null, fly = [], hot = false, next = 0, quiet = 0, todo = []; const st = { n: 0, mo: 0, done: false, fast };
  const init = () => {
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) { console.warn('compact', gl.getProgramInfoLog(pg)); return false; }
    U = {}; for (const k of ['t', 'lv', 'org', 'y0', 'sz', 'srgb']) U[k] = gl.getUniformLocation(pg, k);
    vao = gl.createVertexArray(); fb = gl.createFramebuffer(); rt = gl.createTexture(); buf = new Uint8Array(BW * BH * 16);
    gl.bindTexture(gl.TEXTURE_2D, rt); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32UI, BW, BH); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, rt, 0);
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; R.resetState(); return ok;
  };
  const live = () => {
    const G = new Map(), add = v => {
      if (!v || !v.isTexture) return; const p = PR.get(v), x = p.__webglTexture; if (!x || mine.has(x)) return;
      let l = G.get(x); l ? l.add(v) : G.set(x, l = new Set([v]));
    }, um = u => { for (const k in u) { const v = u[k] && u[k].value; if (Array.isArray(v)) v.forEach(add); else add(v); } };
    const M = new Set(), mat = m => { if (!m || M.has(m)) return; M.add(m); for (const k in m) { const v = m[k]; if (v && v.isTexture) add(v); } if (m.uniforms) um(m.uniforms); const p = PR.get(m); if (p.uniforms) um(p.uniforms); };
    for (const s of gets()) s.traverse(o => { if (o.material) [].concat(o.material).forEach(mat); mat(o.customDepthMaterial); });
    return G;
  };
  const fits = v => { const i = v.image, w = i && (i.naturalWidth || i.width), h = i && (i.naturalHeight || i.height); return w && h && !v.isRenderTargetTexture && !v.isVideoTexture && !v.isDataTexture && !v.isCompressedTexture && !v.isCubeTexture && !v.isDepthTexture && v.type === T.UnsignedByteType && v.format === T.RGBAFormat && v.internalFormat === null && v.generateMipmaps && MIP.has(v.minFilter) && v.compact !== false; };
  /* liste d'attente : images inchangées depuis 6 s, les plus grandes d'abord ; la scène n'est parcourue qu'une fois par liste */
  const scan = () => {
    const now = performance.now(), Q = []; let wait = false;
    for (const [x, l] of live()) {
      const L = [...l], v = L[0]; let s = seen.get(v); if (s && s.no || !L.every(fits)) continue;
      const ver = L.map(q => q.version).join(); if (!s) { seen.set(v, s = { ver, x, t: hot ? -1e9 : now }); if (!hot) { wait = true; continue; } }
      if (s.ver !== ver || s.x !== x) { s.ver = ver; s.x = x; s.t = now; s.ch = (s.ch || 0) + 1; if (s.ch > 3) s.no = 1; wait = true; continue; }
      if (now - s.t < (st.fast ? 150 : 6000)) { wait = true; continue; }
      s.w = dim(v);
      if (s.w[0] < 256 || s.w[1] < 128 || s.w[0] % 4 || s.w[1] % 4 || s.w[0] > BW * 4) { s.no = 1; continue; }
      Q.push({ x, L, ver, w: s.w[0], h: s.w[1], s });
    }
    hot = false; todo = Q.sort((a, b) => b.w * b.h - a.w * a.h); return wait;
  };
  /* taille réelle : l'image d'origine peut avoir été remplacée par une plus grande */
  const dim = v => { const i = v.image; return PR.get(v).__size || [i.naturalWidth || i.width, i.naturalHeight || i.height]; };
  const begin = b => {
    b.s.no = 1; b.srgb = b.L[0].colorSpace === T.SRGBColorSpace; b.n = Math.floor(Math.log2(Math.max(b.w, b.h))) + 1; b.y = gl.createTexture(); b.q = []; b.k = 0;
    gl.bindTexture(gl.TEXTURE_2D, b.y); gl.texStorage2D(gl.TEXTURE_2D, b.n, b.srgb ? ext.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : ext.COMPRESSED_RGBA_BPTC_UNORM_EXT, b.w, b.h);
    for (let l = 0; l < b.n; l++) { const w = Math.max(1, b.w >> l), h = Math.max(1, b.h >> l), wb = Math.ceil(w / 4), hb = Math.ceil(h / 4); for (let y = 0; y < hb; y += BH) b.q.push({ l, w, h, wb, y, r: Math.min(BH, hb - y) }); }
    const v = b.L[0]; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, Wr[v.wrapS]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, Wr[v.wrapT]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, F[v.magFilter]); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, F[v.minFilter]);
    if (an && v.anisotropy > 1) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, aMax));
    return b;
  };
  const same = b => b.L.every(v => PR.get(v).__webglTexture === b.x) && b.L.map(v => v.version).join() === b.ver;
  /* un lot : plusieurs bandes comprimées côte à côte, relues sans attendre */
  const encode = b => {
    const pbo = pbs.pop() || gl.createBuffer(); b.out = (b.out || 0) + 1; st.lots = (st.lots || 0) + 1;
    gl.useProgram(pg); gl.bindVertexArray(vao); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); for (const c of [gl.DEPTH_TEST, gl.BLEND, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST, gl.SAMPLE_ALPHA_TO_COVERAGE, gl.POLYGON_OFFSET_FILL]) gl.disable(c); gl.colorMask(true, true, true, true);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, b.x); gl.uniform1i(U.t, 0); gl.uniform1i(U.srgb, b.srgb ? 1 : 0);
    const S = []; let x = 0, o = 0;
    while (b.k < b.q.length && x + b.q[b.k].wb <= BW) { const s = b.q[b.k++]; gl.viewport(x, 0, s.wb, s.r); gl.uniform1i(U.lv, s.l); gl.uniform2i(U.org, x, 0); gl.uniform1i(U.y0, s.y); gl.uniform2i(U.sz, s.w, s.h); gl.drawArrays(gl.TRIANGLES, 0, 3); S.push([s, x, o]); x += s.wb; o += s.wb * s.r * 16; }
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pbo); gl.bufferData(gl.PIXEL_PACK_BUFFER, BW * BH * 16, gl.STREAM_READ); gl.pixelStorei(gl.PACK_ALIGNMENT, 4); for (const [s, X, O] of S) gl.readPixels(X, 0, s.wb, s.r, gl.RGBA_INTEGER, gl.UNSIGNED_INT, O); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    fly.push({ b, pbo, S, o, f: gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) }); gl.flush(); R.resetState();
  };
  const land = () => {
    const c = fly.shift(), b = c.b; b.out--; gl.deleteSync(c.f); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, c.pbo); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, buf, 0, c.o); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, b.y);
    for (const [s, , O] of c.S) gl.compressedTexSubImage2D(gl.TEXTURE_2D, s.l, 0, s.y * 4, s.w, Math.min(s.r * 4, s.h - s.y * 4), b.srgb ? ext.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : ext.COMPRESSED_RGBA_BPTC_UNORM_EXT, buf, O, s.wb * s.r * 16);
    if (st.fast) pbs.push(c.pbo); else gl.deleteBuffer(c.pbo); R.resetState(); if (b.k >= b.q.length && !b.out) swap(b);
  };
  let good = false;
  const check = b => {
    const q = gl.createProgram(); gl.attachShader(q, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(q, sh(gl.FRAGMENT_SHADER, FC)); gl.linkProgram(q); gl.useProgram(q); gl.bindVertexArray(vao);
    const x = gl.createTexture(), f = gl.createFramebuffer(), A = new Uint8Array(4096), B = new Uint8Array(4096); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, 32, 32);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); for (const c of [gl.DEPTH_TEST, gl.BLEND, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST]) gl.disable(c); gl.colorMask(true, true, true, true); gl.viewport(0, 0, 32, 32);
    gl.uniform1i(gl.getUniformLocation(q, 't'), 0); const L = gl.getUniformLocation(q, 'l'); let e = 0;
    for (const l of [0, 2, Math.max(0, b.n - 6)]) { gl.uniform1f(L, l); for (const [t, D] of [[b.x, A], [b.y, B]]) { gl.bindTexture(gl.TEXTURE_2D, t); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 32, 32, gl.RGBA, gl.UNSIGNED_BYTE, D); } let s = 0; for (let i = 0; i < 4096; i++) s += Math.abs(A[i] - B[i]); e = Math.max(e, s / 4096); }
    gl.deleteFramebuffer(f); gl.deleteTexture(x); gl.deleteProgram(q); R.resetState(); st.err = e; return e < 10;
  };
  const swap = b => {
    if (!good && !(good = check(b))) { console.warn('compact : écart', st.err); gl.deleteTexture(b.y); dead = true; st.done = true; return; }
    if (!same(b)) { gl.deleteTexture(b.y); return; }
    const y = b.y, use = new Set(b.L); mine.add(y);
    const drop = v => { if (use.delete(v) && !use.size) { mine.delete(y); gl.deleteTexture(y); } };
    for (const v of b.L) {
      v.dispose(); const p = PR.get(v); p.__webglTexture = y; p.__version = v.version;
      const off = () => { v.removeEventListener('dispose', off); if (PR.get(v).__webglTexture === y) PR.remove(v); drop(v); }; v.addEventListener('dispose', off); watch.push([v, y, off]);
    }
    st.n++; st.mo += b.w * b.h * 4 / 1048576;
  };
  /* image repeinte : three l'a renvoyée en entier, la version comprimée est libérée */
  const watch = [];
  const mc = new MessageChannel(); mc.port1.onmessage = () => step();
  /* des images viennent d'être rendues disponibles : relire la liste tout de suite */
  st.kick = () => { next = 0; quiet = 0; st.done = false; todo = []; hot = true; };
  const sweep = () => { for (let i = watch.length; i--;) { const [v, y, off] = watch[i]; if (PR.get(v).__webglTexture !== y) { watch.splice(i, 1); v.removeEventListener('dispose', off); off.call(); } } };
  const step = () => {
    if (dead) return; if (st.fast) { if (fly.length >= NF || !job && !todo.length) setTimeout(step); else mc.port2.postMessage(0); } else requestAnimationFrame(step);
    if (gl.isContextLost()) { st.done = dead = true; return; }
    if (!U) { if (par && !gl.getProgramParameter(pg, par.COMPLETION_STATUS_KHR)) return; if (!init()) st.done = dead = true; return; }
    if (fly.length && gl.getSyncParameter(fly[0].f, gl.SYNC_STATUS) === gl.SIGNALED) { land(); return; }
    if (fly.length >= (st.fast && good ? NF : 1) || !idle()) return;
    if (job) { encode(job); if (job.k >= job.q.length) job = null; return; }
    while (todo.length) { const b = todo.shift(); if (same(b)) { job = begin(b); R.resetState(); return; } }
    if (fly.length) return; const now = performance.now(); if (now < next) return; sweep(); const w = scan(); if (todo.length) { st.done = false; return; }
    next = now + (w ? st.fast ? 200 : 2500 : 45000); st.done = !w || ++quiet > 3;
  };
  requestAnimationFrame(step); return st;
}
