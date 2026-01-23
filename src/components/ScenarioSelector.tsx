/**
 * ScenarioSelector Component
 *
 * Displays available scenarios as cards for selection.
 * Shows difficulty, duration, and learning objectives.
 * All text is localized.
 */

import { useTranslation } from 'react-i18next';
import type { Scenario, ScenarioCategory } from '../types';

interface ScenarioSelectorProps {
  scenarios: Scenario[];
  onSelect: (scenario: Scenario) => void;
  selectedId?: string;
}

export function ScenarioSelector({
  scenarios,
  onSelect,
  selectedId,
}: ScenarioSelectorProps) {
  const { t } = useTranslation();

  // Category metadata with icons
  const categories: { id: ScenarioCategory; icon: string }[] = [
    { id: 'casual', icon: '💬' },
    { id: 'pota', icon: '🌲' },
    { id: 'sota', icon: '⛰️' },
    { id: 'contest', icon: '🏆' },
    { id: 'repeater', icon: '📡' },
    { id: 'satellite', icon: '🛰️' },
  ];

  // Map scenario ID to translation key
  const getScenarioKey = (id: string): string => {
    const keyMap: Record<string, string> = {
      'casual-qso': 'casualQso',
      'pota-qso': 'potaQso',
      'sota-qso': 'sotaQso',
      'contest-qso': 'contestQso',
      'repeater-qso': 'repeaterQso',
      'satellite-qso': 'satelliteQso',
      'weak-signal-qso': 'weakSignalQso',
      'pirate-station-qso': 'pirateStationQso',
      'emergency-breakin-qso': 'emergencyBreakinQso',
      'mayday-qso': 'maydayQso',
      'silent-emergency-qso': 'silentEmergencyQso',
      'ssb-calling-qso': 'ssbCallingQso',
      'roundtable-qso': 'roundtableQso',
      '80m-evening-qso': 'eightyMeterEveningQso',
      '160m-nighttime-qso': 'topBandNighttimeQso',
      '20m-degrading-qso': 'twentyMeterDegradingQso',
      'leo-satellite-qso': 'leoSatelliteQso',
      '10ghz-microwave-qso': 'tenGhzMicrowaveQso',
    };
    return keyMap[id] || id;
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-slate-100 mb-2">
          {t('scenarios.choose')}
        </h2>
        <p className="text-gray-600 dark:text-slate-400">
          {t('scenarios.selectType')}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {scenarios.map((scenario) => {
          const category = categories.find((c) => c.id === scenario.category);
          const isSelected = selectedId === scenario.id;
          const scenarioKey = getScenarioKey(scenario.id);

          return (
            <button
              key={scenario.id}
              onClick={() => onSelect(scenario)}
              className={`
                text-left p-4 rounded-xl border-2 transition-all duration-200
                ${isSelected
                  ? 'border-green-500 bg-green-50 dark:bg-green-500/20 ring-2 ring-green-200 dark:ring-green-500/30'
                  : 'border-gray-200 dark:border-dark-border bg-white dark:bg-dark-secondary hover:border-gray-300 dark:hover:border-slate-500 hover:shadow-md'
                }
              `}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{category?.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-slate-100">
                      {t(`scenarios.${scenarioKey}.title`)}
                    </h3>
                    <span className="text-xs text-gray-500 dark:text-slate-500">
                      {t(`categories.${scenario.category}`)}
                    </span>
                  </div>
                </div>

                {/* Difficulty indicator */}
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`w-2 h-2 rounded-full ${
                        level <= scenario.difficulty
                          ? 'bg-yellow-400'
                          : 'bg-gray-200 dark:bg-slate-600'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-3">
                {t(`scenarios.${scenarioKey}.description`)}
              </p>

              {/* Meta info */}
              <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-slate-500">
                <span className="flex items-center gap-1">
                  <ClockIcon />
                  ~{scenario.duration} {t('scenarios.minutes')}
                </span>
                <span className="flex items-center gap-1">
                  <BookIcon />
                  {t('scenarios.objectivesCount', { count: scenario.objectives.length })}
                </span>
                {scenario.qGroupsCovered.length > 0 && (
                  <span className="flex items-center gap-1">
                    <CodeIcon />
                    {t('scenarios.qCodesCount', { count: scenario.qGroupsCovered.length })}
                  </span>
                )}
              </div>

              {/* Learning objectives (collapsed by default, shown on selection) */}
              {isSelected && (
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-dark-border">
                  <div className="text-xs font-semibold text-gray-700 dark:text-slate-300 mb-2">
                    {t('scenarios.whatYouWillLearn')}
                  </div>
                  <ul className="text-xs text-gray-600 dark:text-slate-400 space-y-1">
                    {(t(`scenarioContent.${scenarioKey}.objectives`, { returnObjects: true }) as string[]).map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-green-500 dark:text-green-400 mt-0.5">✓</span>
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Small icon components
function ClockIcon() {
  return (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}
