import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Filter, Navigation, MapPin, Zap, Clock } from 'lucide-react';
import MapboxMap from '../components/map/MapboxMap';
import { useMapStore, mockStations } from '../store/mapStore';

const MapPage: React.FC = () => {
  const {
    filters,
    setFilters,
    filteredStations,
    setStations,
    userLocation,
    setUserLocation
  } = useMapStore();

  // Initialize stations on component mount
  useEffect(() => {
    setStations(mockStations);
  }, [setStations]);

  const handleConnectorTypeChange = (connectorType: string, checked: boolean) => {
    const newConnectorTypes = checked
      ? [...filters.connectorTypes, connectorType]
      : filters.connectorTypes.filter(type => type !== connectorType);
    
    setFilters({ connectorTypes: newConnectorTypes });
  };

  const handleAvailabilityChange = (availability: string, checked: boolean) => {
    const newAvailability = checked
      ? [...filters.availability, availability]
      : filters.availability.filter(status => status !== availability);
    
    setFilters({ availability: newAvailability });
  };

  const handleMinPowerChange = (minPower: number) => {
    setFilters({ minPower });
  };

  const resetFilters = () => {
    setFilters({
      connectorTypes: [],
      minPower: 0,
      availability: []
    });
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          // Fallback to Paris center
          setUserLocation({
            lat: 48.8566,
            lng: 2.3522
          });
        }
      );
    } else {
      // Fallback to Paris center
      setUserLocation({
        lat: 48.8566,
        lng: 2.3522
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Carte des Bornes ElectriCars - Localisez les stations de recharge</title>
        <meta name="description" content="Trouvez facilement les bornes de recharge ElectriCars près de chez vous. Carte interactive, filtres avancés, planification d'itinéraires pour véhicules électriques." />
        <meta name="keywords" content="bornes de recharge, stations électriques, carte interactive, planification trajet électrique, réseau ElectriCars" />
        <link rel="canonical" href="https://marvelous-taffy-49f7e6.netlify.app/carte" />
      </Helmet>
      
      <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-white border-b border-neutral-200 section-padding">
        <div className="container-max">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Carte Interactive des Bornes</h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Localisez facilement les bornes de recharge, filtrez par vos critères et planifiez vos trajets en toute sérénité.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <Filter className="h-5 w-5 mr-2 text-primary-500" />
                  Filtres Actifs
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Type de prise</label>
                    <div className="space-y-2">
                      {['Type 2', 'CCS', 'CHAdeMO'].map((type) => (
                        <label key={type} className="flex items-center">
                          <input 
                            type="checkbox" 
                            className="mr-2" 
                            checked={filters.connectorTypes.includes(type)}
                            onChange={(e) => handleConnectorTypeChange(type, e.target.checked)}
                          />
                          <span className="text-sm">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Puissance minimum</label>
                    <select 
                      className="w-full p-2 border border-neutral-300 rounded-md"
                      value={filters.minPower}
                      onChange={(e) => handleMinPowerChange(Number(e.target.value))}
                    >
                      <option value={0}>Toutes</option>
                      <option value={22}>22kW+</option>
                      <option value={50}>50kW+</option>
                      <option value={150}>150kW+</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Disponibilité</label>
                    <div className="space-y-2">
                      {[
                        { value: 'available', label: 'Disponible' },
                        { value: 'occupied', label: 'Occupé' },
                        { value: 'maintenance', label: 'Maintenance' }
                      ].map((status) => (
                        <label key={status.value} className="flex items-center">
                          <input 
                            type="checkbox" 
                            className="mr-2" 
                            checked={filters.availability.includes(status.value)}
                            onChange={(e) => handleAvailabilityChange(status.value, e.target.checked)}
                          />
                          <span className="text-sm">{status.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2 mt-6">
                  <button 
                    onClick={resetFilters}
                    className="btn-secondary flex-1"
                  >
                    Réinitialiser
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card">
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <Navigation className="h-5 w-5 mr-2 text-primary-500" />
                  Actions rapides
                </h3>
                <div className="space-y-3">
                  <button 
                    onClick={handleGetLocation}
                    className="btn-secondary w-full flex items-center justify-center"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    {userLocation ? 'Position obtenue' : 'Ma position'}
                  </button>
                </div>
              </div>

              {/* Statistics */}
              <div className="card">
                <h3 className="text-lg font-bold mb-4">Statistiques</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Zap className="h-4 w-4 text-accent-500" />
                      <span className="text-sm">Disponibles</span>
                    </div>
                    <span className="font-bold text-accent-500">
                      {filteredStations.filter(s => s.availability === 'available').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-red-500" />
                      <span className="text-sm">Occupées</span>
                    </div>
                    <span className="font-bold text-red-500">
                      {filteredStations.filter(s => s.availability === 'occupied').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-orange-500" />
                      <span className="text-sm">Maintenance</span>
                    </div>
                    <span className="font-bold text-orange-500">
                      {filteredStations.filter(s => s.availability === 'maintenance').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map and Results */}
            <div className="lg:col-span-3 space-y-6">
              {/* Map */}
              <div className="card">
                <div className="h-[600px] rounded-lg overflow-hidden">
                  <MapboxMap />
                </div>
              </div>

              {/* Results List */}
              <div className="card">
                <h3 className="text-lg font-bold mb-4">
                  Bornes trouvées ({filteredStations.length})
                </h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredStations.map((station) => (
                    <div key={station.id} className="p-3 border border-neutral-200 rounded-lg hover:border-primary-500 transition-colors duration-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold">{station.name}</h4>
                          <p className="text-sm text-neutral-600 mb-2">{station.address}</p>
                          <div className="flex items-center space-x-4 text-xs">
                            <div className="flex items-center space-x-1">
                              <Zap className="h-3 w-3 text-primary-500" />
                              <span>{station.power}kW</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className={`h-3 w-3 ${
                                station.availability === 'available' ? 'text-accent-500' : 
                                station.availability === 'occupied' ? 'text-red-500' : 'text-orange-500'
                              }`} />
                              <span className="capitalize">{station.availability}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3 text-secondary-500" />
                              <span>{station.connectorTypes.join(', ')}</span>
                            </div>
                            {station.distance && (
                              <div className="flex items-center space-x-1">
                                <Navigation className="h-3 w-3 text-primary-500" />
                                <span>{station.distance}km</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div 
                          className="w-4 h-4 rounded-full border border-white shadow-sm"
                          style={{ 
                            backgroundColor: station.availability === 'available' ? '#00D1A9' : 
                                           station.availability === 'occupied' ? '#FF6B6B' : '#FFA500'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};

export default MapPage;