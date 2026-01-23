/**
 * Input Validation Utilities
 *
 * Provides validation and sanitization for user inputs
 * to prevent rendering issues and ensure data integrity.
 */

/**
 * Maximum input lengths for different fields
 */
export const INPUT_LIMITS = {
  /** Callsign input (e.g., DL1ABC) */
  callsign: 10,

  /** Operator name */
  name: 50,

  /** Free-form QSO response */
  freeResponse: 200,

  /** Search query */
  search: 100,

  /** General text input */
  general: 500,
};

/**
 * Sanitize text input by removing potentially problematic characters
 * while preserving legitimate radio communication content
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }

  return input
    // Remove null bytes and other control characters (except newlines and tabs)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    // Remove potential script injection attempts
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Remove HTML tags but keep content
    .replace(/<[^>]*>/g, '')
    // Normalize multiple spaces to single space
    .replace(/\s+/g, ' ')
    // Trim whitespace
    .trim();
}

/**
 * Validate and format a callsign
 * Returns null if invalid, formatted callsign if valid
 */
export function validateCallsign(input: string): string | null {
  const sanitized = sanitizeInput(input).toUpperCase();

  // Empty is allowed (user hasn't entered yet)
  if (sanitized === '') {
    return '';
  }

  // Callsign pattern: 1-2 letters, 1 digit, 1-4 letters/digits
  // Examples: W1ABC, DL1ABC, VK2XYZ, 9A1AAA
  const callsignPattern = /^[A-Z0-9]{1,2}\d[A-Z0-9]{1,4}$/;

  if (!callsignPattern.test(sanitized)) {
    return null;
  }

  if (sanitized.length > INPUT_LIMITS.callsign) {
    return null;
  }

  return sanitized;
}

/**
 * Validate operator name
 */
export function validateName(input: string): string | null {
  const sanitized = sanitizeInput(input);

  if (sanitized.length > INPUT_LIMITS.name) {
    return sanitized.substring(0, INPUT_LIMITS.name);
  }

  return sanitized;
}

/**
 * Validate free-form response input
 */
export function validateFreeResponse(input: string): {
  isValid: boolean;
  sanitized: string;
  error?: string;
} {
  const sanitized = sanitizeInput(input);

  if (sanitized.length === 0) {
    return {
      isValid: false,
      sanitized: '',
      error: 'validation.emptyResponse',
    };
  }

  if (sanitized.length > INPUT_LIMITS.freeResponse) {
    return {
      isValid: false,
      sanitized: sanitized.substring(0, INPUT_LIMITS.freeResponse),
      error: 'validation.tooLong',
    };
  }

  return {
    isValid: true,
    sanitized,
  };
}

/**
 * Check if input contains only valid radio communication characters
 * (letters, numbers, spaces, and common punctuation)
 */
export function isValidRadioText(input: string): boolean {
  // Allow letters, numbers, spaces, and common radio punctuation
  const validPattern = /^[A-Za-z0-9\s.,!?/-]+$/;
  return validPattern.test(input);
}

/**
 * Format input for display (escape any remaining special chars)
 */
export function escapeForDisplay(input: string): string {
  return sanitizeInput(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Validate that a value is within acceptable range
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return typeof value === 'number' && !isNaN(value) && value >= min && value <= max;
}

/**
 * Validate signal report format (e.g., "59", "57", "55")
 */
export function validateSignalReport(input: string): boolean {
  const sanitized = sanitizeInput(input);

  // RS format: readability (1-5), strength (1-9)
  // RST format: readability (1-5), strength (1-9), tone (1-9)
  const rsPattern = /^[1-5][1-9]$/;
  const rstPattern = /^[1-5][1-9][1-9]$/;

  return rsPattern.test(sanitized) || rstPattern.test(sanitized);
}

/**
 * Extract callsigns from text
 */
export function extractCallsigns(text: string): string[] {
  const sanitized = sanitizeInput(text).toUpperCase();
  const callsignPattern = /\b[A-Z0-9]{1,2}\d[A-Z0-9]{1,4}\b/g;
  const matches = sanitized.match(callsignPattern);
  return matches ? [...new Set(matches)] : [];
}
