/**
 * Help Topics Data
 *
 * Defines all help topics organized by category.
 * Each topic has translation keys for multilingual support.
 */

import type { HelpTopic, HelpCategory } from '../types';

/**
 * All help categories with metadata
 */
export const HELP_CATEGORIES: Record<HelpCategory, { icon: string; titleKey: string }> = {
  basics: { icon: '📻', titleKey: 'help.categories.basics' },
  modes: { icon: '🎯', titleKey: 'help.categories.modes' },
  'qso-flow': { icon: '🔄', titleKey: 'help.categories.qsoFlow' },
  'q-codes': { icon: '🔢', titleKey: 'help.categories.qCodes' },
  phonetics: { icon: '🔊', titleKey: 'help.categories.phonetics' },
  ui: { icon: '📱', titleKey: 'help.categories.ui' },
  tips: { icon: '💡', titleKey: 'help.categories.tips' },
};

/**
 * All help topics
 */
export const HELP_TOPICS: HelpTopic[] = [
  // === BASICS ===
  {
    id: 'what-is-qso',
    category: 'basics',
    titleKey: 'help.topics.whatIsQso.title',
    contentKey: 'help.topics.whatIsQso.content',
    keywords: ['qso', 'contact', 'conversation', 'radio'],
    relatedTopics: ['qso-structure', 'callsigns'],
  },
  {
    id: 'callsigns',
    category: 'basics',
    titleKey: 'help.topics.callsigns.title',
    contentKey: 'help.topics.callsigns.content',
    keywords: ['callsign', 'call', 'prefix', 'suffix'],
    relatedTopics: ['phonetics-alphabet'],
  },
  {
    id: 'signal-reports',
    category: 'basics',
    titleKey: 'help.topics.signalReports.title',
    contentKey: 'help.topics.signalReports.content',
    keywords: ['signal', 'report', 'rst', '59', 'readability', 'strength'],
    relatedTopics: ['what-is-qso'],
  },
  {
    id: 'qso-structure',
    category: 'basics',
    titleKey: 'help.topics.qsoStructure.title',
    contentKey: 'help.topics.qsoStructure.content',
    keywords: ['structure', 'flow', 'order', 'sequence'],
    relatedTopics: ['cq-calling', 'ending-qso'],
  },

  // === MODES ===
  {
    id: 'watch-mode',
    category: 'modes',
    titleKey: 'help.topics.watchMode.title',
    contentKey: 'help.topics.watchMode.content',
    keywords: ['watch', 'observe', 'learn', 'passive'],
    relevantContexts: [{ mode: 'watch' }],
  },
  {
    id: 'guided-mode',
    category: 'modes',
    titleKey: 'help.topics.guidedMode.title',
    contentKey: 'help.topics.guidedMode.content',
    keywords: ['guided', 'options', 'choose', 'select'],
    relevantContexts: [{ mode: 'guided' }],
  },
  {
    id: 'free-mode',
    category: 'modes',
    titleKey: 'help.topics.freeMode.title',
    contentKey: 'help.topics.freeMode.content',
    keywords: ['free', 'type', 'practice', 'advanced'],
    relevantContexts: [{ mode: 'free' }],
  },
  {
    id: 'pileup-mode',
    category: 'modes',
    titleKey: 'help.topics.pileupMode.title',
    contentKey: 'help.topics.pileupMode.content',
    keywords: ['pileup', 'pile-up', 'multiple', 'dx', 'contest'],
    relevantContexts: [{ view: 'pileup' }],
  },

  // === QSO FLOW ===
  {
    id: 'cq-calling',
    category: 'qso-flow',
    titleKey: 'help.topics.cqCalling.title',
    contentKey: 'help.topics.cqCalling.content',
    keywords: ['cq', 'call', 'start', 'initiate'],
    relevantContexts: [{ qsoPhase: 'cq' }],
    relatedTopics: ['answering-cq'],
  },
  {
    id: 'answering-cq',
    category: 'qso-flow',
    titleKey: 'help.topics.answeringCq.title',
    contentKey: 'help.topics.answeringCq.content',
    keywords: ['answer', 'respond', 'reply'],
    relevantContexts: [{ qsoPhase: 'answer' }],
  },
  {
    id: 'exchange-info',
    category: 'qso-flow',
    titleKey: 'help.topics.exchangeInfo.title',
    contentKey: 'help.topics.exchangeInfo.content',
    keywords: ['exchange', 'information', 'name', 'qth', 'location'],
    relevantContexts: [{ qsoPhase: 'exchange' }],
  },
  {
    id: 'ending-qso',
    category: 'qso-flow',
    titleKey: 'help.topics.endingQso.title',
    contentKey: 'help.topics.endingQso.content',
    keywords: ['end', 'close', '73', 'goodbye', 'finish'],
    relevantContexts: [{ qsoPhase: 'closing' }],
  },
  {
    id: 'turn-taking',
    category: 'qso-flow',
    titleKey: 'help.topics.turnTaking.title',
    contentKey: 'help.topics.turnTaking.content',
    keywords: ['turn', 'over', 'wait', 'listen'],
  },

  // === Q-CODES ===
  {
    id: 'q-codes-intro',
    category: 'q-codes',
    titleKey: 'help.topics.qCodesIntro.title',
    contentKey: 'help.topics.qCodesIntro.content',
    keywords: ['q-code', 'q-group', 'abbreviation'],
    relatedTopics: ['common-q-codes'],
  },
  {
    id: 'common-q-codes',
    category: 'q-codes',
    titleKey: 'help.topics.commonQCodes.title',
    contentKey: 'help.topics.commonQCodes.content',
    keywords: ['qth', 'qsl', 'qrz', 'qrm', 'qsb', 'qrt'],
  },
  {
    id: 'q-codes-questions',
    category: 'q-codes',
    titleKey: 'help.topics.qCodesQuestions.title',
    contentKey: 'help.topics.qCodesQuestions.content',
    keywords: ['question', 'statement', 'meaning'],
  },

  // === PHONETICS ===
  {
    id: 'phonetics-alphabet',
    category: 'phonetics',
    titleKey: 'help.topics.phoneticsAlphabet.title',
    contentKey: 'help.topics.phoneticsAlphabet.content',
    keywords: ['nato', 'alphabet', 'spelling', 'alpha', 'bravo'],
  },
  {
    id: 'phonetics-numbers',
    category: 'phonetics',
    titleKey: 'help.topics.phoneticsNumbers.title',
    contentKey: 'help.topics.phoneticsNumbers.content',
    keywords: ['numbers', 'digits', 'niner', 'zero'],
  },
  {
    id: 'when-phonetics',
    category: 'phonetics',
    titleKey: 'help.topics.whenPhonetics.title',
    contentKey: 'help.topics.whenPhonetics.content',
    keywords: ['when', 'use', 'spell'],
  },

  // === UI ===
  {
    id: 'ui-scenarios',
    category: 'ui',
    titleKey: 'help.topics.uiScenarios.title',
    contentKey: 'help.topics.uiScenarios.content',
    keywords: ['scenario', 'select', 'choose', 'category'],
  },
  {
    id: 'ui-progress',
    category: 'ui',
    titleKey: 'help.topics.uiProgress.title',
    contentKey: 'help.topics.uiProgress.content',
    keywords: ['progress', 'q-code', 'learned', 'glossary'],
  },
  {
    id: 'ui-settings',
    category: 'ui',
    titleKey: 'help.topics.uiSettings.title',
    contentKey: 'help.topics.uiSettings.content',
    keywords: ['settings', 'callsign', 'name', 'language'],
  },

  // === TIPS ===
  {
    id: 'tips-beginners',
    category: 'tips',
    titleKey: 'help.topics.tipsBeginners.title',
    contentKey: 'help.topics.tipsBeginners.content',
    keywords: ['beginner', 'start', 'new', 'first'],
  },
  {
    id: 'tips-practice',
    category: 'tips',
    titleKey: 'help.topics.tipsPractice.title',
    contentKey: 'help.topics.tipsPractice.content',
    keywords: ['practice', 'improve', 'learn', 'better'],
  },
  {
    id: 'tips-etiquette',
    category: 'tips',
    titleKey: 'help.topics.tipsEtiquette.title',
    contentKey: 'help.topics.tipsEtiquette.content',
    keywords: ['etiquette', 'polite', 'rules', 'manners'],
  },
  {
    id: 'tips-pota-sota',
    category: 'tips',
    titleKey: 'help.topics.tipsPotaSota.title',
    contentKey: 'help.topics.tipsPotaSota.content',
    keywords: ['pota', 'sota', 'parks', 'summits', 'activation'],
    relevantContexts: [
      { scenarioCategory: 'pota' },
      { scenarioCategory: 'sota' },
    ],
  },
];

/**
 * Get topics by category
 */
export function getTopicsByCategory(category: HelpCategory): HelpTopic[] {
  return HELP_TOPICS.filter((topic) => topic.category === category);
}

/**
 * Get topic by ID
 */
export function getTopicById(id: string): HelpTopic | undefined {
  return HELP_TOPICS.find((topic) => topic.id === id);
}

/**
 * Search topics by query
 */
export function searchTopics(query: string): HelpTopic[] {
  const lowerQuery = query.toLowerCase();
  return HELP_TOPICS.filter((topic) =>
    topic.keywords.some((keyword) => keyword.toLowerCase().includes(lowerQuery))
  );
}

/**
 * Get contextual topics based on current state
 */
export function getContextualTopics(context: {
  view?: string;
  mode?: string;
  scenarioCategory?: string;
  qsoPhase?: string;
}): HelpTopic[] {
  return HELP_TOPICS.filter((topic) => {
    if (!topic.relevantContexts) return false;
    return topic.relevantContexts.some((ctx) => {
      if (ctx.view && ctx.view === context.view) return true;
      if (ctx.mode && ctx.mode === context.mode) return true;
      if (ctx.scenarioCategory && ctx.scenarioCategory === context.scenarioCategory) return true;
      if (ctx.qsoPhase && ctx.qsoPhase === context.qsoPhase) return true;
      return false;
    });
  });
}
