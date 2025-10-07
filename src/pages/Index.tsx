import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Player } from '../components/game/Player';
import { Level } from '../components/game/Level';
import { GameOverlay } from '../components/game/GameOverlay';
import { generateTerrain, generateSpikes, getTerrainHeightAndAngle } from '@/lib/gameUtils';
import type { TerrainPoint, Spike } from '@/lib/gameUtils';
import { MadeWithApplaa } from '@/components/made-with-applaa';

// Game Constants
const GRAVITY = 0.5;
const JUMP_STRENGTH = -12;
const PLAYER_X = 150;
const GAME_SPEED = 4;
const GOAL_X = 10000;
const KICKFLIP_DURATION = 30; // frames

type GameStatus = 'idle' | 'playing' | 'dead' | 'won';

const Index = () => {
  const [status, setStatus] = useState<GameStatus>('idle');
  const [terrain, setTerrain] = useState<TerrainPoint[]>([]);
  const [spikes, setSpikes] = useState<Spike[]>([]);

  // Player state
  const playerY = useRef(300);
  const playerYVelocity = useRef(0);
  const playerRotation = useRef(0);
  const isJumping = useRef(false);
  const doubleJumpUsed = useRef(false);
  const boardRotation = useRef(0);
  const kickflipTimer = useRef(0);

  // Game state
  const scrollX = useRef(0);
  const score = useRef(0);
  const gameFrame = useRef<number | null>(null);

  const resetGame = useCallback(() => {
    const newTerrain = generateTerrain();
    setTerrain(newTerrain);
    setSpikes(generateSpikes(newTerrain));

    const startHeight = getTerrainHeightAndAngle(PLAYER_X, newTerrain).y;
    playerY.current = startHeight - 25;
    playerYVelocity.current = 0;
    playerRotation.current = 0;
    isJumping.current = false;
    doubleJumpUsed.current = false;
    boardRotation.current = 0;
    kickflipTimer.current = 0;
    scrollX.current = 0;
    score.current = 0;
  }, []);

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  const gameLoop = useCallback(() => {
    if (status !== 'playing') return;

    // Move world
    scrollX.current += GAME_SPEED;

    // Apply gravity
    playerYVelocity.current += GRAVITY;
    playerY.current += playerYVelocity.current;

    // Kickflip animation
    if (kickflipTimer.current > 0) {
      boardRotation.current += 360 / KICKFLIP_DURATION;
      kickflipTimer.current--;
    } else {
      boardRotation.current = 0;
    }

    // Collision detection with terrain
    const currentX = PLAYER_X + scrollX.current;
    const { y: terrainY, angle } = getTerrainHeightAndAngle(currentX, terrain);
    const playerFeetY = terrainY - 25;

    if (playerY.current >= playerFeetY) {
      playerY.current = playerFeetY;
      playerYVelocity.current = 0;
      playerRotation.current = (angle * 180) / Math.PI;
      if (isJumping.current) {
        isJumping.current = false;
        doubleJumpUsed.current = false;
      }
    }

    // Collision detection with spikes
    for (const spike of spikes) {
      const dist = Math.hypot(spike.x - currentX, spike.y - playerY.current - 25);
      if (dist < 20) {
        setStatus('dead');
        return;
      }
    }

    // Check for win
    if (currentX >= GOAL_X) {
      setStatus('won');
      return;
    }

    // Force a re-render
    forceUpdate({});
    gameFrame.current = requestAnimationFrame(gameLoop);
  }, [status, terrain, spikes]);

  const startGame = () => {
    resetGame();
    setStatus('playing');
  };

  useEffect(() => {
    if (status === 'playing') {
      gameFrame.current = requestAnimationFrame(gameLoop);
    } else {
      if (gameFrame.current) {
        cancelAnimationFrame(gameFrame.current);
      }
    }
    return () => {
      if (gameFrame.current) {
        cancelAnimationFrame(gameFrame.current);
      }
    };
  }, [status, gameLoop]);

  const handleJump = useCallback(() => {
    if (status === 'playing') {
      // First jump from ground
      if (!isJumping.current) {
        playerYVelocity.current = JUMP_STRENGTH;
        isJumping.current = true;
        kickflipTimer.current = KICKFLIP_DURATION;
        score.current += 1;
      } 
      // Double jump in air
      else if (!doubleJumpUsed.current) {
        playerYVelocity.current = JUMP_STRENGTH;
        doubleJumpUsed.current = true;
        kickflipTimer.current = KICKFLIP_DURATION;
        score.current += 1;
      }
    } else if (status === 'idle' || status === 'dead' || status === 'won') {
      startGame();
    }
  }, [status]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleJump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleJump]);

  const [, forceUpdate] = useState({});

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-gray-200 font-mono" onClick={handleJump}>
      <div className="relative w-full max-w-4xl aspect-video bg-white shadow-2xl overflow-hidden border-4 border-black rounded-lg">
        <svg width="100%" height="100%" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
          <Level terrain={terrain} spikes={spikes} scrollX={scrollX.current} />
          <Player
            y={playerY.current}
            rotation={playerRotation.current}
            isJumping={isJumping.current || doubleJumpUsed.current}
            boardRotation={boardRotation.current}
          />
        </svg>
        <GameOverlay status={status} score={score.current} onStart={startGame} />
      </div>
      <MadeWithApplaa />
    </div>
  );
};

export default Index;