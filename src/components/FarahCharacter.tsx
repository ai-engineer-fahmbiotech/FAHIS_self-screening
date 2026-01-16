import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Star, Shield, Zap, MessageCircle } from 'lucide-react';

interface FarahCharacterProps {
  message?: string;
  expression?: 'welcoming' | 'reassuring' | 'encouraging' | 'celebratory' | 'explaining' | 'happy' | 'thoughtful' | 'proud' | 'compassionate' | 'confident';
  showSpeechBubble?: boolean;
  size?: 'small' | 'medium' | 'large';
  showGlow?: boolean;
  showHeartbeat?: boolean;
  language?: 'en' | 'ar';
}

export const FarahCharacter: React.FC<FarahCharacterProps> = ({ 
  message, 
  expression = 'welcoming', 
  showSpeechBubble = false,
  size = 'medium',
  showGlow = true,
  showHeartbeat = false,
  language = 'en'
}) => {
  const [isBlinking, setIsBlinking] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const [showFloatingHearts, setShowFloatingHearts] = useState(false);
  const gradientId = `farah-gradient-${Math.random().toString(36).substr(2, 9)}`;
  const smileGradientId = `farah-smile-gradient-${Math.random().toString(36).substr(2, 9)}`;
  const glowFilterId = `farah-glow-${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    // Natural blinking pattern
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 2000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    // Sparkles and hearts for joyful expressions
    if (expression === 'celebratory' || expression === 'encouraging' || expression === 'proud') {
      const sparkleInterval = setInterval(() => {
        setShowSparkles(true);
        setTimeout(() => setShowSparkles(false), 1500);
      }, 3000);

      const heartInterval = setInterval(() => {
        setShowFloatingHearts(true);
        setTimeout(() => setShowFloatingHearts(false), 2000);
      }, 4000);

      return () => {
        clearInterval(sparkleInterval);
        clearInterval(heartInterval);
      };
    }
  }, [expression]);

  const sizeClasses = {
    small: { container: 'w-28 h-28', character: 'w-24 h-24' },
    medium: { container: 'w-36 h-36', character: 'w-32 h-32' },
    large: { container: 'w-48 h-48', character: 'w-44 h-44' }
  };

  const currentSize = sizeClasses[size];

  // Expression-based styling
  const getExpressionStyles = () => {
    switch (expression) {
      case 'welcoming':
        return {
          glowColor: 'rgba(251, 113, 133, 0.5)',
          mouthCurve: 'M8,4 Q24,11 40,4',
        };
      case 'reassuring':
        return {
          glowColor: 'rgba(16, 185, 129, 0.4)',
          mouthCurve: 'M10,5 Q24,10 38,5',
        };
      case 'encouraging':
        return {
          glowColor: 'rgba(251, 191, 36, 0.6)',
          mouthCurve: 'M6,2 Q24,14 42,2',
        };
      case 'celebratory':
        return {
          glowColor: 'rgba(168, 85, 247, 0.6)',
          mouthCurve: 'M5,1 Q24,15 43,1',
        };
      case 'compassionate':
        return {
          glowColor: 'rgba(6, 182, 212, 0.4)',
          mouthCurve: 'M12,6 Q24,10 36,6',
        };
      case 'confident':
        return {
          glowColor: 'rgba(234, 88, 12, 0.5)',
          mouthCurve: 'M8,4 Q24,11 40,4',
        };
      case 'thoughtful':
        return {
          glowColor: 'rgba(139, 92, 246, 0.5)',
          mouthCurve: 'M14,6 Q24,8 34,6',
        };
      case 'proud':
        return {
          glowColor: 'rgba(245, 158, 11, 0.5)',
          mouthCurve: 'M8,3 Q24,12 40,3',
        };
      default: // happy
        return {
          glowColor: 'rgba(245, 158, 11, 0.4)',
          mouthCurve: 'M8,4 Q24,11 40,4',
        };
    }
  };

  const styles = getExpressionStyles();

  return (
    <div className="relative flex flex-col items-center">
      {/* Speech Bubble - Modern Glassmorphism Style */}
      <AnimatePresence>
        {showSpeechBubble && message && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ 
              duration: 0.4, 
              ease: [0.4, 0, 0.2, 1],
              type: "spring",
              stiffness: 300,
              damping: 30
            }}
            className="relative mb-6 max-w-sm"
          >
            {/* Main bubble container with glassmorphism */}
            <div 
              className="relative p-5 sm:p-6 rounded-2xl sm:rounded-3xl backdrop-blur-xl border-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(253, 242, 248, 0.95) 50%, rgba(250, 232, 255, 0.9) 100%)',
                boxShadow: `
                  0 25px 50px -12px rgba(236, 72, 153, 0.25),
                  0 10px 25px -5px rgba(168, 85, 247, 0.2),
                  inset 0 2px 4px rgba(255, 255, 255, 0.6),
                  inset 0 -2px 4px rgba(236, 72, 153, 0.05)
                `,
                borderColor: 'rgba(255, 255, 255, 0.8)',
              }}
            >
              {/* Top accent line */}
              <div 
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-1 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(236, 72, 153, 0.5), transparent)'
                }}
              />

              {/* Message text */}
              <p className="text-gray-800 text-sm sm:text-base font-medium leading-relaxed text-center mb-3">
                {message}
              </p>
              
              {/* AI Badge */}
              <div className="flex items-center justify-center gap-2 mt-4">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 border border-pink-200">
                  <MessageCircle className="w-3.5 h-3.5 text-pink-600" />
                  <span className="text-xs font-semibold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    {language === 'en' ? 'Farah AI' : 'فرح الذكية'}
                  </span>
                </div>
              </div>
            </div>

            {/* Modern speech bubble pointer */}
            <div className="relative w-full h-4 flex justify-center">
              <div 
                className="w-6 h-6 transform rotate-45 -mt-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(253, 242, 248, 0.95) 0%, rgba(250, 232, 255, 0.9) 100%)',
                  borderRight: '2px solid rgba(255, 255, 255, 0.8)',
                  borderBottom: '2px solid rgba(255, 255, 255, 0.8)',
                  filter: 'drop-shadow(0 4px 6px rgba(236, 72, 153, 0.15))'
                }}
              />
            </div>
            
            {/* Decorative floating elements */}
            {(expression === 'welcoming' || expression === 'celebratory' || expression === 'encouraging') && (
              <>
                <motion.div
                  animate={{ 
                    y: [-2, -12, -2], 
                    x: [0, 3, 0],
                    opacity: [0.6, 1, 0.6],
                    rotate: [0, 10, 0],
                    scale: [0.9, 1.1, 0.9]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-2 -right-2"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center shadow-lg">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                </motion.div>
                <motion.div
                  animate={{ 
                    y: [-1, -8, -1], 
                    x: [0, -2, 0],
                    opacity: [0.5, 0.9, 0.5],
                    rotate: [0, -8, 0],
                    scale: [0.8, 1, 0.8]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
                  className="absolute -top-1 -left-2"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center shadow-lg">
                    <Heart className="w-3 h-3 text-white fill-current" />
                  </div>
                </motion.div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Character Container */}
      <motion.div
        animate={{
          y: [0, -3, 0],
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative"
      >
        {/* Glow effects */}
        {showGlow && (
          <>
            <div 
              className="absolute inset-0 rounded-full blur-3xl opacity-30"
              style={{
                background: `radial-gradient(circle, ${styles.glowColor} 0%, transparent 80%)`,
                transform: 'scale(2)'
              }}
            />
            <div 
              className="absolute inset-0 rounded-full blur-xl opacity-50"
              style={{
                background: `radial-gradient(circle, ${styles.glowColor} 0%, transparent 60%)`,
                transform: 'scale(1.5)'
              }}
            />
          </>
        )}

        {/* Heartbeat effect */}
        {showHeartbeat && (
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-pink-300 opacity-25"
          />
        )}

        {/* Sparkles and floating hearts */}
        <AnimatePresence>
          {showSparkles && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`sparkle-${i}`}
                  initial={{ opacity: 0, scale: 0, rotate: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0], 
                    scale: [0, 1.2, 0],
                    rotate: 360,
                    x: [0, (Math.random() - 0.5) * 80],
                    y: [0, (Math.random() - 0.5) * 80]
                  }}
                  transition={{ 
                    duration: 2, 
                    delay: i * 0.1,
                    ease: "easeOut"
                  }}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                >
                  {i % 3 === 0 ? (
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                  ) : i % 3 === 1 ? (
                    <Star className="w-3 h-3 text-pink-400 fill-current" />
                  ) : (
                    <Heart className="w-3 h-3 text-rose-400 fill-current" />
                  )}
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showFloatingHearts && (
            <>
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={`heart-${i}`}
                  initial={{ opacity: 0, scale: 0, y: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0], 
                    scale: [0, 1, 0],
                    y: [0, -40],
                    x: [(Math.random() - 0.5) * 30]
                  }}
                  transition={{ 
                    duration: 2.5, 
                    delay: i * 0.2,
                    ease: "easeOut"
                  }}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                >
                  <Heart className="w-3 h-3 text-pink-400 fill-current" />
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Main Character - Modern AI Avatar */}
        <div className={`relative ${currentSize.container}`}>
          {/* Outer Ring - Rotating Border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className={`absolute inset-0 ${currentSize.character} mx-auto`}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 opacity-30 blur-md" />
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <defs>
                <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="50%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="2"
                strokeDasharray="10 5"
                opacity="0.6"
              />
            </svg>
          </motion.div>

          {/* Main Avatar Container */}
          <div 
            className={`${currentSize.character} relative mx-auto`}
            style={{
              background: 'linear-gradient(135deg, #fdf2f8 0%, #fae8ff 50%, #fef3f2 100%)',
              borderRadius: '50%',
              boxShadow: `
                0 20px 60px rgba(236, 72, 153, 0.3),
                0 10px 30px rgba(168, 85, 247, 0.2),
                inset 0 2px 20px rgba(255, 255, 255, 0.8),
                inset 0 -2px 20px rgba(236, 72, 153, 0.1)
              `,
              border: '3px solid rgba(255, 255, 255, 0.8)',
            }}
          >
            
            {/* Inner Glow Layer */}
            <div 
              className="absolute inset-2 rounded-full"
              style={{
                background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.4) 0%, transparent 60%)',
              }}
            />

            {/* Avatar Face Background - Gradient Orb */}
            <div 
              className="absolute inset-3 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #ec4899 0%, #a855f7 50%, #f97316 100%)',
                boxShadow: 'inset 0 4px 12px rgba(0, 0, 0, 0.1)',
              }}
            >
              {/* Shine overlay */}
              <div 
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 0%, transparent 50%)',
                }}
              />
            </div>

            {/* Medical Cross Icon (subtle) */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <Shield className="w-1/2 h-1/2 text-white/20" style={{ width: size === 'large' ? '60px' : size === 'medium' ? '45px' : '30px', height: size === 'large' ? '60px' : size === 'medium' ? '45px' : '30px' }} />
            </motion.div>
            
            {/* AI Eyes - Modern Glowing Orbs */}
            <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 flex gap-3 sm:gap-4">
              {/* Left Eye */}
              <motion.div
                animate={{
                  scaleY: isBlinking ? 0.1 : 1,
                }}
                transition={{ duration: 0.15 }}
                className="relative"
              >
                <div 
                  className={`${size === 'large' ? 'w-4 h-4' : size === 'medium' ? 'w-3.5 h-3.5' : 'w-3 h-3'} rounded-full bg-white shadow-lg`}
                  style={{
                    boxShadow: '0 0 15px rgba(255, 255, 255, 0.8), inset 0 -2px 4px rgba(236, 72, 153, 0.3)'
                  }}
                >
                  {/* Iris */}
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${size === 'large' ? 'w-2.5 h-2.5' : size === 'medium' ? 'w-2 h-2' : 'w-1.5 h-1.5'} rounded-full`}
                    style={{
                      background: 'radial-gradient(circle, #ec4899 0%, #a855f7 100%)',
                      boxShadow: '0 0 8px rgba(236, 72, 153, 0.6)'
                    }}
                  >
                    {/* Pupil */}
                    <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${size === 'large' ? 'w-1.5 h-1.5' : 'w-1 h-1'} rounded-full bg-white`} />
                  </motion.div>
                  {/* Shine */}
                  <div className={`absolute top-1 ${language === 'ar' ? 'right-1' : 'left-1'} ${size === 'large' ? 'w-1.5 h-1.5' : 'w-1 h-1'} rounded-full bg-white opacity-60`} />
                </div>
              </motion.div>

              {/* Right Eye */}
              <motion.div
                animate={{
                  scaleY: isBlinking ? 0.1 : 1,
                }}
                transition={{ duration: 0.15 }}
                className="relative"
              >
                <div 
                  className={`${size === 'large' ? 'w-4 h-4' : size === 'medium' ? 'w-3.5 h-3.5' : 'w-3 h-3'} rounded-full bg-white shadow-lg`}
                  style={{
                    boxShadow: '0 0 15px rgba(255, 255, 255, 0.8), inset 0 -2px 4px rgba(236, 72, 153, 0.3)'
                  }}
                >
                  {/* Iris */}
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
                    className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${size === 'large' ? 'w-2.5 h-2.5' : size === 'medium' ? 'w-2 h-2' : 'w-1.5 h-1.5'} rounded-full`}
                    style={{
                      background: 'radial-gradient(circle, #ec4899 0%, #a855f7 100%)',
                      boxShadow: '0 0 8px rgba(236, 72, 153, 0.6)'
                    }}
                  >
                    {/* Pupil */}
                    <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${size === 'large' ? 'w-1.5 h-1.5' : 'w-1 h-1'} rounded-full bg-white`} />
                  </motion.div>
                  {/* Shine */}
                  <div className={`absolute top-1 ${language === 'ar' ? 'right-1' : 'left-1'} ${size === 'large' ? 'w-1.5 h-1.5' : 'w-1 h-1'} rounded-full bg-white opacity-60`} />
                </div>
              </motion.div>
            </div>
            
            {/* Smile - Glowing Arc */}
            <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2">
              <svg
                width={size === 'large' ? '48' : size === 'medium' ? '40' : '32'}
                height={size === 'large' ? '20' : size === 'medium' ? '16' : '12'}
                viewBox="0 0 48 20"
              >
                <defs>
                  <linearGradient id={smileGradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255, 255, 255, 0.9)" />
                    <stop offset="50%" stopColor="rgba(255, 255, 255, 1)" />
                    <stop offset="100%" stopColor="rgba(255, 255, 255, 0.9)" />
                  </linearGradient>
                  <filter id={glowFilterId}>
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d={styles.mouthCurve}
                  stroke={`url(#${smileGradientId})`}
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  filter={`url(#${glowFilterId})`}
                />
              </svg>
            </div>

            {/* Pulse rings for active state */}
            {(expression === 'explaining' || expression === 'welcoming') && (
              <>
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                  className="absolute inset-0 rounded-full border-2 border-pink-400"
                />
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.2, 0, 0.2],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 0.5
                  }}
                  className="absolute inset-0 rounded-full border-2 border-purple-400"
                />
              </>
            )}

            {/* AI Processing Indicator */}
            {expression === 'thoughtful' && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute -top-2 -right-2"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                  <Zap className="w-3 h-3 text-white" />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
