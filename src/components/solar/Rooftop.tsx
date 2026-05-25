import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoofConfig } from '../../types';

interface RooftopProps {
  config: RoofConfig;
}

export default function Rooftop({ config }: RooftopProps) {
  const geometry = useMemo(() => {
    if (config.vertices.length < 3) return null;

    const shape = new THREE.Shape();
    shape.moveTo(config.vertices[0].x, config.vertices[0].z);
    for (let i = 1; i < config.vertices.length; i++) {
      shape.lineTo(config.vertices[i].x, config.vertices[i].z);
    }
    shape.closePath();

    const extrudeSettings = {
      steps: 1,
      depth: config.height,
      bevelEnabled: false,
    };

    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    // Rotate to make it horizontal (Extrude goes along Z axis by default)
    geom.rotateX(-Math.PI / 2);
    return geom;
  }, [config.vertices, config.height]);

  if (!geometry) return null;

  return (
    <group>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial color="#333333" roughness={0.8} />
      </mesh>
    </group>
  );
}
