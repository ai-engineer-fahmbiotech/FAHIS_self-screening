import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Volume1, Mic } from 'lucide-react';
import { useVoiceGuidance } from '../utils/voice-guidance';

interface VoiceControlProps {
  language: 'en' | 'ar';
}

export const VoiceControl: React.FC<VoiceControlProps> = ({ language }) => {
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [showControls, setShowControls] = useState(false);
  const { setEnabled, setVolume: setVoiceVolume, speak } = useVoiceGuidance(language);

  useEffect(() => {
    setEnabled(voiceEnabled);
  }, [voiceEnabled, setEnabled]);

  useEffect(() => {
    setVoiceVolume(volume);
  }, [volume, setVoiceVolume]);

  const toggleVoice = () => {
    const newState = !voiceEnabled;
    setVoiceEnabled(newState);
    
    if (newState) {
      // Test voice when enabled
      speak(
        language === 'en' 
          ? 'Voice guidance enabled. I will guide you through each step.'
          : 'تم تفعيل الإرشاد الصوتي. سأرشدك خلال كل خطوة.',
        { priority: 'high', interrupt: true }
      );
    }
  };

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="relative">
        {/* Main Voice Toggle Button */}
        <motion.button
          onClick={toggleVoice}
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
          className={`p-4 rounded-full shadow-2xl transition-all ${
            voiceEnabled
              ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
              : 'bg-gray-300 text-gray-600'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {voiceEnabled ? <Mic className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
        </motion.button>

        {/* Volume Control (appears on hover) */}
        {showControls && voiceEnabled && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => setShowControls(false)}
            className="absolute right-full mr-3 top-0 bg-white rounded-xl shadow-2xl p-4 w-48"
          >
            <div className="flex items-center gap-3 mb-2">
              <VolumeIcon className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-semibold text-gray-700">
                {language === 'en' ? 'Volume' : 'الصوت'}
              </span>
            </div>
            
            <input
              type="range"
              min="0"
              max="100"
              value={volume * 100}
              onChange={(e) => setVolume(parseInt(e.target.value) / 100)}
              className="w-full accent-blue-500"
            />
            
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0%</span>
              <span>{Math.round(volume * 100)}%</span>
              <span>100%</span>
            </div>
          </motion.div>
        )}

        {/* Voice Status Indicator */}
        {voiceEnabled && (
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"
          />
        )}
      </div>

      {/* Voice Enabled Badge */}
      {voiceEnabled && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 bg-white rounded-full px-3 py-1 shadow-lg"
        >
          <p className="text-xs font-semibold text-blue-600">
            {language === 'en' ? '🔊 Voice ON' : '🔊 الصوت مفعّل'}
          </p>
        </motion.div>
      )}
    </div>
  );
};
