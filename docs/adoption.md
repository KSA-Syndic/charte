# Adopter la charte dans les apps

Chaque app garde ses noms de variables CSS : une **couche de compatibilité**
(`dist/css/compat/<app>.css`) les redéfinit à partir des variables `--charte-*`. On peut ensuite
remplacer peu à peu les anciens noms par les `--charte-*` dans les composants, sans urgence.

Ordre de chargement, toujours : `tokens.css` (ou `charte.css`), les styles de l'app, puis la couche
de compatibilité.

Le détail de ce qui change à l'écran, variable par variable : [ecarts.md](ecarts.md).

## Simulateur CCNM (Vue, Vite)

1. `npm install github:KSA-Syndic/charte#v1.0.0`
2. Dans `src/main.ts`, à la place de l'import de `variables.css` :

   ```ts
   import '@ksa-syndic/charte/css';                       // polices Inter + variables
   import '@ksa-syndic/charte/css/compat/simulateur.css'; // anciens noms -> charte
   ```

3. Supprimer `src/assets/styles/variables.css`.
4. Facultatif : utiliser `chart` pour les couleurs de `EvolutionChart.vue`, et `office.rgb` pour
   les `setTextColor` de jsPDF (`src/domain/pdf/`).

Ce qui change à l'écran : les gris passent des gris neutres aux gris froids de la charte, le texte
de `#1A1A1A` à `#14171C`, l'infobulle de brun foncé à l'encre de la charte, et la police Inter est
réellement chargée (elle était déclarée mais pas fournie). L'orange, les couleurs d'état, les
rayons et les ombres ne bougent pas.

## Site cfdt-kuhn (hugo-book)

1. `git submodule add https://github.com/KSA-Syndic/charte.git assets/charte`
2. Dans `layouts/partials/docs/inject/head.html` (chargé après la feuille du thème) :

   ```go-html-template
   {{ $charte := slice (resources.Get "charte/dist/css/tokens.css") (resources.Get "charte/dist/css/compat/hugo-book.css") | resources.Concat "css/charte.css" | fingerprint }}
   <link rel="stylesheet" href="{{ $charte.RelPermalink }}" integrity="{{ $charte.Data.Integrity }}">
   ```

Ce qui change : liens `#0055bb` vers `#1F4FB0`, gris de Bootstrap vers ceux de la charte, encadrés
`{{< hint >}}` aux couleurs d'état de la charte (`important` devient orange). La police du thème
n'est pas touchée.

## Pages interactives du site (`static/interactifs/_commun/base.css`)

La palette de ces pages est la base des gris de la charte : la couche `compat/interactifs.css`
redonne exactement les mêmes valeurs (vérifié par les tests). Pour l'adopter, remplacer le bloc
`:root { … }` et les `@font-face` de `base.css` par la charte (copiée dans `static/` au build, ou
servie depuis le sous-module) puis `compat/interactifs.css`.

## Nouvelle page ou nouvel outil

```html
<link rel="stylesheet" href="…/dist/css/charte.css">
<link rel="stylesheet" href="…/dist/css/base.css">
<link rel="stylesheet" href="…/dist/css/composants.css">
```

et n'utiliser que les `--charte-*` et les classes `charte-*` (boutons, encadrés, cartes).

## Composants dans une app existante

Une app qui a déjà ses classes (`.bouton`, `.book-btn`, `.book-hint`, `.book-card`…) les garde et
les branche sur les tokens des composants plutôt que sur des valeurs écrites en dur :

| Composant | Couleurs | Mesures | Forme |
|---|---|---|---|
| Bouton | `--charte-color-button-*` | `--charte-button-height`, `-padding-x`, `-padding-y`, `-gap`, `-spacing` | `--charte-radius-button` (pilule) |
| Encadré | `--charte-color-{info,success,warning,danger}[-subtle]`, `--charte-color-primary-subtle` | `--charte-hint-padding-x`, `-padding-y`, `-border-width`, `-spacing` | `--charte-radius-hint` |
| Carte | `--charte-color-card-*` (survol : `--charte-color-card-border-hover`) | `--charte-card-padding`, `-gap`, `-lift` | `--charte-radius-card`, au survol `--charte-shadow-card-hover` et `translateY(-lift)` |
