import React from 'react';
import { SolarPanelInstance, SolarPanelType } from '../../types';
import SolarPanel from './SolarPanel';

interface SolarArrayProps {
  panels: SolarPanelInstance[];
  panelType: SolarPanelType;
  selectedPanelId?: string | null;
  onPanelClick: (id: string) => void;
}

export default function SolarArray({ panels, panelType, selectedPanelId, onPanelClick }: SolarArrayProps) {
  return (
    <group>
      {panels.map((panel) => (
        <SolarPanel
          key={panel.id}
          instance={panel}
          type={panelType}
          isSelected={selectedPanelId === panel.id}
          onClick={() => onPanelClick(panel.id)}
        />
      ))}
    </group>
  );
}
