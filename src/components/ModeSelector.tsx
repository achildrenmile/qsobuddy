/**
 * ModeSelector Component
 *
 * Allows user to select between Watch, Guided, and Free modes.
 * All text is localized.
 */

import { useTranslation } from 'react-i18next';
import type { Mode } from '../types';

interface ModeSelectorProps {
  currentMode: Mode;
  onSelectMode: (mode: Mode) => void;
  disabled?: boolean;
}

export function ModeSelector({
  currentMode,
  onSelectMode,
  disabled = false,
}: ModeSelectorProps) {
  const { t } = useTranslation();

  const modes: { id: Mode; icon: string }[] = [
    { id: 'watch', icon: '👁️' },
    { id: 'guided', icon: '🎯' },
    { id: 'free', icon: '✍️' },
  ];

  return (
    <div className="space-y-3">
      <div className="text-center text-sm text-gray-600">
        {t('modes.select')}
      </div>

      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
        {modes.map((mode) => {
          const isActive = currentMode === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => onSelectMode(mode.id)}
              disabled={disabled}
              className={`
                flex flex-col items-center p-3 sm:p-4 rounded-xl border-2
                min-w-[90px] sm:min-w-[100px] md:min-w-[120px]
                min-h-[80px] sm:min-h-[90px]
                transition-all duration-200
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                ${isActive
                  ? 'border-green-500 bg-green-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 active:bg-gray-100'
                }
              `}
            >
              <span className="text-2xl mb-1">{mode.icon}</span>
              <span
                className={`font-medium ${
                  isActive ? 'text-green-700' : 'text-gray-700'
                }`}
              >
                {t(`modes.${mode.id}.name`)}
              </span>
              <span className="text-xs text-gray-500 text-center mt-1 hidden md:block">
                {t(`modes.${mode.id}.description`)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mode description for mobile */}
      <div className="text-center text-xs text-gray-500 md:hidden">
        {t(`modes.${currentMode}.description`)}
      </div>
    </div>
  );
}
