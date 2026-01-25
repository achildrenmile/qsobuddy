/**
 * 2m SSB Local Group Roundtable Scenario
 *
 * Teaches roundtable discipline and multi-station listening skills.
 * Key principles:
 * - Wait for your turn in the rotation
 * - Keep transmissions brief and pass to next station
 * - Use breaks correctly when needed
 * - Listen to all participants
 * - Net control maintains order
 */

import type { Scenario } from '../../types';

export const roundtableQsoScenario: Scenario = {
  id: 'roundtable-qso',
  title: '2m SSB Local Group Roundtable',
  description:
    'Learn how to participate in a local 2m SSB roundtable with multiple stations. Practice checking in, waiting for your turn, keeping transmissions brief, and passing to the next station in rotation.',
  category: 'casual',
  difficulty: 3,
  duration: 7,
  objectives: [
    'Check in to a roundtable properly',
    'Wait for your turn in the rotation',
    'Keep transmissions brief and on-topic',
    'Pass correctly to the next station',
    'Use breaks appropriately when needed',
  ],
  qGroupsCovered: ['QRZ', 'QTH', 'QRM', 'QSK', 'QSL', 'QRT'],
  otherCallsign: 'OE2NCS',
  otherName: 'Franz (Net Control)',
  otherGender: 'male',
  otherQth: 'Salzburg',

  startStep: 'net-opens',

  steps: [
    // Step 1: Net control opens the roundtable
    {
      id: 'net-opens',
      speaker: 'other',
      type: 'cq',
      text: 'Good evening everyone, this is OE2NCS, Franz in Salzburg, opening our Tuesday evening 2 meter roundtable on 144.250. We have a few stations already standing by. Any other stations wishing to join, please call now with your callsign.',
      hints: [
        'This is a local roundtable net opening',
        'Net control is asking for check-ins',
        'Give your callsign to join the roundtable',
      ],
      explanation:
        'A roundtable is an informal net where multiple stations take turns speaking. Net control (NCS) opens the net and manages the rotation. When asked, check in with your callsign.',
      qGroups: ['QRZ'],
      nextStep: 'other-checkins',
      delay: 6000,
    },

    // Step 2: Other stations check in
    {
      id: 'other-checkins',
      speaker: 'other',
      type: 'exchange',
      text: 'OE2NCS, this is OE5KPN, Kurt in Linz... And OE6RDD, Rudi in Graz checking in.',
      hints: [
        'Two other stations have checked in',
        'Kurt (OE5KPN) is in Linz',
        'Rudi (OE6RDD) is in Graz',
        'Now is your chance to check in',
      ],
      explanation:
        'Other stations check in briefly with callsign, name, and location. Keep check-ins short - just enough for net control to know who is there.',
      qGroups: ['QTH'],
      nextStep: 'user-checkin',
      delay: 4000,
    },

    // Step 3: User checks in
    {
      id: 'user-checkin',
      speaker: 'user',
      type: 'exchange',
      text: 'OE2NCS, [CALLSIGN], [NAME] in [QTH] checking in.',
      options: [
        {
          id: 'proper-checkin',
          text: 'OE2NCS, [CALLSIGN], [NAME] in [QTH] checking in.',
          isCorrect: true,
          feedback: 'Perfect check-in! Short, clear, with all essential info.',
        },
        {
          id: 'just-callsign',
          text: '[CALLSIGN] checking in.',
          isCorrect: true,
          feedback: 'Acceptable, though including your name and QTH is friendlier in a local roundtable.',
        },
        {
          id: 'too-long',
          text: 'Good evening Franz and everyone! This is [CALLSIGN], [NAME] here in [QTH]. Great to join you tonight, the weather here is wonderful...',
          isCorrect: false,
          feedback: 'Too long for a check-in! Save the conversation for your turn in the rotation.',
        },
      ],
      hints: [
        'Keep check-ins brief',
        'Callsign, name, and location is enough',
        'Save conversation for your turn',
      ],
      explanation:
        'When checking in to a roundtable, be brief. Just identify yourself so net control can add you to the rotation. The actual conversation happens during the rounds.',
      qGroups: ['QTH'],
      nextStep: 'ncs-acknowledges',
      delay: 3000,
    },

    // Step 4: Net control acknowledges and starts rotation
    {
      id: 'ncs-acknowledges',
      speaker: 'other',
      type: 'exchange',
      text: 'QSL, welcome [CALLSIGN]. We have Kurt OE5KPN, Rudi OE6RDD, and [NAME] [CALLSIGN]. Anyone else? ... Okay, let\'s begin. Kurt, OE5KPN, you have the frequency first. Go ahead Kurt.',
      hints: [
        'Net control confirmed your check-in',
        'The rotation order is established',
        'Kurt (OE5KPN) will speak first',
        'Listen to Kurt, then Rudi, then it will be your turn',
      ],
      explanation:
        'Net control establishes the rotation order. In a roundtable, each station speaks in turn. Listen carefully - when the station before you finishes, it will be your turn.',
      qGroups: ['QSL', 'QRZ'],
      nextStep: 'kurt-speaks',
      delay: 5000,
    },

    // Step 5: First station speaks
    {
      id: 'kurt-speaks',
      speaker: 'other',
      type: 'exchange',
      text: 'Thanks Franz. Good evening everyone, Kurt here in Linz. Nice to have the group together. Weather is good here, about 18 degrees. Been working on the antenna this weekend, finally got the 4-element yagi up. Getting good signals now. That\'s it from me. Rudi, OE6RDD, over to you.',
      hints: [
        'Kurt speaks briefly about his station and activities',
        'He passes directly to the next station (Rudi)',
        'This is proper roundtable etiquette',
        'Listen to Rudi next, then it\'s your turn',
      ],
      explanation:
        'In a roundtable, each station speaks briefly then passes to the next. Kurt shared a quick update and passed to Rudi. Note how he mentioned the next station by name and callsign.',
      qGroups: [],
      nextStep: 'rudi-speaks',
      delay: 7000,
    },

    // Step 6: Second station speaks
    {
      id: 'rudi-speaks',
      speaker: 'other',
      type: 'exchange',
      text: 'Thanks Kurt, congrats on the antenna! Rudi in Graz here. All good, nothing special to report, just happy to be on. Had some QRM earlier from a neighbor\'s power supply but it\'s cleared up now. [NAME], [CALLSIGN], over to you.',
      hints: [
        'Rudi speaks briefly and passes to you',
        'You are next in the rotation',
        'Keep your transmission brief like the others',
        'Pass back to net control or the next station',
      ],
      explanation:
        'Rudi kept it brief and passed to you. He mentioned QRM (interference) which is a common topic. Now it\'s your turn to speak. Keep it similar length and pass back.',
      qGroups: ['QRM'],
      nextStep: 'user-speaks',
      delay: 6000,
    },

    // Step 7: User speaks in rotation
    {
      id: 'user-speaks',
      speaker: 'user',
      type: 'exchange',
      text: 'Thanks Rudi. [NAME] in [QTH] here. Good evening everyone. First time joining this roundtable. Running about 25 watts here. Nice to hear you all. Back to you Franz, OE2NCS.',
      options: [
        {
          id: 'proper-turn',
          text: 'Thanks Rudi. [NAME] in [QTH] here. Good evening everyone. First time joining this roundtable, nice to hear you all. Back to you Franz, OE2NCS.',
          isCorrect: true,
          feedback: 'Excellent! Brief, friendly, and properly passed back to net control.',
        },
        {
          id: 'with-equipment',
          text: 'Thanks Rudi. [NAME] here in [QTH]. Running 25 watts into a small yagi. Good signals from everyone tonight. Franz, OE2NCS, back to you.',
          isCorrect: true,
          feedback: 'Good! Sharing a bit about your setup is appropriate.',
        },
        {
          id: 'too-long',
          text: 'Thanks Rudi. So I\'ve been having some antenna problems lately and was wondering if anyone has experience with...',
          isCorrect: false,
          feedback: 'Too long! Keep roundtable turns brief. If you have a question, keep it short or wait for an appropriate moment.',
        },
        {
          id: 'forgot-pass',
          text: 'Thanks Rudi. [NAME] in [QTH]. Good evening everyone.',
          isCorrect: false,
          feedback: 'You forgot to pass to the next station! Always hand over to continue the rotation.',
        },
      ],
      hints: [
        'Keep it brief like the others did',
        'Share a quick update or greeting',
        'Pass back to net control (Franz)',
        'Say their callsign when passing',
      ],
      explanation:
        'In your turn, speak briefly and pass to the next station. Since you\'re last before net control, pass back to Franz. Always mention who you\'re passing to by name or callsign.',
      qGroups: ['QTH'],
      nextStep: 'ncs-round-two',
      delay: 4000,
    },

    // Step 8: Net control starts round two
    {
      id: 'ncs-round-two',
      speaker: 'other',
      type: 'exchange',
      text: 'Thanks [NAME], welcome to the group! Franz back here in Salzburg. Good signals from everyone tonight. Kurt, that new antenna sounds great. Okay, anyone have anything to add? Let\'s do another quick round. Kurt, go ahead.',
      hints: [
        'Net control welcomes you and continues the roundtable',
        'A second round is starting',
        'Listen again to Kurt and Rudi',
        'You may need to use a break if you have something urgent',
      ],
      explanation:
        'Roundtables often have multiple rounds. Net control may also take a turn to comment. Listen for when others finish - if you have something urgent, you can break in politely.',
      qGroups: ['QSK'],
      nextStep: 'kurt-round-two',
      delay: 5000,
    },

    // Step 9: Kurt speaks again
    {
      id: 'kurt-round-two',
      speaker: 'other',
      type: 'exchange',
      text: 'Thanks Franz. Just quickly - [NAME], welcome to the roundtable! We\'re on every Tuesday at 8pm local if you want to join regularly. Rudi, go ahead.',
      hints: [
        'Kurt welcomes you and gives info about the regular schedule',
        'Rudi is next, then you',
        'Tuesday 8pm is the regular meeting time',
      ],
      explanation:
        'Local roundtables often have a regular schedule. Kurt shares this info with you as a new participant. This kind of friendly interaction is what makes roundtables enjoyable.',
      qGroups: [],
      nextStep: 'rudi-has-qrm',
      delay: 4500,
    },

    // Step 10: Rudi has interference
    {
      id: 'rudi-has-qrm',
      speaker: 'other',
      type: 'exchange',
      text: 'Thanks Ku... [static/interference]... sorry, QRM is back here. I\'ll... [more interference]... just say 73 for now. [NAME], over to you.',
      hints: [
        'Rudi has interference (QRM) again',
        'He\'s cutting his turn short because of it',
        'It\'s your turn now',
        'You might acknowledge his QRM situation',
      ],
      explanation:
        'QRM (man-made interference) can interrupt even local roundtables. Rudi handles it professionally by keeping it short. You can briefly acknowledge the situation in your turn.',
      qGroups: ['QRM'],
      nextStep: 'user-round-two',
      delay: 4000,
    },

    // Step 11: User speaks in round two
    {
      id: 'user-round-two',
      speaker: 'user',
      type: 'exchange',
      text: 'Thanks Rudi, hope the QRM clears up. [NAME] here. Thanks Kurt for the info about Tuesdays - I\'ll try to be here regularly. Nothing else from me. Franz, OE2NCS.',
      options: [
        {
          id: 'acknowledge-qrm',
          text: 'Thanks Rudi, hope the QRM clears up. [NAME] here. Thanks Kurt for the info about Tuesdays - I\'ll try to join regularly. Nothing else from me. Franz, OE2NCS.',
          isCorrect: true,
          feedback: 'Great! You acknowledged Rudi\'s situation and responded to Kurt. Good roundtable participation.',
        },
        {
          id: 'brief-pass',
          text: '[NAME] here, nothing to add. Looking forward to next Tuesday. Back to you Franz.',
          isCorrect: true,
          feedback: 'Good - brief is fine when you have nothing specific to add.',
        },
        {
          id: 'ask-question',
          text: 'Thanks. Quick question - what time zone is the 8pm? I\'m sometimes traveling. Franz, go ahead.',
          isCorrect: true,
          feedback: 'Good - a brief question is acceptable. Keep questions short in roundtables.',
        },
      ],
      hints: [
        'Acknowledge Rudi\'s QRM if you want',
        'Thank Kurt for the schedule info',
        'Keep it brief',
        'Pass back to net control',
      ],
      explanation:
        'In roundtables, you can respond to what others have said. Acknowledging Rudi\'s interference and thanking Kurt shows you\'re listening - an important roundtable skill.',
      qGroups: ['QRM', 'QSL'],
      nextStep: 'ncs-closing',
      delay: 4000,
    },

    // Step 12: Someone breaks in
    {
      id: 'ncs-closing',
      speaker: 'other',
      type: 'exchange',
      text: 'Thanks [NAME]. Franz here. Well, I think we\'ll wrap up for ton—',
      hints: [
        'Franz is starting to close the net',
        'But someone is about to break in',
      ],
      explanation:
        'Net control is closing, but sometimes a late station wants to join or someone has something urgent. Listen for the break.',
      qGroups: [],
      nextStep: 'late-break',
      delay: 3000,
    },

    // Step 13: Late station breaks in
    {
      id: 'late-break',
      speaker: 'other',
      type: 'exchange',
      text: 'Break break! OE9LPT.',
      hints: [
        'A new station is breaking in',
        'OE9LPT wants to join late',
        '"Break" is the correct way to interrupt',
        'Net control will acknowledge them',
      ],
      explanation:
        '"Break" is the proper way to politely interrupt in a roundtable. The station gives their callsign so net control knows who is calling. This is QSK - break-in operation.',
      qGroups: ['QSK'],
      nextStep: 'ncs-acknowledges-break',
      delay: 2500,
    },

    // Step 14: Net control acknowledges the break
    {
      id: 'ncs-acknowledges-break',
      speaker: 'other',
      type: 'exchange',
      text: 'OE9LPT, go ahead.',
      hints: [
        'Net control acknowledges the break-in station',
        'They will speak briefly',
      ],
      explanation:
        'Net control acknowledges the break promptly. This maintains order while allowing late check-ins or urgent traffic.',
      qGroups: ['QSK'],
      nextStep: 'late-station-speaks',
      delay: 2000,
    },

    // Step 15: Late station speaks
    {
      id: 'late-station-speaks',
      speaker: 'other',
      type: 'exchange',
      text: 'Thanks Franz. Leo in Bregenz, just got home and wanted to say a quick hello to the group. Sorry I\'m late. 73 to everyone. OE9LPT.',
      hints: [
        'Leo joined late but kept it brief',
        'He apologized for being late',
        'This is proper etiquette for late check-ins',
      ],
      explanation:
        'Late check-ins should be brief - just a quick hello and 73. Leo handles it well by acknowledging he\'s late and keeping it short.',
      qGroups: [],
      nextStep: 'ncs-final-close',
      delay: 4000,
    },

    // Step 16: Net control closes properly
    {
      id: 'ncs-final-close',
      speaker: 'other',
      type: 'exchange',
      text: 'Thanks Leo, glad you could join. Okay everyone, that\'s it for tonight\'s roundtable. Thanks to Kurt OE5KPN, Rudi OE6RDD, [CALLSIGN] [NAME], and Leo OE9LPT for joining. Same time next Tuesday. 73 to all, OE2NCS closing the net and going QRT.',
      hints: [
        'Net control is officially closing',
        'All participants are mentioned by name',
        'QRT means the net is ending',
        'Say a brief 73 to close',
      ],
      explanation:
        'Net control closes by thanking all participants and announcing QRT (going off the air). It\'s polite to respond with a brief 73.',
      qGroups: ['QRT'],
      nextStep: 'user-closing',
      delay: 6000,
    },

    // Step 17: User says goodbye
    {
      id: 'user-closing',
      speaker: 'user',
      type: 'closing',
      text: '73 Franz, thanks for the net. [CALLSIGN].',
      options: [
        {
          id: 'brief-73',
          text: '73 Franz, thanks for the net. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Perfect! A brief 73 and thanks is the proper way to close.',
        },
        {
          id: 'just-73',
          text: '73, [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good - brief and proper.',
        },
        {
          id: 'to-everyone',
          text: '73 to everyone, nice meeting you all. See you next Tuesday! [CALLSIGN].',
          isCorrect: true,
          feedback: 'Also good - friendly closing for a first-time participant.',
        },
        {
          id: 'too-long',
          text: 'Thanks so much Franz for running the net, and thanks Kurt for the antenna tips, and Rudi I hope your QRM clears up, and Leo nice to meet you...',
          isCorrect: false,
          feedback: 'Too long! Everyone is closing out. Keep final 73s brief.',
        },
      ],
      hints: [
        'Keep it brief - just 73',
        'Thank the net control',
        'Give your callsign',
      ],
      explanation:
        'You successfully participated in your first roundtable! Key skills: checking in briefly, listening to others, keeping your turns short, passing correctly, and understanding how breaks work. Roundtables are great for building local amateur radio community.',
      qGroups: ['QRT'],
      nextStep: null,
      delay: 3000,
    },
  ],
};
