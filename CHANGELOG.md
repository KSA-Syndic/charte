# Journal des versions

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
