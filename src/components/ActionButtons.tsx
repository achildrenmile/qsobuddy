/**
 * ActionButtons Component
 *
 * Quick action buttons for common QSO actions:
 * - Answer (respond to CQ)
 * - Break in (interrupt)
 * - Repeat (request repeat)
 * - End QSO (sign off)
 */

import { useTranslation } from 'react-i18next';

interface ActionButtonsProps {
  onAnswer?: () => void;
  onBreakIn?: () => void;
  onRepeat?: () => void;
  onEndQso?: () => void;
  disabled?: boolean;
  showAnswer?: boolean;
  showBreakIn?: boolean;
  showRepeat?: boolean;
  showEndQso?: boolean;
}

export function ActionButtons({
  onAnswer,
  onBreakIn,
  onRepeat,
  onEndQso,
  disabled = false,
  showAnswer = true,
  showBreakIn = false,
  showRepeat = true,
  showEndQso = true,
}: ActionButtonsProps) {
  const { t } = useTranslation();

  const buttonBase = `
    flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
    transition-all duration-200 transform
    disabled:opacity-50 disabled:cursor-not-allowed
    hover:scale-105 active:scale-95
  `;

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 py-2">
      {showAnswer && (
        <button
          onClick={onAnswer}
          disabled={disabled}
          className={`${buttonBase} bg-green-100 text-green-700 hover:bg-green-200 border border-green-300`}
        >
          <AnswerIcon />
          {t('controls.answer')}
        </button>
      )}

      {showBreakIn && (
        <button
          onClick={onBreakIn}
          disabled={disabled}
          className={`${buttonBase} bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border border-yellow-300`}
        >
          <BreakInIcon />
          {t('controls.breakIn')}
        </button>
      )}

      {showRepeat && (
        <button
          onClick={onRepeat}
          disabled={disabled}
          className={`${buttonBase} bg-blue-100 text-blue-700 hover:bg-blue-200 border border-blue-300`}
        >
          <RepeatIcon />
          {t('controls.repeat')}
        </button>
      )}

      {showEndQso && (
        <button
          onClick={onEndQso}
          disabled={disabled}
          className={`${buttonBase} bg-orange-100 text-orange-700 hover:bg-orange-200 border border-orange-300`}
        >
          <EndIcon />
          {t('controls.endQso')}
        </button>
      )}
    </div>
  );
}

// Icon components
function AnswerIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function BreakInIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function RepeatIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function EndIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
        clipRule="evenodd"
      />
    </svg>
  );
}
