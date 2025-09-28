"use client";

import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Text } from '@react-three/drei'; // Import Text
import { Group } from 'three';

// Component to load and animate the car model
function CarModel() {
  const groupRef = useRef<Group>(null!);
  const { scene } = useGLTF('/models/car/scene.gltf'); // Load your GLTF model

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
      <primitive object={scene} />
    </group>
  );
}

export function Hero3DAnimation() {
  return (
    <Canvas camera={{ position: [0, 0, 3], fov: 75 }}>
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      <Suspense fallback={<Text color="white" fontSize={0.5} position={[-1.5, 0, 0]}>Loading 3D Car...</Text>}> {/* Use Text from @react-three/drei */}
        <CarModel />
      </Suspense>
    </Canvas>
  );
}