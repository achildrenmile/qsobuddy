/**
 * Tutorial Data
 *
 * Defines all tutorial modules and steps for the onboarding experience.
 * Each module covers a specific topic related to amateur radio QSOs.
 */

import type { TutorialStep, TutorialModule } from '../types';

/**
 * All tutorial modules in order
 */
export const TUTORIAL_MODULES: TutorialModule[] = [
  'welcome',
  'qso-basics',
  'callsigns',
  'cq-calling',
  'turn-taking',
  'q-codes',
  'phonetics',
  'closing',
  'app-overview',
];

/**
 * Tutorial steps organized by module
 */
export const TUTORIAL_STEPS: TutorialStep[] = [
  // === WELCOME MODULE ===
  {
    id: 'welcome-1',
    module: 'welcome',
    titleKey: 'tutorial.welcome.title',
    contentKey: 'tutorial.welcome.content1',
    position: 'center',
  },
  {
    id: 'welcome-2',
    module: 'welcome',
    titleKey: 'tutorial.welcome.title',
    contentKey: 'tutorial.welcome.content2',
    position: 'center',
  },

  // === QSO BASICS MODULE ===
  {
    id: 'qso-basics-1',
    module: 'qso-basics',
    titleKey: 'tutorial.qsoBasics.title',
    contentKey: 'tutorial.qsoBasics.content1',
    position: 'center',
  },
  {
    id: 'qso-basics-2',
    module: 'qso-basics',
    titleKey: 'tutorial.qsoBasics.title',
    contentKey: 'tutorial.qsoBasics.content2',
    position: 'center',
    hasExample: true,
    exampleKey: 'tutorial.qsoBasics.example',
  },

  // === CALLSIGNS MODULE ===
  {
    id: 'callsigns-1',
    module: 'callsigns',
    titleKey: 'tutorial.callsigns.title',
    contentKey: 'tutorial.callsigns.content1',
    position: 'center',
  },
  {
    id: 'callsigns-2',
    module: 'callsigns',
    titleKey: 'tutorial.callsigns.title',
    contentKey: 'tutorial.callsigns.content2',
    hasExample: true,
    exampleKey: 'tutorial.callsigns.example',
    position: 'center',
  },
  {
    id: 'callsigns-3',
    module: 'callsigns',
    titleKey: 'tutorial.callsigns.title',
    contentKey: 'tutorial.callsigns.content3',
    highlightSelector: '[data-tutorial="callsign-input"]',
    position: 'bottom',
    action: 'observe',
  },

  // === CQ CALLING MODULE ===
  {
    id: 'cq-calling-1',
    module: 'cq-calling',
    titleKey: 'tutorial.cqCalling.title',
    contentKey: 'tutorial.cqCalling.content1',
    position: 'center',
  },
  {
    id: 'cq-calling-2',
    module: 'cq-calling',
    titleKey: 'tutorial.cqCalling.title',
    contentKey: 'tutorial.cqCalling.content2',
    hasExample: true,
    exampleKey: 'tutorial.cqCalling.example',
    position: 'center',
  },
  {
    id: 'cq-calling-3',
    module: 'cq-calling',
    titleKey: 'tutorial.cqCalling.title',
    contentKey: 'tutorial.cqCalling.content3',
    position: 'center',
  },

  // === TURN-TAKING MODULE ===
  {
    id: 'turn-taking-1',
    module: 'turn-taking',
    titleKey: 'tutorial.turnTaking.title',
    contentKey: 'tutorial.turnTaking.content1',
    position: 'center',
  },
  {
    id: 'turn-taking-2',
    module: 'turn-taking',
    titleKey: 'tutorial.turnTaking.title',
    contentKey: 'tutorial.turnTaking.content2',
    position: 'center',
  },
  {
    id: 'turn-taking-3',
    module: 'turn-taking',
    titleKey: 'tutorial.turnTaking.title',
    contentKey: 'tutorial.turnTaking.content3',
    hasExample: true,
    exampleKey: 'tutorial.turnTaking.example',
    position: 'center',
  },

  // === Q-CODES MODULE ===
  {
    id: 'q-codes-1',
    module: 'q-codes',
    titleKey: 'tutorial.qCodes.title',
    contentKey: 'tutorial.qCodes.content1',
    position: 'center',
  },
  {
    id: 'q-codes-2',
    module: 'q-codes',
    titleKey: 'tutorial.qCodes.title',
    contentKey: 'tutorial.qCodes.content2',
    hasExample: true,
    exampleKey: 'tutorial.qCodes.example',
    position: 'center',
  },
  {
    id: 'q-codes-3',
    module: 'q-codes',
    titleKey: 'tutorial.qCodes.title',
    contentKey: 'tutorial.qCodes.content3',
    highlightSelector: '[data-tutorial="q-progress"]',
    position: 'bottom',
    action: 'observe',
  },

  // === PHONETICS MODULE ===
  {
    id: 'phonetics-1',
    module: 'phonetics',
    titleKey: 'tutorial.phonetics.title',
    contentKey: 'tutorial.phonetics.content1',
    position: 'center',
  },
  {
    id: 'phonetics-2',
    module: 'phonetics',
    titleKey: 'tutorial.phonetics.title',
    contentKey: 'tutorial.phonetics.content2',
    hasExample: true,
    exampleKey: 'tutorial.phonetics.example',
    position: 'center',
  },

  // === CLOSING MODULE ===
  {
    id: 'closing-1',
    module: 'closing',
    titleKey: 'tutorial.closing.title',
    contentKey: 'tutorial.closing.content1',
    position: 'center',
  },
  {
    id: 'closing-2',
    module: 'closing',
    titleKey: 'tutorial.closing.title',
    contentKey: 'tutorial.closing.content2',
    hasExample: true,
    exampleKey: 'tutorial.closing.example',
    position: 'center',
  },

  // === APP OVERVIEW MODULE ===
  {
    id: 'app-overview-1',
    module: 'app-overview',
    titleKey: 'tutorial.appOverview.title',
    contentKey: 'tutorial.appOverview.content1',
    position: 'center',
  },
  {
    id: 'app-overview-2',
    module: 'app-overview',
    titleKey: 'tutorial.appOverview.title',
    contentKey: 'tutorial.appOverview.content2',
    highlightSelector: '[data-tutorial="scenario-list"]',
    position: 'top',
    action: 'observe',
  },
  {
    id: 'app-overview-3',
    module: 'app-overview',
    titleKey: 'tutorial.appOverview.title',
    contentKey: 'tutorial.appOverview.content3',
    highlightSelector: '[data-tutorial="mode-selector"]',
    position: 'top',
    action: 'observe',
  },
  {
    id: 'app-overview-4',
    module: 'app-overview',
    titleKey: 'tutorial.appOverview.title',
    contentKey: 'tutorial.appOverview.content4',
    highlightSelector: '[data-tutorial="pileup-card"]',
    position: 'top',
    action: 'observe',
  },
  {
    id: 'app-overview-5',
    module: 'app-overview',
    titleKey: 'tutorial.appOverview.complete',
    contentKey: 'tutorial.appOverview.content5',
    position: 'center',
  },
];

/**
 * Get steps for a specific module
 */
export function getStepsForModule(module: TutorialModule): TutorialStep[] {
  return TUTORIAL_STEPS.filter((step) => step.module === module);
}

/**
 * Get total number of steps
 */
export function getTotalSteps(): number {
  return TUTORIAL_STEPS.length;
}

/**
 * Get step by index
 */
export function getStepByIndex(index: number): TutorialStep | undefined {
  return TUTORIAL_STEPS[index];
}

/**
 * Get module display info
 */
export function getModuleInfo(module: TutorialModule): { icon: string; colorClass: string } {
  const moduleInfo: Record<TutorialModule, { icon: string; colorClass: string }> = {
    'welcome': { icon: '👋', colorClass: 'bg-blue-500' },
    'qso-basics': { icon: '📻', colorClass: 'bg-green-500' },
    'callsigns': { icon: '🔤', colorClass: 'bg-purple-500' },
    'cq-calling': { icon: '📢', colorClass: 'bg-orange-500' },
    'turn-taking': { icon: '🔄', colorClass: 'bg-teal-500' },
    'q-codes': { icon: '🔢', colorClass: 'bg-indigo-500' },
    'phonetics': { icon: '🔊', colorClass: 'bg-pink-500' },
    'closing': { icon: '👋', colorClass: 'bg-amber-500' },
    'app-overview': { icon: '📱', colorClass: 'bg-cyan-500' },
  };
  return moduleInfo[module];
}
