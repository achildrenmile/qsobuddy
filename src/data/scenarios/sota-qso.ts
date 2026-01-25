/**
 * SOTA (Summits on the Air) QSO Scenario
 *
 * SOTA QSOs are similar to POTA but with some differences:
 * - Activators are on mountain summits
 * - Often operating with minimal equipment (QRP)
 * - Weather and battery constraints mean quick contacts
 * - Summit references use a different format (W7W/KG-001)
 */

import type { Scenario } from '../../types';

export const sotaQsoScenario: Scenario = {
  id: 'sota-qso',
  title: 'SOTA - Summits on the Air',
  description:
    'Contact a SOTA activator on a mountain summit. These operators often run low power with limited battery, so QSOs are quick and efficient.',
  category: 'sota',
  difficulty: 2,
  duration: 4,
  objectives: [
    'Recognize a SOTA CQ call',
    'Understand summit reference format',
    'Know what QRP means',
    'Complete an efficient signal exchange',
  ],
  qGroupsCovered: ['QRP', 'QSB', 'QSL'],
  otherCallsign: 'OE8YYY/P',
  otherName: 'Christina',
  otherGender: 'female',
  otherQth: 'Dobratsch, Kärnten',
  reference: 'OE/KT-072',

  startStep: 'sota-cq',

  steps: [
    // Step 1: SOTA activator calls CQ
    {
      id: 'sota-cq',
      speaker: 'other',
      type: 'directed_cq',
      text: 'CQ SOTA, CQ SOTA from OE/KT-072. This is OE8YYY/P, Oscar Echo Eight Yankee Yankee Yankee portable, calling CQ SOTA from Dobratsch. QRP. QRZ?',
      hints: [
        '"CQ SOTA" calls for Summits on the Air chasers',
        'OE/KT-072 is the summit reference (Kärnten region, Austria)',
        'QRP means they\'re running low power (usually 5 watts or less)',
      ],
      explanation:
        'SOTA activators hike to summits and operate with portable equipment. QRP (low power) is common because they\'re running on batteries. The summit reference identifies the specific peak.',
      qGroups: ['QRP', 'QRZ'],
      nextStep: 'user-sota-answer',
      delay: 4000,
    },

    // Step 2: User answers the SOTA call
    {
      id: 'user-sota-answer',
      speaker: 'user',
      type: 'answer',
      text: '[CALLSIGN]',
      expectedPattern: '.+',
      options: [
        {
          id: 'just-call',
          text: '[CALLSIGN]',
          isCorrect: true,
          feedback: 'Perfect! Like POTA, SOTA answers are typically just your callsign.',
        },
        {
          id: 'phonetic',
          text: '[CALLSIGN_PHONETIC]',
          isCorrect: true,
          feedback:
            'Good thinking! Phonetics help since SOTA activators often have weaker signals.',
        },
      ],
      validation: [],
      hints: [
        'Just give your callsign - keep it brief',
        'SOTA activators may have weak signals due to QRP',
        'Be patient if they ask for a repeat',
      ],
      explanation:
        'SOTA is similar to POTA in pacing. The activator may be cold, tired, and running low on battery, so efficiency is appreciated.',
      nextStep: 'sota-weak-signal',
      delay: 1500,
    },

    // Step 3: Activator responds (with some QSB)
    {
      id: 'sota-weak-signal',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], you\'re 5-7 with some QSB. I\'m running 5 watts from the summit. You\'re in the log for OE/KT-072!',
      hints: [
        '5-7 means readable but not quite as strong as 5-9',
        'QSB means signal fading',
        'They confirm the summit reference and log entry',
      ],
      explanation:
        'SOTA signals often have QSB (fading) due to the mountaintop location and QRP power. Don\'t expect 5-9 signals from every summit activator!',
      qGroups: ['QSB'],
      nextStep: 'user-sota-exchange',
      delay: 3000,
    },

    // Step 4: User gives report
    {
      id: 'user-sota-exchange',
      speaker: 'user',
      type: 'exchange',
      text: 'Thanks Hans! You\'re 5-5 here in [STATE]. Great signal for QRP!',
      options: [
        {
          id: 'encouraging',
          text: 'Thanks! You\'re 5-5 here in [STATE]. Great signal for QRP from the summit!',
          isCorrect: true,
          feedback:
            'Excellent! Acknowledging their QRP effort is encouraging. SOTA activators love hearing their signal is making it.',
        },
        {
          id: 'standard',
          text: 'You\'re 5-5 in [STATE]. 73!',
          isCorrect: true,
          feedback: 'Good and efficient!',
        },
        {
          id: 'honest-weak',
          text: 'Copy, you\'re 3-3 with heavy QSB. [STATE]. Hope you make the contacts you need!',
          isCorrect: true,
          feedback:
            'Honest reports are helpful! SOTA activators appreciate knowing their real signal strength.',
        },
      ],
      validation: [
        {
          type: 'pattern',
          value: '[1-5][- ]?[1-9]',
          message: 'Include a signal report',
          hint: 'Give an honest signal report',
          severity: 'warning',
        },
      ],
      hints: [
        'Give an honest signal report - it helps them',
        'SOTA activators appreciate encouragement',
        'Include your state for their log',
      ],
      explanation:
        'Be honest with signal reports - it helps activators know if they need to try a different frequency or antenna. A kind word about their QRP signal is always welcome!',
      nextStep: 'sota-final',
      delay: 2000,
    },

    // Step 5: Activator wraps up
    {
      id: 'sota-final',
      speaker: 'other',
      type: 'closing',
      text: 'QSL, thanks for the chase! 73 from the summit. QRZ SOTA?',
      hints: [
        '"Chase" is SOTA terminology - you\'re a "chaser," they\'re an "activator"',
        'They immediately call for more chasers',
      ],
      explanation:
        'In SOTA, hunters are called "chasers" and operators on summits are "activators." Both earn points in the SOTA program.',
      qGroups: ['QSL'],
      nextStep: 'user-sota-close',
      delay: 2000,
    },

    // Step 6: User closes
    {
      id: 'user-sota-close',
      speaker: 'user',
      type: 'closing',
      text: '73, stay safe on the mountain!',
      options: [
        {
          id: 'safety-wish',
          text: '73, stay safe on the descent!',
          isCorrect: true,
          feedback:
            'Thoughtful! SOTA activators still have to hike down. Wishing them safety is a nice touch.',
        },
        {
          id: 'quick-73',
          text: '73!',
          isCorrect: true,
          feedback: 'Short and sweet, lets them get back to making contacts.',
        },
      ],
      hints: [
        'Keep it brief',
        'Wishing them a safe hike down is a nice touch',
      ],
      explanation:
        'You\'ve completed a SOTA QSO! As a chaser, you earn points toward SOTA awards. The activator is probably cold and ready for their next contact!',
      nextStep: null,
      delay: 1000,
    },
  ],
};
