# Bandeau « Chiffres clés » – Insee

Démo en ligne : https://composantsiteinsee.netlify.app/

> Prototype pédagogique non officiel (BUT MMI, ressource R3.12). Aucune donnée interne : uniquement des chiffres publics.
> Les valeurs des tableaux d'évolution sont **des valeurs de démonstration**, à remplacer par les séries publiées sur insee.fr.

## Contexte
- **Entreprise** : Insee, établissement public (alternance BUT MMI).
- **Outil** : [à compléter : CMS ou outil utilisé pour le site]
- **Besoin identifié** : le bandeau des 4 chiffres clés de la page d'accueil (population, inflation, chômage, croissance) est la vitrine de l'institut, mais :
  1. les chiffres n'affichent **ni période ni source** ;
  2. les unités en exposant (« 69,08ᴹ ») sont **ambiguës pour les lecteurs d'écran** ;
  3. sur mobile, le bandeau devient un **carrousel qui cache 2 chiffres sur 4**.

## Contraintes
- **RGAA obligatoire** (secteur public).
- Pas de logo ni de police Marianne / DSFR (réservés aux sites officiels) : charte neutre inspirée des couleurs du site.
- HTML / CSS / JS natifs, sans framework ni bibliothèque.

## Ce que j'ai fait
- **Intégration mobile first** : grille CSS 2 × 2 compacte en mobile (le bandeau tient dans un tiers d'écran) → 4 colonnes (≥ 64em). Les 4 chiffres sont toujours visibles, plus de carrousel. Une carte dépliée prend toute la largeur (`:has()`).
- **Page d'exemple** : le composant est présenté dans une page d'accueil fictive (en-tête, recherche, navigation, publications, pied de page) pour juger de son encombrement réel.
- **Sémantique** : liste `<ul>` de 4 cartes, un titre `<h3>` par indicateur, vrais tableaux `<table>` avec `<caption>` et `<th scope>`.
- **Interaction JS** : bouton « Détails » qui déplie la source et un tableau des dernières périodes (`aria-expanded`, `aria-controls`, attribut `hidden`). Sans JS, les détails restent visibles (amélioration progressive).
- **Accessibilité** : unités en toutes lettres, tendance indiquée par le signe + / − et pas seulement par la couleur ou l'icône, focus clavier visible, cibles de 44 px, `prefers-reduced-motion`, intitulés de boutons distincts pour les lecteurs d'écran.
- **Variables CSS** pour toute la charte.

## Avant / après
| | Avant (insee.fr, accueil) | Après (composant seul) |
|---|---|---|
| Lighthouse Performance (mobile) | 26 | 100 |
| Lighthouse Accessibilité | 85 | 100 |
| Lighthouse Bonnes pratiques | 85 | 100 |
| Lighthouse SEO | 100 | 100 |

Mesure « après » : 1er décembre 2026, mobile, en local (CLS : 0).

⚠️ La mesure « avant » porte sur toute la page d'accueil, et Lighthouse signalait que des extensions Chrome faussaient la performance : refaire les deux mesures en **navigation privée** pour une comparaison honnête.

Captures : `img/avant-accueil-insee.png`, `img/avant-lighthouse.png`, `img/avant-mobile-carrousel.png`, `img/apres-mobile.png`, `img/apres-mobile-ouvert.png`, `img/apres-desktop.png`.

## Comment l'intégrer
1. Copier le bloc `<section class="bandeau">` de `index.html`.
2. Ajouter `css/style.css` (la partie 7 ne sert qu'à la page d'exemple) et `js/main.js` avec `defer`.
3. Adapter la charte dans les variables `:root` (`--couleur-bandeau`, `--couleur-accent`…).
4. Pour ajouter un indicateur : copier un `<li class="chiffre">`, donner un `id` **unique** au bloc `.chiffre__details`. Le JS crée le bouton automatiquement.
5. Variantes : `chiffre--hausse` / `chiffre--baisse` ajoutent une flèche décorative.

Aucune dépendance.

## Compétences mobilisées
HTML sémantique, CSS responsive (Grid, Flexbox, variables), JavaScript DOM, accessibilité (RGAA / WCAG), Git.

## Pistes d'amélioration
- Charger les valeurs depuis l'API publique de l'Insee (données ouvertes) au lieu de les écrire en dur.
- Ajouter un mini-graphique SVG accessible à côté de chaque tableau.
- Ajouter des pictogrammes SVG décoratifs (`aria-hidden="true"`).
