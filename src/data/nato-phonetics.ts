/**
 * NATO Phonetic Alphabet
 *
 * The NATO phonetic alphabet is used in amateur radio to spell out
 * callsigns and other important information clearly, especially in
 * poor band conditions.
 */

import type { PhoneticEntry } from '../types';

export const NATO_ALPHABET: Record<string, PhoneticEntry> = {
  A: { letter: 'A', word: 'Alpha', pronunciation: 'AL-fah' },
  B: { letter: 'B', word: 'Bravo', pronunciation: 'BRAH-voh' },
  C: { letter: 'C', word: 'Charlie', pronunciation: 'CHAR-lee' },
  D: { letter: 'D', word: 'Delta', pronunciation: 'DELL-tah' },
  E: { letter: 'E', word: 'Echo', pronunciation: 'ECK-oh' },
  F: { letter: 'F', word: 'Foxtrot', pronunciation: 'FOKS-trot' },
  G: { letter: 'G', word: 'Golf', pronunciation: 'GOLF' },
  H: { letter: 'H', word: 'Hotel', pronunciation: 'hoh-TELL' },
  I: { letter: 'I', word: 'India', pronunciation: 'IN-dee-ah' },
  J: { letter: 'J', word: 'Juliet', pronunciation: 'JEW-lee-ett' },
  K: { letter: 'K', word: 'Kilo', pronunciation: 'KEY-loh' },
  L: { letter: 'L', word: 'Lima', pronunciation: 'LEE-mah' },
  M: { letter: 'M', word: 'Mike', pronunciation: 'MIKE' },
  N: { letter: 'N', word: 'November', pronunciation: 'no-VEM-ber' },
  O: { letter: 'O', word: 'Oscar', pronunciation: 'OSS-cah' },
  P: { letter: 'P', word: 'Papa', pronunciation: 'pah-PAH' },
  Q: { letter: 'Q', word: 'Quebec', pronunciation: 'keh-BECK' },
  R: { letter: 'R', word: 'Romeo', pronunciation: 'ROW-me-oh' },
  S: { letter: 'S', word: 'Sierra', pronunciation: 'see-AIR-rah' },
  T: { letter: 'T', word: 'Tango', pronunciation: 'TANG-go' },
  U: { letter: 'U', word: 'Uniform', pronunciation: 'YOU-nee-form' },
  V: { letter: 'V', word: 'Victor', pronunciation: 'VIK-tah' },
  W: { letter: 'W', word: 'Whiskey', pronunciation: 'WISS-key' },
  X: { letter: 'X', word: 'X-ray', pronunciation: 'ECKS-ray' },
  Y: { letter: 'Y', word: 'Yankee', pronunciation: 'YANG-key' },
  Z: { letter: 'Z', word: 'Zulu', pronunciation: 'ZOO-loo' },
  // Numbers
  '0': { letter: '0', word: 'Zero', pronunciation: 'ZEE-ro' },
  '1': { letter: '1', word: 'One', pronunciation: 'WUN' },
  '2': { letter: '2', word: 'Two', pronunciation: 'TOO' },
  '3': { letter: '3', word: 'Three', pronunciation: 'TREE' },
  '4': { letter: '4', word: 'Four', pronunciation: 'FOW-er' },
  '5': { letter: '5', word: 'Five', pronunciation: 'FIFE' },
  '6': { letter: '6', word: 'Six', pronunciation: 'SIX' },
  '7': { letter: '7', word: 'Seven', pronunciation: 'SEV-en' },
  '8': { letter: '8', word: 'Eight', pronunciation: 'AIT' },
  '9': { letter: '9', word: 'Nine', pronunciation: 'NIN-er' },
};

/**
 * Convert a callsign to NATO phonetics
 * Example: W1ABC -> Whiskey One Alpha Bravo Charlie
 */
export function toPhonetic(text: string): string {
  return text
    .toUpperCase()
    .split('')
    .map((char) => {
      if (char === ' ') return ' ';
      if (char === '/') return 'Stroke';
      const entry = NATO_ALPHABET[char];
      return entry ? entry.word : char;
    })
    .join(' ');
}

/**
 * Get phonetic for a single character
 */
export function getPhonetic(char: string): PhoneticEntry | undefined {
  return NATO_ALPHABET[char.toUpperCase()];
}

/**
 * Check if text contains valid phonetic spelling
 * Returns true if the text appears to use phonetics
 */
export function containsPhonetics(text: string): boolean {
  const phoneticWords = Object.values(NATO_ALPHABET).map((p) =>
    p.word.toLowerCase()
  );
  const words = text.toLowerCase().split(/\s+/);
  const phoneticCount = words.filter((w) => phoneticWords.includes(w)).length;
  // Consider it phonetic if more than 2 phonetic words are present
  return phoneticCount >= 2;
}

/**
 * Extract callsign from phonetic spelling
 * Example: "Whiskey One Alpha Bravo Charlie" -> "W1ABC"
 */
export function fromPhonetic(text: string): string {
  const reverseMap: Record<string, string> = {};
  Object.entries(NATO_ALPHABET).forEach(([char, entry]) => {
    reverseMap[entry.word.toLowerCase()] = char;
  });

  return text
    .toLowerCase()
    .split(/\s+/)
    .map((word) => {
      if (word === 'stroke') return '/';
      return reverseMap[word] || '';
    })
    .join('');
}

/**
 * Format a callsign with phonetic pronunciation hint
 * Returns an object with both the callsign and its phonetic expansion
 */
export function formatCallsignWithPhonetic(callsign: string): {
  callsign: string;
  phonetic: string;
} {
  return {
    callsign: callsign.toUpperCase(),
    phonetic: toPhonetic(callsign),
  };
}
