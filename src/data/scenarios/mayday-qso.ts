/**
 * MAYDAY Emergency Call Handling Scenario
 *
 * Teaches how to properly respond when hearing a MAYDAY call.
 * Key principles:
 * - Immediate recognition of distress traffic
 * - Correct acknowledgement format
 * - Asking only essential questions
 * - Discipline and listening
 * - Standing by appropriately
 */

import type { Scenario } from '../../types';

export const maydayQsoScenario: Scenario = {
  id: 'mayday-qso',
  title: 'MAYDAY Emergency Call',
  description:
    'Learn how to correctly respond when hearing a MAYDAY distress call. Practice immediate recognition, proper acknowledgement, asking only essential questions, and maintaining frequency discipline.',
  category: 'casual',
  difficulty: 3,
  duration: 5,
  objectives: [
    'Recognize a MAYDAY distress call immediately',
    'Stop all other transmissions',
    'Acknowledge the MAYDAY call correctly',
    'Ask only essential questions',
    'Maintain frequency discipline',
  ],
  qGroupsCovered: ['QRL', 'QSK', 'QRX', 'QTH', 'QRT'],
  otherCallsign: 'SY AURORA',
  otherName: 'Sailing Vessel Aurora',
  otherQth: 'Adriatic Sea',

  startStep: 'mayday-call',

  steps: [
    // Step 1: MAYDAY call heard
    {
      id: 'mayday-call',
      speaker: 'other',
      type: 'cq',
      text: 'MAYDAY MAYDAY MAYDAY. This is sailing vessel Aurora, sailing vessel Aurora, sailing vessel Aurora. MAYDAY. Position 44 degrees 52 minutes North, 13 degrees 47 minutes East. We are taking on water and require immediate assistance. Two persons on board. Over.',
      hints: [
        'MAYDAY is the international distress signal - highest priority',
        'The vessel gives position, nature of emergency, and persons aboard',
        'This is real emergency traffic - respond if you can assist',
      ],
      explanation:
        'MAYDAY (from French "m\'aider" - help me) is the most serious distress call. It\'s repeated three times, followed by vessel identification three times, then "MAYDAY" again, position, nature of distress, and number of persons.',
      qGroups: ['QTH'],
      nextStep: 'user-acknowledge',
      delay: 6000,
    },

    // Step 2: User acknowledges the MAYDAY
    {
      id: 'user-acknowledge',
      speaker: 'user',
      type: 'exchange',
      text: 'MAYDAY Aurora, MAYDAY Aurora. This is [CALLSIGN]. Received your MAYDAY. I am copying you. Over.',
      expectedPattern: '.*MAYDAY.*Aurora.*|.*Aurora.*MAYDAY.*',
      options: [
        {
          id: 'correct-ack',
          text: 'MAYDAY Aurora, MAYDAY Aurora. This is [CALLSIGN]. Received your MAYDAY. I am copying you. Over.',
          isCorrect: true,
          feedback: 'Correct MAYDAY acknowledgement format. You let them know help is listening.',
        },
        {
          id: 'short-ack',
          text: 'Aurora, this is [CALLSIGN], I copy your MAYDAY. Standing by.',
          isCorrect: true,
          feedback: 'Acceptable acknowledgement. The distress station knows someone heard them.',
        },
        {
          id: 'too-casual',
          text: 'Aurora, hi there, what\'s happening? Do you need help?',
          isCorrect: false,
          feedback: 'Too casual for MAYDAY. Use proper distress communication format.',
        },
      ],
      validation: [
        {
          type: 'pattern',
          value: 'MAYDAY|Aurora|copy|receiv',
          message: 'Acknowledge the MAYDAY properly',
          hint: 'Use "MAYDAY Aurora" and confirm you received the call',
          severity: 'error',
        },
      ],
      hints: [
        'Say "MAYDAY" followed by the vessel name',
        'Identify yourself',
        'Confirm you received their distress call',
        'Keep it short and clear',
      ],
      explanation:
        'When acknowledging a MAYDAY, address the vessel with "MAYDAY [vessel name]" to confirm you\'re responding to the distress call. Let them know you\'re copying (receiving) them.',
      qGroups: ['QSK'],
      nextStep: 'distress-response',
      delay: 3000,
    },

    // Step 3: Distress vessel responds
    {
      id: 'distress-response',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], Aurora. Thank you. We have contacted Coast Guard on channel 16. Can you relay our position to any nearby vessels? We are 12 nautical miles southwest of Rovinj, Croatia.',
      hints: [
        'They have contacted Coast Guard - proper authorities notified',
        'They request relay assistance',
        'They give more location details',
      ],
      explanation:
        'The distress vessel has contacted proper authorities (Coast Guard). They\'re asking you to help relay their position. This is a legitimate request you can assist with.',
      qGroups: ['QTH'],
      nextStep: 'user-confirm-relay',
      delay: 4000,
    },

    // Step 4: User confirms willingness to help
    {
      id: 'user-confirm-relay',
      speaker: 'user',
      type: 'exchange',
      text: 'Aurora, [CALLSIGN]. Understood. I will relay your position: 12 nautical miles southwest of Rovinj. Is Coast Guard en route? Over.',
      options: [
        {
          id: 'confirm-relay',
          text: 'Aurora, [CALLSIGN]. Understood. I will relay your position: 12 nautical miles southwest of Rovinj, Croatia. Is Coast Guard responding? Over.',
          isCorrect: true,
          feedback: 'Good. You confirmed the position and asked one essential question.',
        },
        {
          id: 'just-confirm',
          text: 'Aurora, [CALLSIGN]. Copy your position. Standing by to relay. Over.',
          isCorrect: true,
          feedback: 'Good. Short and confirms you will assist.',
        },
        {
          id: 'too-many-questions',
          text: 'Aurora, what happened? How big is the leak? What kind of boat are you? How long can you stay afloat?',
          isCorrect: false,
          feedback: 'Too many questions. Only ask what is essential. They need to focus on their emergency.',
        },
      ],
      hints: [
        'Confirm you understood their request',
        'Repeat critical information (position)',
        'Ask only essential questions',
        'Don\'t overwhelm them with questions',
      ],
      explanation:
        'In distress situations, keep communications minimal and essential. Repeat back critical information to confirm accuracy. Only ask questions that directly help the rescue.',
      qGroups: ['QTH', 'QRX'],
      nextStep: 'distress-update',
      delay: 3000,
    },

    // Step 5: Distress vessel provides update
    {
      id: 'distress-update',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], Aurora. Coast Guard confirms they are dispatching. Estimated 30 minutes. We are pumping but taking water faster. Will keep this frequency monitored. Please ask all stations to keep frequency clear.',
      hints: [
        'Help is on the way - 30 minutes',
        'Situation is serious but being managed',
        'They request frequency be kept clear',
      ],
      explanation:
        'The distress vessel provides a status update. Help is coming. They request the frequency be kept clear for emergency traffic. This is your cue to help enforce frequency discipline.',
      qGroups: ['QRL', 'QRX'],
      nextStep: 'user-broadcast',
      delay: 4000,
    },

    // Step 6: User helps clear frequency
    {
      id: 'user-broadcast',
      speaker: 'user',
      type: 'exchange',
      text: 'All stations, all stations. This is [CALLSIGN]. MAYDAY in progress. Sailing vessel Aurora in distress, 12 miles southwest of Rovinj. All stations please keep this frequency clear for emergency traffic. [CALLSIGN].',
      options: [
        {
          id: 'proper-broadcast',
          text: 'All stations, all stations. This is [CALLSIGN]. MAYDAY in progress. Vessel Aurora in distress southwest of Rovinj. Please keep frequency clear for emergency traffic. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Excellent. You broadcast the situation and requested frequency discipline.',
        },
        {
          id: 'short-broadcast',
          text: 'All stations, MAYDAY traffic in progress. Keep this frequency clear. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good. Short but effective.',
        },
        {
          id: 'no-broadcast',
          text: '[Say nothing - just monitor]',
          isCorrect: false,
          feedback: 'You were asked to help keep the frequency clear. A brief broadcast helps other stations know.',
        },
      ],
      hints: [
        'Address all stations',
        'Announce MAYDAY traffic in progress',
        'Give brief situation summary',
        'Request frequency be kept clear',
      ],
      explanation:
        'When asked to help keep a frequency clear during an emergency, make a brief broadcast to inform other stations. This prevents well-meaning stations from interfering with emergency communications.',
      qGroups: ['QRL', 'QRT'],
      nextStep: 'other-station-asks',
      delay: 3500,
    },

    // Step 7: Another station asks questions
    {
      id: 'other-station-asks',
      speaker: 'other',
      type: 'exchange',
      text: 'Station calling about MAYDAY, this is I4XXX. What is happening? Can you give more details? I am near Trieste.',
      hints: [
        'Another station heard your broadcast',
        'They\'re asking for information',
        'Keep response brief - don\'t start chatting',
      ],
      explanation:
        'Other stations may hear your broadcast and want information. Provide only essential details and remind them to keep the frequency clear.',
      qGroups: [],
      nextStep: 'user-brief-response',
      delay: 3000,
    },

    // Step 8: User provides brief response
    {
      id: 'user-brief-response',
      speaker: 'user',
      type: 'exchange',
      text: 'I4XXX, [CALLSIGN]. Vessel Aurora taking water, 12 miles SW Rovinj. Coast Guard en route. Please monitor only, keep frequency clear. [CALLSIGN].',
      options: [
        {
          id: 'brief-info',
          text: 'I4XXX, [CALLSIGN]. Vessel taking water, 12 miles SW Rovinj. Coast Guard responding. Monitor only please, keep frequency clear.',
          isCorrect: true,
          feedback: 'Perfect. Brief essential information, reminder to monitor only.',
        },
        {
          id: 'redirect',
          text: 'I4XXX, MAYDAY traffic. Keep frequency clear, monitor only. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good. Direct and maintains discipline.',
        },
        {
          id: 'long-explanation',
          text: 'I4XXX, so there\'s this sailing boat called Aurora and they\'re sinking somewhere near Croatia, the Coast Guard is coming but it might take 30 minutes...',
          isCorrect: false,
          feedback: 'Too long. Keep emergency communications brief and clear.',
        },
      ],
      hints: [
        'Keep it brief',
        'Give only essential facts',
        'Remind them to keep frequency clear',
        'Don\'t start a conversation',
      ],
      explanation:
        'When other stations inquire, provide brief essential information and remind them of the emergency. Do not engage in extended conversation.',
      qGroups: ['QRL'],
      nextStep: 'rescue-arrives',
      delay: 3000,
    },

    // Step 9: Rescue update
    {
      id: 'rescue-arrives',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], Aurora. Coast Guard vessel now in sight. They are approaching. Thank you for your assistance. We will switch to channel 16 for coordination. Aurora clear on this frequency.',
      hints: [
        'Rescue has arrived',
        'They are switching to Coast Guard channel',
        'The emergency on this frequency is concluding',
      ],
      explanation:
        'The Coast Guard has arrived. The distress vessel is switching to the proper maritime channel for rescue coordination. The emergency traffic on this amateur frequency is concluding.',
      qGroups: ['QRT'],
      nextStep: 'user-final',
      delay: 4000,
    },

    // Step 10: User acknowledges conclusion
    {
      id: 'user-final',
      speaker: 'user',
      type: 'closing',
      text: 'Aurora, [CALLSIGN]. Glad help arrived. Good luck and safe rescue. All stations, MAYDAY traffic concluded on this frequency. [CALLSIGN] clear.',
      options: [
        {
          id: 'proper-close',
          text: 'Aurora, [CALLSIGN]. Glad help arrived. Good luck. All stations, MAYDAY traffic concluded. Frequency clear. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Excellent. Brief acknowledgement to vessel, announcement that emergency is concluded.',
        },
        {
          id: 'short-close',
          text: 'Aurora, good luck. All stations, MAYDAY concluded. [CALLSIGN] clear.',
          isCorrect: true,
          feedback: 'Good. Brief and professional.',
        },
        {
          id: 'too-casual',
          text: 'Whew, glad that\'s over! So everyone, we can go back to normal now...',
          isCorrect: false,
          feedback: 'Maintain professional demeanor even when emergency concludes.',
        },
      ],
      hints: [
        'Acknowledge the distress vessel briefly',
        'Announce that MAYDAY traffic is concluded',
        'Release the frequency for normal use',
      ],
      explanation:
        'You handled a MAYDAY situation correctly: immediate acknowledgement, relaying information, maintaining frequency discipline, and professional conduct throughout. These skills could help save lives.',
      qGroups: ['QRT'],
      nextStep: null,
      delay: 3000,
    },
  ],
};
