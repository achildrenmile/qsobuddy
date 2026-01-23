/**
 * LanguageSelector Component
 *
 * Dropdown/button to switch between supported languages.
 * German is the default, English is secondary.
 */

import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, changeLanguage, getCurrentLanguage } from '../i18n';
import type { SupportedLanguage } from '../i18n';

interface LanguageSelectorProps {
  compact?: boolean;
}

export function LanguageSelector({ compact = false }: LanguageSelectorProps) {
  // Using useTranslation to trigger re-render on language change
  useTranslation();
  const currentLang = getCurrentLanguage();

  const handleChange = async (lang: SupportedLanguage) => {
    await changeLanguage(lang);
  };

  if (compact) {
    // Compact version: just show flags as buttons
    return (
      <div className="flex items-center gap-1">
        {(Object.entries(SUPPORTED_LANGUAGES) as [SupportedLanguage, { name: string; flag: string }][]).map(
          ([code, { flag }]) => (
            <button
              key={code}
              onClick={() => handleChange(code)}
              className={`
                text-lg p-1 rounded transition-all
                ${currentLang === code
                  ? 'bg-blue-100 ring-2 ring-blue-400'
                  : 'hover:bg-gray-100'
                }
              `}
              title={SUPPORTED_LANGUAGES[code].name}
              aria-label={`Switch to ${SUPPORTED_LANGUAGES[code].name}`}
            >
              {flag}
            </button>
          )
        )}
      </div>
    );
  }

  // Full version: dropdown with names
  return (
    <div className="relative inline-block">
      <select
        value={currentLang}
        onChange={(e) => handleChange(e.target.value as SupportedLanguage)}
        className="
          appearance-none bg-white border border-gray-300 rounded-lg
          pl-3 pr-8 py-1.5 text-sm
          focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400
          cursor-pointer
        "
        aria-label="Select language"
      >
        {(Object.entries(SUPPORTED_LANGUAGES) as [SupportedLanguage, { name: string; flag: string }][]).map(
          ([code, { name, flag }]) => (
            <option key={code} value={code}>
              {flag} {name}
            </option>
          )
        )}
      </select>
      {/* Dropdown arrow */}
      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
