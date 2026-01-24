/**
 * ScenarioSelector Component
 *
 * Displays available scenarios as cards with direct start buttons.
 * Each card has Watch and Guided mode buttons for immediate start.
 * All text is localized.
 */

import { useTranslation } from 'react-i18next';
import type { Scenario, ScenarioCategory, Mode } from '../types';

interface ScenarioSelectorProps {
  scenarios: Scenario[];
  onStart: (scenario: Scenario, mode: Mode) => void;
}

export function ScenarioSelector({
  scenarios,
  onStart,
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
          const scenarioKey = getScenarioKey(scenario.id);

          return (
            <div
              key={scenario.id}
              className="p-4 rounded-xl border-2 border-gray-200 dark:border-dark-border bg-white dark:bg-dark-secondary hover:border-gray-300 dark:hover:border-slate-500 hover:shadow-md transition-all duration-200"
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

              {/* Start buttons */}
              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => onStart(scenario, 'watch')}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors min-h-[44px]"
                >
                  <span>👁️</span>
                  <span>{t('modes.watch.name')}</span>
                </button>
                <button
                  onClick={() => onStart(scenario, 'guided')}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors min-h-[44px]"
                >
                  <span>🎯</span>
                  <span>{t('modes.guided.name')}</span>
                </button>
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
            </div>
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
