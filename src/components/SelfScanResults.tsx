import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, MessageSquare, Download, Share2, AlertTriangle, Star } from 'lucide-react';
import { FarahCharacter } from './FarahCharacter';

interface SelfScanResultsProps {
  language: 'en' | 'ar';
  results: any;
  onNavigateHome: () => void;
  onBookAppointment: () => void;
}

export const SelfScanResults: React.FC<SelfScanResultsProps> = ({
  language,
  results,
  onNavigateHome,
  onBookAppointment
}) => {
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    rating: 0,
    experience: '',
    wouldRecommend: null as boolean | null
  });

  const isRTL = language === 'ar';

  const handleFeedbackSubmit = () => {
    console.log("Self-scan feedback submitted:", feedbackData);
    setTimeout(() => {
      onNavigateHome();
    }, 1500);
  };

  return (
    <div className={`space-y-8 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="text-center">
        <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'en' ? 'Self Scan Complete!' : 'اكتمل الفحص الذاتي!'}
        </h1>
        
        <p className="text-lg text-gray-600 mb-8">
          {language === 'en'
            ? 'Your preliminary self-assessment has been completed successfully'
            : 'تم إكمال التقييم الذاتي الأولي بنجاح'}
        </p>
      </div>

      {/* Results Summary */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
        <div className="flex items-center space-x-3 mb-4">
          <CheckCircle className="w-6 h-6 text-green-600" />
          <h3 className="text-xl font-bold text-green-800">
            {language === 'en' ? 'Scan Summary' : 'ملخص المسح'}
          </h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-green-800 mb-2">
              {language === 'en' ? 'Scan Details:' : 'تفاصيل المسح:'}
            </h4>
            <ul className="space-y-1 text-green-700 text-sm">
              <li>• {language === 'en' ? 'Completed successfully' : 'اكتمل بنجاح'}</li>
              <li>• {language === 'en' ? 'Image quality: Good' : 'جودة الصورة: جيدة'}</li>
              <li>• {language === 'en' ? 'Processing time: 30 seconds' : 'وقت المعالجة: ٣٠ ثانية'}</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-green-800 mb-2">
              {language === 'en' ? 'Timestamp:' : 'الطابع الزمني:'}
            </h4>
            <p className="text-green-700 text-sm">
              {new Date().toLocaleString(language === 'en' ? 'en-US' : 'ar-SA')}
            </p>
          </div>
        </div>
      </div>

      {/* Important Notice */}
      <div className="bg-yellow-50 rounded-2xl p-6 border-2 border-yellow-200">
        <div className="flex items-center space-x-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-yellow-600" />
          <h3 className="font-bold text-yellow-800">
            {language === 'en' ? 'Important Reminder' : 'تذكير مهم'}
          </h3>
        </div>
        <p className="text-yellow-700 mb-4">
          {language === 'en' 
            ? 'This self-scan provides preliminary information only. For comprehensive thermal imaging and professional medical assessment, we recommend booking an appointment at our certified facilities.'
            : 'يوفر هذا الفحص الذاتي معلومات أولية فقط. للتصوير الحراري الشامل والتقييم الطبي المهني، نوصي بحجز موعد في منشآتنا المعتمدة.'}
        </p>
        
        <button
          onClick={onBookAppointment}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform flex items-center space-x-2"
        >
          <Calendar className="w-5 h-5" />
          <span>
            {language === 'en' ? 'Book Professional Appointment' : 'حجز موعد مهني'}
          </span>
        </button>
      </div>

      {/* Farah Character */}
      <div className="text-center">
        <FarahCharacter 
          message={language === 'en' 
            ? 'Great job completing your self-scan! Remember, this is just the beginning of your health journey.'
            : 'أحسنت في إكمال الفحص الذاتي! تذكري، هذه مجرد بداية رحلة صحتك.'
          }
          expression="celebratory"
          showSpeechBubble={true}
          size="large"
        />
      </div>

      {/* Action Buttons */}
      <div className="grid md:grid-cols-3 gap-4">
        <button className="flex items-center justify-center space-x-2 bg-blue-50 text-blue-600 border-2 border-blue-200 px-6 py-3 rounded-full font-semibold hover:bg-blue-100 transition-colors">
          <Download className="w-5 h-5" />
          <span>
            {language === 'en' ? 'Download Report' : 'تحميل التقرير'}
          </span>
        </button>
        
        <button className="flex items-center justify-center space-x-2 bg-purple-50 text-purple-600 border-2 border-purple-200 px-6 py-3 rounded-full font-semibold hover:bg-purple-100 transition-colors">
          <Share2 className="w-5 h-5" />
          <span>
            {language === 'en' ? 'Share Results' : 'مشاركة النتائج'}
          </span>
        </button>
        
        <button
          onClick={() => setShowFeedback(true)}
          className="flex items-center justify-center space-x-2 bg-pink-50 text-pink-600 border-2 border-pink-200 px-6 py-3 rounded-full font-semibold hover:bg-pink-100 transition-colors"
        >
          <MessageSquare className="w-5 h-5" />
          <span>
            {language === 'en' ? 'Give Feedback' : 'تقديم ملاحظات'}
          </span>
        </button>
      </div>

      {/* Feedback Section */}
      {showFeedback && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'How was your self-scan experience?' : 'كيف كانت تجربة الفحص الذاتي؟'}
          </h3>
          
          {/* Rating */}
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-2">
              {language === 'en' ? 'Overall Rating:' : 'التقييم العام:'}
            </p>
            <div className="flex justify-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setFeedbackData({...feedbackData, rating: star})}
                  className={`p-1 ${feedbackData.rating >= star ? 'text-yellow-500' : 'text-gray-300'}`}
                >
                  <Star className="w-8 h-8 fill-current" />
                </button>
              ))}
            </div>
          </div>
          
          {/* Experience */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === 'en' ? 'Tell us about your experience:' : 'أخبرينا عن تجربتك:'}
            </label>
            <textarea
              value={feedbackData.experience}
              onChange={(e) => setFeedbackData({...feedbackData, experience: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              rows={3}
              placeholder={language === 'en' ? 'Your feedback...' : 'ملاحظاتك...'}
            />
          </div>
          
          {/* Recommendation */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-2">
              {language === 'en' ? 'Would you recommend Fahis Self Scan to others?' : 'هل تنصحين بفحص فاحص الذاتي للآخرين؟'}
            </p>
            <div className="flex space-x-4 justify-center">
              <button
                onClick={() => setFeedbackData({...feedbackData, wouldRecommend: true})}
                className={`px-6 py-2 rounded-full font-medium ${
                  feedbackData.wouldRecommend === true
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-green-100'
                }`}
              >
                {language === 'en' ? 'Yes' : 'نعم'}
              </button>
              <button
                onClick={() => setFeedbackData({...feedbackData, wouldRecommend: false})}
                className={`px-6 py-2 rounded-full font-medium ${
                  feedbackData.wouldRecommend === false
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-red-100'
                }`}
              >
                {language === 'en' ? 'No' : 'لا'}
              </button>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={handleFeedbackSubmit}
              className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
            >
              {language === 'en' ? 'Submit Feedback' : 'إرسال الملاحظات'}
            </button>
            <button
              onClick={() => setShowFeedback(false)}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
            >
              {language === 'en' ? 'Skip' : 'تخطي'}
            </button>
          </div>
        </motion.div>
      )}

      {/* Final Navigation */}
      {!showFeedback && (
        <div className="text-center">
          <button
            onClick={onNavigateHome}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-12 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            {language === 'en' ? 'Back to Home' : 'العودة للرئيسية'}
          </button>
        </div>
      )}
    </div>
  );
};