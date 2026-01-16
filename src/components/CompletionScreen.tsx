import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Star, Send, MessageSquare } from 'lucide-react';
import { FarahCharacter } from './FarahCharacter';

interface CompletionScreenProps {
  onNavigateHome: () => void;
  language: 'en' | 'ar';
}

export const CompletionScreen: React.FC<CompletionScreenProps> = ({
  onNavigateHome,
  language
}) => {
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    rating: 0,
    experience: '',
    suggestions: '',
    wouldRecommend: null as boolean | null
  });

  const handleFeedbackSubmit = () => {
    console.log("Feedback submitted:", feedbackData);
    
    // In a real app, this would send to analytics/backend
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'feedback_submitted', {
        rating: feedbackData.rating,
        would_recommend: feedbackData.wouldRecommend,
        has_suggestions: feedbackData.suggestions.length > 0
      });
    }
    
    // Show success message and navigate
    setTimeout(() => {
      onNavigateHome();
    }, 1500);
  };

  return (
    <div className="text-center">
      <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
      
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        {language === 'en' ? 'Screening Complete!' : 'انتهى الفحص!'}
      </h1>
      
      <p className="text-lg text-gray-600 mb-8">
        {language === 'en'
          ? 'Your thermal images will be analyzed by specialized software and reviewed by healthcare professionals'
          : 'سيتم تحليل صورك الحرارية بواسطة برامج متخصصة ومراجعتها من قبل المختصين الطبيين'}
      </p>
      
      <FarahCharacter 
        message={language === 'en' ? 'Great job! Your results will be reviewed by medical professionals.' : 'أحسنت! ستتم مراجعة نتائجك من قبل المختصين الطبيين.'}
        expression="celebratory"
        showSpeechBubble={true}
        size="large"
      />
      
      <div className="mt-8 space-y-4">
        <div className="rounded-2xl p-6 bg-purple-50">
          <h3 className="font-bold mb-2 text-purple-800">
            {language === 'en' ? 'Next Steps:' : 'الخطوات التالية:'}
          </h3>
          <ul className="text-left space-y-2 text-purple-700">
            <li>• {language === 'en' ? 'Results will be available within 24-48 hours' : 'النتائج ستكون متاحة خلال ٢٤-٤٨ ساعة'}</li>
            <li>• {language === 'en' ? 'Your healthcare provider will contact you' : 'سيتواصل معك مقدم الرعاية الصحية'}</li>
            <li>• {language === 'en' ? 'You may get dressed now' : 'يمكنك ارتداء ملابسك الآن'}</li>
          </ul>
        </div>
        
        {!showFeedback ? (
          <div className="space-y-4 mx-16">
            <button
              onClick={() => setShowFeedback(true)}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform flex items-center justify-center space-x-2"
            >
              <MessageSquare className="w-5 h-5" />
              <span>{language === 'en' ? 'Share Your Experience' : 'شاركي تجربتك'}</span>
            </button>
            
            <button
              onClick={onNavigateHome}
              className="w-full text-white py-4 rounded-xl font-semibold text-lg hover:scale-105 transition-transform bg-gradient-to-r from-pink-500 to-purple-600"
            >
              {language === 'en' ? 'Back to Home' : 'العودة للرئيسية'}
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'How was your experience?' : 'كيف كانت تجربتك؟'}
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
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
                placeholder={language === 'en' ? 'Your feedback...' : 'ملاحظاتك...'}
              />
            </div>
            
            {/* Recommendation */}
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-700 mb-2">
                {language === 'en' ? 'Would you recommend FAHIS to others?' : 'هل تنصحين بفاحص للآخرين؟'}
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
                className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>{language === 'en' ? 'Submit Feedback' : 'إرسال الملاحظات'}</span>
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
      </div>
    </div>
  );
};