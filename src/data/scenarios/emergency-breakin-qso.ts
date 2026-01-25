/**
 * Emergency / Priority Break-In QSO Scenario
 *
 * Teaches how to handle priority traffic interrupting a QSO.
 * Key principles:
 * - Immediate acknowledgement of break-in
 * - Yielding the frequency promptly
 * - Minimal chatter
 * - Discipline and priority handling
 */

import type { Scenario } from '../../types';

export const emergencyBreakinQsoScenario: Scenario = {
  id: 'emergency-breakin-qso',
  title: 'Emergency Break-In',
  description:
    'Learn how to handle priority or emergency traffic breaking into your QSO. Practice immediate acknowledgement, yielding the frequency, and maintaining discipline on the air.',
  category: 'casual',
  difficulty: 2,
  duration: 4,
  objectives: [
    'Recognize a priority break-in call',
    'Acknowledge immediately without delay',
    'Yield the frequency promptly',
    'Keep responses minimal and efficient',
    'Resume or end QSO appropriately',
  ],
  qGroupsCovered: ['QRL', 'QSK', 'QRX', 'QRT'],
  otherCallsign: 'DL5ABC',
  otherName: 'Hans',
  otherGender: 'male',
  otherQth: 'Munich',

  startStep: 'normal-qso',

  steps: [
    // Step 1: Normal QSO in progress
    {
      id: 'normal-qso',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], yes the weather here in Munich is quite nice today. About 20 degrees and sunny. How is it at your QTH? Over.',
      hints: [
        'You are in the middle of a normal casual QSO',
        'Hans is talking about the weather',
        'You are about to respond when something happens...',
      ],
      explanation:
        'This is a normal casual QSO in progress. You\'re having a friendly chat about weather when a priority situation will interrupt.',
      qGroups: [],
      nextStep: 'user-interrupted',
      delay: 3500,
    },

    // Step 2: User starts to respond but gets interrupted
    {
      id: 'user-interrupted',
      speaker: 'user',
      type: 'exchange',
      text: 'Hans, the weather here is also—',
      options: [
        {
          id: 'start-response',
          text: 'Hans, the weather here is also—',
          isCorrect: true,
          feedback: 'You start to respond, but you\'re about to be interrupted...',
        },
      ],
      hints: [
        'You begin your normal response',
        'But listen - someone is breaking in!',
      ],
      explanation:
        'You start your response normally, but a priority call is about to interrupt. Always be ready to stop transmitting when you hear "break" or "emergency".',
      nextStep: 'breakin-call',
      delay: 1500,
    },

    // Step 3: Emergency break-in call
    {
      id: 'breakin-call',
      speaker: 'other',
      type: 'exchange',
      text: 'BREAK BREAK! This is OE7EMG with priority traffic. Request immediate use of frequency.',
      hints: [
        '"BREAK BREAK" signals urgent/priority traffic',
        'OE7EMG is requesting the frequency for priority traffic',
        'You must acknowledge and yield immediately',
      ],
      explanation:
        '"BREAK" or "BREAK BREAK" is the international signal for priority traffic. When you hear this, stop transmitting immediately and acknowledge. This could be emergency or safety-related traffic.',
      qGroups: ['QRL'],
      nextStep: 'user-acknowledge',
      delay: 2500,
    },

    // Step 4: User acknowledges and yields
    {
      id: 'user-acknowledge',
      speaker: 'user',
      type: 'exchange',
      text: 'OE7EMG, acknowledged. Frequency is yours. [CALLSIGN] standing by.',
      expectedPattern: '.*OE7EMG.*|.*acknowledg.*|.*frequency.*',
      options: [
        {
          id: 'immediate-yield',
          text: 'OE7EMG, acknowledged. Frequency is yours. [CALLSIGN] standing by.',
          isCorrect: true,
          feedback: 'Perfect! Immediate acknowledgement and clear yield of the frequency.',
        },
        {
          id: 'short-yield',
          text: 'OE7EMG, go ahead. [CALLSIGN] QRX.',
          isCorrect: true,
          feedback: 'Good! Short and efficient. QRX indicates you\'re standing by.',
        },
        {
          id: 'ask-questions',
          text: 'OE7EMG, what\'s the emergency? What happened?',
          isCorrect: false,
          feedback: 'Don\'t ask questions - just yield immediately. They need the frequency now.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: 'OE7EMG',
          message: 'Acknowledge the breaking station',
          hint: 'Address OE7EMG directly',
          severity: 'error',
        },
      ],
      hints: [
        'Acknowledge immediately - no delay',
        'Yield the frequency clearly',
        'Keep it short - they need the frequency',
        'Don\'t ask questions',
      ],
      explanation:
        'When priority traffic breaks in, acknowledge immediately and yield without questions. Every second counts in emergencies. Use QRX to indicate you\'re standing by.',
      qGroups: ['QRX'],
      nextStep: 'emergency-traffic',
      delay: 2000,
    },

    // Step 5: Emergency station uses frequency
    {
      id: 'emergency-traffic',
      speaker: 'other',
      type: 'exchange',
      text: 'Thank you. OE7EMG calling any station. We have a injured hiker on Großglockner, position approximately 47.0742 North, 12.6947 East. Requesting relay to mountain rescue. Any station able to assist?',
      hints: [
        'This is genuine emergency traffic',
        'They need relay to mountain rescue',
        'Position coordinates are given',
        'Stay silent unless you can help',
      ],
      explanation:
        'This is real emergency traffic. The station needs help relaying to mountain rescue. If you cannot assist, remain silent. If you can help, respond. Otherwise, stay clear.',
      qGroups: [],
      nextStep: 'user-wait',
      delay: 5000,
    },

    // Step 6: User waits / Another station responds
    {
      id: 'user-wait',
      speaker: 'other',
      type: 'exchange',
      text: 'OE7EMG, this is OE2MRC, Mountain Rescue liaison. We copy your position. Dispatching team now. Please stand by on this frequency for coordination. All other stations please keep frequency clear.',
      hints: [
        'Mountain rescue has responded',
        'They request the frequency be kept clear',
        'Your role now is to stay silent',
        'The emergency is being handled',
      ],
      explanation:
        'The appropriate authority has responded. When asked to keep the frequency clear, do exactly that. Do not transmit unless directly addressed or unless you have critical information to add.',
      qGroups: ['QRL', 'QRT'],
      nextStep: 'user-silence',
      delay: 4500,
    },

    // Step 7: User maintains silence appropriately
    {
      id: 'user-silence',
      speaker: 'user',
      type: 'exchange',
      text: '[Remain silent - frequency is in emergency use]',
      options: [
        {
          id: 'stay-silent',
          text: '[Remain silent - do not transmit]',
          isCorrect: true,
          feedback: 'Correct! The frequency is being used for emergency coordination. Stay silent.',
        },
        {
          id: 'offer-help',
          text: 'OE7EMG, this is [CALLSIGN], can I help somehow?',
          isCorrect: false,
          feedback: 'Unless you have specific assistance to offer, stay silent. The professionals are handling it.',
        },
        {
          id: 'resume-qso',
          text: 'DL5ABC, should we QSY to another frequency?',
          isCorrect: false,
          feedback: 'Do not transmit on an emergency frequency. Wait for the all-clear.',
        },
      ],
      hints: [
        'The frequency is in emergency use',
        'Only transmit if you have critical information',
        'Wait for the all-clear',
      ],
      explanation:
        'During emergency operations, discipline is critical. Only transmit if you have essential information. Otherwise, stay completely silent and monitor.',
      qGroups: ['QRT'],
      nextStep: 'frequency-clear',
      delay: 3000,
    },

    // Step 8: Frequency cleared
    {
      id: 'frequency-clear',
      speaker: 'other',
      type: 'exchange',
      text: 'All stations, this is OE2MRC. Emergency traffic concluded. Rescue team en route. Thank you for keeping the frequency clear. Frequency is now released. 73.',
      hints: [
        'The emergency traffic is concluded',
        'The frequency has been released',
        'You may now resume normal operation',
        'It\'s polite to acknowledge briefly',
      ],
      explanation:
        'The emergency is handled and the frequency is released. You may now resume normal operation. A brief acknowledgement is appropriate.',
      qGroups: ['QRL'],
      nextStep: 'user-resume',
      delay: 4000,
    },

    // Step 9: User acknowledges and decides next action
    {
      id: 'user-resume',
      speaker: 'user',
      type: 'closing',
      text: 'OE2MRC, thank you. Good luck with the rescue. [CALLSIGN]. DL5ABC, Hans, are you still there?',
      options: [
        {
          id: 'thank-and-resume',
          text: 'OE2MRC, thank you. Good luck with the rescue. [CALLSIGN]. Hans, DL5ABC, are you still there?',
          isCorrect: true,
          feedback: 'Good! Brief thanks to the emergency station, then checking if your QSO partner is still available.',
        },
        {
          id: 'just-resume',
          text: 'DL5ABC, Hans, shall we continue? [CALLSIGN].',
          isCorrect: true,
          feedback: 'Acceptable - trying to resume the QSO.',
        },
        {
          id: 'qrt',
          text: 'This is [CALLSIGN] going QRT. 73 to all.',
          isCorrect: true,
          feedback: 'Also fine - you may choose to end your session after the interruption.',
        },
      ],
      hints: [
        'The frequency is now clear',
        'You may thank the emergency station briefly',
        'Try to resume your QSO or go QRT',
      ],
      explanation:
        'You handled the emergency break-in correctly: immediate acknowledgement, yielding without questions, maintaining silence during the emergency, and now resuming appropriately. This is exactly how priority traffic should be handled.',
      qGroups: ['QRT'],
      nextStep: null,
      delay: 2500,
    },
  ],
};
