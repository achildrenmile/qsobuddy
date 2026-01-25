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
  showNextHint,
  getVisibleHints,
  togglePlayback,
  setMode,
  updateUserSettings,
  resetScenario,
  interpolateText,
  setAudioEnabled,
  setAudioPlaying,
} from '../engine/ScenarioEngine';
import { translateScenarioStep } from '../utils/scenarioTranslations';
import { createRateLimiter, RATE_LIMITS } from '../utils/rateLimit';
import { useTTS } from './useTTS';
import type { TTSGender } from '../services/tts';

export interface UseScenarioReturn {
  // State
  state: ScenarioState;
  currentStep: ScenarioStep | null;
  visibleHints: string[];

  // Actions
  loadScenario: (scenario: Scenario) => void;
  advance: () => void;
  submitGuidedResponse: (optionId: string) => { feedback: string; isCorrect: boolean };
  requestHint: () => void;
  togglePlay: () => void;
  setMode: (mode: Mode) => void;
  updateSettings: (settings: { callsign?: string; name?: string; gender?: 'male' | 'female' }) => void;
  reset: () => void;

  // Audio state
  audioEnabled: boolean;
  isAudioSpeaking: boolean;
  audioVoices: SpeechSynthesisVoice[];
  audioVoiceURI: string | null;
  audioVolume: number;
  audioRate: number;

  // Audio actions
  setAudioEnabled: (enabled: boolean) => void;
  setAudioVoice: (voiceURI: string | null) => void;
  setAudioVolume: (volume: number) => void;
  setAudioRate: (rate: number) => void;
  playStepAudio: (text: string, speaker?: 'user' | 'other') => void;
  stopAudio: () => void;
  markUserInteraction: () => void;

  // Utilities
  interpolate: (text: string) => string;
}

export function useScenario(): UseScenarioReturn {
  const [state, setState] = useState<ScenarioState>(createInitialState);
  // Use translation hook to trigger re-render on language change
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  // TTS hook
  const tts = useTTS();

  // Timer ref for auto-advance in watch mode
  const timerRef = useRef<number | null>(null);

  // Track pending audio playback
  const pendingAudioRef = useRef<string | null>(null);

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

  // Sync audio playing state with TTS
  useEffect(() => {
    setState((prev) => setAudioPlaying(prev, tts.isSpeaking));
  }, [tts.isSpeaking]);

  // Track last played step to avoid duplicate plays
  const lastPlayedStepRef = useRef<string | null>(null);

  // Track if audio has started for the current step (to prevent advancing before audio starts)
  const audioStartedForStepRef = useRef<string | null>(null);

  // Auto-play audio when step changes (if audio enabled)
  // - In watch mode: plays for all steps when playing
  // - In guided mode: plays for other station transmissions
  useEffect(() => {
    if (!state.audioEnabled || state.isComplete) {
      return;
    }

    const currentStep = getCurrentStep(state);
    if (!currentStep) return;

    // In watch mode, only play when isPlaying is true
    if (state.mode === 'watch' && !state.isPlaying) {
      return;
    }

    // In guided mode, only auto-play for other station (not user's turn)
    if (state.mode === 'guided' && currentStep.speaker === 'user') {
      return;
    }

    // Create unique key for this playback (step + playing state)
    const playKey = `${currentStep.id}-${state.isPlaying}`;

    // Avoid playing the same step twice (but allow replay when isPlaying changes)
    if (lastPlayedStepRef.current === playKey) {
      return;
    }
    lastPlayedStepRef.current = playKey;

    // Determine language based on current UI language
    const lang = currentLanguage.startsWith('de') ? 'de' : 'en';

    // Get the translated and interpolated text
    const translatedStep = state.scenario
      ? translateScenarioStep(state.scenario.id, currentStep)
      : currentStep;
    const text = interpolateText(translatedStep.text, state);

    // Determine speaker's gender for voice selection
    // Use explicit gender from scenario for 'other' station
    // Use user's configured gender for user
    const speakerGender: TTSGender = currentStep.speaker === 'other'
      ? (state.scenario?.otherGender || 'male')
      : state.userGender;

    // Small delay to ensure UI is ready and previous audio is stopped
    const playTimeout = setTimeout(() => {
      tts.stop(); // Stop any ongoing audio first
      pendingAudioRef.current = currentStep.id;
      audioStartedForStepRef.current = currentStep.id;
      tts.speak(text, lang, speakerGender);
    }, 50);

    return () => clearTimeout(playTimeout);
  }, [state.currentStepId, state.isPlaying, state.audioEnabled, state.isComplete, state.mode, state.scenario, state.userGender, currentLanguage, tts]);

  // Auto-advance in watch mode (waits for audio if enabled)
  useEffect(() => {
    if (state.mode !== 'watch' || !state.isPlaying || state.isComplete) {
      return;
    }

    const currentStep = getCurrentStep(state);
    if (!currentStep) return;

    // If audio is enabled, wait for it to finish
    if (state.audioEnabled) {
      // Still speaking - wait
      if (tts.isSpeaking) {
        return;
      }
      // Audio hasn't started for this step yet - wait
      // (prevents advancing before audio even starts)
      if (audioStartedForStepRef.current !== currentStep.id) {
        return;
      }
    }

    // Base delay
    const baseDelay = currentStep.delay || 2500;

    // If audio is enabled and finished, use shorter delay
    // If audio is disabled, use normal delay
    const delay = state.audioEnabled ? 500 : baseDelay;

    timerRef.current = window.setTimeout(() => {
      setState((prev) => advanceStep(prev));
    }, delay);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [state.mode, state.isPlaying, state.currentStepId, state.isComplete, state.audioEnabled, tts.isSpeaking]);

  // Handle load scenario
  const handleLoadScenario = useCallback((scenario: Scenario) => {
    lastPlayedStepRef.current = null; // Reset audio tracking for new scenario
    audioStartedForStepRef.current = null; // Reset audio started tracking
    tts.stop(); // Stop any ongoing audio
    setState((prev) => loadScenario(prev, scenario));
  }, [tts]);

  // Handle advance (manual)
  const handleAdvance = useCallback(() => {
    setState((prev) => {
      const currentStep = getCurrentStep(prev);
      // In guided mode, don't advance user steps without input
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
    setState((prev) => {
      const newState = togglePlayback(prev);
      // Stop audio when pausing
      if (!newState.isPlaying) {
        tts.stop();
      }
      return newState;
    });
  }, [tts]);

  // Handle mode change
  const handleSetMode = useCallback((mode: Mode) => {
    setState((prev) => setMode(prev, mode));
  }, []);

  // Handle settings update
  const handleUpdateSettings = useCallback(
    (settings: { callsign?: string; name?: string; gender?: 'male' | 'female' }) => {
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

    lastPlayedStepRef.current = null; // Reset audio tracking
    audioStartedForStepRef.current = null; // Reset audio started tracking
    tts.stop(); // Stop any ongoing audio

    setState((prev) => {
      // State guard: only allow with loaded scenario
      if (!prev.scenario) {
        return prev;
      }
      return resetScenario(prev);
    });
  }, [tts]);

  // Interpolate text helper
  const interpolate = useCallback(
    (text: string) => interpolateText(text, state),
    [state]
  );

  // Audio action handlers
  const handleSetAudioEnabled = useCallback((enabled: boolean) => {
    setState((prev) => setAudioEnabled(prev, enabled));
    if (!enabled) {
      tts.stop();
    }
    tts.setAudioEnabled(enabled);
  }, [tts]);

  const handlePlayStepAudio = useCallback((text: string, speaker?: 'user' | 'other') => {
    if (!state.audioEnabled) return;
    const lang = currentLanguage.startsWith('de') ? 'de' : 'en';

    // Determine speaker's gender for voice selection
    // Use explicit gender from scenario for 'other' station
    // Use user's configured gender for user
    const speakerGender: TTSGender = speaker === 'other'
      ? (state.scenario?.otherGender || 'male')
      : state.userGender;

    tts.speak(text, lang, speakerGender);
  }, [state.audioEnabled, state.scenario?.otherGender, state.userGender, currentLanguage, tts]);

  const handleStopAudio = useCallback(() => {
    tts.stop();
  }, [tts]);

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
    requestHint: handleRequestHint,
    togglePlay: handleTogglePlay,
    setMode: handleSetMode,
    updateSettings: handleUpdateSettings,
    reset: handleReset,

    // Audio state
    audioEnabled: state.audioEnabled,
    isAudioSpeaking: tts.isSpeaking,
    audioVoices: tts.voices,
    audioVoiceURI: tts.currentVoiceURI,
    audioVolume: tts.volume,
    audioRate: tts.rate,

    // Audio actions
    setAudioEnabled: handleSetAudioEnabled,
    setAudioVoice: tts.setVoice,
    setAudioVolume: tts.setVolume,
    setAudioRate: tts.setRate,
    playStepAudio: handlePlayStepAudio,
    stopAudio: handleStopAudio,
    markUserInteraction: tts.markUserInteraction,

    interpolate,
  };
}
