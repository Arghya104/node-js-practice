import { useState, useEffect, useCallback } from 'react';
import { getHazardInfo } from '../utils/hazardInfo';

const INITIAL_TIME = 120; // 2 minutes
const MISTAKE_PENALTY = 10;
const HAZARD_SCORE = 50;
const TIME_BONUS_MULTIPLIER = 2;

const initialHazards = [
  { id: 'gas', type: 'gas', x: 100, y: 100, fixed: false },
  { id: 'door1', type: 'door', x: 700, y: 500, fixed: false },
  { id: 'door2', type: 'door', x: 400, y: 50, fixed: false },
  { id: 'appliance1', type: 'appliance', x: 150, y: 150, fixed: false },
  { id: 'appliance2', type: 'appliance', x: 600, y: 200, fixed: false },
  { id: 'wiring', type: 'wiring', x: 500, y: 400, fixed: false },
  { id: 'light1', type: 'light', x: 300, y: 300, fixed: false },
  { id: 'light2', type: 'light', x: 650, y: 350, fixed: false },
];

const initialChecklist = [
  { label: 'Turn off gas cylinder', type: 'gas', completed: false, tip: 'Always turn off gas cylinders to prevent leaks and fire hazards.' },
  { label: 'Lock all doors', type: 'door', completed: false, tip: 'Lock doors to prevent unauthorized access and ensure security.' },
  { label: 'Unplug appliances', type: 'appliance', completed: false, tip: 'Unplug appliances to save energy and prevent electrical fires.' },
  { label: 'Secure loose wiring', type: 'wiring', completed: false, tip: 'Fix loose wiring to prevent electrical shocks and fires.' },
  { label: 'Switch off unnecessary lights', type: 'light', completed: false, tip: 'Turn off lights to save energy and reduce fire risk.' },
];

export const useGameLogic = () => {
  const [hazards, setHazards] = useState(initialHazards);
  const [checklist, setChecklist] = useState(initialChecklist);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(INITIAL_TIME);
  const [mistakes, setMistakes] = useState(0);
  const [gameStatus, setGameStatus] = useState('idle'); // idle, playing, won, lost

  useEffect(() => {
    let interval = null;
    if (gameStatus === 'playing' && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => {
          if (time <= 1) {
            setGameStatus('lost');
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else if (timeRemaining === 0 && gameStatus === 'playing') {
      setGameStatus('lost');
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [gameStatus, timeRemaining]);

  useEffect(() => {
    if (gameStatus === 'playing') {
      const allCompleted = checklist.every(item => item.completed);
      if (allCompleted) {
        const timeBonus = Math.floor(timeRemaining * TIME_BONUS_MULTIPLIER);
        setScore(prev => prev + timeBonus);
        setGameStatus('won');
      }
    }
  }, [checklist, gameStatus, timeRemaining]);

  const handleHazardInteraction = useCallback((hazardId, playerPosition) => {
    const hazard = hazards.find(h => h.id === hazardId);
    if (!hazard || hazard.fixed) {
      return { success: false, error: 'Hazard not found or already fixed' };
    }

    // Check if player is close enough (within 50 pixels)
    const distance = Math.sqrt(
      Math.pow(playerPosition.x - hazard.x, 2) + 
      Math.pow(playerPosition.y - hazard.y, 2)
    );

    if (distance > 50) {
      return { 
        success: false, 
        error: 'You are too far away. Move closer to interact.',
        showFeedback: true 
      };
    }

    // Fix the hazard
    setHazards(prev => 
      prev.map(h => h.id === hazardId ? { ...h, fixed: true } : h)
    );

    // Update checklist
    const checklistItem = checklist.find(item => item.type === hazard.type);
    if (checklistItem && !checklistItem.completed) {
      setChecklist(prev =>
        prev.map(item =>
          item.type === hazard.type ? { ...item, completed: true } : item
        )
      );
      
      // Update score
      setScore(prev => prev + HAZARD_SCORE);
      
      return { success: true, hazardType: hazard.type };
    }

    // If already completed, it's a mistake
    setMistakes(prev => prev + 1);
    setScore(prev => Math.max(0, prev - MISTAKE_PENALTY));
    
    return { 
      success: false, 
      error: 'This item is already completed!',
      showFeedback: true 
    };
  }, [hazards, checklist]);

  const updateChecklist = useCallback((hazardType) => {
    setChecklist(prev =>
      prev.map(item =>
        item.type === hazardType ? { ...item, completed: true } : item
      )
    );
  }, []);

  const startGame = useCallback(() => {
    setGameStatus('playing');
    setTimeRemaining(INITIAL_TIME);
    setScore(0);
    setMistakes(0);
    setHazards(initialHazards.map(h => ({ ...h, fixed: false })));
    setChecklist(initialChecklist.map(item => ({ ...item, completed: false })));
  }, []);

  const resetGame = useCallback(() => {
    setGameStatus('idle');
    setTimeRemaining(INITIAL_TIME);
    setScore(0);
    setMistakes(0);
    setHazards(initialHazards.map(h => ({ ...h, fixed: false })));
    setChecklist(initialChecklist.map(item => ({ ...item, completed: false })));
  }, []);

  return {
    hazards,
    checklist,
    score,
    timeRemaining,
    mistakes,
    gameStatus,
    handleHazardInteraction,
    updateChecklist,
    startGame,
    resetGame,
  };
};

