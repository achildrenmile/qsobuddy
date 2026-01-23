/**
 * useRateLimit Hook
 *
 * Provides rate limiting for component actions with
 * React state integration and user feedback.
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { createRateLimiter, RATE_LIMITS, type RateLimitConfig } from '../utils/rateLimit';

export interface UseRateLimitOptions {
  /** Action type from predefined limits, or custom config */
  type?: keyof typeof RATE_LIMITS;

  /** Custom rate limit configuration */
  config?: RateLimitConfig;

  /** Callback when rate limited */
  onLimited?: () => void;
}

export interface UseRateLimitReturn {
  /** Whether currently rate limited */
  isLimited: boolean;

  /** Remaining cooldown in seconds */
  cooldownSeconds: number;

  /** Wrap an action with rate limiting */
  withRateLimit: <T extends (...args: unknown[]) => unknown>(
    action: T
  ) => (...args: Parameters<T>) => ReturnType<T> | undefined;

  /** Check and record an action manually */
  checkAction: () => boolean;

  /** Reset the rate limiter */
  reset: () => void;
}

export function useRateLimit(options: UseRateLimitOptions = {}): UseRateLimitReturn {
  const { type = 'button', config, onLimited } = options;

  // Get rate limit config
  const limitConfig = config || RATE_LIMITS[type];

  // Create rate limiter (stable reference)
  const limiterRef = useRef(createRateLimiter(limitConfig));

  // State for UI updates
  const [isLimited, setIsLimited] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  // Update cooldown timer
  useEffect(() => {
    if (!isLimited) return;

    const updateCooldown = () => {
      const remaining = limiterRef.current.getRemainingCooldown();
      if (remaining <= 0) {
        setIsLimited(false);
        setCooldownSeconds(0);
      } else {
        setCooldownSeconds(Math.ceil(remaining / 1000));
      }
    };

    // Update immediately
    updateCooldown();

    // Update every second
    const interval = setInterval(updateCooldown, 1000);

    return () => clearInterval(interval);
  }, [isLimited]);

  // Check and record an action
  const checkAction = useCallback(() => {
    const allowed = limiterRef.current.checkAndRecord();

    if (!allowed) {
      setIsLimited(true);
      setCooldownSeconds(Math.ceil(limiterRef.current.getRemainingCooldown() / 1000));
      onLimited?.();
    }

    return allowed;
  }, [onLimited]);

  // Wrap an action with rate limiting
  const withRateLimit = useCallback(
    <T extends (...args: unknown[]) => unknown>(action: T) => {
      return (...args: Parameters<T>): ReturnType<T> | undefined => {
        if (checkAction()) {
          return action(...args) as ReturnType<T>;
        }
        return undefined;
      };
    },
    [checkAction]
  );

  // Reset the rate limiter
  const reset = useCallback(() => {
    limiterRef.current.reset();
    setIsLimited(false);
    setCooldownSeconds(0);
  }, []);

  return {
    isLimited,
    cooldownSeconds,
    withRateLimit,
    checkAction,
    reset,
  };
}

/**
 * Simple debounce hook
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Hook for debounced callback
 */
export function useDebouncedCallback<T extends (...args: unknown[]) => unknown>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );
}
