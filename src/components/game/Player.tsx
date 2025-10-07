import React from 'react';

interface PlayerProps {
  y: number;
  rotation: number;
  isJumping: boolean;
  boardRotation: number;
}

const PLAYER_X = 150;

export const Player: React.FC<PlayerProps> = ({ y, rotation, isJumping, boardRotation }) => {
  const jumpYOffset = isJumping ? -10 : 0;

  return (
    <g transform={`translate(${PLAYER_X} ${y + jumpYOffset}) rotate(${rotation})`}>
      {/* Skateboard */}
      <g transform={`rotate(${boardRotation})`}>
        <rect x="-30" y="18" width="60" height="5" rx="2" fill="none" stroke="black" strokeWidth="2" />
        <circle cx="-15" cy="25" r="5" fill="black" />
        <circle cx="15" cy="25" r="5" fill="black" />
      </g>

      {/* Stick Figure */}
      <g transform="translate(0, -15)">
        {/* Body */}
        <line x1="0" y1="-20" x2="0" y2="10" stroke="black" strokeWidth="2" />
        {/* Head */}
        <circle cx="0" cy="-30" r="10" fill="none" stroke="black" strokeWidth="2" />
        {/* Arms */}
        <line x1="0" y1="-10" x2="-15" y2="5" stroke="black" strokeWidth="2" />
        <line x1="0" y1="-10" x2="15" y2="5" stroke="black" strokeWidth="2" />
        {/* Legs */}
        <line x1="0" y1="10" x2="-10" y2="20" stroke="black" strokeWidth="2" />
        <line x1="0" y1="10" x2="10" y2="20" stroke="black" strokeWidth="2" />
      </g>
    </g>
  );
};