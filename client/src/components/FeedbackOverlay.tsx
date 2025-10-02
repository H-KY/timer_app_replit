import { useEffect } from 'react';

interface FeedbackOverlayProps {
  message: string;
  type: 'perfect' | 'excellent' | 'good';
  onClose: () => void;
}

export default function FeedbackOverlay({ message, type, onClose }: FeedbackOverlayProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'perfect' 
    ? 'bg-gradient-to-br from-chart-2/20 to-chart-2/10' 
    : type === 'excellent'
    ? 'bg-gradient-to-br from-chart-1/20 to-chart-1/10'
    : 'bg-gradient-to-br from-primary/20 to-primary/10';

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center z-50 backdrop-blur-2xl"
      style={{ animation: 'fadeIn 300ms ease-in' }}
      data-testid="feedback-overlay"
    >
      <div className={`${bgColor} p-12 rounded-lg max-w-2xl text-center`}>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="feedback-message">
          {message}
        </h2>
      </div>
    </div>
  );
}
