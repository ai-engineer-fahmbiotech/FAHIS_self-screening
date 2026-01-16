import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Camera, Send, Shield } from 'lucide-react';

interface ProcessOverviewProps {
  language: 'en' | 'ar';
}

export const ProcessOverview: React.FC<ProcessOverviewProps> = ({ language }) => {
  const isRTL = language === 'ar';

  const steps = [
    {
      icon: MapPin,
      title: language === 'en' ? 'Arrive at FAHIS Location' : 'الوصول إلى موقع فاحص',
      description: language === 'en' 
        ? 'Visit our certified medical facility with your appointment confirmation'
        : 'زيارة منشأتنا الطبية المعتمدة مع تأكيد موعدك',
      duration: language === 'en' ? '5 minutes' : '٥ دقائق',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Clock,
      title: language === 'en' ? 'Cooling & Relaxation Period' : 'فترة التبريد والاسترخاء',
      description: language === 'en' 
        ? 'Relax in a comfortable private room to normalize body temperature'
        : 'الاسترخاء في غرفة خاصة مريحة لتطبيع درجة حرارة الجسم',
      duration: language === 'en' ? '10 minutes' : '١٠ دقائق',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Camera,
      title: language === 'en' ? 'Thermal Imaging Process' : 'عملية التصوير الحراري',
      description: language === 'en' 
        ? 'Follow simple positioning instructions for front, left, and right thermal scans'
        : 'اتباع تعليمات الوضعية البسيطة للمسح الحراري الأمامي والأيسر والأيمن',
      duration: language === 'en' ? '5 minutes' : '٥ دقائق',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Send,
      title: language === 'en' ? 'Secure Data Transmission' : 'نقل البيانات الآمن',
      description: language === 'en' 
        ? 'Your thermal images are securely transmitted to your healthcare provider'
        : 'يتم نقل صورك الحرارية بأمان إلى مقدم الرعاية الصحية',
      duration: language === 'en' ? 'Instant' : 'فوري',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className={`bg-white rounded-3xl p-8 shadow-xl ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'en' ? 'The Complete FAHIS Process' : 'العملية الكاملة لفاحص'}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {language === 'en' 
            ? 'Your thermal screening takes place at our certified medical facilities using specialized equipment - not on your mobile phone'
            : 'يتم الفحص الحراري في منشآتنا الطبية المعتمدة باستخدام معدات متخصصة - وليس على هاتفك المحمول'}
        </p>
      </div>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex items-start space-x-6 p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
          >
            <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center`}>
              <step.icon className="w-8 h-8 text-white" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-gray-900">
                  {step.title}
                </h3>
                <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-medium">
                  {step.duration}
                </span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Important Notice */}
      <div className="mt-8 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 border-2 border-pink-200">
        <div className="flex items-center space-x-3 mb-3">
          <Shield className="w-6 h-6 text-pink-600" />
          <h4 className="font-bold text-pink-800">
            {language === 'en' ? 'Important: No Mobile Phone Scanning' : 'مهم: لا يوجد مسح بالهاتف المحمول'}
          </h4>
        </div>
        <p className="text-pink-700">
          {language === 'en' 
            ? 'FAHIS uses professional-grade thermal imaging equipment located at our certified medical facilities. You do not need to use your mobile phone for scanning. Our specialized devices ensure accurate, medical-grade results while maintaining your complete privacy.'
            : 'يستخدم فاحص معدات تصوير حراري احترافية موجودة في منشآتنا الطبية المعتمدة. لا تحتاجين لاستخدام هاتفك المحمول للمسح. أجهزتنا المتخصصة تضمن نتائج دقيقة بمستوى طبي مع الحفاظ على خصوصيتك الكاملة.'}
        </p>
      </div>
    </div>
  );
};