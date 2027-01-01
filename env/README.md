# Mondes des projets

Chaque projet a une balade : la moto tourne sur une route fermée (~1,2 km) bordée d'écrans du projet.
`monde.js` est le socle commun, `flore.js` les fleurs, haies et massifs, `vie.js` les clics, visites, animations, sons et ciels photo, `carnet.js` les secrets et le bouton « Visiter », `motos.js` les motos à gagner, `<projet>.js` un monde (thème + décor).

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

## Relief, route, ciel (theme)
- `relief` champ de hauteur, `creux` : le décor est construit à plat puis `leve()` soulève tout (route, écrans, arbres). `userData.nw` = non soulevé. `arbres` accepte une 5e valeur : décalage en y.
- `route`, `accot`, `sansLignes`, `miroir`, `ciel` changent la chaussée, le bas-côté, les lignes, les reflets et le ciel.

## Vie (`c.…`, voir vie.js)
- `clic(objet,{t,...})` rend un objet cliquable (souris, doigt, touche F quand la moto est proche)
- `lieu({t,g,spots,...})` visite : points de vue et actions. Une pièce fermée est construite loin sous le sol ; `voile()` cache alors le monde extérieur
- `piece(x,z,w,h,d,o)` pièce vide avec outils (`K`, `M`, `pan`, `clic`, `mob`, `spot`), `ens` enseigne, `place(u,s,o,m)` endroit libre au bord de la route
- `anim(durée,fn,fin)`, `dire(texte)`, `eclat`, `feux`, `oiseaux`, `corps`, `bete`, `tour`, `note`, `sfx`
- `zones` : endroits réservés, à respecter par les arbres et les immeubles

## Carnet et motos
- Chaque `clic` compte comme un secret, sauf ceux de `SANS` ; `GRP` réunit les doublons (carnet.js). Progrès dans `lt-mondes`.
- Tout trouver dans un monde donne sa moto (`motos.js`, `NOMS` et modèles). Choix dans `lt-moto`, repris sur la grande route.
- La 8S d'origine est cachée par `layers.mask=0`, jamais par `visible` (utilisé par les versions lointaines).

## Lieux et conduite
- `lieu` accepte `haut` (hauteur des mâts), `parvis:0`, `allee:0`, `mats:[...]`. L'allée, les bannières et l'anneau sont faits par `c.parvis`.
- Les véhicules de `trafic` et `autos` suivent la pente sur leurs deux essieux.
- Ciels photo : table `CIELS` (vie.js), images dans `assets/ciel`, faites par `ciels.py`. Chargées à l'entrée du monde.

## Règles
- Rien sur la route ni à moins de 6 m au-dessus. Rien devant un écran.
- Budget QL2 : 250 appels et 2 M de triangles au plus, ombres comprises. Réduire les comptes si `QL` vaut 0.
- Tout est procédural. Aucune marque d'une autre société.

## Route ouverte et arrivée
- La route part d'un portique, serpente et s'arrête devant le bâtiment d'arrivée. Theme `fin` : `c` 1 (arrivée au centre), `r`, `vers`, `d` (recul du bâtiment), `p` (rayon du parvis), `sol` (matière du parvis, 0 = aucun), `jardin` (`['arbres', teintes…]` autour).
- `c.fini` = {x, z, a} place du bâtiment, face à la route ; `c.placeFin(recul, rayon)` la réserve et la rend. `kit.g.scale` agrandit une façade d'un bloc. Aucun immeuble de `ville` n'est posé à moins de 32 m (`fin.vide`).
- Au bout : `KIT.arrive()` ouvre la carte d'arrivée (visiter, demi-tour, monde suivant). Au départ, demi-tour automatique.

## Objets photoréalistes (`objets.js`, `assets/obj`)
- Modèles Poly Haven (CC0) allégés : `<nom>.bin` (géométrie), `<nom>_<n>d/r/b.webp` (couleur, matière, reliefs ; QL0 : couleur seule). Conversion : `portfolio-tools/objets`.
- `LISTE[monde]` : modèles chargés avant d'entrer. `POSE[monde](c, O)` : `O.bord(nom, combien, a, b, o)` le long de la route, entre a et b mètres du bord ; `O.fin(nom, [[recul, écart, cap, taille]])` autour du parvis, par paires ; `O.met(nom, [[x, z, cap, taille]])`. `o.m` = taille en mètres de la plus grande dimension, `o.face` = tourné vers la route.


## Rendu cinéma (`cine.js`, `details.js`, `son.js`)
Réglages par monde dans ces fichiers, rien à écrire dans `env/<projet>.js`.
- `cine.js` / `CFG` : `vol`, `dn`, `hh`, `vc` (rayons de lumière dans la brume, lus dans la carte d'ombre), `air` (particules), `roue` (poussière ou gouttes de la roue), `ga` (étalonnage : ombres, lumières, contraste, saturation), `df` (profondeur de champ), `route` (retouches de la chaussée), `semis` (détails au sol), `nu` (ombres de nuages, 0 à 1), `trace` (trace du pneu, opacité ; sols meubles seulement).
- `plans.js` : plans de caméra. Première entrée dans un monde : survol de `c.fini`, puis tour de la moto qui finit sur la caméra de conduite. Arrivée : tour lent. Une touche, un clic ou la molette rend la main. Coupé si l'animation est réduite, pendant une visite ou une image agrandie.
- `envol.js` / `ESP` : `oi` (oiseaux posés au bord de la route : couleurs du dos, ventre, bec, taille, groupes, nombre par groupe ; ils s'envolent quand la moto approche et reviennent une fois qu'elle est loin), `so` (feuilles, pétales ou papiers soulevés par la moto : couleurs, taille, nombre par mètre). Les passants de `c.gens` tournent la tête vers la moto et certains saluent (gens.js, mondes seulement).
- Coût du sol (`sol`, monde.js) : le relief lit sa carte avec `textureLod` (niveau choisi une fois), jamais avec `textureGrad` : le filtrage anisotrope répété à chaque pas prenait les deux tiers du dessin. Le nombre de pas baisse au loin et vu de haut. Mesure : `portfolio-tools/wcost.mjs`.
- Ordre du rendu : image, rayons (demi-définition), reflets dans l'image + flou + rayons (`cinM`), puis l'étalonnage de la balade (`finM`, `cin` = 1 dans les mondes). Sans carte de profondeur (QL0, téléphone) : étalonnage et particules seulement. Les paliers automatiques coupent d'abord le flou, puis les rayons et les reflets, puis tout.
- Un matériau `sol()` écrit sa part de reflet dans l'alpha de l'image ; `refl: 0` la coupe. Cartes `assets/ph/<nom>_hra.webp` : relief (R), rugosité (V), ombrage (B), faites par `maps.py` ; `prof` = creux en mètres.
- Ombres douces : `sunL.shadow.radius` > 1,5 active la pénombre variable (`app.js`), donc dans les mondes seulement.
- `details.js` : formes et quantités dans `SEMIS`, tirage au sort séparé (le reste du décor ne bouge pas) ; `accotement` = bas-côtés bosselés.
- `son.js` / `SONS` : roulement, vent (mêmes rafales que les particules, `AIR.gust`), fond, évènements, écho, accord d'arrivée. Feux : `c.sfeux`.

## Intérieurs et personnages
- `interieur.js` : `c.piece` arrondit les boîtes de la taille d'un meuble, leur donne une matière mate (`matiere`) et sépare la coque (murs, sol, plafond, qui ne porte pas d'ombre) du mobilier. Pendant la visite, le soleil devient une lampe de plafond (`eclaire`) avec une carte d'ombre serrée sur la pièce (`cadre`, monde.js). `lum.key` règle sa force (1 par défaut).
- `gens.js` : `tissu: 1` (mondes seulement) ajoute plis, motifs, zip et jean délavé, de près uniquement.
