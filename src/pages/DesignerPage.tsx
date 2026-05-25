import React, { useState } from 'react';
import WorkspaceLayout from '../components/solar/WorkspaceLayout';
import SolarScene from '../components/solar/SolarScene';
import { SolarProject, SolarPanelType } from '../types';
import { generateAutoLayout } from '../lib/solarEngine';

const DEFAULT_PANEL_TYPE: SolarPanelType = {
  id: 'standard-450',
  name: 'Standard 450W',
  manufacturer: 'SolarTech',
  power: 450,
  efficiency: 21.5,
  width: 1.134,
  height: 2.094,
  thickness: 0.035
};

const INITIAL_PROJECT: SolarProject = {
  id: 'demo-project',
  userId: 'demo-user',
  name: 'Green Residence',
  address: '123 Solar St, Sunshine City',
  location: { lat: 40, lng: -74.5 },
  roofConfig: {
    type: 'flat',
    vertices: [
      { x: -10, y: 0, z: -10 },
      { x: 10, y: 0, z: -10 },
      { x: 10, y: 0, z: 10 },
      { x: -10, y: 0, z: 10 }
    ],
    height: 6,
    tilt: 0,
    azimuth: 0
  },
  panels: [],
  obstacles: [
    {
      id: 'water-tank-1',
      type: 'water_tank',
      position: { x: 5, y: 6, z: 5 },
      rotation: { x: 0, y: 0, z: 0 },
      scale: { x: 1, y: 1, z: 1 }
    }
  ],
  status: 'draft',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

export default function DesignerPage() {
  const [project, setProject] = useState<SolarProject>(INITIAL_PROJECT);
  const [activeTool, setActiveTool] = useState('select');
  const [selectedPanelId, setSelectedPanelId] = useState<string | null>(null);

  const handleAutoLayout = () => {
    const newPanels = generateAutoLayout(project, DEFAULT_PANEL_TYPE);
    setProject(prev => ({
      ...prev,
      panels: newPanels
    }));
  };

  const metrics = {
    panels: project.panels.length,
    capacity: (project.panels.length * DEFAULT_PANEL_TYPE.power) / 1000,
    annualYield: project.panels.length * 650, // Simplified estimate
    roi: 5.4
  };

  return (
    <WorkspaceLayout
      activeTool={activeTool}
      setActiveTool={setActiveTool}
      onAutoLayout={handleAutoLayout}
      metrics={metrics}
    >
      <SolarScene
        project={project}
        panelType={DEFAULT_PANEL_TYPE}
        selectedPanelId={selectedPanelId}
        onSelectPanel={setSelectedPanelId}
        onUpdateProject={(updates) => setProject(prev => ({ ...prev, ...updates }))}
      />
    </WorkspaceLayout>
  );
}
