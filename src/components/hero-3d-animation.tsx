"use client";

import React, { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Text } from '@react-three/drei';
import { Group, Mesh, MeshStandardMaterial } from 'three'; // Import MeshStandardMaterial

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
      // Subtle vertical movement for a more dynamic feel, simulating road bumps
      groupRef.current.position.y = -0.5 + Math.sin(state.clock.elapsedTime * 5) * 0.02; // Faster, smaller bounce
    }
  });

  if (!clonedScene) {
    return null;
  }

  return (
    <group ref={groupRef} scale={[0.3, 0.3, 0.3]} position={[0, -0.5, 0]} rotation-y={Math.PI / 2}> {/* Car is sideways */}
      <primitive object={clonedScene} />
    </group>
  );
}

// Component for the moving road
function Road() {
  const meshRef = useRef<Mesh>(null!);
  useFrame((state) => {
    if (meshRef.current) {
      // Move the road along the X-axis to simulate forward movement for a sideways car
      meshRef.current.position.x = (state.clock.elapsedTime * 2) % 4; // Loop every 4 units
    }
  });

  return (
    <mesh ref={meshRef} rotation-x={-Math.PI / 2} rotation-y={Math.PI / 2} position={[0, -0.7, 0]}> {/* Rotate road to align with sideways car */}
      <planeGeometry args={[10, 10, 10, 10]} />
      <meshStandardMaterial color="#222222" /> {/* Dark road color */}
    </mesh>
  );
}

// Component for the 3D Earth model
function EarthModel() {
  const groupRef = useRef<Group>(null!);
  const { scene } = useGLTF('/models/earth/scene.gltf');

  const clonedScene = useMemo(() => {
    if (scene) {
      return scene.clone();
    }
    return null;
  }, [scene]);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002; // Subtle rotation
    }
  });

  if (!clonedScene) {
    return null;
  }

  return (
    <group ref={groupRef} scale={[0.01, 0.01, 0.01]} position={[-2.5, 1.8, -1]}> {/* Increased scale and adjusted position for visibility */}
      <primitive object={clonedScene} />
    </group>
  );
}

// Component for the AI Agent (Robot)
function AIAgentModel() {
  const meshRef = useRef<Mesh>(null!);
  useFrame((state) => {
    if (meshRef.current) {
      // Subtle floating motion
      meshRef.current.position.y = 0.5 + Math.sin(state.clock.elapsedTime * 3) * 0.05;
      // Pulsating emissive light to simulate "talking" or activity
      const emissiveIntensity = 1 + Math.sin(state.clock.elapsedTime * 5) * 0.5;
      (meshRef.current.material as MeshStandardMaterial).emissiveIntensity = emissiveIntensity; // Use imported MeshStandardMaterial
    }
  });

  return (
    <mesh ref={meshRef} position={[1.5, 0.5, 0.5]}> {/* Position near the car */}
      <capsuleGeometry args={[0.15, 0.5, 8, 16]} /> {/* A capsule shape for the agent */}
      <meshStandardMaterial color="#00FFFF" emissive="#00FFFF" emissiveIntensity={1} /> {/* Cyan/Neon color */}
    </mesh>
  );
}

export function Hero3DAnimation() {
  useGLTF.preload('/models/car/scene.gltf');
  useGLTF.preload('/models/earth/scene.gltf'); // Preload Earth model

  return (
    <Canvas camera={{ position: [0, 0.5, 3], fov: 75 }}>
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      <Suspense fallback={<Text color="white" fontSize={0.5} position={[-1.5, 0, 0]}>Loading 3D Assets...</Text>}>
        <CarModel />
        <Road />
        <EarthModel />
        <AIAgentModel /> {/* Add the AI Agent model */}
      </Suspense>
    </Canvas>
  );
}