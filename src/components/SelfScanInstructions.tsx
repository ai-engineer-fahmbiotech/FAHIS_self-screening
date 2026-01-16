import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Shield, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { FarahCharacter } from './FarahCharacter';

interface SelfScanInstructionsProps {
  language: 'en' | 'ar';
  onNext: () => void;
  onBack: () => void;
}

export const SelfScanInstructions: React.FC<SelfScanInstructionsProps> = ({
  language,
  onNext,
  onBack
}) => {
  const isRTL = language === 'ar';

  const instructions = [
    {
      icon: Shield,
      title: language === 'en' ? 'Privacy First' : 'الخصوصية أولاً',
      description: language === 'en' 
        ? 'Your images are processed locally on your device and are not stored or transmitted'
        : 'يتم معالجة صورك محلياً على جهازك ولا يتم تخزينها أو إرسالها',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Camera,
      title: language === 'en' ? 'Camera Positioning' : 'وضعية الكاميرا',
      description: language === 'en' 
        ? 'Hold your device at arm\'s length, ensuring the camera captures your upper body clearly'
        : 'امسكي جهازك على مسافة ذراع، مع التأكد من أن الكاميرا تلتقط الجزء العلوي من جسمك بوضوح',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Clock,
      title: language === 'en' ? 'Timing' : 'التوقيت',
      description: language === 'en' 
        ? 'The scan takes approximately 30 seconds. Stay still during the capture process'
        : 'يستغرق المسح حوالي ٣٠ ثانية. ابقي ثابتة أثناء عملية التقاط الصور',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const safetyGuidelines = [
    {
      text: language === 'en' 
        ? 'Ensure you are in a private, comfortable environment'
        : 'تأكدي من أنك في بيئة خاصة ومريحة',
      important: true
    },
    {
      text: language === 'en' 
        ? 'Remove any jewelry or accessories that might interfere'
        : 'اخلعي أي مجوهرات أو إكسسوارات قد تتداخل',
      important: false
    },
    {
      text: language === 'en' 
        ? 'Maintain good lighting - avoid direct sunlight or shadows'
        : 'حافظي على إضاءة جيدة - تجنبي أشعة الشمس المباشرة أو الظلال',
      important: false
    },
    {
      text: language === 'en' 
        ? 'Keep your device steady throughout the scanning process'
        : 'حافظي على ثبات جهازك طوال عملية المسح',
      important: true
    }
  ];

  return (
    <div className={`space-y-8 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'en' ? 'Self Scan Instructions' : 'تعليمات الفحص الذاتي'}
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {language === 'en' 
            ? 'Please read these instructions carefully before proceeding with your self-scan'
            : 'يرجى قراءة هذه التعليمات بعناية قبل المتابعة مع الفحص الذاتي'}
        </p>
      </div>

      {/* Key Instructions */}
      <div className="grid md:grid-cols-3 gap-6">
        {instructions.map((instruction, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center"
          >
            <div className={`w-16 h-16 bg-gradient-to-r ${instruction.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <instruction.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {instruction.title}
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {instruction.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Safety Guidelines */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 border-2 border-pink-200">
        <div className="flex items-center space-x-3 mb-4">
          <CheckCircle className="w-6 h-6 text-pink-600" />
          <h3 className="text-xl font-bold text-pink-800">
            {language === 'en' ? 'Safety Guidelines' : 'إرشادات السلامة'}
          </h3>
        </div>
        <div className="space-y-3">
          {safetyGuidelines.map((guideline, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                guideline.important ? 'bg-pink-500' : 'bg-pink-300'
              }`} />
              <span className={`text-pink-700 ${guideline.important ? 'font-semibold' : ''}`}>
                {guideline.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Farah Character Guidance */}
      <div className="text-center">
        <FarahCharacter 
          message={language === 'en' 
            ? 'Remember, this is just a preliminary assessment. For comprehensive results, consider booking a professional appointment!'
            : 'تذكري، هذا مجرد تقييم أولي. للحصول على نتائج شاملة، فكري في حجز موعد مهني!'
          }
          expression="explaining"
          showSpeechBubble={true}
          size="medium"
        />
      </div>

      {/* Important Disclaimer */}
      <div className="bg-yellow-50 rounded-2xl p-6 border-2 border-yellow-200">
        <div className="flex items-center space-x-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-yellow-600" />
          <h3 className="font-bold text-yellow-800">
            {language === 'en' ? 'Medical Disclaimer' : 'إخلاء المسؤولية الطبية'}
          </h3>
        </div>
        <p className="text-yellow-700 text-sm leading-relaxed">
          {language === 'en' 
            ? 'This self-scan is for informational purposes only and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical concerns.'
            : 'هذا الفحص الذاتي لأغراض إعلامية فقط ولا ينبغي استخدامه كبديل للمشورة الطبية المهنية أو التشخيص أو العلاج. استشيري دائماً المختصين الطبيين المؤهلين للمخاوف الطبية.'}
        </p>
      </div>

      {/* Navigation Buttons */}
      <div
        className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-6 justify-center items-center mt-12 px-4"
      >
        <button
          onClick={onBack}
          className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-full font-bold hover:bg-gray-50 transition-colors text-xl min-h-[72px] shadow-md"
        >
          {language === 'en' ? 'Back' : 'رجوع'}
        </button>
        <button
          onClick={() => {
            console.log('Instructions: Continue button clicked');
            onNext();
          }}
          className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-purple-600 text-white px-16 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-xl min-h-[72px] animate-pulse"
        >
          {language === 'en' ? 'I Understand, Continue' : 'أفهم، متابعة'}
        </button>
      </div>
    </div>
  );
};