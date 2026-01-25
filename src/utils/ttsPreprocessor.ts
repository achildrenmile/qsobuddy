/**
 * TTS Text Preprocessor for Amateur Radio
 *
 * Converts amateur radio text to TTS-friendly format:
 * - Callsigns are spelled using NATO phonetic alphabet
 * - Signal reports (RST) are spoken as individual digits
 * - Q-codes are preserved but can be expanded
 */

import { NATO_ALPHABET } from '../data/nato-phonetics';

/**
 * Convert a single character to its NATO phonetic equivalent
 */
function charToPhonetic(char: string): string {
  const upper = char.toUpperCase();
  if (upper === '/') return 'stroke';
  if (upper === ' ') return ' ';
  const entry = NATO_ALPHABET[upper];
  return entry ? entry.word : char;
}

/**
 * Convert a callsign to NATO phonetics
 * OE8KTN -> Oscar Echo Eight Kilo Tango November
 */
function callsignToPhonetic(callsign: string): string {
  return callsign
    .toUpperCase()
    .split('')
    .map(charToPhonetic)
    .join(' ');
}

/**
 * Convert a number to individual spoken digits
 * 59 -> five nine
 * 599 -> five nine nine
 */
function numberToSpokenDigits(num: string): string {
  const digitWords: Record<string, string> = {
    '0': 'zero',
    '1': 'one',
    '2': 'two',
    '3': 'three',
    '4': 'four',
    '5': 'five',
    '6': 'six',
    '7': 'seven',
    '8': 'eight',
    '9': 'nine',
  };

  return num
    .split('')
    .map((digit) => digitWords[digit] || digit)
    .join(' ');
}

/**
 * Regex patterns for amateur radio elements
 */
const PATTERNS = {
  // Callsign pattern: 1-2 letters, optional digit, 1 digit, 1-4 letters, optional /suffix
  // Examples: OE8KTN, W1ABC, DL1ABC, OE8YML/P, 9A1A
  callsign: /\b([A-Z]{1,2}[0-9]?[0-9][A-Z]{1,4})(\/[A-Z]{1,3})?\b/gi,

  // SOTA reference: OE/KT-001, DL/BY-001, etc.
  sotaRef: /\b([A-Z]{1,2})\/([A-Z]{2})-(\d{3})\b/gi,

  // POTA reference: OE-0001, DL-0001, K-0001, etc.
  potaRef: /\b([A-Z]{1,2})-(\d{4})\b/gi,

  // RST signal report: 2-3 digits like 59, 599, 57, 339
  // Must be standalone or followed by specific words
  signalReport: /\b([1-5][1-9][1-9]?)\b(?=\s|$|[,.]|\s+(?:und|and|für|for|ur|your))/gi,

  // Standalone numbers that should be spoken as digits (frequency, etc.)
  // Like 14.250, 7.074, 144.300
  frequency: /\b(\d{1,3}\.\d{3})\b/g,

  // Q-codes that should be spelled out letter by letter
  qCode: /\b(Q[A-Z]{2})\b/gi,
};


/**
 * Preprocess text for TTS in amateur radio context
 *
 * @param text - The original text
 * @param options - Preprocessing options
 * @returns Text optimized for TTS
 */
export function preprocessForTTS(
  text: string,
  options: {
    phoneticCallsigns?: boolean;
    spokenDigitReports?: boolean;
    expandQCodes?: boolean;
  } = {}
): string {
  const {
    phoneticCallsigns = true,
    spokenDigitReports = true,
    expandQCodes = false,
  } = options;

  let result = text;

  // Step 1a: Convert SOTA references to phonetic (before callsigns to avoid partial matches)
  // OE/KT-001 -> Oscar Echo stroke Kilo Tango dash zero zero one
  if (phoneticCallsigns) {
    result = result.replace(PATTERNS.sotaRef, (_, country, region, number) => {
      const countryPhonetic = callsignToPhonetic(country);
      const regionPhonetic = callsignToPhonetic(region);
      const numberPhonetic = numberToSpokenDigits(number);
      return `${countryPhonetic} stroke ${regionPhonetic} dash ${numberPhonetic}`;
    });
  }

  // Step 1b: Convert POTA references to phonetic
  // OE-0001 -> Oscar Echo dash zero zero zero one
  if (phoneticCallsigns) {
    result = result.replace(PATTERNS.potaRef, (_, country, number) => {
      const countryPhonetic = callsignToPhonetic(country);
      const numberPhonetic = numberToSpokenDigits(number);
      return `${countryPhonetic} dash ${numberPhonetic}`;
    });
  }

  // Step 1c: Convert callsigns to phonetic
  if (phoneticCallsigns) {
    result = result.replace(PATTERNS.callsign, (_, callsign, suffix) => {
      const phonetic = callsignToPhonetic(callsign);
      if (suffix) {
        // Handle portable/mobile suffixes
        const suffixPhonetic = callsignToPhonetic(suffix.substring(1)); // Remove leading /
        return `${phonetic} stroke ${suffixPhonetic}`;
      }
      return phonetic;
    });
  }

  // Step 2: Convert signal reports to spoken digits
  if (spokenDigitReports) {
    // Handle hyphenated signal reports like "5-9" -> "five nine"
    result = result.replace(
      /\b([1-5])-([1-9])\b/g,
      (_, first, second) => `${numberToSpokenDigits(first)} ${numberToSpokenDigits(second)}`
    );

    // Handle hyphenated RST reports like "5-9-9" -> "five nine nine"
    result = result.replace(
      /\b([1-5])-([1-9])-([1-9])\b/g,
      (_, first, second, third) => `${numberToSpokenDigits(first)} ${numberToSpokenDigits(second)} ${numberToSpokenDigits(third)}`
    );

    // First, handle explicit "RST" or "Rapport" patterns
    result = result.replace(
      /\b(RST|rapport|report|signal)\s*:?\s*([1-5][1-9][1-9]?)\b/gi,
      (_, label, num) => `${label} ${numberToSpokenDigits(num)}`
    );

    // Handle patterns like "gibt 59" or "ur 59" or "you're 59"
    result = result.replace(
      /\b(gibt|gives|ur|your|you.?re)\s+([1-5][1-9][1-9]?)\b/gi,
      (_, word, num) => `${word} ${numberToSpokenDigits(num)}`
    );

    // Handle standalone 2-3 digit signal reports that look like RST
    // Be more conservative here to avoid converting all numbers
    result = result.replace(
      /\b([1-5][1-9])\b(?!\s*(?:MHz|kHz|Watt|W|m|km|min|sec|Jahr|year|Uhr|o.?clock|\d))/gi,
      (_, num) => {
        // Only convert if it's clearly a signal report context
        // 55, 57, 59 are very common reports
        if (/^[3-5][5-9]$/.test(num)) {
          return numberToSpokenDigits(num);
        }
        return num;
      }
    );
  }

  // Step 3: Optionally expand Q-codes
  if (expandQCodes) {
    result = result.replace(PATTERNS.qCode, (match) => {
      return match
        .toUpperCase()
        .split('')
        .map(charToPhonetic)
        .join(' ');
    });
  }

  // Step 4: Handle frequencies - speak as "one four point two five zero"
  result = result.replace(PATTERNS.frequency, (match) => {
    const [whole, decimal] = match.split('.');
    const wholeSpoken = numberToSpokenDigits(whole);
    const decimalSpoken = numberToSpokenDigits(decimal);
    return `${wholeSpoken} point ${decimalSpoken}`;
  });

  // Step 5: Clean up multiple spaces
  result = result.replace(/\s+/g, ' ').trim();

  return result;
}

/**
 * Check if text contains amateur radio elements that need preprocessing
 */
export function needsPreprocessing(text: string): boolean {
  return (
    PATTERNS.callsign.test(text) ||
    /\b[1-5][1-9][1-9]?\b/.test(text) ||
    PATTERNS.qCode.test(text)
  );
}
