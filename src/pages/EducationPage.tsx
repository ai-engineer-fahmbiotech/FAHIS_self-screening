import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Play, Shield, Thermometer, Award } from 'lucide-react';
import { FarahCharacter } from '../components/FarahCharacter';
import { VideoPlayer } from '../components/VideoPlayer';
import { ThermalImageSample } from '../components/ThermalImageSample';
import { ProcessOverview } from '../components/ProcessOverview';
import { PrivacySection } from '../components/PrivacySection';
import { ScanningStepsGuide } from '../components/ScanningStepsGuide';
import { useTranslation } from '../utils/translations';

interface EducationPageProps {
  language: 'en' | 'ar';
}

export const EducationPage: React.FC<EducationPageProps> = ({ language }) => {
  const { t, isRTL } = useTranslation(language);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [showEducationVideo, setShowEducationVideo] = useState(false);

  const educationalSections = [
    {
      icon: Thermometer,
      title: t('thermalImaging'),
      description: language === 'en' 
        ? 'Learn about the advanced thermal imaging technology used for breast health screening'
        : 'تعرفي على تقنية التصوير الحراري المتقدمة المستخدمة لفحص صحة الثدي',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Shield,
      title: t('privacyMatter'),
      description: language === 'en' 
        ? 'Understand how we protect your privacy and ensure a comfortable experience'
        : 'تفهمي كيف نحمي خصوصيتك ونضمن تجربة مريحة',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Award,
      title: t('accurateResults'),
      description: language === 'en' 
        ? 'Discover why thermal imaging provides reliable and accurate screening results'
        : 'اكتشفي لماذا يوفر التصوير الحراري نتائج فحص موثوقة ودقيقة',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const faqs = [
    {
      question: language === 'en' ? 'Do I use my mobile phone for the thermal scan?' : 'هل أستخدم هاتفي المحمول للمسح الحراري؟',
      answer: language === 'en' 
        ? 'No, absolutely not. FAHIS uses professional-grade thermal imaging equipment located at our certified medical facilities. You do not need to use your mobile phone for any part of the scanning process. Our specialized thermal cameras provide medical-grade accuracy that mobile phones cannot achieve.'
        : 'لا، بالطبع لا. يستخدم فاحص معدات تصوير حراري احترافية موجودة في منشآتنا الطبية المعتمدة. لا تحتاجين لاستخدام هاتفك المحمول في أي جزء من عملية المسح. كاميراتنا الحرارية المتخصصة توفر دقة طبية لا يمكن للهواتف المحمولة تحقيقها.',
    },
    {
      question: language === 'en' ? 'What is thermal imaging breast screening?' : 'ما هو فحص الثدي بالتصوير الحراري؟',
      answer: language === 'en' 
        ? 'Thermal imaging is a non-invasive screening method that detects heat patterns in breast tissue using specialized medical-grade cameras. It can identify changes in blood flow and cellular activity that may indicate early health concerns. The process takes place at our certified medical facilities, not on your mobile device.'
        : 'التصوير الحراري هو طريقة فحص غير جراحية تكشف أنماط الحرارة في أنسجة الثدي باستخدام كاميرات طبية متخصصة. يمكنها تحديد التغيرات في تدفق الدم والنشاط الخلوي التي قد تشير إلى مخاوف صحية مبكرة. تتم العملية في منشآتنا الطبية المعتمدة، وليس على جهازك المحمول.',
    },
    {
      question: language === 'en' ? 'Is thermal imaging safe?' : 'هل التصوير الحراري آمن؟',
      answer: language === 'en' 
        ? 'Yes, thermal imaging is completely safe. It uses no radiation, compression, or physical contact. The process is pain-free and suitable for women of all ages, including pregnant and breastfeeding women.'
        : 'نعم، التصوير الحراري آمن تماماً. لا يستخدم أي إشعاع أو ضغط أو اتصال جسدي. العملية غير مؤلمة ومناسبة للنساء من جميع الأعمار، بما في ذلك الحوامل والمرضعات.',
    },
    {
      question: language === 'en' ? 'How private is the screening process?' : 'ما مدى خصوصية عملية الفحص؟',
      answer: language === 'en' 
        ? 'Privacy is our top priority. You will be completely alone in a secure, private room with only the thermal imaging equipment. No healthcare professionals need to be present during the actual screening process. The thermal images capture only temperature patterns - no personal features are visible, and the images cannot be used for identification purposes.'
        : 'الخصوصية هي أولويتنا القصوى. ستكونين وحدك تماماً في غرفة آمنة وخاصة مع معدات التصوير الحراري فقط. لا يحتاج أي من المختصين الطبيين للتواجد أثناء عملية الفحص الفعلية. الصور الحرارية تلتقط أنماط درجة الحرارة فقط - لا تظهر الملامح الشخصية، ولا يمكن استخدام الصور لأغراض التعريف.',
    },
    {
      question: language === 'en' ? 'Why do I need a 10-minute cooling period?' : 'لماذا أحتاج لفترة تبريد ١٠ دقائق؟',
      answer: language === 'en' 
        ? 'The 10-minute cooling period is essential for accurate thermal readings. Your body temperature needs to normalize to room temperature after travel, physical activity, or stress. This ensures the thermal images capture your true baseline temperature patterns, leading to more accurate screening results.'
        : 'فترة التبريد لمدة ١٠ دقائق ضرورية للحصول على قراءات حرارية دقيقة. تحتاج درجة حرارة جسمك للتطبيع مع درجة حرارة الغرفة بعد السفر أو النشاط البدني أو التوتر. هذا يضمن أن الصور الحرارية تلتقط أنماط درجة الحرارة الأساسية الحقيقية، مما يؤدي إلى نتائج فحص أكثر دقة.',
    },
    {
      question: language === 'en' ? 'How long does the complete process take?' : 'كم من الوقت تستغرق العملية الكاملة؟',
      answer: language === 'en' 
        ? 'The complete FAHIS process takes approximately 20-25 minutes: 10 minutes for cooling and relaxation, 5 minutes for the three thermal scans (front, left side, right side), and 5 minutes for data processing and transmission to your healthcare provider.'
        : 'تستغرق عملية فاحص الكاملة حوالي ٢٠-٢٥ دقيقة: ١٠ دقائق للتبريد والاسترخاء، و٥ دقائق للمسوحات الحرارية الثلاثة (الأمامية، الجانب الأيسر، الجانب الأيمن)، و٥ دقائق لمعالجة البيانات ونقلها إلى مقدم الرعاية الصحية.',
    },
    {
      question: language === 'en' ? 'When will I get my results?' : 'متى سأحصل على نتائجي؟',
      answer: language === 'en' 
        ? 'Your thermal images are automatically processed using advanced AI algorithms and securely transmitted to healthcare professionals for review. Results are typically available within 24-48 hours, and your healthcare provider will contact you directly with the findings and any recommended next steps.'
        : 'يتم معالجة صورك الحرارية تلقائياً باستخدام خوارزميات ذكاء اصطناعي متقدمة وإرسالها بأمان إلى المختصين الطبيين للمراجعة. النتائج متاحة عادة خلال ٢٤-٤٨ ساعة، وسيتواصل معك مقدم الرعاية الصحية مباشرة مع النتائج وأي خطوات تالية موصى بها.',
    },
    {
      question: language === 'en' ? 'Is FAHIS approved by Saudi health authorities?' : 'هل فاحص معتمد من السلطات الصحية السعودية؟',
      answer: language === 'en' 
        ? 'Yes, FAHIS is fully certified and approved by the Saudi Ministry of Health for medical thermal imaging screening. Our facilities meet all Saudi healthcare standards, and our data handling complies with local data protection regulations. All our equipment is regularly calibrated and maintained according to ministry guidelines.'
        : 'نعم، فاحص معتمد ومعتمد بالكامل من وزارة الصحة السعودية لفحص التصوير الحراري الطبي. منشآتنا تلبي جميع المعايير الصحية السعودية، ومعالجة بياناتنا تتوافق مع لوائح حماية البيانات المحلية. جميع معداتنا يتم معايرتها وصيانتها بانتظام وفقاً لإرشادات الوزارة.',
    },
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-12 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            {t('educationTitle')}
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            {language === 'en' 
              ? 'Understanding thermal imaging technology and how it supports your breast health journey'
              : 'فهم تقنية التصوير الحراري وكيف تدعم رحلة صحة الثدي'}
          </p>
          
          <FarahCharacter 
            message={language === 'en' ? 'Let me help you understand everything about our screening process!' : 'دعيني أساعدك في فهم كل شيء عن عملية الفحص!'}
            expression="reassuring"
            showSpeechBubble={true}
            size="medium"
          />
        </motion.div>

        {/* Educational Video Section */}
        <ProcessOverview language={language} />

        {/* Privacy Section */}
        <PrivacySection language={language} />

        {/* Thermal Image Samples */}
        <ThermalImageSample language={language} />

        {/* Scanning Steps Guide */}
        <ScanningStepsGuide language={language} />

        {/* Educational Video Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="my-16"
        >
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {language === 'en' ? 'Watch: Complete FAHIS Process' : 'شاهدي: العملية الكاملة لفاحص'}
            </h2>
            
            <div className="relative max-w-3xl mx-auto mb-6">
              <img
                src="https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Educational Video Thumbnail"
                className="w-full h-64 object-cover rounded-2xl"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowEducationVideo(true)}
                className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl"
              >
                <div className="bg-pink-500 text-white p-6 rounded-full shadow-2xl">
                  <Play className="w-10 h-10 ml-1" />
                </div>
              </motion.button>
            </div>
            
            <p className="text-gray-600 mb-4">
              {language === 'en' 
                ? 'See exactly what happens during your visit to a FAHIS facility, from arrival to completion'
                : 'شاهدي بالضبط ما يحدث أثناء زيارتك لمنشأة فاحص، من الوصول إلى الإكمال'}
            </p>
            
            <button
              onClick={() => setShowEducationVideo(true)}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
            >
              {t('watch')}
            </button>
          </div>
        </motion.section>

        {/* Educational Sections */}

        {/* FAQ Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            {t('frequentQuestions')}
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-pink-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-pink-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-pink-600 flex-shrink-0" />
                  )}
                </button>
                
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedFaq === index ? 'auto' : 0,
                    opacity: expandedFaq === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-gray-700 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-12 text-white shadow-2xl">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              {language === 'en' 
                ? 'Ready to Schedule Your Screening?' 
                : 'جاهزة لحجز موعد الفحص؟'}
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              {language === 'en' 
                ? 'Take the first step towards proactive breast health monitoring with our private, comfortable screening process.'
                : 'اتخذي الخطوة الأولى نحو مراقبة صحة الثدي الاستباقية مع عملية الفحص الخاصة والمريحة.'}
            </p>
            <button className="bg-white text-pink-600 px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              {language === 'en' ? 'Start Screening' : 'بدء الفحص'}
            </button>
          </div>
        </motion.section>
      </div>

      {/* Education Video Modal */}
      {showEducationVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowEducationVideo(false)}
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
              thumbnail="https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1200"
              title={language === 'en' ? 'FAHIS Introduction' : 'مقدمة فاحص'}
              onComplete={() => setShowEducationVideo(false)}
            />
            <button
              onClick={() => setShowEducationVideo(false)}
              className="mt-4 bg-white text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors mx-auto block"
            >
              {t('close')}
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};