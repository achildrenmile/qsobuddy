/**
 * Validators
 *
 * Validation utilities for free mode input.
 * Checks callsign format, Q-group usage, and QSO structure.
 */

/**
 * Validate that a string looks like a valid amateur callsign
 * Simplified pattern - covers most common formats
 */
export function isValidCallsign(text: string): boolean {
  // Common callsign patterns:
  // US: W1ABC, KD9XYZ, N0CALL, etc.
  // International variations supported too
  const callsignPattern = /^[A-Z]{1,2}[0-9]{1,2}[A-Z]{1,4}$/i;
  return callsignPattern.test(text.trim());
}

/**
 * Extract potential callsigns from text
 */
export function extractCallsigns(text: string): string[] {
  const pattern = /\b[A-Z]{1,2}[0-9]{1,2}[A-Z]{1,4}\b/gi;
  const matches = text.match(pattern) || [];
  return [...new Set(matches.map((m) => m.toUpperCase()))];
}

/**
 * Check if text contains a valid signal report
 * Returns the report if found, null otherwise
 */
export function extractSignalReport(text: string): string | null {
  // Common formats: "59", "5-9", "5 by 9", "five nine", etc.
  const patterns = [
    /\b([1-5])[\s-]?([1-9])\b/, // "59" or "5-9" or "5 9"
    /\b([1-5])\s*by\s*([1-9])\b/i, // "5 by 9"
    /\b(one|two|three|four|five)\s*(one|two|three|four|five|six|seven|eight|nine)\b/i, // "five nine"
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      // Convert word numbers if needed
      const wordToNum: Record<string, string> = {
        one: '1', two: '2', three: '3', four: '4', five: '5',
        six: '6', seven: '7', eight: '8', nine: '9',
      };

      let r = match[1];
      let s = match[2];

      if (wordToNum[r.toLowerCase()]) r = wordToNum[r.toLowerCase()];
      if (wordToNum[s.toLowerCase()]) s = wordToNum[s.toLowerCase()];

      return `${r}${s}`;
    }
  }

  return null;
}

/**
 * Check if text uses proper phonetics for a callsign
 */
export function usesPhonetics(text: string): boolean {
  const phoneticWords = [
    'alpha', 'bravo', 'charlie', 'delta', 'echo', 'foxtrot', 'golf',
    'hotel', 'india', 'juliet', 'kilo', 'lima', 'mike', 'november',
    'oscar', 'papa', 'quebec', 'romeo', 'sierra', 'tango', 'uniform',
    'victor', 'whiskey', 'xray', 'x-ray', 'yankee', 'zulu',
    'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
    'eight', 'nine', 'niner',
  ];

  const lowerText = text.toLowerCase();
  const count = phoneticWords.filter((word) => lowerText.includes(word)).length;

  // Consider it phonetic if at least 3 phonetic words are present
  return count >= 3;
}

/**
 * Check for common Q-groups in text
 */
export function findQGroups(text: string): string[] {
  const qGroupPattern = /\bQ[A-Z]{2}\b/gi;
  const matches = text.match(qGroupPattern) || [];
  return [...new Set(matches.map((m) => m.toUpperCase()))];
}

/**
 * Check if response follows proper QSO etiquette
 * Returns array of suggestions
 */
export function checkEtiquette(
  text: string,
  _context: { speaker: 'user'; type: string }
): string[] {
  const suggestions: string[] = [];

  // Check for common issues
  if (text.includes('over and out')) {
    suggestions.push(
      '"Over and out" is contradictory - use "over" (expecting reply) or "out/clear" (done), not both'
    );
  }

  if (text.toLowerCase().includes('roger wilco')) {
    suggestions.push(
      '"Roger Wilco" is more military/aviation. In ham radio, "roger" or "copy" is sufficient'
    );
  }

  // Encourage phonetics for callsigns
  const callsigns = extractCallsigns(text);
  if (callsigns.length > 0 && !usesPhonetics(text)) {
    suggestions.push(
      'Consider using phonetics for callsigns to improve clarity'
    );
  }

  return suggestions;
}

/**
 * Rate a response quality (for feedback)
 * Returns 0-100 score
 */
export function rateResponse(
  text: string,
  expected: {
    mustContain?: string[];
    shouldContain?: string[];
    pattern?: string;
  }
): { score: number; feedback: string[] } {
  let score = 100;
  const feedback: string[] = [];

  // Check must-contain items
  if (expected.mustContain) {
    for (const item of expected.mustContain) {
      if (!text.toLowerCase().includes(item.toLowerCase())) {
        score -= 30;
        feedback.push(`Missing: ${item}`);
      }
    }
  }

  // Check should-contain items (less penalty)
  if (expected.shouldContain) {
    for (const item of expected.shouldContain) {
      if (!text.toLowerCase().includes(item.toLowerCase())) {
        score -= 10;
        feedback.push(`Consider including: ${item}`);
      }
    }
  }

  // Check pattern match
  if (expected.pattern) {
    const regex = new RegExp(expected.pattern, 'i');
    if (!regex.test(text)) {
      score -= 20;
      feedback.push('Response format could be improved');
    }
  }

  return {
    score: Math.max(0, score),
    feedback,
  };
}
