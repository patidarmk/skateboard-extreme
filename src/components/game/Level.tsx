import React from 'react';
import type { TerrainPoint, Spike } from '@/lib/gameUtils';

interface LevelProps {
  terrain: TerrainPoint[];
  spikes: Spike[];
  scrollX: number;
}

const GOAL_X = 10000;

export const Level: React.FC<LevelProps> = ({ terrain, spikes, scrollX }) => {
  const terrainPath = terrain.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');

  return (
    <g transform={`translate(${-scrollX} 0)`}>
      {/* Terrain */}
      <path d={terrainPath} stroke="black" strokeWidth="2" fill="none" />
      <path d={`${terrainPath} L ${GOAL_X + 400} 600 L 0 600 Z`} fill="#f0f0f0" />

      {/* Spikes */}
      {spikes.map((spike, i) => (
        <polygon
          key={i}
          points={`${spike.x - spike.base / 2},${spike.y} ${spike.x + spike.base / 2},${spike.y} ${spike.x},${spike.y - spike.height}`}
          fill="black"
        />
      ))}

      {/* Goal */}
      <g transform={`translate(${GOAL_X} 0)`}>
        <line x1="0" y1="0" x2="0" y2="600" stroke="black" strokeDasharray="10 5" strokeWidth="3" />
        <text x="10" y="100" fill="black" fontSize="24" fontFamily="monospace" transform="rotate(90 10,100)">
          GOAL!
        </text>
      </g>
    </g>
  );
};