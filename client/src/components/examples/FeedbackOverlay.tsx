import FeedbackOverlay from '../FeedbackOverlay';

export default function FeedbackOverlayExample() {
  return (
    <div className="relative min-h-screen bg-background">
      <FeedbackOverlay 
        message="Congratulations, you have conquered the vices through Dhairya" 
        type="perfect"
        onClose={() => console.log('Overlay closed')}
      />
    </div>
  );
}
