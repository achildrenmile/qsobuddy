/**
 * QGroupTooltip Component
 *
 * Displays an explanation popup for Q-groups.
 * Can be triggered by click or hover.
 * All text is localized.
 */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { QGroupDefinition } from '../types';
import { getQGroup } from '../data/q-groups';

interface QGroupTooltipProps {
  code: string;
  children: React.ReactNode;
  onLearn?: (code: string) => void;
}

export function QGroupTooltip({ code, children, onLearn }: QGroupTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const definition = getQGroup(code);

  if (!definition) {
    return <>{children}</>;
  }

  return (
    <span className="relative inline-block">
      <button
        type="button"
        className="font-bold text-blue-600 hover:text-blue-800 underline decoration-dotted cursor-help"
        onClick={() => {
          setIsOpen(!isOpen);
          if (onLearn) onLearn(code);
        }}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {children}
      </button>

      {isOpen && (
        <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 md:w-80">
          <QGroupPopup definition={definition} code={code} />
        </div>
      )}
    </span>
  );
}

interface QGroupPopupProps {
  definition: QGroupDefinition;
  code: string;
}

export function QGroupPopup({ definition, code }: QGroupPopupProps) {
  const { t } = useTranslation();

  // Try to get localized content, fall back to definition
  const question = t(`qGroups.${code}.question`, { defaultValue: definition.question });
  const statement = t(`qGroups.${code}.statement`, { defaultValue: definition.statement });
  const explanation = t(`qGroups.${code}.explanation`, { defaultValue: definition.explanation });
  const examples = t(`qGroups.${code}.examples`, { returnObjects: true, defaultValue: definition.examples }) as string[];

  return (
    <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 text-left">
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <span className="font-mono font-bold text-lg text-blue-600">
          {code}
        </span>
        <span
          className={`text-xs px-2 py-0.5 rounded-full ${
            definition.frequency === 'common'
              ? 'bg-green-100 text-green-700'
              : definition.frequency === 'occasional'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-gray-100 text-gray-700'
          }`}
        >
          {t(`qGroups.${definition.frequency}`)}
        </span>
      </div>

      {/* Question form */}
      <div className="mb-2">
        <div className="text-xs text-gray-500 uppercase tracking-wide">
          {t('qGroups.asQuestion')}
        </div>
        <div className="text-sm text-gray-800">{question}</div>
      </div>

      {/* Statement form */}
      <div className="mb-3">
        <div className="text-xs text-gray-500 uppercase tracking-wide">
          {t('qGroups.asStatement')}
        </div>
        <div className="text-sm text-gray-800">{statement}</div>
      </div>

      {/* Explanation */}
      <div className="text-sm text-gray-600 bg-gray-50 rounded p-2 mb-2">
        {explanation}
      </div>

      {/* Examples */}
      <div>
        <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
          {t('qGroups.examples')}
        </div>
        <ul className="text-xs text-gray-600 space-y-1">
          {(Array.isArray(examples) ? examples : definition.examples).slice(0, 2).map((ex, i) => (
            <li key={i} className="italic">
              "{ex}"
            </li>
          ))}
        </ul>
      </div>

      {/* Tooltip arrow */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r border-b border-gray-200 transform rotate-45" />
    </div>
  );
}

/**
 * Inline Q-group reference (smaller, inline display)
 */
interface QGroupInlineProps {
  code: string;
}

export function QGroupInline({ code }: QGroupInlineProps) {
  const definition = getQGroup(code);

  if (!definition) {
    return <span className="font-mono">{code}</span>;
  }

  return (
    <QGroupTooltip code={code}>
      <span className="font-mono">{code}</span>
    </QGroupTooltip>
  );
}
