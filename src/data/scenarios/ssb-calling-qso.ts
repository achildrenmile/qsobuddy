/**
 * 2m SSB Calling Frequency QSO Scenario
 *
 * Teaches correct use of 2m SSB calling frequencies (144.300 MHz).
 * Key principles:
 * - Use calling frequency only for initial contact
 * - Immediately QSY after making contact
 * - Keep calling frequency clear for others
 * - Proper QSY procedure and frequency agreement
 */

import type { Scenario } from '../../types';

export const ssbCallingQsoScenario: Scenario = {
  id: 'ssb-calling-qso',
  title: '2m SSB Calling Frequency',
  description:
    'Learn correct use of 2m SSB calling frequencies. Practice making initial contact on 144.300 MHz and immediately moving to another frequency for the actual QSO - keeping the calling frequency clear for others.',
  category: 'casual',
  difficulty: 2,
  duration: 5,
  objectives: [
    'Use the calling frequency only for initial contact',
    'Suggest and agree on a QSY frequency',
    'Move off the calling frequency promptly',
    'Complete the QSO on the new frequency',
    'Understand why calling frequencies must stay clear',
  ],
  qGroupsCovered: ['QSY', 'QTH', 'QSB', 'QSL', 'QRT'],
  otherCallsign: 'DL3SSB',
  otherName: 'Wolfgang',
  otherGender: 'male',
  otherQth: 'Nuremberg',

  startStep: 'cq-call',

  steps: [
    // Step 1: You hear a CQ call on 144.300
    {
      id: 'cq-call',
      speaker: 'other',
      type: 'cq',
      text: 'CQ CQ CQ on 144.300, this is DL3SSB, Delta Lima Three Sierra Sierra Bravo, calling CQ on 2 meter SSB and standing by.',
      hints: [
        '144.300 MHz is the 2m SSB calling frequency in Region 1',
        'CQ calls on the calling frequency should be answered promptly',
        'After contact, both stations should QSY to another frequency',
      ],
      explanation:
        '144.300 MHz is the international 2m SSB calling frequency. Operators use it to make initial contact, then immediately move to another frequency for the actual QSO. This keeps the calling frequency available for others.',
      qGroups: [],
      nextStep: 'user-answer',
      delay: 5000,
    },

    // Step 2: User answers the CQ
    {
      id: 'user-answer',
      speaker: 'user',
      type: 'exchange',
      text: 'DL3SSB, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
      options: [
        {
          id: 'correct-answer',
          text: 'DL3SSB, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
          isCorrect: true,
          feedback: 'Good! Short and clear - exactly right for a calling frequency.',
        },
        {
          id: 'too-long',
          text: 'DL3SSB, good evening! This is [CALLSIGN], [CALLSIGN_PHONETIC], calling from [QTH]. How do you copy?',
          isCorrect: false,
          feedback: 'Too long for the calling frequency! Just give your callsign - save the details for after QSY.',
        },
      ],
      hints: [
        'Keep it short on the calling frequency',
        'Just their callsign and yours is enough',
        'Details come after you move off frequency',
      ],
      explanation:
        'On a calling frequency, keep your initial response brief. Just identify yourself so they know someone is answering. The detailed exchange happens after you QSY.',
      qGroups: [],
      nextStep: 'other-acknowledge',
      delay: 2500,
    },

    // Step 3: Other station acknowledges and suggests QSY
    {
      id: 'other-acknowledge',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], DL3SSB. Good evening! QSY 144.325? I say again, QSY to 144.325 MHz.',
      hints: [
        'They suggest moving to 144.325 MHz',
        'QSY means "change frequency"',
        'You should confirm the frequency before moving',
      ],
      explanation:
        'The other station immediately suggests a QSY frequency. This is correct procedure - do not start a conversation on the calling frequency. The frequency is repeated for clarity.',
      qGroups: ['QSY'],
      nextStep: 'user-confirm-qsy',
      delay: 3500,
    },

    // Step 4: User confirms the QSY
    {
      id: 'user-confirm-qsy',
      speaker: 'user',
      type: 'exchange',
      text: 'QSL, QSY 144.325. See you there. [CALLSIGN].',
      options: [
        {
          id: 'confirm-qsy',
          text: 'QSL, QSY 144.325. See you there. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Perfect! You confirmed the frequency and indicated you\'ll move there.',
        },
        {
          id: 'suggest-different',
          text: 'QSY 144.350 instead? I have QRM on .325. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Also good! It\'s fine to suggest an alternative if you have interference.',
        },
        {
          id: 'start-chatting',
          text: 'Great to meet you! I\'m in [QTH], running 50 watts into a yagi...',
          isCorrect: false,
          feedback: 'No! Don\'t start the QSO on the calling frequency. Confirm QSY first, then move.',
        },
      ],
      hints: [
        'Confirm the QSY frequency',
        'Keep it brief - just acknowledge and move',
        'You can suggest an alternative frequency if needed',
      ],
      explanation:
        'Always confirm the QSY frequency before moving. This ensures both stations go to the same frequency. A brief "QSL, see you there" is sufficient.',
      qGroups: ['QSY', 'QSL'],
      nextStep: 'other-confirms',
      delay: 3000,
    },

    // Step 5: Other station confirms and clears calling frequency
    {
      id: 'other-confirms',
      speaker: 'other',
      type: 'exchange',
      text: 'QSL, 144.325. DL3SSB QSY.',
      hints: [
        'They confirm and clear the calling frequency',
        'Both stations now move to 144.325',
        'The calling frequency is now free for others',
      ],
      explanation:
        'With both stations having confirmed, you both tune to the new frequency. The entire exchange on the calling frequency took only seconds - this is how it should be.',
      qGroups: ['QSY'],
      nextStep: 'qsy-pause',
      delay: 2000,
    },

    // Step 6: Brief pause while QSY happens
    {
      id: 'qsy-pause',
      speaker: 'user',
      type: 'exchange',
      text: '[Both stations tune to 144.325 MHz...]',
      options: [
        {
          id: 'tune',
          text: '[Tune to 144.325 MHz]',
          isCorrect: true,
          feedback: 'You\'ve moved to the new frequency.',
        },
      ],
      hints: [
        'Change your frequency to 144.325 MHz',
      ],
      explanation:
        'After agreeing on the QSY frequency, both stations tune their radios. A moment later, one station calls to re-establish contact on the new frequency.',
      qGroups: [],
      nextStep: 'other-calls-new-freq',
      delay: 2000,
    },

    // Step 7: Other station calls on new frequency
    {
      id: 'other-calls-new-freq',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], [CALLSIGN], this is DL3SSB on 144.325. How do you copy?',
      hints: [
        'They\'re calling you on the new frequency',
        'Now you can have your actual QSO',
        'Give them a signal report and introduction',
      ],
      explanation:
        'On the new frequency, the station that suggested QSY typically calls first. Now you can have a proper QSO without blocking the calling frequency.',
      qGroups: [],
      nextStep: 'user-reply-new-freq',
      delay: 3500,
    },

    // Step 8: User replies with full exchange
    {
      id: 'user-reply-new-freq',
      speaker: 'user',
      type: 'exchange',
      text: 'DL3SSB, [CALLSIGN]. Good evening Wolfgang! You are 5 and 9 here in [QTH]. Name is [NAME]. Thanks for the QSY.',
      options: [
        {
          id: 'full-exchange',
          text: 'DL3SSB, [CALLSIGN]. Good evening! You are 5 and 9 here in [QTH]. Name is [NAME]. Thanks for the QSY.',
          isCorrect: true,
          feedback: 'Excellent! Now you can have a proper exchange with signal report, name, and QTH.',
        },
        {
          id: 'with-conditions',
          text: 'DL3SSB, [CALLSIGN]. You are 5 and 7 with some QSB. Name is [NAME], QTH is [QTH]. Over.',
          isCorrect: true,
          feedback: 'Good! Mentioning QSB (fading) if you notice it is helpful information.',
        },
        {
          id: 'too-brief',
          text: '5 and 9.',
          isCorrect: false,
          feedback: 'Too brief for a casual QSO! Now that you\'re off the calling frequency, you can take your time.',
        },
      ],
      hints: [
        'Now you can give a full exchange',
        'Include signal report, name, and QTH',
        'Take your time - you\'re not on the calling frequency anymore',
      ],
      explanation:
        'On the working frequency, you can have a relaxed QSO. Give your signal report, name, and location. This is what the calling frequency procedure protects - the ability for everyone to have proper QSOs.',
      qGroups: ['QTH', 'QSB'],
      nextStep: 'other-exchange',
      delay: 4000,
    },

    // Step 9: Other station continues QSO
    {
      id: 'other-exchange',
      speaker: 'other',
      type: 'exchange',
      text: 'Thanks [NAME]! You\'re also 5 and 9 here in Nuremberg, nice signal. I\'m running 50 watts into a 9-element yagi. We have good conditions on 2 meters today! What\'s your setup?',
      hints: [
        'They share their equipment info',
        'Typical 2m SSB topics: antennas, power, conditions',
        'Share something about your station',
      ],
      explanation:
        '2m SSB operators often discuss equipment because antenna and power significantly affect 2m performance. This technical chat is normal and expected.',
      qGroups: [],
      nextStep: 'user-chat',
      delay: 4500,
    },

    // Step 10: User continues conversation
    {
      id: 'user-chat',
      speaker: 'user',
      type: 'exchange',
      text: 'I\'m running about 25 watts into a small yagi here. Conditions are good today. First time working you, Wolfgang!',
      options: [
        {
          id: 'share-setup',
          text: 'I\'m running about 25 watts into a small yagi here. Conditions do seem good today! First time working you, Wolfgang.',
          isCorrect: true,
          feedback: 'Nice! Sharing equipment info and being friendly.',
        },
        {
          id: 'brief-chat',
          text: 'Just a small setup here, 25 watts. Good conditions for sure. Over.',
          isCorrect: true,
          feedback: 'Good, keeping it conversational.',
        },
      ],
      hints: [
        'Share some info about your setup',
        'Keep the conversation going naturally',
        '2m SSB is often used for semi-local contacts',
      ],
      explanation:
        '2m SSB QSOs are often friendly chats between operators who may work each other regularly. The band supports local and regional contacts, especially with good antennas.',
      qGroups: [],
      nextStep: 'other-closing',
      delay: 3500,
    },

    // Step 11: Other station prepares to close
    {
      id: 'other-closing',
      speaker: 'other',
      type: 'exchange',
      text: 'Very nice, [NAME]! Well, I\'ll let you go. Thanks for answering my CQ and for the nice QSO. Hope to work you again soon on 2 meters. 73 and good DX! DL3SSB.',
      hints: [
        'They\'re wrapping up the QSO',
        'Send 73 and your callsign',
        'Proper closing on the working frequency',
      ],
      explanation:
        'A friendly closing on the working frequency. Notice this is where the actual QSO happens - not on the calling frequency. The calling frequency was only used for a few seconds.',
      qGroups: ['QRT'],
      nextStep: 'user-closing',
      delay: 4000,
    },

    // Step 12: User closes
    {
      id: 'user-closing',
      speaker: 'user',
      type: 'closing',
      text: 'Thanks Wolfgang! Great QSO. 73 and hope to catch you again. [CALLSIGN] clear.',
      options: [
        {
          id: 'friendly-close',
          text: 'Thanks Wolfgang! Great QSO. 73 and hope to catch you again soon. [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Perfect closing! You successfully completed a proper 2m SSB QSO with correct calling frequency procedure.',
        },
        {
          id: 'standard-close',
          text: '73 Wolfgang, thanks for the contact. [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Good standard closing.',
        },
        {
          id: 'return-to-calling',
          text: '73! Going back to 144.300 to listen. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Also good - you can return to the calling frequency to monitor for more activity.',
        },
      ],
      hints: [
        'Thank them for the QSO',
        'Send 73',
        'Give your callsign when closing',
      ],
      explanation:
        'You\'ve completed a proper 2m SSB QSO! Key learning: the calling frequency (144.300) was only used for about 10 seconds to make initial contact. The actual QSO happened on 144.325, keeping the calling frequency clear for others. This discipline allows many operators to make contacts efficiently.',
      qGroups: ['QRT'],
      nextStep: null,
      delay: 3000,
    },
  ],
};
