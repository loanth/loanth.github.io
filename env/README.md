# Mondes des projets

Chaque projet a une balade : la moto tourne sur une route fermée (~1,2 km) bordée d'écrans du projet.
`monde.js` est le socle commun, `flore.js` les fleurs, haies et massifs, `<projet>.js` un monde (thème + décor).

## Principe
Le socle **emprunte** les objets de la grande route (ciel, soleil, herbe, arbres, chaussée, reflets) à l'entrée (`build`)
et les **rend** à la sortie (`rendre`). Les programmes de shader sont donc déjà compilés. Règles :
- Ne pas ajouter de lumière : le nombre de lampes doit rester celui de la grande route.
- Ne pas cloner ni repeindre une texture de la route (`TX.*`) : son image est libérée avant le bouton.
- Un shader modifié doit changer de `customProgramCacheKey`.

## Un monde
```js
export const theme={lum:{m:'jour'|'soir'|'nuit',sun,si,hi,hc,gc,haut,ex},road,line,acc,bord:'trottoir',wet,miroir,neige,automne};
export default function build(c){...}
```
`c` (principal) :
- repères : `at(i,off)` point de la route (0..NP, +off vers le centre), `cap(i,s)` orientation face à la route, `near(x,z)`, `far(x,z,m)`, `vue(i,s,l,p)` vrai si un écran est à dégager, `y(x,z)` hauteur du sol, `W`, `L`, `ds`, `NP`, `rr()` hasard fixe
- sol : `terrain({herbe,mat,plat,plein,rel,pads,sansHerbe})`, `trottoir(l,o)`, `sol({ph,a,b,sc,det,r,dal})` matière, `eau(geo,y,o)`
- bâti : `rue(o)` liste d'immeubles, `ville(liste)`, `kit(x,y,z,ry)` (paint, steel, glow, stone, conc, wood, dark : `box`, `cyl`, `bar`, `add`), `fontaine`, `lathe`, `pan` panneau peint, `film` écran animé
- végétal : `arbres([[x,z,taille,teinte]])` (2 à 5), `sapins` (.4 à 1.8), `semis(n,min,max,o)`, `haies`, `massif`
- vie : `gens(liste,{pal})`, `trafic(n,o)`, `lampes(n,o)`
- divers : `I(geo,mat,n,fn)` copies, `tex(w,h,fn)`, `add`, `upd` (fonctions `(dt,t)` par image, à couper si `RM`), `QL` 0/1/2

## Règles
- Rien sur la route ni à moins de 6 m au-dessus. Rien devant un écran.
- Budget QL2 : 250 appels et 2 M de triangles au plus, ombres comprises. Réduire les comptes si `QL` vaut 0.
- Tout est procédural. Aucune marque d'une autre société.
