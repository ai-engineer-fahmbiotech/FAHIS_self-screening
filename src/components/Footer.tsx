import React from 'react';
import { Phone, Shield, Award, Lock } from 'lucide-react';

interface FooterProps {
  language: 'en' | 'ar';
  onLanguageChange?: (lang: 'en' | 'ar') => void;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const isRTL = language === 'ar';

  const trustBadges = [
    {
      icon: Award,
      text: language === 'en' ? 'SFDA' : 'SFDA',
    },
    {
      icon: Shield,
      text: language === 'en' ? 'MOH' : 'MOH',
    },
    {
      icon: Lock,
      text: 'ISO 27001',
    },
  ];

  return (
    <footer className="bg-gradient-to-r from-pink-600 to-purple-700 text-white py-2 px-6" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Single Line - Ultra Compact Footer */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        
        {/* Brand + Copyright */}
        <div className="text-xs text-pink-100">
          <span className="font-bold text-white">{language === 'en' ? 'FAHIS' : 'فاحص'}</span>
          <span className="mx-1">©</span>
          <span>2024</span>
        </div>

        {/* Trust Badges - Ultra Compact */}
        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-1 bg-white/10 rounded px-2 py-0.5"
            >
              <badge.icon className="w-3 h-3 text-pink-200" />
              <span className="text-xs font-medium">{badge.text}</span>
            </div>
          ))}
        </div>

        {/* Contact - Compact */}
        <a
          href="tel:+966800123456"
          className="flex items-center gap-1 bg-white text-pink-600 px-3 py-1 rounded-full text-xs font-semibold hover:shadow-lg transition-all"
        >
          <Phone className="w-3 h-3" />
          <span>{language === 'en' ? 'Contact' : 'اتصل'}</span>
        </a>
      </div>
    </footer>
  );
};
