import { useEffect, useState } from 'react';

interface WordBackgroundProps {
  currentSecond: number;
  isRunning: boolean;
}

const WORDS = [
  'LUST',
  'ANGER', 
  'EGO',
  'GREED',
  'PRIDE',
  'ATTACHMENT',
  'ENVY',
  'HATRED',
  'FEAR',
  'DELUSION'
];

const GRADIENT_HUES = [0, 28, 56, 84, 112, 140, 168, 196, 224, 280];

export default function WordBackground({ currentSecond, isRunning }: WordBackgroundProps) {
  const [displayedWord, setDisplayedWord] = useState('');
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (currentSecond >= 0 && currentSecond < 10) {
      setIsTransitioning(true);
      setTimeout(() => {
        setDisplayedWord(WORDS[currentSecond]);
        setIsTransitioning(false);
      }, 150);
    } else if (currentSecond >= 10) {
      setDisplayedWord('');
    }
  }, [currentSecond]);

  const hue = currentSecond >= 0 && currentSecond < 10 ? GRADIENT_HUES[currentSecond] : 217;
  const opacity = isTransitioning ? 0 : 1;
  const scale = isTransitioning ? 0.8 : 1;

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      style={{
        background: `linear-gradient(135deg, hsl(${hue}, 70%, 50%, 0.15) 0%, hsl(${(hue + 60) % 360}, 60%, 50%, 0.15) 100%)`,
        transition: 'background 500ms ease-in-out'
      }}
    >
      <div 
        className="text-[20vw] md:text-[15vw] font-light uppercase tracking-[0.2em] text-foreground/20"
        style={{
          fontFamily: "'Poppins', sans-serif",
          opacity,
          transform: `scale(${scale})`,
          transition: 'opacity 300ms ease-in-out, transform 200ms ease-in-out',
          backdropFilter: 'blur(12px)'
        }}
        data-testid="word-background"
      >
        {displayedWord}
      </div>
    </div>
  );
}
