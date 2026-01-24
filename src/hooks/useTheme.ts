/**
 * useTheme Hook
 *
 * Manages light/dark theme preference with localStorage persistence.
 * Supports system preference detection with auto mode.
 */

import { useState, useEffect, useCallback } from 'react';

export type ThemePreference = 'light' | 'dark' | 'auto';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'qsobuddy-theme';

/**
 * Get initial theme preference from localStorage
 */
function getInitialPreference(): ThemePreference {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark' || stored === 'auto') {
    return stored;
  }
  return 'dark'; // Default to dark
}

/**
 * Get system preference
 */
function getSystemTheme(): ResolvedTheme {
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

/**
 * Resolve theme preference to actual theme
 */
function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference === 'auto') {
    return getSystemTheme();
  }
  return preference;
}

/**
 * Apply theme to document
 */
function applyTheme(theme: ResolvedTheme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function useTheme() {
  const [preference, setPreferenceState] = useState<ThemePreference>(getInitialPreference);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() => resolveTheme(getInitialPreference()));

  // Apply theme on mount and changes
  useEffect(() => {
    const resolved = resolveTheme(preference);
    setResolvedTheme(resolved);
    applyTheme(resolved);
  }, [preference]);

  // Listen for system theme changes (only matters when preference is 'auto')
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = () => {
      if (preference === 'auto') {
        const resolved = getSystemTheme();
        setResolvedTheme(resolved);
        applyTheme(resolved);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [preference]);

  // Set theme preference and persist to localStorage
  const setPreference = useCallback((newPreference: ThemePreference) => {
    localStorage.setItem(STORAGE_KEY, newPreference);
    setPreferenceState(newPreference);
  }, []);

  // Cycle through: auto -> light -> dark -> auto
  const cycleTheme = useCallback(() => {
    const next: ThemePreference =
      preference === 'auto' ? 'light' :
      preference === 'light' ? 'dark' : 'auto';
    setPreference(next);
  }, [preference, setPreference]);

  return {
    preference,
    theme: resolvedTheme,
    setPreference,
    cycleTheme,
    isDark: resolvedTheme === 'dark',
  };
}
