interface TimerDisplayProps {
  time: number;
  isFlashing: boolean;
}

export default function TimerDisplay({ time, isFlashing }: TimerDisplayProps) {
  const formattedTime = time.toFixed(2);
  
  return (
    <div className={`font-mono text-8xl md:text-9xl font-bold text-foreground ${isFlashing ? 'animate-flash' : ''}`}
         style={{
           textShadow: '0 0 30px hsla(var(--foreground), 0.3)',
           fontVariantNumeric: 'tabular-nums'
         }}
         data-testid="timer-display">
      {formattedTime}
    </div>
  );
}
