import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CheckCircle, RotateCcw, AlertCircle, User, ArrowRight, Play, RefreshCw } from 'lucide-react';
import { FarahCharacter } from './FarahCharacter';

interface ImageCapturingStepProps {
  onComplete: (images: CapturedImages) => void;
  language: 'en' | 'ar';
}

interface CapturedImages {
  front: string | null;
  left: string | null;
  right: string | null;
}

type Position = 'front' | 'left' | 'right';
type InitializationState = 'idle' | 'initializing' | 'ready' | 'error' | 'timeout';

export const ImageCapturingStep: React.FC<ImageCapturingStepProps> = ({
  onComplete,
  language
}) => {
  const [currentPosition, setCurrentPosition] = useState<Position>('front');
  const [initState, setInitState] = useState<InitializationState>('idle');
  const [initError, setInitError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedImages, setCapturedImages] = useState<CapturedImages>({
    front: null,
    left: null,
    right: null
  });
  const [showPreview, setShowPreview] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [initProgress, setInitProgress] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const isRTL = language === 'ar';

  const positions = [
    {
      key: 'front' as Position,
      title: language === 'en' ? 'Front Position' : 'الوضعية الأمامية',
      subtitle: language === 'en' ? 'Position 1 of 3' : 'الوضعية ١ من ٣',
      instructions: language === 'en' 
        ? 'Stand facing the camera with both arms raised above your head'
        : 'قفي مواجهة للكاميرا مع رفع كلا الذراعين فوق رأسك',
      icon: '👤'
    },
    {
      key: 'left' as Position,
      title: language === 'en' ? 'Left Side Position' : 'الوضعية الجانبية اليسرى',
      subtitle: language === 'en' ? 'Position 2 of 3' : 'الوضعية ٢ من ٣',
      instructions: language === 'en' 
        ? 'Turn your left side toward the camera with your left arm raised'
        : 'استديري بجانبك الأيسر نحو الكاميرا مع رفع ذراعك الأيسر',
      icon: '🫲'
    },
    {
      key: 'right' as Position,
      title: language === 'en' ? 'Right Side Position' : 'الوضعية الجانبية اليمنى',
      subtitle: language === 'en' ? 'Position 3 of 3' : 'الوضعية ٣ من ٣',
      instructions: language === 'en' 
        ? 'Turn your right side toward the camera with your right arm raised'
        : 'استديري بجانبك الأيمن نحو الكاميرا مع رفع ذراعك الأيمن',
      icon: '🫱'
    }
  ];

  const currentPositionData = positions.find(p => p.key === currentPosition)!;

  // Cleanup function
  const cleanupCamera = useCallback(() => {
    console.log('Cleaning up camera resources...');
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
        console.log('Stopped camera track:', track.kind);
      });
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  }, []);

  // Initialize camera with timeout and proper error handling
  const initializeThermalCamera = useCallback(async () => {
    console.log('Starting thermal camera initialization...');
    setInitState('initializing');
    setInitError(null);
    setInitProgress(0);
    
    // Start progress animation
    progressIntervalRef.current = setInterval(() => {
      setInitProgress(prev => {
        if (prev >= 90) return prev; // Cap at 90% until actual success
        return prev + Math.random() * 10;
      });
    }, 200);

    // Create timeout promise
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutRef.current = setTimeout(() => {
        reject(new Error('Camera initialization timed out after 60 seconds'));
      }, 60000);
    });

    // Create camera initialization promise
    const cameraPromise = new Promise<MediaStream>(async (resolve, reject) => {
      try {
        // Check browser compatibility
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('Camera API not supported in this browser');
        }

        console.log('Requesting camera access...');
        
        // Get available devices first
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(device => device.kind === 'videoinput');
        
        console.log('Available video devices:', videoDevices.length);
        
        if (videoDevices.length === 0) {
          throw new Error('No camera devices detected on this device');
        }

        // Request camera stream with optimized constraints and timeout
        const getUserMediaPromise = navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 640, min: 320 },
            height: { ideal: 480, min: 240 },
            frameRate: { ideal: 15, max: 30 },
            facingMode: 'user'
          },
          audio: false
        });

        // Add specific timeout for getUserMedia (15 seconds)
        const getUserMediaTimeout = new Promise<never>((_, reject) => {
          setTimeout(() => {
            reject(new Error('Camera permission request timed out after 15 seconds'));
          }, 15000);
        });

        const stream = await Promise.race([getUserMediaPromise, getUserMediaTimeout]);

        console.log('Camera stream obtained successfully');
        
        // Attach stream to video element
        if (!videoRef.current) {
          throw new Error('Video element not available');
        }

        videoRef.current.srcObject = stream;
        streamRef.current = stream;

        // Wait for video to be ready
        return new Promise<MediaStream>((videoResolve, videoReject) => {
          const video = videoRef.current!;
          
          const onLoadedMetadata = () => {
            console.log('Video metadata loaded');
            video.removeEventListener('loadedmetadata', onLoadedMetadata);
            video.removeEventListener('error', onVideoError);
            
            // Add timeout for video playback
            const playbackTimeout = setTimeout(() => {
              console.error('Video playback timed out');
              videoReject(new Error('Video playback timed out'));
            }, 10000); // 10 second timeout for playback
            
            video.play()
              .then(() => {
                clearTimeout(playbackTimeout);
                console.log('Video playback started successfully');
                videoResolve(stream);
              })
              .catch((playError) => {
                clearTimeout(playbackTimeout);
                console.error('Video playback failed:', playError);
                videoReject(new Error('Failed to start video playback'));
              });
          };

          const onVideoError = (error: Event) => {
            console.error('Video element error:', error);
            video.removeEventListener('loadedmetadata', onLoadedMetadata);
            video.removeEventListener('error', onVideoError);
            videoReject(new Error('Video element failed to load'));
          };

          video.addEventListener('loadedmetadata', onLoadedMetadata);
          video.addEventListener('error', onVideoError);
          
          // Fallback timeout for video loading
          setTimeout(() => {
            video.removeEventListener('loadedmetadata', onLoadedMetadata);
            video.removeEventListener('error', onVideoError);
            videoReject(new Error('Video loading timed out'));
          }, 5000);
        });

      } catch (error) {
        console.error('Camera initialization error:', error);
        reject(error);
      }
    });

    try {
      // Race between camera initialization and timeout
      await Promise.race([cameraPromise, timeoutPromise]);
      
      // Success
      console.log('Camera initialization completed successfully');
      setInitProgress(100);
      setInitState('ready');
      
      // Clear timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      
    } catch (error: any) {
      console.error('Camera initialization failed:', error);
      
      // Clean up on error
      cleanupCamera();
      
      // Set error state
      setInitState('error');
      setInitError(error.message || 'Unknown camera initialization error');
      
      // Log detailed error information
      console.error('Detailed error info:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
    } finally {
      // Clear progress interval
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
    }
  }, [cleanupCamera]);

  // Start capture countdown
  const startCapture = useCallback(() => {
    if (initState !== 'ready') {
      console.warn('Cannot start capture, camera not ready. State:', initState);
      return;
    }
    
    console.log('Starting capture countdown for position:', currentPosition);
    setIsCapturing(true);
    setCountdown(3);

    const countdownInterval = setInterval(() => {
      setCountdown(prevCount => {
        if (prevCount === null) return null;
        
        if (prevCount <= 1) {
          clearInterval(countdownInterval);
          captureImage();
          return null;
        }
        return prevCount - 1;
      });
    }, 1000);
  }, [initState, currentPosition]);

  // Capture image from video stream
  const captureImage = useCallback(() => {
    console.log('Capturing image for position:', currentPosition);
    
    if (!videoRef.current || !canvasRef.current) {
      console.error('Video or canvas element not available');
      setIsCapturing(false);
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) {
      console.error('Could not get canvas context');
      setIsCapturing(false);
      return;
    }

    try {
      // Set canvas dimensions
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;

      console.log('Canvas dimensions:', canvas.width, 'x', canvas.height);
      
      // Draw current video frame to canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Get image data as base64
      const imageData = canvas.toDataURL('image/jpeg', 0.9);
      console.log('Image captured successfully, data length:', imageData.length);

      // Update captured images
      setCapturedImages(prev => ({
        ...prev,
        [currentPosition]: imageData
      }));

      setIsCapturing(false);
      setShowPreview(true);
      
      // Haptic feedback if available
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
      }
      
    } catch (error) {
      console.error('Image capture failed:', error);
      setIsCapturing(false);
      setInitError('Failed to capture image. Please try again.');
    }
  }, [currentPosition]);

  // Handle file upload for fallback mode
  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setUploadedImage(result);
      setCapturedImages(prev => ({
        ...prev,
        [currentPosition]: result
      }));
    };
    reader.readAsDataURL(file);
  }, [currentPosition]);

  // Advance to next position
  const advanceToNextPosition = useCallback(() => {
    setShowPreview(false);
    setUploadedImage(null);
    
    switch (currentPosition) {
      case 'front':
        setCurrentPosition('left');
        break;
      case 'left':
        setCurrentPosition('right');
        break;
      case 'right':
        // All positions captured, complete the process
        cleanupCamera();
        onComplete(capturedImages);
        break;
    }
  }, [currentPosition, capturedImages, onComplete, cleanupCamera]);

  // Retake current position
  const retakeImage = useCallback(() => {
    setCapturedImages(prev => ({
      ...prev,
      [currentPosition]: null
    }));
    setShowPreview(false);
    setUploadedImage(null);
  }, [currentPosition]);

  // Retry camera initialization
  const retryInitialization = useCallback(() => {
    cleanupCamera();
    setInitState('idle');
    setInitError(null);
    setInitProgress(0);
  }, [cleanupCamera]);

  // Enable fallback mode
  const enableFallbackMode = useCallback(() => {
    cleanupCamera();
    setFallbackMode(true);
    setInitState('idle');
  }, [cleanupCamera]);

  // Cleanup on unmount
  useEffect(() => {
    return cleanupCamera;
  }, [cleanupCamera]);

  // Get user-friendly error message
  const getUserErrorMessage = (errorMessage: string) => {
    if (errorMessage.includes('Camera permission request timed out')) {
      return language === 'en' 
        ? 'Camera permission request timed out. Please check if you have granted camera access and try again.'
        : 'انتهت مهلة طلب إذن الكاميرا. يرجى التحقق من منح إذن الوصول للكاميرا والمحاولة مرة أخرى.';
    }
    
    if (errorMessage.includes('Permission denied') || errorMessage.includes('NotAllowedError')) {
      return language === 'en' 
        ? 'Camera access was denied. Please allow camera permissions and try again.'
        : 'تم رفض الوصول للكاميرا. يرجى السماح بأذونات الكاميرا والمحاولة مرة أخرى.';
    }
    
    if (errorMessage.includes('NotFoundError') || errorMessage.includes('No camera devices')) {
      return language === 'en' 
        ? 'No camera detected. Please ensure your device has a functioning camera.'
        : 'لم يتم اكتشاف كاميرا. يرجى التأكد من أن جهازك يحتوي على كاميرا تعمل.';
    }
    
    if (errorMessage.includes('timeout') || errorMessage.includes('timed out')) {
      if (errorMessage.includes('Video playback timed out')) {
        return language === 'en' 
          ? 'Video playback is not starting. This may be due to browser restrictions or hardware issues.'
          : 'تشغيل الفيديو لا يبدأ. قد يكون هذا بسبب قيود المتصفح أو مشاكل الأجهزة.';
      }
      return language === 'en' 
        ? 'Camera initialization is taking too long. Your device might not be compatible.'
        : 'تهيئة الكاميرا تستغرق وقتاً طويلاً. قد لا يكون جهازك متوافقاً.';
    }
    
    return language === 'en' 
      ? 'We encountered an issue accessing the camera. This could be due to hardware limitations or browser compatibility.'
      : 'واجهنا مشكلة في الوصول للكاميرا. قد يكون هذا بسبب قيود الأجهزة أو توافق المتصفح.';
  };

  // Fallback mode UI
  if (fallbackMode) {
    return (
      <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {language === 'en' ? 'Manual Image Upload' : 'رفع الصورة يدوياً'}
          </h2>
          <p className="text-gray-600">
            {currentPositionData.subtitle}
          </p>
        </div>

        <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200 text-center">
          <div className="text-4xl mb-3">{currentPositionData.icon}</div>
          <h3 className="text-xl font-bold text-blue-800 mb-2">
            {currentPositionData.title}
          </h3>
          <p className="text-blue-700 mb-4">
            {language === 'en' 
              ? 'Since we couldn\'t access your camera, please upload an image for this position.'
              : 'نظراً لعدم تمكننا من الوصول لكاميراتك، يرجى رفع صورة لهذه الوضعية.'}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
          <label className="block w-full p-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl text-center cursor-pointer hover:bg-gray-100 transition-colors">
            <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <span className="text-lg font-medium text-gray-700">
              {language === 'en' ? 'Upload Image' : 'رفع صورة'}
            </span>
            <p className="text-sm text-gray-500 mt-2">
              {language === 'en' ? 'Click to select an image file' : 'انقر لاختيار ملف صورة'}
            </p>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload} 
              className="hidden"
            />
          </label>

          {uploadedImage && (
            <div className="mt-6 text-center">
              <img
                src={uploadedImage}
                alt={`${currentPosition} position`}
                className="w-48 h-32 object-cover rounded-lg border-2 border-gray-200 mx-auto mb-4"
              />
              <div className="flex space-x-4 justify-center">
                <button
                  onClick={retakeImage}
                  className="flex items-center space-x-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{language === 'en' ? 'Replace' : 'استبدال'}</span>
                </button>
                
                <button
                  onClick={advanceToNextPosition}
                  className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full font-semibold hover:scale-105 transition-transform"
                >
                  <span>
                    {currentPosition === 'right' 
                      ? (language === 'en' ? 'Complete Upload' : 'إكمال الرفع')
                      : (language === 'en' ? 'Next Position' : 'الوضعية التالية')
                    }
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          {language === 'en' ? 'Thermal Image Capture' : 'التقاط الصورة الحرارية'}
        </h2>
        <p className="text-gray-600">
          {currentPositionData.subtitle}
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center space-x-4 mb-6">
        {positions.map((pos, index) => (
          <div key={pos.key} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
              capturedImages[pos.key] 
                ? 'border-green-500 bg-green-50 text-green-600'
                : currentPosition === pos.key
                  ? 'border-pink-500 bg-pink-50 text-pink-600'
                  : 'border-gray-300 bg-gray-50 text-gray-400'
            }`}>
              {capturedImages[pos.key] ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <span className="text-sm font-bold">{index + 1}</span>
              )}
            </div>
            {index < positions.length - 1 && (
              <div className={`w-8 h-0.5 mx-2 ${
                capturedImages[positions[index].key] ? 'bg-green-500' : 'bg-gray-300'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Position Instructions */}
      <div className="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200 text-center">
        <div className="text-4xl mb-3">{currentPositionData.icon}</div>
        <h3 className="text-xl font-bold text-pink-800 mb-2">
          {currentPositionData.title}
        </h3>
        <p className="text-pink-700">
          {currentPositionData.instructions}
        </p>
      </div>

      {/* Camera Interface */}
      {initState === 'idle' && (
        <div className="text-center space-y-6">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Ready to Start Camera' : 'جاهز لبدء الكاميرا'}
            </h3>
            <p className="text-gray-600 mb-6">
              {language === 'en' 
                ? 'Click the button below to initialize the thermal camera for image capture.'
                : 'انقر على الزر أدناه لتهيئة الكاميرا الحرارية لالتقاط الصور.'}
            </p>
            <button
              onClick={initializeThermalCamera}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center space-x-3 mx-auto"
            >
              <Camera className="w-6 h-6" />
              <span>
                {language === 'en' ? 'Start Camera' : 'بدء الكاميرا'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Initialization Progress */}
      {initState === 'initializing' && (
        <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Camera className="w-8 h-8 text-blue-600 animate-pulse" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'Initializing Thermal Camera' : 'جاري تهيئة الكاميرا الحرارية'}
          </h3>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${initProgress}%` }}
            />
          </div>
          
          <p className="text-gray-600 mb-6">
            {language === 'en' 
              ? 'This may take a few moments. Please wait...'
              : 'قد يستغرق هذا بضع لحظات. يرجى الانتظار...'}
          </p>
          
          <button
            onClick={() => {
              cleanupCamera();
              setInitState('idle');
            }}
            className="text-gray-500 hover:text-gray-700 underline"
          >
            {language === 'en' ? 'Cancel' : 'إلغاء'}
          </button>
        </div>
      )}

      {/* Error State */}
      {initState === 'error' && initError && (
        <div className="bg-white rounded-2xl p-8 shadow-lg text-center border-2 border-red-200">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-red-800 mb-4">
            {language === 'en' ? 'Camera Access Issue' : 'مشكلة في الوصول للكاميرا'}
          </h3>
          <p className="text-red-700 mb-6 max-w-md mx-auto">
            {getUserErrorMessage(initError)}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={retryInitialization}
              className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{language === 'en' ? 'Try Again' : 'حاول مرة أخرى'}</span>
            </button>
            
            <button
              onClick={enableFallbackMode}
              className="flex items-center space-x-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors"
            >
              <span>{language === 'en' ? 'Upload Images Instead' : 'رفع الصور بدلاً من ذلك'}</span>
            </button>
          </div>
          
          <details className="mt-6 text-left">
            <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
              {language === 'en' ? 'Show technical details' : 'إظهار التفاصيل التقنية'}
            </summary>
            <pre className="mt-2 p-3 bg-gray-100 rounded text-xs text-gray-700 overflow-auto">
              {initError}
            </pre>
          </details>
        </div>
      )}

      {/* Camera Ready - Show Video Feed */}
      <div className={`relative bg-black rounded-2xl overflow-hidden ${
        initState === 'ready' && !showPreview ? '' : 'hidden'
      }`}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full aspect-video object-cover transform scale-x-[-1] ${
            isCapturing ? 'brightness-110' : ''
          }`}
        />
          
        {/* Position Guide Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className={`border-2 border-white/50 rounded-lg ${
            currentPosition === 'front' ? 'w-48 h-64' :
            currentPosition === 'left' ? 'w-32 h-64' :
            'w-32 h-64'
          } flex items-center justify-center`}>
            <User className="w-16 h-16 text-white/50" />
          </div>
          
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
            {language === 'en' ? 'Position yourself within the guide' : 'ضعي نفسك داخل الدليل'}
          </div>
        </div>

        {/* Countdown Overlay */}
        <AnimatePresence>
          {countdown !== null && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/50"
            >
              <div className="text-8xl font-bold text-white drop-shadow-lg">
                {countdown}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Captured Image Preview */}
      <AnimatePresence>
        {showPreview && capturedImages[currentPosition] && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200"
          >
            <div className="text-center mb-4">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-2" />
              <h4 className="text-xl font-bold text-green-800">
                {language === 'en' ? 'Image Captured Successfully!' : 'تم التقاط الصورة بنجاح!'}
              </h4>
            </div>
            
            <div className="flex justify-center mb-6">
              <img
                src={capturedImages[currentPosition]!}
                alt={`${currentPosition} position`}
                className="w-48 h-32 object-cover rounded-lg border-2 border-gray-200"
              />
            </div>

            <div className="flex space-x-4 justify-center">
              <button
                onClick={retakeImage}
                className="flex items-center space-x-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{language === 'en' ? 'Retake' : 'إعادة التقاط'}</span>
              </button>
              
              <button
                onClick={advanceToNextPosition}
                className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full font-semibold hover:scale-105 transition-transform"
              >
                <span>
                  {currentPosition === 'right' 
                    ? (language === 'en' ? 'Complete Imaging' : 'إكمال التصوير')
                    : (language === 'en' ? 'Next Position' : 'الوضعية التالية')
                  }
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Capture Button */}
      {initState === 'ready' && !showPreview && !isCapturing && (
        <div className="text-center">
          <FarahCharacter 
            message={language === 'en' 
              ? `Perfect! I can see you clearly. Position yourself as shown and click capture when ready.`
              : `ممتاز! يمكنني رؤيتك بوضوح. ضعي نفسك كما هو موضح واضغطي على التقاط عندما تكونين مستعدة.`
            }
            expression="encouraging"
            showSpeechBubble={true}
            size="medium"
          />
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startCapture}
            className="mt-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-3 mx-auto animate-pulse"
          >
            <Camera className="w-6 h-6" />
            <span>
              {language === 'en' ? 'Start Capture' : 'بدء التقاط'}
            </span>
          </motion.button>
          
          <p className="mt-4 text-sm text-gray-600">
            {language === 'en' 
              ? 'The countdown will begin when you click the button above'
              : 'سيبدأ العد التنازلي عند النقر على الزر أعلاه'}
          </p>
        </div>
      )}

      {/* Processing State */}
      {isCapturing && countdown === null && (
        <div className="text-center">
          <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Camera className="w-8 h-8 text-pink-600 animate-pulse" />
          </div>
          <p className="text-gray-600">
            {language === 'en' ? 'Processing image...' : 'جاري معالجة الصورة...'}
          </p>
          <div className="mt-2">
            <div className="inline-flex items-center space-x-1">
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      )}
      
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};