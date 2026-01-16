import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Clock, Shield, Camera, CheckCircle, User, Heart, AlertTriangle, Star, Send, MessageSquare, Lock, Thermometer } from 'lucide-react';
import { FarahCharacter } from '../components/FarahCharacter';
import { CountdownTimer } from '../components/CountdownTimer';
import { PositioningGuide } from '../components/PositioningGuide';
import { CompletionScreen } from '../components/CompletionScreen';
import { VideoPlayer } from '../components/VideoPlayer';
import { useTranslation } from '../utils/translations';

interface ScreeningPageProps {
  language: 'en' | 'ar';
  onNavigate: (page: string) => void;
  isDemoMode?: boolean;
}

export const ScreeningPage: React.FC<ScreeningPageProps> = ({ 
  language, 
  onNavigate, 
  isDemoMode = false 
}) => {
  const { t, isRTL } = useTranslation(language);
  const [roomCode, setRoomCode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [currentPosition, setCurrentPosition] = useState<'front' | 'left' | 'right'>('front');
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [showVideo, setShowVideo] = useState(false);
  const [coolingComplete, setCoolingComplete] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    rating: 0,
    experience: '',
    suggestions: '',
    wouldRecommend: null as boolean | null
  });
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const completionFiredRef = useRef(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [errorState, setErrorState] = useState<{
    visible: boolean;
    message: string;
    retryFunction?: () => void;
  }>({ visible: false, message: '' });
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Define step workflow constants
  const SELF_SCAN_STEPS = [
    { id: 1, name: 'preparation', label: language === 'en' ? 'Welcome' : 'الترحيب' },
    { id: 2, name: 'cooling', label: language === 'en' ? 'Cooling Period' : 'فترة التبريد' },
    { id: 3, name: 'clothing', label: language === 'en' ? 'Clothing Guidance' : 'إرشادات الملابس' },
    { id: 4, name: 'imaging', label: language === 'en' ? 'Thermal Imaging' : 'التصوير الحراري' },
    { id: 5, name: 'completion', label: language === 'en' ? 'Completion' : 'الإكمال' }
  ];

  // Pre-load positioning screen assets during component mount
  useEffect(() => {
    const preloadAssets = async () => {
      try {
        console.log("Pre-loading positioning screen assets...");
        
        // Pre-load positioning guide images
        const imageUrls = [
          'https://images.pexels.com/photos/4173624/pexels-photo-4173624.jpeg?auto=compress&cs=tinysrgb&w=800',
          'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800'
        ];
        
        const imagePromises = imageUrls.map(url => {
          return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = reject;
            img.src = url;
          });
        });
        
        await Promise.all(imagePromises);
        setAssetsLoaded(true);
        console.log("Positioning screen assets loaded successfully");
        
      } catch (error) {
        console.warn("Some assets failed to preload, but continuing:", error);
        setAssetsLoaded(true); // Continue anyway
      }
    };
    
    preloadAssets();
  }, []);
  
  const screeningSteps = [
    {
      id: 1,
      title: t('preparation'),
      icon: Shield,
      description: language === 'en' 
        ? 'Welcome and preparation phase'
        : 'مرحلة الترحيب والتحضير',
    },
    {
      id: 2,
      title: language === 'en' 
        ? `Cooling Period ${isDemoMode ? '(30 sec demo)' : '(10 min)'}` 
        : `فترة التبريد ${isDemoMode ? '(٣٠ ثانية عرض)' : '(١٠ دقائق)'}`,
      icon: Clock,
      description: language === 'en' 
        ? isDemoMode 
          ? '30-second cooling period (shortened for demonstration)'
          : '10-minute cooling and relaxation period'
        : isDemoMode
          ? 'فترة تبريد لمدة ٣٠ ثانية (مختصرة للعرض التوضيحي)'
          : 'فترة تبريد واسترخاء لمدة ١٠ دقائق',
    },
    {
      id: 3,
      title: language === 'en' ? 'Clothing Guidance' : 'إرشادات الملابس',
      icon: User,
      description: language === 'en' 
        ? 'Privacy-focused preparation instructions'
        : 'تعليمات التحضير مع التركيز على الخصوصية',
    },
    {
      id: 4,
      title: t('imaging'),
      icon: Camera,
      description: language === 'en' 
        ? 'Thermal imaging capture process'
        : 'عملية التقاط التصوير الحراري',
    },
    {
      id: 5,
      title: t('completion'),
      icon: CheckCircle,
      description: language === 'en' 
        ? 'Process completion and next steps'
        : 'إكمال العملية والخطوات التالية',
    },
  ];

  const handleRoomCodeSubmit = () => {
    if (roomCode.length === 6) {
      setIsAuthenticated(true);
    }
  };

  // Fixed Cooling Period Timer
  const startCoolingTimer = useCallback(() => {
    console.log("Starting cooling timer for", isDemoMode ? 30 : 600, "seconds");
    
    // Clear any existing timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    const duration = isDemoMode ? 30 : 600; // 30 seconds demo, 10 minutes production
    setTimeRemaining(duration);
    setIsTimerActive(true);
    setCoolingComplete(false);
    completionFiredRef.current = false;
    
    const startTime = Date.now();
    
    timerRef.current = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
      const newTimeRemaining = Math.max(0, duration - elapsedSeconds);
      
      setTimeRemaining(newTimeRemaining);
      
      // Check for completion
      if (newTimeRemaining === 0 && !completionFiredRef.current) {
        completionFiredRef.current = true;
        setIsTimerActive(false);
        setCoolingComplete(true);
        
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        
        console.log("Cooling period completed!");
        
        // Haptic feedback if available
        if (navigator.vibrate) {
          navigator.vibrate([200, 100, 200]);
        }
      }
    }, 500); // Update twice per second for smooth progress
  }, [isDemoMode]);

  // Handle feedback submission
  const handleFeedbackSubmit = useCallback(() => {
    console.log("Feedback submitted:", feedbackData);
    
    // In a real app, this would send to analytics/backend
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'feedback_submitted', {
        rating: feedbackData.rating,
        would_recommend: feedbackData.wouldRecommend,
        has_suggestions: feedbackData.suggestions.length > 0
      });
    }
    
    // Show success message and navigate
    setTimeout(() => {
      onNavigate('home');
    }, 1500);
  }, [feedbackData, onNavigate]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleStepComplete = useCallback(async () => {
    console.log("Step completion triggered", { 
      currentStep, 
      completedSteps, 
      stepName: SELF_SCAN_STEPS.find(s => s.id === currentStep)?.name || 'unknown'
    });
    
    try {
      // Clear any existing error state
      setErrorState({ visible: false, message: '' });
      
      // Clear any existing transition timeout
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
      
      setIsTransitioning(true);
      
      // Mark current step as completed
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep]);
      }
      
      // Determine next step
      const nextStep = currentStep + 1;
      const maxSteps = SELF_SCAN_STEPS.length;
      
      console.log(`Transitioning from step ${currentStep} to step ${nextStep}`);
      
      // Validate next step exists
      if (nextStep > maxSteps) {
        console.log("Workflow complete - all steps finished");
        setIsTransitioning(false);
        return;
      }
      
      // Add transition delay for better UX and state stability
      transitionTimeoutRef.current = setTimeout(() => {
        try {
          console.log(`Executing transition from step ${currentStep} to step ${nextStep}`);
          
          // Update current step
          setCurrentStep(nextStep);
          setIsTransitioning(false);
          
          // Log successful transition
          console.log("Step transition completed successfully", { 
            from: currentStep, 
            to: nextStep,
            stepName: SELF_SCAN_STEPS.find(s => s.id === nextStep)?.name || 'unknown',
            mode: isDemoMode ? 'demo' : 'production'
          });
          
          // Analytics event
          if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'step_transition_success', {
              from_step: currentStep,
              to_step: nextStep,
              mode: isDemoMode ? 'demo' : 'production'
            });
          }
          
        } catch (transitionError) {
          console.error("Error during step transition:", transitionError);
          setIsTransitioning(false);
          setErrorState({
            visible: true,
            message: language === 'en' 
              ? 'We encountered an issue loading the next screen. Please try again.'
              : 'واجهنا مشكلة في تحميل الشاشة التالية. يرجى المحاولة مرة أخرى.',
            retryFunction: () => handleStepComplete()
          });
        }
      }, 500);
      
    } catch (error) {
      console.error("Critical error in handleStepComplete:", error);
      setIsTransitioning(false);
      
      // Show user-friendly error message
      setErrorState({
        visible: true,
        message: language === 'en' 
          ? 'We encountered an issue loading the next screen. Please try again.'
          : 'واجهنا مشكلة في تحميل الشاشة التالية. يرجى المحاولة مرة أخرى.',
        retryFunction: () => handleStepComplete()
      });
      
      // Analytics event for error tracking
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'step_transition_error', {
          error_message: error.toString(),
          current_step: currentStep,
          step_name: SELF_SCAN_STEPS.find(s => s.id === currentStep)?.name || 'unknown',
          mode: isDemoMode ? 'demo' : 'production'
        });
      }
    }
  }, [currentStep, completedSteps, isDemoMode, language, SELF_SCAN_STEPS]);

  const handleCoolingComplete = useCallback(() => {
    console.log("Cooling period completed, transitioning to next step");
    
    try {
      setCoolingComplete(true);
      // Log analytics event
      console.log("Analytics: cooling_to_clothing_transition", {
        mode: isDemoMode ? 'demo' : 'production',
        timestamp: new Date().toISOString()
      });
      
      handleStepComplete();
      
    } catch (error) {
      console.error("Error in cooling completion handler:", error);
      // Force completion as fallback
      handleStepComplete();
    }
  }, [handleStepComplete, isDemoMode]);
  
  // Add error recovery function
  const handleRetry = useCallback(() => {
    console.log("Retrying current step", { currentStep });
    setErrorState({ visible: false, message: '' });
    setIsTransitioning(true);
    
    // Force re-render of current step by briefly resetting state
    const currentStepValue = currentStep;
    
    setTimeout(() => {
      setCurrentStep(currentStepValue);
      setIsTransitioning(false);
      console.log("Step retry completed");
    }, 500);
  }, [currentStep]);
  
  // Add manual step navigation for debugging (development only)
  const handleManualStepChange = useCallback((stepId: number) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Manual step change to: ${stepId}`);
      setCurrentStep(stepId);
      setIsTransitioning(false);
    }
  }, []);

  const handleImageCaptured = useCallback((imageData: string) => {
    try {
      console.log(`Image captured for position: ${currentPosition}`);
      
      const newImages = [...capturedImages, imageData];
      setCapturedImages(newImages);
      
      if (currentPosition === 'front') {
        console.log("Moving to left position");
        setCurrentPosition('left');
      } else if (currentPosition === 'left') {
        console.log("Moving to right position");
        setCurrentPosition('right');
      } else {
        console.log("All images captured, moving to completion");
        // All images captured, move to completion
        handleStepComplete();
      }
    } catch (error) {
      console.error("Error in handleImageCaptured:", error);
      setErrorState({
        visible: true,
        message: language === 'en' 
          ? 'Error processing image capture. Please try again.'
          : 'خطأ في معالجة التقاط الصورة. يرجى المحاولة مرة أخرى.',
        retryFunction: () => handleImageCaptured(imageData)
      });
    }
  }, [currentPosition, capturedImages, handleStepComplete, language]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  // Error Recovery Component
  const ErrorRecovery: React.FC = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    >
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-red-600 text-2xl">⚠️</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          {language === 'en' ? 'Loading Issue' : 'مشكلة في التحميل'}
        </h3>
        <p className="text-gray-600 mb-6">
          {errorState.message}
        </p>
        <div className="flex space-x-4 justify-center">
          <button
            onClick={() => {
              setErrorState({ visible: false, message: '' });
              if (errorState.retryFunction) {
                errorState.retryFunction();
              }
            }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
          >
            {language === 'en' ? 'Try Again' : 'حاول مرة أخرى'}
          </button>
          <button
            onClick={() => {
              setErrorState({ visible: false, message: '' });
              onNavigate('home');
            }}
            className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors"
          >
            {language === 'en' ? 'Go Home' : 'العودة للرئيسية'}
          </button>
        </div>
      </div>
    </motion.div>
  );

  // Room Code Entry Screen
  if (!isAuthenticated) {
    return (
      <div className={`min-h-screen py-12 flex items-center justify-center ${isRTL ? 'rtl' : 'ltr'} ${
        isDemoMode 
          ? 'bg-gradient-to-br from-orange-50 to-yellow-50' 
          : 'bg-gradient-to-br from-purple-50 to-pink-50'
      }`}>
        {/* Demo Mode Banner */}
        {isDemoMode && (
          <div className="fixed top-0 left-0 right-0 bg-orange-500 text-white py-2 px-4 text-center font-bold z-50">
            {language === 'en' ? 'DEMONSTRATION VERSION' : 'نسخة العرض التوضيحي'}
          </div>
        )}
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`bg-white rounded-3xl p-8 shadow-xl max-w-md w-full mx-4 ${
            isDemoMode ? 'border-4 border-orange-300' : ''
          }`}
        >
          {isDemoMode && (
            <div className="bg-orange-100 border border-orange-300 rounded-xl p-4 mb-6">
              <h3 className="font-bold text-orange-800 mb-2">
                {language === 'en' ? 'DEMONSTRATION MODE' : 'وضع العرض التوضيحي'}
              </h3>
              <p className="text-orange-700 text-sm">
                {language === 'en' 
                  ? 'This demonstration shows the screening process with shortened wait times for educational purposes.'
                  : 'هذا العرض التوضيحي يُظهر عملية الفحص مع أوقات انتظار مختصرة لأغراض تعليمية.'}
              </p>
            </div>
          )}
          
          <div className="text-center mb-8">
            <Lock className={`w-16 h-16 mx-auto mb-4 ${
              isDemoMode ? 'text-orange-600' : 'text-purple-600'
            }`} />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {t('screeningTitle')}
            </h1>
            <p className="text-gray-600">
              {language === 'en' 
                ? 'Enter your room code to begin the private screening session'
                : 'أدخلي رمز الغرفة لبدء جلسة الفحص الخاصة'}
            </p>
          </div>

          <FarahCharacter 
            message={language === 'en' ? 'Welcome! Please enter your 6-digit room code to start.' : 'مرحباً! يرجى إدخال رمز الغرفة المكون من 6 أرقام للبدء.'}
            expression="explaining"
            showSpeechBubble={true}
          />

          <div className="mt-8 space-y-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('enterRoomCode')}
            </label>
            <div className={`p-4 rounded-xl mb-4 ${
              isDemoMode ? 'bg-orange-50 border border-orange-200' : 'bg-blue-50'
            }`}>
              <p className={`text-sm text-center ${
                isDemoMode ? 'text-orange-800' : 'text-blue-800'
              }`}>
                {language === 'en' 
                  ? 'Important: Thermal scanning takes place at FAHIS facilities using specialized equipment - not on your mobile phone'
                  : 'مهم: يتم المسح الحراري في منشآت فاحص باستخدام معدات متخصصة - وليس على هاتفك المحمول'}
              </p>
            </div>
            <input
              type="text"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder={t('roomCodePlaceholder')}
              className={`w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none text-center text-2xl font-mono tracking-widest ${
                isDemoMode ? 'focus:border-orange-500' : 'focus:border-purple-500'
              }`}
              maxLength={6}
            />
            <button
              onClick={handleRoomCodeSubmit}
              disabled={roomCode.length !== 6}
              className={`w-full text-white py-4 rounded-xl font-semibold text-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                isDemoMode 
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-600' 
                  : 'bg-gradient-to-r from-purple-500 to-pink-600'
              }`}
            >
              {t('startScreening')}
            </button>
          </div>

          <div className={`mt-6 p-4 rounded-xl ${
            isDemoMode ? 'bg-orange-50 border border-orange-200' : 'bg-pink-50'
          }`}>
            <p className={`text-sm text-center ${
              isDemoMode ? 'text-orange-800' : 'text-pink-800'
            }`}>
              {language === 'en' 
                ? isDemoMode
                  ? 'For demonstration purposes, you can use any 6-digit code (e.g., 123456) to proceed.'
                  : 'Your room code was provided when you booked your appointment. Use this code to access the private thermal imaging room at our facility.'
                : isDemoMode
                  ? 'لأغراض العرض التوضيحي، يمكنك استخدام أي رمز مكون من 6 أرقام (مثل 123456) للمتابعة.'
                  : 'تم توفير رمز الغرفة عند حجز موعدك. استخدمي هذا الرمز للوصول إلى غرفة التصوير الحراري الخاصة في منشأتنا.'}
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // Completion Screen
  if (currentStep > screeningSteps.length) {
    return (
      <div className={`min-h-screen py-12 ${isRTL ? 'rtl' : 'ltr'} ${
        isDemoMode 
          ? 'bg-gradient-to-br from-orange-50 to-yellow-50' 
          : 'bg-gradient-to-br from-green-50 to-pink-50'
      }`}>
        {isDemoMode && (
          <div className="fixed top-0 left-0 right-0 bg-orange-500 text-white py-2 px-4 text-center font-bold z-50">
            {language === 'en' ? 'DEMONSTRATION VERSION' : 'نسخة العرض التوضيحي'}
          </div>
        )}
        
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`bg-white rounded-3xl p-8 shadow-xl ${
              isDemoMode ? 'border-4 border-orange-300' : ''
            }`}
          >
            <CompletionScreen
              onNavigateHome={() => onNavigate('home')}
              language={language}
              isDemoMode={isDemoMode}
            />
            
            <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              {isDemoMode 
                ? (language === 'en' ? 'Demonstration Complete!' : 'انتهى العرض التوضيحي!')
                : (language === 'en' ? 'Screening Complete!' : 'انتهى الفحص!')
              }
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 text-center">
              {isDemoMode
                ? (language === 'en' 
                    ? 'You have completed the FAHIS screening demonstration. In actual screening, your thermal images would be analyzed by specialized software and reviewed by healthcare professionals.'
                    : 'لقد أكملت العرض التوضيحي لفحص فاحص. في الفحص الفعلي، سيتم تحليل صورك الحرارية بواسطة برامج متخصصة ومراجعتها من قبل المختصين الطبيين.')
                : (language === 'en'
                    ? 'Your thermal images will be analyzed by specialized software and reviewed by healthcare professionals'
                    : 'سيتم تحليل صورك الحرارية بواسطة برامج متخصصة ومراجعتها من قبل المختصين الطبيين')
              }
            </p>
            
            <FarahCharacter 
              message={isDemoMode
                ? (language === 'en' ? 'Great job completing the demonstration! Now you know what to expect during your actual screening.' : 'أحسنت في إكمال العرض التوضيحي! الآن تعرفين ما تتوقعينه أثناء الفحص الفعلي.')
                : (language === 'en' ? 'Great job! Your results will be reviewed by medical professionals.' : 'أحسنت! ستتم مراجعة نتائجك من قبل المختصين الطبيين.')
              }
              expression="encouraging"
              showSpeechBubble={true}
            />
            
            <div className="mt-8 space-y-4">
              <div className={`rounded-2xl p-6 ${
                isDemoMode ? 'bg-orange-50 border border-orange-200' : 'bg-purple-50'
              }`}>
                <h3 className={`font-bold mb-2 ${
                  isDemoMode ? 'text-orange-800' : 'text-purple-800'
                }`}>
                  {isDemoMode
                    ? (language === 'en' ? 'Ready for Real Screening?' : 'جاهزة للفحص الفعلي؟')
                    : (language === 'en' ? 'Next Steps:' : 'الخطوات التالية:')
                  }
                </h3>
                <ul className={`text-left space-y-2 ${
                  isDemoMode ? 'text-orange-700' : 'text-purple-700'
                }`}>
                  {isDemoMode ? (
                    <>
                      <li>• {language === 'en' ? 'Book your real appointment at a FAHIS facility' : 'احجزي موعدك الفعلي في منشأة فاحص'}</li>
                      <li>• {language === 'en' ? 'Actual screening requires 10 minutes of cooling' : 'الفحص الفعلي يتطلب ١٠ دقائق من التبريد'}</li>
                      <li>• {language === 'en' ? 'Professional thermal imaging equipment will be used' : 'سيتم استخدام معدات تصوير حراري احترافية'}</li>
                    </>
                  ) : (
                    <>
                      <li>• {language === 'en' ? 'Results will be available within 24-48 hours' : 'النتائج ستكون متاحة خلال ٢٤-٤٨ ساعة'}</li>
                      <li>• {language === 'en' ? 'Your healthcare provider will contact you' : 'سيتواصل معك مقدم الرعاية الصحية'}</li>
                      <li>• {t('getDressedMessage')}</li>
                    </>
                  )}
                </ul>
              </div>
              
              <button
                onClick={() => onNavigate('home')}
                className={`w-full text-white py-4 rounded-xl font-semibold text-lg hover:scale-105 transition-transform ${
                  isDemoMode 
                    ? 'bg-gradient-to-r from-orange-500 to-yellow-600' 
                    : 'bg-gradient-to-r from-pink-500 to-purple-600'
                }`}
              >
                {isDemoMode
                  ? (language === 'en' ? 'Book Real Appointment' : 'احجز موعد فعلي')
                  : (language === 'en' ? 'Back to Home' : 'العودة للرئيسية')
                }
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen py-12 ${isRTL ? 'rtl' : 'ltr'} ${
      isDemoMode 
        ? 'bg-gradient-to-br from-orange-50 to-yellow-50' 
        : 'bg-gradient-to-br from-purple-50 to-pink-50'
    }`}>
      {/* Demo Mode Banner */}
      {isDemoMode && (
        <div className="fixed top-0 left-0 right-0 bg-orange-500 text-white py-2 px-4 text-center font-bold z-50">
          {language === 'en' ? 'DEMONSTRATION VERSION' : 'نسخة العرض التوضيحي'}
        </div>
      )}
      
      <div className="max-w-6xl mx-auto px-4">
        {/* Progress Header */}
        <div className={`mb-8 ${isDemoMode ? 'mt-12' : ''}`}>
          <div className="flex items-center justify-center mb-6">
            <div className={`flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg ${
              isDemoMode ? 'border-2 border-orange-300' : ''
            }`}>
              <span className={`font-bold ${
                isDemoMode ? 'text-orange-600' : 'text-purple-600'
              }`}>
                {language === 'en' ? 'Step' : 'الخطوة'} {currentStep} / {screeningSteps.length}
              </span>
              <span className="text-gray-500 text-sm">
                ({SELF_SCAN_STEPS.find(s => s.id === currentStep)?.label || 'Unknown'})
              </span>
              {isDemoMode && (
                <span className="text-orange-600 text-sm">
                  {language === 'en' 
                    ? 'This demonstration shows the screening process with a 30-second cooling period for educational purposes.'
                    : 'هذا العرض التوضيحي يُظهر عملية الفحص مع فترة تبريد ٣٠ ثانية لأغراض تعليمية.'}
                  ({language === 'en' ? 'DEMO' : 'عرض'})
                </span>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-4 overflow-x-auto pb-4">
            {screeningSteps.map((step) => (
              <div 
                key={step.id}
                className={`flex flex-col items-center min-w-0 ${
                  currentStep >= step.id 
                    ? (isDemoMode ? 'text-orange-600' : 'text-purple-600')
                    : 'text-gray-400'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                  completedSteps.includes(step.id) 
                    ? 'border-green-500 bg-green-50' 
                    : currentStep >= step.id 
                      ? (isDemoMode ? 'border-orange-600 bg-orange-50' : 'border-purple-600 bg-purple-50')
                      : 'border-gray-300 bg-white'
                }`}>
                  {completedSteps.includes(step.id) ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <step.icon className="w-6 h-6" />
                  )}
                </div>
                <span className="text-xs mt-2 text-center max-w-20 truncate">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className={`bg-white rounded-3xl p-8 shadow-xl ${
              isDemoMode ? 'border-4 border-orange-300' : ''
            }`}
          >
            {/* Loading State */}
            {isTransitioning && (
              <div className="absolute inset-0 bg-white/80 rounded-3xl flex items-center justify-center z-10">
                <div className="text-center">
                  <div className={`animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 ${
                    isDemoMode ? 'border-orange-500' : 'border-purple-500'
                  }`}></div>
                  <p className="text-gray-600 font-medium">
                    {language === 'en' ? 'Loading next step...' : 'تحميل الخطوة التالية...'}
                  </p>
                </div>
              </div>
            )}
            
            {/* Step 1: Welcome & Preparation */}
            {currentStep === 1 && (
              <div className="text-center space-y-8">
                {isDemoMode && (
                  <div className="bg-orange-100 border border-orange-300 rounded-xl p-4 mb-6">
                    <h3 className="font-bold text-orange-800 mb-2">
                      {language === 'en' ? 'DEMONSTRATION MODE' : 'وضع العرض التوضيحي'}
                    </h3>
                    <p className="text-orange-700 text-sm">
                      {language === 'en' 
                        ? 'This demonstration shows the screening process with shortened wait times for educational purposes.'
                        : 'هذا العرض التوضيحي يُظهر عملية الفحص مع أوقات انتظار مختصرة لأغراض تعليمية.'}
                    </p>
                  </div>
                )}
                
                <div>
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    {t('welcomeToScreening')}
                  </h2>
                  <p className="text-xl text-gray-700 mb-6">
                    {t('privateRoomMessage')}
                  </p>
                </div>

                <FarahCharacter 
                  message={language === 'en' ? 'Welcome to your private screening room! I\'ll guide you through each step.' : 'مرحباً بك في غرفة الفحص الخاصة! سأرشدك خلال كل خطوة.'}
                  expression="happy"
                  showSpeechBubble={true}
                />

                <div className={`rounded-2xl p-6 max-w-2xl mx-auto ${
                  isDemoMode 
                    ? 'bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200' 
                    : 'bg-gradient-to-r from-pink-50 to-purple-50'
                }`}>
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <Thermometer className={`w-6 h-6 ${
                      isDemoMode ? 'text-orange-600' : 'text-pink-600'
                    }`} />
                    <h3 className={`font-bold ${
                      isDemoMode ? 'text-orange-800' : 'text-pink-800'
                    }`}>
                      {language === 'en' ? 'What to Expect:' : 'ما تتوقعينه:'}
                    </h3>
                  </div>
                  <ul className={`text-left space-y-2 ${
                    isDemoMode ? 'text-orange-700' : 'text-pink-700'
                  }`}>
                    <li>• {isDemoMode 
                      ? (language === 'en' 
                        ? '30-second cooling period (shortened for demonstration)'
                        : 'فترة تبريد لمدة ٣٠ ثانية (مختصرة للعرض التوضيحي)')
                      : t('coolingRequired')
                    }</li>
                    <li>• {language === 'en' ? 'Simple positioning for three thermal images' : 'وضعيات بسيطة لثلاث صور حرارية'}</li>
                    <li>• {language === 'en' ? 'Complete privacy throughout the process' : 'خصوصية كاملة طوال العملية'}</li>
                    <li>• {language === 'en' ? 'Automatic image processing and secure transmission' : 'معالجة تلقائية للصور ونقل آمن'}</li>
                  </ul>
                </div>

                <button
                  onClick={handleStepComplete}
                  className={`text-white px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${
                    isDemoMode 
                      ? 'bg-gradient-to-r from-orange-500 to-yellow-600' 
                      : 'bg-gradient-to-r from-purple-500 to-pink-600'
                  }`}
                >
                  {language === 'en' ? 'I\'m Ready to Begin' : 'أنا مستعدة للبدء'}
                </button>
              </div>
            )}

            {/* Step 2: Cooling Period */}
            {currentStep === 2 && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {language === 'en' ? 'Cooling & Relaxation Period' : 'فترة التبريد والاسترخاء'}
                  </h2>
                  <p className="text-lg text-gray-700 mb-6">
                    {isDemoMode
                      ? (language === 'en' 
                          ? 'Demonstration cooling period (30 seconds). Actual screening requires 10 minutes for accurate results.'
                          : 'فترة تبريد توضيحية (٣٠ ثانية). الفحص الفعلي يتطلب ١٠ دقائق للحصول على نتائج دقيقة.')
                      : (language === 'en'
                          ? 'For accurate results, you will need to cool down for 10 minutes before imaging'
                          : 'للحصول على نتائج دقيقة، ستحتاجين للتبريد لمدة ١٠ دقائق قبل التصوير')
                    }
                  </p>
                </div>

                {!coolingComplete && (
                  <CountdownTimer
                    initialMinutes={isDemoMode ? 0.5 : 10}
                    onComplete={handleCoolingComplete}
                    language={language}
                    isDemoMode={isDemoMode}
                  />
                )}

                {coolingComplete && (
                  <div className="text-center space-y-6">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-green-800">
                      {language === 'en' ? 'Cooling Complete!' : 'انتهى التبريد!'}
                    </h3>
                    <p className="text-green-700">
                      {language === 'en' 
                        ? 'Your body temperature has normalized. Ready to proceed to the next step.'
                        : 'تم تطبيع درجة حرارة جسمك. جاهزة للانتقال إلى الخطوة التالية.'}
                    </p>
                    <button
                      onClick={handleStepComplete}
                      className={`text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform ${
                        isDemoMode 
                          ? 'bg-gradient-to-r from-orange-500 to-yellow-600' 
                          : 'bg-gradient-to-r from-green-500 to-emerald-600'
                      }`}
                    >
                      {language === 'en' ? 'Continue to Next Step' : 'المتابعة إلى الخطوة التالية'}
                    </button>
                  </div>
                )}

                <div className={`rounded-2xl p-6 max-w-2xl mx-auto ${
                  isDemoMode ? 'bg-orange-50 border border-orange-200' : 'bg-blue-50'
                }`}>
                  <h3 className={`font-bold mb-3 ${
                    isDemoMode ? 'text-orange-800' : 'text-blue-800'
                  }`}>
                    {language === 'en' ? 'Why is cooling important?' : 'لماذا التبريد مهم؟'}
                  </h3>
                  <p className={isDemoMode ? 'text-orange-700' : 'text-blue-700'}>
                    {language === 'en' 
                      ? isDemoMode
                        ? 'Your body temperature needs to normalize after travel, physical activity, or stress. In actual screening, a full 10-minute period ensures the thermal images capture your true baseline temperature patterns for the most accurate results.'
                        : 'Your body temperature needs to normalize after travel, physical activity, or stress. This 10-minute period ensures the thermal images capture your true baseline temperature patterns for the most accurate screening results.'
                      : isDemoMode
                        ? 'تحتاج درجة حرارة جسمك للتطبيع بعد السفر أو النشاط البدني أو التوتر. في الفحص الفعلي، فترة كاملة مدتها ١٠ دقائق تضمن أن الصور الحرارية تلتقط أنماط درجة الحرارة الأساسية الحقيقية للحصول على أدق النتائج.'
                        : 'تحتاج درجة حرارة جسمك للتطبيع بعد السفر أو النشاط البدني أو التوتر. هذه الفترة التي تستغرق ١٠ دقائق تضمن أن الصور الحرارية تلتقط أنماط درجة الحرارة الأساسية الحقيقية للحصول على أدق نتائج الفحص.'
                    }
                  </p>
                </div>
              </div>
            )}

            {/* Step 3: Clothing Guidance */}
            {currentStep === 3 && (
              <div className="text-center space-y-8">
                {isDemoMode && (
                  <div className="bg-orange-100 border border-orange-300 rounded-xl p-4 mb-6">
                    <h3 className="font-bold text-orange-800 mb-2">
                      {language === 'en' ? 'DEMONSTRATION MODE' : 'وضع العرض التوضيحي'}
                    </h3>
                    <p className="text-orange-700 text-sm">
                      {language === 'en' 
                        ? 'This step shows preparation instructions for thermal imaging.'
                        : 'هذه الخطوة تُظهر تعليمات التحضير للتصوير الحراري.'}
                    </p>
                  </div>
                )}
                
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {language === 'en' ? 'Preparation for Imaging' : 'التحضير للتصوير'}
                  </h2>
                  <p className="text-xl text-gray-700 mb-6">
                    {language === 'en' 
                      ? 'Please remove clothing from the upper body for thermal imaging'
                      : 'يرجى خلع الملابس من الجزء العلوي للجسم للتصوير الحراري'}
                  </p>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 max-w-2xl mx-auto">
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <Shield className="w-8 h-8 text-green-600" />
                    <h3 className="font-bold text-green-800 text-xl">
                      {language === 'en' ? 'Your Privacy is Protected' : 'خصوصيتك محمية'}
                    </h3>
                  </div>
                  <ul className="text-green-700 space-y-3 text-left">
                    <li>• {language === 'en' 
                      ? 'You are in a private room. No one can see you. The thermal camera only captures temperature patterns, not photographs.'
                      : 'أنت في غرفة خاصة. لا يمكن لأحد رؤيتك. الكاميرا الحرارية تلتقط أنماط درجة الحرارة فقط، وليس صوراً فوتوغرافية.'}</li>
                    <li>• {language === 'en' 
                      ? 'Thermal imaging captures heat patterns, not physical details'
                      : 'التصوير الحراري يلتقط أنماط الحرارة، وليس التفاصيل الجسدية'}</li>
                    <li>• {language === 'en' 
                      ? 'The thermal images cannot identify your face or personal features'
                      : 'الصور الحرارية لا يمكنها تحديد وجهك أو ملامحك الشخصية'}</li>
                    <li>• {language === 'en' 
                      ? 'All data is encrypted and stored according to Saudi healthcare regulations'
                      : 'جميع البيانات مشفرة ومخزنة وفقاً للوائح الرعاية الصحية السعودية'}</li>
                  </ul>
                </div>

                <div className="rounded-2xl p-6 max-w-2xl mx-auto bg-gradient-to-r from-blue-50 to-purple-50">
                  <div className="flex items-center space-x-3 mb-4">
                    <Shield className="w-6 h-6 text-blue-600" />
                    <h3 className="font-bold text-blue-800">
                      {language === 'en' ? 'Important Information:' : 'معلومات مهمة:'}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-blue-700">
                    <li>• {language === 'en' ? 'You are in a completely private room' : 'أنت في غرفة خاصة تماماً'}</li>
                    <li>• {language === 'en' ? 'No one can see or hear you' : 'لا يمكن لأحد رؤيتك أو سماعك'}</li>
                    <li>• {language === 'en' ? 'The thermal camera only captures temperature patterns' : 'الكاميرا الحرارية تلتقط أنماط درجة الحرارة فقط'}</li>
                    <li>• {language === 'en' ? 'Take your time and proceed when ready' : 'خذي وقتك وتابعي عندما تكونين مستعدة'}</li>
                  </ul>
                </div>

                <FarahCharacter 
                  message={language === 'en' ? 'Take your time. You have complete privacy in this room.' : 'خذي وقتك. لديك خصوصية كاملة في هذه الغرفة.'}
                  expression="encouraging"
                  showSpeechBubble={true}
                />

                <button
                  onClick={handleStepComplete}
                  className={`text-white px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${
                    isDemoMode 
                      ? 'bg-gradient-to-r from-orange-500 to-yellow-600' 
                      : 'bg-gradient-to-r from-purple-500 to-pink-600'
                  }`}
                >
                  {language === 'en' ? 'I\'m ready to proceed' : 'أنا مستعدة للمتابعة'}
                </button>
              </div>
            )}

            {/* Step 4: Thermal Imaging */}
            {currentStep === 4 && (
              <div>
                {isDemoMode && (
                  <div className="bg-orange-100 border border-orange-300 rounded-xl p-4 mb-6">
                    <h3 className="font-bold text-orange-800 mb-2">
                      {language === 'en' ? 'DEMONSTRATION MODE' : 'وضع العرض التوضيحي'}
                    </h3>
                    <p className="text-orange-700 text-sm">
                      {language === 'en' 
                        ? 'This demonstrates the thermal imaging process with simulated positioning.'
                        : 'هذا يُظهر عملية التصوير الحراري مع وضعيات محاكاة.'}
                    </p>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {language === 'en' ? 'Thermal Imaging Process' : 'عملية التصوير الحراري'}
                  </h2>
                  <p className="text-lg text-gray-700">
                    {language === 'en' 
                      ? `Position ${capturedImages.length + 1} of 3: ${currentPosition.charAt(0).toUpperCase() + currentPosition.slice(1)} view`
                      : `الوضعية ${capturedImages.length + 1} من 3: منظر ${currentPosition === 'front' ? 'أمامي' : currentPosition === 'left' ? 'جانبي أيسر' : 'جانبي أيمن'}`
                    }
                  </p>
                </div>

                <PositioningGuide
                  position={currentPosition}
                  onImageCaptured={handleImageCaptured}
                  language={language}
                />
              </div>
            )}

            {/* Step 5: Completion */}
            {currentStep === 5 && (
              <div className="text-center space-y-8">
                {isDemoMode && (
                  <div className="bg-orange-100 border border-orange-300 rounded-xl p-4 mb-6">
                    <h3 className="font-bold text-orange-800 mb-2">
                      {language === 'en' ? 'DEMONSTRATION COMPLETE' : 'انتهى العرض التوضيحي'}
                    </h3>
                    <p className="text-orange-700 text-sm">
                      {language === 'en' 
                        ? 'This was a demonstration of the FAHIS screening process. Actual screening takes place at certified medical facilities.'
                        : 'هذا كان عرضاً توضيحياً لعملية فحص فاحص. الفحص الفعلي يتم في المنشآت الطبية المعتمدة.'}
                    </p>
                  </div>
                )}
                
                <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
                
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {isDemoMode 
                    ? (language === 'en' ? 'Demonstration Complete!' : 'انتهى العرض التوضيحي!')
                    : (language === 'en' ? 'All images have been captured successfully' : 'تم التقاط جميع الصور بنجاح')
                  }
                </h1>
                
                <p className="text-lg text-gray-600 mb-8">
                  {isDemoMode
                    ? (language === 'en' 
                        ? 'You have completed the FAHIS screening demonstration. In actual screening, your thermal images would be analyzed by specialized software and reviewed by healthcare professionals.'
                        : 'لقد أكملت العرض التوضيحي لفحص فاحص. في الفحص الفعلي، سيتم تحليل صورك الحرارية بواسطة برامج متخصصة ومراجعتها من قبل المختصين الطبيين.')
                    : (language === 'en'
                        ? 'Your thermal images will be analyzed by specialized software and reviewed by healthcare professionals'
                        : 'سيتم تحليل صورك الحرارية بواسطة برامج متخصصة ومراجعتها من قبل المختصين الطبيين')
                  }
                </p>
                
                {/* Progress Indicator */}
                <div className="flex justify-center space-x-4 mt-6">
                  {['front', 'left', 'right'].map((pos) => (
                    <div
                      key={pos}
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        capturedImages.includes(pos)
                          ? 'bg-green-500 text-white'
                          : currentPosition === pos
                          ? 'bg-pink-500 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {capturedImages.includes(pos) ? '✓' : pos === 'front' ? '1' : pos === 'left' ? '2' : '3'}
                    </div>
                  ))}
                </div>
                
                <FarahCharacter 
                  message={isDemoMode
                    ? (language === 'en' ? 'Great job completing the demonstration! Now you know what to expect during your actual screening.' : 'أحسنت في إكمال العرض التوضيحي! الآن تعرفين ما تتوقعينه أثناء الفحص الفعلي.')
                    : (language === 'en' ? 'Great job! Your results will be reviewed by medical professionals.' : 'أحسنت! ستتم مراجعة نتائجك من قبل المختصين الطبيين.')
                  }
                  expression="encouraging"
                  showSpeechBubble={true}
                />
                
                <div className="mt-8 space-y-4">
                  <div className={`rounded-2xl p-6 ${
                    isDemoMode ? 'bg-orange-50 border border-orange-200' : 'bg-purple-50'
                  }`}>
                    <h3 className={`font-bold mb-2 ${
                      isDemoMode ? 'text-orange-800' : 'text-purple-800'
                    }`}>
                      {isDemoMode
                        ? (language === 'en' ? 'Ready for Real Screening?' : 'جاهزة للفحص الفعلي؟')
                        : (language === 'en' ? 'Next Steps:' : 'الخطوات التالية:')
                      }
                    </h3>
                    <ul className={`text-left space-y-2 ${
                      isDemoMode ? 'text-orange-700' : 'text-purple-700'
                    }`}>
                      {isDemoMode ? (
                        <>
                          <li>• {language === 'en' ? 'Book your real appointment at a FAHIS facility' : 'احجزي موعدك الفعلي في منشأة فاحص'}</li>
                          <li>• {language === 'en' ? 'Actual screening requires 10 minutes of cooling' : 'الفحص الفعلي يتطلب ١٠ دقائق من التبريد'}</li>
                          <li>• {language === 'en' ? 'Professional thermal imaging equipment will be used' : 'سيتم استخدام معدات تصوير حراري احترافية'}</li>
                        </>
                      ) : (
                        <>
                          <li>• {language === 'en' ? 'Results will be available within 24-48 hours' : 'النتائج ستكون متاحة خلال ٢٤-٤٨ ساعة'}</li>
                          <li>• {language === 'en' ? 'Your healthcare provider will contact you' : 'سيتواصل معك مقدم الرعاية الصحية'}</li>
                          <li>• {language === 'en' ? 'You may get dressed now. Your results will be sent to your healthcare provider' : 'يمكنك ارتداء ملابسك الآن. ستُرسل نتائجك إلى مقدم الرعاية الصحية'}</li>
                        </>
                      )}
                    </ul>
                  </div>
                  
                  <button
                    onClick={() => onNavigate('home')}
                    className={`w-full text-white py-4 rounded-xl font-semibold text-lg hover:scale-105 transition-transform ${
                      isDemoMode 
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-600' 
                        : 'bg-gradient-to-r from-pink-500 to-purple-600'
                    }`}
                  >
                    {isDemoMode
                      ? (language === 'en' ? 'Book Real Appointment' : 'احجز موعد فعلي')
                      : (language === 'en' ? 'Back to Home' : 'العودة للرئيسية')
                    }
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        
        {/* Development Debug Panel */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mt-8 bg-gray-100 rounded-xl p-4 max-w-2xl mx-auto">
            <h4 className="font-bold text-gray-800 mb-3">🔧 Debug Panel (Development Only)</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>Current Step:</strong> {currentStep} ({SELF_SCAN_STEPS.find(s => s.id === currentStep)?.name || 'unknown'})</p>
                <p><strong>Is Transitioning:</strong> {isTransitioning ? 'Yes' : 'No'}</p>
                <p><strong>Demo Mode:</strong> {isDemoMode ? 'Yes' : 'No'}</p>
                <p><strong>Completed Steps:</strong> [{completedSteps.join(', ')}]</p>
              </div>
              <div>
                <p className="font-semibold mb-2">Manual Navigation:</p>
                <div className="flex flex-wrap gap-1">
                  {SELF_SCAN_STEPS.map((step) => (
                    <button
                      key={step.id}
                      onClick={() => handleManualStepChange(step.id)}
                      className={`px-2 py-1 text-xs rounded ${
                        currentStep === step.id 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {step.id}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleRetry}
                  className="mt-2 px-3 py-1 bg-yellow-500 text-white text-xs rounded hover:bg-yellow-600"
                >
                  Retry Current Step
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Error Recovery Modal */}
        {errorState.visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-red-600 text-2xl">⚠️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {language === 'en' ? 'Loading Issue' : 'مشكلة في التحميل'}
              </h3>
              <p className="text-gray-600 mb-6">
                {errorState.message}
              </p>
              <div className="flex space-x-4 justify-center">
                <button
                  onClick={() => {
                    setErrorState({ visible: false, message: '' });
                    if (errorState.retryFunction) {
                      errorState.retryFunction();
                    } else {
                      handleRetry();
                    }
                  }}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
                >
                  {language === 'en' ? 'Try Again' : 'حاول مرة أخرى'}
                </button>
                <button
                  onClick={() => {
                    setErrorState({ visible: false, message: '' });
                    onNavigate('home');
                  }}
                  className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors"
                >
                  {language === 'en' ? 'Go Home' : 'العودة للرئيسية'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setShowVideo(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <VideoPlayer
                videoUrl="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4"
                position={currentPosition}
                onImageCaptured={handleImageCaptured}
                onComplete={() => setShowVideo(false)}
              />
              <button
                onClick={() => setShowVideo(false)}
                className="mt-4 bg-white text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors mx-auto block"
              >
                {t('close')}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};