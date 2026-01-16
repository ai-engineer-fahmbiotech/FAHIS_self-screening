/**
 * Voice Guidance System for FAHIS Self-Screening
 * Uses Web Speech API for text-to-speech in English and Arabic
 */

class VoiceGuidance {
  private synthesis: SpeechSynthesis;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isEnabled: boolean = true;
  private language: 'en' | 'ar' = 'en';
  private volume: number = 0.85;
  private rate: number = 0.85; // Slower for more natural, conversational tone
  private pitch: number = 1.0; // Neutral pitch for natural sound (not robotic)

  constructor() {
    this.synthesis = window.speechSynthesis;
  }

  /**
   * Enable or disable voice guidance
   */
  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  /**
   * Set language for voice
   */
  setLanguage(lang: 'en' | 'ar') {
    this.language = lang;
  }

  /**
   * Set volume (0 to 1)
   */
  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  /**
   * Speak a message
   */
  speak(text: string, options?: { priority?: 'high' | 'normal', interrupt?: boolean }) {
    if (!this.isEnabled || !text) return;

    // Stop current speech if interrupt is true or priority is high
    if (options?.interrupt || options?.priority === 'high') {
      this.stop();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set voice parameters
    utterance.lang = this.language === 'ar' ? 'ar-SA' : 'en-US';
    utterance.volume = this.volume;
    utterance.rate = this.rate;
    utterance.pitch = this.pitch;

    // Try to use the most natural-sounding voice available
    const voices = this.synthesis.getVoices();
    
    // Priority order: natural female voices first, then any natural voice
    const voicePriorities = this.language === 'en' 
      ? ['samantha', 'karen', 'victoria', 'susan', 'female', 'natural', 'premium', 'enhanced']
      : ['sara', 'laila', 'female', 'natural'];
    
    let preferredVoice = null;
    
    // Try to find best matching voice
    for (const priority of voicePriorities) {
      preferredVoice = voices.find(voice => 
        voice.lang.startsWith(this.language === 'ar' ? 'ar' : 'en') &&
        voice.name.toLowerCase().includes(priority)
      );
      if (preferredVoice) break;
    }
    
    // Fallback to any voice in the right language
    if (!preferredVoice) {
      preferredVoice = voices.find(voice => 
        voice.lang.startsWith(this.language === 'ar' ? 'ar' : 'en')
      );
    }
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    this.currentUtterance = utterance;
    this.synthesis.speak(utterance);
  }

  /**
   * Stop current speech
   */
  stop() {
    this.synthesis.cancel();
    this.currentUtterance = null;
  }

  /**
   * Pause speech
   */
  pause() {
    this.synthesis.pause();
  }

  /**
   * Resume speech
   */
  resume() {
    this.synthesis.resume();
  }

  /**
   * Check if currently speaking
   */
  isSpeaking(): boolean {
    return this.synthesis.speaking;
  }

  /**
   * Wait for voices to be loaded (some browsers load voices asynchronously)
   */
  async waitForVoices(): Promise<SpeechSynthesisVoice[]> {
    return new Promise((resolve) => {
      const voices = this.synthesis.getVoices();
      if (voices.length > 0) {
        resolve(voices);
        return;
      }

      this.synthesis.onvoiceschanged = () => {
        resolve(this.synthesis.getVoices());
      };
    });
  }
}

// Singleton instance
export const voiceGuidance = new VoiceGuidance();

// Predefined voice messages for common scenarios
export const voiceMessages = {
  en: {
    welcome: "Welcome to FAHIS self-screening. Please enter your six-digit room code to begin.",
    roomCodeAccepted: "Room code accepted. Let's begin your screening journey.",
    preparationStart: "Please prepare for your screening. Remove any jewelry and make yourself comfortable in the private room.",
    coolingStart: "We will now begin a ten-minute cooling period. This helps your body reach its natural temperature for accurate results. Please relax and follow the breathing exercises.",
    breatheIn: "Breathe in slowly through your nose. Fill your lungs completely.",
    hold: "Hold your breath gently. Feel the calmness.",
    breatheOut: "Breathe out slowly through your mouth. Release all tension.",
    coolingHalfway: "You're halfway through the cooling period. You're doing great. Keep breathing calmly.",
    coolingAlmostDone: "Almost done with cooling. Just two more minutes. Stay relaxed.",
    coolingComplete: "Cooling complete! Your body temperature has normalized. You're ready for imaging.",
    positioningFront: "Please stand facing the camera. Raise both arms above your head. The image will capture in five seconds.",
    capturingFront: "Capturing front image. Please stay still. Three, two, one.",
    frontComplete: "Front image captured successfully. Great job!",
    positioningLeft: "Now turn to your left side. Raise your left arm above your head.",
    capturingLeft: "Capturing left side image. Stay still. Three, two, one.",
    leftComplete: "Left side image captured. Excellent!",
    positioningRight: "Finally, turn to your right side. Raise your right arm above your head.",
    capturingRight: "Capturing right side image. Hold steady. Three, two, one.",
    rightComplete: "Right side image captured. All images complete!",
    allComplete: "Wonderful! All thermal images have been captured successfully. You may now get dressed. Your images will be reviewed by our medical team, and you'll be contacted with the results within 24 to 48 hours. Thank you for choosing FAHIS!",
    encouragement1: "You're doing wonderfully. This is an important step for your health.",
    encouragement2: "Stay calm and relaxed. You're in a safe, private space.",
    encouragement3: "Take your time. There's no rush. You're in complete control."
  },
  ar: {
    welcome: "مرحباً بك في نظام فاحص للفحص الذاتي. يرجى إدخال رمز الغرفة المكون من ستة أرقام للبدء.",
    roomCodeAccepted: "تم قبول رمز الغرفة. لنبدأ رحلة الفحص.",
    preparationStart: "يرجى الاستعداد للفحص. اخلعي أي مجوهرات واجعلي نفسك مرتاحة في الغرفة الخاصة.",
    coolingStart: "سنبدأ الآن فترة تبريد لمدة عشر دقائق. هذا يساعد جسمك على الوصول لدرجة حرارته الطبيعية للحصول على نتائج دقيقة. يرجى الاسترخاء ومتابعة تمارين التنفس.",
    breatheIn: "تنفسي ببطء من أنفك. املئي رئتيك بالكامل.",
    hold: "احبسي نفسك بلطف. اشعري بالهدوء.",
    breatheOut: "اخرجي نفسك ببطء من فمك. اطلقي كل التوتر.",
    coolingHalfway: "أنت في منتصف فترة التبريد. أنت تقومين بعمل رائع. استمري في التنفس بهدوء.",
    coolingAlmostDone: "انتهينا تقريباً من التبريد. دقيقتان فقط. ابقي مسترخية.",
    coolingComplete: "اكتمل التبريد! تم تطبيع درجة حرارة جسمك. أنت جاهزة للتصوير.",
    positioningFront: "يرجى الوقوف مقابل الكاميرا. ارفعي ذراعيك فوق رأسك. سيتم التقاط الصورة في خمس ثوان.",
    capturingFront: "جاري التقاط الصورة الأمامية. يرجى البقاء ثابتة. ثلاثة، اثنان، واحد.",
    frontComplete: "تم التقاط الصورة الأمامية بنجاح. عمل رائع!",
    positioningLeft: "الآن استديري إلى جانبك الأيسر. ارفعي ذراعك الأيسر فوق رأسك.",
    capturingLeft: "جاري التقاط صورة الجانب الأيسر. ابقي ثابتة. ثلاثة، اثنان، واحد.",
    leftComplete: "تم التقاط صورة الجانب الأيسر. ممتاز!",
    positioningRight: "أخيراً، استديري إلى جانبك الأيمن. ارفعي ذراعك الأيمن فوق رأسك.",
    capturingRight: "جاري التقاط صورة الجانب الأيمن. ابقي ثابتة. ثلاثة، اثنان، واحد.",
    rightComplete: "تم التقاط صورة الجانب الأيمن. اكتملت جميع الصور!",
    allComplete: "رائع! تم التقاط جميع الصور الحرارية بنجاح. يمكنك الآن ارتداء ملابسك. سيتم مراجعة صورك من قبل فريقنا الطبي، وسيتم الاتصال بك بالنتائج خلال ٢٤ إلى ٤٨ ساعة. شكراً لاختيارك فاحص!",
    encouragement1: "أنت تقومين بعمل رائع. هذه خطوة مهمة لصحتك.",
    encouragement2: "ابقي هادئة ومسترخية. أنت في مكان آمن وخاص.",
    encouragement3: "خذي وقتك. لا يوجد عجلة. أنت تتحكمين بالكامل."
  }
};

/**
 * Hook to use voice guidance in components
 */
export const useVoiceGuidance = (language: 'en' | 'ar') => {
  React.useEffect(() => {
    voiceGuidance.setLanguage(language);
  }, [language]);

  return {
    speak: (text: string, options?: { priority?: 'high' | 'normal', interrupt?: boolean }) => 
      voiceGuidance.speak(text, options),
    speakMessage: (key: keyof typeof voiceMessages.en, options?: { priority?: 'high' | 'normal', interrupt?: boolean }) => 
      voiceGuidance.speak(voiceMessages[language][key], options),
    stop: () => voiceGuidance.stop(),
    pause: () => voiceGuidance.pause(),
    resume: () => voiceGuidance.resume(),
    setEnabled: (enabled: boolean) => voiceGuidance.setEnabled(enabled),
    setVolume: (volume: number) => voiceGuidance.setVolume(volume),
    isSpeaking: () => voiceGuidance.isSpeaking(),
  };
};

// React import for the hook
import React from 'react';



