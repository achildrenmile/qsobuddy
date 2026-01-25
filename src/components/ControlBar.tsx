/**
 * ControlBar Component
 *
 * Play/Pause controls and hint button.
 * Used in watch mode for playback control.
 * All text is localized.
 */

import { useTranslation } from 'react-i18next';
import type { Mode } from '../types';
import { AudioControls } from './AudioControls';

interface ControlBarProps {
  mode: Mode;
  isPlaying: boolean;
  canShowHint: boolean;
  hasMoreHints: boolean;
  isComplete: boolean;
  awaitingInput: boolean;
  onTogglePlay: () => void;
  onRequestHint: () => void;
  onAdvance: () => void;
  onReset: () => void;
  // Audio props
  audioEnabled: boolean;
  audioVolume: number;
  audioRate: number;
  audioVoiceURI: string | null;
  audioVoices: SpeechSynthesisVoice[];
  isAudioSpeaking: boolean;
  onToggleAudio: (enabled: boolean) => void;
  onAudioVolumeChange: (volume: number) => void;
  onAudioRateChange: (rate: number) => void;
  onAudioVoiceChange: (voiceURI: string | null) => void;
  onAudioStop: () => void;
}

export function ControlBar({
  mode,
  isPlaying,
  canShowHint,
  hasMoreHints,
  isComplete,
  awaitingInput,
  onTogglePlay,
  onRequestHint,
  onAdvance,
  onReset,
  // Audio props
  audioEnabled,
  audioVolume,
  audioRate,
  audioVoiceURI,
  audioVoices,
  isAudioSpeaking,
  onToggleAudio,
  onAudioVolumeChange,
  onAudioRateChange,
  onAudioVoiceChange,
  onAudioStop,
}: ControlBarProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 py-3 sm:py-4 px-4 sm:px-6 bg-gray-100 dark:bg-dark-tertiary border-t border-gray-200 dark:border-dark-border">
      {/* Watch mode controls */}
      {mode === 'watch' && !isComplete && (
        <>
          {/* Play/Pause button */}
          <button
            onClick={onTogglePlay}
            className={`
              flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg font-medium
              transition-colors min-h-[44px]
              ${isPlaying
                ? 'bg-yellow-500 hover:bg-yellow-600 active:bg-yellow-700 text-white'
                : 'bg-green-500 hover:bg-green-600 active:bg-green-700 text-white'
              }
            `}
          >
            {isPlaying ? (
              <>
                <PauseIcon />
                <span className="hidden xs:inline">{t('controls.pause')}</span>
              </>
            ) : (
              <>
                <PlayIcon />
                <span className="hidden xs:inline">{t('controls.play')}</span>
              </>
            )}
          </button>

          {/* Step forward button (when paused) */}
          {!isPlaying && (
            <button
              onClick={onAdvance}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg font-medium
                bg-gray-500 hover:bg-gray-600 active:bg-gray-700 dark:bg-slate-600 dark:hover:bg-slate-500 dark:active:bg-slate-400 text-white dark:text-slate-100 transition-colors min-h-[44px]"
            >
              <StepIcon />
              <span className="hidden xs:inline">{t('controls.next')}</span>
            </button>
          )}

          {/* Reset button */}
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg font-medium
              bg-red-500 hover:bg-red-600 active:bg-red-700 text-white transition-colors min-h-[44px]"
            title={t('controls.reset')}
          >
            <ResetIcon />
            <span className="hidden xs:inline">{t('controls.reset')}</span>
          </button>
        </>
      )}

      {/* Guided/Free mode controls */}
      {mode !== 'watch' && !isComplete && (
        <>
          {/* Continue button when not waiting for user input */}
          {!awaitingInput && (
            <button
              onClick={onAdvance}
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-lg
                bg-green-500 hover:bg-green-600 active:bg-green-700 text-white transition-colors min-h-[48px] shadow-lg"
            >
              <StepIcon />
              <span>{t('controls.continue')}</span>
            </button>
          )}

          {/* Hint button when waiting for user input */}
          {awaitingInput && canShowHint && (
            <button
              onClick={onRequestHint}
              disabled={!hasMoreHints}
              className={`
                flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg font-medium
                transition-colors min-h-[44px]
                ${hasMoreHints
                  ? 'bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white'
                  : 'bg-gray-300 dark:bg-slate-700 text-gray-500 dark:text-slate-500 cursor-not-allowed'
                }
              `}
            >
              <HintIcon />
              <span className="hidden sm:inline">{hasMoreHints ? t('controls.showHint') : t('controls.noMoreHints')}</span>
            </button>
          )}
        </>
      )}

      {/* Audio controls */}
      <div className="ml-auto flex items-center gap-2 sm:gap-4">
        <AudioControls
          audioEnabled={audioEnabled}
          volume={audioVolume}
          rate={audioRate}
          currentVoiceURI={audioVoiceURI}
          voices={audioVoices}
          isSpeaking={isAudioSpeaking}
          onToggleAudio={onToggleAudio}
          onVolumeChange={onAudioVolumeChange}
          onRateChange={onAudioRateChange}
          onVoiceChange={onAudioVoiceChange}
          onStop={onAudioStop}
        />

        {/* Mode indicator - hidden on very small screens */}
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400">
          <ModeIcon mode={mode} />
          <span>{t(`modes.${mode}.name`)}</span>
        </div>
      </div>
    </div>
  );
}

// Icons as simple SVG components
function PlayIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function StepIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function HintIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ModeIcon({ mode }: { mode: Mode }) {
  switch (mode) {
    case 'watch':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
          <path
            fillRule="evenodd"
            d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
            clipRule="evenodd"
          />
        </svg>
      );
    case 'guided':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M7 2a1 1 0 00-.707 1.707L7 4.414v3.758a1 1 0 01-.293.707l-4 4C.817 14.769 2.156 18 4.828 18h10.343c2.673 0 4.012-3.231 2.122-5.121l-4-4A1 1 0 0113 8.172V4.414l.707-.707A1 1 0 0013 2H7zm2 6.172V4h2v4.172a3 3 0 00.879 2.12l1.027 1.028a4 4 0 00-2.171.102l-.47.156a4 4 0 01-2.53 0l-.563-.187a1.993 1.993 0 00-.114-.035l1.063-1.063A3 3 0 009 8.172z"
            clipRule="evenodd"
          />
        </svg>
      );
  }
}
