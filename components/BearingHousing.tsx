'use client';

import { useGLTF } from '@react-three/drei';
import { GroupProps } from '@react-three/fiber';
import * as THREE from 'three';

interface BearingHousingProps extends GroupProps {
  scale?: number;
}

export default function BearingHousing({ scale = 1, ...props }: BearingHousingProps) {
  const { scene } = useGLTF('/models/bearing_housing/scene.gltf') as {
    scene: THREE.Group;
  };

  return (
    <group {...props}>
      <primitive object={scene.clone()} scale={scale} />
    </group>
  );
}

// Preload the model
useGLTF.preload('/models/bearing_housing/scene.gltf');
