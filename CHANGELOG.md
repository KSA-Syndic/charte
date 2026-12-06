# Journal des versions

## 1.4.0 (2026-12-06)

- Liens typés : nouvelles classes `charte-lien--pdf` (PDF à lire), `charte-lien--telecharger`
  (téléchargement) et `charte-lien--externe` (autre site, nouvel onglet), avec la précision
  `charte-lien__meta` (« PDF, p. 59 »). Icônes en masques CSS, orange dans le texte, couleur du texte
  dans un bouton. Nouveaux tokens `color.link.icon`, `color.link.meta`, `link.icon-size`,
  `link.icon-gap`, `link.meta-size`.
- Liste de documents : classes `charte-documents`, `charte-document` (format, titre, précision).

## 1.3.1 (2026-12-06)

- Cartes : abandon de l'ombre pleine décalée et du soulèvement en diagonale de la 1.3.0, peu lisibles.
  Les cartes restent à angles droits, à plat avec un contour gris (`color.card.border` passe à
  `neutral.200`). Au survol d'une carte cliquable : contour orangé (nouveau `color.card.border-hover`),
  ombre douce (`shadow.card-hover` devient un alias de `shadow.popover`) et montée de 2 px
  (`card.lift`). `shadow.card` n'a plus d'ombre ; `card.offset` (0) et `color.card.shadow` sont
  obsolètes. `card.gap` passe à `space.md`.
- Bouton principal sur l'orange officiel #E7591C (orange foncé #C04E0F au survol), comme cfdt.fr.
  Texte blanc à 3,6:1 : conforme AA en gras de 18,7 px ou plus seulement.

## 1.3.0 (2026-12-06)

Essentiels de la charte graphique CFDT (2013) et du site cfdt.fr.

- Orange officiel : `color.brand.orange` passe de #E15C12 à #E7591C (Pantone 166, l'orange du logo) ;
  `color.brand.logo` en devient un alias, les teintes `alpha.orange-*` suivent. L'orange foncé
  (#C04E0F), le texte orange et les boutons ne changent pas.
- Couleurs d'accompagnement CFDT : `color.cfdt.*` (noir, pêche, ambre, rose, lilas, bordeaux, brume,
  lagon, bleu, indigo, pétrole, greige, anis, vert, olive, kaki), plus `peche-fonce` pour les survols.
- `color.primary.subtle` (pêche, opaque) : fond de l'encadré important (`--color-accent-important-tint`
  de la couche hugo-book) et des boutons secondaires.
- Boutons en pilule : `radius.button` passe à `radius.pill` ; le secondaire passe au fond pêche
  (`color.button.secondary.*`). Mesures : `button.height`, `padding-x`, `padding-y`, `gap`, `spacing`, `icon`.
- Cartes : `color.card.*` (blanche, pêche, orange, indigo, bordeaux, pétrole), `radius.card` (angles
  droits), `shadow.card` et `shadow.card-hover` (ombre pleine décalée), `card.padding`, `gap`, `offset`, `lift`.
- Encadrés : `radius.hint`, `hint.padding-x`, `padding-y`, `border-width`, `spacing`, et
  `border.width.accent` (4 px).
- Nouveau fichier `dist/css/composants.css` : classes `charte-bouton`, `charte-encadre`,
  `charte-carte`, `charte-cartes`, `charte-titre-souligne`.
- Bureautique : Arial au lieu de Calibri (police de remplacement de la charte CFDT).

## 1.2.1 (2026-12-06)

- Retour aux angles droits : le simulateur garde `radius.none` et la couche hugo-book ne touche plus
  à l'arrondi du thème (les arrondis de 1.2.0 sont annulés).
- Nouveau token `radius.button` (angles droits) : les boutons de `color.button.*` sont carrés.

## 1.2.0 (2026-12-05)

- Boutons : `color.button.primary.*` (fond, survol, texte) et `color.button.secondary.*` (fond,
  survol, contour, contour au survol, texte), avec la nouvelle primitive `color.brand.orange-darker`
  pour le survol. Contrastes vérifiés par les tests.
- Arrondis : le simulateur passe de l'angle droit à `radius.sm` (6 px) pour ses blocs, champs et
  boutons (`--border-radius` de la couche simulateur), et la couche hugo-book reprend `radius.md`
  (8 px) au lieu des 0,25rem du thème.

## 1.1.0 (2026-12-05)

- Tokens de menu : `color.nav.text` (liens d'une barre de menu, couleur du texte et non le bleu des
  liens) et `color.nav.active` (trait orange sous la rubrique en cours), pour l'en-tête du site
  cfdt-kuhn. Contrastes vérifiés par les tests.

## 1.0.0 (2026-12-04)

Première version, extraite du simulateur CCNM (`variables.css`) et du site cfdt-kuhn (thème
hugo-book, socle des pages interactives).

- Tokens DTCG : couleurs (primitives et sémantiques), polices, tailles, interlignes, espacements,
  rayons, bordures, ombres, durées et courbes d'animation, tailles de référence.
- Sorties CSS, SCSS, JS (ESM, CJS, IIFE, types), JSON, thème Office.
- Couches de compatibilité pour le simulateur, hugo-book et les pages interactives.
- Polices Inter, Inter Tight et IBM Plex Mono (sous-ensemble latin, OFL).
