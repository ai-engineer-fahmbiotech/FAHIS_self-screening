import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CheckCircle, RotateCcw, AlertCircle, Play, Pause } from 'lucide-react';
import { FarahCharacter } from './FarahCharacter';

interface SelfScanCaptureProps {
  language: 'en' | 'ar';
  onComplete: (results: any) => void;
  onBack: () => void;
}

export const SelfScanCapture: React.FC<SelfScanCaptureProps> = ({
  language,
  onComplete,
  onBack
}) => {
  const [scanState, setScanState] = useState<'setup' | 'scanning' | 'processing' | 'complete'>('setup');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const isRTL = language === 'ar';

  // Initialize camera
  const initializeCamera = useCallback(async () => {
    try {
      setError(null);
      
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera not supported in this browser');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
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
      setError(err.message || 'Failed to access camera');
    }
  }, []);

  // Start scanning process
  const startScan = useCallback(() => {
    if (!cameraReady) return;
    
    setScanState('scanning');
    setCountdown(3);

    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev === null || prev <= 1) {
          clearInterval(countdownInterval);
          performScan();
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  }, [cameraReady]);

  // Perform the actual scan
  const performScan = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) return;

    // Capture image
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);
    
    const imageData = canvas.toDataURL('image/jpeg', 0.9);
    setCapturedImage(imageData);

    // Simulate processing
    setScanState('processing');
    setProgress(0);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setScanState('complete');
          
          // Simulate scan results
          setTimeout(() => {
            onComplete({
              timestamp: new Date().toISOString(),
              image: imageData,
              status: 'completed',
              recommendations: [
                language === 'en' 
                  ? 'Consider booking a professional appointment for comprehensive assessment'
                  : 'فكري في حجز موعد مهني للتقييم الشامل'
              ]
            });
          }, 1000);
          
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  }, [language, onComplete]);

  // Cleanup camera
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Retry scan
  const retryScan = useCallback(() => {
    setCapturedImage(null);
    setScanState('setup');
    setProgress(0);
    setError(null);
  }, []);

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'en' ? 'Self Scan Capture' : 'التقاط الفحص الذاتي'}
        </h2>
        <p className="text-gray-600">
          {scanState === 'setup' && (language === 'en' ? 'Position yourself and start the scan' : 'ضعي نفسك وابدئي المسح')}
          {scanState === 'scanning' && (language === 'en' ? 'Stay still during capture' : 'ابقي ثابتة أثناء التقاط الصور')}
          {scanState === 'processing' && (language === 'en' ? 'Processing your scan...' : 'جاري معالجة المسح...')}
          {scanState === 'complete' && (language === 'en' ? 'Scan completed successfully' : 'تم إكمال المسح بنجاح')}
        </p>
      </div>

      {/* Camera Interface */}
      <div className="relative bg-black rounded-2xl overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full aspect-video object-cover transform scale-x-[-1]"
        />
        
        {/* Camera Setup Overlay */}
        {scanState === 'setup' && !cameraReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70">
            <div className="text-center text-white">
              <Camera className="w-16 h-16 mx-auto mb-4 animate-pulse" />
              <h3 className="text-xl font-bold mb-2">
                {language === 'en' ? 'Initializing Camera' : 'جاري تهيئة الكاميرا'}
              </h3>
              <button
                onClick={initializeCamera}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
              >
                {language === 'en' ? 'Start Camera' : 'بدء الكاميرا'}
              </button>
            </div>
          </div>
        )}

        {/* Position Guide */}
        {cameraReady && scanState === 'setup' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="border-2 border-white/50 rounded-lg w-48 h-64 flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-4xl mb-2">👤</div>
                <p className="text-sm">
                  {language === 'en' ? 'Position yourself here' : 'ضعي نفسك هنا'}
                </p>
              </div>
            </div>
          </div>
        )}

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

        {/* Processing Overlay */}
        {scanState === 'processing' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70">
            <div className="text-center text-white">
              <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <h3 className="text-xl font-bold mb-2">
                {language === 'en' ? 'Processing Scan' : 'معالجة المسح'}
              </h3>
              <div className="w-64 bg-gray-700 rounded-full h-2 mb-2">
                <div 
                  className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm">{progress}%</p>
            </div>
          </div>
        )}

        {/* Error Overlay */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70">
            <div className="text-center text-white max-w-md p-6">
              <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-400" />
              <h3 className="text-xl font-bold mb-2">
                {language === 'en' ? 'Camera Error' : 'خطأ في الكاميرا'}
              </h3>
              <p className="mb-4">{error}</p>
              <button
                onClick={initializeCamera}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
              >
                {language === 'en' ? 'Try Again' : 'حاول مرة أخرى'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Captured Image Preview */}
      {capturedImage && scanState === 'complete' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200"
        >
          <div className="text-center mb-4">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-2" />
            <h4 className="text-xl font-bold text-green-800">
              {language === 'en' ? 'Scan Captured Successfully!' : 'تم التقاط المسح بنجاح!'}
            </h4>
          </div>
          
          <div className="flex justify-center mb-6">
            <img
              src={capturedImage}
              alt="Captured scan"
              className="w-48 h-32 object-cover rounded-lg border-2 border-gray-200"
            />
          </div>

          <div className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-6 justify-center items-center mt-8 px-4">
            <button
              onClick={retryScan}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-10 py-5 border-2 border-gray-300 text-gray-700 rounded-full font-bold hover:bg-gray-50 transition-colors text-xl min-h-[72px] shadow-md"
            >
              <RotateCcw className="w-6 h-6" />
              <span>{language === 'en' ? 'Retake' : 'إعادة التقاط'}</span>
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                // Manually trigger completion if not already processed
                onComplete({
                  timestamp: new Date().toISOString(),
                  image: capturedImage,
                  status: 'completed',
                  recommendations: [
                    language === 'en'
                      ? 'Consider booking a professional appointment for comprehensive assessment'
                      : 'فكري في حجز موعد مهني للتقييم الشامل'
                  ]
                });
              }}
              className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-600 text-white px-16 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-xl flex items-center justify-center space-x-2 min-h-[72px] animate-pulse"
            >
              <CheckCircle className="w-6 h-6" />
              <span>{language === 'en' ? 'Continue to Results' : 'متابعة للنتائج'}</span>
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Control Buttons */}
      {cameraReady && scanState === 'setup' && (
        <div className="text-center space-y-4">
          <FarahCharacter 
            message={language === 'en' 
              ? 'Perfect! I can see you clearly. Position yourself in the guide and click start when ready.'
              : 'ممتاز! يمكنني رؤيتك بوضوح. ضعي نفسك في الدليل واضغطي على البدء عندما تكونين مستعدة.'
            }
            expression="encouraging"
            showSpeechBubble={true}
            size="medium"
          />
          
          <div className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-6 justify-center items-center mt-12 px-4">
            <button
              onClick={onBack}
              className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-full font-bold hover:bg-gray-50 transition-colors text-xl min-h-[72px] shadow-md"
            >
              {language === 'en' ? 'Back' : 'رجوع'}
            </button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startScan}
              className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-purple-600 text-white px-16 py-5 rounded-full font-bold text-xl shadow-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3 animate-pulse min-h-[72px]"
            >
              <Camera className="w-8 h-8" />
              <span>
                {language === 'en' ? 'Start Scan' : 'بدء المسح'}
              </span>
            </motion.button>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};