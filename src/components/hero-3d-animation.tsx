"use client";

import React, { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Text } from '@react-three/drei';
import { Group, Mesh } from 'three';

// Component to load and animate the car model
function CarModel() {
  const groupRef = useRef<Group>(null!);
  const { scene } = useGLTF('/models/car/scene.gltf');

  const clonedScene = useMemo(() => {
    if (scene) {
      return scene.clone();
    }
    return null;
  }, [scene]);

  useFrame((state) => {
    if (groupRef.current) {
      // Removed rotation.y to make it look like it's moving straight
      // groupRef.current.rotation.y += 0.005;

      // Subtle vertical movement for a more dynamic feel, simulating road bumps
      groupRef.current.position.y = -0.5 + Math.sin(state.clock.elapsedTime * 5) * 0.02; // Faster, smaller bounce
    }
  });

  if (!clonedScene) {
    return null;
  }

  return (
    <group ref={groupRef} scale={[0.5, 0.5, 0.5]} position={[0, -0.5, 0]}>
      <primitive object={clonedScene} />
    </group>
  );
}

// Component for the moving road
function Road() {
  const meshRef = useRef<Mesh>(null!);
  useFrame((state) => {
    if (meshRef.current) {
      // Move the road backward to simulate forward movement
      meshRef.current.position.z = (state.clock.elapsedTime * 2) % 4; // Loop every 4 units
    }
  });

  return (
    <mesh ref={meshRef} rotation-x={-Math.PI / 2} position={[0, -0.7, 0]}>
      <planeGeometry args={[10, 10, 10, 10]} />
      <meshStandardMaterial color="#222222" /> {/* Dark road color */}
    </mesh>
  );
}

// Component for the pulsating AI sphere
function AIPulsingSphere() {
  const meshRef = useRef<Mesh>(null!);
  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.scale.set(scale, scale, scale);
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef} position={[1.5, 0.2, 0]}> {/* Position near the car, slightly above */}
      <sphereGeometry args={[0.3, 32, 32]} />
      <meshStandardMaterial emissive="#8A2BE2" emissiveIntensity={1.5} color="#8A2BE2" />
    </mesh>
  );
}

export function Hero3DAnimation() {
  useGLTF.preload('/models/car/scene.gltf');

  return (
    <Canvas camera={{ position: [0, 0.5, 3], fov: 75 }}> {/* Adjust camera position slightly */}
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      <Suspense fallback={<Text color="white" fontSize={0.5} position={[-1.5, 0, 0]}>Loading 3D Car...</Text>}>
        <CarModel />
        <Road />
        <AIPulsingSphere />
      </Suspense>
    </Canvas>
  );
}