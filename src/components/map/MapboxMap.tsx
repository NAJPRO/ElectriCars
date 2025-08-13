import React from 'react';
import { MapPin, Zap, Clock, Navigation, Loader } from 'lucide-react';
import { useMapStore } from '../../store/mapStore';

const MapboxMap: React.FC = () => {
  const {
    filteredStations,
    selectedStation,
    setSelectedStation,
    isCalculatingRoute,
    calculateRoute,
    userLocation,
    setUserLocation
  } = useMapStore();

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'available':
        return '#00D1A9';
      case 'occupied':
        return '#FF6B6B';
      case 'maintenance':
        return '#FFA500';
      default:
        return '#00A8E8';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Disponible';
      case 'occupied':
        return 'Occupé';
      case 'maintenance':
        return 'Maintenance';
      default:
        return 'Inconnu';
    }
  };

  const handleGetUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          setUserLocation({
            lat: 48.8566,
            lng: 2.3522
          });
        }
      );
    } else {
      setUserLocation({
        lat: 48.8566,
        lng: 2.3522
      });
    }
  };

  const handleCalculateRoute = async (stationId: string) => {
    if (!userLocation) {
      handleGetUserLocation();
      return;
    }
    await calculateRoute(stationId);
  };

  return (
    <div className="w-full h-full relative bg-neutral-100 rounded-lg">
      <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-neutral-300 via-neutral-200 to-neutral-100"></div>
        </div>
        
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 grid-rows-8 h-full w-full">
            {Array.from({ length: 96 }).map((_, i) => (
              <div key={i} className="border border-neutral-400"></div>
            ))}
          </div>
        </div>

        {userLocation && (
          <div
            className="absolute z-20 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: '50%',
              top: '50%',
            }}
          >
            <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse">
              <div className="w-8 h-8 bg-blue-500 rounded-full opacity-30 absolute -top-2 -left-2 animate-ping"></div>
            </div>
          </div>
        )}

        {filteredStations.map((station, index) => (
          <div
            key={station.id}
            className="absolute cursor-pointer transform hover:scale-110 transition-all duration-200 z-10"
            style={{
              left: `${20 + (index * 12)}%`,
              top: `${25 + (index * 8)}%`,
            }}
            onClick={() => setSelectedStation(selectedStation?.id === station.id ? null : station)}
          >
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-white relative"
              style={{ backgroundColor: getMarkerColor(station.availability) }}
            >
              <Zap className="h-4 w-4 text-white" />
              {station.distance && (
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap">
                  {station.distance}km
                </div>
              )}
            </div>
          </div>
        ))}

        {selectedStation && (
          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-xl p-4 max-w-sm z-30 animate-slide-up">
            <button
              onClick={() => setSelectedStation(null)}
              className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-600 text-xl leading-none"
            >
              ×
            </button>
            
            <h3 className="font-bold text-lg mb-2 pr-6">{selectedStation.name}</h3>
            <p className="text-neutral-600 text-sm mb-3">{selectedStation.address}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-primary-500" />
                <span className="text-sm font-medium">{selectedStation.power}kW</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Clock className={`h-4 w-4 ${
                  selectedStation.availability === 'available' ? 'text-accent-500' : 
                  selectedStation.availability === 'occupied' ? 'text-red-500' : 'text-orange-500'
                }`} />
                <span className="text-sm font-medium">{getStatusText(selectedStation.availability)}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-secondary-500" />
                <span className="text-sm">{selectedStation.connectorTypes.join(', ')}</span>
              </div>

              {selectedStation.distance && (
                <div className="flex items-center space-x-2">
                  <Navigation className="h-4 w-4 text-primary-500" />
                  <span className="text-sm font-medium">Distance: {selectedStation.distance}km</span>
                </div>
              )}
            </div>
            
            <div className="space-y-2">
              {!userLocation && (
                <button 
                  onClick={handleGetUserLocation}
                  className="btn-secondary w-full text-sm py-2"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Obtenir ma position
                </button>
              )}
              
              <button 
                onClick={() => handleCalculateRoute(selectedStation.id)}
                disabled={isCalculatingRoute}
                className="btn-primary w-full text-sm py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCalculatingRoute ? (
                  <>
                    <Loader className="h-4 w-4 mr-2 animate-spin" />
                    Calcul en cours...
                  </>
                ) : (
                  <>
                    <Navigation className="h-4 w-4 mr-2" />
                    Calculer l'itinéraire
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
        <h4 className="font-bold text-sm mb-2">Légende</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-accent-500"></div>
            <span className="text-xs">Disponible ({filteredStations.filter(s => s.availability === 'available').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-xs">Occupé ({filteredStations.filter(s => s.availability === 'occupied').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="text-xs">Maintenance ({filteredStations.filter(s => s.availability === 'maintenance').length})</span>
          </div>
          {userLocation && (
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-xs">Ma position</span>
            </div>
          )}
        </div>
      </div>

      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
        <div className="flex items-center space-x-2 text-sm text-neutral-600">
          <MapPin className="h-4 w-4" />
          <span>Cliquez sur les marqueurs • {filteredStations.length} borne(s) affichée(s)</span>
        </div>
      </div>
    </div>
  );
};

export default MapboxMap;