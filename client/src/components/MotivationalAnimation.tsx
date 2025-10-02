import { useEffect, useState } from 'react';

interface Ripple {
  id: number;
  delay: number;
}

export default function MotivationalAnimation() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const newRipples: Ripple[] = [];
    for (let i = 0; i < 5; i++) {
      newRipples.push({
        id: i,
        delay: i * 200
      });
    }
    setRipples(newRipples);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center" data-testid="motivational-animation">
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute w-32 h-32 border-4 border-primary rounded-full animate-ripple"
          style={{
            animationDelay: `${ripple.delay}ms`
          }}
        />
      ))}
    </div>
  );
}
