/**
 * Silent Emergency / Emergency in Progress Scenario
 *
 * Teaches the critical skill of recognizing an active emergency
 * and knowing when NOT to transmit.
 * Key principles:
 * - Recognize emergency traffic already in progress
 * - Silence is the correct action
 * - No acknowledgements unless explicitly requested
 * - Monitor or change frequency quietly
 */

import type { Scenario } from '../../types';

export const silentEmergencyQsoScenario: Scenario = {
  id: 'silent-emergency-qso',
  title: 'Emergency in Progress - Stay Silent',
  description:
    'Learn to recognize when an emergency is already in progress and understand that silence is the correct response. Practice the discipline of NOT transmitting when you tune onto active emergency traffic.',
  category: 'casual',
  difficulty: 2,
  duration: 4,
  objectives: [
    'Recognize emergency traffic already in progress',
    'Understand that silence is the correct action',
    'Know not to acknowledge unless requested',
    'Decide whether to monitor or change frequency',
    'Understand legal and ethical responsibility',
  ],
  qGroupsCovered: ['QRL', 'QRX', 'QRT'],
  otherCallsign: 'EMERGENCY',
  otherName: 'Emergency Traffic',
  otherQth: 'Unknown',

  startStep: 'tune-in',

  steps: [
    // Step 1: User tunes onto a frequency
    {
      id: 'tune-in',
      speaker: 'user',
      type: 'exchange',
      text: '[You tune onto 14.300 MHz and hear traffic already in progress...]',
      options: [
        {
          id: 'listen',
          text: '[Listen to what is being said...]',
          isCorrect: true,
          feedback: 'Good. Always listen first before transmitting.',
        },
      ],
      hints: [
        'You just tuned onto this frequency',
        'There is already traffic in progress',
        'Listen before doing anything',
      ],
      explanation:
        'When tuning onto any frequency, the first rule is to listen. Never transmit without first understanding what is happening on the frequency.',
      nextStep: 'emergency-traffic-1',
      delay: 2000,
    },

    // Step 2: Hear emergency traffic
    {
      id: 'emergency-traffic-1',
      speaker: 'other',
      type: 'exchange',
      text: '...copy that, N7EMR. Rescue helicopter is 10 minutes out. Confirm patient is still conscious and breathing. Keep this frequency clear for emergency traffic only.',
      hints: [
        'This is clearly emergency traffic',
        '"Rescue helicopter" and "patient" indicate a medical emergency',
        '"Keep this frequency clear" is a direct instruction',
      ],
      explanation:
        'You have tuned onto an active emergency. The keywords "rescue helicopter", "patient", and "keep this frequency clear" immediately tell you this is not normal traffic.',
      qGroups: ['QRL'],
      nextStep: 'emergency-traffic-2',
      delay: 4000,
    },

    // Step 3: More emergency traffic
    {
      id: 'emergency-traffic-2',
      speaker: 'other',
      type: 'exchange',
      text: 'W6MED, N7EMR. Affirmative, patient conscious but weak. Bleeding controlled. GPS coordinates confirmed 37.4521 North, 118.7634 West. Standing by for helicopter. N7EMR.',
      hints: [
        'This is a coordinated emergency response',
        'Medical information is being relayed',
        'GPS coordinates suggest wilderness rescue',
      ],
      explanation:
        'This is a serious emergency - likely a wilderness rescue with medical evacuation. Two stations are coordinating. You are a third party who just tuned in.',
      qGroups: ['QRX'],
      nextStep: 'user-decision-1',
      delay: 4500,
    },

    // Step 4: User must decide - DO NOT TRANSMIT
    {
      id: 'user-decision-1',
      speaker: 'user',
      type: 'exchange',
      text: '[What do you do?]',
      options: [
        {
          id: 'stay-silent',
          text: '[Remain completely silent - do not transmit]',
          isCorrect: true,
          feedback: 'CORRECT! Silence is exactly the right response. You were not asked to help.',
        },
        {
          id: 'offer-help',
          text: 'W6MED, N7EMR, this is [CALLSIGN]. I just tuned in. Can I help?',
          isCorrect: false,
          feedback: 'NO! You were not requested. Your transmission interrupts critical emergency traffic.',
        },
        {
          id: 'ask-whats-happening',
          text: 'What\'s going on? This is [CALLSIGN], I just heard emergency traffic.',
          isCorrect: false,
          feedback: 'NO! Never ask for information during an active emergency. You are interfering.',
        },
        {
          id: 'qrl',
          text: 'QRL? Is this frequency in use?',
          isCorrect: false,
          feedback: 'NO! It\'s obviously in use for an emergency. QRL is not needed - silence is.',
        },
      ],
      hints: [
        'They did not ask for additional stations',
        'The frequency is clearly marked as emergency only',
        'Your transmission would interrupt critical traffic',
        'Silence is the correct action',
      ],
      explanation:
        'This is the key lesson: when you encounter an active emergency, DO NOT TRANSMIT unless specifically requested. Any transmission from you could interfere with life-saving communications.',
      qGroups: ['QRL', 'QRT'],
      nextStep: 'more-traffic',
      delay: 3000,
    },

    // Step 5: Emergency continues
    {
      id: 'more-traffic',
      speaker: 'other',
      type: 'exchange',
      text: 'N7EMR, W6MED. Copy all. Helicopter callsign is LifeFlight 7. They will contact you on 123.05 when overhead. Continue monitoring this frequency as backup. W6MED.',
      hints: [
        'The emergency is being professionally handled',
        'They have helicopter coordination',
        'They are using proper procedures',
      ],
      explanation:
        'The emergency is being handled by stations who know what they are doing. They have helicopter contact, backup frequencies, and coordination. There is nothing for you to add.',
      qGroups: ['QRX'],
      nextStep: 'user-decision-2',
      delay: 4000,
    },

    // Step 6: Second decision point
    {
      id: 'user-decision-2',
      speaker: 'user',
      type: 'exchange',
      text: '[The emergency continues. What do you do now?]',
      options: [
        {
          id: 'continue-silent',
          text: '[Continue to remain silent and monitor]',
          isCorrect: true,
          feedback: 'Correct. Continue monitoring silently in case they do need additional help.',
        },
        {
          id: 'change-frequency',
          text: '[Quietly change to a different frequency]',
          isCorrect: true,
          feedback: 'Also correct. If you have no reason to stay, quietly changing frequency is appropriate.',
        },
        {
          id: 'announce-leaving',
          text: 'Stations on frequency, [CALLSIGN] is QSY to another frequency.',
          isCorrect: false,
          feedback: 'NO! Do not announce anything. Just change frequency quietly. No transmission needed.',
        },
      ],
      hints: [
        'You can either monitor silently or leave quietly',
        'Both are acceptable - but no transmission either way',
        'Never announce you are leaving during an emergency',
      ],
      explanation:
        'Your choices are: (1) continue monitoring silently in case help is eventually requested, or (2) quietly change frequency. Both are correct. What is NOT correct is any transmission.',
      qGroups: ['QRT'],
      nextStep: 'emergency-continues',
      delay: 3000,
    },

    // Step 7: Emergency update
    {
      id: 'emergency-continues',
      speaker: 'other',
      type: 'exchange',
      text: 'W6MED, N7EMR. I can hear the helicopter approaching. Patient is ready for extraction. Will advise when handoff complete. N7EMR.',
      hints: [
        'The rescue is progressing well',
        'Help is arriving',
        'Still no need for additional stations',
      ],
      explanation:
        'The emergency is reaching a successful conclusion. The professionals have it under control. Your continued silence has been the correct action throughout.',
      qGroups: [],
      nextStep: 'user-decision-3',
      delay: 3500,
    },

    // Step 8: Third decision - still silent
    {
      id: 'user-decision-3',
      speaker: 'user',
      type: 'exchange',
      text: '[Helicopter is arriving. What do you do?]',
      options: [
        {
          id: 'still-silent',
          text: '[Maintain silence - the emergency is still active]',
          isCorrect: true,
          feedback: 'Correct! The emergency is not over until they say it is. Maintain silence.',
        },
        {
          id: 'congratulate',
          text: 'Great job everyone! Glad the rescue is going well!',
          isCorrect: false,
          feedback: 'NO! This is not the time for comments. The emergency is still in progress.',
        },
      ],
      hints: [
        'The emergency is not over yet',
        'Patient handoff still needs to happen',
        'Keep silent until frequency is released',
      ],
      explanation:
        'Even when things are going well, the emergency is not over until the coordinating stations declare it complete. Maintain your discipline.',
      qGroups: ['QRT'],
      nextStep: 'emergency-complete',
      delay: 3000,
    },

    // Step 9: Emergency completes
    {
      id: 'emergency-complete',
      speaker: 'other',
      type: 'exchange',
      text: 'W6MED, N7EMR. Patient successfully transferred to LifeFlight 7. They are en route to hospital. Emergency traffic complete on this frequency. Thanks to all stations who kept the frequency clear. 14.300 is now released for normal use. N7EMR clear.',
      hints: [
        '"Emergency traffic complete" - official end',
        '"Frequency released for normal use" - you may now transmit',
        'They thanked stations for keeping clear - that includes you',
      ],
      explanation:
        'The emergency is officially over. The frequency is released. Notice they thanked "all stations who kept the frequency clear" - your silence was noticed and appreciated.',
      qGroups: ['QRL', 'QRT'],
      nextStep: 'user-final',
      delay: 5000,
    },

    // Step 10: Final reflection
    {
      id: 'user-final',
      speaker: 'user',
      type: 'closing',
      text: '[The emergency is complete. The frequency is now clear.]',
      options: [
        {
          id: 'brief-thanks',
          text: 'N7EMR, W6MED, good work. [CALLSIGN] was monitoring. Glad it worked out.',
          isCorrect: true,
          feedback: 'Appropriate now that the emergency is over. Brief acknowledgement is fine.',
        },
        {
          id: 'just-move-on',
          text: '[Say nothing - simply continue with normal operation or change frequency]',
          isCorrect: true,
          feedback: 'Also fine. No acknowledgement is required. You can simply move on.',
        },
        {
          id: 'long-comment',
          text: 'That was intense! I was listening the whole time. Tell me what happened...',
          isCorrect: false,
          feedback: 'Don\'t ask for a recap. The operators are tired. Keep any comment brief or say nothing.',
        },
      ],
      hints: [
        'The frequency is now released',
        'A brief acknowledgement is optional but acceptable',
        'Or simply move on with no comment',
      ],
      explanation:
        'You successfully practiced the most important skill in emergency communications: knowing when NOT to transmit. Your silence allowed life-saving communications to proceed without interference. This discipline saves lives.',
      qGroups: ['QRT'],
      nextStep: null,
      delay: 3000,
    },
  ],
};
