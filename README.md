# Reno Mécanique Auto — Site Vitrine

> **Pièces détachées automobile · Toulon · Pro & Particulier**

Site web one-page moderne et professionnel pour **Reno Mécanique Auto**, un fournisseur local de pièces détachées automobile basé à Toulon (Var, France). Le site a été conçu pour générer des conversions (appels téléphoniques, demandes WhatsApp, demandes de pièces) tout en reflétant une identité visuelle garage premium — dark, mécanique, performance.

---

## Table des matières

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Sections du site](#sections-du-site)
- [Système de design](#système-de-design)
- [SEO](#seo)
- [Responsive](#responsive)
- [Performance](#performance)
- [Structure du projet](#structure-du-projet)
- [Installation](#installation)
- [Développement local](#développement-local)
- [Déploiement](#déploiement)
- [Améliorations futures](#améliorations-futures)
- [Crédits](#crédits)

---

## Aperçu

Reno Mécanique Auto est une **landing page à fort taux de conversion** destinée à un garage / magasin de pièces détachées automobile à Toulon. Le site met en avant :

- Un catalogue de pièces disponibles
- Des offres promotionnelles (-60%, -30%)
- Les marques partenaires (Bosch, Brembo, Valeo…)
- Les coordonnées complètes avec click-to-call et WhatsApp
- Une identité visuelle garage sombre avec accents orange vif

**Objectif métier** : transformer chaque visiteur en appel entrant ou message WhatsApp.

---

## Fonctionnalités

- [x] Design **mobile-first** entièrement responsive
- [x] Thème **dark garage** avec accents orange vif et dorés
- [x] 3 boutons d'appel à l'action en hero (Appel, WhatsApp, Demande de pièce)
- [x] **Click-to-call** sur tous les numéros de téléphone
- [x] **Bouton WhatsApp flottant** avec message pré-rempli
- [x] **Barre CTA sticky** en bas sur mobile (Appel / WhatsApp / Pièce)
- [x] Animations au défilement (Intersection Observer)
- [x] Compteurs animés (stats : marques, livraison, satisfaction)
- [x] Bandeau marques en défilement infini (CSS marquee)
- [x] Menu hamburger mobile avec overlay plein écran
- [x] Navigation fixe avec effet de solidification au scroll
- [x] Effets de survol (glow, lift, bordure lumineuse)
- [x] **Carte Google Maps** intégrée (Toulon)
- [x] Balisage **JSON-LD** (AutoPartsStore Schema.org)
- [x] Métadonnées **Open Graph** complètes
- [x] Icônes Font Awesome 6 (gratuites)
- [x] Aucune image externe — 100% CSS gradients et icônes

---

## Stack technique

| Technologie | Utilisation |
|---|---|
| **HTML5** | Structure sémantique, balisage SEO, microdonnées |
| **CSS3** | Design system, animations, responsive (media queries) |
| **JavaScript (vanilla)** | Interactions, Intersection Observer, compteurs |
| **Google Fonts** | Bebas Neue (titres) + Inter (corps) |
| **Font Awesome 6** | Iconographie (gratuite) |
| **Google Maps iframe** | Carte de localisation Toulon |
| **JSON-LD** | Données structurées Schema.org |

Aucune dépendance lourde, aucun framework, aucun build tool. Le site est **prêt à l'emploi** en static.

---

## Sections du site

| # | Section | Contenu |
|---|---------|---------|
| 1 | **Hero** | Badge "Les seuls sur Toulon", titre dégradé, sous-titre, 3 CTA, particules animées, anneau rotatif |
| 2 | **Bénéfices** | 5 cartes : Qualité, Toutes marques, Pro & particulier, Pièces certifiées, Livraison rapide |
| 3 | **Pièces disponibles** | 9 catégories en grille : Freinage, Batteries, Suspensions, Filtres, Échappement, Bougies, Embrayage, Distribution, Accessoires |
| 4 | **Promotions** | 2 cartes highlight : -60% et -30% avec listes de produits et CTA |
| 5 | **Marques** | Bandeau défilant : Bosch, Brembo, Valeo, Continental, TRW, SNR, Dayco, Lucas, Moog |
| 6 | **Pourquoi nous** | 5 raisons (disponibilité, stock local, qualité, conseil, fiabilité) + carte statistiques animées |
| 7 | **Contact** | 4 cartes (téléphone 2 numéros, WhatsApp, horaires, localisation) + Google Maps |
| 8 | **Footer** | Logo, navigation, contact, horaires, copyright, SEO keywords |
| — | **Mobile CTA** | Barre sticky fixe en bas : Appeler, WhatsApp, Demander une pièce |
| — | **WhatsApp Float** | Bouton rond flottant avec animation scale au hover |

---

## Système de design

### Palette de couleurs

```css
--color-bg:             #0a0a0a       /* Fond principal très sombre */
--color-surface:        #141414       /* Cartes et conteneurs */
--color-accent:         #ff6b00       /* Orange vif (marqueur principal) */
--color-gold:           #ffd700       /* Doré (accent secondaire) */
--color-text:           #f0f0f0       /* Texte principal */
--color-text-secondary: #999          /* Texte secondaire */
--color-whatsapp:       #25D366       /* Brand WhatsApp */
```

### Typographie

- **Titres** : `Bebas Neue` — condensée, impactante, uppercase, look motorsport
- **Corps** : `Inter` — lisible, moderne, poids 400–800

### Effets visuels

- Glow orange sur les boutons et cartes au survol (`box-shadow` avec `rgba(255, 107, 0, 0.25)`)
- Dégradés sur les badges promotionnels et le titre du hero
- Border highlight animé sur les cartes bénéfices
- Particules flottantes dans le hero
- Anneau rotatif subtil en arrière-plan du hero
- Grille technique (overlay `repeating-linear-gradient`) sur le hero
- Cartes métalliques avec fond sombre et bordures fines
- Filtre dark mode sur l'iframe Google Maps (`grayscale` + `invert` + `hue-rotate`)

---

## SEO

- **Title** : `Reno Mécanique Auto – Pièces Auto Toulon | Pièces Détachées Toutes Marques`
- **Meta description** optimisée avec les mots-clés locaux
- **Keywords** : `pièces auto Toulon, pièces détachées Toulon, pièces de rechange auto Toulon, Reno Mécanique Auto`
- **Open Graph** : `og:title`, `og:description`, `og:type`, `og:locale`, `og:url`
- **JSON-LD** : Schema.org `AutoPartsStore` avec adresse, téléphone, zone desservie
- **Canonical** : `https://renomecaniqueauto.fr`
- **Balises geo** : `geo.region` (FR-PAC), `geo.placename` (Toulon)
- **Heading hiérarchique** : h1 unique → h2 de section → h3 de carte
- **Attributs ARIA** : `role="navigation"`, `role="menubar"`, `aria-label`, `aria-expanded`

---

## Responsive

| Breakpoint | Cible | Ajustements |
|---|---|---|
| **< 480px** | Petits mobiles | Titre réduit, grille 2 colonnes pièces |
| **480px+** | Mobiles larges | Hero CTA en ligne, grille 3 colonnes pièces |
| **768px+** | Tablettes | Navigation desktop, sections padding augmenté, grilles multi-colonnes |
| **1024px+** | Desktop | Hero titre 6.5rem, 5 colonnes bénéfices |
| **1200px+** | Grand écran | Hero titre 7.5rem, espacement maximal |

**Approche** : mobile-first avec `min-width` media queries. Le CTA mobile sticky disparaît à partir de 768px, remplacé par la navigation desktop complète.

---

## Performance

- **Zéro dépendance externe lourde** (pas de jQuery, pas de framework CSS)
- **Google Fonts** en `preconnect` + `preload`
- **Font Awesome** via CDN avec `crossorigin`
- **Google Maps iframe** en `loading="lazy"`
- **Animations CSS** utilisant `transform` et `opacity` (compositing-friendly)
- **Intersection Observer** pour les révélations au scroll (pas de coût au load)
- **Pas d'images** : tout le rendu visuel est en CSS pur
- **Fichiers** : ~12 KB (HTML + CSS + JS combinés)

---

## Structure du projet

```
reno_mechanique_auto/
├── index.html          # Structure principale, SEO, microdonnées
├── styles.css          # Design system, animations, responsive
├── script.js           # Interactions, observateurs, compteurs
├── README.md           # Documentation du projet
└── PROJECTMAP.md       # Architecture technique détaillée
```

Le projet tient en **3 fichiers statiques** — pas de dossier `assets/`, pas de build, pas de dépendances.

---

## Installation

```bash
# Cloner le dépôt
git clone https://github.com/votre-compte/reno-mechanique-auto.git

# Se déplacer dans le dossier
cd reno-mechanique-auto

# Servir avec le serveur de votre choix
npx serve .
# ou
python -m http.server 8080
# ou
php -S localhost:8080
```

Ouvrir `http://localhost:8080` dans un navigateur.

---

## Développement local

Aucun build tool n'est requis. Il suffit d'éditer les fichiers directement :

```bash
# Éditer le HTML
code index.html

# Éditer les styles
code styles.css

# Éditer les interactions
code script.js
```

Recharger le navigateur pour voir les modifications.

---

## Déploiement

Le site étant **100% statique**, il peut être déployé sur n'importe quel hébergeur :

| Plateforme | Commande / Méthode |
|---|---|
| **Vercel** | `vercel --prod` (détection automatique) |
| **Netlify** | Glisser le dossier ou `netlify deploy` |
| **GitHub Pages** | Pousser vers `gh-pages` |
| **FTP** | Transférer les 3 fichiers à la racine du serveur |
| **OVH / Infomaniak** | Upload via FTP ou panneau d'administration |

Aucune configuration `vercel.json` ou `.htaccess` nécessaire.

---

## Améliorations futures

- [ ] Formulaire de contact fonctionnel avec envoi email (Formspree / Netlify Forms)
- [ ] Catalogue dynamique avec recherche et filtres (JS ou backend léger)
- [ ] Galerie d'images des pièces disponibles
- [ ] Page "À propos" dédiée avec historique de l'entreprise
- [ ] Témoignages clients (carousel avis)
- [ ] Blog / actualités auto (contenu SEO longue traîne)
- [ ] Dark mode toggle (déjà dark, mais variante theme switch)
- [ ] Analytics (Google Analytics 4 ou Plausible)
- [ ] Service Worker pour mode offline / PWA
- [ ] Multilingue (FR / EN) pour toucher une clientèle plus large
- [ ] Système de rendu de devis en ligne

---

## Crédits

- **Design & Développement** : Projet réalisé avec [opencode](https://opencode.ai)
- **Typographie** : [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue) par Dharma Type, [Inter](https://fonts.google.com/specimen/Inter) par Rasmus Andersson
- **Icônes** : [Font Awesome 6](https://fontawesome.com) (gratuites)
- **Données structurées** : [Schema.org](https://schema.org/AutoPartsStore)
- **Carte** : [Google Maps](https://maps.google.com)

---

<div align="center">
  <sub>Reno Mécanique Auto — La qualité qui assure, la pièce qui rassure</sub>
  <br>
  <sub>Toulon · Var · Provence-Alpes-Côte d'Azur</sub>
</div>
