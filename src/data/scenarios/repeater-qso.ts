/**
 * Repeater QSO Scenario
 *
 * Local repeater operation on VHF/UHF.
 * Teaches proper repeater etiquette:
 * - No CQ calls on repeaters
 * - Short, concise transmissions
 * - Proper break handling
 * - Polite local style
 */

import type { Scenario } from '../../types';

export const repeaterQsoScenario: Scenario = {
  id: 'repeater-qso',
  title: 'Local Repeater QSO',
  description:
    'Learn proper VHF/UHF repeater etiquette. Repeater QSOs are different from HF - they\'re shorter, more local, and follow specific conventions.',
  category: 'repeater',
  difficulty: 1,
  duration: 4,
  objectives: [
    'Call correctly on a repeater (no CQ)',
    'Keep transmissions short and concise',
    'Use proper repeater etiquette',
    'Handle breaks correctly',
    'End the QSO properly',
  ],
  qGroupsCovered: ['QTH', 'QRM', 'QRV', 'QSL', 'QRT'],
  otherCallsign: 'OE2XZR',
  otherName: 'Franz',
  otherGender: 'male',
  otherQth: 'Salzburg',

  startStep: 'repeater-call',

  steps: [
    // Step 1: Other station calls on repeater
    {
      id: 'repeater-call',
      speaker: 'other',
      type: 'cq',
      text: 'OE2XZR über Relais, ist jemand QRV?',
      hints: [
        'On repeaters, stations don\'t call CQ',
        'Instead they give their callsign and ask if anyone is listening',
        'QRV means "ready to communicate"',
      ],
      explanation:
        'On repeaters, we don\'t call CQ. Instead, operators announce their callsign and ask if anyone is QRV (ready/listening). This is more polite for local repeater use.',
      qGroups: ['QRV'],
      nextStep: 'user-answer',
      delay: 3000,
    },

    // Step 2: User answers
    {
      id: 'user-answer',
      speaker: 'user',
      type: 'answer',
      text: 'OE2XZR von [CALLSIGN], guten Abend.',
      expectedPattern: '^OE2XZR.+',
      options: [
        {
          id: 'correct-answer',
          text: 'OE2XZR von [CALLSIGN], guten Abend.',
          isCorrect: true,
          feedback: 'Perfect! Short and polite - exactly right for repeater operation.',
        },
        {
          id: 'with-greeting',
          text: 'OE2XZR von [CALLSIGN], guten Abend, wie geht\'s?',
          isCorrect: true,
          feedback: 'Good! Friendly and appropriate for local repeater chat.',
        },
        {
          id: 'too-formal',
          text: 'OE2XZR, OE2XZR, hier ist [CALLSIGN], [CALLSIGN_PHONETIC], rufe OE2XZR.',
          isCorrect: false,
          feedback: 'Too formal for repeater! On local repeaters, keep it short and simple.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: 'OE2XZR',
          message: 'Start with the other station\'s callsign',
          hint: 'Address them first: OE2XZR',
          severity: 'error',
        },
      ],
      hints: [
        'Keep it short - this is local repeater, not HF',
        'Address them, give your callsign, add a greeting',
      ],
      explanation:
        'On repeaters, answers are brief. Just give their callsign, yours, and a friendly greeting. No need for phonetics on a clear local signal.',
      nextStep: 'other-reply',
      delay: 2000,
    },

    // Step 3: Other station replies with greeting
    {
      id: 'other-reply',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], guten Abend! Hier ist Franz aus Salzburg. Signal ist gut, kein QRM. Wie ist dein QTH?',
      hints: [
        'They introduce themselves with name and location',
        'QRM means interference - they\'re saying the signal is clear',
        'QTH is your location',
      ],
      explanation:
        'Typical repeater exchange: name, location, and a quick signal report. QRM refers to man-made interference.',
      qGroups: ['QTH', 'QRM'],
      nextStep: 'user-exchange',
      delay: 3500,
    },

    // Step 4: User gives info
    {
      id: 'user-exchange',
      speaker: 'user',
      type: 'exchange',
      text: 'Hallo Franz! Hier ist [NAME] aus [QTH]. Signal auch bei mir gut reinkommend.',
      options: [
        {
          id: 'full-exchange',
          text: 'Hallo Franz! Hier ist [NAME] aus [QTH]. Signal auch bei mir gut reinkommend.',
          isCorrect: true,
          feedback: 'Excellent! Friendly, informative, and concise.',
        },
        {
          id: 'short-exchange',
          text: 'Danke Franz, [NAME] aus [QTH], Signal ist gut.',
          isCorrect: true,
          feedback: 'Good! Short and to the point.',
        },
        {
          id: 'too-long',
          text: 'Guten Abend Franz, vielen Dank für den Anruf. Mein Name ist [NAME] und ich befinde mich in [QTH]. Das Signal kommt sehr gut bei mir an, keine Störungen.',
          isCorrect: false,
          feedback: 'A bit too long for repeater. Keep transmissions short so others can break in.',
        },
      ],
      hints: [
        'Give your name and location',
        'Confirm signal quality',
        'Keep it brief',
      ],
      explanation:
        'Repeater QSOs are typically short. Give essential info and keep overs brief so other stations can use the repeater.',
      nextStep: 'other-chat',
      delay: 2000,
    },

    // Step 5: Other station asks about equipment/activity
    {
      id: 'other-chat',
      speaker: 'other',
      type: 'exchange',
      text: 'QSL, [NAME]. Bist du mobil oder von zu Hause QRV?',
      hints: [
        'QSL means "I confirm" or "understood"',
        'They\'re asking if you\'re mobile or at home',
      ],
      explanation:
        'QSL is often used as "roger" or "understood" in casual QSOs. Asking about mobile vs. home operation is common small talk.',
      qGroups: ['QSL', 'QRV'],
      nextStep: 'user-chat',
      delay: 2500,
    },

    // Step 6: User responds
    {
      id: 'user-chat',
      speaker: 'user',
      type: 'exchange',
      text: 'Bin von zu Hause QRV, mit einem Handfunkgerät am Fenster. Und du?',
      options: [
        {
          id: 'home-station',
          text: 'Bin von zu Hause QRV, mit einem Handfunkgerät am Fenster. Und du?',
          isCorrect: true,
          feedback: 'Great! Sharing info about your setup keeps the conversation going.',
        },
        {
          id: 'mobile',
          text: 'Bin gerade mobil unterwegs. Kurzer Stopp, daher nur ein kurzes QSO möglich.',
          isCorrect: true,
          feedback: 'Good! Letting them know you have limited time is polite.',
        },
        {
          id: 'minimal',
          text: 'Von zu Hause.',
          isCorrect: true,
          feedback: 'Valid, but you could add a bit more to the conversation.',
        },
      ],
      hints: [
        'Share a bit about your station or situation',
        'Keep it conversational but brief',
      ],
      explanation:
        'Local repeater chat is friendly and casual. Share a bit about your situation to keep the conversation natural.',
      nextStep: 'other-closing',
      delay: 2000,
    },

    // Step 7: Other station starts closing
    {
      id: 'other-closing',
      speaker: 'other',
      type: 'closing',
      text: 'Alles klar, [NAME]. Ich muss dann auch langsam QRT machen. Danke für das nette QSO. 73 und vielleicht bis bald wieder. OE2XZR.',
      hints: [
        'QRT means going off the air',
        '73 is the traditional ham farewell meaning "best regards"',
        'They end with their callsign',
      ],
      explanation:
        'When closing on a repeater, announce you\'re going QRT (off the air), thank them for the QSO, send 73, and give your callsign.',
      qGroups: ['QRT'],
      nextStep: 'user-closing',
      delay: 3000,
    },

    // Step 8: User closes
    {
      id: 'user-closing',
      speaker: 'user',
      type: 'closing',
      text: 'Danke Franz, war nett! 73, [CALLSIGN].',
      options: [
        {
          id: 'friendly-close',
          text: 'Danke auch, Franz! War nett mit dir zu plaudern. 73 und bis bald, [CALLSIGN].',
          isCorrect: true,
          feedback: 'Perfect closing! Friendly and proper.',
        },
        {
          id: 'short-close',
          text: 'Danke Franz, 73, [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good! Short and correct.',
        },
        {
          id: 'no-callsign',
          text: 'Danke, 73!',
          isCorrect: false,
          feedback: 'Always give your callsign when signing off.',
        },
      ],
      validation: [
        {
          type: 'contains',
          value: '73',
          message: 'Include 73 when closing',
          hint: 'Say 73 to wish them well',
          severity: 'warning',
        },
      ],
      hints: [
        'Thank them for the QSO',
        'Send 73 (best regards)',
        'End with your callsign',
      ],
      explanation:
        'A proper repeater closing: thank them, send 73, and give your callsign. Now you\'ve completed a proper repeater QSO!',
      nextStep: null,
      delay: 2000,
    },
  ],
};
