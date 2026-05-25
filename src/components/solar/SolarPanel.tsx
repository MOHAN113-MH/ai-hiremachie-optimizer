import React from 'react';
import { Box, Text } from '@react-three/drei';
import { SolarPanelInstance, SolarPanelType } from '../../types';

interface SolarPanelProps {
  instance: SolarPanelInstance;
  type: SolarPanelType;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function SolarPanel({ instance, type, isSelected, onClick }: SolarPanelProps) {
  const { position, rotation, tilt } = instance;
  const { width, height, thickness } = type;

  return (
    <group
      position={[position.x, position.y, position.z]}
      rotation={[rotation.x - (tilt * Math.PI / 180), rotation.y, rotation.z]}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
    >
      {/* Panel Frame */}
      <Box args={[width, thickness, height]} castShadow receiveShadow>
        <meshStandardMaterial
          color={isSelected ? "#3b82f6" : "#1a1a1a"}
          roughness={0.2}
          metalness={0.8}
        />
      </Box>

      {/* Solar Cells Surface */}
      <mesh position={[0, thickness / 2 + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width - 0.05, height - 0.05]} />
        <meshStandardMaterial
          color="#0a1a3a"
          roughness={0.1}
          metalness={0.5}
          emissive="#050a15"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Glass sheen */}
      <mesh position={[0, thickness / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width - 0.02, height - 0.02]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.3}
          roughness={0}
          transmission={0.9}
          thickness={0.01}
        />
      </mesh>

      {/* Small label or logo if selected */}
      {isSelected && (
        <Text
          position={[0, thickness + 0.2, 0]}
          fontSize={0.1}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {type.power}W
        </Text>
      )}
    </group>
  );
}
