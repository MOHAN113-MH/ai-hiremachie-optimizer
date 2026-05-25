import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Sky, SoftShadows } from '@react-three/drei';
import Rooftop from './Rooftop';
import Obstacle from './Obstacle';
import SolarArray from './SolarArray';
import { SolarProject, SolarPanelType } from '../../types';

interface SolarSceneProps {
  project: SolarProject;
  panelType: SolarPanelType;
  selectedPanelId?: string | null;
  onUpdateProject: (updates: Partial<SolarProject>) => void;
  onSelectPanel: (id: string | null) => void;
}

export default function SolarScene({
  project,
  panelType,
  selectedPanelId,
  onUpdateProject,
  onSelectPanel
}: SolarSceneProps) {
  return (
    <div className="w-full h-full relative outline-none">
      <Canvas
        shadows
        onPointerMissed={() => onSelectPanel(null)}
        gl={{ preserveDrawingBuffer: true }}
      >
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[15, 15, 15]} fov={50} />
          <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} />

          <ambientLight intensity={0.5} />
          <directionalLight
            position={[50, 50, 50]}
            intensity={1.5}
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
          <Sky sunPosition={[100, 20, 100]} />
          <Environment preset="city" />

          <SoftShadows size={25} samples={10} focus={0.5} />

          <Rooftop config={project.roofConfig} />

          {project.obstacles.map((obstacle) => (
            <Obstacle key={obstacle.id} instance={obstacle} />
          ))}

          <SolarArray
            panels={project.panels}
            panelType={panelType}
            selectedPanelId={selectedPanelId}
            onPanelClick={onSelectPanel}
          />

          {/* Grid and floor for context */}
          <gridHelper args={[100, 100, 0x444444, 0x222222]} position={[0, -0.01, 0]} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
            <planeGeometry args={[100, 100]} />
            <shadowMaterial transparent opacity={0.4} />
          </mesh>

          <ContactShadows
            position={[0, 0, 0]}
            opacity={0.4}
            scale={50}
            blur={2}
            far={4.5}
          />
        </Suspense>
      </Canvas>

      {/* HUD / Indicators */}
      <div className="absolute top-4 right-4 pointer-events-none">
          <div className="bg-black/50 backdrop-blur-md p-3 rounded-lg border border-white/10 text-xs text-white/70">
              <p>Panels: {project.panels.length}</p>
              <p>Capacity: {(project.panels.length * panelType.power / 1000).toFixed(2)} kWp</p>
          </div>
      </div>
    </div>
  );
}
