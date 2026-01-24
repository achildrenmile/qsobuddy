/**
 * QGroupGlossary Component
 *
 * Displays all Q-groups organized by category with filtering.
 * Shows learning progress with visual distinction between
 * learned and unlearned codes.
 */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { QGroupCategory, QGroupDefinition } from '../types';
import { getAllCategories } from '../data/q-groups';
import { useQGroupTracker } from '../hooks/useQGroupTracker';

interface QGroupGlossaryProps {
  onBack: () => void;
}

export function QGroupGlossary({ onBack }: QGroupGlossaryProps) {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<QGroupCategory | 'all'>('all');
  const [expandedCode, setExpandedCode] = useState<string | null>(null);
  const { isLearned, markAsLearned, progress, learnedQGroups, totalQGroups } = useQGroupTracker();

  const categories = getAllCategories();
  const allCategories: QGroupCategory[] = ['basic', 'traffic', 'signal', 'equipment', 'emergency'];

  // Filter Q-groups based on selected category
  const filteredQGroups = selectedCategory === 'all'
    ? categories.flatMap((c) => c.qGroups)
    : categories.find((c) => c.category === selectedCategory)?.qGroups || [];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto">
      {/* Back button */}
      <button
        onClick={onBack}
        className="mb-4 flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        {t('glossary.back')}
      </button>

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-slate-100 mb-2">
          {t('glossary.title')}
        </h2>
        <p className="text-gray-600 dark:text-slate-400 mb-4">
          {t('glossary.description')}
        </p>

        {/* Progress bar */}
        <div className="bg-gray-100 dark:bg-dark-tertiary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
              {t('glossary.progress')}
            </span>
            <span className="text-sm text-gray-600 dark:text-slate-400">
              {learnedQGroups.length} / {totalQGroups} ({progress}%)
            </span>
          </div>
          <div className="w-full h-3 bg-gray-200 dark:bg-dark-border rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="mb-6 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-dark-tertiary text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-dark-border'
            }`}
          >
            {t('glossary.allCategories')}
          </button>
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-dark-tertiary text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-dark-border'
              }`}
            >
              {t(`glossary.categories.${cat}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Category description */}
      {selectedCategory !== 'all' && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-300">
            {t(`glossary.categoryDescriptions.${selectedCategory}`)}
          </p>
        </div>
      )}

      {/* Q-group list */}
      <div className="space-y-3">
        {filteredQGroups.map((qGroup) => (
          <QGroupCard
            key={qGroup.code}
            qGroup={qGroup}
            isExpanded={expandedCode === qGroup.code}
            isLearned={isLearned(qGroup.code)}
            onToggle={() => {
              setExpandedCode(expandedCode === qGroup.code ? null : qGroup.code);
              if (!isLearned(qGroup.code)) {
                markAsLearned(qGroup.code);
              }
            }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-8 p-4 bg-gray-50 dark:bg-dark-tertiary rounded-lg">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
          {t('glossary.legend')}
        </h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-gray-600 dark:text-slate-400">{t('glossary.learned')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-gray-300 dark:bg-slate-600" />
            <span className="text-gray-600 dark:text-slate-400">{t('glossary.notLearned')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
              {t('qGroups.common')}
            </span>
            <span className="text-gray-600 dark:text-slate-400">{t('glossary.frequentlyUsed')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400">
              {t('qGroups.occasional')}
            </span>
            <span className="text-gray-600 dark:text-slate-400">{t('glossary.sometimesUsed')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-300">
              {t('qGroups.rare')}
            </span>
            <span className="text-gray-600 dark:text-slate-400">{t('glossary.rarelyUsed')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface QGroupCardProps {
  qGroup: QGroupDefinition;
  isExpanded: boolean;
  isLearned: boolean;
  onToggle: () => void;
}

function QGroupCard({ qGroup, isExpanded, isLearned, onToggle }: QGroupCardProps) {
  const { t } = useTranslation();

  // Get localized content
  const question = t(`qGroups.${qGroup.code}.question`, { defaultValue: qGroup.question });
  const statement = t(`qGroups.${qGroup.code}.statement`, { defaultValue: qGroup.statement });
  const explanation = t(`qGroups.${qGroup.code}.explanation`, { defaultValue: qGroup.explanation });
  const detailedExplanation = t(`qGroups.${qGroup.code}.detailedExplanation`, {
    defaultValue: qGroup.detailedExplanation || '',
  });
  const examples = t(`qGroups.${qGroup.code}.examples`, {
    returnObjects: true,
    defaultValue: qGroup.examples,
  }) as string[];

  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all ${
        isLearned
          ? 'border-green-200 dark:border-green-800 bg-green-50/30 dark:bg-green-900/10'
          : 'border-gray-200 dark:border-dark-border bg-white dark:bg-dark-secondary'
      }`}
    >
      {/* Header - always visible */}
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50/50 dark:hover:bg-dark-tertiary/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          {/* Learned indicator */}
          <div
            className={`w-3 h-3 rounded-full flex-shrink-0 ${
              isLearned ? 'bg-green-500' : 'bg-gray-300 dark:bg-slate-600'
            }`}
          />

          {/* Code */}
          <span className="font-mono font-bold text-lg text-blue-600 dark:text-blue-400">
            {qGroup.code}
          </span>

          {/* Frequency badge */}
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              qGroup.frequency === 'common'
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                : qGroup.frequency === 'occasional'
                  ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                  : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-300'
            }`}
          >
            {t(`qGroups.${qGroup.frequency}`)}
          </span>

          {/* Category badge */}
          <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
            {t(`glossary.categories.${qGroup.category}`)}
          </span>
        </div>

        {/* Expand/collapse icon */}
        <svg
          className={`w-5 h-5 text-gray-400 dark:text-slate-500 transition-transform ${
            isExpanded ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Brief info - always visible */}
      <div className="px-4 pb-3 -mt-1">
        <p className="text-sm text-gray-600 dark:text-slate-400">{explanation}</p>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-2 border-t border-gray-100 dark:border-dark-border space-y-4">
          {/* Question form */}
          <div>
            <div className="text-xs text-gray-500 dark:text-slate-500 uppercase tracking-wide mb-1">
              {t('qGroups.asQuestion')}
            </div>
            <div className="text-gray-800 dark:text-slate-200 font-medium">{question}</div>
          </div>

          {/* Statement form */}
          <div>
            <div className="text-xs text-gray-500 dark:text-slate-500 uppercase tracking-wide mb-1">
              {t('qGroups.asStatement')}
            </div>
            <div className="text-gray-800 dark:text-slate-200 font-medium">{statement}</div>
          </div>

          {/* Detailed explanation */}
          {detailedExplanation && (
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
              <div className="text-xs text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-1">
                {t('glossary.detailedExplanation')}
              </div>
              <p className="text-sm text-blue-900 dark:text-blue-200">{detailedExplanation}</p>
            </div>
          )}

          {/* Examples */}
          <div>
            <div className="text-xs text-gray-500 dark:text-slate-500 uppercase tracking-wide mb-2">
              {t('qGroups.examples')}
            </div>
            <ul className="space-y-2">
              {(Array.isArray(examples) ? examples : qGroup.examples).map((ex, i) => (
                <li
                  key={i}
                  className="text-sm text-gray-700 dark:text-slate-300 bg-gray-50 dark:bg-dark-tertiary rounded px-3 py-2 italic"
                >
                  "{ex}"
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
