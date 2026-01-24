/**
 * QGroupTooltip Component
 *
 * Displays an explanation popup for Q-groups.
 * Touch-friendly: click to open, click outside to close.
 * Hover works on desktop, click works everywhere.
 * All text is localized.
 *
 * On mobile/tablet: Uses fixed positioning to ensure visibility.
 */

import { useState, useEffect, useRef, useCallback } from 'react';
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
  const [isMobile, setIsMobile] = useState(false);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const definition = getQGroup(code);

  // Detect touch device and screen size
  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close tooltip when clicking outside (for touch devices)
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    // Close on escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  // Prevent body scroll when modal is open on mobile
  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen, isMobile]);

  const handleClose = useCallback(() => setIsOpen(false), []);

  if (!definition) {
    return <>{children}</>;
  }

  return (
    <span className="relative inline-block" ref={tooltipRef}>
      <button
        type="button"
        className="font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 active:text-blue-400 dark:active:text-blue-200 underline decoration-dotted cursor-help min-h-[44px] min-w-[44px] inline-flex items-center justify-center -m-2 p-2"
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
        <>
          {/* Mobile: Full-screen modal overlay */}
          {isMobile ? (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
              <div
                id={`qgroup-tooltip-${code}`}
                role="dialog"
                aria-modal="true"
                className="w-full max-w-sm max-h-[80vh] overflow-auto"
              >
                <QGroupPopup definition={definition} code={code} onClose={handleClose} />
              </div>
            </div>
          ) : (
            /* Desktop: Positioned tooltip */
            <div
              id={`qgroup-tooltip-${code}`}
              role="tooltip"
              className="absolute z-50 bottom-full left-1/2 mb-2 w-[calc(100vw-2rem)] max-w-xs sm:max-w-sm"
              style={{
                transform: 'translateX(-50%)',
                maxWidth: 'min(320px, calc(100vw - 2rem))',
              }}
            >
              <QGroupPopup definition={definition} code={code} onClose={handleClose} />
            </div>
          )}
        </>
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
    <div className="bg-white dark:bg-dark-secondary rounded-lg shadow-xl border border-gray-200 dark:border-dark-border p-3 sm:p-4 text-left relative">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-base sm:text-lg text-blue-600 dark:text-blue-400">
            {code}
          </span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              definition.frequency === 'common'
                ? 'bg-green-500/20 text-green-400'
                : definition.frequency === 'occasional'
                  ? 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400'
                  : 'bg-gray-200 dark:bg-slate-600 text-gray-600 dark:text-slate-300'
            }`}
          >
            {t(`qGroups.${definition.frequency}`)}
          </span>
        </div>
        {/* Close button - always visible */}
        {onClose && (
          <button
            onClick={onClose}
            className="p-1 text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 min-h-[44px] min-w-[44px] flex items-center justify-center -m-2"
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
        <div className="text-xs text-gray-500 dark:text-slate-500 uppercase tracking-wide">
          {t('qGroups.asQuestion')}
        </div>
        <div className="text-sm text-gray-800 dark:text-slate-200">{question}</div>
      </div>

      {/* Statement form */}
      <div className="mb-3">
        <div className="text-xs text-gray-500 dark:text-slate-500 uppercase tracking-wide">
          {t('qGroups.asStatement')}
        </div>
        <div className="text-sm text-gray-800 dark:text-slate-200">{statement}</div>
      </div>

      {/* Explanation */}
      <div className="text-sm text-gray-700 dark:text-slate-300 bg-gray-100 dark:bg-dark-tertiary rounded p-2 mb-2">
        {explanation}
      </div>

      {/* Examples */}
      <div>
        <div className="text-xs text-gray-500 dark:text-slate-500 uppercase tracking-wide mb-1">
          {t('qGroups.examples')}
        </div>
        <ul className="text-xs text-gray-600 dark:text-slate-400 space-y-1">
          {(Array.isArray(examples) ? examples : definition.examples).slice(0, 2).map((ex, i) => (
            <li key={i} className="italic">
              "{ex}"
            </li>
          ))}
        </ul>
      </div>

      {/* Tooltip arrow - only on desktop */}
      <div className="hidden sm:block absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white dark:bg-dark-secondary border-r border-b border-gray-200 dark:border-dark-border transform rotate-45" />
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
