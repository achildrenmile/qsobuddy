/**
 * FreeInput Component
 *
 * Text input for free mode responses.
 * Shows validation feedback and suggestions.
 * All text is localized.
 * Includes input sanitization and length limits.
 */

import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { INPUT_LIMITS, sanitizeInput } from '../utils/validation';

interface FreeInputProps {
  onSubmit: (input: string) => {
    errors: string[];
    warnings: string[];
    suggestions: string[];
    isValid: boolean;
  };
  placeholder?: string;
  disabled?: boolean;
}

export function FreeInput({
  onSubmit,
  placeholder,
  disabled = false,
}: FreeInputProps) {
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<{
    errors: string[];
    warnings: string[];
    suggestions: string[];
  } | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-focus on mount
  useEffect(() => {
    if (inputRef.current && !disabled) {
      inputRef.current.focus();
    }
  }, [disabled]);

  const handleSubmit = () => {
    const sanitized = sanitizeInput(input);
    if (!sanitized || disabled) return;

    const result = onSubmit(sanitized);

    if (!result.isValid) {
      setFeedback({
        errors: result.errors,
        warnings: result.warnings,
        suggestions: result.suggestions,
      });
    } else {
      // Clear on success
      setInput('');
      setFeedback(null);

      // Show any warnings/suggestions briefly
      if (result.warnings.length > 0 || result.suggestions.length > 0) {
        setFeedback({
          errors: [],
          warnings: result.warnings,
          suggestions: result.suggestions,
        });
        setTimeout(() => setFeedback(null), 3000);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    // Enforce max length
    if (value.length <= INPUT_LIMITS.freeResponse) {
      setInput(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Submit on Enter (without Shift)
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="space-y-3 py-4">
      <div className="text-center text-sm text-gray-600 dark:text-slate-400 mb-2">
        {t('scene.typeTransmission')}
      </div>

      {/* Input area */}
      <div className="relative">
        <textarea
          ref={inputRef}
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || t('scene.transmissionPlaceholder')}
          disabled={disabled}
          rows={2}
          maxLength={INPUT_LIMITS.freeResponse}
          className={`
            w-full px-4 py-3 rounded-lg border-2
            text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500
            focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400
            transition-colors
            ${disabled ? 'bg-gray-200 dark:bg-slate-700 cursor-not-allowed' : 'bg-white dark:bg-dark-tertiary'}
            ${feedback?.errors.length ? 'border-red-500' : 'border-gray-300 dark:border-dark-border'}
          `}
        />

        {/* Character indicator with limit */}
        <div className={`absolute bottom-2 right-2 text-xs ${
          input.length >= INPUT_LIMITS.freeResponse * 0.9
            ? 'text-orange-500 dark:text-orange-400 font-medium'
            : 'text-gray-500 dark:text-slate-500'
        }`}>
          {input.length}/{INPUT_LIMITS.freeResponse}
        </div>
      </div>

      {/* Submit button */}
      <div className="flex justify-center">
        <button
          onClick={handleSubmit}
          disabled={disabled || !input.trim()}
          className={`
            px-6 py-2 rounded-lg font-medium
            flex items-center gap-2
            transition-all duration-200
            ${disabled || !input.trim()
              ? 'bg-gray-300 dark:bg-slate-700 text-gray-500 dark:text-slate-500 cursor-not-allowed'
              : 'bg-green-500 hover:bg-green-600 text-white transform hover:scale-105'
            }
          `}
        >
          <TransmitIcon />
          {t('controls.transmit')}
        </button>
      </div>

      {/* Feedback display */}
      {feedback && (
        <div className="space-y-2">
          {/* Errors */}
          {feedback.errors.map((error, i) => (
            <div
              key={`error-${i}`}
              className="p-3 rounded-lg bg-red-500/20 text-red-400 text-sm border border-red-500/40"
            >
              <span className="font-medium mr-2">✗</span>
              {error}
            </div>
          ))}

          {/* Warnings */}
          {feedback.warnings.map((warning, i) => (
            <div
              key={`warning-${i}`}
              className="p-3 rounded-lg bg-yellow-500/20 text-yellow-400 text-sm border border-yellow-500/40"
            >
              <span className="font-medium mr-2">⚠</span>
              {warning}
            </div>
          ))}

          {/* Suggestions */}
          {feedback.suggestions.map((suggestion, i) => (
            <div
              key={`suggestion-${i}`}
              className="p-3 rounded-lg bg-blue-500/20 text-blue-400 text-sm border border-blue-500/40"
            >
              <span className="font-medium mr-2">💡</span>
              {suggestion}
            </div>
          ))}
        </div>
      )}

      {/* Quick tips */}
      <div className="text-xs text-gray-500 dark:text-slate-500 text-center">
        {t('scene.pressEnter')}
      </div>
    </div>
  );
}

function TransmitIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
    </svg>
  );
}
