import ControlButtons from '../ControlButtons';

export default function ControlButtonsExample() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <ControlButtons 
        isRunning={false} 
        onReset={() => console.log('Reset clicked')} 
      />
    </div>
  );
}
