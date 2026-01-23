/**
 * useScenario Hook
 *
 * Main hook for managing scenario state.
 * Provides all actions and state needed for the UI.
 * Includes rate limiting and state protection.
 */

import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type {
  ScenarioState,
  Scenario,
  Mode,
  ScenarioStep,
} from '../types';
import {
  createInitialState,
  loadScenario,
  getCurrentStep,
  advanceStep,
  processGuidedResponse,
  processFreeResponse,
  showNextHint,
  getVisibleHints,
  togglePlayback,
  setMode,
  updateUserSettings,
  resetScenario,
  interpolateText,
} from '../engine/ScenarioEngine';
import { translateScenarioStep } from '../utils/scenarioTranslations';
import { createRateLimiter, RATE_LIMITS } from '../utils/rateLimit';
import { validateFreeResponse } from '../utils/validation';

export interface UseScenarioReturn {
  // State
  state: ScenarioState;
  currentStep: ScenarioStep | null;
  visibleHints: string[];

  // Actions
  loadScenario: (scenario: Scenario) => void;
  advance: () => void;
  submitGuidedResponse: (optionId: string) => { feedback: string; isCorrect: boolean };
  submitFreeResponse: (input: string) => {
    errors: string[];
    warnings: string[];
    suggestions: string[];
    isValid: boolean;
  };
  requestHint: () => void;
  togglePlay: () => void;
  setMode: (mode: Mode) => void;
  updateSettings: (settings: { callsign?: string; name?: string }) => void;
  reset: () => void;

  // Utilities
  interpolate: (text: string) => string;
}

export function useScenario(): UseScenarioReturn {
  const [state, setState] = useState<ScenarioState>(createInitialState);
  // Use translation hook to trigger re-render on language change
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  // Timer ref for auto-advance in watch mode
  const timerRef = useRef<number | null>(null);

  // Rate limiters for different actions
  const submissionLimiter = useRef(createRateLimiter(RATE_LIMITS.submission));
  const hintLimiter = useRef(createRateLimiter(RATE_LIMITS.hint));
  const restartLimiter = useRef(createRateLimiter(RATE_LIMITS.restart));

  // Clear timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Auto-advance in watch mode
  useEffect(() => {
    if (state.mode !== 'watch' || !state.isPlaying || state.isComplete) {
      return;
    }

    const currentStep = getCurrentStep(state);
    if (!currentStep) return;

    const delay = currentStep.delay || 2500;

    timerRef.current = window.setTimeout(() => {
      setState((prev) => advanceStep(prev));
    }, delay);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [state.mode, state.isPlaying, state.currentStepId, state.isComplete]);

  // Handle load scenario
  const handleLoadScenario = useCallback((scenario: Scenario) => {
    setState((prev) => loadScenario(prev, scenario));
  }, []);

  // Handle advance (manual)
  const handleAdvance = useCallback(() => {
    setState((prev) => {
      const currentStep = getCurrentStep(prev);
      // In guided/free mode, don't advance user steps without input
      if (prev.mode !== 'watch' && currentStep?.speaker === 'user') {
        return prev;
      }
      return advanceStep(prev);
    });
  }, []);

  // Handle guided response (with rate limiting and state guards)
  const handleGuidedResponse = useCallback((optionId: string) => {
    // Rate limit check
    if (!submissionLimiter.current.checkAndRecord()) {
      return { feedback: 'Rate limited - please slow down', isCorrect: false };
    }

    let feedback = '';
    let isCorrect = false;

    setState((prev) => {
      // State guard: only allow in guided mode with active scenario
      if (prev.mode !== 'guided' || !prev.scenario || prev.isComplete) {
        feedback = 'Invalid state for guided response';
        return prev;
      }

      // State guard: must have a current user step
      const currentStep = getCurrentStep(prev);
      if (!currentStep || currentStep.speaker !== 'user') {
        feedback = 'Not your turn to respond';
        return prev;
      }

      const result = processGuidedResponse(prev, optionId);
      feedback = result.feedback;
      isCorrect = result.isCorrect;
      return result.state;
    });

    return { feedback, isCorrect };
  }, []);

  // Handle free response (with rate limiting, validation, and state guards)
  const handleFreeResponse = useCallback((input: string) => {
    // Rate limit check
    if (!submissionLimiter.current.checkAndRecord()) {
      return {
        errors: ['Rate limited - please slow down'],
        warnings: [],
        suggestions: [],
        isValid: false,
      };
    }

    // Input validation
    const validation = validateFreeResponse(input);
    if (!validation.isValid) {
      return {
        errors: validation.error ? [validation.error] : ['Invalid input'],
        warnings: [],
        suggestions: [],
        isValid: false,
      };
    }

    let result = {
      errors: [] as string[],
      warnings: [] as string[],
      suggestions: [] as string[],
      isValid: false,
    };

    setState((prev) => {
      // State guard: only allow in free mode with active scenario
      if (prev.mode !== 'free' || !prev.scenario || prev.isComplete) {
        result.errors = ['Invalid state for free response'];
        return prev;
      }

      // State guard: must have a current user step
      const currentStep = getCurrentStep(prev);
      if (!currentStep || currentStep.speaker !== 'user') {
        result.errors = ['Not your turn to respond'];
        return prev;
      }

      const processed = processFreeResponse(prev, validation.sanitized);
      result = {
        errors: processed.errors,
        warnings: processed.warnings,
        suggestions: processed.suggestions,
        isValid: processed.isValid,
      };
      return processed.state;
    });

    return result;
  }, []);

  // Handle hint request (with rate limiting and state guards)
  const handleRequestHint = useCallback(() => {
    // Rate limit check
    if (!hintLimiter.current.checkAndRecord()) {
      return;
    }

    setState((prev) => {
      // State guard: only allow with active scenario that's not complete
      if (!prev.scenario || prev.isComplete) {
        return prev;
      }

      // State guard: must have a current step with hints
      const currentStep = getCurrentStep(prev);
      if (!currentStep || !currentStep.hints || currentStep.hints.length === 0) {
        return prev;
      }

      return showNextHint(prev);
    });
  }, []);

  // Handle play toggle
  const handleTogglePlay = useCallback(() => {
    setState((prev) => togglePlayback(prev));
  }, []);

  // Handle mode change
  const handleSetMode = useCallback((mode: Mode) => {
    setState((prev) => setMode(prev, mode));
  }, []);

  // Handle settings update
  const handleUpdateSettings = useCallback(
    (settings: { callsign?: string; name?: string }) => {
      setState((prev) => updateUserSettings(prev, settings));
    },
    []
  );

  // Handle reset (with rate limiting)
  const handleReset = useCallback(() => {
    // Rate limit check
    if (!restartLimiter.current.checkAndRecord()) {
      return;
    }

    setState((prev) => {
      // State guard: only allow with loaded scenario
      if (!prev.scenario) {
        return prev;
      }
      return resetScenario(prev);
    });
  }, []);

  // Interpolate text helper
  const interpolate = useCallback(
    (text: string) => interpolateText(text, state),
    [state]
  );

  // Get translated current step (re-translate when language changes)
  const currentStep = useMemo(() => {
    const step = getCurrentStep(state);
    if (!step || !state.scenario) return step;
    return translateScenarioStep(state.scenario.id, step);
  }, [state, currentLanguage]);

  // Get translated visible hints (re-translate when language changes)
  const visibleHints = useMemo(() => {
    const step = getCurrentStep(state);
    if (!step || !state.scenario) return getVisibleHints(state);
    const translatedStep = translateScenarioStep(state.scenario.id, step);
    return (translatedStep.hints || []).slice(0, state.hintIndex);
  }, [state, currentLanguage]);

  return {
    state,
    currentStep,
    visibleHints,

    loadScenario: handleLoadScenario,
    advance: handleAdvance,
    submitGuidedResponse: handleGuidedResponse,
    submitFreeResponse: handleFreeResponse,
    requestHint: handleRequestHint,
    togglePlay: handleTogglePlay,
    setMode: handleSetMode,
    updateSettings: handleUpdateSettings,
    reset: handleReset,

    interpolate,
  };
}
