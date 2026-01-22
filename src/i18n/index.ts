/**
 * i18n Configuration
 *
 * Internationalization setup using i18next.
 * German (de) is the primary/default language.
 * English (en) is the secondary language.
 *
 * Language detection priority:
 * 1. User-selected language (stored in localStorage)
 * 2. Browser language
 * 3. German fallback
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import de from './locales/de.json';
import en from './locales/en.json';

// Supported languages
export const SUPPORTED_LANGUAGES = {
  de: { name: 'Deutsch', flag: '🇩🇪' },
  en: { name: 'English', flag: '🇬🇧' },
} as const;

export type SupportedLanguage = keyof typeof SUPPORTED_LANGUAGES;

// Default language
export const DEFAULT_LANGUAGE: SupportedLanguage = 'de';

i18n
  // Detect user language
  .use(LanguageDetector)
  // Pass i18n instance to react-i18next
  .use(initReactI18next)
  // Initialize i18next
  .init({
    resources: {
      de: { translation: de },
      en: { translation: en },
    },
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: Object.keys(SUPPORTED_LANGUAGES),

    // Language detection options
    detection: {
      // Order of language detection
      order: ['localStorage', 'navigator'],
      // Cache user language selection
      caches: ['localStorage'],
      // localStorage key
      lookupLocalStorage: 'qsobuddy-language',
    },

    interpolation: {
      // React already escapes values
      escapeValue: false,
    },

    // Return key if translation is missing (for development)
    returnEmptyString: false,
  });

/**
 * Change the current language
 */
export async function changeLanguage(lang: SupportedLanguage): Promise<void> {
  await i18n.changeLanguage(lang);
}

/**
 * Get the current language
 */
export function getCurrentLanguage(): SupportedLanguage {
  return (i18n.language?.split('-')[0] as SupportedLanguage) || DEFAULT_LANGUAGE;
}

export default i18n;
