import { Button } from '@/components/ui/button';
import { RotateCcw, Space } from 'lucide-react';

interface ControlButtonsProps {
  isRunning: boolean;
  onReset: () => void;
}

export default function ControlButtons({ isRunning, onReset }: ControlButtonsProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      <Button
        size="lg"
        variant="outline"
        onClick={onReset}
        className="backdrop-blur-md px-6"
        data-testid="button-reset"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Reset
      </Button>
      
      <div className="flex items-center gap-3 text-muted-foreground text-sm backdrop-blur-md bg-card/30 px-4 py-2 rounded-md">
        <div className="flex items-center gap-2 px-3 py-1 bg-muted/50 rounded border border-border">
          <Space className="w-4 h-4" />
          <span className="font-mono">SPACE</span>
        </div>
        <span>to {isRunning ? 'pause' : 'start'}</span>
      </div>
    </div>
  );
}
