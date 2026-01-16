import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface VideoPlayerProps {
  videoUrl: string;
  thumbnail: string;
  title: string;
  onComplete?: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  thumbnail,
  title,
  onComplete
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
    onComplete?.();
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto bg-black rounded-xl overflow-hidden shadow-lg">
      <video
        ref={videoRef}
        className="w-full aspect-video"
        poster={thumbnail}
        onEnded={handleVideoEnd}
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Fallback for non-functional videos */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl flex items-center justify-center">
        <div className="text-center p-8">
          <Play className="w-16 h-16 text-pink-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
          <p className="text-gray-600 mb-4">
            Video content will be available soon
          </p>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-sm text-gray-700">
              This instructional video will demonstrate the complete FAHIS thermal imaging process at our certified medical facilities.
            </p>
          </div>
        </div>
      </div>
      
      {/* Video Controls Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showControls ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end"
      >
        <div className="w-full p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={togglePlay}
              className="bg-pink-500 hover:bg-pink-600 text-white p-2 rounded-full transition-colors"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
            </button>
            
            <button
              onClick={toggleMute}
              className="text-white hover:text-pink-300 transition-colors"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-white text-sm">{title}</span>
            <button className="text-white hover:text-pink-300 transition-colors">
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
      
      {/* Play Button Overlay (when not playing) */}
      {!isPlaying && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-black/30"
        >
          <button
            onClick={togglePlay}
            className="bg-pink-500 hover:bg-pink-600 text-white p-6 rounded-full shadow-xl transition-transform hover:scale-105"
          >
            <Play className="w-8 h-8 ml-1" />
          </button>
        </motion.div>
      )}
    </div>
  );
};