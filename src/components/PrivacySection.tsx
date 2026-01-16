import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Server, Award, CheckCircle } from 'lucide-react';

interface PrivacySectionProps {
  language: 'en' | 'ar';
}

export const PrivacySection: React.FC<PrivacySectionProps> = ({ language }) => {
  const isRTL = language === 'ar';

  const privacyFeatures = [
    {
      icon: Eye,
      title: language === 'en' ? 'No Personal Identification' : 'لا تعريف شخصي',
      description: language === 'en' 
        ? 'Thermal images capture only temperature patterns - no facial features or personal details are visible'
        : 'الصور الحرارية تلتقط أنماط درجة الحرارة فقط - لا تظهر ملامح الوجه أو التفاصيل الشخصية'
    },
    {
      icon: Lock,
      title: language === 'en' ? 'End-to-End Encryption' : 'تشفير شامل',
      description: language === 'en' 
        ? 'All data is encrypted during transmission and storage using military-grade security protocols'
        : 'جميع البيانات مشفرة أثناء النقل والتخزين باستخدام بروتوكولات أمنية عسكرية'
    },
    {
      icon: Server,
      title: language === 'en' ? 'Saudi Data Centers' : 'مراكز بيانات سعودية',
      description: language === 'en' 
        ? 'Your data is stored exclusively in Saudi Arabia in compliance with local data protection laws'
        : 'يتم تخزين بياناتك حصرياً في المملكة العربية السعودية وفقاً لقوانين حماية البيانات المحلية'
    },
    {
      icon: Award,
      title: language === 'en' ? 'Ministry of Health Approved' : 'معتمد من وزارة الصحة',
      description: language === 'en' 
        ? 'FAHIS is certified and approved by the Saudi Ministry of Health for medical screening'
        : 'فاحص معتمد ومعتمد من وزارة الصحة السعودية للفحص الطبي'
    }
  ];

  return (
    <div className={`bg-white rounded-3xl p-8 shadow-xl ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'en' ? 'Your Privacy is Our Priority' : 'خصوصيتك أولويتنا'}
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {language === 'en' 
            ? 'We understand privacy concerns. Here\'s exactly how we protect your personal information and maintain complete confidentiality.'
            : 'نحن نتفهم مخاوف الخصوصية. إليك بالضبط كيف نحمي معلوماتك الشخصية ونحافظ على السرية التامة.'}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {privacyFeatures.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-green-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-green-700 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Data Processing Guarantee */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200">
        <div className="flex items-center space-x-3 mb-4">
          <CheckCircle className="w-6 h-6 text-blue-600" />
          <h3 className="font-bold text-blue-800">
            {language === 'en' ? 'Automated Processing Guarantee' : 'ضمان المعالجة الآلية'}
          </h3>
        </div>
        <p className="text-blue-700 mb-4">
          {language === 'en' 
            ? 'Your thermal images are processed using advanced AI algorithms. No human personnel view your images during the analysis process. Results are generated automatically and sent directly to your healthcare provider.'
            : 'يتم معالجة صورك الحرارية باستخدام خوارزميات ذكاء اصطناعي متقدمة. لا يشاهد أي من الموظفين صورك أثناء عملية التحليل. يتم إنتاج النتائج تلقائياً وإرسالها مباشرة إلى مقدم الرعاية الصحية.'}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-600 mb-1">0</div>
            <div className="text-sm text-blue-700">
              {language === 'en' ? 'Human Viewers' : 'مشاهدين بشريين'}
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-600 mb-1">100%</div>
            <div className="text-sm text-blue-700">
              {language === 'en' ? 'Automated Analysis' : 'تحليل آلي'}
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-600 mb-1">24/7</div>
            <div className="text-sm text-blue-700">
              {language === 'en' ? 'Secure Storage' : 'تخزين آمن'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};