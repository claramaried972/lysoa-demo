# Recherche et filtre d'offres d'emploi accessible — Entreprise Adaptée LYSOA (Martinique)

Démo en ligne : https://lysoa-demo.netlify.app
Dépôt Git : https://github.com/claramaried972/lysoa-demo

> Projet d'étude R3.12 (BUT2 MMI), parcours B. Les offres de la démo sont fictives.

## Contexte

**Entreprise :** LYSOA, Entreprise Adaptée de Fort-de-France (Martinique) qui emploie des personnes en situation de handicap.
**Outil :** site que j'ai développé en HTML / CSS / JavaScript natifs (sans CMS), hébergé sur un serveur PHP mutualisé.
**Besoin :** les offres de la page Candidats étaient une liste fixe, sans recherche ni filtre. Il faut permettre de trouver un poste par mot-clé ou par type de contrat, avec une accessibilité sérieuse vu le public concerné.

## Contraintes réelles

- Charte graphique LYSOA : vert caraïbe, orange, fond sable (variables CSS)
- Site en HTML / CSS / JS natifs, hébergé sur un serveur PHP mutualisé (pas de build, pas de framework)
- Navigateurs récents ; lisible sur mobile (la majorité des candidats consultent sur téléphone)
- Accessibilité : niveau AA visé (RGAA / WCAG 2.1), car le public est en situation de handicap
- Confidentialité : aucune donnée réelle, offres fictives, pas de logo dans le dépôt

## Ce que j'ai fait

- Intégration mobile first : Grid / Flexbox, variables CSS, texte jamais inférieur à 14 px
- JavaScript DOM natif :
  - filtre par pastilles (Toutes / CDD Tremplin / CDI / Spontanée) combiné à la recherche par mot-clé ;
  - recherche insensible aux accents et aux majuscules (« numerisation » trouve « numérisation ») ;
  - compteur de résultats et compteurs des pastilles calculés automatiquement ;
  - message « aucune offre » avec bouton de réinitialisation qui remet le focus dans le champ.
- Accessibilité :
  - vrais `<button>` (avec `aria-pressed`) et vrais `<a>`, tous utilisables au clavier ;
  - champ de recherche avec `<label>` ; résultats annoncés par `aria-live="polite"` ;
  - lien d'évitement, focus visible, hiérarchie de titres h1 > h2 ;
  - contrastes AA vérifiés au WebAIM Contrast Checker.

## Avant / après

### Avant : site complet (WAVE)

| Mesure | Résultat |
|---|---|
| Errors | 0 |
| Contrast Errors | 28 |
| Alerts | 43 (dont 18 « Device dependent event handler », 20 « Very small text », 1 niveau de titre sauté, 4 liens redondants) |
| AIM Score | 4,3 / 10 |

Captures : `img/wave-avant-resume.png`, `img/wave-avant-alertes.png`.

Les 18 alertes « Device dependent event handler » venaient de boutons faits avec des `<span>` ou `<div>` et un `onclick`, inutilisables au clavier. Le composant utilise de vrais `<button>` et `<a>`.

### Contrastes testés (WebAIM Contrast Checker)

| Couleurs | Ratio | AA texte normal |
|---|---|---|
| Vert `#1A8C65` sur fond `#F7F4EF` | 3,84:1 | Fail |
| Vert `#15795A` sur fond `#F7F4EF` | 4,88:1 | Pass |
| Orange `#D46B18` sur fond `#F7F4EF` | 3,23:1 | Fail |
| Orange `#B0530D` sur fond `#F7F4EF` | 4,68:1 | Pass |
| Blanc sur vert `#1A8C65` (bouton) | 4,21:1 | Fail |
| Blanc sur vert `#15795A` (bouton) | 5,36:1 | Pass |

Captures dans `img/contraste-*.png`. L'orange vif `#D46B18` est conservé pour les gros éléments et les décors (3:1 suffit) ; le petit texte orange utilise `#B0530D`.

### Après : composant seul

- Test automatique axe-core (règles WCAG 2.0 A / AA et 2.1 AA), bureau et mobile 375 px : **0 violation**, 24 règles validées.
- WAVE sur la page en ligne : Errors [à remplir] · Contrast Errors [à remplir] · Alerts [à remplir] · AIM Score [à remplir]
- Lighthouse Accessibilité : [à remplir]

Captures : `img/apres-composant.png` (bureau), `img/apres-composant-mobile.png` (mobile).

## Compétences mobilisées

HTML sémantique, CSS responsive (Grid / Flexbox, variables), JavaScript DOM natif, accessibilité (contrastes AA, clavier, ARIA), tests (WAVE, WebAIM, axe-core), Git.

## Intégration

Le composant est autonome : 3 blocs à copier (HTML, CSS, JS), sans dépendance ni framework.

### 1. HTML

Copie la `<section class="jobs">` de `index.html` à l'endroit voulu. Ces éléments sont obligatoires, car le JS les utilise :

| Sélecteur | Rôle |
|---|---|
| `#job-search` | champ de recherche |
| `.job-chip[data-filter]` | pastilles de filtre (`all`, `cdd`, `cdi`, `spont`) |
| `.job-chip-count` | compteur dans chaque pastille (rempli par le JS) |
| `#job-result-info` | texte « X offres correspondent » (`aria-live`) |
| `#offres` et `.offre[data-type]` | liste et cartes d'offres |
| `#job-empty` et `#job-reset` | message « aucune offre » et bouton de réinitialisation |

Chaque offre est un `<li class="offre" data-type="cdd" data-text="mots-clés">`. `data-text` complète le texte visible pour la recherche.

### 2. CSS

Copie `css/style.css`, ou seulement les règles `.job-*`, `.offre`, `.tag`, `.btn`. Définis les variables dans `:root` (ou remplace-les par celles du site) :

```css
:root{
  --vert:#15795A;         /* texte, boutons ; blanc dessus = 5,36:1 */
  --vert-h:#0F6048;       /* survol */
  --orange:#D46B18;       /* gros éléments et décors uniquement */
  --orange-texte:#B0530D; /* petit texte orange (4,68:1) */
  --nuit:#0D2E28;         /* texte principal */
  --fond:#F7F4EF;
  --bord:#767068;         /* bordures des champs */
  --bord-douce:#E2DED8;
  --ts:#5C5650;           /* texte secondaire */
}
```

Si le site garde ses couleurs, vérifier chaque couple texte / fond au WebAIM Contrast Checker (4,5:1 minimum pour le texte normal).

### 3. JavaScript

Copie `js/main.js` et charge-le en fin de `<body>` : `<script src="js/main.js"></script>`. Il s'exécute dans une fonction isolée : il ne crée aucune variable globale.

### Adapter le composant

- **Nouveau type de contrat** : ajoute un bouton `<button class="job-chip" data-filter="stage" aria-pressed="false">Stage <span class="job-chip-count"></span></button>` et donne `data-type="stage"` aux offres concernées. Le compteur se remplit seul.
- **Dans WordPress** : colle le HTML dans un bloc « HTML personnalisé », le CSS dans « CSS additionnel » du thème, le JS dans un plugin d'extraits de code.
- **Boutons « Postuler »** : leur `href` pointe vers `#contact` ; à remplacer par la page ou le formulaire de candidature.

## Pistes d'amélioration

- Charger les offres depuis un fichier JSON pour que l'entreprise les modifie sans toucher au HTML
- Mémoriser le filtre dans l'URL (`?type=cdd`) pour partager une recherche
- Tester avec un lecteur d'écran (NVDA ou VoiceOver) en plus des outils automatiques

## Confidentialité

Les offres de la démo sont fictives. Aucune donnée client, aucun identifiant, aucun code propriétaire ni logo n'est dans le dépôt. À valider avec ma tutrice avant de rendre le dépôt public (un dépôt privé partagé avec l'enseignant est accepté).
