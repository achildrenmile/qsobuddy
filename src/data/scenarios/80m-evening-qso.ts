/**
 * 80m Evening Group QSO Scenario
 *
 * Teaches the relaxed, conversational style of 80-meter ragchew QSOs.
 * Key principles:
 * - Longer, more conversational transmissions
 * - Relaxed pacing typical of the "gentleman's band"
 * - Joining an existing QSO politely
 * - Handling QRM and QRN common on 80m
 * - Friendly group dynamics
 */

import type { Scenario } from '../../types';

export const eightyMeterEveningQsoScenario: Scenario = {
  id: '80m-evening-qso',
  title: '80m Evening Group QSO',
  description:
    'Learn the relaxed style of 80-meter evening ragchews. Practice joining an existing group QSO, having longer conversational exchanges, and handling the QRM and QRN typical of this band.',
  category: 'casual',
  difficulty: 2,
  duration: 8,
  objectives: [
    'Join an existing QSO politely',
    'Have longer, conversational exchanges',
    'Handle QRM and QRN gracefully',
    'Participate in multi-station group discussions',
    'Sign off properly from a group QSO',
  ],
  qGroupsCovered: ['QTH', 'QRM', 'QRN', 'QSB', 'QSL', 'QRT'],
  otherCallsign: 'OE1HWS',
  otherName: 'Hans',
  otherGender: 'male',
  otherQth: 'Vienna',

  startStep: 'tune-in',

  steps: [
    // Step 1: Tune onto an existing QSO
    {
      id: 'tune-in',
      speaker: 'other',
      type: 'cq',
      text: '...yes exactly, the propagation has been quite good this week on 80 meters. We had some QRN yesterday from the thunderstorms but tonight it seems quiet. What do you think, Sepp?',
      hints: [
        'You\'ve tuned onto an existing QSO on 80 meters',
        'Two stations are having a relaxed conversation',
        'Listen to understand the context before joining',
      ],
      explanation:
        '80 meters (3.5-4 MHz) is known for relaxed evening ragchews. The band comes alive after sunset with regional signals. It\'s common to tune onto existing QSOs - listen first to understand the conversation.',
      qGroups: ['QRN'],
      nextStep: 'sepp-replies',
      delay: 6000,
    },

    // Step 2: Second station replies
    {
      id: 'sepp-replies',
      speaker: 'other',
      type: 'exchange',
      text: 'OE1HWS from OE3SPW. Yes Hans, I agree. Tonight the band is quiet, nice and clean. My S-meter is hardly moving. Good conditions for a nice evening chat. Anyone else around who wants to join us? We\'re here on 3.650. Back to you Hans, or any other station. OE3SPW.',
      hints: [
        'Sepp (OE3SPW) is in the QSO with Hans (OE1HWS)',
        'They\'re inviting others to join',
        'This is your chance to call in',
        'Wait for a pause, then call briefly',
      ],
      explanation:
        'On 80m, it\'s common to invite others to join a QSO. When you hear an invitation like this, you can call in. Wait for a clear pause, then give your callsign briefly.',
      qGroups: ['QTH'],
      nextStep: 'user-breaks-in',
      delay: 7000,
    },

    // Step 3: User calls in to join
    {
      id: 'user-breaks-in',
      speaker: 'user',
      type: 'exchange',
      text: 'OE1HWS, OE3SPW, good evening. This is [CALLSIGN] calling.',
      options: [
        {
          id: 'polite-call',
          text: 'OE1HWS, OE3SPW, good evening. This is [CALLSIGN] calling.',
          isCorrect: true,
          feedback: 'Good! You addressed both stations and identified yourself clearly.',
        },
        {
          id: 'with-break',
          text: 'Break. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Also acceptable - "break" is a polite way to join. Though on 80m ragchews, a friendlier call is common.',
        },
        {
          id: 'too-long',
          text: 'Good evening Hans and Sepp! This is [CALLSIGN], [NAME] here in [QTH]. I\'ve been listening to your conversation and would love to join if you don\'t mind...',
          isCorrect: false,
          feedback: 'Too long for an initial call-in. Just identify yourself first - the conversation comes after they acknowledge you.',
        },
      ],
      hints: [
        'Address the stations in the QSO',
        'Give your callsign clearly',
        'Keep the initial call brief',
        'The conversation comes after they welcome you',
      ],
      explanation:
        'When joining an 80m ragchew, a brief, polite call is appropriate. Address the stations, give your callsign, and wait for them to welcome you into the conversation.',
      qGroups: [],
      nextStep: 'hans-welcomes',
      delay: 3000,
    },

    // Step 4: Hans welcomes the user
    {
      id: 'hans-welcomes',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], OE1HWS. Good evening! Welcome to join us. I\'m Hans in Vienna, and we have Sepp OE3SPW from Amstetten. Nice to have you. What\'s your name and where are you calling from? Back to you. OE1HWS.',
      hints: [
        'Hans welcomes you to the QSO',
        'He introduces himself and Sepp',
        'He\'s asking for your name and QTH',
        'Now you can have a longer introduction',
      ],
      explanation:
        'On 80m, the welcome is usually warm and friendly. Hans asks for your name and location - this is the start of a relaxed ragchew where you can take your time.',
      qGroups: ['QTH'],
      nextStep: 'user-introduces',
      delay: 5000,
    },

    // Step 5: User introduces themselves
    {
      id: 'user-introduces',
      speaker: 'user',
      type: 'exchange',
      text: 'OE1HWS, [CALLSIGN]. Thanks for the welcome Hans. My name is [NAME] and I\'m calling from [QTH]. Running about 100 watts into a dipole here. I was just tuning around and heard you discussing the propagation. Nice to meet you both. Back to you Hans or Sepp.',
      options: [
        {
          id: 'full-intro',
          text: 'OE1HWS, [CALLSIGN]. Thanks Hans, nice to meet you. My name is [NAME], calling from [QTH]. Running about 100 watts into a dipole here. I heard you discussing the propagation - the band does sound nice tonight. Back to you Hans or Sepp.',
          isCorrect: true,
          feedback: 'Excellent! A proper 80m introduction - name, QTH, a bit about your setup, and a comment on the conversation.',
        },
        {
          id: 'shorter-intro',
          text: 'Thanks Hans. [NAME] here from [QTH]. Good evening to you and Sepp. Nice conditions tonight. Over.',
          isCorrect: true,
          feedback: 'Good - shorter but still friendly and appropriate for 80m.',
        },
        {
          id: 'too-brief',
          text: '[NAME], [QTH]. Back to you.',
          isCorrect: false,
          feedback: 'Too brief for an 80m ragchew! This band is for relaxed conversation - take your time and be friendly.',
        },
      ],
      hints: [
        '80m is relaxed - no need to rush',
        'Give your name and QTH',
        'Mention something about your station if you like',
        'Comment on what they were discussing',
      ],
      explanation:
        '80m QSOs are conversational. A proper introduction includes your name, location, maybe something about your setup, and ideally a comment that connects to what they were discussing.',
      qGroups: ['QTH'],
      nextStep: 'sepp-comments',
      delay: 4000,
    },

    // Step 6: Sepp joins the conversation
    {
      id: 'sepp-comments',
      speaker: 'other',
      type: 'exchange',
      text: 'OE1HWS, [CALLSIGN], OE3SPW here. Welcome [NAME]! Nice to have you join us. A dipole for 80 meters - that\'s a good antenna for this band. Do you have it up high? I\'m running an inverted V at about 12 meters here. Works well for the regional contacts. Hans, your signal is still very strong here, about 5 and 9. [NAME], you\'re also coming in nicely, maybe 5 and 7. Back to either of you. OE3SPW.',
      hints: [
        'Sepp is friendly and welcoming',
        'He\'s discussing antennas - typical 80m topic',
        'He gave signal reports',
        'The conversation is relaxed and flows naturally',
      ],
      explanation:
        '80m ragchews often involve technical discussions about antennas, as they\'re crucial on this band. Sepp\'s response shows typical friendly 80m conversation style.',
      qGroups: ['QSB'],
      nextStep: 'user-discusses',
      delay: 7000,
    },

    // Step 7: User participates in discussion
    {
      id: 'user-discusses',
      speaker: 'user',
      type: 'exchange',
      text: 'OE3SPW, [CALLSIGN]. Thanks Sepp! Yes, the dipole is at about 10 meters. It\'s not as high as I\'d like, but it works for now. I can hear you about 5 and 8, and Hans is coming in very strong, about 5 and 9 plus. The inverted V sounds like a good solution. Hans, back to you or Sepp. [CALLSIGN].',
      options: [
        {
          id: 'good-discussion',
          text: 'OE3SPW, [CALLSIGN]. Thanks Sepp! Yes, my dipole is at about 10 meters, not as high as I\'d like but it works. You\'re about 5 and 8, Hans is 5 and 9 plus here. The inverted V sounds practical. Hans, back to you. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Great! You answered his question, gave signal reports, and kept the conversation going.',
        },
        {
          id: 'add-question',
          text: 'Thanks Sepp. Dipole at 10 meters here. You\'re 5 and 8, Hans is 5 and 9. Do you find the inverted V is quieter for receive than a regular dipole? Back to you. [CALLSIGN].',
          isCorrect: true,
          feedback: 'Excellent! Asking questions keeps the ragchew going - very appropriate for 80m.',
        },
        {
          id: 'too-short',
          text: 'Copy. Back to you.',
          isCorrect: false,
          feedback: 'Too short! This is an 80m ragchew - contribute to the conversation.',
        },
      ],
      hints: [
        'Answer Sepp\'s question about your antenna',
        'Give signal reports back to them',
        'Add to the conversation naturally',
        'Ask questions if you want - keeps the QSO going',
      ],
      explanation:
        'In 80m ragchews, actively participate in the discussion. Answer questions, give signal reports, share your thoughts. This isn\'t a quick contest exchange - it\'s a conversation.',
      qGroups: ['QSB'],
      nextStep: 'qrn-appears',
      delay: 4500,
    },

    // Step 8: QRN appears
    {
      id: 'qrn-appears',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], OE3SPW, OE1HWS here. Yes [NAME], height is always... [crackle]... the challenge on 80. I remember when I... [static crash]... sorry, some QRN just came up here. Sounds like distant lightning. Let me try again. The inverted V is a good compromise for... [more static]... well, it seems we have some storm activity somewhere. Can you still copy me okay? OE1HWS.',
      hints: [
        'QRN (atmospheric noise) is interrupting',
        'Distant lightning causes static crashes on 80m',
        'Hans is asking if you can still hear him',
        'This is common on 80 meters',
      ],
      explanation:
        'QRN (natural noise, often from thunderstorms) is common on 80m, especially in summer evenings. Distant lightning can cause static crashes. Good operators acknowledge it and adjust.',
      qGroups: ['QRN'],
      nextStep: 'user-confirms-copy',
      delay: 6000,
    },

    // Step 9: User confirms copy despite QRN
    {
      id: 'user-confirms-copy',
      speaker: 'user',
      type: 'exchange',
      text: 'OE1HWS, [CALLSIGN]. Yes Hans, I can still copy you, maybe 5 and 7 now with the QRN. I hear the static too - must be storms to the south. Still readable though. Sepp, are you getting the QRN there? [CALLSIGN].',
      options: [
        {
          id: 'good-response',
          text: 'OE1HWS, [CALLSIGN]. Yes Hans, I can still copy you, about 5 and 7 now with the QRN. I hear the static crashes too - must be storms somewhere. Sepp, how is it at your end? [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good! You confirmed copy, mentioned the QRN impact, and included Sepp in the conversation.',
        },
        {
          id: 'brief-confirm',
          text: 'Hans, [CALLSIGN]. Still copying you okay, about 5 and 7. The QRN is here too. Over.',
          isCorrect: true,
          feedback: 'Acceptable - you confirmed and reported the conditions.',
        },
        {
          id: 'ignore-qrn',
          text: 'Yes, I copy. What were you saying about the inverted V?',
          isCorrect: false,
          feedback: 'It\'s good practice to acknowledge the QRN and report how it\'s affecting copy. This helps the group adjust if needed.',
        },
      ],
      hints: [
        'Confirm you can still hear him',
        'Report how the QRN is affecting the signal',
        'Include the other station in the conversation',
        '80m operators often discuss conditions',
      ],
      explanation:
        'When QRN or QRM appears, good practice is to report how it\'s affecting reception. This helps everyone in the QSO understand current conditions and adjust if needed.',
      qGroups: ['QRN', 'QSB'],
      nextStep: 'sepp-reports-qrn',
      delay: 4000,
    },

    // Step 10: Sepp reports on QRN
    {
      id: 'sepp-reports-qrn',
      speaker: 'other',
      type: 'exchange',
      text: 'OE1HWS, [CALLSIGN], OE3SPW. Yes, I\'m getting some QRN here too, but not too bad. Hans, you\'re still 5 and 9 with me. [NAME], you dropped a bit, maybe 5 and 6 now. The storms must be between us. Nothing we can\'t work through - that\'s 80 meters for you! Should we continue or shall we move frequency? Hans? OE3SPW.',
      hints: [
        'Sepp reports the QRN situation at his location',
        'He suggests options: continue or QSY',
        'This is typical problem-solving in a group QSO',
        'The group will decide together',
      ],
      explanation:
        'In group QSOs, handling QRN or QRM is a group decision. Sepp offers options and defers to the group. This collaborative approach is typical of 80m ragchews.',
      qGroups: ['QRN', 'QRM'],
      nextStep: 'hans-decides',
      delay: 6000,
    },

    // Step 11: Hans suggests continuing
    {
      id: 'hans-decides',
      speaker: 'other',
      type: 'exchange',
      text: 'OE3SPW, [CALLSIGN], OE1HWS. I think we can continue here - the QRN seems to come and go. If it gets worse, we can move. So [NAME], tell us a bit more about yourself. How long have you been licensed? What got you interested in amateur radio? Take your time - that\'s what 80 meters is for, hi hi! OE1HWS.',
      hints: [
        'Hans suggests continuing despite the QRN',
        'He\'s inviting you to share more about yourself',
        '"hi hi" is ham radio for laughter/humor',
        'This is the heart of an 80m ragchew - friendly chat',
      ],
      explanation:
        '80m is called the "gentleman\'s band" because of its relaxed, friendly style. Hans\'s invitation to "take your time" and share your story is typical. "Hi hi" is ham radio laughter.',
      qGroups: ['QRN'],
      nextStep: 'user-shares-story',
      delay: 6000,
    },

    // Step 12: User shares their ham radio story
    {
      id: 'user-shares-story',
      speaker: 'user',
      type: 'exchange',
      text: 'OE1HWS, [CALLSIGN]. Thanks Hans. I\'ve been licensed for about 2 years now. Got interested through a friend who showed me his station. Started on 2 meters but soon wanted to try HF. 80 meters has become my favorite band for evenings. The ragchews are so much more relaxed than chasing DX, hi. Sepp, Hans, how about you? How did you get started? [CALLSIGN].',
      options: [
        {
          id: 'good-story',
          text: 'OE1HWS, [CALLSIGN]. Thanks Hans. I\'ve been licensed about 2 years now. Got interested through a friend who showed me his station. Started on VHF but soon wanted to try HF. 80 meters has become my favorite for evenings - the ragchews are relaxed. How did you both get started? [CALLSIGN].',
          isCorrect: true,
          feedback: 'Perfect! A personal story and a question back to them - great ragchew style.',
        },
        {
          id: 'shorter-story',
          text: 'Thanks Hans. Licensed 2 years, started on VHF, now enjoy 80m evenings. What about you and Sepp? [CALLSIGN].',
          isCorrect: true,
          feedback: 'Good - shared your background and asked them. Could be a bit longer for 80m style, but works.',
        },
        {
          id: 'just-facts',
          text: 'Licensed 2 years. 100 watts, dipole antenna. Over.',
          isCorrect: false,
          feedback: 'Too impersonal! Hans asked about your story and interests. 80m is about friendly conversation, not just facts.',
        },
      ],
      hints: [
        'Share a bit of your ham radio journey',
        'Be personal and friendly',
        'Ask questions back - keep the conversation flowing',
        'Take your time - no rush on 80m',
      ],
      explanation:
        '80m ragchews are personal. Sharing how you got into the hobby, what you enjoy, and asking others the same creates the warm atmosphere that makes this band special.',
      qGroups: [],
      nextStep: 'hans-shares-story',
      delay: 5000,
    },

    // Step 13: Hans shares his story
    {
      id: 'hans-shares-story',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], OE3SPW, OE1HWS. Ah, that\'s a nice story [NAME]! I\'ve been licensed since 1985 - almost 40 years now, hard to believe. Started as a shortwave listener, then got the bug to transmit. 80 meters has always been my home, especially for these evening chats. Sepp, you\'re a bit newer, aren\'t you? How long for you? OE1HWS.',
      hints: [
        'Hans has been a ham for almost 40 years',
        'He started as a shortwave listener',
        'He passes to Sepp to share his story',
        'This back-and-forth is typical 80m conversation',
      ],
      explanation:
        'On 80m, you\'ll meet operators with decades of experience. The stories and history sharing is part of what makes these QSOs special. Listen and learn from experienced operators.',
      qGroups: [],
      nextStep: 'sepp-shares-story',
      delay: 6000,
    },

    // Step 14: Sepp shares his story
    {
      id: 'sepp-shares-story',
      speaker: 'other',
      type: 'exchange',
      text: 'OE1HWS, [CALLSIGN], OE3SPW. Yes Hans, I\'m the youngster here - only 15 years licensed, hi hi! Got started because my father was a ham. He\'s a silent key now, but I still use some of his equipment. This old Kenwood of his still works perfectly. [NAME], do you have any ham family or friends? OE3SPW.',
      hints: [
        'Sepp\'s father was also a ham',
        '"Silent key" means his father passed away',
        'He still uses his father\'s equipment - sentimental value',
        'He\'s asking about your ham connections',
      ],
      explanation:
        '"Silent key" (SK) is the respectful term for a ham who has passed away. Many operators continue the hobby through family connections. These personal stories are the heart of 80m ragchews.',
      qGroups: [],
      nextStep: 'user-responds-personal',
      delay: 6000,
    },

    // Step 15: User responds to personal question
    {
      id: 'user-responds-personal',
      speaker: 'user',
      type: 'exchange',
      text: 'OE3SPW, [CALLSIGN]. That\'s a lovely story Sepp, keeping your father\'s equipment going. No ham family here, but my friend who got me started is still active. We sometimes operate together. It\'s nice to have someone to share the hobby with. Well, it\'s getting late - I should probably think about closing down soon. Thank you both for the nice QSO. [CALLSIGN].',
      options: [
        {
          id: 'warm-response',
          text: 'OE3SPW, [CALLSIGN]. That\'s a lovely story Sepp, keeping your father\'s equipment going. No ham family for me, but the friend who got me started is still active. We operate together sometimes. Well, it\'s getting late here - I should think about closing. Thank you both for the nice QSO! [CALLSIGN].',
          isCorrect: true,
          feedback: 'Perfect! You responded warmly to Sepp\'s story and signaled you need to close - polite 80m style.',
        },
        {
          id: 'just-closing',
          text: 'Nice story Sepp. I need to go now. 73. [CALLSIGN].',
          isCorrect: false,
          feedback: 'A bit abrupt for an 80m ragchew. Respond to what Sepp shared and close more gracefully.',
        },
        {
          id: 'continue-longer',
          text: 'That\'s wonderful Sepp. No ham family here but I have a friend who operates. What kind of Kenwood is it? I\'m curious about vintage equipment.',
          isCorrect: true,
          feedback: 'Also good if you want to continue the conversation longer. 80m ragchews can go on for hours!',
        },
      ],
      hints: [
        'Respond to Sepp\'s personal story',
        'Share something in return',
        'Signal if you need to close soon',
        'Thank them for the QSO',
      ],
      explanation:
        'In 80m ragchews, closing is gradual and polite. Signal that you need to go, thank everyone, and allow them to say goodbye properly.',
      qGroups: ['QRT'],
      nextStep: 'hans-acknowledges-closing',
      delay: 5000,
    },

    // Step 16: Hans acknowledges the closing
    {
      id: 'hans-acknowledges-closing',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], OE3SPW, OE1HWS. Ah, time flies when you\'re having a good QSO! [NAME], it was really nice to have you join us tonight. You\'re welcome to find us here most evenings around this time. Sepp, any final words before we close? OE1HWS.',
      hints: [
        'Hans acknowledges your closing',
        'He invites you to join them again',
        'He gives Sepp a chance for final words',
        'This is proper group QSO closing etiquette',
      ],
      explanation:
        'On 80m, closings are warm and often include an invitation to return. Regular 80m operators often form a community and meet on the same frequency regularly.',
      qGroups: ['QRT'],
      nextStep: 'sepp-says-goodbye',
      delay: 5000,
    },

    // Step 17: Sepp says goodbye
    {
      id: 'sepp-says-goodbye',
      speaker: 'other',
      type: 'exchange',
      text: 'OE1HWS, [CALLSIGN], OE3SPW. Yes, [NAME], lovely to meet you tonight. Hope to hear you again soon on the band. Hans, always a pleasure as usual. 73 to everyone, and good night. OE3SPW going QRT.',
      hints: [
        'Sepp says a warm goodbye',
        'He sends 73 to everyone',
        'He announces he\'s going QRT (off the air)',
        'Now it\'s your turn to say final goodbye',
      ],
      explanation:
        'Sepp\'s closing is typical of 80m - warm, personal, with 73 to everyone. Going "QRT" means going off the air for the evening.',
      qGroups: ['QRT'],
      nextStep: 'user-final-goodbye',
      delay: 5000,
    },

    // Step 18: User says final goodbye
    {
      id: 'user-final-goodbye',
      speaker: 'user',
      type: 'closing',
      text: 'OE3SPW, OE1HWS, [CALLSIGN]. 73 Sepp, nice meeting you. Hans, thank you for welcoming me to the QSO. I\'ll look for you both again. Good night and 73. [CALLSIGN] also going QRT.',
      options: [
        {
          id: 'warm-goodbye',
          text: 'OE3SPW, OE1HWS, [CALLSIGN]. 73 Sepp, nice meeting you! Hans, thanks for the welcome. I\'ll look for you both again. Good night and 73. [CALLSIGN] going QRT.',
          isCorrect: true,
          feedback: 'Perfect 80m closing! Personal goodbyes to each, thanks, and intent to return. Well done!',
        },
        {
          id: 'shorter-goodbye',
          text: '73 to both, good night. [CALLSIGN] QRT.',
          isCorrect: true,
          feedback: 'Acceptable, though a bit brief for the warmth of an 80m ragchew.',
        },
        {
          id: 'with-invitation',
          text: 'Thanks both! 73 and good night. Maybe see you tomorrow evening? [CALLSIGN] going QRT.',
          isCorrect: true,
          feedback: 'Great! Suggesting meeting again shows you enjoyed the ragchew - perfect 80m style.',
        },
      ],
      hints: [
        'Say goodbye to each station',
        'Thank them for the QSO',
        'Mention you\'ll look for them again',
        'Say 73 and good night',
      ],
      explanation:
        'You\'ve completed a typical 80m evening ragchew! Key skills: joining politely, having longer conversational exchanges, handling QRN together, sharing personal stories, and closing warmly. This is the "gentleman\'s band" at its best.',
      qGroups: ['QRT'],
      nextStep: 'hans-final',
      delay: 4000,
    },

    // Step 19: Hans closes the QSO
    {
      id: 'hans-final',
      speaker: 'other',
      type: 'exchange',
      text: '[CALLSIGN], OE3SPW, OE1HWS. 73 [NAME], look forward to hearing you again. Good night everyone. This is OE1HWS, Hans in Vienna, going QRT. Good night!',
      hints: [],
      explanation:
        'Hans closes the QSO with a warm goodbye. This is how 80m evening ragchews typically end - friendly, personal, with hope to meet again soon. You\'ve experienced the best of amateur radio\'s social side.',
      qGroups: ['QRT'],
      nextStep: null,
      delay: 4000,
    },
  ],
};
