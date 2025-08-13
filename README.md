# ElectriCars - Plateforme de Véhicules Électriques Premium

![ElectriCars](https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400)

## 🚗 Philosophie du Projet

ElectriCars est une plateforme web moderne dédiée aux véhicules électriques premium, offrant une expérience utilisateur immersive et interactive. Le projet combine design élégant, technologies de pointe et fonctionnalités avancées pour créer une vitrine digitale exceptionnelle.

### Vision
- **Innovation** : Utilisation des dernières technologies web (React 18, Three.js, Tailwind CSS)
- **Expérience utilisateur** : Interface intuitive avec configurateur 3D interactif
- **Performance** : Optimisé pour des scores Lighthouse > 90
- **Accessibilité** : Design responsive et accessible sur tous appareils

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation des dépendances
```bash
 npm install three --registry=https://registry.npmmirror.com
``
```bash
npm install
```

### Lancement en mode développement
```bash
npm run dev
```

Le projet sera accessible sur `http://localhost:5173`

### Autres commandes utiles
```bash
# Build de production
npm run build

# Prévisualisation du build
npm run preview

# Linting du code
npm run lint

# Correction automatique du linting
npm run lint:fix

# Formatage du code
npm run format

# Vérification des types TypeScript
npm run type-check
```

## 🏗️ Architecture du Projet

### Structure des dossiers
```
src/
├── components/          # Composants réutilisables
│   ├── 3d/             # Composants 3D (Three.js)
│   ├── gallery/        # Composants de galerie
│   ├── layout/         # Layout et navigation
│   └── map/            # Composants de carte
├── pages/              # Pages principales
├── store/              # État global (Zustand)
├── types/              # Types TypeScript
└── index.css           # Styles globaux
```

### Technologies utilisées

#### Frontend Core
- **React 18** : Framework principal avec hooks modernes
- **TypeScript** : Typage statique pour la robustesse
- **Vite** : Build tool ultra-rapide
- **React Router** : Navigation SPA

#### Styling & UI
- **Tailwind CSS** : Framework CSS utility-first
- **Lucide React** : Icônes modernes et cohérentes
- **React Color** : Sélecteur de couleurs avancé

#### 3D & Visualisation
- **Three.js** : Moteur 3D pour le configurateur
- **@react-three/fiber** : Intégration React/Three.js
- **@react-three/drei** : Helpers et composants 3D

#### État & Données
- **Zustand** : Gestion d'état légère et performante
- **React Helmet Async** : Gestion des meta tags SEO

#### Outils & Qualité
- **ESLint** : Linting du code
- **Prettier** : Formatage automatique
- **TypeScript** : Vérification de types

## 🎯 Fonctionnalités Principales

### 1. Configurateur 3D Interactif
- Visualisation 3D temps réel avec Three.js
- Personnalisation couleurs (RGB + dégradés)
- Sélection de jantes et options
- Export PNG de la configuration

### 2. Galerie 360°
- Visionneuse d'images immersive
- Rotation automatique et manuelle
- Zoom et navigation intuitive

### 3. Carte Interactive des Bornes
- Localisation des stations de recharge
- Filtres avancés (puissance, connecteurs)
- Calcul d'itinéraires simulé
- Géolocalisation utilisateur

### 4. SEO & Performance
- Meta tags optimisés pour chaque page
- Images de partage social
- Sitemap XML automatique
- Scores Lighthouse > 90

## 🔧 Composants Clés

### Configurateur (`ConfiguratorPage.tsx`)
- Interface de personnalisation avancée
- Intégration Three.js pour rendu 3D
- Gestion d'état avec Zustand
- Scroll indépendant et responsive

### Visualiseur 3D (`RealisticCarViewer.tsx`)
- Modèle 3D détaillé avec matériaux PBR
- Éclairage dynamique et ombres
- Contrôles orbitaux intuitifs
- Export haute qualité

### Store Zustand (`configuratorStore.ts`, `mapStore.ts`)
- État global centralisé
- Actions typées TypeScript
- Persistance des sélections
- Logique métier encapsulée

## 📱 Responsive Design

Le projet utilise une approche mobile-first avec breakpoints Tailwind :
- **sm** : 640px+ (mobile large)
- **md** : 768px+ (tablette)
- **lg** : 1024px+ (desktop)
- **xl** : 1280px+ (large desktop)

## 🎨 Système de Design

### Palette de couleurs
- **Primary** : Bleu électrique (#00A8E8)
- **Secondary** : Bleu marine (#0A2540)
- **Accent** : Vert émeraude (#00D1A9)
- **Neutral** : Gamme de gris harmonieuse

### Typographie
- **Police** : Inter (Google Fonts)
- **Poids** : 400, 600, 700
- **Hiérarchie** : Système cohérent de tailles

## 🚀 Optimisations Performance

### Images
- Format WebP privilégié
- Lazy loading automatique
- Tailles optimisées pour chaque breakpoint

### JavaScript
- Code splitting automatique (Vite)
- Tree shaking des dépendances
- Composants 3D chargés à la demande

### CSS
- Purge automatique des classes inutilisées
- Minification en production
- Critical CSS inline

## 🔍 SEO & Accessibilité

### SEO
- Meta tags uniques par page
- Données structurées Schema.org
- Sitemap XML généré
- URLs canoniques

### Accessibilité
- Contraste couleurs WCAG AA
- Navigation clavier complète
- Alt texts descriptifs
- Aria labels appropriés

## 🧪 Tests & Qualité

### Outils de qualité
- **ESLint** : Règles strictes TypeScript/React
- **Prettier** : Formatage automatique
- **TypeScript** : Vérification de types compile-time

### Performance
- Lighthouse CI intégré
- Bundle analyzer pour optimisation
- Métriques Core Web Vitals

## 📦 Déploiement

### Build de production
```bash
npm run build
```

### Déploiement Netlify
Le projet est configuré pour un déploiement automatique sur Netlify avec :
- Redirections SPA configurées
- Headers de sécurité
- Compression gzip/brotli

## 🤝 Contribution

### Standards de code
- Utiliser TypeScript pour tous les nouveaux composants
- Suivre les conventions de nommage React
- Documenter les props avec JSDoc
- Tester sur mobile et desktop

### Workflow
1. Fork du projet
2. Branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push (`git push origin feature/nouvelle-fonctionnalite`)
5. Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support

Pour toute question ou problème :
- Ouvrir une issue GitHub
- Consulter la documentation technique
- Vérifier les guides de personnalisation

---

**ElectriCars** - L'avenir de la mobilité électrique ⚡
