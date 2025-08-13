# Guide de Personnalisation ElectriCars

Ce guide explique comment personnaliser facilement les différents aspects du projet ElectriCars.

## 🎨 Modification de la Palette de Couleurs

### Fichier principal : `tailwind.config.js`

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Couleur principale - Modifiez ces valeurs
        primary: {
          DEFAULT: '#00A8E8',  // Bleu principal
          50: '#E5F8FF',       // Très clair
          100: '#CCF1FF',      // Clair
          // ... autres nuances
          900: '#00222E',      // Très foncé
        },
        
        // Couleur secondaire
        secondary: {
          DEFAULT: '#0A2540',  // Bleu marine
          // ... nuances
        },
        
        // Couleur d'accent
        accent: {
          DEFAULT: '#00D1A9',  // Vert émeraude
          // ... nuances
        }
      }
    }
  }
}
```

### Générateur de palette recommandé
Utilisez [Tailwind Color Generator](https://uicolors.app/create) pour générer automatiquement toutes les nuances à partir d'une couleur de base.

### Application des couleurs

Les couleurs sont utilisées via les classes Tailwind :
```jsx
// Exemples d'utilisation
<button className="bg-primary-500 hover:bg-primary-600">
<div className="text-secondary-500">
<span className="border-accent-500">
```

## 🔤 Modification des Polices

### 1. Changer la police principale

#### Dans `tailwind.config.js` :
```javascript
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        // Remplacez 'Inter' par votre police
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        // Ajoutez d'autres polices
        heading: ['Montserrat', 'sans-serif'],
      }
    }
  }
}
```

#### Dans `index.html` :
```html
<!-- Remplacez les liens Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

#### Dans `src/index.css` :
```css
/* Supprimez les imports Inter existants */
@import '@fontsource/inter/400.css';
@import '@fontsource/inter/600.css';
@import '@fontsource/inter/700.css';

/* Ajoutez vos nouvelles polices si vous utilisez @fontsource */
@import '@fontsource/poppins/400.css';
@import '@fontsource/poppins/600.css';
@import '@fontsource/poppins/700.css';
```

### 2. Utilisation des polices personnalisées

```jsx
// Utilisation dans les composants
<h1 className="font-heading text-4xl">Titre avec Montserrat</h1>
<p className="font-sans">Texte avec Poppins</p>
```

## 🚗 Modification des Données de Véhicules

### Fichier : `src/store/configuratorStore.ts`

```typescript
// Modifiez les modèles de véhicules
export const vehicleModels: VehicleModel[] = [
  {
    id: 'nouveau-modele',
    name: 'ElectriCars Nouveau Modèle',
    price: 55000,           // Prix en euros
    range: 600,             // Autonomie en km
    acceleration: '2.8s'    // 0-100 km/h
  },
  // Ajoutez d'autres modèles...
];

// Modifiez les options de couleurs
export const colorOptions: ColorOption[] = [
  {
    id: 'nouvelle-couleur',
    name: 'Bleu Cosmos',
    value: '#1E3A8A',       // Code couleur hex
    price: 500              // Supplément en euros
  },
  // Ajoutez d'autres couleurs...
];

// Modifiez les options de jantes
export const wheelOptions: WheelOption[] = [
  {
    id: 'nouvelles-jantes',
    name: 'Aero 20"',
    price: 2000             // Supplément en euros
  },
  // Ajoutez d'autres jantes...
];
```

## 🗺️ Modification des Données de Bornes de Recharge

### Fichier : `src/store/mapStore.ts`

```typescript
// Modifiez les bornes de recharge
export const mockStations: ChargingStation[] = [
  {
    id: 'nouvelle-borne',
    name: 'Nouvelle Station ElectriCars',
    address: '456 Rue de la Innovation, Lyon',
    latitude: 45.7640,      // Coordonnées GPS
    longitude: 4.8357,
    power: 250,             // Puissance en kW
    availability: 'available', // 'available' | 'occupied' | 'maintenance'
    connectorTypes: ['Type 2', 'CCS', 'CHAdeMO']
  },
  // Ajoutez d'autres bornes...
];
```

## 🖼️ Modification des Images

### Images de véhicules dans la galerie

#### Fichier : `src/pages/GalleryPage.tsx`

```typescript
const vehicles = [
  {
    id: 1,
    name: 'Nouveau Modèle',
    price: '50 000€',
    range: '550 km',
    acceleration: '3.0s',
    // Remplacez par votre URL d'image
    image: 'https://votre-cdn.com/images/nouveau-vehicule.jpg'
  },
  // Autres véhicules...
];
```

### Images de partage social

#### Fichier : `index.html`

```html
<!-- Modifiez l'image de partage social -->
<meta property="og:image" content="https://votre-cdn.com/images/social-share.jpg" />
<meta name="twitter:image" content="https://votre-cdn.com/images/social-share.jpg" />
```

**Recommandations pour les images :**
- Format : WebP ou JPEG
- Taille sociale : 1200x630px
- Taille galerie : 800x600px minimum
- Optimisées pour le web (< 200KB)

## 🎛️ Personnalisation du Configurateur 3D

### Modification des matériaux 3D

#### Fichier : `src/components/3d/RealisticCarViewer.tsx`

```typescript
// Modifiez les propriétés des matériaux
const bodyMaterial = new THREE.MeshPhysicalMaterial({
  color: color,
  metalness: 0.9,        // Aspect métallique (0-1)
  roughness: 0.1,        // Rugosité (0-1)
  clearcoat: 1.0,        // Vernis (0-1)
  clearcoatRoughness: 0.1, // Rugosité du vernis
});
```

### Ajout de nouvelles options de personnalisation

```typescript
// Dans configuratorStore.ts - Ajoutez de nouvelles options
export interface InteriorOption {
  id: string;
  name: string;
  price: number;
  color: string;
}

export const interiorOptions: InteriorOption[] = [
  {
    id: 'cuir-noir',
    name: 'Cuir Noir Premium',
    price: 1500,
    color: '#1F2937'
  },
  // Autres options...
];
```

## 📝 Modification du Contenu Textuel

### Textes principaux

#### Fichier : `src/pages/HomePage.tsx`

```jsx
// Modifiez les textes de la page d'accueil
<h1 className="text-4xl md:text-6xl font-bold mb-6">
  Votre nouveau slogan ici
</h1>
<p className="text-xl text-white/90 mb-8">
  Votre nouvelle description de l'entreprise
</p>
```

### Informations de contact

#### Fichier : `src/components/layout/Footer.tsx`

```jsx
// Modifiez les informations de contact
<span className="text-sm text-neutral-300">contact@votre-domaine.com</span>
<span className="text-neutral-300">01 XX XX XX XX</span>
<span className="text-neutral-300">Votre ville, France</span>
```

## 🔧 Configuration Avancée

### Variables d'environnement

Créez un fichier `.env.local` :

```env
# Configuration personnalisée
VITE_COMPANY_NAME=VotreEntreprise
VITE_CONTACT_EMAIL=contact@votre-domaine.com
VITE_PHONE=01XXXXXXXX
VITE_ADDRESS=Votre adresse complète
```

Utilisez dans les composants :
```typescript
const companyName = import.meta.env.VITE_COMPANY_NAME || 'ElectriCars';
```

### Modification des animations

#### Fichier : `tailwind.config.js`

```javascript
// Ajoutez vos propres animations
module.exports = {
  theme: {
    extend: {
      animation: {
        'votre-animation': 'votreKeyframe 2s ease-in-out infinite',
      },
      keyframes: {
        votreKeyframe: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    }
  }
}
```

## 🚀 Conseils de Performance

### Optimisation des images
```bash
# Utilisez des outils comme imagemin pour optimiser
npm install -g imagemin-cli
imagemin images/*.jpg --out-dir=images/optimized --plugin=imagemin-mozjpeg
```

### Lazy loading des composants
```typescript
// Chargement paresseux des composants lourds
const RealisticCarViewer = lazy(() => import('../components/3d/RealisticCarViewer'));

// Dans le composant
<Suspense fallback={<div>Chargement...</div>}>
  <RealisticCarViewer />
</Suspense>
```

## 📱 Tests de Personnalisation

Après chaque modification :

1. **Test visuel** : `npm run dev` et vérifiez l'affichage
2. **Test responsive** : Utilisez les outils développeur Chrome
3. **Test performance** : Lighthouse dans Chrome DevTools
4. **Test build** : `npm run build` pour vérifier la compilation

## 🆘 Dépannage Courant

### Problème de couleurs qui ne s'appliquent pas
- Vérifiez que Tailwind compile les nouvelles classes
- Redémarrez le serveur de développement
- Purgez le cache : `rm -rf node_modules/.cache`

### Problème de polices qui ne se chargent pas
- Vérifiez les liens Google Fonts dans `index.html`
- Assurez-vous que les noms de polices correspondent exactement
- Testez avec les outils développeur (onglet Network)

### Problème de build
- Vérifiez les erreurs TypeScript : `npm run lint`
- Assurez-vous que toutes les dépendances sont installées
- Vérifiez les imports/exports manquants

---

Ce guide couvre les personnalisations les plus courantes. Pour des modifications plus avancées, consultez la documentation des technologies utilisées (React, Tailwind, Three.js, etc.).