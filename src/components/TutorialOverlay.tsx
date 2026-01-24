/**
 * TutorialOverlay Component
 *
 * Displays the interactive tutorial with coach marks,
 * content panels, and navigation controls.
 */

import { useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { TutorialStep, TutorialModule } from '../types';
import { getModuleInfo, TUTORIAL_MODULES } from '../data/tutorial';

interface TutorialOverlayProps {
  /** Current step data */
  currentStep: TutorialStep;

  /** Current module */
  currentModule: TutorialModule;

  /** Current step number (1-indexed) */
  stepNumber: number;

  /** Total steps */
  totalSteps: number;

  /** Progress percentage */
  progressPercent: number;

  /** Go to next step */
  onNext: () => void;

  /** Go to previous step */
  onPrevious: () => void;

  /** Skip tutorial */
  onSkip: () => void;

  /** Whether this is the first step */
  isFirstStep: boolean;

  /** Whether this is the last step */
  isLastStep: boolean;
}

export function TutorialOverlay({
  currentStep,
  currentModule,
  stepNumber,
  totalSteps,
  progressPercent,
  onNext,
  onPrevious,
  onSkip,
  isFirstStep,
  isLastStep,
}: TutorialOverlayProps) {
  const { t } = useTranslation();
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const moduleInfo = getModuleInfo(currentModule);
  const currentModuleIndex = TUTORIAL_MODULES.indexOf(currentModule);

  // Find and highlight the target element
  useEffect(() => {
    if (currentStep.highlightSelector) {
      const element = document.querySelector(currentStep.highlightSelector);
      if (element) {
        const rect = element.getBoundingClientRect();
        setHighlightRect(rect);

        // Scroll element into view if needed
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        setHighlightRect(null);
      }
    } else {
      setHighlightRect(null);
    }
  }, [currentStep.highlightSelector]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSkip();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        onNext();
      } else if (e.key === 'ArrowLeft' && !isFirstStep) {
        onPrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrevious, onSkip, isFirstStep]);

  // Calculate tooltip position
  const getTooltipPosition = () => {
    if (!highlightRect || currentStep.position === 'center') {
      return {
        position: 'fixed' as const,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      };
    }

    const padding = 16;
    const tooltipHeight = 300; // Approximate
    const tooltipWidth = 400; // Approximate

    switch (currentStep.position) {
      case 'top':
        return {
          position: 'fixed' as const,
          top: `${Math.max(padding, highlightRect.top - tooltipHeight - padding)}px`,
          left: `${Math.max(padding, Math.min(window.innerWidth - tooltipWidth - padding, highlightRect.left + highlightRect.width / 2 - tooltipWidth / 2))}px`,
        };
      case 'bottom':
        return {
          position: 'fixed' as const,
          top: `${Math.min(window.innerHeight - tooltipHeight - padding, highlightRect.bottom + padding)}px`,
          left: `${Math.max(padding, Math.min(window.innerWidth - tooltipWidth - padding, highlightRect.left + highlightRect.width / 2 - tooltipWidth / 2))}px`,
        };
      case 'left':
        return {
          position: 'fixed' as const,
          top: `${highlightRect.top}px`,
          left: `${Math.max(padding, highlightRect.left - tooltipWidth - padding)}px`,
        };
      case 'right':
        return {
          position: 'fixed' as const,
          top: `${highlightRect.top}px`,
          left: `${Math.min(window.innerWidth - tooltipWidth - padding, highlightRect.right + padding)}px`,
        };
      default:
        return {
          position: 'fixed' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        };
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Highlight cutout */}
      {highlightRect && (
        <div
          className="absolute bg-transparent ring-4 ring-blue-400 ring-offset-4 ring-offset-transparent rounded-lg z-10 pointer-events-none animate-pulse"
          style={{
            top: highlightRect.top - 8,
            left: highlightRect.left - 8,
            width: highlightRect.width + 16,
            height: highlightRect.height + 16,
          }}
        />
      )}

      {/* Tutorial content card */}
      <div
        ref={contentRef}
        className="z-20 w-[90vw] max-w-md bg-white dark:bg-dark-secondary rounded-2xl shadow-2xl overflow-hidden"
        style={getTooltipPosition()}
      >
        {/* Module progress indicators */}
        <div className="flex gap-1 p-3 bg-gray-50 dark:bg-dark-tertiary border-b border-gray-100 dark:border-dark-border relative">
          {TUTORIAL_MODULES.map((module, index) => (
            <div
              key={module}
              className={`flex-1 h-1.5 rounded-full transition-all ${
                index < currentModuleIndex
                  ? 'bg-green-500'
                  : index === currentModuleIndex
                    ? 'bg-blue-500'
                    : 'bg-gray-200 dark:bg-slate-600'
              }`}
            />
          ))}
          {/* Close button for mobile */}
          <button
            onClick={onSkip}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-gray-400 dark:text-slate-400 hover:text-gray-600 dark:hover:text-slate-200 active:text-gray-800 dark:active:text-white rounded-full hover:bg-gray-200 dark:hover:bg-slate-600 active:bg-gray-300 dark:active:bg-slate-500 transition-colors"
            aria-label={t('tutorial.skip')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Header */}
        <div className="p-4 pb-2">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full ${moduleInfo.colorClass} flex items-center justify-center text-xl`}
            >
              {moduleInfo.icon}
            </div>
            <div>
              <h3 className="font-bold text-gray-800 dark:text-slate-100">
                {t(currentStep.titleKey)}
              </h3>
              <p className="text-xs text-gray-500 dark:text-slate-400">
                {t('tutorial.stepOf', { current: stepNumber, total: totalSteps })}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 pb-4">
          <p className="text-gray-700 dark:text-slate-300 leading-relaxed">
            {t(currentStep.contentKey)}
          </p>

          {/* Example box */}
          {currentStep.hasExample && currentStep.exampleKey && (
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-100 dark:border-blue-800">
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-1">
                {t('tutorial.example')}
              </div>
              <p className="text-blue-800 dark:text-blue-200 font-mono text-sm">
                {t(currentStep.exampleKey)}
              </p>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-gray-100 dark:bg-dark-tertiary">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Navigation - touch-friendly buttons */}
        <div className="p-3 sm:p-4 bg-gray-50 dark:bg-dark-tertiary flex items-center justify-between gap-2">
          <button
            onClick={onSkip}
            className="text-sm text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 active:text-gray-900 dark:active:text-white transition-colors min-h-[44px] px-3"
          >
            {t('tutorial.skip')}
          </button>

          <div className="flex gap-2">
            {!isFirstStep && (
              <button
                onClick={onPrevious}
                className="px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-slate-300 hover:text-gray-800 dark:hover:text-slate-100 active:text-gray-900 dark:active:text-white transition-colors min-h-[44px]"
              >
                {t('tutorial.previous')}
              </button>
            )}
            <button
              onClick={onNext}
              className="px-5 sm:px-6 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-bold rounded-lg transition-colors min-h-[44px]"
            >
              {isLastStep ? t('tutorial.finish') : t('tutorial.next')}
            </button>
          </div>
        </div>
      </div>

      {/* Keyboard hints - hidden on mobile/touch devices */}
      <div className="hidden sm:flex fixed bottom-4 left-1/2 -translate-x-1/2 gap-4 text-white/60 text-xs z-30">
        <span>
          <kbd className="px-1.5 py-0.5 bg-white/20 rounded">←</kbd>{' '}
          <kbd className="px-1.5 py-0.5 bg-white/20 rounded">→</kbd>{' '}
          {t('tutorial.keyboardNav')}
        </span>
        <span>
          <kbd className="px-1.5 py-0.5 bg-white/20 rounded">Esc</kbd>{' '}
          {t('tutorial.keyboardSkip')}
        </span>
      </div>
    </div>
  );
}
