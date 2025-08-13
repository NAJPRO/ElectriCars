import { create } from 'zustand';

export interface ChargingStation {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  connectorTypes: string[];
  power: number;
  availability: 'available' | 'occupied' | 'maintenance';
  distance?: number;
}

export interface MapFilters {
  connectorTypes: string[];
  minPower: number;
  availability: string[];
}

export interface MapState {
  stations: ChargingStation[];
  filteredStations: ChargingStation[];
  selectedStation: ChargingStation | null;
  filters: MapFilters;
  userLocation: { lat: number; lng: number } | null;
  isCalculatingRoute: boolean;
  
  // Actions
  setStations: (stations: ChargingStation[]) => void;
  setSelectedStation: (station: ChargingStation | null) => void;
  setFilters: (filters: Partial<MapFilters>) => void;
  applyFilters: () => void;
  setUserLocation: (location: { lat: number; lng: number } | null) => void;
  calculateRoute: (stationId: string) => Promise<void>;
  setCalculatingRoute: (isCalculating: boolean) => void;
}

// Données des bornes de recharge
export const mockStations: ChargingStation[] = [
  {
    id: '1',
    name: 'Tesla Supercharger Champs-Élysées',
    address: '123 Avenue des Champs-Élysées, Paris',
    latitude: 48.8738,
    longitude: 2.2950,
    power: 150,
    availability: 'available',
    connectorTypes: ['Type 2', 'CCS']
  },
  {
    id: '2',
    name: 'Ionity Paris Nord',
    address: '45 Rue de Rivoli, Paris',
    latitude: 48.8566,
    longitude: 2.3522,
    power: 350,
    availability: 'occupied',
    connectorTypes: ['CCS', 'CHAdeMO']
  },
  {
    id: '3',
    name: 'ChargePoint Montparnasse',
    address: '78 Boulevard du Montparnasse, Paris',
    latitude: 48.8434,
    longitude: 2.3265,
    power: 22,
    availability: 'available',
    connectorTypes: ['Type 2']
  },
  {
    id: '4',
    name: 'Belib République',
    address: '12 Place de la République, Paris',
    latitude: 48.8676,
    longitude: 2.3631,
    power: 7,
    availability: 'maintenance',
    connectorTypes: ['Type 2']
  },
  {
    id: '5',
    name: 'Total Energies Bastille',
    address: '34 Boulevard Beaumarchais, Paris',
    latitude: 48.8555,
    longitude: 2.3665,
    power: 50,
    availability: 'available',
    connectorTypes: ['CCS', 'Type 2']
  },
  {
    id: '6',
    name: 'Fastned Porte de Versailles',
    address: '1 Place de la Porte de Versailles, Paris',
    latitude: 48.8280,
    longitude: 2.2890,
    power: 300,
    availability: 'available',
    connectorTypes: ['CCS', 'CHAdeMO']
  },
  {
    id: '7',
    name: 'Allego La Défense',
    address: '110 Esplanade du Général de Gaulle, La Défense',
    latitude: 48.8917,
    longitude: 2.2364,
    power: 175,
    availability: 'occupied',
    connectorTypes: ['CCS', 'Type 2']
  }
];

export const useMapStore = create<MapState>((set, get) => ({
  stations: mockStations,
  filteredStations: mockStations,
  selectedStation: null,
  filters: {
    connectorTypes: [],
    minPower: 0,
    availability: []
  },
  userLocation: null,
  isCalculatingRoute: false,

  setStations: (stations) => {
    set({ stations, filteredStations: stations });
  },

  setSelectedStation: (station) => {
    set({ selectedStation: station });
  },

  setFilters: (newFilters) => {
    const { filters } = get();
    const updatedFilters = { ...filters, ...newFilters };
    set({ filters: updatedFilters });
    get().applyFilters();
  },

  applyFilters: () => {
    const { stations, filters } = get();
    
    const filtered = stations.filter(station => {
      // Filter by connector types
      if (filters.connectorTypes.length > 0) {
        const hasMatchingConnector = station.connectorTypes.some(type => 
          filters.connectorTypes.includes(type)
        );
        if (!hasMatchingConnector) return false;
      }

      // Filter by minimum power
      if (filters.minPower > 0 && station.power < filters.minPower) {
        return false;
      }

      // Filter by availability
      if (filters.availability.length > 0 && !filters.availability.includes(station.availability)) {
        return false;
      }

      return true;
    });

    set({ filteredStations: filtered });
  },

  setUserLocation: (location) => {
    set({ userLocation: location });
  },

  calculateRoute: async (stationId) => {
    const { setCalculatingRoute, stations, userLocation } = get();
    setCalculatingRoute(true);

    try {
      const station = stations.find(s => s.id === stationId);
      if (!station) {
        throw new Error('Station non trouvée');
      }

      if (!userLocation) {
        throw new Error('Position utilisateur non disponible');
      }

      // Simulate route calculation delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Calculate approximate distance (simplified)
      const distance = Math.sqrt(
        Math.pow(station.latitude - userLocation.lat, 2) + 
        Math.pow(station.longitude - userLocation.lng, 2)
      ) * 111; // Rough conversion to km

      // Update station with distance
      const updatedStations = stations.map(s => 
        s.id === stationId ? { ...s, distance: Math.round(distance * 10) / 10 } : s
      );

      set({ stations: updatedStations });
      get().applyFilters();

      // Show success message
      // Route calculated successfully

    } catch (error) {
      // Handle route calculation error
    } finally {
      setCalculatingRoute(false);
    }
  },

  setCalculatingRoute: (isCalculating) => {
    set({ isCalculatingRoute: isCalculating });
  }
}));