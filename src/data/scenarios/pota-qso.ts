/**
 * POTA (Parks on the Air) QSO Scenario
 *
 * POTA QSOs are faster-paced than casual QSOs since activators
 * are trying to make many contacts. This scenario teaches:
 * - Recognizing a POTA CQ call
 * - Quick exchange format (signal report + state/province)
 * - Park reference numbers
 * - Efficient QSO completion
 */

import type { Scenario } from '../../types';

export const potaQsoScenario: Scenario = {
  id: 'pota-qso',
  title: 'POTA - Parks on the Air',
  description:
    'Learn how to contact a POTA activator. These QSOs are quicker than casual ones - the activator is trying to work many stations from a park.',
  category: 'pota',
  difficulty: 2,
  duration: 4,
  objectives: [
    'Recognize a POTA CQ call',
    'Understand park reference numbers (K-####)',
    'Complete a quick signal exchange',
    'Know what "hunter" and "activator" mean',
  ],
  qGroupsCovered: ['QSL', 'QRZ', 'QSY'],
  otherCallsign: 'OE8ABC/P',
  otherName: 'Maria',
  otherGender: 'female',
  otherQth: 'Nationalpark Hohe Tauern, Kärnten',
  reference: 'OE-0001',

  startStep: 'pota-cq',

  steps: [
    // Step 1: POTA activator calls CQ
    {
      id: 'pota-cq',
      speaker: 'other',
      type: 'directed_cq',
      text: 'CQ POTA, CQ POTA, this is OE8ABC/P activating OE-0001, Oscar Echo Zero Zero Zero One, Nationalpark Hohe Tauern. QRZ?',
      hints: [
        '"CQ POTA" is a directed call for Parks on the Air hunters',
        'OE-0001 is the POTA park reference number',
        'QRZ means "who is calling?"',
      ],
      explanation:
        'POTA activators call "CQ POTA" to attract hunters (stations trying to contact parks). The park reference (OE-0001) is important for logging. OE- parks are in Austria.',
      qGroups: ['QRZ'],
      nextStep: 'user-pota-answer',
      delay: 3500,
    },

    // Step 2: User answers the POTA call
    {
      id: 'user-pota-answer',
      speaker: 'user',
      type: 'answer',
      text: '[CALLSIGN]',
      expectedPattern: '.+',
      options: [
        {
          id: 'just-call',
          text: '[CALLSIGN]',
          isCorrect: true,
          feedback:
            'Perfect! In POTA, you typically just give your callsign. The activator has a pileup to work through.',
        },
        {
          id: 'phonetic-call',
          text: '[CALLSIGN_PHONETIC]',
          isCorrect: true,
          feedback: 'Great! Phonetics help in crowded conditions or weak signals.',
        },
        {
          id: 'full-call',
          text: 'OE8ABC/P, this is [CALLSIGN], [CALLSIGN_PHONETIC]',
          isCorrect: true,
          feedback:
            'This works, but in POTA you can be brief - just your callsign is fine since they know you\'re calling them.',
        },
      ],
      validation: [],
      hints: [
        'In POTA, just give your callsign - keep it short',
        'The activator has many stations waiting',
        'Phonetics are helpful but not required for a quick call',
      ],
      explanation:
        'POTA exchanges are quick. Unlike casual QSOs, you usually just give your callsign. The activator controls the pace.',
      nextStep: 'pota-exchange',
      delay: 1500,
    },

    // Step 3: Activator gives signal report
    {
      id: 'pota-exchange',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], you\'re 5-9 in Kärnten. You\'re in my log for OE-0001!',
      hints: [
        'POTA activators give quick signal reports',
        'They often confirm you\'re in the log immediately',
      ],
      explanation:
        'POTA activators work efficiently. They give a signal report and often confirm the log entry right away. Some may ask for your state/province.',
      qGroups: [],
      nextStep: 'user-pota-exchange',
      delay: 2500,
    },

    // Step 4: User responds with their info
    {
      id: 'user-pota-exchange',
      speaker: 'user',
      type: 'exchange',
      text: 'Thanks! You\'re 5-9 in [STATE]. Good luck with the activation!',
      options: [
        {
          id: 'full-exchange',
          text: 'Thanks! You\'re 5-9 in [STATE]. Good luck with the activation!',
          isCorrect: true,
          feedback:
            'Excellent! Quick exchange with report and state - exactly what POTA activators need.',
        },
        {
          id: 'short-exchange',
          text: 'Roger, 5-9. Thanks for the park!',
          isCorrect: true,
          feedback: 'Good and quick! Though including your state helps their logging.',
        },
        {
          id: 'long-chat',
          text: 'Great to work you! You\'re 5-9 here in [STATE]. How\'s the weather in the Hohe Tauern? What radio are you running?',
          isCorrect: false,
          feedback:
            'Too long for POTA! Save the chat for casual QSOs - the activator has a pileup waiting.',
        },
      ],
      validation: [
        {
          type: 'pattern',
          value: '(5|five).*(9|nine)|59|5-9',
          message: 'Give them a signal report',
          hint: 'Include a signal report like 5-9',
          severity: 'warning',
        },
      ],
      hints: [
        'Keep it quick - give your signal report and state',
        'POTA activators need to work many stations',
        'A quick "good luck" is friendly but don\'t chat',
      ],
      explanation:
        'POTA exchanges are efficient: signal report and state. Don\'t tie up the frequency - other hunters are waiting.',
      nextStep: 'pota-qsl',
      delay: 1500,
    },

    // Step 5: Activator confirms and moves on
    {
      id: 'pota-qsl',
      speaker: 'other',
      type: 'confirm',
      text: 'QSL, 73! QRZ?',
      hints: [
        'QSL confirms the contact',
        'QRZ means they\'re ready for the next caller',
        '73 is best regards/goodbye',
      ],
      explanation:
        'The activator confirms with "QSL" (I confirm), says quick 73, and immediately calls "QRZ?" for the next station. This keeps the pileup moving.',
      qGroups: ['QSL', 'QRZ'],
      nextStep: 'user-pota-close',
      delay: 2000,
    },

    // Step 6: User signs clear
    {
      id: 'user-pota-close',
      speaker: 'user',
      type: 'closing',
      text: '73!',
      options: [
        {
          id: 'quick-73',
          text: '73!',
          isCorrect: true,
          feedback: 'Perfect! Quick and clean. The activator is already calling the next station.',
        },
        {
          id: 'thanks-73',
          text: 'Thanks, 73!',
          isCorrect: true,
          feedback: 'Good! Short and sweet.',
        },
        {
          id: 'long-goodbye',
          text: 'Thanks so much for the activation, Maria. Great to add another park to my log. 73 and hope to catch you at another park!',
          isCorrect: false,
          feedback:
            'Way too long! The activator has already moved on. Save the long goodbyes for casual QSOs.',
        },
      ],
      hints: [
        'Just a quick 73 is all you need',
        'The activator is already calling for the next station',
      ],
      explanation:
        'You\'ve completed a POTA QSO! These are quick but rewarding. As a hunter, you\'ll get credit for contacting this park in the POTA program.',
      nextStep: null,
      delay: 1000,
    },
  ],
};
