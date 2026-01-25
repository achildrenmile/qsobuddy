/**
 * Contest QSO Scenario (SSB)
 *
 * SSB Contest QSOs are fast-paced but spoken. Operators exchange
 * minimal information (typically signal report + exchange) to
 * maximize contacts. This scenario teaches:
 * - The rapid pace of SSB contesting
 * - Standard spoken contest exchanges
 * - The "Thanks, QRZ" pattern
 * - Why brevity matters
 */

import type { Scenario } from '../../types';

export const contestQsoScenario: Scenario = {
  id: 'contest-qso',
  title: 'Contest QSO (SSB)',
  description:
    'Experience the fast pace of SSB contesting. Exchanges are brief and standardized - every second counts when you\'re trying to make hundreds of contacts!',
  category: 'contest',
  difficulty: 3,
  duration: 3,
  objectives: [
    'Understand SSB contest exchange format',
    'Learn the rapid pace of phone contests',
    'Know what "exchange" means in contests',
    'Practice the "Thanks, QRZ" pattern',
  ],
  qGroupsCovered: ['QRZ', 'QSL'],
  otherCallsign: 'DL1A',
  otherName: 'Stefan', // Contest ops sometimes give names on SSB
  otherGender: 'male',
  otherQth: undefined, // QTH isn't part of this contest exchange

  startStep: 'contest-cq',

  steps: [
    // Step 1: Contest station CQs
    {
      id: 'contest-cq',
      speaker: 'other',
      type: 'cq',
      text: 'CQ Contest, CQ Contest, Delta Lima One Alpha, Contest!',
      hints: [
        'SSB contest CQs use phonetics for clarity',
        'They repeat "Contest" to stand out',
        'Big stations call CQ rapidly between contacts',
      ],
      explanation:
        'SSB contest CQs are short but use phonetics for the callsign. "Contest" at the end helps the CQ stand out on a busy band. Big contest stations may make over 3000 contacts in a weekend!',
      qGroups: [],
      nextStep: 'user-contest-call',
      delay: 2000,
    },

    // Step 2: User calls them
    {
      id: 'user-contest-call',
      speaker: 'user',
      type: 'answer',
      text: '[CALLSIGN_PHONETIC]',
      expectedPattern: '.+',
      options: [
        {
          id: 'phonetic',
          text: '[CALLSIGN_PHONETIC]',
          isCorrect: true,
          feedback:
            'Perfect! Phonetics help ensure your call is copied correctly the first time.',
        },
        {
          id: 'callsign-only',
          text: '[CALLSIGN]',
          isCorrect: true,
          feedback:
            'Works if conditions are good, but phonetics reduce the chance of a repeat request.',
        },
        {
          id: 'too-much',
          text: 'DL1A this is [CALLSIGN], [CALLSIGN_PHONETIC], calling you in the contest',
          isCorrect: false,
          feedback:
            'Too long for a contest! Just your callsign, preferably phonetic.',
        },
      ],
      validation: [],
      hints: [
        'Just your callsign - phonetic is best',
        'Contest operating is all about speed',
        'Every extra word costs time',
      ],
      explanation:
        'In SSB contests, you call with your callsign using phonetics. The contest station knows you\'re calling them - no need to say their call.',
      nextStep: 'contest-exchange-their',
      delay: 1000,
    },

    // Step 3: Contest station sends exchange
    {
      id: 'contest-exchange-their',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], you are five nine, zero zero five',
      hints: [
        'Five nine is the signal report (almost always 59 in contests)',
        'Zero zero five is the serial number (their 5th contact)',
        'The exchange format varies by contest',
      ],
      explanation:
        'Contest exchanges vary by contest type. This example uses serial numbers. Other contests exchange zones, states, power categories, or other info. Signal reports are almost always "five nine" - accurate reports don\'t matter in contests!',
      qGroups: [],
      nextStep: 'user-contest-exchange',
      delay: 1500,
    },

    // Step 4: User sends their exchange
    {
      id: 'user-contest-exchange',
      speaker: 'user',
      type: 'exchange',
      text: 'Five nine, zero one two',
      options: [
        {
          id: 'correct-exchange',
          text: 'Five nine, zero one two',
          isCorrect: true,
          feedback: 'Perfect! Quick and clear.',
        },
        {
          id: 'with-roger',
          text: 'Roger, five nine, zero one two',
          isCorrect: true,
          feedback:
            'Fine, though "Roger" isn\'t strictly necessary. Pure exchange is faster.',
        },
        {
          id: 'with-thanks',
          text: 'Thanks! You\'re also five nine here, and my serial number is twelve',
          isCorrect: false,
          feedback:
            'Too wordy! In contests: signal report, exchange, done. Keep it brief.',
        },
      ],
      validation: [],
      hints: [
        'Give five nine plus your serial number',
        'Say numbers clearly: zero one two, not twelve',
        'Keep it short and clear!',
      ],
      explanation:
        'Your contest exchange is "five nine" plus your serial number. Say each digit separately for clarity: "zero one two" not "twelve". This prevents copy errors.',
      nextStep: 'contest-confirm',
      delay: 1000,
    },

    // Step 5: Contest station confirms
    {
      id: 'contest-confirm',
      speaker: 'other',
      type: 'confirm',
      text: 'Thanks! Delta Lima One Alpha, QRZ Contest!',
      hints: [
        'Thanks confirms the contact',
        'They give their call again for new callers',
        'QRZ Contest invites the next caller',
      ],
      explanation:
        '"Thanks" followed by their call and "QRZ Contest" is the standard SSB contest pattern. It confirms your exchange was received and immediately invites the next caller. Quick and professional!',
      qGroups: ['QRZ'],
      nextStep: 'user-contest-close',
      delay: 1500,
    },

    // Step 6: User is done (brief or nothing)
    {
      id: 'user-contest-close',
      speaker: 'user',
      type: 'closing',
      text: 'Thanks!',
      options: [
        {
          id: 'thanks',
          text: 'Thanks!',
          isCorrect: true,
          feedback: 'Quick acknowledgment - perfect for SSB contests.',
        },
        {
          id: 'nothing',
          text: '(say nothing)',
          isCorrect: true,
          feedback:
            'Also fine! Once they send "Thanks, QRZ," the contact is complete. They\'ve moved on.',
        },
        {
          id: 'too-much',
          text: 'Thanks for the contact, good luck in the contest, hope to work you again, 73!',
          isCorrect: false,
          feedback:
            'They\'re already working the next station. Keep it to a quick "Thanks" or nothing!',
        },
      ],
      hints: [
        'A quick "Thanks" or nothing at all',
        'They\'re already on to the next contact',
        'The QSO is complete when they confirm',
      ],
      explanation:
        'Contest QSO complete! That entire exchange took about 15-20 seconds. A good SSB contest operator might make 100-200 contacts per hour. It\'s fast-paced and exciting!',
      nextStep: null,
      delay: 500,
    },
  ],
};
