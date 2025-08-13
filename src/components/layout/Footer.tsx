import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-500 text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-primary-500 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                Electri<span className="text-primary-500">Cars</span>
              </span>
            </Link>
            <p className="text-neutral-300 mb-6 max-w-md">
              Découvrez l'avenir de la mobilité avec notre gamme de véhicules électriques premium. 
              Innovation, performance et durabilité au service de votre quotidien.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary-500" />
                <span className="text-sm text-neutral-300">contact@electricars.fr</span>
              </div>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="font-bold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-neutral-300 hover:text-primary-500 transition-colors duration-200">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/galerie" className="text-neutral-300 hover:text-primary-500 transition-colors duration-200">
                  Nos Véhicules
                </Link>
              </li>
              <li>
                <Link to="/configurateur" className="text-neutral-300 hover:text-primary-500 transition-colors duration-200">
                  Configurateur
                </Link>
              </li>
              <li>
                <Link to="/carte" className="text-neutral-300 hover:text-primary-500 transition-colors duration-200">
                  Bornes de recharge
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary-500" />
                <span className="text-neutral-300">01 23 45 67 89</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary-500" />
                <span className="text-neutral-300">Paris, France</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-8 border-secondary-400" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-400 text-sm">
            © 2025 ElectriCars. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-neutral-400 hover:text-primary-500 text-sm transition-colors duration-200">
              Politique de confidentialité
            </a>
            <a href="#" className="text-neutral-400 hover:text-primary-500 text-sm transition-colors duration-200">
              Conditions d'utilisation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;