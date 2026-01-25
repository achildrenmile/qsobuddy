/**
 * QSOScene Component
 *
 * The main scene component that displays:
 * - Two operators (avatars)
 * - Speech bubbles between them
 * - Input controls for guided mode
 * - Control bar for playback
 */

import { useMemo, useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import type { ScenarioState, ScenarioStep, OperatorConfig } from '../types';
import { OperatorAvatar } from './OperatorAvatar';
import { SpeechBubble, HintBubble, ExplanationBubble } from './SpeechBubble';
import { ResponseSelector } from './ResponseSelector';
import { ControlBar } from './ControlBar';
import { translateScenarioStep } from '../utils/scenarioTranslations';

interface QSOSceneProps {
  state: ScenarioState;
  currentStep: ScenarioStep | null;
  visibleHints: string[];
  onAdvance: () => void;
  onTogglePlay: () => void;
  onRequestHint: () => void;
  onReset: () => void;
  onGuidedResponse: (optionId: string) => { feedback: string; isCorrect: boolean };
  interpolate: (text: string) => string;
  onQGroupClick?: (code: string) => void;
  // Audio props
  audioEnabled: boolean;
  isAudioSpeaking: boolean;
  audioVoices: SpeechSynthesisVoice[];
  audioVoiceURI: string | null;
  audioVolume: number;
  audioRate: number;
  onSetAudioEnabled: (enabled: boolean) => void;
  onSetAudioVoice: (voiceURI: string | null) => void;
  onSetAudioVolume: (volume: number) => void;
  onSetAudioRate: (rate: number) => void;
  onPlayStepAudio: (text: string, speaker?: 'user' | 'other') => void;
  onStopAudio: () => void;
}

export function QSOScene({
  state,
  currentStep,
  visibleHints,
  onAdvance,
  onTogglePlay,
  onRequestHint,
  onReset,
  onGuidedResponse,
  interpolate,
  onQGroupClick,
  // Audio props
  audioEnabled,
  isAudioSpeaking,
  audioVoices,
  audioVoiceURI,
  audioVolume,
  audioRate,
  onSetAudioEnabled,
  onSetAudioVoice,
  onSetAudioVolume,
  onSetAudioRate,
  onPlayStepAudio,
  onStopAudio,
}: QSOSceneProps) {
  const { t } = useTranslation();
  const { scenario, mode, completedSteps, isComplete, awaitingInput, hintIndex } = state;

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

  // Track which step is currently playing audio
  const [playingStepId, setPlayingStepId] = useState<string | null>(null);

  // Update playing step ID based on current audio state
  useEffect(() => {
    if (!isAudioSpeaking) {
      setPlayingStepId(null);
    }
  }, [isAudioSpeaking]);

  // Handle play audio for a specific bubble
  const handlePlayAudio = useCallback((stepId: string, text: string, speaker: 'user' | 'other') => {
    setPlayingStepId(stepId);
    onPlayStepAudio(text, speaker);
  }, [onPlayStepAudio]);

  // Configure operators based on scenario
  const userOperator: OperatorConfig = useMemo(() => ({
    name: state.userName,
    callsign: state.userCallsign,
    variant: 'user',
    state: currentStep?.speaker === 'user' && !isComplete ? 'transmitting' : 'listening',
  }), [state.userName, state.userCallsign, currentStep, isComplete]);

  const otherOperator: OperatorConfig = useMemo(() => ({
    name: scenario?.otherName || 'OM',
    callsign: scenario?.otherCallsign || 'OE8FHK',
    variant: scenario?.category === 'pota'
      ? 'pota'
      : scenario?.category === 'sota'
        ? 'sota'
        : scenario?.category === 'contest'
          ? 'contest'
          : scenario?.category === 'repeater'
            ? 'repeater'
            : scenario?.category === 'satellite'
              ? 'satellite'
              : 'dx',
    state: currentStep?.speaker === 'other' && !isComplete ? 'transmitting' : 'listening',
  }), [scenario, currentStep, isComplete]);

  // Check if current step has hints available
  const hasMoreHints = currentStep?.hints
    ? hintIndex < currentStep.hints.length
    : false;

  return (
    <div className="flex flex-col h-full">
      {/* Scene header - scenario info */}
      {scenario && (
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold">{t(`scenarios.${getScenarioKey(scenario.id)}.title`)}</h2>
              <p className="text-blue-200 text-sm">
                {scenario.category === 'pota' && scenario.reference && (
                  <span className="mr-2">📍 {scenario.reference}</span>
                )}
                {scenario.category === 'sota' && scenario.reference && (
                  <span className="mr-2">🏔️ {scenario.reference}</span>
                )}
                {scenario.otherQth && scenario.otherQth}
              </p>
            </div>
            <div className="text-right text-sm">
              <div className="text-blue-200">{t('scenarios.working')}</div>
              <div className="font-mono font-bold">{scenario.otherCallsign}</div>
            </div>
          </div>
        </div>
      )}

      {/* Main conversation area */}
      <div className="flex-1 overflow-auto bg-gradient-to-b from-gray-100 to-gray-200 dark:from-dark-secondary dark:to-dark-primary">
        {/* Operators */}
        <div className="sticky top-0 bg-white/90 dark:bg-dark-secondary/90 backdrop-blur border-b border-gray-200 dark:border-dark-border z-10">
          <div className="flex items-center justify-between px-4 md:px-8 py-4">
            <OperatorAvatar config={otherOperator} side="left" />
            <OperatorAvatar config={userOperator} side="right" />
          </div>
        </div>

        {/* Conversation bubbles */}
        <div className="px-4 md:px-8 py-4 space-y-4 min-h-[200px]">
          {/* Completed steps */}
          {completedSteps.map((completed, index) => {
            // Translate the completed step to current language
            const translatedStep = scenario
              ? translateScenarioStep(scenario.id, completed.step)
              : completed.step;
            const bubbleText = completed.userInput || interpolate(translatedStep.text);
            return (
              <div key={`${completed.step.id}-${index}`}>
                <SpeechBubble
                  text={bubbleText}
                  speaker={translatedStep.speaker}
                  type={translatedStep.type}
                  animation="none"
                  onQGroupClick={onQGroupClick}
                  audioEnabled={audioEnabled}
                  isAudioPlaying={playingStepId === completed.step.id && isAudioSpeaking}
                  onPlayAudio={() => handlePlayAudio(completed.step.id, bubbleText, translatedStep.speaker)}
                />
                {/* Show explanation after step if available and in watch mode */}
                {mode === 'watch' && translatedStep.explanation && (
                  <ExplanationBubble explanation={translatedStep.explanation} />
                )}
              </div>
            );
          })}

          {/* Current step (if not completed) */}
          {currentStep && !isComplete && (
            <div>
              {/* Show the current step if it's from "other" or in watch mode */}
              {(currentStep.speaker === 'other' || mode === 'watch') && (
                <SpeechBubble
                  text={interpolate(currentStep.text)}
                  speaker={currentStep.speaker}
                  type={currentStep.type}
                  isActive={true}
                  animation="appear"
                  onQGroupClick={onQGroupClick}
                  audioEnabled={audioEnabled}
                  isAudioPlaying={playingStepId === currentStep.id && isAudioSpeaking}
                  onPlayAudio={() => handlePlayAudio(currentStep.id, interpolate(currentStep.text), currentStep.speaker)}
                />
              )}

              {/* Show explanation in watch mode */}
              {mode === 'watch' && currentStep.explanation && (
                <ExplanationBubble explanation={currentStep.explanation} />
              )}

              {/* Hints */}
              {visibleHints.map((hint, index) => (
                <HintBubble key={index} hint={hint} index={index} />
              ))}
            </div>
          )}

          {/* Completion message */}
          {isComplete && state.feedback && (
            <div className="flex justify-center my-6">
              <div className="bg-green-500/20 border-2 border-green-500/40 rounded-xl p-6 max-w-md text-center">
                <div className="text-4xl mb-3">🎉</div>
                <h3 className="text-xl font-bold text-green-400 mb-2">
                  {t('completion.title')}
                </h3>
                <p className="text-green-300 mb-4">{state.feedback.message}</p>

                {/* Score display */}
                <div className="flex justify-center gap-8 mb-4">
                  <div>
                    <div className="text-3xl font-bold text-green-400">
                      {state.feedback.score}%
                    </div>
                    <div className="text-xs text-green-400">{t('completion.score')}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-400">
                      {state.feedback.correctResponses}/{state.feedback.totalResponses}
                    </div>
                    <div className="text-xs text-green-400">{t('completion.correct')}</div>
                  </div>
                </div>

                {/* Q-groups learned */}
                {state.feedback.qGroupsUsed.length > 0 && (
                  <div className="text-sm text-green-300 mb-3">
                    <span className="font-medium">{t('completion.qCodesPracticed')} </span>
                    {state.feedback.qGroupsUsed.join(', ')}
                  </div>
                )}

                {/* Suggestions */}
                {state.feedback.suggestions.length > 0 && (
                  <div className="text-sm text-slate-300 bg-dark-tertiary rounded-lg p-3">
                    {state.feedback.suggestions.map((suggestion, i) => (
                      <p key={i} className="mb-1 last:mb-0">💡 {suggestion}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User input area (guided mode) */}
        {!isComplete && awaitingInput && currentStep?.speaker === 'user' && (
          <div className="px-4 md:px-8 py-4 bg-gray-50 dark:bg-dark-tertiary border-t border-gray-200 dark:border-dark-border">
            {mode === 'guided' && currentStep.options && (
              <ResponseSelector
                options={currentStep.options}
                onSelect={onGuidedResponse}
                interpolate={interpolate}
              />
            )}
          </div>
        )}
      </div>

      {/* Control bar */}
      <ControlBar
        mode={mode}
        isPlaying={state.isPlaying}
        canShowHint={!!currentStep?.hints?.length}
        hasMoreHints={hasMoreHints}
        isComplete={isComplete}
        awaitingInput={awaitingInput}
        onTogglePlay={onTogglePlay}
        onAdvance={onAdvance}
        onRequestHint={onRequestHint}
        onReset={onReset}
        // Audio props
        audioEnabled={audioEnabled}
        audioVolume={audioVolume}
        audioRate={audioRate}
        audioVoiceURI={audioVoiceURI}
        audioVoices={audioVoices}
        isAudioSpeaking={isAudioSpeaking}
        onToggleAudio={onSetAudioEnabled}
        onAudioVolumeChange={onSetAudioVolume}
        onAudioRateChange={onSetAudioRate}
        onAudioVoiceChange={onSetAudioVoice}
        onAudioStop={onStopAudio}
      />
    </div>
  );
}
