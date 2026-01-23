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
    // Touch-friendly with minimum 44x44px touch targets
    return (
      <div className="flex items-center gap-0.5">
        {(Object.entries(SUPPORTED_LANGUAGES) as [SupportedLanguage, { name: string; flag: string }][]).map(
          ([code, { flag }]) => (
            <button
              key={code}
              onClick={() => handleChange(code)}
              className={`
                text-lg sm:text-xl p-2 sm:p-2.5 rounded-lg transition-all
                min-h-[44px] min-w-[44px] flex items-center justify-center
                active:scale-95
                ${currentLang === code
                  ? 'bg-blue-500/30 ring-2 ring-blue-400'
                  : 'hover:bg-dark-tertiary active:bg-slate-600'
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
          appearance-none bg-dark-tertiary border border-dark-border rounded-lg
          pl-3 pr-8 py-1.5 text-sm text-slate-100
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
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
