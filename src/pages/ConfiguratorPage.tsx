import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Settings, Palette, Zap, Download, ChevronDown, ChevronUp } from 'lucide-react';
import { SketchPicker, ChromePicker, CompactPicker } from 'react-color';
import RealisticCarViewer from '../components/3d/RealisticCarViewer';
import { useConfiguratorStore, vehicleModels, wheelOptions } from '../store/configuratorStore';

const ConfiguratorPage: React.FC = () => {
  const {
    selectedModel,
    selectedColor,
    selectedWheels,
    totalPrice,
    isExporting,
    setModel,
    setColor,
    setWheels,
    exportConfiguration
  } = useConfiguratorStore();

  const [colorPickerType, setColorPickerType] = useState<'sketch' | 'chrome' | 'compact'>('sketch');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    model: true,
    color: true,
    wheels: true,
    summary: true
  });

  // Couleurs prédéfinies premium
  const premiumColors = [
    { name: 'Bleu Océan', value: '#00A8E8', price: 0 },
    { name: 'Rouge Passion', value: '#DC2626', price: 800 },
    { name: 'Noir Diamant', value: '#1F2937', price: 1200 },
    { name: 'Blanc Nacré', value: '#F8FAFC', price: 600 },
    { name: 'Vert Émeraude', value: '#059669', price: 900 },
    { name: 'Violet Royal', value: '#7C3AED', price: 1000 },
    { name: 'Orange Sunset', value: '#EA580C', price: 850 },
    { name: 'Gris Titanium', value: '#6B7280', price: 700 }
  ];

  // Dégradés suggérés
  const gradientColors = [
    { name: 'Dégradé Océan', value: 'linear-gradient(135deg, #00A8E8, #0EA5E9)', price: 1200 },
    { name: 'Dégradé Sunset', value: 'linear-gradient(135deg, #F59E0B, #EF4444)', price: 1200 },
    { name: 'Dégradé Nuit', value: 'linear-gradient(135deg, #1F2937, #4F46E5)', price: 1200 },
    { name: 'Dégradé Aurora', value: 'linear-gradient(135deg, #10B981, #3B82F6)', price: 1200 },
    { name: 'Dégradé Rose Gold', value: 'linear-gradient(135deg, #F472B6, #FBBF24)', price: 1200 },
    { name: 'Dégradé Mystique', value: 'linear-gradient(135deg, #8B5CF6, #EC4899)', price: 1200 }
  ];

  const handleColorChange = (color: any) => {
    const newColor = {
      id: 'custom',
      name: `Couleur personnalisée (${color.hex})`,
      value: color.hex,
      price: 500
    };
    setColor(newColor);
  };

  const handlePremiumColorSelect = (color: any) => {
    setColor({
      id: color.name.toLowerCase().replace(/\s+/g, '-'),
      name: color.name,
      value: color.value,
      price: color.price
    });
    setShowColorPicker(false);
  };

  const handleGradientSelect = (gradient: any) => {
    setColor({
      id: gradient.name.toLowerCase().replace(/\s+/g, '-'),
      name: gradient.name,
      value: gradient.value,
      price: gradient.price
    });
    setShowColorPicker(false);
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const renderColorPicker = () => {
    const currentColor = selectedColor.value.startsWith('linear-gradient') 
      ? '#00A8E8' 
      : selectedColor.value;

    switch (colorPickerType) {
      case 'chrome':
        return (
          <ChromePicker
            color={currentColor}
            onChange={handleColorChange}
            disableAlpha={false}
          />
        );
      case 'compact':
        return (
          <CompactPicker
            color={currentColor}
            onChange={handleColorChange}
          />
        );
      default:
        return (
          <SketchPicker
            color={currentColor}
            onChange={handleColorChange}
            disableAlpha={false}
          />
        );
    }
  };

  return (
    <>
      <Helmet>
        <title>Configurateur 3D ElectriCars - Personnalisez votre véhicule électrique</title>
        <meta name="description" content="Configurateur 3D interactif ElectriCars. Personnalisez couleurs, jantes et options de votre véhicule électrique premium en temps réel. Milliers de combinaisons possibles." />
        <meta name="keywords" content="configurateur 3D, personnalisation voiture électrique, ElectriCars configurateur, couleurs véhicule, jantes premium" />
        <link rel="canonical" href="https://marvelous-taffy-49f7e6.netlify.app/configurateur" />
      </Helmet>
      
      <div className="bg-neutral-50">
      {/* Header */}
      <section className="bg-white border-b border-neutral-200 section-padding">
        <div className="container-max">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Configurateur 3D Interactif</h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Personnalisez votre véhicule électrique en temps réel avec notre configurateur interactif 3D.
            </p>
          </div>
        </div>
      </section>

      {/* Configurator Content */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-8">
            {/* 3D Viewer - Fixed */}
            <div className="xl:col-span-2 order-1 xl:order-1">
              <div className="card p-0 overflow-hidden sticky top-4" style={{ height: 'calc(100vh - 120px)' }}>
                <div className="h-full w-full relative">
                  <RealisticCarViewer className="w-full h-full" />
                </div>
              </div>
            </div>

            {/* Configuration Panel - Scrollable */}
            <div className="order-2 xl:order-2">
              <div 
                className="overflow-y-auto custom-scrollbar space-y-4 lg:space-y-6 pr-2" 
                style={{ maxHeight: 'calc(100vh - 120px)' }}
              >
                {/* Model Selection */}
                <div className="card">
                  <button
                    onClick={() => toggleSection('model')}
                    className="w-full flex items-center justify-between mb-4"
                  >
                    <h3 className="text-lg font-bold flex items-center">
                      <Settings className="h-5 w-5 mr-2 text-primary-500" />
                      Modèle
                    </h3>
                    {expandedSections.model ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                  
                  {expandedSections.model && (
                    <div className="space-y-3">
                      {vehicleModels.map((model) => (
                        <button
                          key={model.id}
                          onClick={() => setModel(model)}
                          className={`w-full p-3 text-left rounded-lg font-medium transition-all duration-200 ${
                            selectedModel.id === model.id
                              ? 'border-2 border-primary-500 bg-primary-50 text-primary-700 scale-105'
                              : 'border border-neutral-300 hover:border-primary-500 hover:scale-102'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="font-semibold text-sm lg:text-base">{model.name}</div>
                              <div className="text-xs lg:text-sm text-neutral-500">
                                {model.range}km • 0-100: {model.acceleration}
                              </div>
                            </div>
                            <span className="text-xs lg:text-sm font-normal">{model.price.toLocaleString()}€</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Advanced Color Selection */}
                <div className="card">
                  <button
                    onClick={() => toggleSection('color')}
                    className="w-full flex items-center justify-between mb-4"
                  >
                    <h3 className="text-lg font-bold flex items-center">
                      <Palette className="h-5 w-5 mr-2 text-primary-500" />
                      Couleur Avancée
                    </h3>
                    {expandedSections.color ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                  
                  {expandedSections.color && (
                    <div className="space-y-4">
                      {/* Couleur actuelle */}
                      <div className="p-3 bg-neutral-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-12 h-12 rounded-lg border-2 border-neutral-300 shadow-sm"
                            style={{ 
                              background: selectedColor.value.startsWith('linear-gradient') 
                                ? selectedColor.value 
                                : selectedColor.value 
                            }}
                          ></div>
                          <div>
                            <div className="font-semibold text-sm lg:text-base truncate">{selectedColor.name}</div>
                            <div className="text-xs lg:text-sm text-neutral-500 truncate">
                              {selectedColor.value.startsWith('linear-gradient') 
                                ? 'Dégradé personnalisé' 
                                : selectedColor.value.toUpperCase()}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Type de sélecteur */}
                      <div>
                        <label className="block text-sm font-medium mb-2">Type de sélecteur</label>
                        <select
                          value={colorPickerType}
                          onChange={(e) => setColorPickerType(e.target.value as any)}
                          className="w-full p-2 border border-neutral-300 rounded-md"
                        >
                          <option value="sketch">Avancé (Sketch)</option>
                          <option value="chrome">Chrome</option>
                          <option value="compact">Compact</option>
                        </select>
                      </div>

                      {/* Couleurs prédéfinies */}
                      <div>
                        <label className="block text-sm font-medium mb-2">Couleurs Premium</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {premiumColors.map((color) => (
                            <button
                              key={color.name}
                              onClick={() => handlePremiumColorSelect(color)}
                              className={`p-2 rounded-lg transition-all duration-200 ${
                                selectedColor.value === color.value
                                  ? 'ring-2 ring-primary-500 scale-110'
                                  : 'hover:scale-105'
                              }`}
                              title={`${color.name} - ${color.price === 0 ? 'Incluse' : `+${color.price}€`}`}
                            >
                              <div 
                                className="w-6 h-6 sm:w-8 sm:h-8 rounded-md border border-neutral-300 shadow-sm mx-auto"
                                style={{ backgroundColor: color.value }}
                              ></div>
                              <div className="text-xs mt-1 text-center">
                                {color.price === 0 ? 'Incluse' : `+${color.price}€`}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Dégradés */}
                      <div>
                        <label className="block text-sm font-medium mb-2">Dégradés Exclusifs</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {gradientColors.map((gradient) => (
                            <button
                              key={gradient.name}
                              onClick={() => handleGradientSelect(gradient)}
                              className={`p-2 rounded-lg transition-all duration-200 ${
                                selectedColor.value === gradient.value
                                  ? 'ring-2 ring-primary-500 scale-105'
                                  : 'hover:scale-102'
                              }`}
                              title={`${gradient.name} - +${gradient.price}€`}
                            >
                              <div 
                                className="w-full h-4 sm:h-6 rounded-md border border-neutral-300 shadow-sm"
                                style={{ background: gradient.value }}
                              ></div>
                              <div className="text-xs mt-1 text-center">
                                +{gradient.price}€
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Sélecteur de couleur personnalisé */}
                      <div>
                        <button
                          onClick={() => setShowColorPicker(!showColorPicker)}
                          className="btn-secondary w-full"
                        >
                          {showColorPicker ? 'Masquer' : 'Couleur personnalisée (+500€)'}
                        </button>
                        
                        {showColorPicker && (
                          <div className="mt-4 flex justify-center overflow-x-auto">
                            {renderColorPicker()}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Wheels Selection */}
                <div className="card">
                  <button
                    onClick={() => toggleSection('wheels')}
                    className="w-full flex items-center justify-between mb-4"
                  >
                    <h3 className="text-lg font-bold flex items-center">
                      <Zap className="h-5 w-5 mr-2 text-primary-500" />
                      Jantes
                    </h3>
                    {expandedSections.wheels ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                  
                  {expandedSections.wheels && (
                    <div className="space-y-3">
                      {wheelOptions.map((wheel) => (
                        <button
                          key={wheel.id}
                          onClick={() => setWheels(wheel)}
                          className={`w-full p-3 text-left rounded-lg font-medium transition-all duration-200 ${
                            selectedWheels.id === wheel.id
                              ? 'border-2 border-primary-500 bg-primary-50 text-primary-700 scale-105'
                              : 'border border-neutral-300 hover:border-primary-500 hover:scale-102'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-3">
                              <div className={`w-8 h-8 rounded-full border-2 ${
                                wheel.id === 'performance-21' 
                                  ? 'bg-neutral-800 border-neutral-600' 
                                  : 'bg-neutral-600 border-neutral-400'
                              }`}>
                                {wheel.id === 'performance-21' && (
                                  <div className="w-3 h-3 bg-neutral-400 rounded-full mx-auto mt-1"></div>
                                )}
                              </div>
                              <span className="text-sm lg:text-base">{wheel.name}</span>
                            </div>
                            <span className="text-xs lg:text-sm font-normal">
                              {wheel.price === 0 ? 'Incluses' : `+${wheel.price.toLocaleString()}€`}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Export Button */}
                <div className="card">
                  <button
                    onClick={exportConfiguration}
                    disabled={isExporting}
                    className="btn-primary w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed text-sm lg:text-base"
                  >
                    {isExporting ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent mr-2"></div>
                        Export en cours...
                      </>
                    ) : (
                      <>
                        <Download className="h-5 w-5 mr-2" />
                        Exporter en PNG
                      </>
                    )}
                  </button>
                </div>

                {/* Summary */}
                <div className="card bg-secondary-50">
                  <button
                    onClick={() => toggleSection('summary')}
                    className="w-full flex items-center justify-between mb-4"
                  >
                    <h3 className="text-lg font-bold">Récapitulatif</h3>
                    {expandedSections.summary ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                  
                  {expandedSections.summary && (
                    <>
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between">
                          <span className="text-sm lg:text-base truncate pr-2">{selectedModel.name}</span>
                          <span className="font-medium text-sm lg:text-base">{selectedModel.price.toLocaleString()}€</span>
                        </div>
                        <div className="flex justify-between text-sm text-neutral-600">
                          <span className="truncate pr-2">Couleur {selectedColor.name}</span>
                          <span>{selectedColor.price === 0 ? 'Incluse' : `+${selectedColor.price}€`}</span>
                        </div>
                        <div className="flex justify-between text-sm text-neutral-600">
                          <span className="truncate pr-2">Jantes {selectedWheels.name}</span>
                          <span>{selectedWheels.price === 0 ? 'Incluses' : `+${selectedWheels.price.toLocaleString()}€`}</span>
                        </div>
                      </div>
                      <hr className="border-neutral-300 mb-4" />
                      <div className="flex justify-between text-base lg:text-lg font-bold">
                        <span>Total</span>
                        <span className="text-primary-500">{totalPrice.toLocaleString()}€</span>
                      </div>
                      <button className="btn-secondary w-full mt-6 text-sm lg:text-base">
                        Demander un devis
                      </button>
                    </>
                  )}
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

export default ConfiguratorPage;