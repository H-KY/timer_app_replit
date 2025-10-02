import TimerDisplay from '../TimerDisplay';

export default function TimerDisplayExample() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <TimerDisplay time={7.42} isFlashing={false} />
    </div>
  );
}
