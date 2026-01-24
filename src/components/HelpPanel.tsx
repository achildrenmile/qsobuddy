/**
 * HelpPanel Component
 *
 * Slide-out panel with help content, categories, and search.
 * Provides contextual and general help for the application.
 */

import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { HelpCategory, HelpTopic } from '../types';
import { HELP_CATEGORIES, getTopicById } from '../data/help-topics';

interface HelpPanelProps {
  /** Whether the panel is open */
  isOpen: boolean;

  /** Selected category */
  selectedCategory: HelpCategory | 'all';

  /** Search query */
  searchQuery: string;

  /** Expanded topic ID */
  expandedTopicId: string | null;

  /** Filtered topics to display */
  topics: HelpTopic[];

  /** Close the panel */
  onClose: () => void;

  /** Set category */
  onSetCategory: (category: HelpCategory | 'all') => void;

  /** Set search query */
  onSetSearchQuery: (query: string) => void;

  /** Expand a topic */
  onExpandTopic: (topicId: string | null) => void;
}

export function HelpPanel({
  isOpen,
  selectedCategory,
  searchQuery,
  expandedTopicId,
  topics,
  onClose,
  onSetCategory,
  onSetSearchQuery,
  onExpandTopic,
}: HelpPanelProps) {
  const { t } = useTranslation();
  const panelRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus search input when panel opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isOpen &&
        panelRef.current &&
        !panelRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const categories = Object.entries(HELP_CATEGORIES) as [HelpCategory, { icon: string; titleKey: string }][];

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 z-40" />

      {/* Panel */}
      <div
        ref={panelRef}
        className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-dark-secondary shadow-2xl z-50 flex flex-col animate-slide-in-right"
      >
        {/* Header */}
        <div className="p-4 bg-blue-600 text-white">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">❓</span>
              <h2 className="text-lg font-bold">{t('help.title')}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-blue-500 rounded-lg transition-colors"
              aria-label={t('help.close')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSetSearchQuery(e.target.value)}
              placeholder={t('help.searchPlaceholder')}
              className="w-full px-4 py-2 pl-10 bg-blue-500 text-white placeholder-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {searchQuery && (
              <button
                onClick={() => onSetSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-200 hover:text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Category tabs */}
        {!searchQuery && (
          <div className="p-2 border-b border-gray-200 dark:border-dark-border bg-white dark:bg-dark-secondary overflow-x-auto">
            <div className="flex gap-1 min-w-max">
              <button
                onClick={() => onSetCategory('all')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === 'all'
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                    : 'text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-dark-tertiary'
                }`}
              >
                {t('help.allTopics')}
              </button>
              {categories.map(([cat, info]) => (
                <button
                  key={cat}
                  onClick={() => onSetCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-1 ${
                    selectedCategory === cat
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                      : 'text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-dark-tertiary'
                  }`}
                >
                  <span>{info.icon}</span>
                  <span className="hidden sm:inline">{t(info.titleKey)}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Topics list */}
        <div className="flex-1 overflow-y-auto p-4 bg-white dark:bg-dark-secondary">
          {topics.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-slate-400">
              <p>{t('help.noResults')}</p>
            </div>
          ) : (
            <div className="space-y-2">
              {topics.map((topic) => (
                <HelpTopicCard
                  key={topic.id}
                  topic={topic}
                  isExpanded={expandedTopicId === topic.id}
                  onToggle={() => onExpandTopic(topic.id)}
                  onNavigateToTopic={onExpandTopic}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-tertiary text-center text-xs text-gray-500 dark:text-slate-500">
          <p>{t('help.footer')}</p>
        </div>
      </div>

      <style>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.2s ease-out;
        }
      `}</style>
    </>
  );
}

/**
 * Individual help topic card
 */
interface HelpTopicCardProps {
  topic: HelpTopic;
  isExpanded: boolean;
  onToggle: () => void;
  onNavigateToTopic: (topicId: string) => void;
}

function HelpTopicCard({ topic, isExpanded, onToggle, onNavigateToTopic }: HelpTopicCardProps) {
  const { t } = useTranslation();
  const categoryInfo = HELP_CATEGORIES[topic.category];

  return (
    <div className="border border-gray-200 dark:border-dark-border rounded-lg overflow-hidden">
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full p-3 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-dark-tertiary transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">{categoryInfo.icon}</span>
          <span className="font-medium text-gray-800 dark:text-slate-100">{t(topic.titleKey)}</span>
        </div>
        <svg
          className={`w-5 h-5 text-gray-400 dark:text-slate-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="px-3 pb-3 pt-0">
          <div className="pl-8">
            <p className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed whitespace-pre-line">
              {t(topic.contentKey)}
            </p>

            {/* Related topics */}
            {topic.relatedTopics && topic.relatedTopics.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-dark-border">
                <p className="text-xs text-gray-500 dark:text-slate-500 mb-2">{t('help.relatedTopics')}:</p>
                <div className="flex flex-wrap gap-1">
                  {topic.relatedTopics.map((relatedId) => {
                    const relatedTopic = getTopicById(relatedId);
                    if (!relatedTopic) return null;
                    return (
                      <button
                        key={relatedId}
                        onClick={() => onNavigateToTopic(relatedId)}
                        className="px-2 py-1 text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                      >
                        {t(relatedTopic.titleKey)}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Floating help button
 * Uses safe area insets for mobile devices with notches/home indicators
 */
interface HelpButtonProps {
  onClick: () => void;
}

export function HelpButton({ onClick }: HelpButtonProps) {
  const { t } = useTranslation();

  return (
    <button
      onClick={onClick}
      className="fixed w-14 h-14 sm:w-12 sm:h-12 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-full shadow-lg hover:shadow-xl active:shadow-md transition-all flex items-center justify-center z-30"
      style={{
        bottom: 'max(1rem, env(safe-area-inset-bottom, 0px) + 0.5rem)',
        right: 'max(1rem, env(safe-area-inset-right, 0px) + 0.5rem)',
      }}
      aria-label={t('help.openHelp')}
      title={t('help.openHelp')}
    >
      <span className="text-xl sm:text-lg font-bold">?</span>
    </button>
  );
}
