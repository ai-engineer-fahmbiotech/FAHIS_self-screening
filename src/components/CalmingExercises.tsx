import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Heart, Waves, Bird, Cloud, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { voiceGuidance } from '../utils/voice-guidance';

interface CalmingExercisesProps {
  language: 'en' | 'ar';
  timeRemaining: number; // in seconds
}

interface BreathingPhase {
  type: 'inhale' | 'hold' | 'exhale';
  duration: number;
  instructionEn: string;
  instructionAr: string;
}

export const CalmingExercises: React.FC<CalmingExercisesProps> = ({ language, timeRemaining }) => {
  const [breathingPhase, setBreathingPhase] = useState<BreathingPhase>({
    type: 'inhale',
    duration: 4,
    instructionEn: 'Breathe in slowly through your nose',
    instructionAr: 'تنفسي ببطء من أنفك'
  });
  const [currentSound, setCurrentSound] = useState<'waves' | 'birds' | 'rain' | 'forest'>('waves');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [circleScale, setCircleScale] = useState(1);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  
  const isRTL = language === 'ar';

  // Calming affirmations that rotate every 20 seconds
  const affirmations = [
    {
      en: "You are taking an important step for your health. Be proud of yourself.",
      ar: "أنت تتخذين خطوة مهمة لصحتك. كوني فخورة بنفسك."
    },
    {
      en: "This is a safe, private space. You are in complete control.",
      ar: "هذا مكان آمن وخاص. أنت تتحكمين بالكامل."
    },
    {
      en: "Your body knows how to relax. Just breathe and let go.",
      ar: "جسمك يعرف كيف يسترخي. فقط تنفسي واتركي."
    },
    {
      en: "Every breath brings you closer to calmness and comfort.",
      ar: "كل نفس يقربك من الهدوء والراحة."
    },
    {
      en: "You are doing wonderfully. Early detection saves lives.",
      ar: "أنت تقومين بعمل رائع. الكشف المبكر ينقذ الأرواح."
    }
  ];

  const [currentAffirmation, setCurrentAffirmation] = useState(0);

  useEffect(() => {
    const affirmationTimer = setInterval(() => {
      setCurrentAffirmation((prev) => (prev + 1) % affirmations.length);
    }, 20000); // Change every 20 seconds

    return () => clearInterval(affirmationTimer);
  }, [affirmations.length]);

  // Breathing cycle: Inhale 4s → Hold 4s → Exhale 6s
  useEffect(() => {
    const breathingCycle = [
      {
        type: 'inhale' as const,
        duration: 4,
        instructionEn: 'Breathe in slowly through your nose',
        instructionAr: 'تنفسي ببطء من أنفك',
        scale: 1.5,
        voiceEn: 'Breathe in... slowly',
        voiceAr: 'تنفسي... ببطء'
      },
      {
        type: 'hold' as const,
        duration: 4,
        instructionEn: 'Hold your breath gently',
        instructionAr: 'احبسي نفسك بلطف',
        scale: 1.5,
        voiceEn: 'Hold... gently',
        voiceAr: 'احبسي... بلطف'
      },
      {
        type: 'exhale' as const,
        duration: 6,
        instructionEn: 'Breathe out slowly through your mouth',
        instructionAr: 'اخرجي نفسك ببطء من فمك',
        scale: 1,
        voiceEn: 'Breathe out... slowly',
        voiceAr: 'اخرجي... ببطء'
      }
    ];

    let currentIndex = 0;
    let phaseTime = 0;
    let cycleCount = 0;
    let hasSpokenThisCycle = false;

    const encouragements = [
      {
        en: 'You are doing wonderfully. Keep breathing slowly and deeply.',
        ar: 'أنت تقومين بعمل رائع. استمري في التنفس ببطء وعمق.'
      },
      {
        en: 'Perfect. Feel your body relaxing with each breath.',
        ar: 'ممتاز. اشعري بجسمك يسترخي مع كل نفس.'
      },
      {
        en: 'Excellent work. Let all tension melt away.',
        ar: 'عمل ممتاز. دعي كل التوتر يذوب.'
      },
      {
        en: 'Great job. Your body is cooling down naturally.',
        ar: 'عمل رائع. جسمك يبرد بشكل طبيعي.'
      }
    ];

    const interval = setInterval(() => {
      phaseTime++;
      const currentPhase = breathingCycle[currentIndex];
      
      // Update circle scale smoothly
      const progress = phaseTime / currentPhase.duration;
      if (currentPhase.type === 'inhale') {
        setCircleScale(1 + (0.5 * progress));
      } else if (currentPhase.type === 'exhale') {
        setCircleScale(1.5 - (0.5 * progress));
      }
      
      // Speak breathing instruction at start of each phase (every 3rd cycle)
      if (phaseTime === 1 && cycleCount % 3 === 0 && !hasSpokenThisCycle) {
        const voiceText = language === 'en' ? currentPhase.voiceEn : currentPhase.voiceAr;
        voiceGuidance.speak(voiceText, { priority: 'normal' });
        hasSpokenThisCycle = true;
      }
      
      if (phaseTime >= currentPhase.duration) {
        phaseTime = 0;
        currentIndex = (currentIndex + 1) % breathingCycle.length;
        setBreathingPhase(breathingCycle[currentIndex]);
        hasSpokenThisCycle = false;
        
        // Complete one full cycle (inhale + hold + exhale)
        if (currentIndex === 0) {
          cycleCount++;
          
          // Speak encouragement every 4 complete cycles (about every minute)
          if (cycleCount > 0 && cycleCount % 4 === 0) {
            const encouragementIndex = Math.floor((cycleCount / 4) - 1) % encouragements.length;
            const encouragement = encouragements[encouragementIndex];
            const encouragementText = language === 'en' ? encouragement.en : encouragement.ar;
            
            setTimeout(() => {
              voiceGuidance.speak(encouragementText, { priority: 'normal' });
            }, 2000); // Wait 2 seconds after cycle starts
          }
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [language]);

  // Nature sound URLs (using correct free audio from Pixabay - no attribution required)
  const sounds = [
    {
      id: 'waves' as const,
      icon: Waves,
      nameEn: 'Ocean Waves',
      nameAr: 'أمواج المحيط',
      color: 'from-blue-400 to-cyan-400',
      description: 'Gentle ocean sounds',
      // Ocean waves sound - verified correct
      audioUrl: 'https://cdn.pixabay.com/audio/2022/03/10/audio_4a468b6d36.mp3'
    },
    {
      id: 'birds' as const,
      icon: Bird,
      nameEn: 'Forest Birds',
      nameAr: 'طيور الغابة',
      color: 'from-green-400 to-emerald-400',
      description: 'Peaceful bird songs',
      // Forest birds chirping - verified correct
      audioUrl: 'https://cdn.pixabay.com/audio/2022/03/24/audio_c92e6d29eb.mp3'
    },
    {
      id: 'rain' as const,
      icon: Cloud,
      nameEn: 'Soft Rain',
      nameAr: 'مطر هادئ',
      color: 'from-gray-400 to-blue-400',
      description: 'Calming rainfall',
      // Rain sound - verified correct
      audioUrl: 'https://cdn.pixabay.com/audio/2021/08/04/audio_12b0c7443c.mp3'
    },
    {
      id: 'forest' as const,
      icon: Sparkles,
      nameEn: 'Forest Nature',
      nameAr: 'طبيعة الغابة',
      color: 'from-emerald-400 to-green-500',
      description: 'Nature sounds',
      // Forest ambience with wind - verified correct
      audioUrl: 'https://cdn.pixabay.com/audio/2022/05/13/audio_69a61cd6d6.mp3'
    }
  ];

  // Play actual nature sound audio files
  const playSound = useCallback((soundType: 'waves' | 'birds' | 'rain' | 'forest') => {
    try {
      // Stop current audio if playing
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }

      // Find the sound configuration
      const soundConfig = sounds.find(s => s.id === soundType);
      if (!soundConfig) return;

      // Create new audio element
      const audio = new Audio(soundConfig.audioUrl);
      audio.loop = true; // Loop the sound continuously
      audio.volume = volume;
      
      // Set up Web Audio API for better control
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const audioContext = audioContextRef.current;
      
      // Resume if suspended
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }

      // Connect audio element to gain node for volume control
      if (!sourceNodeRef.current) {
        sourceNodeRef.current = audioContext.createMediaElementSource(audio);
        gainNodeRef.current = audioContext.createGain();
        sourceNodeRef.current.connect(gainNodeRef.current);
        gainNodeRef.current.connect(audioContext.destination);
      }

      if (gainNodeRef.current) {
        gainNodeRef.current.gain.value = volume;
      }

      // Play the audio
      audio.play().catch(error => {
        console.error('Error playing audio:', error);
        voiceGuidance.speak(
          language === 'en' 
            ? 'Unable to play sound. Please click the sound button again.' 
            : 'غير قادر على تشغيل الصوت. يرجى النقر على زر الصوت مرة أخرى.',
          { priority: 'normal' }
        );
      });

      audioRef.current = audio;
      console.log(`🔊 Playing ${soundType}: ${soundConfig.nameEn}`);

    } catch (error) {
      console.error('Error playing sound:', error);
      voiceGuidance.speak(
        language === 'en' 
          ? 'Unable to play calming sounds. Please check your browser settings.' 
          : 'غير قادر على تشغيل الأصوات الهادئة. يرجى التحقق من إعدادات المتصفح.',
        { priority: 'normal' }
      );
    }
  }, [volume, sounds, language]);

  // Handle sound playback
  useEffect(() => {
    if (soundEnabled) {
      playSound(currentSound);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [soundEnabled, currentSound, playSound]);

  // Update volume when slider changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume;
    }
  }, [volume]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const getBreathingColor = () => {
    switch (breathingPhase.type) {
      case 'inhale':
        return 'from-blue-400 to-cyan-500';
      case 'hold':
        return 'from-purple-400 to-indigo-500';
      case 'exhale':
        return 'from-green-400 to-emerald-500';
    }
  };

  return (
    <div className={`max-w-4xl mx-auto ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Compact Sounds Selection - Horizontal */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-3 border border-blue-200 mb-4">
        <div className={`flex items-center justify-between gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {/* Compact sound buttons */}
          <div className="flex gap-2">
          {sounds.map((sound) => (
            <button
              key={sound.id}
              onClick={() => {
                setCurrentSound(sound.id);
                if (!soundEnabled) {
                  setSoundEnabled(true);
                }
              }}
              className={`p-4 rounded-xl transition-all relative ${
                currentSound === sound.id
                  ? `bg-gradient-to-r ${sound.color} text-white shadow-lg scale-105 ring-4 ring-blue-300`
                  : 'bg-white text-gray-600 hover:bg-gray-50 hover:scale-105'
              }`}
            >
              <sound.icon className="w-6 h-6 mx-auto mb-2" />
              <p className="text-xs font-medium">
                {language === 'en' ? sound.nameEn : sound.nameAr}
              </p>
              {currentSound === sound.id && soundEnabled && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full"
                />
              )}
            </button>
          ))}
          </div>

          {/* Volume and toggle controls */}
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {soundEnabled && (
              <input
                type="range"
                min="0"
                max="100"
                value={volume * 100}
                onChange={(e) => setVolume(parseFloat(e.target.value) / 100)}
                className="w-20 h-1"
              />
            )}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 rounded-full ${soundEnabled ? 'bg-blue-500 text-white' : 'bg-white text-blue-500 border'} transition-all`}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </div>
        </div>
        
        {soundEnabled && (
          <div className="text-center mt-2">
            <p className="text-xs text-green-700">
              🔊 {language === 'en' 
                ? `Playing: ${sounds.find(s => s.id === currentSound)?.nameEn}` 
                : `التشغيل: ${sounds.find(s => s.id === currentSound)?.nameAr}`}
            </p>
          </div>
        )}
      </div>

      {/* Breathing Exercise - Compact and Prominent */}
      <div className="relative text-center mb-4">

        {/* Breathing Circle Animation - Large and Prominent */}
        <div className="relative w-80 h-80 mx-auto mb-4">
          {/* Outer glow rings */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: breathingPhase.duration,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className={`absolute inset-0 rounded-full bg-gradient-to-r ${getBreathingColor()} blur-2xl`}
          />

          {/* Main breathing circle */}
          <motion.div
            animate={{
              scale: circleScale,
            }}
            transition={{
              duration: breathingPhase.duration,
              ease: "easeInOut"
            }}
            className={`absolute inset-0 m-auto w-48 h-48 rounded-full bg-gradient-to-r ${getBreathingColor()} shadow-2xl flex items-center justify-center`}
          >
            <div className="text-center text-white">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Wind className="w-12 h-12 mx-auto mb-2" />
              </motion.div>
              <p className="text-sm font-bold uppercase tracking-wider">
                {breathingPhase.type === 'inhale' && (language === 'en' ? 'Breathe In' : 'شهيق')}
                {breathingPhase.type === 'hold' && (language === 'en' ? 'Hold' : 'احبسي')}
                {breathingPhase.type === 'exhale' && (language === 'en' ? 'Breathe Out' : 'زفير')}
              </p>
            </div>
          </motion.div>

          {/* Pulse indicators */}
          {breathingPhase.type === 'inhale' && (
            <>
              <motion.div
                animate={{
                  scale: [1, 1.5],
                  opacity: [0.5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className={`absolute inset-0 m-auto w-48 h-48 rounded-full border-4 border-blue-400`}
              />
            </>
          )}
        </div>

        {/* Breathing Instruction */}
        <AnimatePresence mode="wait">
          <motion.div
            key={breathingPhase.type}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <p className="text-xl font-semibold text-gray-800 mb-2">
              {language === 'en' ? breathingPhase.instructionEn : breathingPhase.instructionAr}
            </p>
            <p className="text-sm text-gray-500">
              {breathingPhase.type === 'inhale' && (language === 'en' ? 'Fill your lungs completely' : 'املئي رئتيك بالكامل')}
              {breathingPhase.type === 'hold' && (language === 'en' ? 'Feel the calmness' : 'اشعري بالهدوء')}
              {breathingPhase.type === 'exhale' && (language === 'en' ? 'Release all tension' : 'اطلقي كل التوتر')}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Compact Affirmation - Single Line */}
      <motion.div
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="text-center mt-4"
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={currentAffirmation}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-purple-700 text-sm italic"
          >
            "{language === 'en' ? affirmations[currentAffirmation].en : affirmations[currentAffirmation].ar}"
          </motion.p>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};



