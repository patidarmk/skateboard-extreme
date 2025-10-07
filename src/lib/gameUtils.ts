export interface TerrainPoint {
  x: number;
  y: number;
}

export interface Spike {
  x: number;
  y: number;
  base: number;
  height: number;
}

const LEVEL_LENGTH = 10000;
const SEGMENT_LENGTH = 50;
const SPIKE_PROBABILITY = 0.15;

export const generateTerrain = (): TerrainPoint[] => {
  const points: TerrainPoint[] = [];
  let y = 300;
  for (let x = 0; x <= LEVEL_LENGTH + 400; x += SEGMENT_LENGTH) {
    points.push({ x, y });
    const randomFactor = (Math.random() - 0.5) * 70;
    y += randomFactor;
    y = Math.max(150, Math.min(450, y));
  }
  return points;
};

export const generateSpikes = (terrain: TerrainPoint[]): Spike[] => {
  const spikes: Spike[] = [];
  for (let i = 10; i < terrain.length - 10; i++) {
    if (Math.random() < SPIKE_PROBABILITY) {
      const point = terrain[i];
      const nextPoint = terrain[i + 1];
      const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x);
      // Avoid placing spikes on steep inclines/declines
      if (Math.abs(angle) < Math.PI / 6) {
        spikes.push({
          x: point.x + SEGMENT_LENGTH / 2,
          y: point.y,
          base: 20,
          height: 20,
        });
      }
    }
  }
  return spikes;
};

export const getTerrainHeightAndAngle = (x: number, terrain: TerrainPoint[]): { y: number; angle: number } => {
  if (!terrain || terrain.length === 0) {
    return { y: 300, angle: 0 };
  }

  const p1Index = Math.floor(x / SEGMENT_LENGTH);
  const p2Index = p1Index + 1;

  if (p2Index >= terrain.length) {
    const lastPoint = terrain[terrain.length - 1];
    return { y: lastPoint.y, angle: 0 };
  }

  const p1 = terrain[p1Index];
  const p2 = terrain[p2Index];

  const xDiff = x - p1.x;
  const t = xDiff / SEGMENT_LENGTH;

  const y = p1.y + t * (p2.y - p1.y);
  const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);

  return { y, angle };
};