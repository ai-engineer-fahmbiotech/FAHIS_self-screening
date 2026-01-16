import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, User, Camera, CheckCircle, Play, ArrowRight } from 'lucide-react';

interface ScanningStepsGuideProps {
  language: 'en' | 'ar';
}

export const ScanningStepsGuide: React.FC<ScanningStepsGuideProps> = ({ language }) => {
  const [activeStep, setActiveStep] = useState(0);
  const isRTL = language === 'ar';

  const scanningSteps = [
    {
      id: 'cooling',
      icon: Clock,
      title: language === 'en' ? '10-Minute Cooling Period' : 'فترة تبريد ١٠ دقائق',
      description: language === 'en' 
        ? 'Relax in the private room to normalize your body temperature for accurate thermal readings'
        : 'الاسترخاء في الغرفة الخاصة لتطبيع درجة حرارة جسمك للحصول على قراءات حرارية دقيقة',
      details: [
        language === 'en' ? 'Sit comfortably in the provided chair' : 'اجلسي بشكل مريح على الكرسي المتوفر',
        language === 'en' ? 'Remove any jewelry or accessories' : 'اخلعي أي مجوهرات أو إكسسوارات',
        language === 'en' ? 'Allow your body to adjust to room temperature' : 'اتركي جسمك يتكيف مع درجة حرارة الغرفة'
      ],
      image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'front',
      icon: User,
      title: language === 'en' ? 'Front Position Scanning' : 'مسح الوضعية الأمامية',
      description: language === 'en' 
        ? 'Stand facing the thermal camera with arms raised for the front thermal image'
        : 'قفي مواجهة للكاميرا الحرارية مع رفع الذراعين للصورة الحرارية الأمامية',
      details: [
        language === 'en' ? 'Stand straight facing the thermal camera' : 'قفي مستقيمة مواجهة للكاميرا الحرارية',
        language === 'en' ? 'Raise both arms above your head' : 'ارفعي كلا الذراعين فوق رأسك',
        language === 'en' ? 'Hold position until scan completes (30 seconds)' : 'حافظي على الوضعية حتى يكتمل المسح (٣٠ ثانية)'
      ],
      image: 'https://images.pexels.com/photos/4173624/pexels-photo-4173624.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'left',
      icon: Camera,
      title: language === 'en' ? 'Left Side Position' : 'الوضعية الجانبية اليسرى',
      description: language === 'en' 
        ? 'Turn to show your left side to the thermal camera for the side view scan'
        : 'استديري لإظهار جانبك الأيسر للكاميرا الحرارية لمسح المنظر الجانبي',
      details: [
        language === 'en' ? 'Turn 90 degrees to your left' : 'استديري ٩٠ درجة إلى اليسار',
        language === 'en' ? 'Keep arms raised in the same position' : 'حافظي على الذراعين مرفوعتين في نفس الوضعية',
        language === 'en' ? 'Remain still during the 30-second scan' : 'ابقي ثابتة أثناء المسح لمدة ٣٠ ثانية'
      ],
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'right',
      icon: Camera,
      title: language === 'en' ? 'Right Side Position' : 'الوضعية الجانبية اليمنى',
      description: language === 'en' 
        ? 'Turn to show your right side to the thermal camera for the final scan'
        : 'استديري لإظهار جانبك الأيمن للكاميرا الحرارية للمسح الأخير',
      details: [
        language === 'en' ? 'Turn 180 degrees to show your right side' : 'استديري ١٨٠ درجة لإظهار جانبك الأيمن',
        language === 'en' ? 'Maintain raised arm position' : 'حافظي على وضعية الذراعين المرفوعتين',
        language === 'en' ? 'Complete the final 30-second thermal scan' : 'أكملي المسح الحراري الأخير لمدة ٣٠ ثانية'
      ],
      image: 'https://images.pexels.com/photos/4173624/pexels-photo-4173624.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className={`bg-white rounded-3xl p-8 shadow-xl ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'en' ? 'Step-by-Step Scanning Guide' : 'دليل المسح خطوة بخطوة'}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {language === 'en' 
            ? 'Follow these simple steps during your thermal imaging session at our FAHIS facility'
            : 'اتبعي هذه الخطوات البسيطة أثناء جلسة التصوير الحراري في منشأة فاحص'}
        </p>
      </div>

      {/* Step Navigation */}
      <div className="flex justify-center mb-8 overflow-x-auto">
        <div className="flex space-x-2 bg-gray-100 rounded-full p-2">
          {scanningSteps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeStep === index
                  ? 'bg-pink-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-white hover:shadow-md'
              }`}
            >
              {index + 1}. {step.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Active Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid lg:grid-cols-2 gap-8 items-center"
        >
          {/* Step Image */}
          <div className="relative">
            <img
              src={scanningSteps[activeStep].image}
              alt={scanningSteps[activeStep].title}
              className="w-full h-64 object-cover rounded-2xl"
            />
            <div className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-r ${scanningSteps[activeStep].color} rounded-full flex items-center justify-center`}>
              {(() => {
                const Icon = scanningSteps[activeStep].icon;
                return <Icon className="w-6 h-6 text-white" />;
              })()}
            </div>
            <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
              {language === 'en' ? `Step ${activeStep + 1} of ${scanningSteps.length}` : `الخطوة ${activeStep + 1} من ${scanningSteps.length}`}
            </div>
          </div>

          {/* Step Details */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {scanningSteps[activeStep].title}
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              {scanningSteps[activeStep].description}
            </p>

            <div className="space-y-3 mb-6">
              {scanningSteps[activeStep].details.map((detail, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{detail}</span>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex space-x-4">
              {activeStep > 0 && (
                <button
                  onClick={() => setActiveStep(activeStep - 1)}
                  className="px-6 py-3 border-2 border-pink-500 text-pink-600 rounded-full font-semibold hover:bg-pink-50 transition-colors"
                >
                  {language === 'en' ? 'Previous' : 'السابق'}
                </button>
              )}
              {activeStep < scanningSteps.length - 1 && (
                <button
                  onClick={() => setActiveStep(activeStep + 1)}
                  className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform flex items-center space-x-2"
                >
                  <span>{language === 'en' ? 'Next Step' : 'الخطوة التالية'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {activeStep === scanningSteps.length - 1 && (
                <div className="flex items-center space-x-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">
                    {language === 'en' ? 'Process Complete!' : 'العملية مكتملة!'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress Indicator */}
      <div className="mt-8 bg-gray-100 rounded-full h-2">
        <motion.div
          className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${((activeStep + 1) / scanningSteps.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
};