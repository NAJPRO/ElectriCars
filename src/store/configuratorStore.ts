import { create } from 'zustand';

export interface VehicleModel {
  id: string;
  name: string;
  price: number;
  range: number;
  acceleration: string;
}

export interface ColorOption {
  id: string;
  name: string;
  value: string;
  price: number;
}

export interface WheelOption {
  id: string;
  name: string;
  price: number;
  image?: string;
}

export interface ConfiguratorState {
  selectedModel: VehicleModel;
  selectedColor: ColorOption;
  selectedWheels: WheelOption;
  totalPrice: number;
  isExporting: boolean;
  
  // Actions
  setModel: (model: VehicleModel) => void;
  setColor: (color: ColorOption) => void;
  setWheels: (wheels: WheelOption) => void;
  calculateTotalPrice: () => void;
  setExporting: (isExporting: boolean) => void;
  exportConfiguration: () => Promise<void>;
}

// Données des modèles
export const vehicleModels: VehicleModel[] = [
  {
    id: 'model-s',
    name: 'ElectriCars Model S',
    price: 45000,
    range: 520,
    acceleration: '3.2s'
  },
  {
    id: 'model-x',
    name: 'ElectriCars Model X',
    price: 65000,
    range: 480,
    acceleration: '3.8s'
  },
  {
    id: 'model-r',
    name: 'ElectriCars Model R',
    price: 35000,
    range: 420,
    acceleration: '4.5s'
  }
];

// Données des couleurs
export const colorOptions: ColorOption[] = [
  {
    id: 'ocean-blue',
    name: 'Bleu Océan',
    value: '#00A8E8',
    price: 0
  },
  {
    id: 'passion-red',
    name: 'Rouge Passion',
    value: '#DC2626',
    price: 800
  },
  {
    id: 'diamond-black',
    name: 'Noir Diamant',
    value: '#1F2937',
    price: 1200
  },
  {
    id: 'pearl-white',
    name: 'Blanc Nacré',
    value: '#F8FAFC',
    price: 600
  }
];

// Données des jantes
export const wheelOptions: WheelOption[] = [
  {
    id: 'sport-19',
    name: 'Sport 19"',
    price: 0
  },
  {
    id: 'performance-21',
    name: 'Performance 21"',
    price: 1500
  }
];

export const useConfiguratorStore = create<ConfiguratorState>((set, get) => ({
  selectedModel: vehicleModels[0],
  selectedColor: colorOptions[0],
  selectedWheels: wheelOptions[0],
  totalPrice: vehicleModels[0].price,
  isExporting: false,

  setModel: (model) => {
    set({ selectedModel: model });
    get().calculateTotalPrice();
  },

  setColor: (color) => {
    set({ selectedColor: color });
    get().calculateTotalPrice();
  },

  setWheels: (wheels) => {
    set({ selectedWheels: wheels });
    get().calculateTotalPrice();
  },

  calculateTotalPrice: () => {
    const { selectedModel, selectedColor, selectedWheels } = get();
    const totalPrice = selectedModel.price + selectedColor.price + selectedWheels.price;
    set({ totalPrice });
  },

  setExporting: (isExporting) => {
    set({ isExporting });
  },

  exportConfiguration: async () => {
    const { setExporting } = get();
    setExporting(true);

    try {
      // Import html2canvas dynamically
      const html2canvas = (await import('html2canvas')).default;
      
      // Find the 3D viewer element
      const element = document.querySelector('.car-viewer-container') as HTMLElement;
      if (!element) {
        throw new Error('Élément du configurateur non trouvé');
      }

      // Generate canvas
      const canvas = await html2canvas(element, {
        backgroundColor: '#f8f9fa',
        scale: 2,
        useCORS: true,
        allowTaint: true
      });

      // Create download link
      const link = document.createElement('a');
      link.download = `electricars-configuration-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (error) {
      // Handle export error silently
    } finally {
      setExporting(false);
    }
  }
}));