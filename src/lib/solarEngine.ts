import { SolarProject, SolarPanelType, SolarPanelInstance, Vector3D } from '../types';

/**
 * Heuristic-based AI Auto Layout Generator
 * This simple version fills the roof area with panels, avoiding obstacles.
 */
export function generateAutoLayout(
  project: SolarProject,
  panelType: SolarPanelType,
  spacing: number = 0.1
): SolarPanelInstance[] {
  const panels: SolarPanelInstance[] = [];
  const { vertices } = project.roofConfig;

  if (vertices.length < 3) return [];

  // Find bounding box of the roof
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  vertices.forEach(v => {
    minX = Math.min(minX, v.x);
    maxX = Math.max(maxX, v.x);
    minZ = Math.min(minZ, v.z);
    maxZ = Math.max(maxZ, v.z);
  });

  const panelWidth = panelType.width;
  const panelHeight = panelType.height;

  // Simple grid fill
  for (let x = minX + panelWidth/2; x <= maxX - panelWidth/2; x += panelWidth + spacing) {
    for (let z = minZ + panelHeight/2; z <= maxZ - panelHeight/2; z += panelHeight + spacing) {

      const pos: Vector3D = { x, y: project.roofConfig.height + 0.05, z };

      // 1. Check if center is inside roof polygon
      if (isPointInPolygon(x, z, vertices)) {

        // 2. Check collision with obstacles
        const collides = project.obstacles.some(obs => {
          const dx = Math.abs(x - obs.position.x);
          const dz = Math.abs(z - obs.position.z);
          // Simplified bounding box check for obstacles
          return dx < (obs.scale.x/2 + panelWidth/2) && dz < (obs.scale.z/2 + panelHeight/2);
        });

        if (!collides) {
          panels.push({
            id: crypto.randomUUID(),
            position: pos,
            rotation: { x: 0, y: 0, z: 0 },
            tilt: project.roofConfig.tilt,
            type: panelType.id
          });
        }
      }
    }
  }

  return panels;
}

function isPointInPolygon(x: number, z: number, vertices: Vector3D[]): boolean {
  let inside = false;
  for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
    const xi = vertices[i].x, zi = vertices[i].z;
    const xj = vertices[j].x, zj = vertices[j].z;

    const intersect = ((zi > z) !== (zj > z))
        && (x < (xj - xi) * (z - zi) / (zj - zi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}
