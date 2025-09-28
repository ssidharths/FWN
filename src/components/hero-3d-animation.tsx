"use client";

import React, { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Text } from '@react-three/drei';
import { Group } from 'three'; // Corrected import syntax

// Component to load and animate the car model
function CarModel() {
  const groupRef = useRef<Group>(null!);
  const { scene } = useGLTF('/models/car/scene.gltf'); // Load your GLTF model

  // Explicitly check if scene is loaded before proceeding
  // This acts as an additional safeguard, though Suspense should ideally handle initial loading
  if (!scene) {
    console.warn("CarModel: scene is not yet loaded, returning null.");
    return null; // Render nothing until scene is available
  }

  // Clone the scene to ensure it's a unique instance for this component
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  // Animation logic
  useFrame((state) => {
    if (groupRef.current) {
      // Rotate the car slightly
      groupRef.current.rotation.y += 0.005;

      // Make it float subtly
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef} dispose={null} scale={[0.5, 0.5, 0.5]} position={[0, -0.5, 0]}>
      <primitive object={clonedScene} /> {/* Use the cloned scene */}
    </group>
  );
}

export function Hero3DAnimation() {
  // Preload the GLTF model to ensure it's fetched and cached as early as possible
  useGLTF.preload('/models/car/scene.gltf');

  return (
    <Canvas camera={{ position: [0, 0, 3], fov: 75 }}>
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      <Suspense fallback={<Text color="white" fontSize={0.5} position={[-1.5, 0, 0]}>Loading 3D Car...</Text>}>
        <CarModel />
      </Suspense>
    </Canvas>
  );
}