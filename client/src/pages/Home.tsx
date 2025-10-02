import { useState, useEffect, useCallback, useRef } from 'react';
import TimerDisplay from '@/components/TimerDisplay';
import WordBackground from '@/components/WordBackground';
import ControlButtons from '@/components/ControlButtons';
import FeedbackOverlay from '@/components/FeedbackOverlay';
import FireworksAnimation from '@/components/FireworksAnimation';
import MotivationalAnimation from '@/components/MotivationalAnimation';

export default function Home() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; type: 'perfect' | 'excellent' | 'good' } | null>(null);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showMotivation, setShowMotivation] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  const currentSecond = Math.floor(time);

  const playTone = useCallback((frequency: number, duration: number, type: 'success' | 'motivate') => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type === 'success' ? 'sine' : 'triangle';
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  }, []);

  const playSuccessMusic = useCallback(() => {
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((note, i) => {
      setTimeout(() => playTone(note, 0.3, 'success'), i * 150);
    });
  }, [playTone]);

  const playMotivationalMusic = useCallback(() => {
    const notes = [392, 440, 493.88];
    notes.forEach((note, i) => {
      setTimeout(() => playTone(note, 0.4, 'motivate'), i * 200);
    });
  }, [playTone]);

  const handleStop = useCallback(() => {
    if (!isRunning) return;
    
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    const diff = Math.abs(time - 10);
    
    if (diff <= 0.01) {
      setFeedback({
        message: 'Congratulations, you have conquered the vices through Dhairya',
        type: 'perfect'
      });
      setIsFlashing(true);
      setShowFireworks(true);
      playSuccessMusic();
    } else if (diff <= 0.02) {
      setFeedback({
        message: 'You have started to imbibe Dhairya. Keep going',
        type: 'excellent'
      });
      setIsFlashing(true);
      setShowFireworks(true);
      playSuccessMusic();
    } else {
      setFeedback({
        message: 'Good Job. Keep Dhairya and you will succeed',
        type: 'good'
      });
      setShowMotivation(true);
      playMotivationalMusic();
    }
  }, [isRunning, time, playSuccessMusic, playMotivationalMusic]);

  const handleStart = useCallback(() => {
    if (isRunning) {
      setIsRunning(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    } else {
      setIsRunning(true);
      const startTime = Date.now() - time * 1000;
      
      intervalRef.current = window.setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        setTime(elapsed);
        
        if (elapsed >= 10) {
          setIsRunning(false);
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
        }
      }, 10);
    }
  }, [isRunning, time]);

  const handleReset = useCallback(() => {
    setTime(0);
    setIsRunning(false);
    setIsFlashing(false);
    setFeedback(null);
    setShowFireworks(false);
    setShowMotivation(false);
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (!feedback) {
          if (isRunning && time > 0) {
            handleStop();
          } else {
            handleStart();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, time, feedback, handleStart, handleStop]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      <WordBackground currentSecond={currentSecond} isRunning={isRunning} />
      
      {showFireworks && <FireworksAnimation />}
      {showMotivation && <MotivationalAnimation />}
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <div className="text-center mb-16">
          <h1 className="text-2xl md:text-3xl font-semibold text-foreground mb-2">
            Dhairya Timer Challenge
          </h1>
          <p className="text-muted-foreground">
            Stop at exactly 10.00 seconds to achieve mastery
          </p>
        </div>

        <div className="mb-24">
          <TimerDisplay time={time} isFlashing={isFlashing} />
        </div>

        <ControlButtons isRunning={isRunning} onReset={handleReset} />
      </div>

      {feedback && (
        <FeedbackOverlay
          message={feedback.message}
          type={feedback.type}
          onClose={() => setFeedback(null)}
        />
      )}
    </div>
  );
}
