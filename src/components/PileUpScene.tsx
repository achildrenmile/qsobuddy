/**
 * PileUpScene Component
 *
 * Displays pile-up training with multiple simultaneous callers.
 * User must identify and work stations from the pile-up.
 */

import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { PileUpScenario, PileUpCaller, PileUpState } from '../types';

interface PileUpSceneProps {
  scenario: PileUpScenario;
  onComplete: (score: number, total: number) => void;
  onBack: () => void;
}

export function PileUpScene({ scenario, onComplete, onBack }: PileUpSceneProps) {
  const { t } = useTranslation();

  const [state, setState] = useState<PileUpState>({
    scenario,
    currentRound: 0,
    selectedCallerId: null,
    workedStations: [],
    userResponse: '',
    phase: 'listening',
    correctSelections: 0,
    totalAttempts: 0,
    isComplete: false,
    feedback: [],
  });

  const currentRoundData = scenario.rounds[state.currentRound];
  const selectedCaller = currentRoundData?.callers.find(
    (c) => c.id === state.selectedCallerId
  );

  // Auto-advance from listening to selecting after delay
  useEffect(() => {
    if (state.phase === 'listening') {
      const timer = setTimeout(() => {
        setState((prev) => ({ ...prev, phase: 'selecting' }));
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state.phase, state.currentRound]);

  // Handle selecting a caller from the pile-up
  const handleSelectCaller = useCallback((callerId: string) => {
    setState((prev) => ({
      ...prev,
      selectedCallerId: callerId,
      phase: 'responding',
      totalAttempts: prev.totalAttempts + 1,
    }));
  }, []);

  // Handle submitting response to selected caller
  const handleSubmitResponse = useCallback(() => {
    if (!selectedCaller) return;

    const isCorrect = state.userResponse
      .toUpperCase()
      .includes(selectedCaller.callsign);

    setState((prev) => ({
      ...prev,
      phase: 'confirming',
      correctSelections: isCorrect
        ? prev.correctSelections + 1
        : prev.correctSelections,
      workedStations: [...prev.workedStations, selectedCaller.callsign],
      feedback: [
        ...prev.feedback,
        isCorrect
          ? t('pileup.feedback.correct', { callsign: selectedCaller.callsign })
          : t('pileup.feedback.incorrect', { callsign: selectedCaller.callsign }),
      ],
    }));

    // Auto-advance after showing confirmation
    setTimeout(() => {
      advanceToNextRound();
    }, 2000);
  }, [selectedCaller, state.userResponse, t]);

  // Advance to next round or complete
  const advanceToNextRound = useCallback(() => {
    setState((prev) => {
      const nextRound = prev.currentRound + 1;
      if (nextRound >= scenario.rounds.length) {
        return { ...prev, isComplete: true, phase: 'complete' };
      }
      return {
        ...prev,
        currentRound: nextRound,
        selectedCallerId: null,
        userResponse: '',
        phase: 'listening',
      };
    });
  }, [scenario.rounds.length]);

  // Handle completion
  useEffect(() => {
    if (state.isComplete) {
      onComplete(state.correctSelections, state.totalAttempts);
    }
  }, [state.isComplete, state.correctSelections, state.totalAttempts, onComplete]);

  // Request QRZ (ask for repeat)
  const handleQRZ = useCallback(() => {
    setState((prev) => ({
      ...prev,
      feedback: [...prev.feedback, t('pileup.feedback.qrz')],
      phase: 'listening',
    }));
  }, [t]);

  if (state.isComplete) {
    return (
      <CompletionScreen
        correctSelections={state.correctSelections}
        totalAttempts={state.totalAttempts}
        workedStations={state.workedStations}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-lg">{scenario.title}</h2>
            <p className="text-blue-100 text-sm">{scenario.frequency}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-blue-100">{t('pileup.round')}</div>
            <div className="font-bold">
              {state.currentRound + 1} / {scenario.rounds.length}
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-blue-200">
        <div
          className="h-full bg-green-500 transition-all duration-300"
          style={{
            width: `${((state.currentRound + 1) / scenario.rounds.length) * 100}%`,
          }}
        />
      </div>

      {/* Main content area */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Phase indicator */}
        <div className="text-center mb-4">
          <span
            className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
              state.phase === 'listening'
                ? 'bg-yellow-100 text-yellow-800'
                : state.phase === 'selecting'
                  ? 'bg-blue-100 text-blue-800'
                  : state.phase === 'responding'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-purple-100 text-purple-800'
            }`}
          >
            {t(`pileup.phase.${state.phase}`)}
          </span>
        </div>

        {/* Pile-up callers display */}
        {(state.phase === 'listening' || state.phase === 'selecting') && (
          <div className="space-y-3 mb-6">
            <h3 className="text-sm font-semibold text-gray-600 text-center">
              {t('pileup.incomingCalls')}
            </h3>
            <div className="grid gap-3">
              {currentRoundData?.callers.map((caller, index) => (
                <CallerBubble
                  key={caller.id}
                  caller={caller}
                  index={index}
                  isSelectable={state.phase === 'selecting'}
                  isSelected={state.selectedCallerId === caller.id}
                  onSelect={() => handleSelectCaller(caller.id)}
                />
              ))}
            </div>

            {/* QRZ button */}
            {state.phase === 'selecting' && (
              <div className="text-center mt-4">
                <button
                  onClick={handleQRZ}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm transition-colors"
                >
                  QRZ? ({t('pileup.askRepeat')})
                </button>
              </div>
            )}

            {/* Hint */}
            {state.phase === 'selecting' && currentRoundData?.hint && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
                <span className="font-medium">💡 {t('pileup.hint')}:</span>{' '}
                {currentRoundData.hint}
              </div>
            )}
          </div>
        )}

        {/* Response input */}
        {state.phase === 'responding' && selectedCaller && (
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800 mb-2">
                {t('pileup.respondTo', { callsign: selectedCaller.heardCallsign })}
              </p>
              <p className="text-xs text-blue-600">
                {t('pileup.respondHint')}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('pileup.yourResponse')}
              </label>
              <input
                type="text"
                value={state.userResponse}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    userResponse: e.target.value.toUpperCase(),
                  }))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSubmitResponse();
                }}
                placeholder={`${selectedCaller.heardCallsign} 5 9`}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg font-mono text-lg uppercase focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                autoFocus
              />
            </div>

            <button
              onClick={handleSubmitResponse}
              disabled={!state.userResponse.trim()}
              className="w-full py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white font-bold rounded-lg transition-colors"
            >
              {t('pileup.transmit')}
            </button>
          </div>
        )}

        {/* Confirmation display */}
        {state.phase === 'confirming' && selectedCaller && (
          <div className="text-center space-y-4">
            <div className="p-6 bg-green-50 rounded-xl border border-green-200">
              <div className="text-4xl mb-2">✅</div>
              <p className="font-bold text-green-800">
                {t('pileup.worked', { callsign: selectedCaller.callsign })}
              </p>
              <p className="text-sm text-green-600 mt-1">
                {t('pileup.report')}: {selectedCaller.signalReport}
              </p>
            </div>

            {/* Explanation */}
            {currentRoundData?.explanation && (
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-sm text-amber-800">
                  <span className="font-medium">📖 </span>
                  {currentRoundData.explanation}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Feedback log */}
        {state.feedback.length > 0 && (
          <div className="mt-6 p-3 bg-gray-100 rounded-lg">
            <h4 className="text-xs font-semibold text-gray-500 mb-2">
              {t('pileup.log')}
            </h4>
            <div className="space-y-1 text-xs text-gray-600 max-h-32 overflow-y-auto">
              {state.feedback.slice(-5).map((msg, i) => (
                <div key={i}>{msg}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom stats bar */}
      <div className="bg-white border-t border-gray-200 p-3 sm:p-4">
        <div className="flex justify-between items-center gap-2">
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-gray-700 active:text-gray-900 text-sm min-h-[44px] px-2"
          >
            ← <span className="hidden xs:inline">{t('pileup.exit')}</span>
          </button>
          <div className="flex gap-2 sm:gap-4 text-xs sm:text-sm">
            <span className="text-gray-600">
              <span className="hidden sm:inline">{t('pileup.worked')}: </span>{state.workedStations.length}
            </span>
            <span className="text-green-600 font-medium">
              <span className="hidden sm:inline">{t('pileup.accuracy')}: </span>
              {state.totalAttempts > 0
                ? Math.round((state.correctSelections / state.totalAttempts) * 100)
                : 0}
              %
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Individual caller bubble in the pile-up
 */
interface CallerBubbleProps {
  caller: PileUpCaller;
  index: number;
  isSelectable: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

function CallerBubble({
  caller,
  index,
  isSelectable,
  isSelected,
  onSelect,
}: CallerBubbleProps) {
  // Visual style based on signal strength
  const signalStyles = {
    5: 'bg-green-100 border-green-300 text-green-900',
    4: 'bg-blue-100 border-blue-300 text-blue-900',
    3: 'bg-yellow-100 border-yellow-300 text-yellow-900',
    2: 'bg-orange-100 border-orange-300 text-orange-900',
    1: 'bg-red-100 border-red-300 text-red-900',
  };

  const style = signalStyles[caller.signalStrength as keyof typeof signalStyles] || signalStyles[3];

  return (
    <button
      onClick={isSelectable ? onSelect : undefined}
      disabled={!isSelectable}
      className={`
        w-full p-4 rounded-xl border-2 text-left transition-all
        ${style}
        ${isSelectable ? 'hover:scale-[1.02] hover:shadow-md cursor-pointer' : 'cursor-default'}
        ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
        ${caller.hasQsb ? 'animate-pulse' : ''}
      `}
      style={{
        animationDelay: `${index * 100}ms`,
        opacity: caller.signalStrength / 5,
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Signal strength indicator */}
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={`w-1.5 h-${level + 2} rounded-full ${
                  level <= caller.signalStrength ? 'bg-current' : 'bg-gray-300'
                }`}
                style={{ height: `${level * 4 + 4}px` }}
              />
            ))}
          </div>

          {/* Callsign */}
          <span className="font-mono font-bold text-lg">
            {caller.heardCallsign}
          </span>

          {/* QSB indicator */}
          {caller.hasQsb && (
            <span className="text-xs px-2 py-0.5 bg-white/50 rounded">
              QSB
            </span>
          )}
        </div>

        {/* Transmission text preview - hidden on small screens */}
        <span className="hidden sm:inline text-sm opacity-75 truncate max-w-[100px] sm:max-w-[150px]">
          "{caller.text}"
        </span>
      </div>
    </button>
  );
}

/**
 * Completion screen
 */
interface CompletionScreenProps {
  correctSelections: number;
  totalAttempts: number;
  workedStations: string[];
  onBack: () => void;
}

function CompletionScreen({
  correctSelections,
  totalAttempts,
  workedStations,
  onBack,
}: CompletionScreenProps) {
  const { t } = useTranslation();
  const accuracy = totalAttempts > 0 ? Math.round((correctSelections / totalAttempts) * 100) : 0;

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-green-50 to-white">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {t('pileup.complete.title')}
        </h2>
        <p className="text-gray-600 mb-6">{t('pileup.complete.subtitle')}</p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-3xl font-bold text-green-600">
              {workedStations.length}
            </div>
            <div className="text-sm text-gray-600">{t('pileup.complete.stationsWorked')}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-3xl font-bold text-blue-600">{accuracy}%</div>
            <div className="text-sm text-gray-600">{t('pileup.complete.accuracy')}</div>
          </div>
        </div>

        {/* Worked stations list */}
        {workedStations.length > 0 && (
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">
              {t('pileup.complete.loggedContacts')}
            </h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {workedStations.map((call) => (
                <span
                  key={call}
                  className="px-2 py-1 bg-green-100 text-green-800 rounded font-mono text-sm"
                >
                  {call}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={onBack}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors"
        >
          {t('pileup.complete.backToMenu')}
        </button>
      </div>
    </div>
  );
}
