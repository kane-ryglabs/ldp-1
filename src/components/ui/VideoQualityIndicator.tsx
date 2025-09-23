

interface VideoQualityIndicatorProps {
  resolution: string;
  lowLatency: boolean;
  className?: string;
}

const VideoQualityIndicator: React.FC<VideoQualityIndicatorProps> = ({ resolution, lowLatency, className }) => {
  return (
    <div className={`flex items-center justify-center gap-1 text-sm text-gray-400 ${className}`}>
      {/* Placeholder for resolution icon */}
      🎥
      <span>{resolution}</span>
      {lowLatency && (
        <>
          {/* Placeholder for low latency icon */}
          ⚡️
          <span>-</span>
          <span>Low Latency</span>
        </>
      )}
    </div>
  );
};

export default VideoQualityIndicator;
