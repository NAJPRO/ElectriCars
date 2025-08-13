export interface Vehicle {
  id: string;
  name: string;
  model: string;
  price: number;
  range: number;
  acceleration: string;
  maxSpeed: number;
  images: string[];
  description: string;
}

export interface ChargingStation {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  connectorTypes: string[];
  power: number;
  availability: 'available' | 'occupied' | 'maintenance';
}

export interface VehicleConfiguration {
  vehicleId: string;
  color: string;
  wheels: string;
  options: string[];
}