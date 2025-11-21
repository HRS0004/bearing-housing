'use client';

import { useGLTF } from '@react-three/drei';
import { ThreeElements } from '@react-three/fiber';
import * as THREE from 'three';

import { useMemo, useEffect } from 'react';

type BearingHousingProps = ThreeElements['group'] & {
  scale?: number | [number, number, number];
  wireframe?: boolean;
};

export default function BearingHousing({ scale = 1, wireframe = false, ...props }: BearingHousingProps) {
  const { scene } = useGLTF('/models/bearing_housing/scene.gltf') as {
    scene: THREE.Group;
  };

  const chromeCasingMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8,
    metalness: 0.98,
    roughness: 0.12,
    envMapIntensity: 2.5,
    wireframe: wireframe
  }), [wireframe]);

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = chromeCasingMaterial;
        (child as THREE.Mesh).castShadow = true;
        (child as THREE.Mesh).receiveShadow = true;
      }
    });
  }, [scene, chromeCasingMaterial]);

  return (
    <group {...props}>
      <primitive object={scene.clone()} scale={scale} />
    </group>
  );
}

// Preload the model
useGLTF.preload('/models/bearing_housing/scene.gltf');
