# Dar Jellaba (دار الجلابة) — Design DNA

Système visuel du modèle vitrine **Web Lik**. Refonte du 22 décembre 2026 : suppression complète du hero 3D, passage à une direction éditoriale crème, encre et terre cuite dorée, avec des arches comme signature.

---

## 1. Principes directeurs

1. **Photo d'abord** : le hero est une photo pleine largeur sous un voile sombre. Aucun WebGL, aucun canvas, aucun modèle 3D animé.
2. **Arche signature** : `border-radius: 999px 999px 16px 16px` sur les photos produits, la scène Matière, les étapes de l'atelier et la finale, toujours avec un filet or.
3. **Éditorial calme** : grands titres serif à fort contraste (Bodoni Moda), italique en accent, grotesk géométrique pour les labels (Syne), sans-serif lisible pour le texte (Manrope). Peu de cartes, des filets fins, beaucoup de vide.
4. **Faits avant adjectifs** : le texte est court et concret (tissu, ville, finition, prix, délais). Pas de superlatifs, pas d'exclamations, pas de tirets cadratins.

---

## 2. Palette (`src/tokens.css`)

| Token | Valeur | Rôle |
| --- | --- | --- |
| `--bg-canvas` | `#f2ece3` | Fond crème des scènes claires |
| `--bg-surface` | `#e9e1d3` | Avis, fonds de photos |
| `--bg-elevated` | `#f8f4ed` | Tiroir sélection |
| `--ink-primary` | `#1b1814` | Titres et texte principal |
| `--ink-secondary` | `#4c443a` | Descriptions |
| `--ink-soft` | `#685f54` | Texte secondaire |
| `--ink-muted` | `#857a6c` | Métadonnées |
| `--accent` | `#a47c3c` | Terre cuite dorée (filets, filtres) |
| `--accent-deep` | `#7d5a25` | Accent texte sur crème, boutons Commander |
| `--accent-dark` | `#d6b47c` | Accent sur fond sombre, boutons or |
| `--night` | `#121110` | Hero, Matière, Commande |
| `--night-soft` | `#1c1a18` | Étapes paires, Finale |
| `--on-dark` | `#f3eee6` | Texte sur fond sombre |
| `--on-dark-soft` | `#bdb2a2` | Texte secondaire sur fond sombre |
| `--line` / `--line-dark` | `rgba(27,24,20,.12)` / `rgba(243,238,230,.14)` | Filets |

Un seul accent : l'or. Le bouton WhatsApp est or (icône WhatsApp conservée), il n'y a plus de vert.

---

## 3. Typographie

- **Titres** : `Bodoni Moda` (400 à 700, italique) — `--font-display`.
- **Labels, boutons, navigation, chiffres méta** : `Syne` (500 à 700) — `--font-grotesk`.
- **Corps de texte** : `Manrope` (400 à 700) — `--font-sans`.
- **Arabe** : `Amiri` — `--font-ar`.

Échelle :
- `--text-hero` : `clamp(3rem, 7.6vw, 7.4rem)`, line-height `0.96`
- `--text-h2` : `clamp(2.3rem, 5vw, 4.9rem)`, line-height `1.02`
- `--text-h3` : `clamp(1.6rem, 2.6vw, 2.35rem)`
- `--text-label` : `0.72rem`, Syne 600, tracking `0.22em`, capitales (eyebrows uniquement)

---

## 4. Structure de la page

1. **Hero** — photo plein écran (3 diapositives), voile sombre, titre sur deux lignes (deuxième ligne en or italique), une sous-ligne, 2 boutons, 3 pastilles de faits, contrôles + pastille produit en bas.
2. **Ruban** — faits de la boutique sur bande or.
3. **Collection** — 9 cartes en arche (3:4), filtre par catégorie, rail horizontal épinglé dès 768 px.
4. **Matière** — scène sombre épinglée : photo en arche, 4 repères, titre à deux tons qui change.
5. **Planche** — sur crème : sur-titre « Planche 01 · La pièce », titre (deuxième ligne or italique), texte, bouton « Voir le dessin à l’encre », fiche en 4 lignes ; à droite la photo Majorelle en 4:5, légende sur filet et mention « 42 h de travail en moyenne ». Le dessin à l’encre (planche d’atelier calée sur la photo) se révèle sous le pointeur dans une zone feutrée, ou en entier au bouton / toucher.
6. **Atelier** — ouverture plein cadre sur papier : paysage à l’encre (arche marocaine, toits de la médina, minaret, Atlas) tracé à l’entrée puis lavé de pigments, titre « De la matière / à la pièce finie » dans le ciel à gauche, bouton « Rejouer le dessin » et légende en bas ; puis 3 étapes 01/02/03 en écrans sombres alternés (grand numéro, texte court, photo en arche, 2 chiffres clés).
7. **Tagline** — phrase révélée mot par mot au scroll + 3 usages (bureau, vendredi, fêtes).
8. **Avis** — 3 retours clients sur filets.
9. **Commande** — 3 lignes numérotées + un bouton WhatsApp or.
10. **Finale** — arche, titre, bouton or, mention démo.

---

## 5. Mouvement

- `src/heroSlider.js` : glissement horizontal, traînées fantômes derrière le titre et la pastille, lecture auto 4,5 s (hero visible seulement), points, flèches clavier, balayage tactile, fondu des photos de fond.
- `src/scroll.js` : titres découpés en lignes montantes, wipes `clip-path` (70 ms d'échelonnement), parallaxe douce, tagline révélée mot par mot, compteurs, inclinaison des cartes, aimant sur les CTA, rail et scène Matière épinglés (≥ 768 px).
- `src/fly.js` : la photo produit vole en courbe jusqu'au bouton WhatsApp flottant, qui rebondit.
- `src/ink.js` : planche sous la photo (masque SVG feutré qui suit le pointeur, toucher = basculer, bouton clavier, planche finie au repos en mouvement réduit) et paysage de l'atelier (tracé des traits puis lavis de pigments, déclenché par IntersectionObserver, bouton rejouer, terminé en mouvement réduit).
- Sous `prefers-reduced-motion: reduce` : aucune épingle, aucun mot masqué, aucune lecture auto, bascule instantanée. Sans JavaScript : tout le contenu est visible (les états masqués ne s'appliquent qu'avec `.has-motion`).
