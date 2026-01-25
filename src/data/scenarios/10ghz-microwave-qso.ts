/**
 * 10 GHz Microwave QSO Scenario
 *
 * Teaches precision operating for microwave point-to-point contacts.
 * Key principles:
 * - Pre-arranged/scheduled contacts
 * - Antenna beam alignment
 * - Extended locator exchange (6-character)
 * - Weather and path stability awareness
 * - Accuracy over speed
 * - Professional, minimal communication
 */

import type { Scenario } from '../../types';

export const tenGhzMicrowaveQsoScenario: Scenario = {
  id: '10ghz-microwave-qso',
  title: '10 GHz Microwave QSO',
  description:
    'Learn precision operating for 10 GHz microwave contacts. Practice pre-arranged skeds, antenna alignment, extended locator exchanges, and operating with awareness of weather and path conditions.',
  category: 'casual',
  difficulty: 5,
  duration: 5,
  objectives: [
    'Confirm readiness for scheduled contact',
    'Exchange callsigns with phonetics precisely',
    'Use extended 6-character grid locators',
    'Assess and report signal quality accurately',
    'Consider weather and beam alignment',
  ],
  qGroupsCovered: ['QTH', 'QTF', 'QSB', 'QSL', 'QRT'],
  otherCallsign: 'DL3MBG',
  otherName: 'Werner',
  otherGender: 'male',
  otherQth: 'JO62QM',

  startStep: 'sked-start',

  steps: [
    // Step 1: Sked time - other station calls
    {
      id: 'sked-start',
      speaker: 'other',
      type: 'cq',
      text: '[10 GHz - Scheduled contact time] [CALLSIGN], [CALLSIGN], this is DL3MBG, Delta Lima Three Mike Bravo Golf, calling on schedule from JO62QM. How do you copy?',
      hints: [
        'This is a pre-arranged sked (scheduled contact)',
        'Werner is calling you directly, not CQ',
        'JO62QM is his extended 6-character locator',
        'On microwave, both stations agreed on time and frequency beforehand',
      ],
      explanation:
        'Microwave contacts are typically pre-arranged because propagation is line-of-sight and signals are weak. Both operators agreed on exact time, frequency, and beam headings. Werner opens by calling you directly and giving his full locator.',
      qGroups: ['QTH'],
      nextStep: 'user-confirms-ready',
      delay: 5000,
    },

    // Step 2: User confirms readiness
    {
      id: 'user-confirms-ready',
      speaker: 'user',
      type: 'exchange',
      text: 'DL3MBG, [CALLSIGN], [CALLSIGN_PHONETIC]. Reading you. [LOCATOR]. QTF?',
      options: [
        {
          id: 'ready-with-qtf',
          text: 'DL3MBG, [CALLSIGN], [CALLSIGN_PHONETIC]. Reading you, [LOCATOR]. QTF?',
          isCorrect: true,
          feedback: 'Excellent! Confirming copy, giving your locator, and asking his beam heading with QTF.',
        },
        {
          id: 'ready-simple',
          text: 'DL3MBG, [CALLSIGN], [CALLSIGN_PHONETIC]. Copy you, [LOCATOR].',
          isCorrect: true,
          feedback: 'Good confirmation with your locator. QTF (beam heading) can help verify alignment.',
        },
        {
          id: 'too-casual',
          text: 'DL3MBG, hello Werner! Great to hear you on 10 gig. How are conditions looking your end?',
          isCorrect: false,
          feedback: 'Too informal for microwave. Keep it precise: callsigns, locator, essential info only.',
        },
      ],
      hints: [
        'Confirm you copy the signal',
        'Give your extended locator (6 characters)',
        'QTF asks for beam heading/direction',
        'Keep it concise and precise',
      ],
      explanation:
        'On microwave, every transmission counts. Confirm copy, give your precise locator for distance calculation, and optionally ask QTF (beam heading) to verify antenna alignment. Avoid casual chat - precision matters.',
      qGroups: ['QTH', 'QTF'],
      nextStep: 'werner-beam-info',
      delay: 4000,
    },

    // Step 3: Werner provides beam heading and signal report
    {
      id: 'werner-beam-info',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], QTF 225 degrees. You are 52 with some QSB. Distance approximately 85 kilometers. Weather here clear, no rain. How copy?',
      hints: [
        'QTF 225 means his antenna points 225 degrees (southwest)',
        '52 signal report: readability 5, strength 2',
        'QSB indicates some fading',
        'Weather affects 10 GHz - rain causes severe attenuation',
      ],
      explanation:
        'Werner provides key microwave information: beam heading (QTF), signal report with QSB note, calculated distance from locators, and weather conditions. Rain is critical on 10 GHz - even light rain severely attenuates signals.',
      qGroups: ['QTF', 'QSB'],
      nextStep: 'user-signal-report',
      delay: 4500,
    },

    // Step 4: User gives signal report and conditions
    {
      id: 'user-signal-report',
      speaker: 'user',
      type: 'exchange',
      text: 'DL3MBG, QSL. You are 53 here, QTF 045, weather clear. Adjusting beam...',
      options: [
        {
          id: 'full-report',
          text: 'DL3MBG, QSL. You are 53 here, QTF 045, weather clear. Beam on heading.',
          isCorrect: true,
          feedback: 'Perfect! Complete report with signal, your beam heading, and weather confirmation.',
        },
        {
          id: 'with-adjustment',
          text: 'DL3MBG, QSL, 53. QTF 045. Trying small beam adjustment... now 54. Better.',
          isCorrect: true,
          feedback: 'Excellent! You adjusted the beam and reported improvement. Real microwave operating!',
        },
        {
          id: 'too-brief',
          text: 'QSL, 53.',
          isCorrect: false,
          feedback: 'Too brief! On microwave, include beam heading and weather. This data helps both stations.',
        },
      ],
      hints: [
        'Give his signal report',
        'Report your beam heading (QTF)',
        'Mention weather conditions',
        'Beam adjustments can improve signals',
      ],
      explanation:
        'Exchange complete technical information: signal report, your antenna heading, weather. Small beam adjustments of a few degrees can significantly improve signals on 10 GHz. Always report if you optimize.',
      qGroups: ['QSL', 'QTF'],
      nextStep: 'werner-confirms',
      delay: 4000,
    },

    // Step 5: Werner confirms and notes path
    {
      id: 'werner-confirms',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], QSL your 53. Good path today. Slight QSB but stable. Can you confirm full exchange for log?',
      hints: [
        'Werner wants to confirm all details for logging',
        'Path conditions are good today',
        'QSB present but manageable',
        'Microwave QSOs are often logged with extra detail',
      ],
      explanation:
        'Microwave contacts are special - operators often exchange extra details for logging and record-keeping. Distance, locators, and conditions are valuable data. Werner asks you to confirm the exchange is complete.',
      qGroups: ['QSL', 'QSB'],
      nextStep: 'user-confirms-log',
      delay: 4000,
    },

    // Step 6: User confirms for log
    {
      id: 'user-confirms-log',
      speaker: 'user',
      type: 'exchange',
      text: 'DL3MBG, QSL. Confirming: [CALLSIGN], [LOCATOR], you DL3MBG JO62QM, 85km, 53/52. Complete.',
      options: [
        {
          id: 'full-confirm',
          text: 'DL3MBG, QSL all. [CALLSIGN] [LOCATOR], you DL3MBG JO62QM, 85km, reports 53 and 52. Complete.',
          isCorrect: true,
          feedback: 'Perfect log confirmation! Both calls, locators, distance, and both signal reports.',
        },
        {
          id: 'brief-confirm',
          text: 'DL3MBG, QSL. All confirmed for log.',
          isCorrect: true,
          feedback: 'Acceptable. A full readback is preferred on microwave but this confirms the exchange.',
        },
        {
          id: 'chatty',
          text: 'Yes Werner, got it all! Great contact today, the band is really in good shape. Looking forward to trying again next week!',
          isCorrect: false,
          feedback: 'Too chatty. Microwave demands precision. Confirm data, save chat for HF.',
        },
      ],
      hints: [
        'Confirm both callsigns and locators',
        'Repeat the distance',
        'Confirm both signal reports',
        'Keep it factual and precise',
      ],
      explanation:
        'A proper microwave log confirmation includes: both callsigns, both locators, distance, and signal reports exchanged. This data is valuable for propagation studies and personal records.',
      qGroups: ['QSL'],
      nextStep: 'qsb-increase',
      delay: 4000,
    },

    // Step 7: QSB increases
    {
      id: 'qsb-increase',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], QSL. Getting some QSB now... signal varying 52 to 41... [weaker] ...might be weather moving in...',
      hints: [
        'QSB is increasing - signal fading',
        'Signal varying from 52 down to 41',
        'Weather may be affecting the path',
        'On 10 GHz, conditions can change quickly',
      ],
      explanation:
        'Microwave paths are sensitive to weather. Even distant rain or humidity changes can affect 10 GHz. When QSB increases, experienced operators recognize it may be time to conclude the contact while they still have copy.',
      qGroups: ['QSB'],
      nextStep: 'user-decision',
      delay: 4500,
    },

    // Step 8: User decides how to proceed
    {
      id: 'user-decision',
      speaker: 'user',
      type: 'exchange',
      text: '[Decide: continue or wrap up?]',
      options: [
        {
          id: 'wrap-up',
          text: 'DL3MBG, QSL, conditions degrading. Suggest 73 while we have copy. Good contact!',
          isCorrect: true,
          feedback: 'Wise decision. Ending while you still have copy ensures a complete QSO in the log.',
        },
        {
          id: 'try-continue',
          text: 'DL3MBG, copy the QSB. Let me try small beam adjustment... any improvement?',
          isCorrect: true,
          feedback: 'Worth trying - beam optimization might help. But be ready to close if it worsens.',
        },
        {
          id: 'ignore-qsb',
          text: 'DL3MBG, so tell me about your antenna setup! What dish are you running?',
          isCorrect: false,
          feedback: 'Bad timing! With QSB increasing, focus on completing the contact, not casual chat.',
        },
      ],
      hints: [
        'QSB is getting worse',
        'You have a complete exchange already',
        'Beam adjustment might help temporarily',
        'Professional operators know when to close',
      ],
      explanation:
        'With increasing QSB on microwave, you have two good choices: wrap up professionally, or try a quick beam optimization. What you should NOT do is ignore degrading conditions and start casual chat.',
      qGroups: ['QSB', 'QRT'],
      nextStep: 'werner-agrees-close',
      delay: 3500,
    },

    // Step 9: Werner agrees to close
    {
      id: 'werner-agrees-close',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN]... QSL... [fading] ...good contact... 73... see you next sked... DL3... MBG... [weaker] ...QRT...',
      hints: [
        'Werner is closing with 73',
        'Signal fading as he transmits',
        'QRT - ending transmission',
        'He mentions next scheduled contact',
      ],
      explanation:
        'Werner agrees to close and sends 73. The QRT indicates he is ending his transmission. Microwave operators often schedule regular skeds - the next one might be in a week when conditions are predicted to be good.',
      qGroups: ['QRT', 'QSL'],
      nextStep: 'user-final-73',
      delay: 4000,
    },

    // Step 10: User sends final 73
    {
      id: 'user-final-73',
      speaker: 'user',
      type: 'exchange',
      text: 'DL3MBG, 73, good contact, [CALLSIGN] QRT.',
      options: [
        {
          id: 'clean-close',
          text: 'DL3MBG, 73, good contact, [CALLSIGN] QRT.',
          isCorrect: true,
          feedback: 'Clean, professional close. Perfect microwave operating.',
        },
        {
          id: 'with-sked',
          text: 'DL3MBG, 73 Werner. Same time next Saturday? [CALLSIGN] QRT.',
          isCorrect: true,
          feedback: 'Good - confirming next sked while you still have copy. Professional.',
        },
        {
          id: 'too-long',
          text: 'DL3MBG, Werner, thanks so much for the contact today! Really pleased to work you on 10 gig, conditions were pretty good until the end there. Hope to catch you again soon, maybe we can try for a distance record! 73 and all the best!',
          isCorrect: false,
          feedback: 'Far too long with fading signals! Keep finals brief: call, 73, your call, QRT.',
        },
      ],
      hints: [
        'Keep it brief - signal is fading',
        'Essential: their call, 73, your call, QRT',
        'Can confirm next sked if brief',
        'Do not give long speech into fading path',
      ],
      explanation:
        'With fading signals, keep your final brief. The essential elements are: their callsign, 73, your callsign, and QRT to indicate you are closing. Anything more risks being lost to QSB.',
      qGroups: ['QRT'],
      nextStep: 'contact-complete',
      delay: 3500,
    },

    // Step 11: Contact complete
    {
      id: 'contact-complete',
      speaker: 'other',
      type: 'exchange',
      text: '[Contact complete - 10 GHz QSO logged]',
      hints: [],
      explanation:
        'You completed a successful 10 GHz microwave QSO. Key techniques: pre-arranged scheduling, precise locator exchange, beam heading coordination, weather awareness, signal reporting with QSB notes, and knowing when to close as conditions degrade. Microwave operating demands precision and discipline - skills that make you a better operator on any band.',
      qGroups: [],
      nextStep: null,
      delay: 3000,
    },
  ],
};
