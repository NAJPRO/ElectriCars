# Guide d'Optimisation Performance - ElectriCars

Ce document détaille les optimisations de performance implémentées et les bonnes pratiques pour maintenir des scores Lighthouse élevés.

## 🚀 Optimisations Implémentées

### 📱 Core Web Vitals

#### Largest Contentful Paint (LCP)
- **Images optimisées** : Format WebP, tailles adaptatives
- **Lazy loading** : Chargement différé des images non critiques
- **Preload** : Ressources critiques chargées en priorité
- **CDN** : Images servies depuis Pexels (CDN global)

#### First Input Delay (FID)
- **Code splitting** : Composants 3D chargés à la demande
- **Tree shaking** : Élimination du code non utilisé
- **Bundle optimization** : Vite optimise automatiquement

#### Cumulative Layout Shift (CLS)
- **Dimensions fixes** : Conteneurs avec hauteurs définies
- **Skeleton loading** : Placeholders pendant le chargement
- **Font display** : `font-display: swap` pour éviter FOIT

### 🎯 Optimisations JavaScript

#### Lazy Loading des Composants
```typescript
// Chargement différé des composants lourds
const RealisticCarViewer = lazy(() => import('../components/3d/RealisticCarViewer'));
const Image360Viewer = lazy(() => import('../components/gallery/Image360Viewer'));

// Utilisation avec Suspense
<Suspense fallback={<LoadingSpinner />}>
  <RealisticCarViewer />
</Suspense>
```

#### Code Splitting Automatique
- **Vite** : Split automatique par route
- **Dynamic imports** : Chargement conditionnel
- **Vendor chunks** : Séparation des dépendances

#### Optimisation des Dépendances
```json
// package.json - Overrides pour optimiser Three.js
"overrides": {
  "three-mesh-bvh": "^0.8.0"
}
```

### 🖼️ Optimisations Images

#### Formats Modernes
- **WebP** : Format privilégié (-30% de taille)
- **AVIF** : Fallback pour navigateurs compatibles
- **JPEG optimisé** : Compression intelligente

#### Responsive Images
```jsx
// Tailles adaptatives selon l'écran
<img 
  src="image-800.webp"
  srcSet="
    image-400.webp 400w,
    image-800.webp 800w,
    image-1200.webp 1200w
  "
  sizes="(max-width: 768px) 400px, (max-width: 1200px) 800px, 1200px"
  loading="lazy"
  alt="Description"
/>
```

#### Lazy Loading Natif
```jsx
// Chargement différé natif
<img loading="lazy" src="..." alt="..." />
```

### 🎨 Optimisations CSS

#### Tailwind CSS Optimisé
```javascript
// tailwind.config.js - Purge automatique
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Seules les classes utilisées sont incluses
}
```

#### Critical CSS
- **Inline CSS** : Styles critiques dans le HTML
- **Preload** : Feuilles de style non critiques
- **Minification** : Compression automatique en production

#### Custom Properties
```css
/* Variables CSS pour éviter la duplication */
:root {
  --primary-color: #00A8E8;
  --secondary-color: #0A2540;
  --accent-color: #00D1A9;
}
```

### 🔧 Optimisations Three.js

#### Géométries Optimisées
```typescript
// Réutilisation des géométries
const wheelGeometry = useMemo(() => 
  new THREE.CylinderGeometry(0.3, 0.3, 0.2, 16), []
);

// Matériaux partagés
const bodyMaterial = useMemo(() => 
  new THREE.MeshPhysicalMaterial({
    metalness: 0.9,
    roughness: 0.1,
  }), []
);
```

#### Rendu Optimisé
```typescript
// Limitation du framerate
useFrame((state, delta) => {
  if (delta > 1/30) return; // Max 30 FPS
  // Animation logic
});

// Frustum culling automatique
// Occlusion culling pour objets cachés
```

#### Textures Optimisées
- **Compression** : Formats DXT/ETC selon la plateforme
- **Mipmaps** : Génération automatique
- **Tailles optimales** : Puissances de 2

### 📦 Optimisations Build

#### Vite Configuration
```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          three: ['three', '@react-three/fiber', '@react-three/drei'],
        }
      }
    }
  },
  optimizeDeps: {
    exclude: ['lucide-react'], // Évite le pre-bundling
  }
});
```

#### Compression
- **Gzip** : Compression automatique par Netlify
- **Brotli** : Compression avancée pour navigateurs modernes
- **Asset optimization** : Images et fonts optimisés

### 🔍 Monitoring Performance

#### Lighthouse CI
```json
// .lighthouserc.json
{
  "ci": {
    "collect": {
      "numberOfRuns": 3,
      "settings": {
        "preset": "desktop"
      }
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.9}],
        "categories:accessibility": ["error", {"minScore": 0.9}],
        "categories:best-practices": ["error", {"minScore": 0.9}],
        "categories:seo": ["error", {"minScore": 0.9}]
      }
    }
  }
}
```

#### Web Vitals Monitoring
```typescript
// Monitoring des métriques en production
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## 📊 Scores de Performance Cibles

### Lighthouse Scores
- **Performance** : > 90
- **Accessibility** : > 95
- **Best Practices** : > 95
- **SEO** : > 95

### Core Web Vitals
- **LCP** : < 2.5s
- **FID** : < 100ms
- **CLS** : < 0.1

### Métriques Additionnelles
- **FCP** : < 1.8s
- **TTI** : < 3.8s
- **Speed Index** : < 3.4s

## 🛠️ Outils de Mesure

### Chrome DevTools
1. **Lighthouse** : Audit complet
2. **Performance** : Profiling détaillé
3. **Network** : Analyse des requêtes
4. **Coverage** : Code non utilisé

### Outils Externes
- **PageSpeed Insights** : Analyse Google
- **GTmetrix** : Métriques détaillées
- **WebPageTest** : Tests multi-locations
- **Pingdom** : Monitoring continu

## 🔧 Optimisations Futures

### Service Worker
```typescript
// Cache des ressources statiques
self.addEventListener('fetch', (event) => {
  if (event.request.destination === 'image') {
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request);
      })
    );
  }
});
```

### WebAssembly
- **Calculs intensifs** : Physique 3D en WASM
- **Compression** : Algorithmes optimisés
- **Traitement d'images** : Filtres en temps réel

### HTTP/3 & QUIC
- **Multiplexing** : Requêtes parallèles
- **0-RTT** : Connexions instantanées
- **Loss recovery** : Récupération optimisée

## 📋 Checklist Performance

### Avant Déploiement
- [ ] Audit Lighthouse sur toutes les pages
- [ ] Vérification des Core Web Vitals
- [ ] Test sur connexion lente (3G)
- [ ] Validation des images optimisées
- [ ] Contrôle de la taille des bundles

### Monitoring Continu
- [ ] Alertes sur dégradation performance
- [ ] Rapports hebdomadaires Lighthouse
- [ ] Analyse des métriques utilisateurs
- [ ] Optimisation continue des ressources

---

**Performance is a feature** - Maintenir des scores élevés est essentiel pour l'expérience utilisateur et le SEO.