/**
 * Q-Group Definitions
 *
 * Q-groups (Q-codes) are three-letter codes starting with Q,
 * used in amateur radio for efficient communication.
 * Each code can be a question (with ?) or a statement.
 *
 * Categories:
 * - basic: Basic operating codes (QTH, QRM, QRN, QSB, QSL, QRT, QRZ, QRS, QSY, QRV)
 * - traffic: Traffic and control (QRL, QRX, QSK, QTC, QTR)
 * - signal: Signal quality (QRK, QSA, QRQ)
 * - equipment: Direction and equipment (QRG, QRO, QRP, QSX, QTF)
 * - emergency: Emergency context (QRR)
 */

import type { QGroupDefinition, QGroupCategory } from '../types';

export const Q_GROUPS: Record<string, QGroupDefinition> = {
  // ============================================================================
  // BASIC OPERATING CODES
  // ============================================================================

  QTH: {
    code: 'QTH',
    category: 'basic',
    question: 'What is your location?',
    statement: 'My location is...',
    explanation:
      'QTH refers to your location or city. When someone asks "QTH?" they want to know where you are.',
    detailedExplanation:
      'QTH is one of the most commonly used Q-codes in amateur radio. It comes from the original radiotelegraph codes and literally means "position" or "location." In casual QSOs, operators often share their city and state/country. In contests or DX, the grid square locator might be given instead.',
    examples: [
      'My QTH is Denver, Colorado',
      'QTH? (asking: where are you located?)',
      'QTH is JO62QM (using grid locator)',
    ],
    frequency: 'common',
  },

  QRM: {
    code: 'QRM',
    category: 'basic',
    question: 'Are you being interfered with?',
    statement: 'I am being interfered with',
    explanation:
      'QRM refers to man-made interference from other stations or electrical equipment.',
    detailedExplanation:
      'QRM specifically refers to interference caused by other radio transmissions or man-made electrical noise. This is distinct from QRN (natural noise). Common sources include other stations on nearby frequencies, computer monitors, LED lights, and power line noise. Operators often report QRM levels on a 1-5 scale.',
    examples: [
      "I have some QRM here (there's interference)",
      'QRM on frequency',
      'Heavy QRM from adjacent station',
    ],
    frequency: 'common',
  },

  QRN: {
    code: 'QRN',
    category: 'basic',
    question: 'Are you troubled by static?',
    statement: 'I am troubled by static',
    explanation:
      'QRN refers to natural interference like static from thunderstorms or atmospheric noise.',
    detailedExplanation:
      'QRN is natural noise, primarily caused by lightning and atmospheric disturbances. It is most noticeable on lower frequencies (160m, 80m, 40m) and during summer months when thunderstorm activity is high. Unlike QRM, QRN cannot be eliminated by asking other operators to move.',
    examples: [
      'Heavy QRN from nearby storm',
      'QRN making copy difficult',
      'Summer QRN on 40 meters',
    ],
    frequency: 'common',
  },

  QSB: {
    code: 'QSB',
    category: 'basic',
    question: 'Is my signal fading?',
    statement: 'Your signal is fading',
    explanation:
      'QSB indicates signal fading - the signal strength varying up and down.',
    detailedExplanation:
      'QSB refers to fading, where the signal strength varies over time. This is caused by changes in the ionosphere affecting propagation. On HF bands, QSB is very common and can range from slow, gentle fading to rapid deep fades. Experienced operators learn to time their transmissions during signal peaks.',
    examples: [
      'You have some QSB (your signal is fading)',
      'Copy is difficult due to QSB',
      'Deep QSB on the path today',
    ],
    frequency: 'common',
  },

  QSL: {
    code: 'QSL',
    category: 'basic',
    question: 'Can you acknowledge receipt?',
    statement: 'I acknowledge receipt / I confirm',
    explanation:
      'QSL means "I confirm" or "I acknowledge." Also refers to QSL cards - postcards confirming a contact.',
    detailedExplanation:
      'QSL has two related meanings: as a Q-code it means "I confirm" or "I acknowledge receipt." It is also used as a noun referring to QSL cards - physical or electronic postcards exchanged to confirm contacts. QSL cards are important for awards like DXCC and are collected by many hams as souvenirs of their contacts.',
    examples: [
      'QSL on your signal report',
      'QSL? (asking: did you receive my transmission?)',
      'Please QSL via bureau',
      'eQSL or LoTW?',
    ],
    frequency: 'common',
  },

  QRT: {
    code: 'QRT',
    category: 'basic',
    question: 'Shall I stop transmitting?',
    statement: 'I am stopping transmission / Going off air',
    explanation:
      'QRT means stopping transmission or going off the air. Used when ending operations.',
    detailedExplanation:
      'QRT indicates that a station is ceasing transmission. It can be used to ask someone to stop transmitting (QRT!) or to announce that you are going off the air. In emergency situations, a net control station may call "QRT" to clear the frequency for emergency traffic.',
    examples: [
      'Going QRT for dinner',
      'QRT, 73!',
      'Time to QRT',
      'All stations QRT except emergency traffic',
    ],
    frequency: 'common',
  },

  QRZ: {
    code: 'QRZ',
    category: 'basic',
    question: 'Who is calling me?',
    statement: 'You are being called by...',
    explanation:
      'QRZ means "Who is calling?" Used when you hear someone calling but missed their callsign.',
    detailedExplanation:
      'QRZ is used when an operator hears a station calling but did not copy the callsign clearly. In contest and pileup situations, "QRZ?" invites the next station to call. QRZ.com is also a popular callsign lookup website named after this Q-code.',
    examples: [
      'QRZ? (asking: who called me?)',
      'QRZ the station calling',
      'QRZ from the pileup',
    ],
    frequency: 'common',
  },

  QRS: {
    code: 'QRS',
    category: 'basic',
    question: 'Shall I send more slowly?',
    statement: 'Send more slowly',
    explanation:
      'QRS is a request to send more slowly, often used in CW (Morse code) or when conditions are poor.',
    detailedExplanation:
      'QRS requests slower transmission speed. While originally for CW (Morse code), it is also used in voice when asking someone to speak more slowly due to poor conditions, language barriers, or when copying difficult information like callsigns or grid squares.',
    examples: [
      'QRS please (please slow down)',
      'QRS for copy',
      'Can you QRS? Conditions are poor.',
    ],
    frequency: 'occasional',
  },

  QSY: {
    code: 'QSY',
    category: 'basic',
    question: 'Shall I change frequency?',
    statement: 'Change to frequency... / I am changing frequency',
    explanation:
      'QSY means to change frequency. Used to move a conversation to a different frequency.',
    detailedExplanation:
      'QSY is used to move a contact to a different frequency. This might be to avoid interference, move from a calling frequency to a working frequency, or to continue a contact on another band. The new frequency is usually specified.',
    examples: [
      'QSY to 14.250',
      "Let's QSY up 5 kHz",
      'QSY? (shall we move?)',
      'QSY to 40 meters',
    ],
    frequency: 'common',
  },

  QRV: {
    code: 'QRV',
    category: 'basic',
    question: 'Are you ready?',
    statement: 'I am ready',
    explanation:
      'QRV means ready to receive or ready for communication. Often used to indicate availability.',
    detailedExplanation:
      'QRV indicates readiness to communicate. It can be used to ask if someone is ready to receive, or to announce that you are ready and available. Contest operators often say they are "QRV" when they have their station set up and ready to operate.',
    examples: [
      'QRV? (are you ready?)',
      'QRV for the contest',
      'Station is QRV on 20 meters',
    ],
    frequency: 'occasional',
  },

  QSO: {
    code: 'QSO',
    category: 'basic',
    question: 'Can you communicate with... directly?',
    statement: 'I can communicate with... directly',
    explanation:
      'QSO refers to a contact or conversation between two stations. "Having a QSO" means having a radio contact.',
    detailedExplanation:
      'QSO is used as both a Q-code and a noun meaning a radio contact. Making a QSO means successfully exchanging information with another station. Hams often talk about how many QSOs they made during a contest or how many QSOs they have in their log.',
    examples: [
      'Thanks for the QSO',
      'This is my first QSO today',
      'Nice QSO, 73!',
      '500 QSOs in the contest',
    ],
    frequency: 'common',
  },

  // ============================================================================
  // TRAFFIC AND CONTROL CODES
  // ============================================================================

  QRL: {
    code: 'QRL',
    category: 'traffic',
    question: 'Is this frequency in use?',
    statement: 'This frequency is in use',
    explanation:
      'QRL is used to check if a frequency is occupied before transmitting.',
    detailedExplanation:
      'QRL is essential operating etiquette. Before calling CQ or starting a contact on a frequency, operators should ask "QRL?" to check if the frequency is in use. If someone responds "QRL" or "Yes," you should find another frequency. This prevents interference with ongoing contacts that you may not be able to hear.',
    examples: [
      'QRL? (is this frequency in use?)',
      'QRL, please QSY',
      'Frequency is QRL',
    ],
    frequency: 'common',
  },

  QRX: {
    code: 'QRX',
    category: 'traffic',
    question: 'When will you call again?',
    statement: 'I will call you again at... / Stand by',
    explanation:
      'QRX means "stand by" or "wait." Used to ask someone to wait or indicate you need a moment.',
    detailedExplanation:
      'QRX requests the other station to stand by. This might be because you need to check something, handle an interruption, or adjust equipment. It is polite to give an estimate of how long, such as "QRX 2 minutes."',
    examples: [
      'QRX one minute',
      'QRX while I check',
      'QRX please',
      'QRX 5 minutes',
    ],
    frequency: 'occasional',
  },

  QSK: {
    code: 'QSK',
    category: 'traffic',
    question: 'Can you hear me between your signals?',
    statement: 'I can hear you between my signals',
    explanation:
      'QSK refers to full break-in operation, where you can hear between your own transmissions.',
    detailedExplanation:
      'QSK (full break-in) is a mode where the receiver is active between transmitted elements, allowing the operator to hear the other station even while transmitting. This is particularly useful in CW for immediate interruption. In voice, it relates to the ability to break into a transmission.',
    examples: [
      'QSK? (can you hear me between signals?)',
      'Running QSK',
      'Break-in QSK operation',
    ],
    frequency: 'occasional',
  },

  QTC: {
    code: 'QTC',
    category: 'traffic',
    question: 'How many messages have you to send?',
    statement: 'I have... messages for you',
    explanation:
      'QTC refers to message traffic, used in traffic handling and nets.',
    detailedExplanation:
      'QTC is used in formal traffic handling and emergency communications. It indicates how many messages (traffic) a station has to pass. In some contests, QTC exchanges are part of the scoring system. The number following QTC indicates the message count.',
    examples: [
      'QTC 3 (I have 3 messages)',
      'QTC? (do you have traffic?)',
      'No QTC (no messages)',
    ],
    frequency: 'occasional',
  },

  QTR: {
    code: 'QTR',
    category: 'traffic',
    question: 'What is the correct time?',
    statement: 'The correct time is...',
    explanation:
      'QTR asks for or provides the current time, typically in UTC.',
    detailedExplanation:
      'QTR is used to synchronize time between stations. In amateur radio, time is almost always given in UTC (Coordinated Universal Time), also called Zulu time. Accurate time is important for logging contacts and for propagation-sensitive operations like meteor scatter.',
    examples: [
      'QTR? (what time is it?)',
      'QTR 1430Z',
      'QTR is 14:30 UTC',
    ],
    frequency: 'rare',
  },

  // ============================================================================
  // SIGNAL QUALITY CODES
  // ============================================================================

  QRK: {
    code: 'QRK',
    category: 'signal',
    question: 'What is the readability of my signals?',
    statement: 'The readability of your signals is...',
    explanation:
      'QRK asks about signal readability on a 1-5 scale.',
    detailedExplanation:
      'QRK specifically asks about readability (the R in RST reports). Readability is rated 1-5: 1=unreadable, 2=barely readable, 3=readable with difficulty, 4=readable with little difficulty, 5=perfectly readable. This is separate from signal strength.',
    examples: [
      'QRK? (what is my readability?)',
      'QRK 5 (perfectly readable)',
      'QRK 3, some QRM',
    ],
    frequency: 'occasional',
  },

  QSA: {
    code: 'QSA',
    category: 'signal',
    question: 'What is the strength of my signals?',
    statement: 'The strength of your signals is...',
    explanation:
      'QSA asks about signal strength on a 1-5 scale.',
    detailedExplanation:
      'QSA specifically asks about signal strength (related to the S in RST). While the S-meter uses 1-9, QSA uses a 1-5 scale: 1=scarcely perceptible, 2=weak, 3=fairly good, 4=good, 5=very good. In practice, most operators now just use the RST system.',
    examples: [
      'QSA? (what is my signal strength?)',
      'QSA 5 (very good signal)',
      'QSA 2, weak but copyable',
    ],
    frequency: 'rare',
  },

  QRQ: {
    code: 'QRQ',
    category: 'signal',
    question: 'Shall I send faster?',
    statement: 'Send faster',
    explanation: 'QRQ is a request to send faster, the opposite of QRS.',
    detailedExplanation:
      'QRQ requests faster transmission speed. This is typically used in CW when an operator can easily copy faster code and wants to speed up the exchange. It is the opposite of QRS. High-speed CW operators often use QRQ to indicate they can handle fast code.',
    examples: [
      'QRQ OK (you can send faster)',
      'QRQ to 25 WPM',
      'QRQ please, conditions good',
    ],
    frequency: 'occasional',
  },

  // ============================================================================
  // DIRECTION AND EQUIPMENT CODES
  // ============================================================================

  QRG: {
    code: 'QRG',
    category: 'equipment',
    question: 'What is my exact frequency?',
    statement: 'Your exact frequency is...',
    explanation:
      'QRG asks for or states the precise operating frequency.',
    detailedExplanation:
      'QRG is used to determine or communicate the exact frequency of operation. This is useful when setting up a sked (scheduled contact), reporting a station to others, or when one station cannot accurately read their own frequency. Modern transceivers display frequency precisely, but QRG remains useful.',
    examples: [
      'QRG? (what is my exact frequency?)',
      'QRG 14.195.5',
      'Your QRG is 7.185 MHz',
    ],
    frequency: 'occasional',
  },

  QRO: {
    code: 'QRO',
    category: 'equipment',
    question: 'Shall I increase power?',
    statement: 'Increase power / High power operation',
    explanation: 'QRO means high power operation, the opposite of QRP.',
    detailedExplanation:
      'QRO indicates high power operation. While QRP means low power (typically 5W or less), QRO means using higher power, often the legal limit. Some operators use QRO when conditions are difficult and more power is needed to complete a contact.',
    examples: [
      'Running QRO today, 100 watts',
      'Please go QRO if possible',
      'QRO to make the contact',
    ],
    frequency: 'occasional',
  },

  QRP: {
    code: 'QRP',
    category: 'equipment',
    question: 'Shall I decrease power?',
    statement: 'Decrease power / Low power operation',
    explanation:
      'QRP means low power operation, typically 5 watts or less. Many hams enjoy the challenge of QRP.',
    detailedExplanation:
      'QRP is low power operation, typically defined as 5 watts or less for CW and 10 watts or less for SSB. QRP is a popular operating style that challenges operators to make contacts with minimal power. There are QRP clubs, awards, and dedicated QRP frequencies.',
    examples: [
      "I'm running QRP, 5 watts",
      'QRP station here',
      'Nice QRP contact!',
      'QRP from a summit',
    ],
    frequency: 'common',
  },

  QSX: {
    code: 'QSX',
    category: 'equipment',
    question: 'Will you listen on... frequency?',
    statement: 'I am listening on... frequency',
    explanation:
      'QSX indicates split-frequency operation, listening on a different frequency than transmitting.',
    detailedExplanation:
      'QSX indicates split-frequency operation where a station transmits on one frequency but listens on another. This is common in DX pileups where the rare station transmits on one frequency and asks callers to call on another frequency (or range) to spread out the pileup.',
    examples: [
      'QSX up 5 (listening 5 kHz up)',
      'QSX 14.200-14.210',
      'Working split, QSX up',
    ],
    frequency: 'occasional',
  },

  QTF: {
    code: 'QTF',
    category: 'equipment',
    question: 'What is the bearing of your station?',
    statement: 'The bearing of my station is... degrees',
    explanation:
      'QTF asks for antenna bearing or direction, important for directional antennas.',
    detailedExplanation:
      'QTF communicates antenna bearing (direction in degrees from true north). This is particularly important on VHF/UHF and microwave frequencies where directional antennas are common. Operators may adjust their beam heading based on QTF information to optimize the signal path.',
    examples: [
      'QTF? (what is your beam heading?)',
      'QTF 225 degrees',
      'My QTF is 045',
    ],
    frequency: 'occasional',
  },

  // ============================================================================
  // EMERGENCY AND SPECIAL CODES
  // ============================================================================

  QRR: {
    code: 'QRR',
    category: 'emergency',
    question: 'Are you ready for automatic operation?',
    statement: 'I am ready for automatic operation',
    explanation:
      'QRR indicates readiness for automatic or emergency operation procedures.',
    detailedExplanation:
      'QRR originally meant readiness for automatic operation but is sometimes used in emergency communications contexts. In emergency nets, it may indicate that a station is ready to receive emergency traffic or participate in emergency procedures.',
    examples: [
      'QRR? (ready for emergency operation?)',
      'QRR, standing by for traffic',
    ],
    frequency: 'rare',
  },

  // ============================================================================
  // ADDITIONAL COMMON CODES
  // ============================================================================

  QRU: {
    code: 'QRU',
    category: 'traffic',
    question: 'Have you anything for me?',
    statement: 'I have nothing for you',
    explanation:
      'QRU means "I have nothing for you." Often used at the end of a contact or to indicate no traffic.',
    detailedExplanation:
      'QRU indicates there is no further traffic or information to pass. It is commonly used in traffic nets to indicate a station has no messages to send. In casual contacts, it can signal that the operator has nothing more to add.',
    examples: [
      'QRU, 73',
      'QRU? (do you have anything else?)',
      'QRU, nothing further',
    ],
    frequency: 'occasional',
  },
};

/**
 * Q-group category metadata
 */
export const Q_GROUP_CATEGORIES: Record<QGroupCategory, { name: string; description: string }> = {
  basic: {
    name: 'Basic Operating',
    description: 'Essential codes for everyday amateur radio operation',
  },
  traffic: {
    name: 'Traffic & Control',
    description: 'Codes for traffic handling and operational control',
  },
  signal: {
    name: 'Signal Quality',
    description: 'Codes related to signal readability and strength',
  },
  equipment: {
    name: 'Direction & Equipment',
    description: 'Codes for frequency, power, and antenna direction',
  },
  emergency: {
    name: 'Emergency',
    description: 'Codes used in emergency communications',
  },
};

/**
 * Get Q-group definition by code
 */
export function getQGroup(code: string): QGroupDefinition | undefined {
  return Q_GROUPS[code.toUpperCase()];
}

/**
 * Get all Q-groups sorted by frequency
 */
export function getAllQGroups(): QGroupDefinition[] {
  return Object.values(Q_GROUPS).sort((a, b) => {
    const freqOrder = { common: 0, occasional: 1, rare: 2 };
    return freqOrder[a.frequency] - freqOrder[b.frequency];
  });
}

/**
 * Get Q-groups by category
 */
export function getQGroupsByCategory(category: QGroupCategory): QGroupDefinition[] {
  return Object.values(Q_GROUPS)
    .filter((q) => q.category === category)
    .sort((a, b) => {
      const freqOrder = { common: 0, occasional: 1, rare: 2 };
      return freqOrder[a.frequency] - freqOrder[b.frequency];
    });
}

/**
 * Get all categories with their Q-groups
 */
export function getAllCategories(): { category: QGroupCategory; qGroups: QGroupDefinition[] }[] {
  const categories: QGroupCategory[] = ['basic', 'traffic', 'signal', 'equipment', 'emergency'];
  return categories.map((category) => ({
    category,
    qGroups: getQGroupsByCategory(category),
  }));
}

/**
 * Find Q-groups in a text string
 * Returns array of Q-codes found
 */
export function findQGroupsInText(text: string): string[] {
  const qGroupPattern = /\bQ[A-Z]{2}\b/g;
  const matches = text.match(qGroupPattern) || [];
  return [...new Set(matches)].filter((code) => code in Q_GROUPS);
}
