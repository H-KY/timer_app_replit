import FireworksAnimation from '../FireworksAnimation';

export default function FireworksAnimationExample() {
  return (
    <div className="relative min-h-screen bg-background">
      <FireworksAnimation />
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-foreground text-2xl">Fireworks!</div>
      </div>
    </div>
  );
}
