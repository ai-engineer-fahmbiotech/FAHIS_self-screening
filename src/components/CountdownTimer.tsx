import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle, Heart, ArrowRight, Volume2 } from 'lucide-react';
import { FarahCharacter } from './FarahCharacter';
import { CalmingExercises } from './CalmingExercises';
import { useTranslation } from '../utils/translations';
import { voiceGuidance } from '../utils/voice-guidance';

interface CountdownTimerProps {
  initialMinutes: number;
  onComplete: () => void;
  language: 'en' | 'ar';
}

type CoolingPhase = 'intro' | 'cooling' | 'complete';

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  initialMinutes,
  onComplete,
  language
}) => {
  const { isRTL, formatNumber } = useTranslation(language);
  const [phase, setPhase] = useState<CoolingPhase>('intro');
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 1); // Convert to seconds
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const hasSpokenIntro = useRef(false);

  // Voice introduction when entering cooling period
  useEffect(() => {
    if (phase === 'intro' && !hasSpokenIntro.current) {
      hasSpokenIntro.current = true;
      
      const introMessage = language === 'en'
        ? `Hello! I'm Farah. Welcome to the cooling period. For the next ${initialMinutes} minutes, we'll help your body relax and reach its natural temperature. This is very important for accurate thermal imaging. Let me guide you through some calming exercises. First, please select a calming sound that you like - ocean waves, forest birds, soft rain, or nature sounds. Then, I will guide you through breathing exercises to help you relax completely.`
        : `مرحباً! أنا فرح. مرحباً بك في فترة التبريد. خلال الدقائق الـ ${initialMinutes} القادمة، سنساعد جسمك على الاسترخاء والوصول إلى درجة حرارته الطبيعية. هذا مهم جداً للتصوير الحراري الدقيق. دعيني أرشدك خلال بعض التمارين المهدئة. أولاً، اختاري صوتاً هادئاً تحبينه - أمواج المحيط، طيور الغابة، المطر الهادئ، أو أصوات الطبيعة. بعد ذلك، سأرشدك خلال تمارين التنفس لمساعدتك على الاسترخاء التام.`;
      
      setTimeout(() => {
        voiceGuidance.speak(introMessage, { priority: 'high', interrupt: true });
      }, 500);
    }
  }, [phase, language, initialMinutes]);

  // Timer countdown
  useEffect(() => {
    if (isActive && timeLeft > 0 && phase === 'cooling') {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            setIsActive(false);
            setPhase('complete');
            onComplete();
            
            // Voice completion message
            const completionMessage = language === 'en'
              ? 'Perfect! Your cooling period is complete. Your body temperature has normalized. You are now ready for thermal imaging. Great job staying calm and relaxed!'
              : 'ممتاز! انتهت فترة التبريد. تم تطبيع درجة حرارة جسمك. أنت الآن جاهزة للتصوير الحراري. عمل رائع في البقاء هادئة ومسترخية!';
            
            voiceGuidance.speak(completionMessage, { priority: 'high' });
            
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, timeLeft, phase, onComplete, language]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((initialMinutes * 60 - timeLeft) / (initialMinutes * 60)) * 1;

  const handleStartCooling = () => {
    setPhase('cooling');
    setIsActive(true);
    
    // Voice message when starting
    const startMessage = language === 'en'
      ? 'Great! Now let\'s begin. Follow the breathing circle on your screen. I will guide you: Breathe in slowly through your nose, hold gently, then breathe out slowly through your mouth. Let your shoulders relax. You are doing wonderfully.'
      : 'رائع! الآن لنبدأ. اتبعي دائرة التنفس على شاشتك. سأرشدك: تنفسي ببطء من أنفك، احبسي بلطف، ثم أخرجي الهواء ببطء من فمك. دعي كتفيك تسترخي. أنت تقومين بعمل رائع.';
    
    setTimeout(() => {
      voiceGuidance.speak(startMessage, { priority: 'high' });
    }, 1000);
  };

  // Introduction Phase
  if (phase === 'intro') {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`space-y-8 max-w-4xl mx-auto ${isRTL ? 'rtl' : 'ltr'}`}
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          {/* Farah's Welcome */}
          <div className="text-center">
            <FarahCharacter 
              message={language === 'en' 
                ? `Hello! I'm Farah, your wellness guide. Let me help you through the next ${initialMinutes} minutes.`
                : `مرحباً! أنا فرح، مرشدة الصحة الخاصة بك. دعيني أساعدك خلال الـ ${initialMinutes} دقيقة القادمة.`}
              expression="happy"
              showSpeechBubble={true}
              size="large"
              language={language}
            />
          </div>

          {/* Explanation Card */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  {language === 'en' ? 'Cooling & Relaxation Period' : 'فترة التبريد والاسترخاء'}
                </h2>
                <p className="text-lg text-purple-700">
                  {language === 'en' ? `${initialMinutes} minutes of guided wellness` : `${initialMinutes} دقيقة من العافية الموجهة`}
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">
                    {language === 'en' ? 'Why is this important?' : 'لماذا هذا مهم؟'}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'en' 
                      ? 'Your body needs to reach its natural resting temperature for accurate thermal imaging. This ensures the best results.'
                      : 'يحتاج جسمك للوصول إلى درجة حرارته الطبيعية أثناء الراحة للتصوير الحراري الدقيق. هذا يضمن أفضل النتائج.'}
                  </p>
                </div>
              </div>

              <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Volume2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">
                    {language === 'en' ? 'What will we do?' : 'ماذا سنفعل؟'}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'en' 
                      ? 'I will guide you through calming sounds, breathing exercises, and relaxation techniques. Just follow my voice and the visual guides.'
                      : 'سأرشدك خلال الأصوات الهادئة وتمارين التنفس وتقنيات الاسترخاء. فقط اتبعي صوتي والإرشادات المرئية.'}
                  </p>
                </div>
              </div>

              <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Heart className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">
                    {language === 'en' ? 'Your comfort matters' : 'راحتك مهمة'}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'en' 
                      ? 'This is your time to relax. Choose calming sounds you enjoy, follow the breathing exercises, and let me encourage you every step of the way.'
                      : 'هذا وقتك للاسترخاء. اختاري الأصوات الهادئة التي تستمتعين بها، اتبعي تمارين التنفس، ودعيني أشجعك في كل خطوة.'}
                  </p>
                </div>
              </div>
            </div>

            <motion.button
              onClick={handleStartCooling}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 rounded-full text-xl font-bold shadow-2xl flex items-center justify-center gap-3 hover:shadow-purple-500/50 transition-all"
            >
              {language === 'en' ? 'Start Cooling Period' : 'بدء فترة التبريد'}
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Tip Box */}
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-200"
          >
            <p className={`text-teal-800 text-center font-medium ${isRTL ? 'text-right' : 'text-left'}`}>
              💡 {language === 'en' 
                ? 'Tip: Find a comfortable position, take a deep breath, and get ready to relax.'
                : 'نصيحة: ابحثي عن وضعية مريحة، خذي نفساً عميقاً، واستعدي للاسترخاء.'}
            </p>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // Completion Phase
  if (phase === 'complete') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h3 className="text-3xl font-bold text-green-800">
          {language === 'en' ? 'Cooling Complete!' : 'انتهى التبريد!'}
        </h3>
        <FarahCharacter 
          message={language === 'en' 
            ? 'Perfect! Your body temperature has normalized. You did an amazing job staying calm and relaxed. You are now ready for thermal imaging!' 
            : 'ممتاز! تم تطبيع درجة حرارة جسمك. قمتِ بعمل رائع في البقاء هادئة ومسترخية. أنتِ الآن جاهزة للتصوير الحراري!'}
          expression="excited"
          showSpeechBubble={true}
          size="large"
          language={language}
        />
      </motion.div>
    );
  }

  // Cooling Phase (Active Timer) - Redesigned for single-screen view
  return (
    <div className={`h-screen flex flex-col p-4 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Compact Header with Timer */}
      <div className="flex items-center justify-between mb-4">
        {/* Timer - Compact */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex flex-col items-center justify-center shadow-lg">
              <div className="text-2xl font-bold text-white" dir="ltr">
                {formatNumber(String(minutes).padStart(2, '0'))}:{formatNumber(String(seconds).padStart(2, '0'))}
              </div>
            </div>
            {/* Progress ring */}
            <svg className="absolute inset-0 w-20 h-20 -z-10" viewBox="0 0 80 80">
              <circle
                cx="40" cy="40" r="36"
                fill="none"
                stroke="rgba(59, 130, 246, 0.2)"
                strokeWidth="4"
              />
              <motion.circle
                cx="40" cy="40" r="36"
                fill="none"
                stroke="#14b8a6"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 36}`}
                animate={{ strokeDashoffset: (1 - progress / 100) * 2 * Math.PI * 36 }}
                transform="rotate(-90 40 40)"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-600">
              {language === 'en' ? 'Cooling Period' : 'فترة التبريد'}
            </p>
            <p className="text-xs text-gray-500">
              {language === 'en' ? 'Stay relaxed' : 'ابقَ مسترخياً'}
            </p>
          </div>
        </div>

        {/* Farah - Compact */}
        <div className="flex-1 max-w-md mx-4">
          <FarahCharacter 
            message={language === 'en' 
              ? 'Follow the breathing circle below. You\'re doing great!' 
              : 'اتبع دائرة التنفس أدناه. أنت تقوم بعمل رائع!'}
            expression="reassuring"
            showSpeechBubble={true}
            size="small"
            language={language}
          />
        </div>
      </div>

      {/* Main Content - Centered and Visible */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <CalmingExercises language={language} timeRemaining={timeLeft} />
      </div>

    </div>
  );
};