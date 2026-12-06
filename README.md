# Charte KSA Syndic

Charte graphique commune des outils de la section : le site [cfdt-kuhn](https://github.com/KSA-Syndic/cfdt-kuhn)
(Hugo, thème hugo-book, pages interactives) et le [simulateur CCNM](https://github.com/KSA-Syndic/ccnm-simulateur)
(Vue 3, Vite).

Les couleurs, polices, tailles, rayons, ombres et durées sont décrits une seule fois sous forme de
**design tokens** (format W3C [DTCG](https://www.designtokens.org/)) dans `tokens/`. Un script sans
dépendance les traduit dans chaque format utile :

| Sortie | Fichier | Pour |
|---|---|---|
| Variables CSS | `dist/css/tokens.css` | toute page web |
| Polices + variables | `dist/css/charte.css` | le plus simple à charger |
| Polices seules | `dist/css/fonts.css` | Inter, Inter Tight, IBM Plex Mono (OFL) |
| Styles de base | `dist/css/base.css` | une page neuve (facultatif) |
| Composants | `dist/css/composants.css` | boutons, encadrés, cartes, titre souligné, liens typés, liste de documents (classes `charte-*`) |
| Compatibilité | `dist/css/compat/*.css` | garder les noms de variables d'une app existante |
| SCSS | `dist/scss/_tokens.scss` | Hugo Pipes, Sass |
| JS (ESM, CJS, types) | `dist/index.js`, `index.cjs`, `index.d.ts` | Vue, Chart.js, jsPDF, Node |
| JS pour `<script>` | `dist/charte.iife.js` | expose `window.CharteSyndic` |
| JSON | `dist/json/tokens.json`, `tokens.flat.json` | Figma (Tokens Studio), autres outils |
| Bureautique | `dist/office/theme.json`, `theme.xml` | pptx, docx, xlsx, PDF |

Aperçu de toute la charte : ouvrir `index.html` (ou la page GitHub Pages du dépôt).

## Les tokens

Deux niveaux :

- les **primitives** (`color.brand.*`, `color.cfdt.*`, `color.neutral.50` à `900`, `color.blue.*`…) : la palette brute ;
- les **tokens sémantiques**, à utiliser dans les apps : `color.text.default`, `color.text.muted`,
  `color.background.*`, `color.border.*`, `color.primary.*` (orange CFDT), `color.link.*`, `color.nav.*` (menus),
  `color.button.*` (boutons), `color.card.*` (cartes),
  `color.success|warning|danger|info.*`, `color.chart.1` à `6`, `font.*`, `space.*`, `radius.*`,
  `shadow.*`, `motion.*`, `size.*`, et les mesures des composants `button.*`, `hint.*`, `card.*`, `link.*`.

Nom CSS : `--charte-` suivi du chemin avec des tirets, sans le `default` final.
`color.text.default` devient `--charte-color-text`, `color.primary.strong` devient
`--charte-color-primary-strong`.

Règles d'accessibilité vérifiées par les tests (WCAG AA sur fond blanc) :

- texte orange ou blanc sur orange en petite taille : utiliser `color.primary.strong` (#C04E0F) ;
  `color.primary.default` (#E15C12) ne passe qu'en gras ou en grand texte ;
- `color.text.subtle` (#8C95A1) n'est pas lisible pour du texte courant : indications et états
  désactivés seulement ;
- les liens sont bleus (`color.link.default`, #1F4FB0), l'orange sert aux accents et aux boutons ;
- exception, les menus : liens couleur du texte (`color.nav.text`), rubrique en cours soulignée en
  orange (`color.nav.active`).

## Ce qui vient de la CFDT

La charte reprend l'essentiel de la [charte graphique CFDT](https://www.cfdt.fr/upload/docs/application/pdf/2016-08/cfdt_charte_2_edition_bd.pdf)
(2013, surtout faite pour l'imprimé) et du site cfdt.fr, en gardant l'identité de nos outils
(Inter, liens bleus, contrastes AA, cibles de 44 px) :

- **orange officiel** `color.brand.orange` #E7591C (Pantone 166), seule couleur d'identité, aussi
  sur les boutons principaux ; le texte orange reste en orange foncé #C04E0F pour être lisible ;
- **couleurs d'accompagnement** `color.cfdt.*` (pêche, bordeaux, indigo, pétrole…), « réservées à un
  usage secondaire » : fonds d'accent, aplats des cartes ;
- **bureautique en Arial**, la police de remplacement de la charte CFDT (Gotham n'est pas libre) ;
- **composants de cfdt.fr** (`dist/css/composants.css`) : boutons en pilule, cartes à angles droits,
  aplats de couleur, titre souligné d'un trait orange.

Boutons (`color.button.*`, `button.*`) : deux variantes, en pilule (`radius.button`), sur une hauteur
de `button.height` (44 px). Le principal (fond orange officiel, orange foncé au survol, texte blanc
à 3,6:1, donc conforme AA seulement en gras de 18,7 px ou plus) sert à l'action à faire
dans un bloc, avec au besoin une flèche dans une pastille ronde ; les autres boutons sont secondaires
(fond pêche, contour orange au survol). Pas de bouton bleu : le bleu reste aux liens du texte.

Encadrés (`hint.*`, `radius.hint`) : angles droits, fond teinté, barre de couleur de 4 px à gauche ;
l'encadré important est pêche à barre orange.

Cartes (`color.card.*`, `card.*`) : angles droits (`radius.card`), à plat ; blanches à contour
gris, ou en aplat pêche, orange, indigo, bordeaux ou pétrole. Une carte-lien monte de 2 px au survol
(`card.lift`), avec une ombre douce (`shadow.card-hover`) et un contour orangé
(`color.card.border-hover`).

Liens typés (`color.link.icon`, `color.link.meta`, `link.*`) : une marque par type de lien, pour
savoir avant de cliquer ce qui va se passer. PDF à lire (`charte-lien--pdf`) : icône de page orange
avant le texte. Téléchargement (`charte-lien--telecharger`) : flèche vers le bas avant le texte.
Lien externe (`charte-lien--externe`) : flèche qui sort du cadre après le texte, ouverture dans un
nouvel onglet. Le lien interne n'a pas de marque. Une précision en gris peut suivre le texte
(`charte-lien__meta` : « PDF, p. 59 », « 1,9 Mo »). Les mêmes classes s'ajoutent à un bouton, où
l'icône prend la couleur du texte. Les icônes sont des masques CSS : rien à ajouter au HTML.

Liste de documents (`charte-documents`, `charte-document`) : une ligne par document, avec son
format (« PDF »), son titre et une précision (page, type), sur le modèle des cartes.

## Installer

### Par CDN (jsDelivr, dépôt public)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/KSA-Syndic/charte@1/dist/css/charte.css">
<script src="https://cdn.jsdelivr.net/gh/KSA-Syndic/charte@1/dist/charte.iife.js"></script>
```

`@1` suit la dernière version 1.x ; `@1.0.0` fige une version. Attention : le CDN est un service
tiers qui voit passer l'adresse IP des visiteurs. Pour le site et le simulateur en production,
préférer l'une des deux méthodes suivantes, qui servent les fichiers depuis l'app elle-même.

### Par npm, depuis GitHub (app avec build : Vite, Node)

```sh
npm install github:KSA-Syndic/charte#v1.0.0
```

```js
import '@ksa-syndic/charte/css';            // polices + variables, intégrées au bundle
import { tokens, office, chart } from '@ksa-syndic/charte';
```

### Par sous-module git (Hugo)

```sh
git submodule add https://github.com/KSA-Syndic/charte.git assets/charte
```

Puis dans un gabarit : `{{ $css := resources.Get "charte/dist/css/tokens.css" | fingerprint }}`.

## Adopter la charte dans les apps

Voir [docs/adoption.md](docs/adoption.md) : marche à suivre pour le simulateur, le site hugo-book
et les pages interactives, et [docs/ecarts.md](docs/ecarts.md) : variable par variable, ce qui change
visuellement dans chaque app.

## JS

```js
import { get, cssVar, toRgb, office, chart } from '@ksa-syndic/charte';

get('color.primary.default');        // '#E15C12'
cssVar('color.text.default');        // 'var(--charte-color-text, #14171C)'
doc.setTextColor(...toRgb(get('color.text.muted')));   // jsPDF
new Chart(ctx, { data: { datasets: [{ borderColor: chart[0] }] } });
```

## Bureautique (pptx, docx)

`dist/office/theme.json` donne les couleurs en `RRGGBB` (format attendu par pptxgenjs, docx,
ExcelJS), les mêmes en `[r, g, b]` (jsPDF), les tailles de police en points et les polices.
`dist/office/theme.xml` est un thème Office complet (couleurs et polices) : il remplace
`ppt/theme/theme1.xml` d'un .pptx ou `word/theme/theme1.xml` d'un .docx, ou sert de base à un
fichier `.thmx`.

Les polices du web (Inter) ne sont pas installées sur la plupart des postes : le thème Office
utilise Arial (`$extensions["syndic.office"]` dans `tokens/typography.json`), la police de
remplacement de la charte CFDT pour la bureautique. Pour passer à Inter, l'installer sur chaque
poste puis changer cette extension.

Exemple pptxgenjs :

```js
import pptxgen from 'pptxgenjs';
import { office } from '@ksa-syndic/charte';

const pptx = new pptxgen();
pptx.theme = { headFontFace: office.fonts.heading.office, bodyFontFace: office.fonts.body.office };
const slide = pptx.addSlide();
slide.addText('Titre', { color: office.scheme.accent1, fontSize: office.fontSizePt['2xl'] });
```

## Modifier la charte

1. Modifier un fichier de `tokens/` (ajouter une couleur, changer une valeur…).
2. `npm test` : régénère `dist/` et `docs/ecarts.md`, puis vérifie les alias, les contrastes et
   les couches de compatibilité.
3. Committer `tokens/`, `dist/` et `docs/ecarts.md` ensemble (la CI refuse un `dist/` pas à jour).
4. Publier une version : mettre à jour `version` dans `package.json` et `CHANGELOG.md`, puis
   `git tag v1.1.0 && git push --tags`. jsDelivr et `npm install github:…#v1.1.0` la servent aussitôt.

Versionnage : changement de valeur ou ajout de token = version mineure ; renommage ou suppression
d'un token = version majeure.

## Licences

Polices : SIL Open Font License, voir `fonts/OFL.txt`.
