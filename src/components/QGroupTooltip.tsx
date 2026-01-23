/**
 * QGroupTooltip Component
 *
 * Displays an explanation popup for Q-groups.
 * Touch-friendly: click to open, click outside to close.
 * Hover works on desktop, click works everywhere.
 * All text is localized.
 */

import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { QGroupDefinition } from '../types';
import { getQGroup } from '../data/q-groups';

interface QGroupTooltipProps {
  code: string;
  children: React.ReactNode;
  onLearn?: (code: string) => void;
}

export function QGroupTooltip({ code, children, onLearn }: QGroupTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const definition = getQGroup(code);

  // Detect touch device
  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  // Close tooltip when clicking outside (for touch devices)
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  if (!definition) {
    return <>{children}</>;
  }

  return (
    <span className="relative inline-block" ref={tooltipRef}>
      <button
        type="button"
        className="font-bold text-blue-600 hover:text-blue-800 active:text-blue-900 underline decoration-dotted cursor-help min-h-[44px] min-w-[44px] inline-flex items-center justify-center -m-2 p-2"
        onClick={() => {
          setIsOpen(!isOpen);
          if (onLearn) onLearn(code);
        }}
        onMouseEnter={() => !isTouchDevice && setIsOpen(true)}
        onMouseLeave={() => !isTouchDevice && setIsOpen(false)}
        aria-expanded={isOpen}
        aria-describedby={`qgroup-tooltip-${code}`}
      >
        {children}
      </button>

      {isOpen && (
        <div
          id={`qgroup-tooltip-${code}`}
          role="tooltip"
          className="absolute z-50 bottom-full left-1/2 mb-2 w-[calc(100vw-2rem)] max-w-xs sm:max-w-sm"
          style={{
            transform: 'translateX(-50%)',
            maxWidth: 'min(320px, calc(100vw - 2rem))',
          }}
        >
          <QGroupPopup definition={definition} code={code} onClose={() => setIsOpen(false)} />
        </div>
      )}
    </span>
  );
}

interface QGroupPopupProps {
  definition: QGroupDefinition;
  code: string;
  onClose?: () => void;
}

export function QGroupPopup({ definition, code, onClose }: QGroupPopupProps) {
  const { t } = useTranslation();

  // Try to get localized content, fall back to definition
  const question = t(`qGroups.${code}.question`, { defaultValue: definition.question });
  const statement = t(`qGroups.${code}.statement`, { defaultValue: definition.statement });
  const explanation = t(`qGroups.${code}.explanation`, { defaultValue: definition.explanation });
  const examples = t(`qGroups.${code}.examples`, { returnObjects: true, defaultValue: definition.examples }) as string[];

  return (
    <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-3 sm:p-4 text-left">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-base sm:text-lg text-blue-600">
            {code}
          </span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              definition.frequency === 'common'
                ? 'bg-green-100 text-green-700'
                : definition.frequency === 'occasional'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-gray-100 text-gray-700'
            }`}
          >
            {t(`qGroups.${definition.frequency}`)}
          </span>
        </div>
        {/* Close button for mobile */}
        {onClose && (
          <button
            onClick={onClose}
            className="sm:hidden p-1 text-gray-400 hover:text-gray-600 min-h-[44px] min-w-[44px] flex items-center justify-center -m-2"
            aria-label={t('help.close')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Question form */}
      <div className="mb-2">
        <div className="text-xs text-gray-500 uppercase tracking-wide">
          {t('qGroups.asQuestion')}
        </div>
        <div className="text-sm text-gray-800">{question}</div>
      </div>

      {/* Statement form */}
      <div className="mb-3">
        <div className="text-xs text-gray-500 uppercase tracking-wide">
          {t('qGroups.asStatement')}
        </div>
        <div className="text-sm text-gray-800">{statement}</div>
      </div>

      {/* Explanation */}
      <div className="text-sm text-gray-600 bg-gray-50 rounded p-2 mb-2">
        {explanation}
      </div>

      {/* Examples */}
      <div>
        <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
          {t('qGroups.examples')}
        </div>
        <ul className="text-xs text-gray-600 space-y-1">
          {(Array.isArray(examples) ? examples : definition.examples).slice(0, 2).map((ex, i) => (
            <li key={i} className="italic">
              "{ex}"
            </li>
          ))}
        </ul>
      </div>

      {/* Tooltip arrow */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r border-b border-gray-200 transform rotate-45" />
    </div>
  );
}

/**
 * Inline Q-group reference (smaller, inline display)
 */
interface QGroupInlineProps {
  code: string;
}

export function QGroupInline({ code }: QGroupInlineProps) {
  const definition = getQGroup(code);

  if (!definition) {
    return <span className="font-mono">{code}</span>;
  }

  return (
    <QGroupTooltip code={code}>
      <span className="font-mono">{code}</span>
    </QGroupTooltip>
  );
}
