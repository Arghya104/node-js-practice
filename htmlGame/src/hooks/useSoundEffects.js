import { useCallback, useRef } from 'react';

export const useSoundEffects = () => {
  const audioContextRef = useRef(null);

  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      try {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        console.warn('Audio context not supported');
      }
    }
  }, []);

  const playTone = useCallback((frequency, duration, type = 'sine') => {
    if (!audioContextRef.current) {
      initAudioContext();
      if (!audioContextRef.current) return;
    }

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.1, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration);

    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + duration);
  }, [initAudioContext]);

  const playSound = useCallback((soundType, loop = false) => {
    switch (soundType) {
      case 'success':
        playTone(800, 0.2, 'sine');
        setTimeout(() => playTone(1000, 0.2, 'sine'), 100);
        break;
      case 'error':
        playTone(300, 0.3, 'sawtooth');
        break;
      case 'start':
        playTone(600, 0.1, 'sine');
        setTimeout(() => playTone(800, 0.1, 'sine'), 100);
        setTimeout(() => playTone(1000, 0.2, 'sine'), 200);
        break;
      case 'reset':
        playTone(400, 0.2, 'sine');
        break;
      case 'background':
        // Background music simulation (optional)
        break;
      default:
        break;
    }
  }, [playTone]);

  return { playSound };
};

