/**
 * ResponseSelector Component
 *
 * For guided mode: displays response options as clickable cards.
 * Shows feedback after selection.
 * All text is localized.
 */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ResponseOption } from '../types';

interface ResponseSelectorProps {
  options: ResponseOption[];
  onSelect: (optionId: string) => { feedback: string; isCorrect: boolean };
  interpolate: (text: string) => string;
  disabled?: boolean;
}

export function ResponseSelector({
  options,
  onSelect,
  interpolate,
  disabled = false,
}: ResponseSelectorProps) {
  const { t } = useTranslation();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleSelect = (optionId: string) => {
    if (selectedId || disabled) return;

    setSelectedId(optionId);
    const result = onSelect(optionId);
    setFeedback(result.feedback);
    setIsCorrect(result.isCorrect);

    // Auto-clear selection after delay (to allow reading feedback)
    setTimeout(() => {
      setSelectedId(null);
      setFeedback(null);
      setIsCorrect(null);
    }, 2500);
  };

  return (
    <div className="space-y-3 py-4">
      <div className="text-center text-sm text-gray-600 dark:text-slate-400 mb-2">
        {t('scene.chooseResponse')}
      </div>

      <div className="grid gap-2 md:gap-3">
        {options.map((option) => {
          const isSelected = selectedId === option.id;
          const showResult = selectedId !== null;

          let borderColor = 'border-gray-300 dark:border-dark-border';
          let bgColor = 'bg-white hover:bg-gray-50 dark:bg-dark-secondary dark:hover:bg-dark-tertiary';

          if (showResult && isSelected) {
            borderColor = isCorrect ? 'border-green-500' : 'border-orange-500';
            bgColor = isCorrect ? 'bg-green-500/20' : 'bg-orange-500/20';
          } else if (showResult && option.isCorrect) {
            // Highlight the correct answer if user got it wrong
            borderColor = 'border-green-400';
            bgColor = 'bg-green-500/20';
          }

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={disabled || selectedId !== null}
              className={`
                w-full text-left px-4 py-3 rounded-lg border-2
                transition-all duration-200
                ${borderColor} ${bgColor}
                ${!showResult && !disabled ? 'cursor-pointer' : ''}
                ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              <div className="flex items-start gap-3">
                {/* Selection indicator */}
                <div
                  className={`
                    flex-shrink-0 w-5 h-5 rounded-full border-2 mt-0.5
                    flex items-center justify-center
                    ${isSelected
                      ? isCorrect
                        ? 'border-green-500 bg-green-500'
                        : 'border-orange-500 bg-orange-500'
                      : 'border-gray-400 dark:border-slate-500'
                    }
                  `}
                >
                  {isSelected && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      {isCorrect ? (
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      ) : (
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      )}
                    </svg>
                  )}
                </div>

                {/* Response text */}
                <div className="flex-1">
                  <div className="text-gray-800 dark:text-slate-200 text-sm md:text-base">
                    {interpolate(option.text)}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback display */}
      {feedback && (
        <div
          className={`
            mt-4 p-3 rounded-lg text-sm
            ${isCorrect
              ? 'bg-green-500/20 text-green-300 border border-green-500/40'
              : 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
            }
          `}
        >
          <span className="font-medium mr-2">
            {isCorrect ? '✓' : '→'}
          </span>
          {feedback}
        </div>
      )}
    </div>
  );
}
