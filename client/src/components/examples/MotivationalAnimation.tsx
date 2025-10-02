import MotivationalAnimation from '../MotivationalAnimation';

export default function MotivationalAnimationExample() {
  return (
    <div className="relative min-h-screen bg-background">
      <MotivationalAnimation />
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-foreground text-2xl">Keep going!</div>
      </div>
    </div>
  );
}
