import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Shield, Heart, ArrowRight } from 'lucide-react';
import { FarahCharacter } from '../components/FarahCharacter';
import { useTranslation } from '../utils/translations';

interface HomePageProps {
  language: 'en' | 'ar';
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ language, onNavigate }) => {
  const { t, isRTL } = useTranslation(language);

  const features = [
    {
      icon: Calendar,
      title: language === 'en' ? 'Easy Booking' : 'حجز سهل',
      description: language === 'en' 
        ? 'Schedule your appointment with just a few taps' 
        : 'احجز موعدك بلمسات قليلة',
    },
    {
      icon: Shield,
      title: language === 'en' ? 'Complete Privacy' : 'خصوصية كاملة',
      description: language === 'en' 
        ? 'Self-guided screening in a private, secure environment' 
        : 'فحص ذاتي موجه في بيئة خاصة وآمنة',
    },
    {
      icon: Heart,
      title: language === 'en' ? 'Caring Support' : 'دعم رعاية',
      description: language === 'en' 
        ? 'Farah guides you with warmth and understanding' 
        : 'فرح ترشدك بدفء وتفهم',
    },
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className={isRTL ? 'text-right' : 'text-left'}
            >
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  {t('welcomeTitle')}
                </span>
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                {t('welcomeSubtitle')}
              </p>
              <div className={`flex space-x-4 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <button
                  onClick={() => onNavigate('screening')}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                >
                  <span>{t('getStarted')}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onNavigate('education')}
                  className="border-2 border-purple-500 text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-purple-50 transition-all duration-300"
                >
                  {t('learnMore')}
                </button>
              </div>
            </motion.div>

            {/* Farah Character */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="text-center">
                <FarahCharacter 
                  message={t('farahIntro')}
                  expression="welcoming"
                  showSpeechBubble={true}
                  size="large"
                  showGlow={true}
                />
                <p className="mt-6 text-gray-600 text-sm max-w-xs">
                  {t('farahWelcome')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-pink-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Why Choose FAHIS?' : 'لماذا تختار فاحص؟'}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group hover:scale-105"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'The Complete FAHIS Process' : 'العملية الكاملة لفاحص'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {language === 'en' 
                ? 'Your thermal screening takes place at our certified medical facilities using specialized equipment - not on your mobile phone'
                : 'يتم الفحص الحراري في منشآتنا الطبية المعتمدة باستخدام معدات متخصصة - وليس على هاتفك المحمول'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🏥',
                title: language === 'en' ? 'Arrive at FAHIS Location' : 'الوصول إلى موقع فاحص',
                description: language === 'en' 
                  ? 'Visit our certified medical facility with your appointment confirmation'
                  : 'زيارة منشأتنا الطبية المعتمدة مع تأكيد موعدك',
                duration: language === 'en' ? '5 minutes' : '٥ دقائق',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                icon: '❄️',
                title: language === 'en' ? 'Cooling & Relaxation Period' : 'فترة التبريد والاسترخاء',
                description: language === 'en' 
                  ? 'Relax in a comfortable private room to normalize body temperature'
                  : 'الاسترخاء في غرفة خاصة مريحة لتطبيع درجة حرارة الجسم',
                duration: language === 'en' ? '10 minutes' : '١٠ دقائق',
                color: 'from-green-500 to-emerald-500'
              },
              {
                icon: '📷',
                title: language === 'en' ? 'Thermal Imaging Process' : 'عملية التصوير الحراري',
                description: language === 'en' 
                  ? 'Follow simple positioning instructions for front, left, and right thermal scans'
                  : 'اتباع تعليمات الوضعية البسيطة للمسح الحراري الأمامي والأيسر والأيمن',
                duration: language === 'en' ? '5 minutes' : '٥ دقائق',
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: '📤',
                title: language === 'en' ? 'Secure Data Transmission' : 'نقل البيانات الآمن',
                description: language === 'en' 
                  ? 'Your thermal images are securely transmitted to your healthcare provider'
                  : 'يتم نقل صورك الحرارية بأمان إلى مقدم الرعاية الصحية',
                duration: language === 'en' ? 'Instant' : 'فوري',
                color: 'from-orange-500 to-red-500'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center group hover:scale-105"
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-900 flex-1">
                    {step.title}
                  </h3>
                  <span className="bg-pink-100 text-pink-600 px-2 py-1 rounded-full text-xs font-medium ml-2">
                    {step.duration}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Important Notice */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 border-2 border-pink-200 max-w-4xl mx-auto"
          >
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-8 h-8 text-pink-600" />
              <h4 className="font-bold text-pink-800 text-xl">
                {language === 'en' ? 'Important: No Mobile Phone Scanning' : 'مهم: لا يوجد مسح بالهاتف المحمول'}
              </h4>
            </div>
            <p className="text-pink-700 text-lg leading-relaxed">
              {language === 'en' 
                ? 'FAHIS uses professional-grade thermal imaging equipment located at our certified medical facilities. You do not need to use your mobile phone for scanning. Our specialized devices ensure accurate, medical-grade results while maintaining your complete privacy.'
                : 'يستخدم فاحص معدات تصوير حراري احترافية موجودة في منشآتنا الطبية المعتمدة. لا تحتاجين لاستخدام هاتفك المحمول للمسح. أجهزتنا المتخصصة تضمن نتائج دقيقة بمستوى طبي مع الحفاظ على خصوصيتك الكاملة.'}
            </p>
          </motion.div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-12 text-white shadow-2xl"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              {language === 'en' 
                ? 'Take Control of Your Health Today' 
                : 'تحكمي في صحتك اليوم'}
            </h2>
            <div className="mb-8">
              <p className="text-xl mb-6 opacity-90">
                {language === 'en'
                  ? 'Start your breast health journey with confidence and privacy'
                  : 'ابدئي رحلة صحة الثدي بثقة وخصوصية'}
              </p>
              <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <Shield className="w-6 h-6 text-blue-600" />
                  <h3 className="font-bold text-blue-800">
                    {language === 'en' ? 'Professional Thermal Imaging at Our Facilities' : 'تصوير حراري احترافي في منشآتنا'}
                  </h3>
                </div>
                <p className="text-blue-700 text-center">
                  {language === 'en'
                    ? 'FAHIS uses medical-grade thermal cameras at certified locations - no mobile phone scanning required'
                    : 'يستخدم فاحص كاميرات حرارية طبية في مواقع معتمدة - لا حاجة لمسح بالهاتف المحمول'}
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('screening')}
              className="bg-white text-pink-600 px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {language === 'en' ? 'Start Screening' : 'بدء الفحص'}
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};