/**
 * LEO Satellite QSO Scenario
 *
 * Teaches efficient satellite operating under time pressure.
 * Key principles:
 * - Pass-time awareness (limited window)
 * - Efficient callsign exchanges with phonetics
 * - Locator sharing instead of QTH
 * - Rapid sign-offs
 * - Listening before transmitting
 * - No unnecessary chatter
 */

import type { Scenario } from '../../types';

export const leoSatelliteQsoScenario: Scenario = {
  id: 'leo-satellite-qso',
  title: 'LEO Satellite QSO',
  description:
    'Learn efficient operating for Low Earth Orbit satellite contacts. Practice quick exchanges under time pressure, proper use of locators, and disciplined operating when the pass window is limited.',
  category: 'satellite',
  difficulty: 4,
  duration: 4,
  objectives: [
    'Understand pass-time constraints',
    'Make efficient callsign exchanges with phonetics',
    'Exchange grid locators instead of city names',
    'Keep transmissions brief and focused',
    'Sign off quickly and professionally',
  ],
  qGroupsCovered: ['QRZ', 'QSB', 'QRM', 'QSL', 'QRT'],
  otherCallsign: 'IK2JUB',
  otherName: 'Marco',
  otherGender: 'male',
  otherQth: 'JN45',

  startStep: 'pass-start',

  steps: [
    // Step 1: Satellite pass begins
    {
      id: 'pass-start',
      speaker: 'other',
      type: 'cq',
      text: '[SO-50 pass starting - 8 minutes remaining] CQ satellite, CQ satellite, IK2JUB, India Kilo Two Juliet Uniform Bravo, JN45, CQ.',
      hints: [
        'SO-50 is a popular FM LEO satellite',
        'The pass is only 8 minutes - time is precious',
        'JN45 is the Maidenhead grid locator (near Milan)',
        'Notice the short, efficient CQ format',
      ],
      explanation:
        'LEO satellites like SO-50 have short pass windows (typically 5-15 minutes). Every second counts! Operators use grid locators instead of city names because they\'re shorter and more precise. The CQ is brief: call, callsign with phonetics, locator.',
      qGroups: [],
      nextStep: 'user-answers',
      delay: 5000,
    },

    // Step 2: User answers the CQ
    {
      id: 'user-answers',
      speaker: 'user',
      type: 'exchange',
      text: 'IK2JUB, [CALLSIGN], [CALLSIGN_PHONETIC], [LOCATOR].',
      options: [
        {
          id: 'efficient-answer',
          text: 'IK2JUB, [CALLSIGN], [CALLSIGN_PHONETIC], [LOCATOR].',
          isCorrect: true,
          feedback: 'Perfect! Short, clear, with phonetics and locator. Exactly right for satellite.',
        },
        {
          id: 'with-signal',
          text: 'IK2JUB, [CALLSIGN], [CALLSIGN_PHONETIC], [LOCATOR], good signal.',
          isCorrect: true,
          feedback: 'Good, though "good signal" is optional. Every word uses precious time.',
        },
        {
          id: 'too-long',
          text: 'IK2JUB, good evening! This is [CALLSIGN], [CALLSIGN_PHONETIC], calling from [QTH]. How copy?',
          isCorrect: false,
          feedback: 'Too long for satellite! Skip greetings and city names. Use locator, keep it short.',
        },
      ],
      hints: [
        'Keep it very short - time is limited',
        'Use your grid locator, not city name',
        'Phonetics are essential on satellite',
        'No greetings or extra words needed',
      ],
      explanation:
        'On LEO satellites, efficiency is critical. Your answer should be: their call, your call with phonetics, your locator. That\'s it. Save the pleasantries for HF ragchews!',
      qGroups: [],
      nextStep: 'other-confirms',
      delay: 3000,
    },

    // Step 3: Other station confirms
    {
      id: 'other-confirms',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], QSL, 59, JN45. QSL?',
      hints: [
        'QSL confirms he copied you',
        '59 is the signal report (5 readability, 9 strength)',
        'JN45 is his locator again for confirmation',
        'QSL? asks if you confirm receipt',
      ],
      explanation:
        'Marco confirms with minimal words: QSL (confirmed), signal report, his locator, then asks for your confirmation. This exchange takes only seconds. On a busy satellite pass, dozens of QSOs can happen this way.',
      qGroups: ['QSL'],
      nextStep: 'user-confirms',
      delay: 3500,
    },

    // Step 4: User confirms and signs
    {
      id: 'user-confirms',
      speaker: 'user',
      type: 'exchange',
      text: 'QSL, 59, [LOCATOR], 73.',
      options: [
        {
          id: 'quick-confirm',
          text: 'QSL, 59, [LOCATOR], 73.',
          isCorrect: true,
          feedback: 'Perfect satellite QSO! Complete exchange in seconds.',
        },
        {
          id: 'with-thanks',
          text: 'QSL, 59, [LOCATOR], thanks, 73.',
          isCorrect: true,
          feedback: 'Good! "Thanks" is brief enough to be acceptable.',
        },
        {
          id: 'too-chatty',
          text: 'QSL Marco, you\'re 59 here too, nice to work Italy! My locator is [LOCATOR]. 73 and good DX!',
          isCorrect: false,
          feedback: 'Way too long! Others are waiting. Just: QSL, report, locator, 73.',
        },
      ],
      hints: [
        'Mirror his format: QSL, report, locator, 73',
        'No names, no extra words',
        '73 ends the QSO quickly',
        'Others are waiting to call',
      ],
      explanation:
        'You\'ve just completed a proper satellite QSO in about 20 seconds! QSL confirms, 59 is the report, locator for logging, 73 to close. Now the frequency is free for the next station.',
      qGroups: ['QSL', 'QRT'],
      nextStep: 'other-calls-cq',
      delay: 3000,
    },

    // Step 5: Other station calls CQ again, but QRM
    {
      id: 'other-calls-cq',
      speaker: 'other',
      type: 'cq',
      text: '[5 minutes remaining] CQ sat, IK2JUB... [QRM - another station calling over] ...Juliet Uniform Bravo, JN45, CQ.',
      hints: [
        'QRM - another station is transmitting at the same time',
        'This is common on busy satellite passes',
        'Discipline is important - listen before transmitting',
        'Don\'t add to the QRM by calling blindly',
      ],
      explanation:
        'QRM (interference from other stations) is common on popular satellites. Some operators transmit without listening first, creating chaos. Good operators wait for a clear moment. The pass is now down to 5 minutes.',
      qGroups: ['QRM'],
      nextStep: 'new-station-calls',
      delay: 4000,
    },

    // Step 6: Another station calls
    {
      id: 'new-station-calls',
      speaker: 'other',
      type: 'exchange',
      text: '[Different voice] IK2JUB, F5ABC, Foxtrot Five Alpha Bravo Charlie, JN18.',
      hints: [
        'A French station (F5ABC) is calling',
        'JN18 is near Paris',
        'Listen and learn from efficient operators',
        'Notice the minimal format',
      ],
      explanation:
        'F5ABC demonstrates proper satellite etiquette: target call, own call with phonetics, locator. Nothing more. This is how experienced satellite operators work.',
      qGroups: [],
      nextStep: 'qso-in-progress',
      delay: 3500,
    },

    // Step 7: Quick QSO happens
    {
      id: 'qso-in-progress',
      speaker: 'other',
      type: 'exchange',
      text: 'F5ABC, QSL 59, JN45. [F5ABC responds: QSL 59, JN18, 73.] 73, QRZ?',
      hints: [
        'A complete QSO in seconds',
        'QRZ? asks "who else is calling?"',
        'The frequency is now open again',
        'This is your chance if you want another QSO',
      ],
      explanation:
        'Marco completed another QSO in about 15 seconds and immediately asks QRZ (who is calling?). This rapid pace allows many stations to make contacts during a single pass. With 4 minutes left, there\'s still time for more QSOs.',
      qGroups: ['QRZ'],
      nextStep: 'qsb-warning',
      delay: 4000,
    },

    // Step 8: Signal starting to fade
    {
      id: 'qsb-warning',
      speaker: 'other',
      type: 'exchange',
      text: '[3 minutes remaining - signal getting weaker] CQ sat... [QSB - signal fading] ...IK2JUB... JN45... [weaker] ...CQ...',
      hints: [
        'QSB - the signal is fading as the satellite moves away',
        'Only 3 minutes left in the pass',
        'The satellite is approaching the horizon',
        'Signals will get progressively weaker',
      ],
      explanation:
        'As the LEO satellite approaches your horizon, signals fade (QSB). The pass window is closing. Experienced operators recognize these signs and know the pass is ending soon. New QSOs become risky as signals weaken.',
      qGroups: ['QSB'],
      nextStep: 'user-decision',
      delay: 4500,
    },

    // Step 9: User decides whether to call
    {
      id: 'user-decision',
      speaker: 'user',
      type: 'exchange',
      text: '[Decide: call now or wait for next pass?]',
      options: [
        {
          id: 'wait',
          text: '[Listen only - signal is too weak for reliable QSO]',
          isCorrect: true,
          feedback: 'Wise choice. Starting a QSO you can\'t complete wastes everyone\'s time.',
        },
        {
          id: 'quick-call',
          text: 'IK2JUB, [CALLSIGN], [LOCATOR].',
          isCorrect: true,
          feedback: 'You can try, but be prepared - the signal may fade before completing.',
        },
        {
          id: 'long-call',
          text: 'IK2JUB, IK2JUB, this is [CALLSIGN], [CALLSIGN_PHONETIC], calling on SO-50...',
          isCorrect: false,
          feedback: 'Too long! With weak signals and limited time, keep it ultra-short or don\'t call at all.',
        },
      ],
      hints: [
        'Consider: can you complete a QSO in the remaining time?',
        'Weak signals mean higher chance of failed exchange',
        'It\'s okay to just listen and try next pass',
        'Don\'t start what you can\'t finish',
      ],
      explanation:
        'Good satellite operators know when NOT to transmit. Starting a QSO you can\'t complete creates QRM and frustration. Sometimes the best choice is to wait for the next pass when conditions are better.',
      qGroups: ['QSB'],
      nextStep: 'pass-ending',
      delay: 3500,
    },

    // Step 10: Pass ending
    {
      id: 'pass-ending',
      speaker: 'other',
      type: 'exchange',
      text: '[1 minute remaining - very weak] ...IK2JUB... [barely audible] ...QRT... 73... [signal fades into noise]...',
      hints: [
        'QRT - Marco is ending his operation',
        'The satellite is now at the horizon',
        'Signal has faded almost completely',
        'The pass is ending',
      ],
      explanation:
        'Marco signs QRT (ending transmission) as the pass ends. The satellite has moved below the horizon and the signal is gone. This is normal for LEO satellites - passes are brief but can be very productive with good operating practice.',
      qGroups: ['QRT'],
      nextStep: 'pass-complete',
      delay: 4000,
    },

    // Step 11: Summary
    {
      id: 'pass-complete',
      speaker: 'other',
      type: 'exchange',
      text: '[Pass complete - satellite below horizon]',
      hints: [],
      explanation:
        'The SO-50 pass is complete. In about 8 minutes, Marco made several QSOs using efficient operating: short CQs, quick exchanges, grid locators, minimal words. You learned that satellite operating requires discipline, efficiency, and knowing when to transmit - and when not to. The next pass might be in a few hours, giving time to prepare.',
      qGroups: [],
      nextStep: null,
      delay: 3000,
    },
  ],
};
