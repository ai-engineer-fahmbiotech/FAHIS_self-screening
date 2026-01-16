import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Clock, Camera, CheckCircle } from 'lucide-react';
import { FarahCharacter } from '../components/FarahCharacter';
import { CountdownTimer } from '../components/CountdownTimer';
import { VideoGuidedCapture } from '../components/VideoGuidedCapture';
import { CompletionScreen } from '../components/CompletionScreen';
import { useTranslation } from '../utils/translations';

interface ScreeningPageProps {
  language: 'en' | 'ar';
  onNavigate: (page: string) => void;
}

type ScreeningStep = 'welcome' | 'preparation' | 'cooling' | 'positioning' | 'imaging' | 'completion';

interface CapturedImages {
  front: string | null;
  left: string | null;
  right: string | null;
}

export const ScreeningPage: React.FC<ScreeningPageProps> = ({ language, onNavigate }) => {
  const { t, isRTL } = useTranslation(language);
  const [currentStep, setCurrentStep] = useState<ScreeningStep>('welcome');
  const [roomCode, setRoomCode] = useState('');
  const [capturedImages, setCapturedImages] = useState<CapturedImages>({
    front: null,
    left: null,
    right: null
  });

  const steps = [
    { key: 'welcome', label: t('preparation'), icon: Shield },
    { key: 'cooling', label: t('coolingPeriod'), icon: Clock },
    { key: 'imaging', label: t('imaging'), icon: Camera },
    { key: 'completion', label: t('completion'), icon: CheckCircle },
  ];

  const currentStepIndex = steps.findIndex(step => 
    (currentStep === 'welcome' || currentStep === 'preparation') ? step.key === 'welcome' :
    currentStep === 'cooling' ? step.key === 'cooling' :
    (currentStep === 'positioning' || currentStep === 'imaging') ? step.key === 'imaging' :
    step.key === 'completion'
  );

  const handleRoomCodeSubmit = () => {
    if (roomCode.length === 6) {
      setCurrentStep('preparation');
    }
  };

  const handleStartScreening = () => {
    setCurrentStep('cooling');
  };

  const handleCoolingComplete = () => {
    setCurrentStep('imaging');
  };

  const handleImagingComplete = (images: CapturedImages) => {
    setCapturedImages(images);
    setCurrentStep('completion');
  };

  const handleNavigateHome = () => {
    onNavigate('home');
  };

  return (
    <div className={`h-full flex flex-col bg-gradient-to-br from-pink-50 to-purple-50 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="h-full flex flex-col px-6 py-4">
        {/* Compact Header - Fixed Top */}
        <div className="flex items-center justify-between mb-2 flex-shrink-0">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1 text-gray-600 hover:text-pink-600 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'en' ? 'Back' : 'رجوع'}</span>
          </button>

          {/* Compact Progress */}
          {currentStep !== 'welcome' && (
            <div className="flex items-center gap-2">
              {steps.map((step, index) => (
                <div key={step.key} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                  index <= currentStepIndex
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  <step.icon className="w-4 h-4" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Full-Width Main Content - No Empty Sides */}
        <div className="flex-1 bg-white rounded-2xl shadow-xl overflow-x flex flex-col py-16">
          {currentStep === 'welcome' && (
            <div className="text-center space-y-6">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {t('welcomeToScreening')}
              </h1>
              
              <FarahCharacter 
                message={t('privateRoomMessage')}
                expression="welcoming"
                showSpeechBubble={true}
                size="medium"
              />

              <div className="max-w-md mx-auto">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('enterRoomCode')}
                </label>
                <input
                  type="text"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder={t('roomCodePlaceholder')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-center text-lg font-mono"
                  maxLength={6}
                />
              </div>

              <button
                onClick={handleRoomCodeSubmit}
                disabled={roomCode.length !== 6}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
              >
                {t('startScreening')}
              </button>
            </div>
          )}

          {currentStep === 'preparation' && (
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'en' ? 'Preparation Instructions' : 'تعليمات التحضير'}
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
                  <Clock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-bold text-blue-800 mb-2">
                    {t('coolingRequired')}
                  </h3>
                  <p className="text-blue-700 text-sm">
                    {t('coolingExplanation')}
                  </p>
                </div>

                <div className="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200">
                  <Shield className="w-12 h-12 text-pink-600 mx-auto mb-4" />
                  <h3 className="font-bold text-pink-800 mb-2">
                    {language === 'en' ? 'Complete Privacy' : 'خصوصية كاملة'}
                  </h3>
                  <p className="text-pink-700 text-sm">
                    {t('privacyAssurance')}
                  </p>
                </div>
              </div>

              <div className="bg-purple-50 rounded-2xl p-6 border-2 border-purple-200 mb-6">
                <h3 className="font-bold text-purple-800 mb-3">
                  {language === 'en' ? 'Preparation Steps:' : 'خطوات التحضير:'}
                </h3>
                <ul className="text-left space-y-2 text-purple-700">
                  <li>• {t('clothingInstructions')}</li>
                  <li>• {t('relaxationGuidance')}</li>
                  <li>• {language === 'en' ? 'Remove any jewelry or accessories' : 'اخلعي أي مجوهرات أو إكسسوارات'}</li>
                </ul>
              </div>

              <FarahCharacter 
                message={language === 'en' ? 'Take your time to get comfortable. Privacy is guaranteed!' : 'خذي وقتك للشعور بالراحة. الخصوصية مضمونة!'}
                expression="reassuring"
                showSpeechBubble={true}
              />

              <button
                onClick={handleStartScreening}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform"
              >
                {t('readyToProceed')}
              </button>
            </div>
          )}

          {currentStep === 'cooling' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
                {language === 'en' ? 'Cooling Period' : 'فترة التبريد'}
              </h2>
              
              <CountdownTimer
                initialMinutes={1}
                onComplete={handleCoolingComplete}
                language={language}
              />
            </div>
          )}

          {currentStep === 'imaging' && (
            <VideoGuidedCapture
              onComplete={handleImagingComplete}
              language={language}
            />
          )}

          {currentStep === 'completion' && (
            <CompletionScreen
              onNavigateHome={handleNavigateHome}
              language={language}
            />
          )}
        </div>
      </div>
    </div>
  );
};