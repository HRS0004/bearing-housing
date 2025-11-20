'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import BearingHousing from './BearingHousing';

export default function Experience() {
    return (
        <div className="w-full h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <Canvas
                camera={{ position: [5, 5, 5], fov: 50 }}
                shadows
                className="w-full h-full"
            >
                {/* Lighting */}
                <ambientLight intensity={0.5} />
                <directionalLight
                    position={[10, 10, 5]}
                    intensity={1}
                    castShadow
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                />
                <spotLight position={[-10, 10, -10]} intensity={0.3} />

                {/* Environment */}
                <Environment preset="city" />

                {/* Model */}
                <BearingHousing scale={1} position={[0, 0, 0]} />

                {/* Shadows */}
                <ContactShadows
                    position={[0, -1, 0]}
                    opacity={0.5}
                    scale={10}
                    blur={2}
                    far={4}
                />

                {/* Controls */}
                <OrbitControls
                    enablePan={true}
                    enableZoom={true}
                    enableRotate={true}
                    minDistance={2}
                    maxDistance={20}
                />
            </Canvas>

            {/* UI Overlay */}
            <div className="absolute top-8 left-8 text-white">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                    Bearing Housing
                </h1>
                <p className="text-sm text-gray-300 mt-2">
                    Interactive 3D Model - Drag to rotate, scroll to zoom
                </p>
            </div>
        </div>
    );
}
