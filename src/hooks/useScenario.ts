/**
 * useScenario Hook
 *
 * Main hook for managing scenario state.
 * Provides all actions and state needed for the UI.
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

  // Handle guided response
  const handleGuidedResponse = useCallback((optionId: string) => {
    let feedback = '';
    let isCorrect = false;

    setState((prev) => {
      const result = processGuidedResponse(prev, optionId);
      feedback = result.feedback;
      isCorrect = result.isCorrect;
      return result.state;
    });

    return { feedback, isCorrect };
  }, []);

  // Handle free response
  const handleFreeResponse = useCallback((input: string) => {
    let result = {
      errors: [] as string[],
      warnings: [] as string[],
      suggestions: [] as string[],
      isValid: false,
    };

    setState((prev) => {
      const processed = processFreeResponse(prev, input);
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

  // Handle hint request
  const handleRequestHint = useCallback(() => {
    setState((prev) => showNextHint(prev));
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

  // Handle reset
  const handleReset = useCallback(() => {
    setState((prev) => resetScenario(prev));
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
