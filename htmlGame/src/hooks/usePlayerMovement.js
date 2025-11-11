import { useState, useEffect, useCallback } from 'react';

const PLAYER_SPEED = 3;
const INITIAL_X = 400;
const INITIAL_Y = 300;

export const usePlayerMovement = (gameWidth, gameHeight) => {
  const [playerPosition, setPlayerPosition] = useState({
    x: INITIAL_X,
    y: INITIAL_Y,
    isMoving: false,
  });

  const [keys, setKeys] = useState({});
  const [touchStart, setTouchStart] = useState(null);
  const [touchDirection, setTouchDirection] = useState(null);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      setKeys(prev => ({ ...prev, [e.key]: true }));
    };

    const handleKeyUp = (e) => {
      setKeys(prev => ({ ...prev, [e.key]: false }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Movement animation
  useEffect(() => {
    const moveInterval = setInterval(() => {
      let newX = playerPosition.x;
      let newY = playerPosition.y;
      let isMoving = false;

      // Keyboard movement
      if (keys['ArrowUp'] || keys['w'] || keys['W']) {
        newY = Math.max(15, newY - PLAYER_SPEED);
        isMoving = true;
      }
      if (keys['ArrowDown'] || keys['s'] || keys['S']) {
        newY = Math.min(gameHeight - 15, newY + PLAYER_SPEED);
        isMoving = true;
      }
      if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        newX = Math.max(15, newX - PLAYER_SPEED);
        isMoving = true;
      }
      if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        newX = Math.min(gameWidth - 15, newX + PLAYER_SPEED);
        isMoving = true;
      }

      // Touch movement
      if (touchDirection) {
        if (touchDirection === 'up') {
          newY = Math.max(15, newY - PLAYER_SPEED);
          isMoving = true;
        }
        if (touchDirection === 'down') {
          newY = Math.min(gameHeight - 15, newY + PLAYER_SPEED);
          isMoving = true;
        }
        if (touchDirection === 'left') {
          newX = Math.max(15, newX - PLAYER_SPEED);
          isMoving = true;
        }
        if (touchDirection === 'right') {
          newX = Math.min(gameWidth - 15, newX + PLAYER_SPEED);
          isMoving = true;
        }
      }

      setPlayerPosition({ x: newX, y: newY, isMoving });
    }, 16); // ~60 FPS

    return () => clearInterval(moveInterval);
  }, [keys, touchDirection, playerPosition.x, playerPosition.y, gameWidth, gameHeight]);

  const handleKeyPress = useCallback((key) => {
    setKeys(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setKeys(prev => ({ ...prev, [key]: false }));
    }, 100);
  }, []);

  const handleTouchStart = useCallback((e) => {
    e.preventDefault();
    const touch = e.touches[0];
    setTouchStart({
      x: touch.clientX,
      y: touch.clientY,
    });
  }, []);

  const handleTouchMove = useCallback((e) => {
    e.preventDefault();
    if (!touchStart) return;

    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    const threshold = 30;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > threshold) {
        setTouchDirection('right');
      } else if (deltaX < -threshold) {
        setTouchDirection('left');
      }
    } else {
      if (deltaY > threshold) {
        setTouchDirection('down');
      } else if (deltaY < -threshold) {
        setTouchDirection('up');
      }
    }
  }, [touchStart]);

  const handleTouchEnd = useCallback(() => {
    setTouchStart(null);
    setTouchDirection(null);
  }, []);

  // Reset position when game dimensions change
  useEffect(() => {
    setPlayerPosition({
      x: Math.min(INITIAL_X, gameWidth - 15),
      y: Math.min(INITIAL_Y, gameHeight - 15),
      isMoving: false,
    });
  }, [gameWidth, gameHeight]);

  return {
    playerPosition,
    handleKeyPress,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
};

