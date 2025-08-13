import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Contact ElectriCars - Nous contacter pour vos véhicules électriques</title>
        <meta name="description" content="Contactez ElectriCars pour toute question sur nos véhicules électriques. Conseil personnalisé, essais, devis. Équipe d'experts à votre service." />
        <meta name="keywords" content="contact ElectriCars, conseil véhicule électrique, essai voiture électrique, devis ElectriCars, support client" />
        <link rel="canonical" href="https://marvelous-taffy-49f7e6.netlify.app/contact" />
      </Helmet>
      
      <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-white border-b border-neutral-200 section-padding">
        <div className="container-max">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Contactez-nous</h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Notre équipe d'experts est là pour vous accompagner dans votre transition vers l'électrique.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Nos coordonnées</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Phone className="h-6 w-6 text-primary-500" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">Téléphone</h3>
                      <p className="text-neutral-600">01 23 45 67 89</p>
                      <p className="text-sm text-neutral-500">Lun-Ven 9h-18h</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-accent-500" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">Email</h3>
                      <p className="text-neutral-600">contact@electricars.fr</p>
                      <p className="text-sm text-neutral-500">Réponse sous 24h</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-secondary-500" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">Adresse</h3>
                      <p className="text-neutral-600">123 Avenue de l'Innovation</p>
                      <p className="text-neutral-600">75001 Paris, France</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-primary-500" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">Horaires d'ouverture</h3>
                      <p className="text-neutral-600">Lundi - Vendredi: 9h - 18h</p>
                      <p className="text-neutral-600">Samedi: 10h - 16h</p>
                      <p className="text-neutral-600">Dimanche: Fermé</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Services */}
              <div className="card">
                <h3 className="text-xl font-bold mb-4">Nos services</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span>Conseil personnalisé</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span>Essais de véhicules</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span>Installation de bornes</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span>Service après-vente</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Prénom *</label>
                    <input
                      type="text"
                      required
                      className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Nom *</label>
                    <input
                      type="text"
                      required
                      className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="votre.email@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Téléphone</label>
                  <input
                    type="tel"
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="01 23 45 67 89"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Sujet *</label>
                  <select
                    required
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Choisissez un sujet</option>
                    <option value="info">Demande d'information</option>
                    <option value="test">Essai de véhicule</option>
                    <option value="quote">Demande de devis</option>
                    <option value="support">Support technique</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Décrivez votre demande..."
                  ></textarea>
                </div>
                
                <div className="flex items-start space-x-2">
                  <input type="checkbox" id="consent" required className="mt-1" />
                  <label htmlFor="consent" className="text-sm text-neutral-600">
                    J'accepte que mes données soient utilisées pour traiter ma demande. *
                  </label>
                </div>
                
                <button type="submit" className="btn-primary w-full">
                  <Send className="h-5 w-5 mr-2" />
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};

export default ContactPage;