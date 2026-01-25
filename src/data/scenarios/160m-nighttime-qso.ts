/**
 * 160m Nighttime QSO Scenario
 *
 * Teaches patience, listening skills, and top-band etiquette.
 * Key principles:
 * - Careful listening before calling
 * - Slow speaking rate
 * - Multiple repeats due to weak signals
 * - Essential information only
 * - Patience with difficult conditions
 */

import type { Scenario } from '../../types';

export const topBandNighttimeQsoScenario: Scenario = {
  id: '160m-nighttime-qso',
  title: '160m Nighttime QSO',
  description:
    'Learn the patient, careful operating style required on 160 meters - the "top band." Practice working very weak signals, handling high noise levels, and exchanging essential information through difficult conditions.',
  category: 'casual',
  difficulty: 4,
  duration: 6,
  objectives: [
    'Listen carefully before transmitting',
    'Speak slowly and clearly',
    'Ask for repeats when needed',
    'Keep exchanges brief but complete',
    'Exercise patience with weak signals',
  ],
  qGroupsCovered: ['QSB', 'QRN', 'QRS', 'QRZ', 'QSL', 'QRT'],
  otherCallsign: 'G4TPB',
  otherName: 'Arthur',
  otherGender: 'male',
  otherQth: 'Cornwall, England',

  startStep: 'weak-cq',

  steps: [
    // Step 1: Hear a weak CQ
    {
      id: 'weak-cq',
      speaker: 'other',
      type: 'cq',
      text: '[Very weak, fading signal] ...Q... Q... C... Q... this is... Golf... Four... Tango... Papa... Bravo... G4TPB... calling... CQ... on... one... sixty... meters... and... standing... by...',
      hints: [
        'This is a very weak signal - listen carefully',
        '160m signals are often barely above the noise',
        'The station is G4TPB calling CQ',
        'Notice the slow, deliberate pace - this is normal for 160m',
      ],
      explanation:
        '160 meters (1.8-2.0 MHz) is called "top band" and is the most challenging amateur HF band. Signals are often very weak, noise levels high, and patience essential. The slow calling pace helps copy through the noise.',
      qGroups: ['QSB', 'QRN'],
      nextStep: 'user-listens',
      delay: 8000,
    },

    // Step 2: User decides to listen more or call
    {
      id: 'user-listens',
      speaker: 'user',
      type: 'exchange',
      text: '[Listen carefully to confirm the callsign before calling...]',
      options: [
        {
          id: 'listen-more',
          text: '[Wait and listen for another CQ to confirm the callsign]',
          isCorrect: true,
          feedback: 'Good instinct! On 160m, confirming what you heard before calling is wise.',
        },
        {
          id: 'call-now',
          text: 'G4TPB, this is [CALLSIGN].',
          isCorrect: true,
          feedback: 'You\'re confident you copied correctly. Let\'s see if he hears you.',
        },
      ],
      hints: [
        'On 160m, it\'s wise to confirm you copied the callsign correctly',
        'Waiting for another CQ helps verify',
        'But if propagation is short, calling now may be best',
      ],
      explanation:
        'On 160m, signals can fade quickly. If you\'re confident you heard the callsign, calling promptly may be wise. If unsure, wait for a repeat. Both approaches have merit.',
      qGroups: [],
      nextStep: 'second-cq',
      delay: 3000,
    },

    // Step 3: Station calls CQ again (clearer this time)
    {
      id: 'second-cq',
      speaker: 'other',
      type: 'cq',
      text: '[Signal slightly stronger] CQ... CQ... CQ... this is... G4TPB... Golf... Four... Tango... Papa... Bravo... in Cornwall... calling CQ... one sixty... and listening...',
      hints: [
        'The signal is a bit stronger now - QSB working in your favor',
        'You can clearly hear G4TPB in Cornwall',
        'This is your chance to call',
        'Speak slowly and clearly when you call',
      ],
      explanation:
        'QSB (fading) on 160m can work both ways - signals strengthen and weaken. When the signal peaks, that\'s often the best time to call. The station is clearly G4TPB in Cornwall, England.',
      qGroups: ['QSB'],
      nextStep: 'user-calls',
      delay: 7000,
    },

    // Step 4: User calls the station
    {
      id: 'user-calls',
      speaker: 'user',
      type: 'exchange',
      text: 'G4TPB... G4TPB... this is... [CALLSIGN]... [CALLSIGN_PHONETIC]... calling...',
      options: [
        {
          id: 'slow-call',
          text: 'G4TPB... G4TPB... this is... [CALLSIGN]... [CALLSIGN_PHONETIC]... calling...',
          isCorrect: true,
          feedback: 'Perfect! Slow, clear, with phonetics. Exactly right for 160m.',
        },
        {
          id: 'normal-speed',
          text: 'G4TPB, this is [CALLSIGN], [CALLSIGN_PHONETIC].',
          isCorrect: true,
          feedback: 'Acceptable, but on 160m even slower is often better. Let\'s see if he copies.',
        },
        {
          id: 'too-fast',
          text: 'G4TPB [CALLSIGN] [CALLSIGN]',
          isCorrect: false,
          feedback: 'Too fast for 160m conditions! Slow down and use phonetics - weak signals need clarity.',
        },
      ],
      hints: [
        'Speak slowly - much slower than normal',
        'Give your callsign twice with phonetics',
        'Pause between elements',
        'Let him copy through the noise',
      ],
      explanation:
        'On 160m, speaking slowly is essential. QRS (slow down) is the default mode. Give your callsign multiple times with phonetics. The other station is straining to hear you through the noise.',
      qGroups: ['QRS'],
      nextStep: 'partial-copy',
      delay: 4000,
    },

    // Step 5: Other station has partial copy
    {
      id: 'partial-copy',
      speaker: 'other',
      type: 'exchange',
      text: '[Weak, with QRN crashes] Station calling... I have... Oscar... Echo... Eight... something... please... repeat... your... call... QRZ?... G4TPB...',
      hints: [
        'He heard OE8 but missed the rest',
        'QRZ means "who is calling me?"',
        'Repeat your callsign slowly and clearly',
        'This is normal on 160m - patience is key',
      ],
      explanation:
        'Partial copy is very common on 160m. He heard the first part (OE8) but needs the rest. QRZ is asking for your callsign. Repeat slowly and don\'t be frustrated - this is normal top band operating.',
      qGroups: ['QRZ', 'QRN'],
      nextStep: 'user-repeats-call',
      delay: 6000,
    },

    // Step 6: User repeats callsign
    {
      id: 'user-repeats-call',
      speaker: 'user',
      type: 'exchange',
      text: 'G4TPB... my call is... [CALLSIGN]... I say again... [CALLSIGN_PHONETIC]... [CALLSIGN]...',
      options: [
        {
          id: 'patient-repeat',
          text: 'G4TPB... my call is... [CALLSIGN]... I say again... [CALLSIGN_PHONETIC]... [CALLSIGN]...',
          isCorrect: true,
          feedback: 'Excellent patience! Multiple repeats with phonetics - perfect for top band.',
        },
        {
          id: 'confirm-partial',
          text: 'G4TPB... you have OE8 correct... full call is... [CALLSIGN]... [CALLSIGN_PHONETIC]...',
          isCorrect: true,
          feedback: 'Good technique - confirming what he got right and adding what he missed.',
        },
      ],
      hints: [
        'Repeat your full callsign with phonetics',
        'Be patient - this is normal',
        'Speaking slowly helps him copy',
        'Multiple repeats are expected on 160m',
      ],
      explanation:
        'On 160m, expect to repeat your callsign several times. Don\'t get frustrated - the other operator is working hard to copy you through the noise. Patience is essential.',
      qGroups: ['QRS'],
      nextStep: 'full-copy',
      delay: 4500,
    },

    // Step 7: Other station now has full copy
    {
      id: 'full-copy',
      speaker: 'other',
      type: 'exchange',
      text: '[Signal fading in and out] [CALLSIGN]... QSL... good evening... you are... four... by... two... here... lot of... QRN... tonight... name is... Arthur... in Cornwall... how copy?... G4TPB...',
      hints: [
        'He copied your call - QSL confirms',
        '4 by 2 means readability 4, strength 2 - very weak',
        'Arthur is in Cornwall, England',
        'He mentions QRN - atmospheric noise',
      ],
      explanation:
        'A 4x2 report means readable but weak (4 on readability, 2 on strength). This is typical for 160m. Note Arthur keeps it brief - essential information only. QRN (atmospheric noise) is always a factor on top band.',
      qGroups: ['QSL', 'QRN', 'QSB'],
      nextStep: 'user-exchange',
      delay: 7000,
    },

    // Step 8: User exchanges information
    {
      id: 'user-exchange',
      speaker: 'user',
      type: 'exchange',
      text: 'G4TPB... Arthur... you are... three... by... one... here... very weak... but readable... name is... [NAME]... QTH is... [QTH]... how copy?... [CALLSIGN]...',
      options: [
        {
          id: 'brief-exchange',
          text: 'G4TPB... Arthur... you are... three... by... one... very weak... but readable... name... [NAME]... QTH... [QTH]... [CALLSIGN]...',
          isCorrect: true,
          feedback: 'Perfect! Essential information only, spoken slowly. Classic 160m style.',
        },
        {
          id: 'with-qrn-mention',
          text: 'G4TPB... QSL Arthur... three by one here... much QRN... name [NAME]... QTH [QTH]... G4TPB from [CALLSIGN]...',
          isCorrect: true,
          feedback: 'Good - mentioning the QRN and keeping it brief. Well done.',
        },
        {
          id: 'too-much-info',
          text: 'G4TPB, good evening Arthur! Great to work you on top band. You\'re 3 by 1 here. I\'m [NAME] in [QTH], running 100 watts to a dipole...',
          isCorrect: false,
          feedback: 'Too much information for 160m conditions! Keep it brief - every extra word risks being lost in the noise.',
        },
      ],
      hints: [
        'Keep it very brief - essential info only',
        'Report, name, QTH - that\'s enough',
        'Speak slowly and clearly',
        'Don\'t add unnecessary details',
      ],
      explanation:
        'On 160m, brevity is essential. Report, name, QTH - that\'s the core exchange. Every extra word is another chance for something to be lost in the noise. Keep it essential.',
      qGroups: ['QRN'],
      nextStep: 'qsb-deep',
      delay: 5000,
    },

    // Step 9: Signal fades deeply
    {
      id: 'qsb-deep',
      speaker: 'other',
      type: 'exchange',
      text: '[Signal very weak, fading] [CALLSIGN]... QSL... [NAME]... in... [static]... copy... [static]... QS... B... deep... here... you are... fading... will... try... again... G4..T..P..B...',
      hints: [
        'The signal has faded significantly - deep QSB',
        'He\'s struggling to maintain contact',
        'This is typical 160m propagation',
        'Be patient and wait for the signal to return',
      ],
      explanation:
        'Deep QSB (fading) is a fact of life on 160m. Signals can drop into the noise for minutes at a time. Arthur is telling you the QSB is severe on his end. Patience is required.',
      qGroups: ['QSB'],
      nextStep: 'user-waits',
      delay: 6000,
    },

    // Step 10: User waits for signal to return
    {
      id: 'user-waits',
      speaker: 'user',
      type: 'exchange',
      text: '[Wait patiently for the signal to return...]',
      options: [
        {
          id: 'wait-patiently',
          text: '[Wait silently for the signal to return]',
          isCorrect: true,
          feedback: 'Correct! On 160m, sometimes silence and patience are the best response.',
        },
        {
          id: 'send-qsb',
          text: 'G4TPB... QSB... will wait... [CALLSIGN]...',
          isCorrect: true,
          feedback: 'Also good - a brief acknowledgment that you understand the situation.',
        },
        {
          id: 'keep-calling',
          text: 'G4TPB G4TPB G4TPB this is [CALLSIGN] how copy?',
          isCorrect: false,
          feedback: 'No - when the signal is in a deep fade, calling repeatedly won\'t help. Wait for conditions to improve.',
        },
      ],
      hints: [
        'When signals fade deeply, patience is key',
        'Calling repeatedly won\'t help',
        'Wait for propagation to improve',
        'A brief acknowledgment is okay',
      ],
      explanation:
        'When 160m signals fade into the noise, the only solution is patience. Keep listening - the signal will often return. Repeated calling doesn\'t help and may interfere with others.',
      qGroups: ['QSB'],
      nextStep: 'signal-returns',
      delay: 4000,
    },

    // Step 11: Signal returns
    {
      id: 'signal-returns',
      speaker: 'other',
      type: 'exchange',
      text: '[Signal returning, still weak] [CALLSIGN]... G4TPB... signal coming back... you are... three by two... now... better... thanks for... patience... 73?... G4TPB...',
      hints: [
        'The signal has returned somewhat',
        'He\'s thanking you for your patience',
        'He\'s suggesting closing with 73',
        'This is a successful 160m QSO',
      ],
      explanation:
        'The signal has recovered somewhat - typical QSB cycle. Arthur thanks you for patience (a valued virtue on 160m) and suggests closing. This has been a successful top band contact despite the challenging conditions.',
      qGroups: ['QSB'],
      nextStep: 'user-closing',
      delay: 5500,
    },

    // Step 12: User closes the QSO
    {
      id: 'user-closing',
      speaker: 'user',
      type: 'closing',
      text: 'G4TPB... Arthur... thanks for... the contact... good signal... now... 73... and good... DX... [CALLSIGN]... clear...',
      options: [
        {
          id: 'brief-73',
          text: 'G4TPB... Arthur... QSL... thanks... 73... good DX... [CALLSIGN]...',
          isCorrect: true,
          feedback: 'Perfect 160m closing - brief, clear, with 73. Well done!',
        },
        {
          id: 'with-thanks',
          text: 'G4TPB... Arthur... thanks for patience... 73... hope to work again... [CALLSIGN] clear...',
          isCorrect: true,
          feedback: 'Good - acknowledging the difficult conditions with thanks.',
        },
        {
          id: 'too-long',
          text: 'G4TPB, Arthur, fantastic to work you on 160! What an adventure. Thanks so much for your patience with the QSB and QRN...',
          isCorrect: false,
          feedback: 'Too long! The signal could fade again. On 160m, keep closings very brief.',
        },
      ],
      hints: [
        'Keep the closing very brief',
        'Signal could fade again any moment',
        '73 and callsign is sufficient',
        'Don\'t risk losing the QSO with a long close',
      ],
      explanation:
        'You\'ve completed a challenging 160m QSO! Key skills: listening carefully, speaking slowly, being patient with QSB and QRN, keeping exchanges brief, and accepting partial copy as normal. This is top band operating at its finest.',
      qGroups: ['QRT'],
      nextStep: 'other-final',
      delay: 4500,
    },

    // Step 13: Other station final
    {
      id: 'other-final',
      speaker: 'other',
      type: 'exchange',
      text: '[Signal fading again] [CALLSIGN]... 73... [NAME]... good... DX... G4TPB... QRT...',
      hints: [],
      explanation:
        'Arthur closes just as the signal begins to fade again - perfect timing. You\'ve made a successful 160m contact through challenging conditions. This is the magic of top band - every QSO is an achievement.',
      qGroups: ['QRT'],
      nextStep: null,
      delay: 4000,
    },
  ],
};
