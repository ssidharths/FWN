"use client";

import React, { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Text } from '@react-three/drei';
import { Group } from 'three';

// Component to load and animate the car model
function CarModel() {
  const groupRef = useRef<Group>(null!);
  const { scene } = useGLTF('/models/car/scene.gltf');

  // Clone the scene only if it's available.
  // This ensures useMemo doesn't try to clone an undefined scene.
  const clonedScene = useMemo(() => {
    if (scene) {
      return scene.clone();
    }
    return null; // Return null if scene is not yet loaded
  }, [scene]);

  // Animation logic
  useFrame((state) => {
    if (groupRef.current) {
      // Rotate the car slightly
      groupRef.current.rotation.y += 0.005;

      // Make it float subtly
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  // Only render the group and primitive if clonedScene is available
  if (!clonedScene) {
    return null;
  }

  return (
    <group ref={groupRef} scale={[0.5, 0.5, 0.5]} position={[0, -0.5, 0]}>
      <primitive object={clonedScene} />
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