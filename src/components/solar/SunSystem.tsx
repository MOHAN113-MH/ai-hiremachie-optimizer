import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SunSystemProps {
  timeOfDay: number; // 0 to 24
  season: number; // 0 to 3 (Spring, Summer, Autumn, Winter)
}

export default function SunSystem({ timeOfDay, season }: SunSystemProps) {
  const sunRef = React.useRef<THREE.DirectionalLight>(null);

  // Calculate sun position based on time and season
  const sunPos = useMemo(() => {
    const angle = ((timeOfDay - 6) / 12) * Math.PI; // 6am to 6pm
    const elevation = Math.sin(angle) * 50;
    const azimuth = Math.cos(angle) * 50;

    // Season adjustment (simplified)
    const seasonOffset = (season - 1.5) * 10;

    return new THREE.Vector3(azimuth, elevation + seasonOffset, 20);
  }, [timeOfDay, season]);

  return (
    <>
      <directionalLight
        ref={sunRef}
        position={sunPos}
        intensity={timeOfDay > 6 && timeOfDay < 18 ? 1.5 : 0}
        castShadow
        shadow-mapSize={[4096, 4096]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      {/* Sun visualizer */}
      <mesh position={sunPos}>
        <sphereGeometry args={[2, 16, 16]} />
        <meshBasicMaterial color="#ffcc33" />
      </mesh>
    </>
  );
}
