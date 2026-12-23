# Dar Jellaba (دار الجلابة) — Modèle Vitrine Web Lik

Premier template de démonstration du portfolio de l'agence **Web Lik**.
Stack : **Vite · Vanilla JS · GSAP** (site statique prêt à déployer). Aucun WebGL, aucun canvas, aucune dépendance 3D.

## Lancer en local

```bash
npm install
npm run dev
```

Pour générer la version de production dans `dist/` :

```bash
npm run build
npm run preview
```

## Modifier les produits, prix et coordonnées

Tout se trouve dans un seul fichier commenté en français : **`src/data.js`**.
- `BRAND` : nom, numéro WhatsApp (`+212 6XX XXXXXX` en démo), email, adresse, réseaux sociaux.
- `HERO_SLIDES` : 3 pièces phares du hero (produit lié, sur-titre, titre 2 lignes, sous-ligne).
- `PRODUCTS` : nom, `shortDesc` (une ligne tissu/finition), `goodFor` (où et quand porter la pièce), `longDesc`, prix en `DH`, variantes couleur, photo (`public/images/...`).
- `MATIERE` : scène sombre épinglée (photo, mots du titre, 4 repères).
- `PLATE` : section « Planche » (titre, texte, bouton, légendes, 4 lignes de fiche). Le dessin à l'encre lui-même est dans `src/inkArt.js` (SVG calé sur `images/djellaba-majorelle.jpg`).
- `INK_INTRO` : ouverture de l'atelier (sur-titre, titre, bouton « Rejouer le dessin », légende).
- `STEPS` : 3 étapes de l'atelier (numéro, texte, photo en arche, 2 chiffres clés).
- `TAGLINE` : phrase révélée mot par mot + 3 usages.
- `ORDER_STEPS`, `REVIEWS` : lignes de commande et avis clients.

Règles de copie : phrases courtes, un fait concret par ligne, pas d'exclamations, pas de tirets cadratins, pas de formules creuses.

## Système de design

Voir **`DESIGN-DNA.md`** et **`src/tokens.css`** : crème `#f2ece3`, encre `#1b1814`, terre cuite dorée `#a47c3c`, scènes sombres `#121110` / `#1c1a18` avec accent `#d6b47c`. Typographies *Bodoni Moda* (titres), *Syne* (labels), *Manrope* (texte) et *Amiri* (arabe).

## Logos fournis

- `public/logo.svg` — logo foncé
- `public/logo-light.svg` — logo clair (navigation sombre, footer)
- `public/favicon.svg` — icône

## Animations (mouvement)

- `src/heroSlider.js` : diaporama plein écran (3 photos), glissement horizontal, traînées fantômes derrière le titre et la pastille produit, lecture auto toutes les 4,5 s seulement quand le hero est visible, points, flèches du clavier, balayage tactile.
- `src/scroll.js` : rail « Collection » horizontal épinglé et scène « Matière » épinglée (≥ 768 px), titres découpés en lignes montantes, wipes `clip-path` échelonnés de 70 ms, parallaxe douce, tagline révélée mot par mot, inclinaison des cartes au pointeur, aimant sur les CTA, compteurs.
- `src/fly.js` : le bouton « Commander » d'une carte fait voler la photo du produit jusqu'au bouton WhatsApp flottant (courbe de Bézier), qui rebondit ; le bouton ouvre WhatsApp avec la sélection en cours.
- `src/ink.js` + `src/inkArt.js` : deux moments à l'encre, 100 % SVG 2D. **Planche** (`#planche`) : la planche d'atelier (arche, silhouette, sfifa, aakad, broderie) est posée sur la photo Majorelle avec le même cadrage ; elle n'apparaît que dans une zone au bord feutré (masque `<mask>` + gradient radial + `feTurbulence`/`feDisplacementMap`) qui suit le pointeur. Toucher sur mobile = basculer photo/planche ; bouton clavier `aria-pressed` pour la planche entière. **Paysage de l'atelier** (`#inkStage`) : arche, toits de la médina, minaret et Atlas tracés trait par trait (`pathLength="1"` + `stroke-dashoffset`) à l'entrée à l'écran, puis les lavis de pigments se posent derrière les traits ; bouton « Rejouer le dessin ».

Sous `prefers-reduced-motion: reduce` : aucune épingle, aucune traînée, aucun vol, la planche à l'encre est affichée finie au repos, le paysage de l'atelier est terminé sans tracé ni bouton rejouer. Le site ne dépend d'aucune API WebGL : il s'affiche à l'identique avec WebGL désactivé.

## Compétences design (non versionnées)

Le dossier `.agents/skills/` (dans `.gitignore`) contient les skills utilisés pour la refonte : `unslop`, `impeccable` et les skills `mengto/skills` (no-ai-design-slop, audit-ai-design-slop, design-first-ui-prompting, gsap-scrolltrigger-storytelling, animation-on-scroll, scroll-scrubbed-word-reveal, cinematic-scroll-storytelling, editorial-portfolio-chapters, image-first-grid-layout, build-awwwards-quality-sites, clean-minimal-beige-light-mode, reveal-ink-on-hover, animate-ink-landscapes, image-to-code).

Les planches de référence de la page (hero, planche produit, atelier, tagline, commande, finale) et les dessins sources sont dans `.agents/refs/` (`board.html`, `landscape.svg`, `proof.svg`), également non versionné.
