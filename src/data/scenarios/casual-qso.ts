/**
 * Casual QSO Scenario
 *
 * This is the most basic scenario - a typical casual QSO between two hams.
 * It covers:
 * - Answering a CQ call
 * - Exchanging signal reports
 * - Exchanging names and QTH
 * - Proper closing with 73
 */

import type { Scenario } from '../../types';

export const casualQsoScenario: Scenario = {
  id: 'casual-qso',
  title: 'Your First Casual QSO',
  description:
    'Learn the basics of a typical amateur radio conversation. You\'ll answer a CQ call and have a friendly exchange with another ham.',
  category: 'casual',
  difficulty: 1,
  duration: 5,
  objectives: [
    'Answer a CQ call correctly',
    'Give and receive signal reports',
    'Exchange names and locations (QTH)',
    'End the QSO properly with 73',
  ],
  qGroupsCovered: ['QTH', 'QSL', 'QSO', 'QRZ'],
  otherCallsign: 'OE8FHK',
  otherName: 'Franz',
  otherGender: 'male',
  otherQth: 'Villach, Kärnten',

  startStep: 'cq-call',

  steps: [
    // Step 1: Other station calls CQ
    {
      id: 'cq-call',
      speaker: 'other',
      type: 'cq',
      text: 'CQ CQ CQ, this is OE8FHK, Oscar Echo Eight Foxtrot Hotel Kilo, calling CQ and standing by.',
      hints: [
        'CQ is a general call to any station',
        'The callsign is given twice, then phonetically',
        '"Standing by" means they\'re listening for replies',
      ],
      explanation:
        'A CQ call is how hams look for contacts. "CQ" comes from "seek you" and means "calling any station." The operator gives their callsign twice and then spells it phonetically for clarity.',
      qGroups: [],
      nextStep: 'user-answer',
      delay: 3000,
    },

    // Step 2: User answers the CQ
    {
      id: 'user-answer',
      speaker: 'user',
      type: 'answer',
      text: 'OE8FHK, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
      expectedPattern: '^OE8FHK.+this is.+',
      options: [
        {
          id: 'correct-answer',
          text: 'OE8FHK, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
          isCorrect: true,
          feedback: 'Perfect! You addressed the calling station and gave your callsign clearly.',
        },
        {
          id: 'no-their-call',
          text: 'This is [CALLSIGN], [CALLSIGN_PHONETIC].',
          isCorrect: false,
          feedback:
            'Almost! It\'s good practice to address the station you\'re calling (OE8FHK) before giving your callsign.',
        },
        {
          id: 'just-callsign',
          text: '[CALLSIGN]',
          isCorrect: false,
          feedback:
            'Too brief! Always include "this is" before your callsign and address the station you\'re calling.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: 'OE8FHK',
          message: 'Include the callsign of the station you\'re calling',
          hint: 'Start with their callsign: OE8FHK',
          severity: 'error',
        },
        {
          type: 'contains',
          value: 'this is',
          message: 'Use "this is" before your callsign',
          hint: 'Say "this is" followed by your callsign',
          severity: 'warning',
        },
      ],
      hints: [
        'Start with their callsign, then say "this is" and your callsign',
        'Using phonetics for your callsign helps them copy it correctly',
      ],
      explanation:
        'When answering a CQ, always address the calling station first, then identify yourself clearly.',
      nextStep: 'other-reply',
      delay: 2000,
    },

    // Step 3: Other station acknowledges and gives report
    {
      id: 'other-reply',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], good morning! Thanks for the call. You\'re 5 by 9 into Villach. Name here is Franz, Foxtrot Romeo Alpha November Zulu. How do you copy?',
      hints: [
        '"5 by 9" is a signal report: 5 for readability, 9 for signal strength',
        'The operator introduces themselves by name',
      ],
      explanation:
        'The RST system rates signals: Readability (1-5), Strength (1-9). "5 by 9" or "59" is the best report - perfectly readable and very strong signal. On phone (voice), we typically just use the first two numbers.',
      qGroups: [],
      nextStep: 'user-report',
      delay: 4000,
    },

    // Step 4: User gives signal report and info
    {
      id: 'user-report',
      speaker: 'user',
      type: 'exchange',
      text: 'Good morning Franz! You\'re also 5 by 9 here in [QTH]. Name is [NAME]. Back to you.',
      expectedPattern: '.*(5|five).*(9|nine).*',
      options: [
        {
          id: 'full-exchange',
          text: 'Good morning Franz! You\'re also 5 by 9 here in [QTH]. Name is [NAME]. Back to you.',
          isCorrect: true,
          feedback: 'Excellent! You gave a complete exchange with signal report, QTH, and name.',
        },
        {
          id: 'short-exchange',
          text: 'Roger, you\'re 5 by 9. Name is [NAME] in [QTH].',
          isCorrect: true,
          feedback: 'Good! A bit shorter but contains all the essential information.',
        },
        {
          id: 'minimal',
          text: '5 by 9, [NAME], [QTH].',
          isCorrect: false,
          feedback:
            'This works but feels rushed. Try to be a bit more conversational and acknowledge what they said.',
        },
      ],
      validation: [
        {
          type: 'pattern',
          value: '(5|five).*(9|nine)|59',
          message: 'Include a signal report',
          hint: 'Give them a signal report like "5 by 9"',
          severity: 'error',
        },
      ],
      hints: [
        'Give them a signal report (like "5 by 9")',
        'Tell them your name and location',
        'Keep it friendly and conversational',
      ],
      explanation:
        'In a casual QSO, exchange signal reports, names, and locations. Be friendly - this is a conversation!',
      nextStep: 'other-qth',
      delay: 2000,
    },

    // Step 5: Other station asks about QTH
    {
      id: 'other-qth',
      speaker: 'other',
      type: 'exchange',
      text: 'Great copy, [NAME]! So you\'re in [QTH]? What\'s the weather like there today? Here in Villach we have clear skies. Over.',
      hints: ['Casual QSOs often include small talk about weather, equipment, etc.'],
      explanation:
        'Casual QSOs are social! Common topics include weather, equipment, antennas, and what activities you enjoy.',
      qGroups: ['QTH'],
      nextStep: 'user-chat',
      delay: 3500,
    },

    // Step 6: User responds with chat
    {
      id: 'user-chat',
      speaker: 'user',
      type: 'exchange',
      text: 'Weather here is great too! This is my first QSO, so I\'m excited to make this contact. Thanks for being patient with me. Over.',
      options: [
        {
          id: 'weather-chat',
          text: 'The weather here is nice too, sunny and warm. Running about 100 watts into a dipole today. Back to you, Franz.',
          isCorrect: true,
          feedback: 'Great conversational exchange! Sharing info about your setup is very common.',
        },
        {
          id: 'first-qso',
          text: 'Weather is good here! This is one of my first QSOs, so I\'m excited. Thanks for the contact!',
          isCorrect: true,
          feedback: 'Wonderful! Being new is nothing to hide - most hams love helping newcomers.',
        },
        {
          id: 'minimal-reply',
          text: 'Weather is fine. Back to you.',
          isCorrect: true,
          feedback: 'Valid, but a bit short. Don\'t be afraid to share more in casual QSOs!',
        },
      ],
      hints: [
        'Talk about the weather, your station, or anything friendly',
        'This is a conversation - be natural!',
      ],
      explanation:
        'Casual QSOs are about making connections. Share whatever feels natural - equipment, weather, hobbies.',
      nextStep: 'other-closing',
      delay: 2000,
    },

    // Step 7: Other station begins closing
    {
      id: 'other-closing',
      speaker: 'other',
      type: 'closing',
      text: 'Well, it\'s been great talking with you, [NAME]. Thanks for the QSO! I\'ll let you go. 73 and hope to catch you again soon. OE8FHK clear with [CALLSIGN].',
      hints: [
        '73 means "best regards" - a traditional ham radio farewell',
        '"Clear" indicates the QSO is ending',
      ],
      explanation:
        '"73" is the ham radio way to say "best regards" or "goodbye." It dates back to telegraph codes. The station going "clear" indicates they\'re done transmitting.',
      qGroups: ['QSO'],
      nextStep: 'user-closing',
      delay: 3500,
    },

    // Step 8: User closes the QSO
    {
      id: 'user-closing',
      speaker: 'user',
      type: 'closing',
      text: '73, Franz! Thanks for the QSO. [CALLSIGN] clear.',
      options: [
        {
          id: 'friendly-close',
          text: 'Thanks so much, Franz! Great talking with you. 73 and hope to hear you again. [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Excellent closing! Friendly, grateful, and properly formatted.',
        },
        {
          id: 'standard-close',
          text: '73, Franz. Thanks for the QSO. [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Good standard closing. Short, sweet, and proper.',
        },
        {
          id: 'too-brief',
          text: '73.',
          isCorrect: false,
          feedback:
            'A bit too brief! Thank them for the QSO and give your callsign when going clear.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: '73',
          message: 'Include 73 (best regards) when closing',
          hint: 'Say "73" to wish them well',
          severity: 'warning',
        },
      ],
      hints: [
        'Thank them for the QSO',
        'Say 73 (best regards)',
        'End with your callsign and "clear"',
      ],
      explanation:
        'A proper closing thanks the other operator, includes 73, and ends with your callsign. Now you\'ve completed your first QSO!',
      nextStep: null,
      delay: 2000,
    },
  ],
};
