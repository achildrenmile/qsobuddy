/**
 * useTutorial Hook
 *
 * Manages tutorial state, progress, and navigation.
 * Persists completion status to localStorage.
 */

import { useState, useCallback, useEffect } from 'react';
import type { TutorialState, TutorialProgress, TutorialModule } from '../types';
import { TUTORIAL_STEPS, TUTORIAL_MODULES } from '../data/tutorial';

const STORAGE_KEY = 'qsobuddy-tutorial-progress';

/**
 * Load tutorial progress from localStorage
 */
function loadProgress(): TutorialProgress | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load tutorial progress:', e);
  }
  return null;
}

/**
 * Save tutorial progress to localStorage
 */
function saveProgress(progress: TutorialProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save tutorial progress:', e);
  }
}

/**
 * Tutorial hook return type
 */
export interface UseTutorialReturn {
  /** Current tutorial state */
  state: TutorialState;

  /** Current step data */
  currentStep: typeof TUTORIAL_STEPS[number] | null;

  /** Current module */
  currentModule: TutorialModule | null;

  /** Total number of steps */
  totalSteps: number;

  /** Current step number (1-indexed for display) */
  currentStepNumber: number;

  /** Progress percentage */
  progressPercent: number;

  /** Start the tutorial */
  start: () => void;

  /** Go to next step */
  next: () => void;

  /** Go to previous step */
  previous: () => void;

  /** Skip the tutorial */
  skip: () => void;

  /** Reset and restart tutorial */
  restart: () => void;

  /** Check if this is the user's first visit */
  isFirstVisit: boolean;

  /** Check if tutorial should auto-start */
  shouldAutoStart: boolean;
}

export function useTutorial(): UseTutorialReturn {
  const [state, setState] = useState<TutorialState>(() => {
    const progress = loadProgress();
    return {
      isActive: false,
      hasCompleted: progress?.completed ?? false,
      currentModuleIndex: 0,
      currentStepIndex: 0,
      hasSkipped: progress?.skipped ?? false,
    };
  });

  // Determine if first visit (no progress stored)
  const [isFirstVisit] = useState(() => loadProgress() === null);

  // Calculate current step globally
  const globalStepIndex = state.currentStepIndex;
  const currentStep = TUTORIAL_STEPS[globalStepIndex] ?? null;
  const currentModule = currentStep?.module ?? null;

  // Calculate progress
  const totalSteps = TUTORIAL_STEPS.length;
  const currentStepNumber = globalStepIndex + 1;
  const progressPercent = Math.round((currentStepNumber / totalSteps) * 100);

  // Should auto-start on first visit
  const shouldAutoStart = isFirstVisit && !state.hasCompleted && !state.hasSkipped;

  // Auto-start tutorial on first visit
  useEffect(() => {
    if (shouldAutoStart && !state.isActive) {
      // Small delay to let the page render first
      const timer = setTimeout(() => {
        setState((prev) => ({ ...prev, isActive: true }));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [shouldAutoStart, state.isActive]);

  // Start tutorial
  const start = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isActive: true,
      currentStepIndex: 0,
    }));
  }, []);

  // Go to next step
  const next = useCallback(() => {
    setState((prev) => {
      const nextIndex = prev.currentStepIndex + 1;

      // Check if we've completed all steps
      if (nextIndex >= TUTORIAL_STEPS.length) {
        const progress: TutorialProgress = {
          completed: true,
          skipped: false,
          timestamp: Date.now(),
          viewedModules: [...TUTORIAL_MODULES],
        };
        saveProgress(progress);

        return {
          ...prev,
          isActive: false,
          hasCompleted: true,
          currentStepIndex: 0,
        };
      }

      return {
        ...prev,
        currentStepIndex: nextIndex,
      };
    });
  }, []);

  // Go to previous step
  const previous = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStepIndex: Math.max(0, prev.currentStepIndex - 1),
    }));
  }, []);

  // Skip tutorial
  const skip = useCallback(() => {
    const progress: TutorialProgress = {
      completed: false,
      skipped: true,
      timestamp: Date.now(),
      viewedModules: [],
    };
    saveProgress(progress);

    setState((prev) => ({
      ...prev,
      isActive: false,
      hasSkipped: true,
    }));
  }, []);

  // Restart tutorial
  const restart = useCallback(() => {
    setState({
      isActive: true,
      hasCompleted: false,
      currentModuleIndex: 0,
      currentStepIndex: 0,
      hasSkipped: false,
    });
  }, []);

  return {
    state,
    currentStep,
    currentModule,
    totalSteps,
    currentStepNumber,
    progressPercent,
    start,
    next,
    previous,
    skip,
    restart,
    isFirstVisit,
    shouldAutoStart,
  };
}
