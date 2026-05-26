# PROJECTMAP — Reno Mécanique Auto

> **Fichier d'architecture technique interne**
> Destiné aux développeurs maintenant ou faisant évoluer le projet.

---

## Status du projet

| Élément | Statut |
|---|---|
| **Version** | 1.0.0 |
| **Cycle de vie** | Production ready |
| **Dernière mise à jour** | Mai 2025 |
| **Type** | One-page statique vitrine |
| **Cible** | Pièces détachées auto — Toulon (FR) |
| **Dépendances** | 0 (build) / 3 (CDN : Google Fonts, Font Awesome, Google Maps) |
| **Prêt déploiement** | ✅ Oui — 3 fichiers statiques |

---

## Architecture overview

### Principe

Le projet suit une architecture **monolithique statique** — aucune couche serveur, aucun build. Chaque fichier a une responsabilité unique et bien délimitée. Les interactions entre fichiers se font uniquement via le DOM et les sélecteurs CSS/JS.

### Diagramme de dépendances

```
index.html
├── Google Fonts (Bebas Neue + Inter)   → CDN externe
├── Font Awesome 6                       → CDN externe
├── styles.css                           → Local (feuille unique)
├── script.js                            → Local (comportement)
└── Google Maps iframe                   → CDN externe (embed)
```

**Aucune dépendance entre les fichiers locaux** — le HTML charge les ressources, le CSS stylise, le JS anime. Pas de module bundler, pas de préprocesseur.

---

## Responsabilités des fichiers

### `index.html` — Structure et données

- Structure sémantique HTML5 complète (428 lignes)
- Balisage SEO complet : title, meta description, keywords, Open Graph, geo
- Données structurées JSON-LD (Schema.org `AutoPartsStore`)
- Hiérarchie de titres (h1 → h2 → h3)
- Navigation ARIA avec rôles et attributs d'accessibilité
- Intégration des 3 ressources externes (fonts, icons, maps)
- 10 sections : Nav → Hero → Benefits → Pieces → Promos → Marques → Why → Contact → Footer → Mobile CTA
- Bouton WhatsApp flottant avec lien `wa.me` pré-rempli
- Liens click-to-call avec schéma `tel:`

**Responsabilités métier** :
- Présenter l'identité de l'entreprise
- Convertir les visiteurs en appels / messages
- Montrer le catalogue et les promotions
- Rassurer avec les marques partenaires et les avantages

### `styles.css` — Présentation visuelle

- 1375 lignes de CSS pur
- 25 variables CSS dans `:root` (design system complet)
- Approche **mobile-first** avec 6 media queries (480, 768, 1024, 1200, 767 max, 380 max)
- 0 framework CSS — tout est artisanal
- 4 animations CSS : `heroRing`, `particleFloat`, `fadeInDown`, `fadeInUp`, `scrollBounce`, `marqueeScroll`
- Effets de glow, lift, border highlight sans JavaScript
- Filtre CSS sur iframe Google Maps pour intégration dark theme

**Poids estimé** : ~15 KB (non minifié)

### `script.js` — Comportement et interactions

- 134 lignes de JavaScript vanilla (ES6+)
- 0 bibliothèque externe
- 5 fonctionnalités :

| Fonctionnalité | Technique | Lignes |
|---|---|---|
| **Navbar scroll** | `classList.toggle` sur `scroll` | 6 |
| **Menu mobile** | Hamburger → overlay fullscreen avec `aria-expanded` | 12 |
| **Smooth scroll** | `scrollIntoView` avec offset navbar | 14 |
| **Reveal animations** | `IntersectionObserver` (threshold 0.1) | 12 |
| **Compteurs animés** | `requestAnimationFrame` + observer | 38 |
| **Pause marquee** | `animationPlayState` mouseenter/mouseleave | 12 |
| **Fermeture overlay** | Click outside sur `document` | 10 |
| **Console branding** | `console.log` stylisé | 1 |

---

## UI Section Breakdown

### 1. Navigation (`<nav class="navbar">`)

| Élément | Comportement |
|---|---|
| Logo | Lien vers `#hero`, icône FA `fa-car` + texte |
| Desktop links | `display: flex` (>= 768px) avec underline hover animé |
| Mobile hamburger | 3 spans → animation croix, overlay fullscreen |
| Overlay menu | `position: fixed`, background `rgba(10,10,10,0.98)` |

### 2. Hero (`<section id="hero">`)

| Élément | Technique |
|---|---|
| Arrière-plan | 2 radial gradients + linear gradient + grid pattern (`repeating-linear-gradient`) |
| Anneau décoratif | Pseudo-élément `::after` cercle rotatif (animation 15s) |
| Particules | 10 `<span>` position absolue avec `particleFloat` 8s |
| Badge | Border orange, `border-radius: 50px` |
| Titre h1 | `Bebas Neue`, dégradé `var(--color-accent)` → `var(--color-gold)` |
| Divider | Ligne dégradée de 80px centrée |
| CTA buttons | 3 styles : primary (orange), whatsapp (vert), outline (bordure) |
| Scroll indicator | Flèche avec `scrollBounce` — caché sur mobile |

### 3. Bénéfices (`<section id="benefits">`)

- 5 cartes en `grid`
- Mobile : 1 colonne → Tablet : 3 colonnes (dernière centrée) → Desktop : 5 colonnes
- Chaque carte : icône, titre `Bebas Neue`, description
- Hover : border glow, icône s'illumine, translateY(-4px)
- `::before` : barre dégradée en haut qui apparaît au survol

### 4. Pièces disponibles (`<section id="pieces">`)

- 9 catégories en grille : 2 colonnes mobile, 3 colonnes desktop
- Icônes Font Awesome :
  - Freinage : `fa-compact-disc`
  - Batteries : `fa-car-battery`
  - Suspensions : `fa-car`
  - Filtres : `fa-filter`
  - Échappement : `fa-smog`
  - Bougies : `fa-bolt`
  - Embrayage : `fa-cogs`
  - Distribution : `fa-gears`
  - Accessoires : `fa-wrench`
- Hover : scale(1.15) sur icône, border orange, box-shadow inset

### 5. Promotions (`<section id="promotions">`)

| Carte | Badge | Fond | Bordure |
|---|---|---|---|
| Offre Flash -60% | Dégradé orange `filter:drop-shadow` | `linear-gradient(135deg, #1a0f00 → #0d0d0d)` | `rgba(255, 107, 0, 0.3)` |
| Promo du mois -30% | Dégradé gold `filter:drop-shadow` | `linear-gradient(135deg, #0d0d0d → #0a0a0a)` | `rgba(255, 215, 0, 0.2)` |

Chaque carte contient un liste de produits + CTA vers téléphone.

### 6. Marques (`<section id="marques">`)

- Bandeau défilant avec `animation: marqueeScroll 30s linear infinite`
- `mask-image` gradient pour effet fondu aux bords
- 18 chips (9 marques × 2 pour boucle infinie) — `translateX(-50%)` au cycle complet
- Pause au survol : `animationPlayState = 'paused'`

### 7. Pourquoi nous (`<section id="pourquoi">`)

- Grille 2 colonnes sur desktop
- Colonne gauche : 5 items avec icônes
- Colonne droite : carte statistiques avec compteurs animés
  - 15 marques partenaires → `data-count="15"` + `+`
  - 24h livraison express → `data-count="24"` + `h`
  - 100% satisfaction → `data-count="100"` + `%`

### 8. Contact (`<section id="contact">`)

- Grille 2 colonnes desktop
- Gauche : 4 cartes (téléphone ×2, WhatsApp, horaires, localisation)
- Droite : iframe Google Maps avec filtre dark (`grayscale: 0.8` + `invert: 0.9`)

### 9. Footer (`<footer class="footer">`)

- Grille 4 colonnes desktop : Brand + Navigation + Contact + Horaires
- Logo avec icône FA `fa-car`
- Liens sociaux (téléphone, WhatsApp, email)
- Barre de copyright avec mots-clés SEO

### 10. Mobile CTA (`<div class="mobile-cta">`)

- Fixe en bas de l'écran
- 3 boutons : Appeler (`tel:`), WhatsApp (`wa.me`), Pièce (`#contact`)
- Caché sur desktop (`display: none` à 768px+)

### 11. WhatsApp Float (`<a class="whatsapp-float">`)

- Position fixe, rond, fond vert WhatsApp
- `bottom: 80px` sur mobile (au-dessus du mobile-cta), `bottom: 30px` sur desktop
- Scale 1.1 au hover

---

## CSS Structure

### Organisation (top-down)

```
1.  :root — Design tokens (25 variables)
2.  Reset — *, body, éléments de base
3.  Layout — .container, .section
4.  Typographie — .section-header, .section-title, .section-suptitle
5.  Composants — .btn (primary, whatsapp, outline, sm)
6.  Animations — .reveal / .revealed
7.  Navigation — .navbar, .nav-logo, .nav-links, .hamburger
8.  Hero — .hero, .hero-bg, .hero-particles, .hero-content
9.  Benefits — .benefits, .benefit-card
10. Pieces — .pieces, .piece-card
11. Promotions — .promotions, .promo-card, .promo-badge
12. Marques — .marques, .marques-track, .marque-chip
13. Why — .why, .why-list, .why-stats-card
14. Contact — .contact, .contact-card, .contact-map
15. Footer — .footer, .footer-grid, .footer-bottom
16. Mobile CTA — .mobile-cta, .mobile-cta-btn
17. WhatsApp Float — .whatsapp-float
18. Media Queries — 480, 768, 1024, 1200, 767 max, 380 max
```

### Conventions de nommage

- **BEM-like** sans les modifiers complexes : `.benefit-card`, `.benefit-icon`
- **Préfixes** : `nav-`, `hero-`, `piece-`, `promo-`, `marque-`, `why-`, `contact-`, `footer-`, `mobile-`
- **Utils** : `.btn`, `.btn-sm`, `.reveal`
- **État** : `.active` (hamburger, nav-links), `.scrolled` (navbar), `.revealed` (reveal)
- **Section** : l'ID correspond au nom de section (`#pieces`, `#promotions`, `#marques`)

### Design tokens

```css
:root {
    /* Backgrounds */
    --color-bg: #0a0a0a;
    --color-bg-alt: #0d0d0d;
    --color-surface: #141414;

    /* Accents */
    --color-accent: #ff6b00;
    --color-accent-glow: rgba(255, 107, 0, 0.25);
    --color-gold: #ffd700;
    --color-whatsapp: #25D366;

    /* Text */
    --color-text: #f0f0f0;
    --color-text-secondary: #999;

    /* Typography */
    --font-heading: 'Bebas Neue', cursive;
    --font-body: 'Inter', sans-serif;

    /* Spacing */
    --max-width: 1200px;
    --nav-height: 70px;
    --section-padding: 100px 0;
}
```

---

## JavaScript Architecture

### Patterns utilisés

- **IIFE** (Immediately Invoked Function Expression) — encapsulation complète, pas de fuite dans le scope global
- **`'use strict'`** — sécurité et meilleures pratiques
- **`querySelector` / `querySelectorAll`** — pas de dépendance à jQuery
- **`classList.toggle`** — gestion des états CSS
- **`IntersectionObserver`** — révélations au scroll sans coût au chargement
- **`requestAnimationFrame`** — compteurs fluides (vs `setInterval`)

### Gestion des événements

| Événement | Cible | Effet |
|---|---|---|
| `scroll` passif | `window` | Navbar scrolled state |
| `click` | `.hamburger` | Mobile menu toggle |
| `click` | `a[href^="#"]` | Smooth scroll anchor |
| `click` | `document` | Fermeture overlay au clic extérieur |
| `mouseenter` | `.marque-chip` | Pause marquee |
| `mouseleave` | `.marque-chip` | Reprise marquee |

### IntersectionObserver config

```js
{
    threshold: 0.1,        // Se déclenche à 10% de visibilité
    rootMargin: '0px 0px -40px 0px'  // Déclenché 40px avant l'entrée
}
```

### Compteurs animés

```js
duration: 1500ms     // Durée totale de l'animation
step: target / 60    // Pas d'incrémentation (~60 fps)
```

---

## Stratégie Responsive

### Breakpoints et logique

```css
/* Mobile first — styles de base pour < 480px */
/* /!\ PAS DE `max-width` pour les styles principaux */

@media (min-width: 480px)  { /* Petits adjustments mobiles larges */ }
@media (min-width: 768px)  { /* Tablettes + desktop début */ }
@media (min-width: 1024px) { /* Desktop confortable */ }
@media (min-width: 1200px) { /* Grands écrans */ }

/* Surcharges spécifiques mobile uniquement */
@media (max-width: 767px) { /* Cacher hero scroll, ajuster maps */ }
@media (max-width: 380px) { /* Petits écrans extrêmes */ }
```

### Éléments masqués par breakpoint

| Élément | Mobile | Desktop |
|---|---|---|
| Hamburger menu | ✅ Visible | ❌ Caché (768px+) |
| Desktop nav links | ❌ Caché | ✅ Visible |
| Mobile CTA bar | ✅ Visible | ❌ Caché |
| Hero scroll indicator | ❌ Caché | ✅ Visible |

### Grids

| Section | Mobile | 480px+ | 768px+ | 1024px+ |
|---|---|---|---|---|
| Benefits | 1 col | 1 col | 3 cols | 5 cols |
| Pieces | 2 cols | 3 cols | 3 cols | 3 cols |
| Promotions | 1 col | 1 col | 2 cols | 2 cols |
| Why | 1 col | 1 col | 2 cols | 2 cols |
| Contact | 1 col | 1 col | 2 cols | 2 cols |
| Footer | 1 col | 1 col | 4 cols | 4 cols |

---

## SEO Implementation

### Éléments on-page

```html
<!-- Meta essentiels -->
<title>Reno Mécanique Auto – Pièces Auto Toulon ...</title>
<meta name="description" content="... pièces détachées auto toutes marques ...">
<meta name="keywords" content="pièces auto Toulon, pièces détachées Toulon ...">

<!-- Open Graph -->
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:locale" content="fr_FR">

<!-- Geo -->
<meta name="geo.region" content="FR-PAC">
<meta name="geo.placename" content="Toulon">

<!-- Données structurées -->
<script type="application/ld+json">
{
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    "name": "Reno Mécanique Auto",
    "telephone": "+33443638709",
    "areaServed": "Toulon"
}
</script>
```

### Mots-clés ciblés

- `pièces auto Toulon`
- `pièces détachées Toulon`
- `pièces de rechange auto Toulon`
- `Reno Mécanique Auto`

Ces mots-clés apparaissent dans le title, la meta description, les keywords, le footer, et le JSON-LD.

---

## Déploiement

### Prérequis infrastructure

- Serveur HTTP static (Apache, Nginx, Vercel, Netlify, GitHub Pages)
- Pas de PHP, Node.js, ou base de données nécessaire
- Pas de HTTPS à configurer (pris en charge par les plateformes modernes)

### Checklist pré-déploiement

- [ ] Vérifier les liens `tel:` (format `04XXXXXXXX`)
- [ ] Vérifier les liens WhatsApp (`wa.me/33624285425`)
- [ ] Tester le responsive (mobile, tablet, desktop)
- [ ] Valider le HTML (W3C Validator)
- [ ] Vérifier le JSON-LD (Google Rich Results Test)
- [ ] Tester les performances (Lighthouse)
- [ ] Mettre à jour l'année de copyright
- [ ] Remplacer l'email placeholder `contact@renomecaniqueauto.fr`
- [ ] Ajouter le nom de domaine réel dans le canonical

---

## Évolution et scalabilité

### Architecture actuelle

```
3 fichiers statiques → 0 serveur → charge instantanée
```

### Évolutions possibles

#### Faible effort (1-2 jours)

- **Formulaire de contact** : ajouter Formspree / Netlify Forms / SheetDB
- **Analytics** : ajouter Google Analytics 4 ou Plausible (script externe)
- **Polices auto-hébergées** : remplacer Google Fonts CDN par fichiers locaux

#### Effort moyen (1 semaine)

- **Catalogue dynamique** : données JSON chargées via fetch → génération des cartes en JS
- **Page "À propos"** : ajouter une page secondaire avec historique + équipe
- **Blog auto** : articles SEO avec categories et tags

#### Effort important (2+ semaines)

- **Backend Node.js / PHP** : système de gestion de stock, devis en ligne
- **PWA** : Service Worker + manifest.json + offline mode
- **Multilingue** : i18n avec fichiers JSON de traduction
- **CMS headless** : Strapi / Sanity pour éditer le contenu sans toucher au code

---

## Technical Debt

### État actuel : faible

| Dette | Priorité | Description |
|---|---|---|
| `step` inutilisé dans counter animation | 🟢 Basse | Variable `step` déclarée mais pas utilisée (ligne 81 script.js) |
| Pas de minification | 🟢 Basse | Les fichiers ne sont pas minifiés (développement) |
| Pas de cache busting | 🟡 Moyenne | Ajouter `?v=1.0.0` aux fichiers CSS/JS en prod |
| Google Fonts dépendant du CDN | 🟡 Moyenne | Dépendance externe (peut ralentir si CDN down) |

### Bonnes pratiques respectées

- ✅ Pas de `!important` dans le CSS
- ✅ Pas de requêtes HTTP bloquantes dans le `head`
- ✅ `loading="lazy"` sur l'iframe Google Maps
- ✅ `target="_blank"` avec `rel="noopener"`
- ✅ Attributs ARIA sur la navigation
- ✅ `passive: true` sur l'event listener scroll
- ✅ Pas de JavaScript dans le HTML (sauf JSON-LD)
- ✅ Approche mobile-first

---

## Asset Strategy

### Actuel

| Type | Source | Format | Poids |
|---|---|---|---|
| Icônes | Font Awesome 6 CDN | SVG (via FA) | ~50 KB (cacheable) |
| Polices | Google Fonts CDN | woff2 | ~30 KB (cacheable) |
| Carte | Google Maps iframe | HTML embed | Chargé lazy |
| Visuels | CSS gradients + shapes | — | 0 KB |

### Recommandé pour V2

- Remplacer les icônes FA par un sprite SVG inline (poids réduit, pas de dépendance)
- Auto-héberger les polices (suppression de la dépendance Google)
- Ajouter un favicon `.ico` + `.svg`
- Ajouter une image `og-image.jpg` de 1200×630px pour le partage social

---

## Naming Conventions

### CSS

- **Sélecteurs** : `kebab-case` (`.benefit-card`, `.hero-title`, `.contact-phone`)
- **Variables** : `--kebab-case` (`--color-accent`, `--font-heading`)
- **État** : classes `.active`, `.scrolled`, `.revealed`, `.visible`

### HTML

- **IDs** : mots simples en minuscule (`#hero`, `#pieces`, `#contact`)
- **Classes** : `kebab-case`, préfixées par section (`nav-`, `hero-`, `piece-`)
- **Attributs** : `aria-label`, `role`, `rel` en minuscule

### JavaScript

- **Fonctions** : `camelCase` (`onScroll`, `animateCounters`)
- **Variables** : `camelCase` (`navLinks`, `revealObserver`)
- **Constantes** : `camelCase` (pas de UPPER_SNAKE — petit projet)

---

## Performance Notes

### Lighthouse estimé

| Métrique | Estimation |
|---|---|
| Performance | 95–100 |
| Accessibility | 85–90 (ajouter labels si manquants) |
| SEO | 100 |
| Best Practices | 95 |

### Optimisations déjà faites

- `preconnect` pour Google Fonts
- `crossorigin` sur les ressources CDN
- `loading="lazy"` sur l'iframe
- Animations sur `transform` + `opacity` seulement
- Pas d'images (0 KB de poids image)
- CSS unique (1 requête)
- JS unique (1 requête)

### Points d'attention

- Google Fonts CDN ajoute ~30 KB et une requête bloquante (mitigé par `preconnect`)
- Font Awesome CDN ajoute ~50 KB (peut être remplacé par sprite SVG en V2)
- Google Maps iframe ajoute un poids variable (chargé en lazy, donc pas bloquant)

---

<div align="center">
  <sub>Documentation technique interne — Reno Mécanique Auto</sub>
  <br>
  <sub>Dernière révision : Mai 2025 · Mise à jour : voir <code>git log</code></sub>
</div>
