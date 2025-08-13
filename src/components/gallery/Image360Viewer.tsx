import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

interface Image360ViewerProps {
  images: string[];
  title: string;
  className?: string;
}

const Image360Viewer: React.FC<Image360ViewerProps> = ({ images, title, className = '' }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef<NodeJS.Timeout | null>(null);

  const placeholderImages = Array.from({ length: 36 }, (_, index) => 
    `https://images.pexels.com/photos/${116675 + (index % 10)}/pexels-photo-${116675 + (index % 10)}.jpeg?auto=compress&cs=tinysrgb&w=800&h=600`
  );

  const imageList = images.length > 0 ? images : placeholderImages;

  useEffect(() => {
    if (isAutoRotating) {
      autoRotateRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % imageList.length);
      }, 150);
    } else {
      if (autoRotateRef.current) {
        clearInterval(autoRotateRef.current);
      }
    }

    return () => {
      if (autoRotateRef.current) {
        clearInterval(autoRotateRef.current);
      }
    };
  }, [isAutoRotating, imageList.length]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setIsAutoRotating(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - startX;
    const sensitivity = 5;
    
    if (Math.abs(deltaX) > sensitivity) {
      const direction = deltaX > 0 ? 1 : -1;
      const newIndex = (currentImageIndex + direction + imageList.length) % imageList.length;
      setCurrentImageIndex(newIndex);
      setStartX(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setIsAutoRotating(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;

    const deltaX = e.touches[0].clientX - startX;
    const sensitivity = 5;
    
    if (Math.abs(deltaX) > sensitivity) {
      const direction = deltaX > 0 ? 1 : -1;
      const newIndex = (currentImageIndex + direction + imageList.length) % imageList.length;
      setCurrentImageIndex(newIndex);
      setStartX(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % imageList.length);
    setIsAutoRotating(false);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
    setIsAutoRotating(false);
  };

  const toggleAutoRotate = () => {
    setIsAutoRotating(!isAutoRotating);
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.5));
  };

  const resetZoom = () => {
    setZoom(1);
  };

  return (
    <div className={`relative bg-neutral-100 rounded-lg overflow-hidden ${className}`}>
      <div
        ref={containerRef}
        className="relative w-full h-96 cursor-grab active:cursor-grabbing select-none overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={imageList[currentImageIndex]}
          alt={`${title} - Vue ${currentImageIndex + 1}`}
          className="w-full h-full object-cover transition-transform duration-100"
          style={{ transform: `scale(${zoom})` }}
          draggable={false}
        />
        
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
          <div className="text-white text-center">
            <p className="text-lg font-semibold mb-2">Vue 360° Interactive</p>
            <p className="text-sm">Glissez pour faire tourner • Molette pour zoomer</p>
          </div>
        </div>
      </div>

      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <button
          onClick={toggleAutoRotate}
          className={`p-2 rounded-full shadow-lg transition-colors duration-200 ${
            isAutoRotating 
              ? 'bg-primary-500 text-white' 
              : 'bg-white text-neutral-700 hover:bg-neutral-100'
          }`}
          title={isAutoRotating ? 'Arrêter la rotation' : 'Rotation automatique'}
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        
        <button
          onClick={handleZoomIn}
          className="p-2 bg-white text-neutral-700 rounded-full shadow-lg hover:bg-neutral-100 transition-colors duration-200"
          title="Zoomer"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        
        <button
          onClick={handleZoomOut}
          className="p-2 bg-white text-neutral-700 rounded-full shadow-lg hover:bg-neutral-100 transition-colors duration-200"
          title="Dézoomer"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
      </div>

      <button
        onClick={prevImage}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 text-neutral-700 rounded-full shadow-lg hover:bg-white transition-colors duration-200"
        title="Image précédente"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      
      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 text-neutral-700 rounded-full shadow-lg hover:bg-white transition-colors duration-200"
        title="Image suivante"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
        {currentImageIndex + 1} / {imageList.length}
      </div>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex space-x-1 overflow-x-auto scrollbar-hide">
          {imageList.slice(0, 12).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentImageIndex(index);
                setIsAutoRotating(false);
              }}
              className={`w-2 h-2 rounded-full transition-colors duration-200 flex-shrink-0 ${
                index === currentImageIndex 
                  ? 'bg-primary-500' 
                  : 'bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Image360Viewer;