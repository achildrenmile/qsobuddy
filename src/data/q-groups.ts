/**
 * Q-Group Definitions
 *
 * Q-groups (Q-codes) are three-letter codes starting with Q,
 * used in amateur radio for efficient communication.
 * Each code can be a question (with ?) or a statement.
 */

import type { QGroupDefinition } from '../types';

export const Q_GROUPS: Record<string, QGroupDefinition> = {
  // Most common Q-codes for beginners
  QTH: {
    code: 'QTH',
    question: 'What is your location?',
    statement: 'My location is...',
    explanation:
      'QTH refers to your location or city. When someone asks "QTH?" they want to know where you are.',
    examples: [
      'My QTH is Denver, Colorado',
      'QTH? (asking: where are you located?)',
    ],
    frequency: 'common',
  },

  QSL: {
    code: 'QSL',
    question: 'Can you acknowledge receipt?',
    statement: 'I acknowledge receipt / I confirm',
    explanation:
      'QSL means "I confirm" or "I acknowledge." Also refers to QSL cards - postcards confirming a contact.',
    examples: [
      'QSL on your signal report',
      'QSL? (asking: did you receive my transmission?)',
      'Please QSL via bureau',
    ],
    frequency: 'common',
  },

  QRZ: {
    code: 'QRZ',
    question: 'Who is calling me?',
    statement: 'You are being called by...',
    explanation:
      'QRZ means "Who is calling?" Used when you hear someone calling but missed their callsign.',
    examples: ['QRZ? (asking: who called me?)', 'QRZ the station calling'],
    frequency: 'common',
  },

  QSO: {
    code: 'QSO',
    question: 'Can you communicate with... directly?',
    statement: 'I can communicate with... directly',
    explanation:
      'QSO refers to a contact or conversation between two stations. "Having a QSO" means having a radio contact.',
    examples: [
      'Thanks for the QSO',
      'This is my first QSO today',
      'Nice QSO, 73!',
    ],
    frequency: 'common',
  },

  QRM: {
    code: 'QRM',
    question: 'Are you being interfered with?',
    statement: 'I am being interfered with',
    explanation:
      'QRM refers to man-made interference from other stations or electrical equipment.',
    examples: [
      "I have some QRM here (there's interference)",
      'QRM on frequency',
    ],
    frequency: 'common',
  },

  QRN: {
    code: 'QRN',
    question: 'Are you troubled by static?',
    statement: 'I am troubled by static',
    explanation:
      'QRN refers to natural interference like static from thunderstorms or atmospheric noise.',
    examples: ['Heavy QRN from nearby storm', 'QRN making copy difficult'],
    frequency: 'common',
  },

  QSB: {
    code: 'QSB',
    question: 'Is my signal fading?',
    statement: 'Your signal is fading',
    explanation:
      'QSB indicates signal fading - the signal strength varying up and down.',
    examples: [
      'You have some QSB (your signal is fading)',
      'Copy is difficult due to QSB',
    ],
    frequency: 'common',
  },

  QRP: {
    code: 'QRP',
    question: 'Shall I decrease power?',
    statement: 'Decrease power / Low power operation',
    explanation:
      'QRP means low power operation, typically 5 watts or less. Many hams enjoy the challenge of QRP.',
    examples: [
      "I'm running QRP, 5 watts",
      'QRP station here',
      'Nice QRP contact!',
    ],
    frequency: 'common',
  },

  QRO: {
    code: 'QRO',
    question: 'Shall I increase power?',
    statement: 'Increase power / High power operation',
    explanation: 'QRO means high power operation, the opposite of QRP.',
    examples: ['Running QRO today, 100 watts', 'Please go QRO if possible'],
    frequency: 'occasional',
  },

  QRV: {
    code: 'QRV',
    question: 'Are you ready?',
    statement: 'I am ready',
    explanation:
      'QRV means ready to receive or ready for communication. Often used to indicate availability.',
    examples: ['QRV? (are you ready?)', 'QRV for the contest'],
    frequency: 'occasional',
  },

  QRT: {
    code: 'QRT',
    question: 'Shall I stop transmitting?',
    statement: 'I am stopping transmission / Going off air',
    explanation:
      'QRT means stopping transmission or going off the air. Used when ending operations.',
    examples: ['Going QRT for dinner', 'QRT, 73!', 'Time to QRT'],
    frequency: 'occasional',
  },

  QSY: {
    code: 'QSY',
    question: 'Shall I change frequency?',
    statement: 'Change to frequency... / I am changing frequency',
    explanation:
      'QSY means to change frequency. Used to move a conversation to a different frequency.',
    examples: ['QSY to 14.250', "Let's QSY up 5", 'QSY? (shall we move?)'],
    frequency: 'common',
  },

  QRX: {
    code: 'QRX',
    question: 'When will you call again?',
    statement: 'I will call you again at... / Stand by',
    explanation:
      'QRX means "stand by" or "wait." Used to ask someone to wait or indicate you need a moment.',
    examples: ['QRX one minute', 'QRX while I check', 'QRX please'],
    frequency: 'occasional',
  },

  QRS: {
    code: 'QRS',
    question: 'Shall I send more slowly?',
    statement: 'Send more slowly',
    explanation: 'QRS is a request to send more slowly, often used in CW (Morse code).',
    examples: ['QRS please (please slow down)', 'QRS for copy'],
    frequency: 'occasional',
  },

  QRQ: {
    code: 'QRQ',
    question: 'Shall I send faster?',
    statement: 'Send faster',
    explanation: 'QRQ is a request to send faster, the opposite of QRS.',
    examples: ['QRQ OK (you can send faster)', 'QRQ to 25 WPM'],
    frequency: 'occasional',
  },

  // POTA/SOTA specific
  QRU: {
    code: 'QRU',
    question: 'Have you anything for me?',
    statement: 'I have nothing for you',
    explanation:
      'QRU means "I have nothing for you." Often used at the end of a contact or to indicate no traffic.',
    examples: ['QRU, 73', 'QRU? (do you have anything else?)'],
    frequency: 'occasional',
  },
};

/**
 * Get Q-group definition by code
 */
export function getQGroup(code: string): QGroupDefinition | undefined {
  return Q_GROUPS[code.toUpperCase()];
}

/**
 * Get all Q-groups sorted by frequency
 */
export function getAllQGroups(): QGroupDefinition[] {
  return Object.values(Q_GROUPS).sort((a, b) => {
    const freqOrder = { common: 0, occasional: 1, rare: 2 };
    return freqOrder[a.frequency] - freqOrder[b.frequency];
  });
}

/**
 * Find Q-groups in a text string
 * Returns array of Q-codes found
 */
export function findQGroupsInText(text: string): string[] {
  const qGroupPattern = /\bQ[A-Z]{2}\b/g;
  const matches = text.match(qGroupPattern) || [];
  return [...new Set(matches)].filter((code) => code in Q_GROUPS);
}
