/**
 * Pirate / Unlicensed Station QSO Scenario
 *
 * Teaches how to handle encounters with stations that don't
 * properly identify or behave improperly.
 * Key principles:
 * - No confrontation
 * - No lecturing
 * - Clean, professional disengagement
 * - Legal responsibility awareness
 */

import type { Scenario } from '../../types';

export const pirateStationQsoScenario: Scenario = {
  id: 'pirate-station-qso',
  title: 'Unknown Station - Proper Disengagement',
  description:
    'Learn how to handle situations where another station fails to properly identify. Practice requesting callsigns and disengaging professionally when proper identification is not provided.',
  category: 'casual',
  difficulty: 2,
  duration: 4,
  objectives: [
    'Request proper station identification',
    'Recognize when identification is not forthcoming',
    'Disengage calmly and professionally',
    'Understand legal responsibility to identify',
    'Avoid confrontation or lecturing',
  ],
  qGroupsCovered: ['QRZ', 'QRM', 'QSL', 'QRT'],
  otherCallsign: '???',
  otherName: 'Unknown',
  otherQth: 'Unknown',

  startStep: 'unknown-call',

  steps: [
    // Step 1: Unknown station calls without proper ID
    {
      id: 'unknown-call',
      speaker: 'other',
      type: 'cq',
      text: 'Hey, anyone on frequency? Looking for a contact here.',
      hints: [
        'This station did not give a callsign',
        'All amateur stations must identify with their callsign',
        'You should request proper identification before proceeding',
      ],
      explanation:
        'Amateur radio regulations require stations to identify with their assigned callsign. A station that doesn\'t identify properly may be unlicensed or unaware of proper procedure.',
      qGroups: ['QRZ'],
      nextStep: 'user-request-id',
      delay: 3000,
    },

    // Step 2: User requests identification
    {
      id: 'user-request-id',
      speaker: 'user',
      type: 'exchange',
      text: 'Station calling, please identify with your callsign. This is [CALLSIGN].',
      expectedPattern: '.*callsign.*|.*QRZ.*',
      options: [
        {
          id: 'polite-request',
          text: 'Station calling, please identify with your callsign. This is [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good! A polite, professional request for identification.',
        },
        {
          id: 'use-qrz',
          text: 'QRZ? Please give your callsign. This is [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good use of QRZ to request identification.',
        },
        {
          id: 'just-respond',
          text: 'Hello, this is [CALLSIGN]. What is your callsign?',
          isCorrect: true,
          feedback: 'Acceptable, though asking for callsign more directly is preferred.',
        },
      ],
      validation: [
        {
          type: 'pattern',
          value: 'callsign|QRZ',
          message: 'Request their callsign',
          hint: 'Ask them to identify with their callsign',
          severity: 'error',
        },
      ],
      hints: [
        'Ask them to provide their callsign',
        'QRZ means "who is calling?"',
        'Always identify yourself as well',
      ],
      explanation:
        'When a station doesn\'t identify, politely request their callsign. This gives them a chance to correct their omission - they may simply be a new operator who forgot.',
      qGroups: ['QRZ'],
      nextStep: 'other-no-id',
      delay: 2500,
    },

    // Step 3: Other station still doesn't identify properly
    {
      id: 'other-no-id',
      speaker: 'other',
      type: 'exchange',
      text: 'Yeah, hi there! Name\'s Mike. What\'s your name? Nice signal you have.',
      hints: [
        'The station still has not provided a callsign',
        'Giving only a name is not proper identification',
        'You should request the callsign again, clearly',
      ],
      explanation:
        'The station provided a name but still no callsign. Amateur regulations require callsign identification, not just names. One more clear request is appropriate.',
      qGroups: [],
      nextStep: 'user-request-again',
      delay: 3000,
    },

    // Step 4: User requests callsign again
    {
      id: 'user-request-again',
      speaker: 'user',
      type: 'exchange',
      text: 'Mike, I need your callsign please. What is your amateur radio callsign? This is [CALLSIGN].',
      options: [
        {
          id: 'clear-request',
          text: 'Mike, I need your callsign please. What is your amateur radio callsign? This is [CALLSIGN].',
          isCorrect: true,
          feedback: 'Clear and direct request without being confrontational.',
        },
        {
          id: 'explain-why',
          text: 'Mike, please provide your callsign. I cannot continue without proper identification. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good - explaining you cannot continue is fair and professional.',
        },
        {
          id: 'accusatory',
          text: 'Are you even licensed? Give me your callsign right now!',
          isCorrect: false,
          feedback: 'Avoid accusations or demands. Stay calm and professional.',
        },
      ],
      hints: [
        'Request the callsign clearly one more time',
        'Stay calm and professional',
        'Avoid accusations or confrontation',
      ],
      explanation:
        'Give them one more clear opportunity to identify. Some operators may be new or nervous. Stay professional - there\'s no need for accusations.',
      qGroups: ['QRZ'],
      nextStep: 'other-deflects',
      delay: 2500,
    },

    // Step 5: Other station deflects or refuses
    {
      id: 'other-deflects',
      speaker: 'other',
      type: 'exchange',
      text: 'Oh, don\'t worry about that. Let\'s just chat! So where are you located?',
      hints: [
        'The station is avoiding identification',
        'This is a clear sign to disengage',
        'Do not continue the QSO without proper ID',
      ],
      explanation:
        'The station is deliberately avoiding identification. At this point, you have done your due diligence. It\'s time to disengage professionally.',
      qGroups: [],
      nextStep: 'user-disengage',
      delay: 3000,
    },

    // Step 6: User disengages professionally
    {
      id: 'user-disengage',
      speaker: 'user',
      type: 'closing',
      text: 'I\'m sorry, I cannot continue without proper identification. [CALLSIGN] going QRT on this contact.',
      options: [
        {
          id: 'professional-exit',
          text: 'I\'m sorry, I cannot continue without proper identification. [CALLSIGN] going QRT on this contact.',
          isCorrect: true,
          feedback: 'Perfect! Professional, clear, and without confrontation.',
        },
        {
          id: 'brief-exit',
          text: 'Unable to continue without callsign. [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Good. Brief and professional.',
        },
        {
          id: 'with-explanation',
          text: 'Without proper identification I must end this contact. [CALLSIGN] QRT.',
          isCorrect: true,
          feedback: 'Good. States the reason clearly without lecturing.',
        },
        {
          id: 'lecture',
          text: 'You need a license to operate! This is illegal! I\'m reporting you!',
          isCorrect: false,
          feedback: 'Avoid lecturing or threatening. Simply disengage professionally.',
        },
      ],
      validation: [
        {
          type: 'pattern',
          value: 'QRT|clear|end|cannot continue',
          message: 'Indicate you are ending the contact',
          hint: 'State that you are going QRT or ending the contact',
          severity: 'error',
        },
      ],
      hints: [
        'State clearly that you cannot continue',
        'Give your callsign',
        'Do not lecture or accuse',
        'Simply end the contact',
      ],
      explanation:
        'A professional exit: state you cannot continue, give your callsign, and end. No lectures, no accusations, no threats. You\'ve fulfilled your responsibility.',
      qGroups: ['QRT', 'QSL'],
      nextStep: 'other-reaction',
      delay: 2500,
    },

    // Step 7: Other station may react
    {
      id: 'other-reaction',
      speaker: 'other',
      type: 'exchange',
      text: 'Hey, come on! Don\'t be like that...',
      hints: [
        'They may try to continue the conversation',
        'You have already stated your position',
        'Simply do not respond further',
      ],
      explanation:
        'The station may try to continue or protest. You have already properly disengaged. There is no need to respond further or engage in argument.',
      qGroups: [],
      nextStep: 'user-silence',
      delay: 2500,
    },

    // Step 8: User maintains silence / final note
    {
      id: 'user-silence',
      speaker: 'user',
      type: 'closing',
      text: '[No response - remain silent]',
      options: [
        {
          id: 'stay-silent',
          text: '[Remain silent - do not respond]',
          isCorrect: true,
          feedback: 'Correct! You have already properly closed. No further response is needed.',
        },
        {
          id: 'repeat-close',
          text: '[CALLSIGN] clear, no further contact.',
          isCorrect: true,
          feedback: 'Acceptable if you feel the need to restate, but silence is also fine.',
        },
        {
          id: 'engage-again',
          text: 'Look, I\'m just trying to follow the rules here...',
          isCorrect: false,
          feedback: 'Don\'t get drawn back in. You\'ve made your position clear. Stay silent.',
        },
      ],
      hints: [
        'You have already closed the contact',
        'No further response is necessary',
        'Do not get drawn into argument',
      ],
      explanation:
        'You handled this professionally. You gave multiple opportunities for identification, then disengaged calmly when none was provided. This is exactly the correct approach - no confrontation, no lecturing, just professional radio operation.',
      qGroups: ['QRT'],
      nextStep: null,
      delay: 2000,
    },
  ],
};
