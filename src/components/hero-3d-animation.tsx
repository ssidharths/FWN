"use client";

import React, { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { useGLTF, Text } from '@react-three/drei';
import { Group, Mesh, MeshStandardMaterial, TextureLoader } from 'three';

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
    <mesh ref={meshRef} rotation-x={-Math.PI / 2} rotation-y={Math.PI / 2} position={[0, -0.6, 0]}> {/* Adjusted Y position slightly up, and rotation-y for sideways car */}
      <planeGeometry args={[10, 10, 10, 10]} />
      <meshStandardMaterial color="#AAAAAA" /> {/* Temporarily brighter for visibility */}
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
    <group ref={groupRef} scale={[0.1, 0.1, 0.1]} position={[-1.5, 1, -1]}> {/* Increased scale and adjusted position for visibility */}
      <primitive object={clonedScene} />
    </group>
  );
}

// Component for the 3D Phone model with FAIRGO logo on screen
function PhoneModel() {
  const groupRef = useRef<Group>(null!);
  const { scene } = useGLTF('/models/phone/scene.gltf');
  const logoTexture = useLoader(TextureLoader, '/fairgo-logo.png'); // Load the FAIRGO logo

  const clonedScene = useMemo(() => {
    if (scene) {
      return scene.clone();
    }
    return null;
  }, [scene]);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle floating motion
      groupRef.current.position.y = 0.8 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1; // Subtle rotation
    }
  });

  if (!clonedScene) {
    return null;
  }

  return (
    <group ref={groupRef} scale={[0.1, 0.1, 0.1]} position={[-0.5, 0.5, 0.5]} rotation-y={-Math.PI / 4}> {/* Increased scale and adjusted position */}
      <primitive object={clonedScene} />
      {/* Add a plane for the logo, positioned to act as the phone screen */}
      <mesh position={[0, 100, 0]} rotation-x={-Math.PI / 2} scale={[100, 100, 1]}> {/* Adjust position and scale relative to phone model */}
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={logoTexture} transparent={true} />
      </mesh>
    </group>
  );
}

export function Hero3DAnimation() {
  useGLTF.preload('/models/car/scene.gltf');
  useGLTF.preload('/models/earth/scene.gltf');
  useGLTF.preload('/models/phone/scene.gltf'); // Preload Phone model

  return (
    <Canvas camera={{ position: [0, 0.5, 3], fov: 75 }}>
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      <Suspense fallback={<Text color="white" fontSize={0.5} position={[-1.5, 0, 0]}>Loading 3D Assets...</Text>}>
        <CarModel />
        <Road />
        <EarthModel />
        <PhoneModel /> {/* Add the Phone model */}
      </Suspense>
    </Canvas>
  );
}