import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Battery, Zap, MapPin, Wrench, ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>ElectriCars - L'avenir de la mobilité électrique | Configurateur 3D</title>
        <meta name="description" content="Découvrez ElectriCars, leader des véhicules électriques premium. Configurateur 3D interactif, galerie 360°, réseau de bornes de recharge. Innovation et performance électrique." />
        <meta name="keywords" content="ElectriCars, véhicule électrique, voiture électrique premium, configurateur 3D, mobilité durable, innovation automobile" />
        <link rel="canonical" href="https://marvelous-taffy-49f7e6.netlify.app/" />
      </Helmet>
      
      <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-500 via-secondary-600 to-secondary-700 section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up text-white">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                <span className="text-white drop-shadow-lg">L'avenir de la</span>
                <span className="text-primary-400 block">mobilité électrique</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Découvrez notre gamme de véhicules électriques premium. 
                Performance, élégance et technologie au service de vos déplacements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/configurateur" className="btn-primary">
                  <span>Configurez votre véhicule</span>
                  <ArrowRight className="ml-2 h-5 w-5 inline-block" />
                </Link>
                <Link to="/galerie" className="btn-secondary">
                  Découvrir la gamme
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-1 animate-float">
                <div className="bg-secondary-600 rounded-xl p-8 text-center text-white">
                  <div className="w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-white drop-shadow-lg">Configurateur 3D</h3>
                  <p className="text-white/80">
                    Personnalisez votre véhicule en temps réel avec notre configurateur interactif
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Une expérience complète
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Nous vous accompagnons dans votre transition vers l'électrique avec des outils innovants et un service premium.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center group hover:scale-105 transform transition-all duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500 transition-colors duration-300 flex-shrink-0">
                <Wrench className="h-8 w-8 text-primary-500 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Configurateur 3D</h3>
              <p className="text-neutral-600">
                Personnalisez votre véhicule en temps réel avec notre configurateur interactif
              </p>
            </div>

            <div className="card text-center group hover:scale-105 transform transition-all duration-300">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-500 transition-colors duration-300 flex-shrink-0">
                <Battery className="h-8 w-8 text-accent-500 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Galerie 360°</h3>
              <p className="text-neutral-600">
                Explorez l'intérieur et l'extérieur de nos véhicules sous tous les angles
              </p>
            </div>

            <div className="card text-center group hover:scale-105 transform transition-all duration-300">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary-500 transition-colors duration-300 flex-shrink-0">
                <MapPin className="h-8 w-8 text-secondary-500 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Carte des bornes</h3>
              <p className="text-neutral-600">
                Localisez facilement les bornes de recharge et planifiez vos trajets
              </p>
            </div>

            <div className="card text-center group hover:scale-105 transform transition-all duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500 transition-colors duration-300 flex-shrink-0">
                <Zap className="h-8 w-8 text-primary-500 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Performance</h3>
              <p className="text-neutral-600">
                Des véhicules alliant puissance, autonomie et respect de l'environnement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-500 to-accent-500 text-white section-padding">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à passer à l'électrique ?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Découvrez dès maintenant notre gamme et configurez le véhicule de vos rêves.
          </p>
          <Link to="/configurateur" className="btn-secondary bg-white text-primary-500 hover:bg-neutral-100">
            <span>Commencer la configuration</span>
            <ArrowRight className="ml-2 h-5 w-5 inline-block" />
          </Link>
        </div>
      </section>
    </div>
    </>
  );
};

export default HomePage;