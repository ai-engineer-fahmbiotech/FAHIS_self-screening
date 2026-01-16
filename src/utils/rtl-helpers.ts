/**
 * RTL Helper Utilities for Arabic Language Support
 * Provides utilities for proper right-to-left layout and Arabic number formatting
 */

/**
 * Convert English numbers (0-9) to Arabic-Indic numerals (٠-٩)
 */
export const toArabicNumerals = (text: string | number): string => {
  const str = String(text);
  const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return str.replace(/\d/g, (digit) => arabicNumerals[parseInt(digit)]);
};

/**
 * Format number based on language
 */
export const formatNumber = (num: string | number, language: 'en' | 'ar'): string => {
  return language === 'ar' ? toArabicNumerals(num) : String(num);
};

/**
 * Get proper text alignment class
 */
export const textAlign = (isRTL: boolean): string => {
  return isRTL ? 'text-right' : 'text-left';
};

/**
 * Get proper flex direction class for RTL
 */
export const flexDir = (isRTL: boolean, baseDirection: 'row' | 'col' = 'row'): string => {
  if (baseDirection === 'col') return 'flex-col';
  return isRTL ? 'flex-row-reverse' : 'flex-row';
};

/**
 * Get proper icon rotation for RTL (for arrows, chevrons, etc.)
 */
export const iconRotation = (isRTL: boolean): string => {
  return isRTL ? 'rotate-180' : '';
};

/**
 * Get container direction
 */
export const containerDir = (isRTL: boolean): 'rtl' | 'ltr' => {
  return isRTL ? 'rtl' : 'ltr';
};



