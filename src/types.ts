export type ProjectStatus = 'draft' | 'submitted' | 'approved';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  plan?: string;
  usageCount?: number;
  country?: string;
  currency?: string;
}

export interface SolarProject {
  id: string;
  userId: string;
  name: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  roofConfig: RoofConfig;
  panels: SolarPanelInstance[];
  obstacles: ObstacleInstance[];
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
}

export interface RoofConfig {
  type: 'flat' | 'sloped';
  vertices: Vector3D[];
  height: number;
  tilt: number;
  azimuth: number;
}

export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface SolarPanelInstance {
  id: string;
  position: Vector3D;
  rotation: Vector3D;
  tilt: number;
  type: string;
}

export interface ObstacleInstance {
  id: string;
  type: 'water_tank' | 'ac_unit' | 'parapet' | 'staircase' | 'pipe';
  position: Vector3D;
  rotation: Vector3D;
  scale: Vector3D;
}

export interface SolarPanelType {
  id: string;
  name: string;
  manufacturer: string;
  power: number; // Watts
  efficiency: number;
  width: number; // meters
  height: number; // meters
  thickness: number; // meters
}
