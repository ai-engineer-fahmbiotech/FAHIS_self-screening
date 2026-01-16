import React from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  language: 'en' | 'ar';
  onLanguageChange: (lang: 'en' | 'ar') => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  language, 
  onLanguageChange, 
  currentPage, 
  onNavigate 
}) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  
  const isRTL = language === 'ar';
  
  const navItems = [
    { key: 'home', label: language === 'en' ? 'Home' : 'الرئيسية' },
    { key: 'screening', label: language === 'en' ? 'Self-Screening' : 'الفحص الذاتي' },
    { key: 'education', label: language === 'en' ? 'Education' : 'التعليم' },
  ];

  return (
    <header className="bg-white shadow-md">
      <div className="px-6">
        <div className="flex items-center justify-between h-12">
          {/* Logo - Compact */}
          <div 
            className={`flex items-center gap-2 cursor-pointer ${isRTL ? 'flex-row-reverse' : ''}`}
            onClick={() => onNavigate('home')}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              FAHIS
            </span>
          </div>

          {/* Desktop Navigation - Compact */}
          <nav className="hidden md:flex items-center gap-3">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className={`px-3 py-1 text-xs font-medium transition-colors rounded ${
                  currentPage === item.key
                    ? 'text-pink-600 bg-pink-50'
                    : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Language Selector - Ultra Compact */}
          <div className="flex items-center gap-2">
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as 'en' | 'ar')}
              className="bg-pink-50 border border-pink-200 rounded px-2 py-1 text-xs font-medium text-gray-700"
            >
              <option value="en">EN</option>
              <option value="ar">AR</option>
            </select>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-1 text-gray-600 hover:text-pink-600"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <nav className="px-4 py-2 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    onNavigate(item.key);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                    currentPage === item.key
                      ? 'text-pink-600 bg-pink-50'
                      : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};