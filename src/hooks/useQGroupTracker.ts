/**
 * useQGroupTracker Hook
 *
 * Tracks which Q-groups the user has learned.
 * Persists to localStorage for cross-session tracking.
 */

import { useState, useEffect, useCallback } from 'react';
import type { QGroupDefinition } from '../types';
import { Q_GROUPS, getQGroup } from '../data/q-groups';

const STORAGE_KEY = 'qsobuddy-learned-qgroups';

export interface UseQGroupTrackerReturn {
  // State
  learnedQGroups: string[];
  totalQGroups: number;
  progress: number; // 0-100 percentage

  // Actions
  markAsLearned: (code: string) => void;
  markMultipleAsLearned: (codes: string[]) => void;
  resetProgress: () => void;

  // Queries
  isLearned: (code: string) => boolean;
  getDefinition: (code: string) => QGroupDefinition | undefined;
  getUnlearnedQGroups: () => string[];
}

export function useQGroupTracker(): UseQGroupTrackerReturn {
  const [learnedQGroups, setLearnedQGroups] = useState<string[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setLearnedQGroups(parsed);
        }
      }
    } catch (e) {
      console.warn('Failed to load learned Q-groups from storage:', e);
    }
  }, []);

  // Save to localStorage when changed
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(learnedQGroups));
    } catch (e) {
      console.warn('Failed to save learned Q-groups to storage:', e);
    }
  }, [learnedQGroups]);

  const totalQGroups = Object.keys(Q_GROUPS).length;
  const progress = totalQGroups > 0
    ? Math.round((learnedQGroups.length / totalQGroups) * 100)
    : 0;

  const markAsLearned = useCallback((code: string) => {
    const upperCode = code.toUpperCase();
    setLearnedQGroups((prev) => {
      if (prev.includes(upperCode)) return prev;
      return [...prev, upperCode];
    });
  }, []);

  const markMultipleAsLearned = useCallback((codes: string[]) => {
    const upperCodes = codes.map((c) => c.toUpperCase());
    setLearnedQGroups((prev) => {
      const newCodes = upperCodes.filter((c) => !prev.includes(c));
      if (newCodes.length === 0) return prev;
      return [...prev, ...newCodes];
    });
  }, []);

  const resetProgress = useCallback(() => {
    setLearnedQGroups([]);
  }, []);

  const isLearned = useCallback(
    (code: string) => learnedQGroups.includes(code.toUpperCase()),
    [learnedQGroups]
  );

  const getDefinition = useCallback((code: string) => getQGroup(code), []);

  const getUnlearnedQGroups = useCallback(() => {
    return Object.keys(Q_GROUPS).filter(
      (code) => !learnedQGroups.includes(code)
    );
  }, [learnedQGroups]);

  return {
    learnedQGroups,
    totalQGroups,
    progress,
    markAsLearned,
    markMultipleAsLearned,
    resetProgress,
    isLearned,
    getDefinition,
    getUnlearnedQGroups,
  };
}
