import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { RotateCcw, Download } from 'lucide-react';
import { useConfiguratorStore } from '../../store/configuratorStore';

const RealisticCar: React.FC<{ color: string; wheelType: string }> = ({ color, wheelType }) => {
  const carRef = useRef<THREE.Group>(null);
  const { scene } = useThree();

  useEffect(() => {
    if (!carRef.current) return;

    while (carRef.current.children.length > 0) {
      carRef.current.remove(carRef.current.children[0]);
    }

    const bodyGeometry = new THREE.BoxGeometry(4, 1.2, 1.8);
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: color,
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.set(0, 0.6, 0);
    carRef.current.add(body);

    const roofGeometry = new THREE.BoxGeometry(2.5, 0.8, 1.6);
    const roofMaterial = new THREE.MeshPhysicalMaterial({
      color: color,
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const roof = new THREE.Mesh(roofGeometry, roofMaterial);
    roof.position.set(-0.2, 1.6, 0);
    carRef.current.add(roof);

    const hoodGeometry = new THREE.BoxGeometry(1.2, 0.3, 1.6);
    const hoodMaterial = new THREE.MeshPhysicalMaterial({
      color: color,
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const hood = new THREE.Mesh(hoodGeometry, hoodMaterial);
    hood.position.set(1.4, 0.75, 0);
    carRef.current.add(hood);

    const trunkGeometry = new THREE.BoxGeometry(1, 0.3, 1.6);
    const trunkMaterial = new THREE.MeshPhysicalMaterial({
      color: color,
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.set(-1.5, 0.75, 0);
    carRef.current.add(trunk);

    const windowMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x87ceeb,
      transparent: true,
      opacity: 0.3,
      transmission: 0.9,
      roughness: 0,
      metalness: 0,
    });

    const frontWindshieldGeometry = new THREE.PlaneGeometry(1.6, 0.8);
    const frontWindshield = new THREE.Mesh(frontWindshieldGeometry, windowMaterial);
    frontWindshield.position.set(0.8, 1.6, 0);
    frontWindshield.rotation.x = -0.2;
    carRef.current.add(frontWindshield);

    const rearWindshieldGeometry = new THREE.PlaneGeometry(1.6, 0.8);
    const rearWindshield = new THREE.Mesh(rearWindshieldGeometry, windowMaterial);
    rearWindshield.position.set(-0.8, 1.6, 0);
    rearWindshield.rotation.x = 0.2;
    carRef.current.add(rearWindshield);

    const sideWindowGeometry = new THREE.PlaneGeometry(1.2, 0.6);
    const leftWindow = new THREE.Mesh(sideWindowGeometry, windowMaterial);
    leftWindow.position.set(-0.2, 1.5, 0.81);
    leftWindow.rotation.y = Math.PI / 2;
    carRef.current.add(leftWindow);

    const rightWindow = new THREE.Mesh(sideWindowGeometry, windowMaterial);
    rightWindow.position.set(-0.2, 1.5, -0.81);
    rightWindow.rotation.y = -Math.PI / 2;
    carRef.current.add(rightWindow);

    const wheelRadius = wheelType === 'performance-21' ? 0.35 : 0.3;
    const wheelWidth = wheelType === 'performance-21' ? 0.25 : 0.2;
    
    const wheelGeometry = new THREE.CylinderGeometry(wheelRadius, wheelRadius, wheelWidth, 32);
    const tireMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1a1a1a,
      roughness: 0.9,
      metalness: 0.1,
    });

    const rimMaterial = new THREE.MeshPhysicalMaterial({
      color: wheelType === 'performance-21' ? 0x666666 : 0x888888,
      metalness: 0.9,
      roughness: 0.1,
    });

    const wheelPositions = [
      [1.3, 0.3, 1.1],   // Avant gauche
      [1.3, 0.3, -1.1],  // Avant droite
      [-1.3, 0.3, 1.1],  // Arrière gauche
      [-1.3, 0.3, -1.1], // Arrière droite
    ];

    wheelPositions.forEach(([x, y, z]) => {
      const wheel = new THREE.Mesh(wheelGeometry, tireMaterial);
      wheel.position.set(x, y, z);
      wheel.rotation.z = Math.PI / 2;
      carRef.current.add(wheel);

      const rimGeometry = new THREE.CylinderGeometry(wheelRadius * 0.7, wheelRadius * 0.7, wheelWidth * 0.8, 32);
      const rim = new THREE.Mesh(rimGeometry, rimMaterial);
      rim.position.set(x, y, z);
      rim.rotation.z = Math.PI / 2;
      carRef.current.add(rim);

      if (wheelType === 'performance-21') {
        for (let i = 0; i < 5; i++) {
          const spokeGeometry = new THREE.BoxGeometry(0.05, wheelRadius * 0.6, 0.02);
          const spoke = new THREE.Mesh(spokeGeometry, rimMaterial);
          spoke.position.set(x, y, z);
          spoke.rotation.z = (Math.PI / 2) + (i * Math.PI * 2 / 5);
          carRef.current.add(spoke);
        }
      }
    });

    const headlightGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const headlightMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.9,
    });

    const leftHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
    leftHeadlight.position.set(2.1, 0.8, 0.6);
    carRef.current.add(leftHeadlight);

    const rightHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
    rightHeadlight.position.set(2.1, 0.8, -0.6);
    carRef.current.add(rightHeadlight);

    const taillightGeometry = new THREE.SphereGeometry(0.12, 16, 16);
    const taillightMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xff0000,
      emissive: 0xff0000,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.8,
    });

    const leftTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    leftTaillight.position.set(-2.1, 0.7, 0.6);
    carRef.current.add(leftTaillight);

    const rightTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
    rightTaillight.position.set(-2.1, 0.7, -0.6);
    carRef.current.add(rightTaillight);

    const mirrorGeometry = new THREE.BoxGeometry(0.1, 0.08, 0.15);
    const mirrorMaterial = new THREE.MeshPhysicalMaterial({
      color: color,
      metalness: 0.9,
      roughness: 0.1,
    });

    const leftMirror = new THREE.Mesh(mirrorGeometry, mirrorMaterial);
    leftMirror.position.set(0.5, 1.3, 1.0);
    carRef.current.add(leftMirror);

    const rightMirror = new THREE.Mesh(mirrorGeometry, mirrorMaterial);
    rightMirror.position.set(0.5, 1.3, -1.0);
    carRef.current.add(rightMirror);

    const handleGeometry = new THREE.BoxGeometry(0.3, 0.05, 0.05);
    const handleMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x888888,
      metalness: 0.9,
      roughness: 0.1,
    });

    const handles = [
      [0.2, 0.8, 0.91],   // Gauche avant
      [0.2, 0.8, -0.91],  // Droite avant
      [-0.8, 0.8, 0.91],  // Gauche arrière
      [-0.8, 0.8, -0.91], // Droite arrière
    ];

    handles.forEach(([x, y, z]) => {
      const handle = new THREE.Mesh(handleGeometry, handleMaterial);
      handle.position.set(x, y, z);
      carRef.current.add(handle);
    });

  }, [color, wheelType]);

  useFrame((state) => {
    if (carRef.current) {
      carRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.02;
    }
  });

  return <group ref={carRef} />;
};

interface RealisticCarViewerProps {
  className?: string;
}

const RealisticCarViewer: React.FC<RealisticCarViewerProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const { selectedColor, selectedWheels, exportConfiguration } = useConfiguratorStore();

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportConfiguration();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className={`w-full h-full ${className}`} ref={containerRef}>
      <div className="car-viewer-container w-full h-full bg-gradient-to-b from-neutral-100 to-neutral-300 rounded-lg relative overflow-hidden">
        <Canvas
          camera={{ position: [5, 3, 5], fov: 50 }}
          shadows
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-10, 10, -10]} intensity={0.5} />
          <spotLight
            position={[0, 10, 0]}
            angle={0.3}
            penumbra={1}
            intensity={0.5}
            castShadow
          />

          <Environment preset="city" />
          
          <RealisticCar color={selectedColor.value} wheelType={selectedWheels.id} />
          
          <ContactShadows
            position={[0, -0.1, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
          />
          
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={15}
            minPolarAngle={0}
            maxPolarAngle={Math.PI / 2}
            autoRotate={false}
            autoRotateSpeed={0.5}
          />
        </Canvas>

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center space-x-2 text-sm text-neutral-600">
            <RotateCcw className="h-4 w-4" />
            <span>Cliquez et glissez pour faire tourner • Molette pour zoomer</span>
          </div>
        </div>

        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <button
            onClick={handleExport}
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

        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <div 
              className="w-4 h-4 rounded-full border border-neutral-300"
              style={{ backgroundColor: selectedColor.value }}
            ></div>
            <span className="text-sm font-medium">{selectedColor.name}</span>
          </div>
        </div>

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

export default RealisticCarViewer;