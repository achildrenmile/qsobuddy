/**
 * QO-100 Satellite QSO Scenario
 *
 * Operation via QO-100 (Es'hail-2) geostationary satellite.
 * Teaches:
 * - Delay awareness (satellite path delay ~250ms each way)
 * - Phonetic spelling for reliability
 * - Efficient exchange (satellite etiquette)
 * - QTH exchange with grid locator or country
 */

import type { Scenario } from '../../types';

export const satelliteQsoScenario: Scenario = {
  id: 'satellite-qso',
  title: 'QO-100 Satellite QSO',
  description:
    'Learn how to operate via the QO-100 geostationary satellite. Satellite QSOs require clear phonetics, awareness of signal delay, and efficient exchanges.',
  category: 'satellite',
  difficulty: 3,
  duration: 5,
  objectives: [
    'Answer a CQ call on the satellite',
    'Use clear phonetics for callsign exchange',
    'Be aware of satellite path delay',
    'Exchange QTH with country or grid locator',
    'Keep exchanges efficient for satellite etiquette',
  ],
  qGroupsCovered: ['QTH', 'QSB', 'QRM', 'QRZ', 'QSL', 'QRT'],
  otherCallsign: 'EA4TEST',
  otherName: 'Miguel',
  otherGender: 'male',
  otherQth: 'Madrid, Spain (IN80)',

  startStep: 'satellite-cq',

  steps: [
    // Step 1: Other station calls CQ on the satellite
    {
      id: 'satellite-cq',
      speaker: 'other',
      type: 'cq',
      text: 'CQ QO-100, CQ QO-100, this is EA4TEST, Echo Alpha Four Tango Echo Sierra Tango, calling CQ via QO-100 and standing by.',
      hints: [
        'QO-100 is the amateur radio payload on the Es\'hail-2 satellite',
        'It\'s a geostationary satellite covering Europe, Africa, and parts of Asia',
        'The signal travels ~36,000km up and back, causing noticeable delay',
      ],
      explanation:
        'QO-100 (Qatar-OSCAR-100) is a geostationary satellite with amateur radio transponders. It provides reliable coverage across a wide area. The ~500ms round-trip delay requires patience in QSOs.',
      qGroups: [],
      nextStep: 'user-answer',
      delay: 3500,
    },

    // Step 2: User answers with phonetics
    {
      id: 'user-answer',
      speaker: 'user',
      type: 'answer',
      text: 'EA4TEST, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
      expectedPattern: '^EA4TEST.+',
      options: [
        {
          id: 'correct-answer',
          text: 'EA4TEST, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
          isCorrect: true,
          feedback: 'Perfect! Clear phonetics are essential on the satellite where signals can be weak.',
        },
        {
          id: 'with-qo100',
          text: 'EA4TEST via QO-100, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
          isCorrect: true,
          feedback: 'Good! Mentioning QO-100 is optional but perfectly fine.',
        },
        {
          id: 'no-phonetics',
          text: 'EA4TEST, this is [CALLSIGN].',
          isCorrect: false,
          feedback: 'Always use phonetics on satellite! Signals can be weak and clear identification is crucial.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: 'EA4TEST',
          message: 'Address the calling station first',
          hint: 'Start with their callsign: EA4TEST',
          severity: 'error',
        },
      ],
      hints: [
        'On satellite, always use phonetics for your callsign',
        'The delay means you need to wait longer for responses',
        'Address them, then give your callsign with phonetics',
      ],
      explanation:
        'Satellite QSOs require clear phonetics because signals can fade or be weak. The path delay means patience is needed between transmissions.',
      nextStep: 'other-reply',
      delay: 2500,
    },

    // Step 3: Other station responds with signal report
    {
      id: 'other-reply',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], good copy via the satellite! You are 5 and 7 here in Madrid, some QSB. Name is Miguel, Mike India Golf Uniform Echo Lima. QTH is Madrid, locator India November Eight Zero. What is your QTH?',
      hints: [
        '5 and 7 is a signal report - good readability but not maximum strength',
        'QSB means signal fading - common on satellites',
        'They give their grid locator (IN80) for precise location',
      ],
      explanation:
        'Grid locators (Maidenhead system) are commonly used in satellite QSOs for precise location exchange. QSB (fading) is normal on satellite paths.',
      qGroups: ['QTH', 'QSB'],
      nextStep: 'user-exchange',
      delay: 4000,
    },

    // Step 4: User gives report and QTH
    {
      id: 'user-exchange',
      speaker: 'user',
      type: 'exchange',
      text: 'Hello Miguel! You are also 5 and 7, with some QSB here too. Name is [NAME]. My QTH is [QTH]. Good signal via QO-100!',
      options: [
        {
          id: 'full-exchange',
          text: 'Hello Miguel! You are 5 and 7, with some QSB here too. Name is [NAME]. My QTH is [QTH]. Good signal via QO-100!',
          isCorrect: true,
          feedback: 'Excellent! Complete exchange with signal report, name, and QTH.',
        },
        {
          id: 'with-locator',
          text: 'Roger Miguel, 5 and 7 with QSB. [NAME] in [QTH], locator JN77. Back to you.',
          isCorrect: true,
          feedback: 'Great! Including your grid locator is very appreciated in satellite QSOs.',
        },
        {
          id: 'minimal',
          text: '5 and 7, [NAME], [QTH].',
          isCorrect: true,
          feedback: 'Valid but could be more complete. Satellite ops appreciate a bit more detail.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: '5',
          message: 'Give a signal report',
          hint: 'Include a signal report like "5 and 7"',
          severity: 'error',
        },
      ],
      hints: [
        'Give them a signal report',
        'Include your name and QTH (location)',
        'Mentioning QSB if you notice fading is helpful',
      ],
      explanation:
        'A good satellite exchange includes signal report, name, and QTH. Mentioning propagation conditions like QSB helps the other operator understand the link quality.',
      qGroups: ['QTH', 'QSB'],
      nextStep: 'other-technical',
      delay: 2500,
    },

    // Step 5: Other station makes technical comment
    {
      id: 'other-technical',
      speaker: 'other',
      type: 'exchange',
      text: 'QSL, [NAME]! Nice to work you via the bird. I am running 10 watts to a 1.2m dish here. The satellite is working well today, not too much QRM. Are you using a dish too?',
      hints: [
        '"The bird" is ham slang for a satellite',
        'QO-100 uplink is around 2.4 GHz, requiring a dish antenna',
        'QRM on satellite means interference from other stations',
      ],
      explanation:
        'QO-100 uses microwave frequencies. The uplink (2.4 GHz) typically needs a small dish. Discussing equipment is common as satellite operation requires specialized gear.',
      qGroups: ['QRM', 'QSL'],
      nextStep: 'user-technical',
      delay: 3500,
    },

    // Step 6: User responds about equipment
    {
      id: 'user-technical',
      speaker: 'user',
      type: 'exchange',
      text: 'Yes, I have a small dish here as well. About 80cm with 5 watts. The satellite is really impressive for DX!',
      options: [
        {
          id: 'dish-setup',
          text: 'Yes, using a 80cm dish with about 5 watts here. The satellite is amazing for DX across continents!',
          isCorrect: true,
          feedback: 'Great! Sharing equipment details is common and appreciated.',
        },
        {
          id: 'simple-setup',
          text: 'Running a small dish here, about 5 watts. Great to work you via QO-100.',
          isCorrect: true,
          feedback: 'Good response! Shows interest in the contact.',
        },
        {
          id: 'minimal',
          text: 'Yes, small dish here. Back to you.',
          isCorrect: true,
          feedback: 'Valid, but satellite operators enjoy discussing their setups a bit more.',
        },
      ],
      hints: [
        'Share a bit about your satellite setup',
        'Dish size and power are common topics',
        'Keep it friendly but efficient',
      ],
      explanation:
        'Equipment discussion is common in satellite QSOs because the setup is specialized. It helps others learn what works for satellite communication.',
      nextStep: 'other-closing',
      delay: 2500,
    },

    // Step 7: Other station starts closing
    {
      id: 'other-closing',
      speaker: 'other',
      type: 'closing',
      text: 'Very nice, [NAME]! Well, thanks for the QSO via QO-100. I will go QRT now. Maybe we meet again on the satellite. 73 and good DX! EA4TEST clear with [CALLSIGN].',
      hints: [
        'QRT means going off the air',
        '73 is best regards',
        'They end with both callsigns',
      ],
      explanation:
        'Satellite QSO closings are similar to HF - thank them, send 73, and give both callsigns clearly. The contact is logged for both stations.',
      qGroups: ['QRT'],
      nextStep: 'user-closing',
      delay: 3500,
    },

    // Step 8: User closes
    {
      id: 'user-closing',
      speaker: 'user',
      type: 'closing',
      text: 'Thanks Miguel! Great QSO via the bird. 73 and good DX! [CALLSIGN] clear.',
      options: [
        {
          id: 'friendly-close',
          text: 'Thanks for the QSO, Miguel! Great contact via QO-100. 73 and good DX, hope to work you again. [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Perfect closing! Friendly, complete, and proper satellite etiquette.',
        },
        {
          id: 'standard-close',
          text: 'Thanks Miguel, 73 via the bird! [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Good standard closing for satellite.',
        },
        {
          id: 'no-callsign',
          text: 'Thanks, 73!',
          isCorrect: false,
          feedback: 'Always give your callsign when closing, especially on satellite.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: '73',
          message: 'Include 73 when closing',
          hint: 'Say 73 to send best regards',
          severity: 'warning',
        },
      ],
      hints: [
        'Thank them for the contact',
        'Send 73 (best regards)',
        'End with your callsign',
      ],
      explanation:
        'A proper satellite QSO closing: thank them for the contact, send 73, and give your callsign clearly. You\'ve now completed a QO-100 satellite QSO!',
      nextStep: null,
      delay: 2500,
    },
  ],
};
