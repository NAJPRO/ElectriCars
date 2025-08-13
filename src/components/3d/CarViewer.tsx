import React, { useRef, useState } from 'react';
import { RotateCcw, Download } from 'lucide-react';
import { useConfiguratorStore } from '../../store/configuratorStore';

// Composant de voiture en CSS 3D avec support des jantes
const CSS3DCar: React.FC<{ color?: string; wheelType?: string }> = ({ 
  color = '#00A8E8', 
  wheelType = 'sport-19' 
}) => {
  const getWheelStyle = (type: string) => {
    const baseStyle = {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      position: 'absolute' as const,
      border: '3px solid #444',
      boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)'
    };

    switch (type) {
      case 'performance-21':
        return {
          ...baseStyle,
          width: '45px',
          height: '45px',
          backgroundColor: '#1a1a1a',
          border: '4px solid #666',
          boxShadow: 'inset 0 0 15px rgba(0,0,0,0.7), 0 0 10px rgba(255,255,255,0.2)'
        };
      default: // sport-19
        return {
          ...baseStyle,
          backgroundColor: '#2a2a2a'
        };
    }
  };

  const wheelStyle = getWheelStyle(wheelType);
  const wheelOffset = wheelType === 'performance-21' ? -2.5 : 0;

  return (
    <div className="car-container" style={{ 
      transform: 'rotateX(-10deg) rotateY(0deg)',
      transformStyle: 'preserve-3d',
      width: '300px',
      height: '150px',
      margin: '0 auto',
      position: 'relative'
    }}>
      {/* Carrosserie principale */}
      <div 
        className="car-body"
        style={{
          width: '300px',
          height: '80px',
          backgroundColor: color,
          borderRadius: '20px',
          position: 'absolute',
          top: '35px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          transform: 'translateZ(0px)',
          transition: 'background-color 0.3s ease'
        }}
      />
      
      {/* Toit */}
      <div 
        className="car-roof"
        style={{
          width: '200px',
          height: '60px',
          backgroundColor: color,
          borderRadius: '15px 15px 5px 5px',
          position: 'absolute',
          top: '15px',
          left: '50px',
          transform: 'translateZ(1px)',
          filter: 'brightness(0.9)',
          transition: 'background-color 0.3s ease'
        }}
      />
      
      {/* Pare-brise avant */}
      <div 
        className="windshield-front"
        style={{
          width: '80px',
          height: '50px',
          backgroundColor: 'rgba(135, 206, 235, 0.7)',
          borderRadius: '10px',
          position: 'absolute',
          top: '20px',
          left: '180px',
          transform: 'translateZ(2px) rotateY(-10deg)',
          border: '2px solid rgba(255,255,255,0.3)'
        }}
      />
      
      {/* Pare-brise arrière */}
      <div 
        className="windshield-rear"
        style={{
          width: '80px',
          height: '50px',
          backgroundColor: 'rgba(135, 206, 235, 0.7)',
          borderRadius: '10px',
          position: 'absolute',
          top: '20px',
          left: '40px',
          transform: 'translateZ(2px) rotateY(10deg)',
          border: '2px solid rgba(255,255,255,0.3)'
        }}
      />
      
      {/* Roues avec styles dynamiques */}
      <div 
        className="wheel wheel-fl"
        style={{
          ...wheelStyle,
          top: `${90 + wheelOffset}px`,
          left: `${60 + wheelOffset}px`,
        }}
      >
        {wheelType === 'performance-21' && (
          <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: '#888',
            borderRadius: '50%',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)'
          }} />
        )}
      </div>
      <div 
        className="wheel wheel-fr"
        style={{
          ...wheelStyle,
          top: `${90 + wheelOffset}px`,
          left: `${200 + wheelOffset}px`,
        }}
      >
        {wheelType === 'performance-21' && (
          <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: '#888',
            borderRadius: '50%',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)'
          }} />
        )}
      </div>
      
      {/* Phares avant */}
      <div 
        className="headlight-left"
        style={{
          width: '15px',
          height: '15px',
          backgroundColor: '#ffffff',
          borderRadius: '50%',
          position: 'absolute',
          top: '45px',
          left: '285px',
          boxShadow: '0 0 10px rgba(255,255,255,0.8)',
          transform: 'translateZ(3px)'
        }}
      />
      <div 
        className="headlight-right"
        style={{
          width: '15px',
          height: '15px',
          backgroundColor: '#ffffff',
          borderRadius: '50%',
          position: 'absolute',
          top: '65px',
          left: '285px',
          boxShadow: '0 0 10px rgba(255,255,255,0.8)',
          transform: 'translateZ(3px)'
        }}
      />
      
      {/* Feux arrière */}
      <div 
        className="taillight-left"
        style={{
          width: '12px',
          height: '12px',
          backgroundColor: '#ff0000',
          borderRadius: '50%',
          position: 'absolute',
          top: '45px',
          left: '0px',
          boxShadow: '0 0 8px rgba(255,0,0,0.6)',
          transform: 'translateZ(3px)'
        }}
      />
      <div 
        className="taillight-right"
        style={{
          width: '12px',
          height: '12px',
          backgroundColor: '#ff0000',
          borderRadius: '50%',
          position: 'absolute',
          top: '65px',
          left: '0px',
          boxShadow: '0 0 8px rgba(255,0,0,0.6)',
          transform: 'translateZ(3px)'
        }}
      />
    </div>
  );
};

interface CarViewerProps {
  className?: string;
}

const CarViewer: React.FC<CarViewerProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: -10, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });

  const { selectedColor, selectedWheels, isExporting, exportConfiguration } = useConfiguratorStore();

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - lastMousePos.x;
    const deltaY = e.clientY - lastMousePos.y;

    setRotation(prev => ({
      x: Math.max(-30, Math.min(10, prev.x - deltaY * 0.5)),
      y: prev.y + deltaX * 0.5
    }));

    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const resetView = () => {
    setRotation({ x: -10, y: 0 });
  };

  return (
    <div className={`w-full h-full ${className}`}>
      <div 
        ref={containerRef}
        className="car-viewer-container w-full h-full bg-gradient-to-b from-neutral-100 to-neutral-200 rounded-lg flex items-center justify-center cursor-grab active:cursor-grabbing relative overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ perspective: '1000px' }}
      >
        {/* Grille de fond */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-20 grid-rows-12 h-full w-full">
            {Array.from({ length: 240 }).map((_, i) => (
              <div key={i} className="border border-neutral-300"></div>
            ))}
          </div>
        </div>

        {/* Voiture 3D */}
        <div 
          style={{ 
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transformStyle: 'preserve-3d',
            transition: isDragging ? 'none' : 'transform 0.3s ease-out'
          }}
        >
          <CSS3DCar color={selectedColor.value} wheelType={selectedWheels.id} />
        </div>

        {/* Contrôles */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center space-x-2 text-sm text-neutral-600">
            <RotateCcw className="h-4 w-4" />
            <span>Cliquez et glissez pour faire tourner</span>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <button
            onClick={resetView}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors duration-200"
            title="Remettre à zéro la vue"
          >
            <RotateCcw className="h-4 w-4 text-neutral-600" />
          </button>
          
          <button
            onClick={exportConfiguration}
            disabled={isExporting}
            className="p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Exporter en PNG"
          >
            {isExporting ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            ) : (
              <Download className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Indicateur de couleur actuelle */}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <div 
              className="w-4 h-4 rounded-full border border-neutral-300"
              style={{ backgroundColor: selectedColor.value }}
            ></div>
            <span className="text-sm font-medium">{selectedColor.name}</span>
          </div>
        </div>

        {/* Indicateur de jantes actuelles */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-neutral-600 border border-neutral-300"></div>
            <span className="text-sm font-medium">{selectedWheels.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarViewer;