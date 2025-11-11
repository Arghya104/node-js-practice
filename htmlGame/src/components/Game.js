import React, { useState, useEffect, useCallback } from 'react';
import SplineScene from './SplineScene';
import { Stage, Layer } from 'react-konva';
import Player from './Player';
import Apartment from './Apartment';
import Checklist from './Checklist';
import GameOverModal from './GameOverModal';
import FeedbackMessage from './FeedbackMessage';
import { useGameLogic } from '../hooks/useGameLogic';
import { usePlayerMovement } from '../hooks/usePlayerMovement';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { getHazardInfo } from '../utils/hazardInfo';
import './Game.css';

const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;
const MOBILE_GAME_WIDTH = window.innerWidth - 20;
const MOBILE_GAME_HEIGHT = window.innerHeight * 0.6;

const Game = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [gameWidth, setGameWidth] = useState(isMobile ? MOBILE_GAME_WIDTH : GAME_WIDTH);
  const [gameHeight, setGameHeight] = useState(isMobile ? MOBILE_GAME_HEIGHT : GAME_HEIGHT);
  const [feedback, setFeedback] = useState(null);
  const [useSpline, setUseSpline] = useState(false); // Default to 2D view until valid Spline scene is added
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineError, setSplineError] = useState(null);
  
  const {
    hazards,
    checklist,
    score,
    timeRemaining,
    mistakes,
    gameStatus,
    handleHazardInteraction,
    startGame,
    resetGame,
    updateChecklist
  } = useGameLogic();

  const { playerPosition, handleKeyPress, handleTouchStart, handleTouchMove, handleTouchEnd } = 
    usePlayerMovement(gameWidth, gameHeight);

  const { playSound } = useSoundEffects();

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setGameWidth(mobile ? window.innerWidth - 20 : GAME_WIDTH);
      setGameHeight(mobile ? window.innerHeight * 0.6 : GAME_HEIGHT);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (gameStatus === 'playing') {
      playSound('background', true);
    } else {
      playSound('background', false);
    }
  }, [gameStatus, playSound]);

  const handleInteraction = useCallback((hazardId) => {
    const result = handleHazardInteraction(hazardId, playerPosition);
    if (result.success) {
      playSound('success');
      updateChecklist(result.hazardType);
      const hazard = hazards.find(h => h.id === hazardId);
      const info = hazard ? getHazardInfo(hazard.type) : null;
      setFeedback({ 
        message: `Great! ${info?.tip || 'Safety check completed!'}`, 
        type: 'success' 
      });
    } else if (result.error) {
      playSound('error');
      setFeedback({ 
        message: result.error || 'Cannot interact with this item', 
        type: 'error' 
      });
    }
  }, [handleHazardInteraction, playerPosition, playSound, updateChecklist, hazards]);

  const handleStart = () => {
    startGame();
    playSound('start');
  };

  const handleReset = () => {
    resetGame();
    playSound('reset');
  };

  const handleSplineLoad = (spline) => {
    console.log('Spline scene loaded successfully');
    setSplineLoaded(true);
    setSplineError(null);
  };

  const handleSplineError = (error) => {
    console.error('Spline error:', error);
    setSplineError(error);
    // Automatically switch to 2D view on error
    setUseSpline(false);
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>🏠 Home Safety Checklist</h1>
        <div className="game-stats">
          <div className="stat">
            <span className="stat-label">Score:</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Time:</span>
            <span className="stat-value">{timeRemaining}s</span>
          </div>
          <div className="stat">
            <span className="stat-label">Mistakes:</span>
            <span className="stat-value mistakes">{mistakes}</span>
          </div>
        </div>
        <div className="render-toggle">
          <button 
            className={`toggle-btn ${useSpline ? 'active' : ''}`}
            onClick={() => setUseSpline(true)}
          >
            3D View
          </button>
          <button 
            className={`toggle-btn ${!useSpline ? 'active' : ''}`}
            onClick={() => setUseSpline(false)}
          >
            2D View
          </button>
        </div>
      </div>

      <div className="game-content">
        <div className="game-stage-wrapper">
          {useSpline ? (
            <SplineScene
              onLoad={handleSplineLoad}
              onError={handleSplineError}
              onHazardClick={handleInteraction}
              hazards={hazards}
              playerPosition={playerPosition}
              width={gameWidth}
              height={gameHeight}
            />
          ) : (
            <Stage width={gameWidth} height={gameHeight} className="game-stage">
              <Layer>
                <Apartment 
                  width={gameWidth} 
                  height={gameHeight}
                  hazards={hazards}
                  onHazardClick={handleInteraction}
                />
                <Player 
                  x={playerPosition.x} 
                  y={playerPosition.y}
                  isMoving={playerPosition.isMoving}
                />
              </Layer>
            </Stage>
          )}
        </div>

        <Checklist 
          items={checklist}
          onStart={handleStart}
          onReset={handleReset}
          gameStatus={gameStatus}
        />
      </div>

      {gameStatus === 'won' && (
        <GameOverModal 
          type="won"
          score={score}
          mistakes={mistakes}
          onReset={handleReset}
        />
      )}

      {gameStatus === 'lost' && (
        <GameOverModal 
          type="lost"
          score={score}
          mistakes={mistakes}
          onReset={handleReset}
        />
      )}

      {feedback && (
        <FeedbackMessage
          message={feedback.message}
          type={feedback.type}
          onClose={() => setFeedback(null)}
        />
      )}

      <div 
        className="touch-controls"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ display: isMobile ? 'block' : 'none' }}
      />
    </div>
  );
};

export default Game;