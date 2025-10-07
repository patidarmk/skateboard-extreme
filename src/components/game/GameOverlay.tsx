import React from 'react';
import { Button } from '@/components/ui/button';

type GameStatus = 'idle' | 'playing' | 'dead' | 'won';

interface GameOverlayProps {
  status: GameStatus;
  score: number;
  onStart: () => void;
}

export const GameOverlay: React.FC<GameOverlayProps> = ({ status, score, onStart }) => {
  if (status === 'playing') {
    return (
       <div className="absolute top-4 right-4 text-2xl font-mono bg-white/50 backdrop-blur-sm p-2 rounded">
         JUMPS: {score}
       </div>
    );
  }

  const messages = {
    idle: { title: "Skateboard Extreme", subtitle: "Press Space or Click to Start" },
    dead: { title: "Game Over", subtitle: `You made ${score} jumps.` },
    won: { title: "You Reached the Goal!", subtitle: `Final Score: ${score} jumps.` },
  };

  const currentMessage = messages[status];

  return (
    <div className="absolute inset-0 bg-white/50 backdrop-blur-sm flex flex-col items-center justify-center text-center">
      <div className="p-8 rounded-lg bg-white/80 shadow-xl">
        <h1 className="text-5xl font-bold font-mono mb-2">{currentMessage.title}</h1>
        <p className="text-xl text-gray-700 mb-6">{currentMessage.subtitle}</p>
        <Button onClick={onStart} size="lg" className="font-mono text-lg">
          {status === 'idle' ? 'Start Game' : 'Play Again'}
        </Button>
      </div>
    </div>
  );
};