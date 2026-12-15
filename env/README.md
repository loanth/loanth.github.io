# Project-ride environments

Each portfolio project has a "ride": the motorbike loops around a closed road (~1.1–1.4 km) lined with big
screenshot billboards of the project. `app.js` builds the base scene (sky dome, lights, road, ground disc,
screens, start arch) then calls the env module `env/<key>.js` to add the themed world.

## Module API
```js
export const theme = { /* optional overrides of the PRJ entry in app.js */ };
export default function build(ctx) { ... }   // called once, synchronously, when the scene is built
export function screens({T, tex}) { return [{t: texture, c: 'caption'}] }   // optional extra screens (kitar/wonders only)
```
`theme` keys: top, bot (sky gradient colors, hex numbers), fog, fn, ff (THREE.Fog color/near/far),
gr: [groundColorA, groundColorB, kind] (canvas ground pattern, see groundTex in app.js), road (road color),
line (accent color: road edge lines, screen glow strips), sun (dir light color), si (sun intensity),
hi (hemisphere intensity, x2 internally), night (1 = night mode: stars in sky, bike headlight, higher exposure).

`ctx` fields:
- T (three.js namespace r158), P (the THREE.Scene), th (merged theme), j (project index), RM (prefers-reduced-motion), MOB (mobile/low-power: halve counts!)
- rr() seeded random 0..1 (deterministic), PI, V(x,y,z), UP, W (road half width = 5.2)
- NP (600) road samples; SPp[i] centre points (y=0), SDp[i] unit side vectors (right of travel), cv (closed CatmullRomCurve3)
- spot(minOffset, maxOffset, minDistFromRoad=11) -> Vector3|null : random free point beside the road, avoiding the road and the screens
- at2(obj, m0, m1, y=0, mind) places an Object3D at a free spot with random Y rotation (returns false if none)
- far(x,z,m) -> true if (x,z) is at least m from the road centre line and 14 m from every screen
- I(geometry, material, count, fn(o,k)) -> InstancedMesh (fn sets o.position/rotation/scale; return false to skip). Prefer this for repeated props.
- Mt(color, opts) -> MeshStandardMaterial; lathe([[r,y],...]) -> LatheGeometry; SHw(mesh) enables shadows
- tex(w,h,(ctx2d,w,h)=>{}) -> sRGB CanvasTexture (keep <= 1024 px)
- mergeGeometries (BufferGeometryUtils), TX (shared textures: asph, asphN — never dispose them), ANI (max anisotropy), puffT (soft round sprite texture), groundTex(a,b,kind)
- sky (Mesh, ShaderMaterial uniforms a,b colors + night), sun (DirectionalLight, shadows), hemi (HemisphereLight), gnd (ground Mesh, CircleGeometry r=1400, MeshStandardMaterial — you may replace its material/map or hide it), road (Mesh)
- scrPos: Vector3[] positions of the screen billboards (keep them visible: nothing within 14 m, nothing tall between the road and a screen)
- SPIN: push [object, speed] for simple Y-rotation + bob animation
- upd: push functions (dt, t, bikePos, cam) => {} called every frame for custom animation (keep them cheap; skip motion when RM)

Everything you add to P is disposed automatically on exit (geometries, materials, map/emissiveMap). Other textures
you create: put them in a material's `map` or `emissiveMap`, or dispose them yourself.

## Rules
- Never place anything on the road or less than ~1.5 m above it, except arches/gantries spanning the road with >= 7.5 m clearance.
- Screens must stay readable: do not cover them, do not put bright bloom sources right behind them.
- Budget per scene: <= ~250 draw calls added, <= ~600k triangles, few lights (no extra shadow-casting lights; point lights <= 4).
  Use InstancedMesh, merged geometry, low segment counts. Half counts when MOB.
- No external assets / network: everything procedural (geometry + canvas textures). No trademarks or logos of other companies/games.
- Do not edit app.js, index.html or other agents' env files.
