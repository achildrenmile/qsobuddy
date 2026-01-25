/**
 * Scenario Engine
 *
 * State machine that drives QSO scenarios.
 * Handles:
 * - Loading and initializing scenarios
 * - Step progression
 * - User input processing
 * - Mode-specific behavior (watch/guided)
 */

import i18n from '../i18n';
import type {
  Scenario,
  ScenarioStep,
  ScenarioState,
  CompletedStep,
  Mode,
  ScenarioFeedback,
} from '../types';

/**
 * Default state for new sessions
 */
/**
 * Load audio enabled state from localStorage
 */
function loadAudioEnabled(): boolean {
  try {
    return localStorage.getItem('qsobuddy_audio_enabled') === 'true';
  } catch {
    return false;
  }
}

/**
 * Load user gender from localStorage
 */
function loadUserGender(): 'male' | 'female' {
  try {
    const stored = localStorage.getItem('qsobuddy_user_gender');
    return stored === 'female' ? 'female' : 'male';
  } catch {
    return 'male';
  }
}

export function createInitialState(): ScenarioState {
  return {
    scenario: null,
    mode: 'watch',
    currentStepId: null,
    completedSteps: [],
    isPlaying: false,
    awaitingInput: false,
    hintIndex: 0,
    userCallsign: 'OE8KTN', // Default callsign
    userName: 'Max', // Default name
    userGender: loadUserGender(),
    learnedQGroups: [],
    isComplete: false,
    feedback: undefined,
    // Audio state
    audioEnabled: loadAudioEnabled(),
    isAudioPlaying: false,
  };
}

/**
 * Load a scenario and prepare for playback
 */
export function loadScenario(
  state: ScenarioState,
  scenario: Scenario
): ScenarioState {
  // Check if the first step is a user step
  const firstStep = scenario.steps.find((s) => s.id === scenario.startStep);
  const awaitingInput = state.mode !== 'watch' && firstStep?.speaker === 'user';

  return {
    ...state,
    scenario,
    currentStepId: scenario.startStep,
    completedSteps: [],
    isPlaying: false,
    awaitingInput,
    hintIndex: 0,
    isComplete: false,
    feedback: undefined,
  };
}

/**
 * Get the current step from state
 */
export function getCurrentStep(state: ScenarioState): ScenarioStep | null {
  if (!state.scenario || !state.currentStepId) return null;
  return state.scenario.steps.find((s) => s.id === state.currentStepId) || null;
}

/**
 * Get a step by ID
 */
export function getStepById(
  state: ScenarioState,
  stepId: string
): ScenarioStep | null {
  if (!state.scenario) return null;
  return state.scenario.steps.find((s) => s.id === stepId) || null;
}

/**
 * Replace placeholders in text with actual values
 */
export function interpolateText(
  text: string,
  state: ScenarioState
): string {
  const { userCallsign, userName, scenario } = state;

  // Import phonetics function
  const toPhonetic = (text: string): string => {
    const NATO: Record<string, string> = {
      A: 'Alpha', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo',
      F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliet',
      K: 'Kilo', L: 'Lima', M: 'Mike', N: 'November', O: 'Oscar',
      P: 'Papa', Q: 'Quebec', R: 'Romeo', S: 'Sierra', T: 'Tango',
      U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray', Y: 'Yankee',
      Z: 'Zulu', '0': 'Zero', '1': 'One', '2': 'Two', '3': 'Three',
      '4': 'Four', '5': 'Five', '6': 'Six', '7': 'Seven', '8': 'Eight',
      '9': 'Nine',
    };
    return text
      .toUpperCase()
      .split('')
      .map((c) => NATO[c] || c)
      .join(' ');
  };

  let result = text;

  // User-specific replacements
  result = result.replace(/\[CALLSIGN\]/g, userCallsign);
  result = result.replace(/\[CALLSIGN_PHONETIC\]/g, toPhonetic(userCallsign));
  result = result.replace(/\[NAME\]/g, userName);
  result = result.replace(/\[QTH\]/g, 'Klagenfurt, Kärnten'); // Default QTH
  result = result.replace(/\[STATE\]/g, 'Kärnten'); // Default state

  // Scenario-specific replacements
  if (scenario) {
    result = result.replace(/\[OTHER_CALL\]/g, scenario.otherCallsign);
    result = result.replace(/\[OTHER_NAME\]/g, scenario.otherName || 'OM');
    result = result.replace(/\[OTHER_QTH\]/g, scenario.otherQth || '');
    result = result.replace(/\[REFERENCE\]/g, scenario.reference || '');
  }

  return result;
}

/**
 * Advance to the next step (for watch mode or after input)
 */
export function advanceStep(
  state: ScenarioState,
  userInput?: string,
  wasCorrect?: boolean
): ScenarioState {
  const currentStep = getCurrentStep(state);
  if (!currentStep) return state;

  // Add current step to completed steps
  const completedStep: CompletedStep = {
    step: currentStep,
    userInput,
    timestamp: Date.now(),
    wasCorrect,
  };

  const newCompletedSteps = [...state.completedSteps, completedStep];

  // Track Q-groups from this step
  const newLearnedQGroups = [...state.learnedQGroups];
  if (currentStep.qGroups) {
    currentStep.qGroups.forEach((qg) => {
      if (!newLearnedQGroups.includes(qg)) {
        newLearnedQGroups.push(qg);
      }
    });
  }

  // Determine next step
  const nextStepId = currentStep.nextStep;

  // Check if scenario is complete
  if (!nextStepId) {
    return {
      ...state,
      completedSteps: newCompletedSteps,
      currentStepId: null,
      isComplete: true,
      isPlaying: false,
      awaitingInput: false,
      learnedQGroups: newLearnedQGroups,
      feedback: calculateFeedback(newCompletedSteps, state.scenario!),
    };
  }

  // Move to next step
  const nextStep = getStepById(state, nextStepId);
  const awaitingInput =
    state.mode !== 'watch' && nextStep?.speaker === 'user';

  return {
    ...state,
    completedSteps: newCompletedSteps,
    currentStepId: nextStepId,
    awaitingInput,
    hintIndex: 0,
    learnedQGroups: newLearnedQGroups,
  };
}

/**
 * Process user response in guided mode
 */
export function processGuidedResponse(
  state: ScenarioState,
  optionId: string
): { state: ScenarioState; feedback: string; isCorrect: boolean } {
  const t = i18n.t.bind(i18n);
  const currentStep = getCurrentStep(state);
  if (!currentStep || !currentStep.options) {
    return { state, feedback: t('errors.noOptionsAvailable'), isCorrect: false };
  }

  const option = currentStep.options.find((o) => o.id === optionId);
  if (!option) {
    return { state, feedback: t('errors.invalidOption'), isCorrect: false };
  }

  const interpolatedText = interpolateText(option.text, state);

  // Advance state
  const newState = advanceStep(
    { ...state, currentStepId: state.currentStepId },
    interpolatedText,
    option.isCorrect
  );

  // Override next step if option specified one
  if (option.nextStep) {
    return {
      state: { ...newState, currentStepId: option.nextStep },
      feedback: option.feedback,
      isCorrect: option.isCorrect,
    };
  }

  return {
    state: newState,
    feedback: option.feedback,
    isCorrect: option.isCorrect,
  };
}

/**
 * Show next hint for current step
 */
export function showNextHint(state: ScenarioState): ScenarioState {
  const currentStep = getCurrentStep(state);
  if (!currentStep || !currentStep.hints) return state;

  const maxHints = currentStep.hints.length;
  const nextIndex = Math.min(state.hintIndex + 1, maxHints);

  return {
    ...state,
    hintIndex: nextIndex,
  };
}

/**
 * Get visible hints based on current hint index
 */
export function getVisibleHints(state: ScenarioState): string[] {
  const currentStep = getCurrentStep(state);
  if (!currentStep || !currentStep.hints) return [];

  return currentStep.hints.slice(0, state.hintIndex);
}

/**
 * Toggle play/pause in watch mode
 */
export function togglePlayback(state: ScenarioState): ScenarioState {
  return {
    ...state,
    isPlaying: !state.isPlaying,
  };
}

/**
 * Set the mode
 */
export function setMode(state: ScenarioState, mode: Mode): ScenarioState {
  return {
    ...state,
    mode,
    // If switching to watch mode, don't await input
    awaitingInput: mode === 'watch' ? false : state.awaitingInput,
  };
}

/**
 * Update user settings
 */
export function updateUserSettings(
  state: ScenarioState,
  settings: { callsign?: string; name?: string; gender?: 'male' | 'female' }
): ScenarioState {
  // Persist gender to localStorage
  if (settings.gender !== undefined) {
    try {
      localStorage.setItem('qsobuddy_user_gender', settings.gender);
    } catch {
      // localStorage not available
    }
  }

  return {
    ...state,
    // Use explicit undefined check to allow empty strings
    userCallsign: settings.callsign !== undefined ? settings.callsign : state.userCallsign,
    userName: settings.name !== undefined ? settings.name : state.userName,
    userGender: settings.gender !== undefined ? settings.gender : state.userGender,
  };
}

/**
 * Reset scenario to beginning
 */
export function resetScenario(state: ScenarioState): ScenarioState {
  if (!state.scenario) return state;

  // Check if the first step is a user step
  const firstStep = state.scenario.steps.find((s) => s.id === state.scenario!.startStep);
  const awaitingInput = state.mode !== 'watch' && firstStep?.speaker === 'user';

  return {
    ...state,
    currentStepId: state.scenario.startStep,
    completedSteps: [],
    isPlaying: false,
    awaitingInput,
    hintIndex: 0,
    isComplete: false,
    feedback: undefined,
    isAudioPlaying: false,
  };
}

/**
 * Set audio enabled state
 */
export function setAudioEnabled(state: ScenarioState, enabled: boolean): ScenarioState {
  // Persist to localStorage
  try {
    localStorage.setItem('qsobuddy_audio_enabled', enabled.toString());
  } catch {
    // localStorage not available
  }

  return {
    ...state,
    audioEnabled: enabled,
    // Stop audio if disabled
    isAudioPlaying: enabled ? state.isAudioPlaying : false,
  };
}

/**
 * Set audio playing state
 */
export function setAudioPlaying(state: ScenarioState, isPlaying: boolean): ScenarioState {
  return {
    ...state,
    isAudioPlaying: isPlaying,
  };
}

/**
 * Calculate feedback for completed scenario
 */
function calculateFeedback(
  completedSteps: CompletedStep[],
  scenario: Scenario
): ScenarioFeedback {
  const t = i18n.t.bind(i18n);
  const userSteps = completedSteps.filter((s) => s.step.speaker === 'user');
  const correctResponses = userSteps.filter((s) => s.wasCorrect !== false).length;
  const totalResponses = userSteps.length;
  const score = totalResponses > 0 ? Math.round((correctResponses / totalResponses) * 100) : 100;

  // Collect Q-groups used
  const qGroupsUsed: string[] = [];
  completedSteps.forEach((s) => {
    if (s.step.qGroups) {
      s.step.qGroups.forEach((qg) => {
        if (!qGroupsUsed.includes(qg)) {
          qGroupsUsed.push(qg);
        }
      });
    }
  });

  // Generate suggestions based on performance
  const suggestions: string[] = [];
  if (score < 70) {
    suggestions.push(t('feedback.tryGuidedMode'));
  }
  if (score >= 70 && score < 90) {
    suggestions.push(t('feedback.reviewHints'));
  }
  if (scenario.qGroupsCovered.length > qGroupsUsed.length) {
    suggestions.push(t('feedback.qGroupsProgress', {
      learned: qGroupsUsed.length,
      total: scenario.qGroupsCovered.length,
    }));
  }

  // Generate message
  let message = '';
  if (score >= 90) {
    message = t('feedback.excellent');
  } else if (score >= 70) {
    message = t('feedback.good');
  } else if (score >= 50) {
    message = t('feedback.okay');
  } else {
    message = t('feedback.needsPractice');
  }

  return {
    score,
    correctResponses,
    totalResponses,
    qGroupsUsed,
    suggestions,
    message,
  };
}
