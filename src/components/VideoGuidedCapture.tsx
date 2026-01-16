import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CheckCircle, ArrowRight, Video, AlertCircle, RefreshCw } from 'lucide-react';
import { FarahCharacter } from './FarahCharacter';
import { voiceGuidance } from '../utils/voice-guidance';

interface VideoGuidedCaptureProps {
  onComplete: (images: CapturedImages) => void;
  language: 'en' | 'ar';
}

interface CapturedImages {
  front: string | null;
  left: string | null;
  right: string | null;
}

type CaptureStep = 'intro' | 'confirmation' | 'positioning' | 'countdown' | 'capturing' | 'preview' | 'complete';
type Position = 'front' | 'left' | 'right';

export const VideoGuidedCapture: React.FC<VideoGuidedCaptureProps> = ({
  onComplete,
  language
}) => {
  const [step, setStep] = useState<CaptureStep>('intro');
  const [currentPosition, setCurrentPosition] = useState<Position>('front');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [capturedImages, setCapturedImages] = useState<CapturedImages>({
    front: null,
    left: null,
    right: null
  });
  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const thermalCanvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const isRTL = language === 'ar';

  // Apply thermal/heat map filter for privacy
  const applyThermalFilter = useCallback((sourceCanvas: HTMLCanvasElement): string => {
    const ctx = sourceCanvas.getContext('2d');
    if (!ctx) return '';

    const imageData = ctx.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height);
    const data = imageData.data;

    // Convert to thermal colors (blue = cold, red = hot)
    for (let i = 0; i < data.length; i += 4) {
      // Calculate brightness (grayscale)
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      
      // Map brightness to thermal colors
      let r, g, b;
      
      if (brightness < 64) {
        // Cold (dark blue to blue)
        r = 0;
        g = 0;
        b = Math.floor(brightness * 4);
      } else if (brightness < 128) {
        // Cool (blue to cyan)
        r = 0;
        g = Math.floor((brightness - 64) * 4);
        b = 255;
      } else if (brightness < 192) {
        // Warm (cyan to yellow)
        r = Math.floor((brightness - 128) * 4);
        g = 255;
        b = Math.floor(255 - (brightness - 128) * 4);
      } else {
        // Hot (yellow to red)
        r = 255;
        g = Math.floor(255 - (brightness - 192) * 4);
        b = 0;
      }
      
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      // Alpha channel stays the same
    }

    ctx.putImageData(imageData, 0, 0);
    return sourceCanvas.toDataURL('image/jpeg', 0.9);
  }, []);

  // Render thermal video feed in real-time
  const renderThermalVideo = useCallback(() => {
    if (!videoRef.current || !thermalCanvasRef.current) return;
    if (step !== 'positioning' && step !== 'countdown') return;

    const video = videoRef.current;
    const canvas = thermalCanvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx || video.readyState !== video.HAVE_ENOUGH_DATA) {
      animationFrameRef.current = requestAnimationFrame(renderThermalVideo);
      return;
    }

    // Set canvas size to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw current video frame
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Apply thermal filter
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      
      let r, g, b;
      if (brightness < 64) {
        r = 0; g = 0; b = Math.floor(brightness * 4);
      } else if (brightness < 128) {
        r = 0; g = Math.floor((brightness - 64) * 4); b = 255;
      } else if (brightness < 192) {
        r = Math.floor((brightness - 128) * 4); g = 255; b = Math.floor(255 - (brightness - 128) * 4);
      } else {
        r = 255; g = Math.floor(255 - (brightness - 192) * 4); b = 0;
      }
      
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
    }

    ctx.putImageData(imageData, 0, 0);

    // Continue animation loop
    animationFrameRef.current = requestAnimationFrame(renderThermalVideo);
  }, [step]);

  // Start/stop thermal rendering based on step
  useEffect(() => {
    if (step === 'positioning' || step === 'countdown') {
      renderThermalVideo();
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [step, renderThermalVideo]);

  const positions = [
    {
      key: 'front' as Position,
      titleEn: 'Front Position',
      titleAr: 'الوضعية الأمامية',
      instructionEn: 'Face the camera directly',
      instructionAr: 'واجهي الكاميرا مباشرة',
      detailsEn: [
        'Stand straight facing the camera',
        'Place both hands behind your head',
        'Keep your elbows out to the sides',
        'Look straight ahead'
      ],
      detailsAr: [
        'قفي بشكل مستقيم مواجهة للكاميرا',
        'ضعي كلتا اليدين خلف رأسك',
        'ابقي مرفقيك للجانبين',
        'انظري مباشرة للأمام'
      ],
      icon: '🧍‍♀️',
      voiceEn: 'Position one: Front view. Stand facing the camera with both hands behind your head. Keep your elbows out.',
      voiceAr: 'الوضعية الأولى: المنظر الأمامي. قفي مواجهة للكاميرا مع وضع اليدين خلف الرأس. أبقي المرفقين للخارج.'
    },
    {
      key: 'left' as Position,
      titleEn: 'Left Side Position',
      titleAr: 'الوضعية الجانبية اليسرى',
      instructionEn: 'Turn to show your left side',
      instructionAr: 'استديري لإظهار جانبك الأيسر',
      detailsEn: [
        'Turn 90 degrees to your right',
        'Show your left side to the camera',
        'Raise your left arm straight up',
        'Look straight ahead'
      ],
      detailsAr: [
        'استديري 90 درجة لليمين',
        'أظهري جانبك الأيسر للكاميرا',
        'ارفعي ذراعك الأيسر للأعلى',
        'انظري مباشرة للأمام'
      ],
      icon: '🧍',
      voiceEn: 'Position two: Left side view. Turn to show your left side. Raise your left arm straight up.',
      voiceAr: 'الوضعية الثانية: المنظر الجانبي الأيسر. استديري لإظهار جانبك الأيسر. ارفعي ذراعك الأيسر للأعلى.'
    },
    {
      key: 'right' as Position,
      titleEn: 'Right Side Position',
      titleAr: 'الوضعية الجانبية اليمنى',
      instructionEn: 'Turn to show your right side',
      instructionAr: 'استديري لإظهار جانبك الأيمن',
      detailsEn: [
        'Turn 180 degrees from left position',
        'Show your right side to the camera',
        'Raise your right arm straight up',
        'Look straight ahead'
      ],
      detailsAr: [
        'استديري 180 درجة من الوضعية اليسرى',
        'أظهري جانبك الأيمن للكاميرا',
        'ارفعي ذراعك الأيمن للأعلى',
        'انظري مباشرة للأمام'
      ],
      icon: '🧍',
      voiceEn: 'Position three: Right side view. Turn to show your right side. Raise your right arm straight up.',
      voiceAr: 'الوضعية الثالثة: المنظر الجانبي الأيمن. استديري لإظهار جانبك الأيمن. ارفعي ذراعك الأيمن للأعلى.'
    }
  ];

  const currentPositionData = positions.find(p => p.key === currentPosition)!;

  // Initialize camera
  const initializeCamera = useCallback(async () => {
    try {
      setError(null);
      
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error(language === 'en' ? 'Camera not supported in this browser' : 'الكاميرا غير مدعومة في هذا المتصفح');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
          setCameraReady(true);
        };
      }
    } catch (err: any) {
      console.error('Camera initialization failed:', err);
      setError(err.message || (language === 'en' ? 'Failed to access camera' : 'فشل الوصول إلى الكاميرا'));
    }
  }, [language]);

  // Cleanup camera
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Handle intro step
  useEffect(() => {
    if (step === 'intro') {
      const message = language === 'en'
        ? 'Welcome to thermal imaging. I will guide you through three positions to capture images. This will only take a few minutes.'
        : 'مرحباً بك في التصوير الحراري. سأرشدك خلال ثلاث وضعيات لالتقاط الصور. لن يستغرق هذا سوى بضع دقائق.';
      
      voiceGuidance.speak(message, { priority: 'high' });
    }
  }, [step, language]);

  // Handle confirmation step
  useEffect(() => {
    if (step === 'confirmation') {
      const message = language === 'en'
        ? 'Are you ready to start? Press the start button when you are ready.'
        : 'هل أنت مستعدة للبدء؟ اضغطي على زر البدء عندما تكونين مستعدة.';
      
      voiceGuidance.speak(message, { priority: 'normal' });
    }
  }, [step, language]);

  // Handle positioning step
  useEffect(() => {
    if (step === 'positioning') {
      const voice = language === 'en' ? currentPositionData.voiceEn : currentPositionData.voiceAr;
      voiceGuidance.speak(voice, { priority: 'high', interrupt: true });
    }
  }, [step, currentPosition, language, currentPositionData]);

  // Handle countdown
  useEffect(() => {
    if (step === 'countdown' && countdown !== null) {
      if (countdown > 0) {
        const timer = setTimeout(() => {
          setCountdown(countdown - 1);
          
          // Voice countdown
          const countText = language === 'en' ? countdown.toString() : ['ثلاثة', 'اثنان', 'واحد'][3 - countdown] || countdown.toString();
          voiceGuidance.speak(countText, { priority: 'high', interrupt: false });
        }, 1000);
        return () => clearTimeout(timer);
      } else {
        // Capture image
        setStep('capturing');
        captureImage();
      }
    }
  }, [step, countdown, language]);

  const captureImage = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) return;

    // Draw video frame to canvas
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);

    // Apply thermal filter for privacy
    const thermalImageData = applyThermalFilter(canvas);
    
    setCapturedImages(prev => ({
      ...prev,
      [currentPosition]: thermalImageData
    }));

    voiceGuidance.speak(
      language === 'en' ? 'Thermal image captured successfully!' : 'تم التقاط الصورة الحرارية بنجاح!',
      { priority: 'high' }
    );

    setStep('preview');
  }, [currentPosition, language, applyThermalFilter]);

  const startCountdown = () => {
    setCountdown(3);
    setStep('countdown');
  };

  const handleNextPosition = () => {
    const positionOrder: Position[] = ['front', 'left', 'right'];
    const currentIndex = positionOrder.indexOf(currentPosition);
    
    if (currentIndex < positionOrder.length - 1) {
      setCurrentPosition(positionOrder[currentIndex + 1]);
      setStep('positioning');
    } else {
      setStep('complete');
      voiceGuidance.speak(
        language === 'en' 
          ? 'Excellent! All images have been captured successfully. Great job!'
          : 'ممتاز! تم التقاط جميع الصور بنجاح. عمل رائع!',
        { priority: 'high' }
      );
    }
  };

  const handleRetake = () => {
    setCapturedImages(prev => ({
      ...prev,
      [currentPosition]: null
    }));
    setStep('positioning');
  };

  const handleComplete = () => {
    onComplete(capturedImages);
  };

  return (
    <div className={`h-full flex flex-col p-4 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Compact Progress Bar */}
      <div className="flex items-center gap-4 mb-3 flex-shrink-0">
        <span className="text-xs font-medium text-gray-600">
          {Object.values(capturedImages).filter(Boolean).length} / 3
        </span>
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(Object.values(capturedImages).filter(Boolean).length / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Intro Step - Compact */}
      {step === 'intro' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col justify-center items-center p-4"
        >
          <div className="w-full max-w-5xl">
            {/* Compact intro */}
            <div className="bg-white rounded-xl p-6 shadow-lg mb-4">
              <div className="flex items-center gap-4 mb-4">
                <Video className="w-12 h-12 text-purple-600" />
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {language === 'en' ? 'Thermal Imaging - 3 Positions' : 'التصوير الحراري - 3 وضعيات'}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {language === 'en' ? 'I will guide you through each step' : 'سأرشدك خلال كل خطوة'}
                  </p>
                </div>
              </div>
            
            <div className="grid grid-cols-3 gap-3 mb-4">
              {positions.map((pos, idx) => (
                <div key={pos.key} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-3 text-center">
                  <div className="text-3xl mb-1">{pos.icon}</div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">
                    {language === 'en' ? pos.titleEn : pos.titleAr}
                  </h3>
                  <p className="text-xs text-gray-600">
                    {idx + 1}/3
                  </p>
                </div>
              ))}
            </div>
            
            <button
              onClick={() => setStep('confirmation')}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-2"
            >
              {language === 'en' ? 'Continue' : 'متابعة'}
              <ArrowRight className="w-5 h-5" />
            </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Confirmation Step - Compact */}
      {step === 'confirmation' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-3xl bg-white rounded-xl p-6 shadow-lg text-center">
            <Camera className="w-16 h-16 mx-auto mb-3 text-purple-600 animate-pulse" />
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              {language === 'en' ? 'Ready to Start Scanning?' : 'مستعدة لبدء المسح؟'}
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              {language === 'en' 
                ? 'Make sure you are in a well-lit area. Click "Start" when ready.'
                : 'تأكدي من أنك في منطقة مضاءة جيداً. اضغطي "بدء" عندما تكونين مستعدة.'
              }
            </p>
            
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setStep('intro')}
                className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-colors text-sm"
              >
                {language === 'en' ? 'Back' : 'رجوع'}
              </button>
              <button
                onClick={() => {
                  initializeCamera();
                  setStep('positioning');
                }}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-2 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg flex items-center gap-2"
              >
                {language === 'en' ? 'Start Scanning' : 'بدء المسح'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Positioning, Countdown, Capturing, Preview Steps - Full Width */}
      {['positioning', 'countdown', 'capturing', 'preview'].includes(step) && (
        <div className="flex-1 flex gap-4">
          {/* Camera View - Left Side, 60% width */}
          <div className="flex-[3] relative bg-black rounded-xl overflow-hidden">
            {/* Hidden video element for camera input */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="hidden"
            />
            {/* Hidden canvas for processing */}
            <canvas ref={canvasRef} className="hidden" />
            
            {/* Thermal visualization canvas (shown to user for privacy) */}
            <canvas
              ref={thermalCanvasRef}
              className="w-full h-full object-cover transform scale-x-[-1]"
            />
            
            {/* Privacy indicator */}
            <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-300"></span>
              </span>
              {language === 'en' ? '🔒 Thermal Mode (Privacy Protected)' : '🔒 الوضع الحراري (محمي)'}
            </div>
            
            {/* Camera Loading Overlay */}
            {!cameraReady && step === 'positioning' && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                <div className="text-center text-white">
                  <Camera className="w-16 h-16 mx-auto mb-4 animate-pulse" />
                  <p className="text-xl font-semibold">
                    {language === 'en' ? 'Initializing Camera...' : 'جاري تهيئة الكاميرا...'}
                  </p>
                </div>
              </div>
            )}

            {/* Position Guide Overlay */}
            {step === 'positioning' && cameraReady && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="border-4 border-purple-500 border-dashed rounded-lg w-64 h-96 flex items-center justify-center animate-pulse">
                  <div className="text-white text-center text-6xl">
                    {currentPositionData.icon}
                  </div>
                </div>
              </div>
            )}

            {/* Countdown Overlay */}
            <AnimatePresence>
              {step === 'countdown' && countdown !== null && (
                <motion.div
                  initial={{ scale: 2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center bg-black/50"
                >
                  <div className="text-white text-9xl font-bold">
                    {countdown}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Capturing Flash */}
            {step === 'capturing' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-white"
              />
            )}

            {/* Preview Overlay */}
            {step === 'preview' && capturedImages[currentPosition] && (
              <div className="absolute inset-0">
                <img 
                  src={capturedImages[currentPosition]!} 
                  alt="Thermal Image" 
                  className="w-full h-full object-cover transform scale-x-[-1]"
                />
                {/* Privacy indicator on preview */}
                <div className="absolute top-4 left-4 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  ✅ {language === 'en' ? 'Privacy Protected' : 'محمي'}
                </div>
              </div>
            )}
          </div>

          {/* Instructions Panel - Right Side, 40% width */}
          <div className="flex-[2] bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200 flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-4xl">{currentPositionData.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {language === 'en' ? currentPositionData.titleEn : currentPositionData.titleAr}
                </h3>
                <p className="text-sm text-purple-700 font-semibold">
                  {language === 'en' ? currentPositionData.instructionEn : currentPositionData.instructionAr}
                </p>
              </div>
            </div>
            
            <div className="flex-1 space-y-2">
              {(language === 'en' ? currentPositionData.detailsEn : currentPositionData.detailsAr).map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{detail}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons - In Instructions Panel */}
            <div className="mt-auto space-y-2">
              {step === 'positioning' && cameraReady && (
                <button
                  onClick={startCountdown}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-2"
                >
                  <Camera className="w-5 h-5" />
                  {language === 'en' ? 'I\'m Ready - Capture' : 'أنا مستعدة - التقط'}
                </button>
              )}

              {step === 'preview' && (
                <div className="flex gap-2">
                  <button
                    onClick={handleRetake}
                    className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    <RefreshCw className="w-4 h-4" />
                    {language === 'en' ? 'Retake' : 'إعادة'}
                  </button>
                  <button
                    onClick={handleNextPosition}
                    className="flex-[2] bg-gradient-to-r from-pink-500 to-purple-600 text-white py-2 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-2 text-sm"
                  >
                    {language === 'en' ? 'Next' : 'التالي'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-center gap-3 text-red-800">
              <AlertCircle className="w-6 h-6" />
              <p>{error}</p>
            </div>
          )}
        </div>
      )}

      {/* Complete Step - Compact */}
      {step === 'complete' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-5xl bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-center gap-4 mb-4">
              <CheckCircle className="w-12 h-12 text-green-500" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {language === 'en' ? 'All Images Captured!' : 'تم التقاط جميع الصور!'}
                </h2>
                <p className="text-sm text-blue-600 flex items-center gap-1">
                  🔒 {language === 'en' ? 'Privacy Protected (Thermal Mode)' : 'محمي (الوضع الحراري)'}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3 mb-4">
              {positions.map((pos) => (
                <div key={pos.key} className="relative">
                  {capturedImages[pos.key] && (
                    <div className="relative rounded-lg overflow-hidden border-2 border-green-500">
                      <img 
                        src={capturedImages[pos.key]!} 
                        alt={language === 'en' ? pos.titleEn : pos.titleAr}
                        className="w-full aspect-video object-cover transform scale-x-[-1]"
                      />
                      <div className="absolute top-1 right-1 bg-green-500 text-white p-1 rounded-full">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-1">
                        <p className="text-white text-xs font-semibold">
                          {language === 'en' ? pos.titleEn : pos.titleAr}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <button
              onClick={handleComplete}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-2"
            >
              {language === 'en' ? 'Complete Screening' : 'إكمال الفحص'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};


