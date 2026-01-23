/**
 * useHelp Hook
 *
 * Manages help panel state and provides contextual help functionality.
 */

import { useState, useCallback, useMemo } from 'react';
import type { HelpState, HelpCategory, HelpTopic } from '../types';
import { HELP_TOPICS, getContextualTopics, searchTopics } from '../data/help-topics';

/**
 * Help hook return type
 */
export interface UseHelpReturn {
  /** Current help state */
  state: HelpState;

  /** Open the help panel */
  open: () => void;

  /** Close the help panel */
  close: () => void;

  /** Toggle the help panel */
  toggle: () => void;

  /** Set selected category */
  setCategory: (category: HelpCategory | 'all') => void;

  /** Set search query */
  setSearchQuery: (query: string) => void;

  /** Expand a topic */
  expandTopic: (topicId: string | null) => void;

  /** Get filtered topics based on current state */
  filteredTopics: HelpTopic[];

  /** Get contextual topics based on app state */
  getContextual: (context: {
    view?: string;
    mode?: string;
    scenarioCategory?: string;
    qsoPhase?: string;
  }) => HelpTopic[];

  /** Open help to a specific topic */
  openToTopic: (topicId: string) => void;
}

export function useHelp(): UseHelpReturn {
  const [state, setState] = useState<HelpState>({
    isOpen: false,
    selectedCategory: 'all',
    searchQuery: '',
    expandedTopicId: null,
  });

  // Open the help panel
  const open = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: true }));
  }, []);

  // Close the help panel
  const close = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  // Toggle the help panel
  const toggle = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: !prev.isOpen }));
  }, []);

  // Set selected category
  const setCategory = useCallback((category: HelpCategory | 'all') => {
    setState((prev) => ({
      ...prev,
      selectedCategory: category,
      expandedTopicId: null,
    }));
  }, []);

  // Set search query
  const setSearchQuery = useCallback((query: string) => {
    setState((prev) => ({
      ...prev,
      searchQuery: query,
      expandedTopicId: null,
    }));
  }, []);

  // Expand a topic
  const expandTopic = useCallback((topicId: string | null) => {
    setState((prev) => ({
      ...prev,
      expandedTopicId: prev.expandedTopicId === topicId ? null : topicId,
    }));
  }, []);

  // Open help to a specific topic
  const openToTopic = useCallback((topicId: string) => {
    const topic = HELP_TOPICS.find((t) => t.id === topicId);
    if (topic) {
      setState({
        isOpen: true,
        selectedCategory: topic.category,
        searchQuery: '',
        expandedTopicId: topicId,
      });
    }
  }, []);

  // Get filtered topics
  const filteredTopics = useMemo(() => {
    let topics = HELP_TOPICS;

    // Filter by search query
    if (state.searchQuery.trim()) {
      topics = searchTopics(state.searchQuery);
    }
    // Filter by category
    else if (state.selectedCategory !== 'all') {
      topics = topics.filter((t) => t.category === state.selectedCategory);
    }

    return topics;
  }, [state.searchQuery, state.selectedCategory]);

  // Get contextual topics
  const getContextual = useCallback(
    (context: {
      view?: string;
      mode?: string;
      scenarioCategory?: string;
      qsoPhase?: string;
    }) => {
      return getContextualTopics(context);
    },
    []
  );

  return {
    state,
    open,
    close,
    toggle,
    setCategory,
    setSearchQuery,
    expandTopic,
    filteredTopics,
    getContextual,
    openToTopic,
  };
}
