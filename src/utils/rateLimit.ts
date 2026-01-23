/**
 * Rate Limiting Utilities
 *
 * Provides client-side rate limiting for actions to prevent
 * rapid-fire inputs and abuse scenarios.
 */

/**
 * Rate limit configuration
 */
export interface RateLimitConfig {
  /** Maximum number of actions allowed in the time window */
  maxActions: number;

  /** Time window in milliseconds */
  windowMs: number;

  /** Cooldown period after hitting limit (ms) */
  cooldownMs: number;
}

/**
 * Rate limit state
 */
export interface RateLimitState {
  /** Timestamps of recent actions */
  actions: number[];

  /** Whether currently in cooldown */
  inCooldown: boolean;

  /** When cooldown ends (timestamp) */
  cooldownEnds: number;
}

/**
 * Default rate limit configurations for different action types
 */
export const RATE_LIMITS: Record<string, RateLimitConfig> = {
  // Scenario submissions (answers, responses)
  submission: {
    maxActions: 5,
    windowMs: 10000, // 5 submissions per 10 seconds
    cooldownMs: 5000,
  },

  // Scenario restarts
  restart: {
    maxActions: 3,
    windowMs: 30000, // 3 restarts per 30 seconds
    cooldownMs: 10000,
  },

  // Hint requests
  hint: {
    maxActions: 5,
    windowMs: 30000, // 5 hints per 30 seconds
    cooldownMs: 5000,
  },

  // General button clicks (play/pause, etc.)
  button: {
    maxActions: 20,
    windowMs: 10000, // 20 clicks per 10 seconds
    cooldownMs: 2000,
  },

  // Help panel opens
  help: {
    maxActions: 10,
    windowMs: 60000, // 10 opens per minute
    cooldownMs: 3000,
  },
};

/**
 * Create a rate limiter for a specific action type
 */
export function createRateLimiter(config: RateLimitConfig) {
  let state: RateLimitState = {
    actions: [],
    inCooldown: false,
    cooldownEnds: 0,
  };

  return {
    /**
     * Check if an action is allowed and record it if so
     * @returns true if action is allowed, false if rate limited
     */
    checkAndRecord(): boolean {
      const now = Date.now();

      // Check if in cooldown
      if (state.inCooldown) {
        if (now >= state.cooldownEnds) {
          // Cooldown expired, reset
          state.inCooldown = false;
          state.actions = [];
        } else {
          return false;
        }
      }

      // Remove old actions outside the window
      state.actions = state.actions.filter(
        (timestamp) => now - timestamp < config.windowMs
      );

      // Check if limit reached
      if (state.actions.length >= config.maxActions) {
        state.inCooldown = true;
        state.cooldownEnds = now + config.cooldownMs;
        return false;
      }

      // Record action
      state.actions.push(now);
      return true;
    },

    /**
     * Check if currently rate limited (without recording)
     */
    isLimited(): boolean {
      const now = Date.now();

      if (state.inCooldown && now < state.cooldownEnds) {
        return true;
      }

      const recentActions = state.actions.filter(
        (timestamp) => now - timestamp < config.windowMs
      );

      return recentActions.length >= config.maxActions;
    },

    /**
     * Get remaining cooldown time in milliseconds
     */
    getRemainingCooldown(): number {
      if (!state.inCooldown) return 0;
      const remaining = state.cooldownEnds - Date.now();
      return Math.max(0, remaining);
    },

    /**
     * Reset the rate limiter
     */
    reset(): void {
      state = {
        actions: [],
        inCooldown: false,
        cooldownEnds: 0,
      };
    },
  };
}

/**
 * Debounce function - delays execution until after wait ms have elapsed
 * since the last call
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function (this: unknown, ...args: Parameters<T>) {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}

/**
 * Throttle function - limits execution to at most once per wait ms
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function (this: unknown, ...args: Parameters<T>) {
    const now = Date.now();
    const remaining = wait - (now - lastCall);

    if (remaining <= 0) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      lastCall = now;
      func.apply(this, args);
    } else if (!timeout) {
      timeout = setTimeout(() => {
        lastCall = Date.now();
        timeout = null;
        func.apply(this, args);
      }, remaining);
    }
  };
}
