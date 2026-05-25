import React from 'react';
import { ObstacleInstance } from '../../types';
import { Box, Cylinder } from '@react-three/drei';

interface ObstacleProps {
  instance: ObstacleInstance;
}

export default function Obstacle({ instance }: ObstacleProps) {
  const { position, rotation, scale, type } = instance;

  const renderObstacle = () => {
    switch (type) {
      case 'water_tank':
        return (
          <group position={[position.x, position.y, position.z]} rotation={[rotation.x, rotation.y, rotation.z]}>
             <Cylinder args={[0.8 * scale.x, 0.8 * scale.x, 2 * scale.y, 32]} castShadow receiveShadow>
               <meshStandardMaterial color="#888888" roughness={0.3} metalness={0.7} />
             </Cylinder>
          </group>
        );
      case 'ac_unit':
        return (
          <Box
            args={[1, 1, 1]}
            position={[position.x, position.y, position.z]}
            rotation={[rotation.x, rotation.y, rotation.z]}
            scale={[scale.x, scale.y, scale.z]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#cccccc" roughness={0.5} />
          </Box>
        );
      case 'parapet':
        return (
            <Box
            args={[1, 1, 1]}
            position={[position.x, position.y, position.z]}
            rotation={[rotation.x, rotation.y, rotation.z]}
            scale={[scale.x, scale.y, scale.z]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#444444" />
          </Box>
        );
      case 'staircase':
        return (
            <Box
            args={[4, 3, 3]}
            position={[position.x, position.y, position.z]}
            rotation={[rotation.x, rotation.y, rotation.z]}
            scale={[scale.x, scale.y, scale.z]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#555555" />
          </Box>
        );
      default:
        return null;
    }
  };

  return renderObstacle();
}
