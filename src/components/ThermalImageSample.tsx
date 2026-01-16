import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Eye, EyeOff } from 'lucide-react';

interface ThermalImageSampleProps {
  language: 'en' | 'ar';
}

export const ThermalImageSample: React.FC<ThermalImageSampleProps> = ({ language }) => {
  const isRTL = language === 'ar';

  return (
    <div className={`bg-white rounded-2xl p-8 shadow-lg ${isRTL ? 'rtl' : 'ltr'}`}>
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        {language === 'en' ? 'Sample Thermal Images' : 'صور حرارية نموذجية'}
      </h3>
      
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Regular Photo vs Thermal Comparison */}
        <div className="space-y-4">
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl h-48 flex items-center justify-center">
              <div className="text-center">
                <EyeOff className="w-12 h-12 text-gray-500 mx-auto mb-2" />
                <p className="text-gray-600 font-medium">
                  {language === 'en' ? 'Regular Photo' : 'صورة عادية'}
                </p>
                <p className="text-sm text-gray-500">
                  {language === 'en' ? 'Shows personal details' : 'تظهر التفاصيل الشخصية'}
                </p>
              </div>
            </div>
            <div className="absolute top-2 right-2 bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-bold">
              {language === 'en' ? 'NOT USED' : 'غير مستخدم'}
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-400 via-purple-500 to-red-400 rounded-xl h-48 flex items-center justify-center">
              <div className="text-center">
                <Shield className="w-12 h-12 text-white mx-auto mb-2" />
                <p className="text-white font-medium">
                  {language === 'en' ? 'Thermal Image' : 'صورة حرارية'}
                </p>
                <p className="text-sm text-white opacity-90">
                  {language === 'en' ? 'Shows only heat patterns' : 'تظهر أنماط الحرارة فقط'}
                </p>
              </div>
            </div>
            <div className="absolute top-2 right-2 bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-bold">
              {language === 'en' ? 'FAHIS USES' : 'يستخدم فاحص'}
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Features */}
      <div className="bg-green-50 rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Shield className="w-6 h-6 text-green-600" />
          <h4 className="font-bold text-green-800">
            {language === 'en' ? 'Privacy Protection Features:' : 'ميزات حماية الخصوصية:'}
          </h4>
        </div>
        <ul className="space-y-2 text-green-700">
          <li className="flex items-start space-x-2">
            <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
            <span>
              {language === 'en' 
                ? 'No facial features or personal details visible'
                : 'لا تظهر ملامح الوجه أو التفاصيل الشخصية'}
            </span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
            <span>
              {language === 'en' 
                ? 'Only temperature patterns are captured'
                : 'يتم التقاط أنماط درجة الحرارة فقط'}
            </span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
            <span>
              {language === 'en' 
                ? 'Cannot be used for identification purposes'
                : 'لا يمكن استخدامها لأغراض التعريف'}
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};