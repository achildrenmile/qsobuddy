/**
 * Weak Signal / Bad Connection QSO Scenario
 *
 * Simulates a difficult QSO with poor signal conditions.
 * Teaches:
 * - Handling fading signals (QSB)
 * - Asking for repeats politely
 * - Managing partial copy
 * - Ending a QSO cleanly when conditions deteriorate
 */

import type { Scenario } from '../../types';

export const weakSignalQsoScenario: Scenario = {
  id: 'weak-signal-qso',
  title: 'Weak Signal QSO',
  description:
    'Learn how to handle difficult QSOs with weak signals and fading. Practice asking for repeats, managing partial copy, and ending contacts professionally when conditions are poor.',
  category: 'casual',
  difficulty: 3,
  duration: 6,
  objectives: [
    'Handle weak and fading signals',
    'Ask for repeats politely using Q-codes',
    'Manage partial copy professionally',
    'Know when to end a QSO due to conditions',
    'End difficult QSOs gracefully',
  ],
  qGroupsCovered: ['QSB', 'QRM', 'QRN', 'QRS', 'QRZ', 'QSL', 'QRT'],
  otherCallsign: 'VK3DX',
  otherName: 'Peter',
  otherGender: 'male',
  otherQth: 'Melbourne, Australia',

  startStep: 'weak-cq',

  steps: [
    // Step 1: Weak CQ call with static
    {
      id: 'weak-cq',
      speaker: 'other',
      type: 'cq',
      text: 'CQ CQ CQ... [static]... VK3... [fading]... Victor Kilo Three Delta X-ray... CQ and standing by.',
      hints: [
        'The signal is weak and fading - you only caught part of the callsign',
        'VK3 is an Australian callsign prefix',
        'Despite poor conditions, you can still try to make contact',
      ],
      explanation:
        'Weak signals are common on HF, especially for long-distance (DX) contacts. Even with partial copy, you can attempt contact - the other station may hear you better than you hear them.',
      qGroups: ['QSB'],
      nextStep: 'user-answer-weak',
      delay: 4000,
    },

    // Step 2: User answers with what they copied
    {
      id: 'user-answer-weak',
      speaker: 'user',
      type: 'answer',
      text: 'VK3DX, this is [CALLSIGN], [CALLSIGN_PHONETIC]. You are weak but readable.',
      expectedPattern: '^VK3.+',
      options: [
        {
          id: 'correct-answer',
          text: 'VK3DX, this is [CALLSIGN], [CALLSIGN_PHONETIC]. You are weak but readable.',
          isCorrect: true,
          feedback: 'Good! You responded with what you copied and gave your callsign clearly.',
        },
        {
          id: 'ask-repeat',
          text: 'Station calling CQ, please repeat your callsign. This is [CALLSIGN].',
          isCorrect: true,
          feedback: 'Also valid! Asking for a repeat when unsure is perfectly acceptable.',
        },
        {
          id: 'guess-wrong',
          text: 'VK3XX, this is [CALLSIGN].',
          isCorrect: false,
          feedback: 'Be careful guessing callsigns. If unsure, ask for a repeat or use what you copied.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: 'VK3',
          message: 'Use the callsign you copied',
          hint: 'You heard VK3...',
          severity: 'warning',
        },
      ],
      hints: [
        'Respond with what you heard - VK3DX',
        'Give your callsign clearly with phonetics',
        'Mentioning signal conditions helps them know the situation',
      ],
      explanation:
        'When signals are weak, respond with what you copied. The other station will correct you if needed. Always use phonetics in poor conditions.',
      nextStep: 'other-weak-reply',
      delay: 2500,
    },

    // Step 3: Other station responds, reports poor conditions
    {
      id: 'other-weak-reply',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN]... [static]... You are 3 by 3 here with heavy QSB and QRN... [fading]... Name is Peter... QTH Melbourne... How copy?',
      hints: [
        '3 by 3 means poor readability and weak signal',
        'QSB is signal fading, QRN is static/atmospheric noise',
        'They\'re asking if you copied their transmission',
      ],
      explanation:
        'A 3 by 3 report means difficult but possible copy. QSB (fading) and QRN (static) are common on long-distance paths. "How copy?" asks if you received the message.',
      qGroups: ['QSB', 'QRN'],
      nextStep: 'user-partial-copy',
      delay: 4000,
    },

    // Step 4: User reports partial copy, asks for repeat
    {
      id: 'user-partial-copy',
      speaker: 'user',
      type: 'exchange',
      text: 'Peter, I copied your name and QTH Melbourne. You are also 3 by 3 with QSB. Please repeat your signal report. QRZ?',
      options: [
        {
          id: 'ask-repeat-polite',
          text: 'Peter, I copied your name and QTH Melbourne. You are also 3 by 3 with QSB. Could you repeat the signal report? Over.',
          isCorrect: true,
          feedback: 'Perfect! You confirmed what you copied and politely asked for a repeat.',
        },
        {
          id: 'use-qrz',
          text: 'Partial copy only. Name Peter, QTH Melbourne, QSL. You are 3 by 3 here. QRZ the signal report?',
          isCorrect: true,
          feedback: 'Good use of Q-codes! QRZ can be used to ask for a repeat of specific information.',
        },
        {
          id: 'pretend-copy',
          text: 'Roger Peter, you are 5 by 9 here in [QTH]. Name is [NAME].',
          isCorrect: false,
          feedback: 'Don\'t pretend to copy what you didn\'t hear. It\'s better to ask for a repeat.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: 'Peter',
          message: 'Confirm what you copied',
          hint: 'Acknowledge the name you heard',
          severity: 'suggestion',
        },
      ],
      hints: [
        'Confirm what you DID copy (name, QTH)',
        'Ask for a repeat of what you missed',
        'Give your signal report too',
      ],
      explanation:
        'Always confirm what you copied and ask for repeats of what you missed. Never pretend to copy something you didn\'t - it leads to confusion and frustration.',
      qGroups: ['QSB', 'QRZ', 'QSL'],
      nextStep: 'other-conditions-worse',
      delay: 3000,
    },

    // Step 5: Conditions worsen
    {
      id: 'other-conditions-worse',
      speaker: 'other',
      type: 'exchange',
      text: '[Heavy static]... [CALLSIGN]... conditions getting worse... [long fade]... heavy QRM now too... [barely audible]... maybe try again later?',
      hints: [
        'The signal is deteriorating rapidly',
        'QRM means man-made interference has appeared',
        'They\'re suggesting to end the QSO due to conditions',
      ],
      explanation:
        'Sometimes conditions simply don\'t cooperate. QRM (interference) combined with QSB (fading) and QRN (static) can make communication impossible. Knowing when to stop is important.',
      qGroups: ['QRM', 'QSB'],
      nextStep: 'user-decide',
      delay: 4500,
    },

    // Step 6: User decides to end QSO gracefully
    {
      id: 'user-decide',
      speaker: 'user',
      type: 'exchange',
      text: 'Peter, QSL. Conditions are too poor to continue. Thanks for trying! Maybe better luck next time. 73!',
      options: [
        {
          id: 'graceful-end',
          text: 'Peter, QSL, conditions are too difficult. Thanks for trying! Let\'s try again another day. 73 and good luck!',
          isCorrect: true,
          feedback: 'Perfect! Graceful, positive, and professional despite the poor conditions.',
        },
        {
          id: 'suggest-qsy',
          text: 'QSL Peter. Too much QRM here. Should we QSY to another frequency and try again?',
          isCorrect: true,
          feedback: 'Good initiative! Sometimes changing frequency helps, though it may not solve propagation issues.',
        },
        {
          id: 'frustrated',
          text: 'This is impossible. Going QRT. Bye.',
          isCorrect: false,
          feedback: 'Stay positive! Poor conditions aren\'t anyone\'s fault. End gracefully.',
        },
      ],
      hints: [
        'Acknowledge the poor conditions',
        'Thank them for the attempt',
        'Stay positive - it\'s not their fault',
        'Suggest trying again another time',
      ],
      explanation:
        'Ending a difficult QSO gracefully is important. Poor conditions are nobody\'s fault. Stay positive and thank them for trying - you might complete the contact another day!',
      qGroups: ['QSL'],
      nextStep: 'other-closing',
      delay: 3000,
    },

    // Step 7: Other station agrees and closes
    {
      id: 'other-closing',
      speaker: 'other',
      type: 'closing',
      text: '[Static]... QSL... [fading]... thanks for trying... [CALLSIGN]... 73... [fade out]... VK3DX going QRT.',
      hints: [
        'They\'re confirming and ending the contact',
        'QRT means they\'re going off the air',
        'Despite poor conditions, the exchange was friendly',
      ],
      explanation:
        'Even incomplete QSOs can be positive experiences. The other operator appreciated your patience and professionalism. You might log this as an attempted contact.',
      qGroups: ['QRT', 'QSL'],
      nextStep: 'user-final',
      delay: 3500,
    },

    // Step 8: User final closing
    {
      id: 'user-final',
      speaker: 'user',
      type: 'closing',
      text: '73 Peter! Hope to catch you with better conditions. [CALLSIGN] clear.',
      options: [
        {
          id: 'friendly-close',
          text: '73 Peter! Hope to work you properly next time with better conditions. [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Excellent closing! Friendly and optimistic despite the difficult QSO.',
        },
        {
          id: 'short-close',
          text: '73, VK3DX. [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Good standard closing.',
        },
        {
          id: 'no-call',
          text: '73!',
          isCorrect: false,
          feedback: 'Always give your callsign when closing, even in poor conditions.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: '73',
          message: 'Include 73 when closing',
          hint: 'Send 73 to wish them well',
          severity: 'warning',
        },
      ],
      hints: [
        'Send 73 (best regards)',
        'Express hope for better conditions next time',
        'End with your callsign',
      ],
      explanation:
        'You\'ve handled a difficult QSO professionally! Even though the contact was incomplete, you practiced valuable skills: asking for repeats, confirming partial copy, and ending gracefully. These skills make you a better operator.',
      nextStep: null,
      delay: 2500,
    },
  ],
};
