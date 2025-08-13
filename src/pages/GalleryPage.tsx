import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Battery, Gauge } from 'lucide-react';
import Image360Viewer from '../components/gallery/Image360Viewer';

const GalleryPage: React.FC = () => {
  const vehicles = [
    {
      id: 1,
      name: 'ElectriCars Model S',
      price: '45 000€',
      range: '520 km',
      acceleration: '3.2s',
      image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 2,
      name: 'ElectriCars Model X',
      price: '65 000€',
      range: '480 km',
      acceleration: '3.8s',
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 3,
      name: 'ElectriCars Model R',
      price: '35 000€',
      range: '420 km',
      acceleration: '4.5s',
      image: 'https://images.pexels.com/photos/1280560/pexels-photo-1280560.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Galerie ElectriCars - Découvrez nos véhicules électriques en 360°</title>
        <meta name="description" content="Explorez la gamme ElectriCars avec notre galerie 360°. Découvrez l'intérieur et l'extérieur de nos véhicules électriques premium sous tous les angles." />
        <meta name="keywords" content="galerie véhicules électriques, vue 360°, ElectriCars gamme, voitures électriques premium, visualisation immersive" />
        <link rel="canonical" href="https://marvelous-taffy-49f7e6.netlify.app/galerie" />
      </Helmet>
      
      <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-white border-b border-neutral-200 section-padding">
        <div className="container-max">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Galerie des Véhicules</h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Découvrez notre gamme complète de véhicules électriques premium avec des vues immersives à 360°.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="card group hover:scale-105 transform transition-all duration-300">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={vehicle.image} 
                    alt={vehicle.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <button className="btn-primary w-full">
                        <span className="flex items-center justify-center">
                          <Battery className="h-4 w-4 mr-2" />
                        </span>
                        Vue 360°
                      </button>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-2">{vehicle.name}</h3>
                <p className="text-2xl font-bold text-primary-500 mb-4">{vehicle.price}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Battery className="h-4 w-4 text-accent-500" />
                    <span className="text-sm text-neutral-600">{vehicle.range}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Gauge className="h-4 w-4 text-primary-500" />
                    <span className="text-sm text-neutral-600">0-100km/h: {vehicle.acceleration}</span>
                  </div>
                </div>
                
                <button className="btn-secondary w-full">
                  <span className="flex items-center justify-center">
                    Configurer ce modèle
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 360° Experience Placeholder */}
      <section className="bg-white section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Expérience immersive 360°</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Explorez l'intérieur et l'extérieur de nos véhicules avec notre technologie de visualisation immersive.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Vue Extérieure */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Vue Extérieure 360°</h3>
              <Image360Viewer
                images={[]}
                title="ElectriCars Model S - Extérieur"
                className="w-full"
              />
              <div className="mt-4 text-sm text-neutral-600">
                <p>Explorez l'extérieur du véhicule sous tous les angles. Glissez pour faire tourner la vue.</p>
              </div>
            </div>
            
            {/* Vue Intérieure */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Vue Intérieure 360°</h3>
              <Image360Viewer
                images={[]}
                title="ElectriCars Model S - Intérieur"
                className="w-full"
              />
              <div className="mt-4 text-sm text-neutral-600">
                <p>Découvrez l'habitacle premium avec finitions haut de gamme et technologie avancée.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};

export default GalleryPage;