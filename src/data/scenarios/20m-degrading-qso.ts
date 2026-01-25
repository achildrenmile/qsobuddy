/**
 * 20m QSO with Degrading Conditions Scenario
 *
 * Teaches adapting to worsening band conditions and graceful QSO termination.
 * Key principles:
 * - Recognizing signal degradation
 * - Adjusting speaking speed (QRS)
 * - Deciding when to wrap up
 * - Professional sign-off under difficult conditions
 */

import type { Scenario } from '../../types';

export const twentyMeterDegradingQsoScenario: Scenario = {
  id: '20m-degrading-qso',
  title: '20m QSO with Degrading Conditions',
  description:
    'Learn to adapt when band conditions deteriorate during a QSO. Start with good signals, experience gradual fading and noise, adjust your communication style, and conclude professionally when conditions become too difficult.',
  category: 'casual',
  difficulty: 3,
  duration: 5,
  objectives: [
    'Recognize signs of degrading conditions',
    'Adjust speaking speed when needed',
    'Decide when to wrap up a QSO',
    'Sign off professionally under difficult conditions',
    'Use appropriate Q-codes for conditions',
  ],
  qGroupsCovered: ['QSB', 'QRM', 'QRN', 'QRS', 'QTH', 'QSL', 'QRT'],
  otherCallsign: 'VK3BDX',
  otherName: 'Bruce',
  otherGender: 'male',
  otherQth: 'Melbourne, Australia',

  startStep: 'strong-cq',

  steps: [
    // Step 1: Hear a strong CQ from Australia
    {
      id: 'strong-cq',
      speaker: 'other',
      type: 'cq',
      text: 'CQ CQ CQ, this is VK3BDX, Victor Kilo Three Bravo Delta X-ray, calling CQ twenty meters and standing by.',
      hints: [
        'This is a strong, clear signal from Australia',
        'VK3 is the prefix for Victoria, Australia',
        '20 meters is great for long-distance contacts',
        'The signal is excellent right now - 5 by 9',
      ],
      explanation:
        '20 meters (14 MHz) is one of the most popular HF bands for DX (long-distance) contacts. When conditions are good, signals can be very strong. This VK3 station in Melbourne is coming in loud and clear.',
      qGroups: [],
      nextStep: 'user-answers',
      delay: 5000,
    },

    // Step 2: User answers the CQ
    {
      id: 'user-answers',
      speaker: 'user',
      type: 'exchange',
      text: 'VK3BDX, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
      options: [
        {
          id: 'correct-answer',
          text: 'VK3BDX, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
          isCorrect: true,
          feedback: 'Perfect! Clear and with phonetics for the DX station.',
        },
        {
          id: 'with-greeting',
          text: 'VK3BDX, good evening! This is [CALLSIGN], [CALLSIGN_PHONETIC], calling.',
          isCorrect: true,
          feedback: 'Good! A friendly greeting is always welcome on a strong signal.',
        },
        {
          id: 'no-phonetics',
          text: 'VK3BDX, this is [CALLSIGN].',
          isCorrect: true,
          feedback: 'Acceptable on a strong signal, but phonetics are always helpful for DX.',
        },
      ],
      hints: [
        'The signal is strong, but use phonetics for a DX contact',
        'Address the station and give your call clearly',
        'Australia is a nice DX catch from Europe!',
      ],
      explanation:
        'When answering a DX CQ, always use phonetics. Even on strong signals, propagation can change quickly, and the DX station may be working a pileup.',
      qGroups: [],
      nextStep: 'good-reply',
      delay: 3000,
    },

    // Step 3: Strong reply from VK
    {
      id: 'good-reply',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], good evening! You\'re 5 and 9 plus into Melbourne. Great signal! Name here is Bruce, Bravo Romeo Uniform Charlie Echo. What\'s your QTH? VK3BDX.',
      hints: [
        '5 and 9 plus means excellent signal strength',
        'Bruce in Melbourne is hearing you very well',
        'He\'s asking for your location (QTH)',
        'This is the start of a nice ragchew',
      ],
      explanation:
        'A "5 and 9 plus" report means your signal is strong and clear with extra margin. This is ideal for a longer QSO. Bruce is friendly and wants to chat - typical of VK operators!',
      qGroups: ['QTH'],
      nextStep: 'user-exchange',
      delay: 5000,
    },

    // Step 4: User gives their info
    {
      id: 'user-exchange',
      speaker: 'user',
      type: 'exchange',
      text: 'Bruce, you\'re also 5 and 9 here - beautiful signal from Melbourne! Name is [NAME] and QTH is [QTH]. First time working VK3. Back to you.',
      options: [
        {
          id: 'full-exchange',
          text: 'Bruce, you\'re also 5 and 9 here - beautiful signal from Melbourne! Name is [NAME] and QTH is [QTH]. First time working VK3. Back to you.',
          isCorrect: true,
          feedback: 'Excellent! Full exchange with signal report, name, and QTH.',
        },
        {
          id: 'shorter-exchange',
          text: 'Thanks Bruce, 5 and 9 here too. Name is [NAME], QTH [QTH]. VK3BDX from [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good! Efficient but complete exchange.',
        },
      ],
      hints: [
        'Give a signal report, your name, and QTH',
        'The band is good now - enjoy the contact!',
        'Be conversational while conditions allow',
      ],
      explanation:
        'With excellent conditions, you can have a relaxed exchange. Report, name, and QTH are the basics. Mentioning it\'s your first VK3 contact adds a personal touch.',
      qGroups: ['QTH', 'QSL'],
      nextStep: 'first-fade',
      delay: 4000,
    },

    // Step 5: First signs of fading
    {
      id: 'first-fade',
      speaker: 'other',
      type: 'exchange',
      text: '[Slight flutter on signal] Great to work you [NAME]! So you\'re in [QTH]... [brief fade] ...that\'s quite a path. I\'m running 100 watts to a 3-element yagi. Getting a bit of QSB here now... you\'re down to about 5 and 7. How copy? VK3BDX.',
      hints: [
        'Notice the slight flutter - QSB is starting',
        'Signal has dropped from 5-9+ to 5-7',
        'Bruce is noting the changing conditions',
        'The band is starting to shift',
      ],
      explanation:
        'QSB (fading) often starts subtly. Bruce notices the change and reports your signal has dropped. This is a warning sign that conditions may continue to deteriorate. 20m can change quickly!',
      qGroups: ['QSB'],
      nextStep: 'user-acknowledges-qsb',
      delay: 6000,
    },

    // Step 6: User acknowledges the QSB
    {
      id: 'user-acknowledges-qsb',
      speaker: 'user',
      type: 'exchange',
      text: 'QSL Bruce, you\'re also getting some QSB here - you were 5-9 but now about 5-7. Still good copy though. I\'m running [setup]. The band seems to be shifting a bit. [CALLSIGN].',
      options: [
        {
          id: 'acknowledge-qsb',
          text: 'QSL Bruce, you\'re also getting some QSB here - you were 5-9 but now about 5-7. Still good copy though. Running 100 watts here too. Band seems to be shifting. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good! Acknowledging the QSB and keeping the exchange going while you can.',
        },
        {
          id: 'brief-acknowledgment',
          text: 'Roger Bruce, noticing QSB here too. You\'re 5-7 now. Still readable. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good - keeping it shorter as conditions change is smart.',
        },
        {
          id: 'ignore-qsb',
          text: 'Thanks Bruce, nice to work you! What antennas do you have? Over.',
          isCorrect: false,
          feedback: 'You should acknowledge the QSB - it\'s important to share condition reports with DX stations.',
        },
      ],
      hints: [
        'Report the QSB you\'re observing too',
        'Update your signal report for him',
        'Keep the exchange moving - conditions may worsen',
      ],
      explanation:
        'When conditions start changing, it\'s important to acknowledge it. This helps both operators gauge how much time they might have for the QSO.',
      qGroups: ['QSB', 'QSL'],
      nextStep: 'conditions-worsen',
      delay: 4000,
    },

    // Step 7: Conditions noticeably worse
    {
      id: 'conditions-worsen',
      speaker: 'other',
      type: 'exchange',
      text: '[Signal fading more, some noise] [CALLSIGN]... QSL on the QSB... [fade]... you\'re down to about... 4 by 5 now... also getting some QRN here... [static crash]... storms to the north... might need to... QRS... if this continues... VK3... BDX...',
      hints: [
        'Signal has dropped significantly - 4 by 5',
        'QRN (atmospheric noise) is adding to the problem',
        'Bruce is suggesting QRS (slow down) may be needed',
        'The QSO is becoming more difficult',
      ],
      explanation:
        'Multiple factors are now affecting the QSO: QSB (fading), QRN (atmospheric noise from storms), and weakening signals. When conditions deteriorate this much, it\'s time to consider wrapping up or at least simplifying the exchange.',
      qGroups: ['QSB', 'QRN', 'QRS'],
      nextStep: 'user-decides',
      delay: 6000,
    },

    // Step 8: User decides how to proceed
    {
      id: 'user-decides',
      speaker: 'user',
      type: 'exchange',
      text: 'VK3BDX... Bruce... QSL... you\'re also 4 by 5 here... with QSB... suggest we exchange 73s while we still have copy... [CALLSIGN]...',
      options: [
        {
          id: 'suggest-closing',
          text: 'VK3BDX... Bruce... QSL... you\'re also 4 by 5 here with QSB... suggest we exchange 73s while we still have copy... [CALLSIGN]...',
          isCorrect: true,
          feedback: 'Wise decision! Ending while you still have readable copy ensures a complete QSO.',
        },
        {
          id: 'try-qrs',
          text: 'VK3BDX... Bruce... copy... will QRS... you\'re 4 by 5... let\'s try to continue... [CALLSIGN]...',
          isCorrect: true,
          feedback: 'You can try, but be prepared to wrap up quickly if it gets worse.',
        },
        {
          id: 'keep-going',
          text: 'VK3BDX, Bruce, yes getting QSB here too. So tell me about your station setup! What rig are you running?',
          isCorrect: false,
          feedback: 'Not a good choice - the band is closing fast. Extended chat now risks losing the QSO entirely.',
        },
      ],
      hints: [
        'Conditions are deteriorating - consider wrapping up',
        'It\'s better to end cleanly than lose the contact',
        'Suggest 73s while you can still copy each other',
        'QRS (slowing down) might help, but the band may be closing',
      ],
      explanation:
        'A key skill is recognizing when to wrap up. Ending while you still have copy ensures you complete the QSO properly. Trying to extend a QSO as the band closes often results in a "lost" contact.',
      qGroups: ['QSB', 'QRS'],
      nextStep: 'bruce-agrees',
      delay: 4000,
    },

    // Step 9: Bruce agrees to close
    {
      id: 'bruce-agrees',
      speaker: 'other',
      type: 'exchange',
      text: '[Weak signal, fading] [CALLSIGN]... QSL... good idea... [fade]... band is definitely going... thanks for the QSO... [NAME]... great to work... [QTH]... 73 and hope to... catch you again... when conditions are better... VK3... BDX... [static]...',
      hints: [
        'Bruce agrees it\'s time to close',
        'He\'s expressing thanks while he can',
        'Signal is weak but still copyable',
        'Exchange 73s now before it fades completely',
      ],
      explanation:
        'Bruce agrees conditions are failing and it\'s time to close. He squeezes in thanks and hopes to work you again. This is professional operating - recognizing when to end gracefully rather than fighting the band.',
      qGroups: ['QSL', 'QRT'],
      nextStep: 'user-closing',
      delay: 5000,
    },

    // Step 10: User sends final 73
    {
      id: 'user-closing',
      speaker: 'user',
      type: 'closing',
      text: 'VK3BDX... Bruce... 73... thanks for the QSO... good DX... [CALLSIGN]... clear...',
      options: [
        {
          id: 'quick-73',
          text: 'VK3BDX... Bruce... 73... thanks... good DX... [CALLSIGN]...',
          isCorrect: true,
          feedback: 'Perfect! Brief but complete closing while you still have copy.',
        },
        {
          id: 'with-hope',
          text: 'VK3BDX... 73 Bruce... hope to work you again... [CALLSIGN] clear...',
          isCorrect: true,
          feedback: 'Good - quick closing with hope for future contact.',
        },
        {
          id: 'too-long',
          text: 'VK3BDX, Bruce, it was really great working you despite the conditions! Thanks so much for the nice QSO. Hope to catch you again when 20m is in better shape. 73 and all the best to you in Melbourne!',
          isCorrect: false,
          feedback: 'Too long! With conditions failing, keep it brief or risk not getting your 73 through.',
        },
      ],
      hints: [
        'Keep it brief - conditions are poor',
        'Essential elements: their call, 73, your call',
        'Don\'t risk a long transmission that may not copy',
      ],
      explanation:
        'When closing under deteriorating conditions, be brief. Get the essential elements through: acknowledge them, send 73, and give your call. A long-winded close risks being lost to QSB.',
      qGroups: ['QRT'],
      nextStep: 'final-73',
      delay: 3500,
    },

    // Step 11: Bruce's final
    {
      id: 'final-73',
      speaker: 'other',
      type: 'exchange',
      text: '[Very weak, barely copyable] ...[CALLSIGN]... 73... [NAME]... VK3... [fade into noise]...',
      hints: [],
      explanation:
        'Bruce gets his final 73 through just as the band closes. Perfect timing! You completed a proper QSO despite deteriorating conditions. This is exactly how to handle a band closing - recognize it, adapt, and close gracefully. Many operators hold on too long and end with an incomplete contact.',
      qGroups: ['QRT'],
      nextStep: null,
      delay: 4000,
    },
  ],
};
