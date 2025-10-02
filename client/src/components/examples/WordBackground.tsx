import { useState, useEffect } from 'react';
import WordBackground from '../WordBackground';

export default function WordBackgroundExample() {
  const [second, setSecond] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSecond(s => (s + 1) % 10);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <WordBackground currentSecond={second} isRunning={true} />
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-foreground text-2xl">Watch the words change every second</div>
      </div>
    </div>
  );
}
