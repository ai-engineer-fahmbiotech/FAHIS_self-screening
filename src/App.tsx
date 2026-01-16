import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ScreeningPage } from './pages/ScreeningPage';
import { EducationPage } from './pages/EducationPage';
import { SelfScanPage } from './pages/SelfScanPage';
import { LoadingSpinner } from './components/LoadingSpinner';
import { VoiceControl } from './components/VoiceControl';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const handleLanguageChange = (lang: 'en' | 'ar') => {
    setLanguage(lang);
    
    // Update document attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update page title based on language
    document.title = lang === 'ar' 
      ? 'فاحص - نظام الفحص الذاتي' 
      : 'FAHIS - Self-Screening System';
    
    // Update body class for font family
    if (lang === 'ar') {
      document.body.classList.add('font-arabic', 'rtl');
      document.body.classList.remove('font-english', 'ltr');
    } else {
      document.body.classList.add('font-english', 'ltr');
      document.body.classList.remove('font-arabic', 'rtl');
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading FAHIS Application..." />;
  }

  const isRTL = language === 'ar';
  
  return (
    <div
      className="h-screen flex flex-col bg-gray-50 overflow-hidden"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Voice Guidance Control - Available on all pages */}
      <VoiceControl language={language} />
      
      {/* Compact Fixed Header */}
      <header className="flex-shrink-0">
        <Header 
          language={language}
          onLanguageChange={handleLanguageChange}
          currentPage={currentPage}
          onNavigate={handleNavigate}
        />
      </header>
      
      {/* Full-width Main Content - Scrollable */}
      <main className="flex-1 overflow-y-auto w-full pb-4 md:pb-8">
        {currentPage === 'home' && (
          <HomePage 
            language={language}
            onNavigate={handleNavigate}
          />
        )}
        
        {currentPage === 'screening' && (
          <ScreeningPage 
            language={language}
            onNavigate={handleNavigate}
          />
        )}
        
        {currentPage === 'education' && (
          <EducationPage 
            language={language}
          />
        )}
        
        {currentPage === 'selfscan' && (
          <SelfScanPage 
            language={language}
            onNavigate={handleNavigate}
          />
        )}
      </main>
      
      {/* Compact Fixed Footer */}
      <footer className="flex-shrink-0">
        <Footer 
          language={language}
          onLanguageChange={handleLanguageChange}
        />
      </footer>
    </div>
  );
}

export default App;