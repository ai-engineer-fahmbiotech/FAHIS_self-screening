import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Shield, Clock, Camera, CheckCircle, AlertCircle, User, Thermometer } from 'lucide-react';
import { FarahCharacter } from '../components/FarahCharacter';
import { SelfScanInstructions } from '../components/SelfScanInstructions';
import { SelfScanCapture } from '../components/SelfScanCapture';
import { SelfScanResults } from '../components/SelfScanResults';
import { useTranslation } from '../utils/translations';

interface SelfScanPageProps {
  language: 'en' | 'ar';
  onNavigate: (page: string) => void;
}

type ScanStep = 'welcome' | 'instructions' | 'preparation' | 'scanning' | 'processing' | 'results';

export const SelfScanPage: React.FC<SelfScanPageProps> = ({ language, onNavigate }) => {
  const { t, isRTL } = useTranslation(language);
  const [currentStep, setCurrentStep] = useState<ScanStep>('welcome');
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResults, setScanResults] = useState(null);
  const [userConsent, setUserConsent] = useState(false);

  const steps = [
    { key: 'welcome', label: t('welcome'), icon: Shield },
    { key: 'instructions', label: t('instructions'), icon: User },
    { key: 'preparation', label: t('selfScanPreparation'), icon: Clock },
    { key: 'scanning', label: t('scanning'), icon: Camera },
    { key: 'results', label: t('results'), icon: CheckCircle },
  ];

  const currentStepIndex = steps.findIndex(step => 
    (currentStep === 'welcome') ? step.key === 'welcome' :
    (currentStep === 'instructions') ? step.key === 'instructions' :
    (currentStep === 'preparation') ? step.key === 'preparation' :
    (currentStep === 'scanning' || currentStep === 'processing') ? step.key === 'scanning' :
    step.key === 'results'
  );

  const handleStepAdvance = (nextStep: ScanStep) => {
    setCurrentStep(nextStep);
  };

  const handleScanComplete = (results: any) => {
    setScanResults(results);
    setCurrentStep('results');
  };

  const handleNavigateHome = () => {
    onNavigate('home');
  };

  return (
    <div
      className={`bg-gradient-to-br from-pink-50 to-purple-50 py-4 md:py-8 ${isRTL ? 'rtl' : 'ltr'}`}
    >
      <div className="max-w-4xl mx-auto px-4 pb-4">
        {/* Header - Consistent with existing design */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{language === 'en' ? 'Back to Home' : 'العودة للرئيسية'}</span>
          </button>

          {currentStep !== 'welcome' && (
            <div className="text-sm text-gray-500">
              {language === 'en' ? `Step ${currentStepIndex + 1} of ${steps.length}` : `الخطوة ${currentStepIndex + 1} من ${steps.length}`}
            </div>
          )}
        </div>

        {/* Progress Bar - Consistent with screening page */}
        {currentStep !== 'welcome' && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              {steps.map((step, index) => (
                <div key={step.key} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    index <= currentStepIndex
                      ? 'border-pink-500 bg-pink-50 text-pink-600'
                      : 'border-gray-300 bg-gray-50 text-gray-400'
                  }`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-2 ${
                      index < currentStepIndex ? 'bg-pink-500' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="bg-gray-200 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        )}

        {/* Main Content - Consistent white card design */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          {currentStep === 'welcome' && (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Thermometer className="w-10 h-10 text-pink-600" />
              </div>
              
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {language === 'en' ? 'Fahis Self Scan' : 'فحص فاحص الذاتي'}
              </h1>
              
              <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                {language === 'en' 
                  ? 'Perform a preliminary thermal self-assessment from the comfort of your home using your device camera'
                  : 'قومي بإجراء تقييم حراري ذاتي أولي من راحة منزلك باستخدام كاميرا جهازك'}
              </p>

              <FarahCharacter 
                message={language === 'en' 
                  ? 'Welcome to Fahis Self Scan! I\'ll guide you through this simple process step by step.'
                  : 'مرحباً بك في فحص فاحص الذاتي! سأرشدك خلال هذه العملية البسيطة خطوة بخطوة.'
                }
                expression="welcoming"
                showSpeechBubble={true}
                size="large"
                showGlow={true}
              />

              {/* Important Notice - Consistent with existing design */}
              <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200 max-w-3xl mx-auto">
                <div className="flex items-center space-x-3 mb-4">
                  <AlertCircle className="w-6 h-6 text-blue-600" />
                  <h3 className="font-bold text-blue-800">
                    {language === 'en' ? 'Important Notice' : 'إشعار مهم'}
                  </h3>
                </div>
                <p className="text-blue-700 text-left">
                  {language === 'en' 
                    ? 'This self-scan is a preliminary assessment tool and does not replace professional medical examination. For comprehensive thermal imaging, please book an appointment at our certified facilities.'
                    : 'هذا الفحص الذاتي هو أداة تقييم أولية ولا يحل محل الفحص الطبي المهني. للتصوير الحراري الشامل، يرجى حجز موعد في منشآتنا المعتمدة.'}
                </p>
              </div>

              {/* Consent Checkbox */}
              <div className="max-w-md mx-auto">
                <label className="flex items-start space-x-3 text-left cursor-pointer">
                  <input
                    type="checkbox"
                    checked={userConsent}
                    onChange={(e) => setUserConsent(e.target.checked)}
                    className="mt-1 w-5 h-5 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                  />
                  <span className="text-gray-700">
                    {language === 'en' 
                      ? 'I understand this is a preliminary assessment and agree to the terms of use'
                      : 'أفهم أن هذا تقييم أولي وأوافق على شروط الاستخدام'}
                  </span>
                </label>
              </div>

              <button
                onClick={() => handleStepAdvance('instructions')}
                disabled={!userConsent}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-16 py-5 rounded-full font-bold text-xl disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform shadow-xl min-h-[72px] animate-pulse"
              >
                {language === 'en' ? 'Start Self Scan' : 'بدء الفحص الذاتي'}
              </button>
            </div>
          )}

          {currentStep === 'instructions' && (
            <SelfScanInstructions
              language={language}
              onNext={() => handleStepAdvance('preparation')}
              onBack={() => handleStepAdvance('welcome')}
            />
          )}

          {currentStep === 'preparation' && (
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'en' ? 'Preparation' : 'التحضير'}
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
                  <Clock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-bold text-blue-800 mb-2">
                    {language === 'en' ? 'Environment Setup' : 'إعداد البيئة'}
                  </h3>
                  <p className="text-blue-700 text-sm">
                    {language === 'en' 
                      ? 'Find a private, well-lit room with stable temperature'
                      : 'اعثري على غرفة خاصة ومضاءة جيداً بدرجة حرارة مستقرة'}
                  </p>
                </div>

                <div className="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200">
                  <Camera className="w-12 h-12 text-pink-600 mx-auto mb-4" />
                  <h3 className="font-bold text-pink-800 mb-2">
                    {language === 'en' ? 'Device Ready' : 'الجهاز جاهز'}
                  </h3>
                  <p className="text-pink-700 text-sm">
                    {language === 'en' 
                      ? 'Ensure your device camera is clean and functioning properly'
                      : 'تأكدي من أن كاميرا جهازك نظيفة وتعمل بشكل صحيح'}
                  </p>
                </div>
              </div>

              <FarahCharacter 
                message={language === 'en' 
                  ? 'Take your time to prepare properly. Good preparation leads to better results!'
                  : 'خذي وقتك للتحضير بشكل صحيح. التحضير الجيد يؤدي إلى نتائج أفضل!'
                }
                expression="reassuring"
                showSpeechBubble={true}
              />

              <div className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-6 justify-center items-center mt-12 px-4">
                <button
                  onClick={() => handleStepAdvance('instructions')}
                  className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-full font-bold hover:bg-gray-50 transition-colors text-xl min-h-[72px] shadow-md"
                >
                  {language === 'en' ? 'Back' : 'رجوع'}
                </button>
                <button
                  onClick={() => {
                    console.log('Preparation: Start Scanning button clicked');
                    handleStepAdvance('scanning');
                  }}
                  className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-purple-600 text-white px-16 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-xl min-h-[72px] animate-pulse"
                >
                  {language === 'en' ? 'Start Scanning' : 'بدء المسح'}
                </button>
              </div>
            </div>
          )}

          {(currentStep === 'scanning' || currentStep === 'processing') && (
            <SelfScanCapture
              language={language}
              onComplete={handleScanComplete}
              onBack={() => handleStepAdvance('preparation')}
            />
          )}

          {currentStep === 'results' && (
            <SelfScanResults
              language={language}
              results={scanResults}
              onNavigateHome={handleNavigateHome}
              onBookAppointment={() => onNavigate('screening')}
            />
          )}
        </div>
      </div>
    </div>
  );
};