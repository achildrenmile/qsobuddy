/**
 * Contest QSO Scenario
 *
 * Contest QSOs are extremely fast-paced. Operators exchange
 * minimal information (typically signal report + exchange) to
 * maximize contacts. This scenario teaches:
 * - The rapid-fire contest pace
 * - Standard contest exchanges
 * - "Thanks, QRZ?" pattern
 * - Why brevity matters
 */

import type { Scenario } from '../../types';

export const contestQsoScenario: Scenario = {
  id: 'contest-qso',
  title: 'Contest QSO',
  description:
    'Experience the fast pace of amateur radio contesting. Exchanges are brief and standardized - every second counts when you\'re trying to make hundreds of contacts!',
  category: 'contest',
  difficulty: 3,
  duration: 3,
  objectives: [
    'Understand contest exchange format',
    'Learn the rapid-fire pace of contests',
    'Know what "exchange" means in contests',
    'Practice the "TU QRZ" pattern',
  ],
  qGroupsCovered: ['QRZ', 'QSL'],
  otherCallsign: 'K3LR',
  otherName: undefined, // Names aren't exchanged in contests
  otherQth: undefined, // QTH isn't part of this contest exchange

  startStep: 'contest-cq',

  steps: [
    // Step 1: Contest station CQs
    {
      id: 'contest-cq',
      speaker: 'other',
      type: 'cq',
      text: 'CQ Contest, CQ Contest, K3LR',
      hints: [
        'Contest CQs are very short',
        'No phonetics unless needed',
        'They may call CQ rapidly between contacts',
      ],
      explanation:
        'Contest CQs are stripped down - just "CQ Contest" and the callsign. Every second saved adds up over a 48-hour contest. Big contest stations may make thousands of contacts!',
      qGroups: [],
      nextStep: 'user-contest-call',
      delay: 2000,
    },

    // Step 2: User calls them
    {
      id: 'user-contest-call',
      speaker: 'user',
      type: 'answer',
      text: '[CALLSIGN]',
      expectedPattern: '.+',
      options: [
        {
          id: 'callsign-only',
          text: '[CALLSIGN]',
          isCorrect: true,
          feedback:
            'Perfect! In contests, just drop in your callsign. Nothing else needed.',
        },
        {
          id: 'phonetic',
          text: '[CALLSIGN_PHONETIC]',
          isCorrect: true,
          feedback:
            'Phonetics are fine if conditions are rough, but just the callsign is usually enough.',
        },
        {
          id: 'too-much',
          text: 'K3LR this is [CALLSIGN], [CALLSIGN_PHONETIC], calling in the contest',
          isCorrect: false,
          feedback:
            'Way too long for a contest! Just your callsign. Seriously, that\'s it.',
        },
      ],
      validation: [],
      hints: [
        'Just your callsign - nothing else',
        'Contest operating is all about speed',
        'Every extra word costs time',
      ],
      explanation:
        'In contests, you just drop in your callsign. The contest station knows you\'re calling them - no need to say their call or add extras.',
      nextStep: 'contest-exchange-their',
      delay: 1000,
    },

    // Step 3: Contest station sends exchange
    {
      id: 'contest-exchange-their',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], 59 05',
      hints: [
        '59 is the signal report (everyone gives 59 in contests)',
        '05 is the contest exchange (their contact number, zone, state, etc.)',
        'The format varies by contest',
      ],
      explanation:
        'Contest exchanges vary by contest type. This example uses serial numbers (this is their 5th contact). Other contests use zones, states, power, or other info. Signal reports are almost always 59 - no one bothers with accurate reports in contests!',
      qGroups: [],
      nextStep: 'user-contest-exchange',
      delay: 1500,
    },

    // Step 4: User sends their exchange
    {
      id: 'user-contest-exchange',
      speaker: 'user',
      type: 'exchange',
      text: '59 [STATE]',
      options: [
        {
          id: 'correct-exchange',
          text: '59 [STATE]',
          isCorrect: true,
          feedback: 'Exactly right! Quick and efficient.',
        },
        {
          id: 'with-roger',
          text: 'Roger, 59 [STATE]',
          isCorrect: true,
          feedback:
            'Fine, though "Roger" isn\'t necessary. Pure exchange is faster.',
        },
        {
          id: 'with-thanks',
          text: 'Thanks! You\'re 59 here too, and I\'m in [STATE]',
          isCorrect: false,
          feedback:
            'Too wordy! In contests: signal report, exchange, done. No pleasantries.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: '59',
          message: 'Give a signal report (59)',
          hint: 'Contest signal reports are always 59',
          severity: 'error',
        },
      ],
      hints: [
        'Give 59 plus your exchange info',
        'In this contest, the exchange is your state',
        'No extra words!',
      ],
      explanation:
        'Your contest exchange is 59 plus whatever the contest requires. Don\'t overthink the signal report - everyone gives 59 in contests, regardless of actual signal strength.',
      nextStep: 'contest-confirm',
      delay: 1000,
    },

    // Step 5: Contest station confirms
    {
      id: 'contest-confirm',
      speaker: 'other',
      type: 'confirm',
      text: 'TU K3LR QRZ',
      hints: [
        'TU means "thank you"',
        'They give their call again (good operating)',
        'QRZ means they\'re ready for the next caller',
      ],
      explanation:
        '"TU" (thank you) followed by their call and "QRZ" is the standard contest pattern. It confirms your exchange was received and invites the next caller. Quick and professional!',
      qGroups: ['QRZ'],
      nextStep: 'user-contest-close',
      delay: 1500,
    },

    // Step 6: User is done (brief or nothing)
    {
      id: 'user-contest-close',
      speaker: 'user',
      type: 'closing',
      text: 'TU',
      options: [
        {
          id: 'tu',
          text: 'TU',
          isCorrect: true,
          feedback: 'Perfect! Or you can say nothing at all - they\'ve moved on.',
        },
        {
          id: 'nothing',
          text: '(nothing - stay silent)',
          isCorrect: true,
          feedback:
            'Actually optimal! Once they send "TU QRZ," the contact is complete. You don\'t need to say anything.',
        },
        {
          id: 'too-much',
          text: 'Thanks for the contact, good luck in the contest! 73!',
          isCorrect: false,
          feedback:
            'They\'re already working the next station. Don\'t tie up the frequency!',
        },
      ],
      hints: [
        '"TU" or nothing at all',
        'They\'re already on to the next contact',
        'The QSO is complete when they send TU',
      ],
      explanation:
        'Contest QSO complete! That entire exchange took maybe 10 seconds. A good contest operator might make 200+ contacts per hour. It\'s intense but exciting!',
      nextStep: null,
      delay: 500,
    },
  ],
};
