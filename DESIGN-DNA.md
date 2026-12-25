# Dar Jellaba (دار الجلابة) — Design DNA

Système visuel de la vitrine **Web Lik**. Refonte du 25 décembre 2026 : palette papier chaud / encre / laiton discret, deux paires typographiques (arabe et français), mouvement sobre. Ce fichier décrit l'état actuel du site ; toute retouche doit s'y conformer.

---

## 1. Principes directeurs

1. **Photo d'abord** : le hero est une photo pleine largeur sous un voile sombre. Aucun WebGL, aucun canvas, aucun modèle 3D.
2. **Arche signature** : `border-radius: 999px 999px 8px 8px` sur les photos produits, la scène Matière, les étapes et la finale. Un filet fin, pas de cadre doré.
3. **Calme et cher** : papier chaud, encre, un seul accent laiton par petites doses. Pas de dégradés, pas de lueurs, pas d'ombres colorées, pas de badges.
4. **Faits avant adjectifs** : tissu, ville, finition, prix, délais. Pas de superlatifs, pas d'exclamations, pas de tirets cadratins.
5. **Arabe d'abord** : `index.html` est en `lang="ar" dir="rtl"` ; l'arabe est en fusha naturelle, sans darija. Le français est complet et égal. Le bouton de langue est visible dans l'en-tête et dans le menu mobile.

---

## 2. Palette (`src/tokens.css`)

| Token | Valeur | Rôle |
| --- | --- | --- |
| `--bg-canvas` | `#f4efe6` | Papier chaud (fond principal) |
| `--bg-surface` | `#ebe4d7` | Bandeaux, étapes paires, zones secondaires |
| `--bg-elevated` | `#faf7f1` | Tiroir sélection, panneau produit |
| `--ink-primary` | `#1f1b16` | Titres et texte principal |
| `--ink-secondary` | `#3a342c` | Descriptions |
| `--ink-soft` | `#5c5448` | Texte secondaire |
| `--ink-muted` | `#675e50` | Métadonnées |
| `--accent` | `#866539` | Laiton discret (filets, filtres, marqueurs) |
| `--accent-deep` | `#6a4f27` | Accent texte sur papier, liens |
| `--accent-soft` | `#b49a6d` | Accent décoratif rare |
| `--night` / `--bg-ink` | `#1c1814` | Hero, Matière, Commande |
| `--night-soft` / `--bg-ink-soft` | `#231f1a` | Étapes paires, Finale |
| `--on-dark` | `#f2ecdf` | Texte sur fond sombre |
| `--on-dark-soft` | `#c8bca8` | Texte secondaire sur fond sombre |
| `--on-dark-muted` | `#a39784` | Métadonnées sur fond sombre |
| `--accent-dark` | `#c2a06a` | Accent sur fond sombre |
| Pied de page | `#17130f` | Bloc crédit Web Lik |
| `--line` / `--line-strong` / `--line-dark` | `rgba(31,27,22,.14)` / `.3` / `rgba(242,236,223,.16)` | Filets |

Règles :
- Un seul accent : le laiton. Les boutons principaux sont papier ou encre, jamais remplis d'or.
- Les seules couleurs hors jetons sont les **pastilles de couleur produit** dans `src/data.js` (9 valeurs, voir §4).
- Le seul dégradé du site est le voile linéaire sous le texte du hero (`rgba(28,24,20,…)`).
- Contrastes vérifiés (WCAG) : encre principale sur papier 14,95:1 ; secondaire 10,74:1 ; doux 6,51:1 ; atténué 5,57:1 ; accent profond 6,64:1 ; texte clair sur nuit 14,99:1 ; doux sur nuit 9,42:1 ; atténué sur nuit 6,15:1. Tout le texte courant dépasse 4,5:1.

---

## 3. Typographie (`src/tokens.css`, polices chargées dans `src/main.js`)

| Langue | Titres (`--font-display`) | Texte et interface (`--font-sans`) |
| --- | --- | --- |
| Arabe (`html[lang='ar']`) | **Amiri** 400 / 700 (sous-ensemble arabe) | **Alexandria** 400–700 (sous-ensemble arabe) |
| Français | **Bodoni Moda** 400–600 + italique | **Manrope** 400–700 (sous-ensemble latin) |

- Syne est supprimé. `--font-grotesk` pointe sur `--font-sans`.
- Échelle : `--text-hero` (AR `clamp(2.4rem, 5vw, 4.4rem)`, FR `clamp(2.5rem, 5.4vw, 4.8rem)`), `--text-h2`, `--text-h3`, `--text-body` (1rem), `--text-small` (.875rem), `--text-label` (.8125rem). Pas d'autres tailles dans les composants.
- Arabe : `letter-spacing: 0 !important`, pas de capitales, interlignes 1,45 (titres) / 1,55 (cartes) / 1,95 (texte), titres en em non italiques, Amiri 700.
- Le texte du hero et des scènes sombres reste en `--on-dark*`, jamais en dessous de 4,5:1.

---

## 4. Catalogue et couleurs produits

- **4 pièces** au catalogue, chacune avec des **couleurs réelles** (photo réelle par couleur, aucun recoloriage) :
  - `djellaba-femme` — 4 couleurs : Bleu Majorelle `#1E4E8C` (690 DH), Terre cuite `#C45A38` (540 DH), Ivoire nacre `#EFE7DA` (790 DH), Vert olive `#6F7A5B` (620 DH).
  - `djellaba-homme` — 3 couleurs : Bois de cèdre `#6E4730` (850 DH), Indigo nuit `#1B355B` (490 DH), Sable chaud `#D8C4A3` (420 DH).
  - `caftan-safran` — Or safran `#C8963E` (1190 DH).
  - `babouche-fassi` — Cognac cèdre `#9A5A32` (350 DH).
- Chaque variante porte : `name` {fr, ar}, `hex`, `image` (photo réelle), `price`, `fabric`, `shortDesc`.
- Changer une pastille — dans la carte **ou** dans le panneau produit — change la photo, le nom de la couleur, la description, le prix et l'image/le prix/la couleur envoyés dans le message WhatsApp.
- Filtres : Tout (4), Femme (1), Homme (1), Caftan & babouches (2).

---

## 5. Structure de la page

1. **En-tête** — barre papier, logo `logo.svg`, liens de navigation, bouton de langue, sélection, menu mobile (< 960 px). Le menu mobile contient aussi le bouton de langue.
2. **Hero** — photo pleine largeur, voile sombre, 3 diapositives, contrôles manuels, pastille produit. Aucune lecture automatique.
3. **Ruban** — faits de la boutique, sur une seule langue, sans défilement.
4. **Collection** — 4 cartes en arche, filtres, rail horizontal épinglé (≥ 768 px).
5. **Matière** — scène sombre épinglée, photo en arche, 4 repères, mots qui changent au scroll.
6. **Planche** — sur papier : sur-titre, titre, texte, bouton « Voir le dessin à l’encre » ; photo et dessin à l’encre sous le pointeur. Pas de bouton « Rejouer ».
7. **Atelier** — paysage à l’encre tracé une seule fois à l’entrée (sans bouton rejouer), puis 3 étapes alternées (texte + photo en arche + chiffres clés).
8. **Matières** — titre court révélé mot par mot + 3 faits simples : lin, coton, laine (une phrase concrète chacun).
9. **Commande** — 3 lignes numérotées + bouton WhatsApp.
10. **Finale** — arche, titre, bouton, crédit « موقع تجريبي / Site de démonstration » avec le petit logo Web Lik.
11. **Panneau produit** — photo, nom, prix, description, pastilles de couleur, tailles S–XL, ajout à la sélection ; fermeture par bouton ou Échap.
12. **Tiroir sélection** — lignes produit, quantité +/−, retrait, total, champs nom/ville, bouton WhatsApp. Le lien WhatsApp reprend le message de commande complet.

---

## 6. Mouvement — règles

**Autorisé**
- Révélations au scroll (`setupReveals`), titres découpés en lignes, compteurs, titre Matières mot par mot.
- Épinglage du rail Collection et de la scène Matière (≥ 768 px).
- Dessin à l’encre de la Planche (sous le pointeur / au bouton / au toucher) et paysage de l’Atelier tracé une fois à l’entrée.
- Diaporama du hero **manuel uniquement** (points, flèches, clavier, balayage).
- Transitions d’interface courtes : `--dur-fast` 180 ms, `--dur-med` 360 ms, `--dur-slow` 650 ms, `--ease-silk`, `--ease-crisp`.

**Interdit**
- Toute animation qui démarre seule : lecture auto du hero, défilement du ruban, traînées fantômes, pastille qui pulse, flèche de scroll animée, rebond du bouton WhatsApp.
- Effets 3D, canvas, WebGL, parallaxe, inclinaison des cartes, aimant sur les CTA, animation « vol » de la photo vers le bouton.
- Dégradés décoratifs, halos, ombres colorées, filtres de flou (`backdrop-filter`), badges, étoiles, cadres et filets dorés répétés.

**Mouvement réduit** : sous `prefers-reduced-motion: reduce`, aucune épingle, aucune révélation masquée, bascule instantanée du slider, dessins montrés terminés. Sans JavaScript, tout le contenu reste visible (les états masqués n’existent qu’avec `.has-motion`).

---

## 7. Vérification de référence

- Build : `npm run build` (Vite), sortie dans `dist/`.
- Test de clic réel (Chrome headless, CDP) : `C:/Users/ASUS/AppData/Local/Temp/dj-test.mjs` — 20 étapes, arabe et français, 1440×900 et 390×844 : panneau produit (ouverture, contenu, bouton, Échap), pastille de couleur (photo + message WhatsApp), tiroir/menu + changement de langue (`lang` et `dir`), filtres, panier (quantité, retrait, texte WhatsApp). Captures dans `C:/Users/ASUS/AppData/Local/Temp/dj-clicks/`.
