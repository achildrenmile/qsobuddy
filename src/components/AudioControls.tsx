/**
 * AudioControls Component
 *
 * Provides audio settings UI including:
 * - Audio on/off toggle
 * - Volume slider
 * - Playback speed control
 * - Voice selector (German voices)
 */

import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface AudioControlsProps {
  audioEnabled: boolean;
  volume: number;
  rate: number;
  currentVoiceURI: string | null;
  voices: SpeechSynthesisVoice[];
  isSpeaking: boolean;
  onToggleAudio: (enabled: boolean) => void;
  onVolumeChange: (volume: number) => void;
  onRateChange: (rate: number) => void;
  onVoiceChange: (voiceURI: string | null) => void;
  onStop: () => void;
}

// Rate presets - slower options for better clarity on all devices
const RATE_PRESETS = [
  { value: 0.7, label: '0.7x' },
  { value: 0.85, label: '0.85x' },
  { value: 1.0, label: '1x' },
  { value: 1.15, label: '1.15x' },
];

export function AudioControls({
  audioEnabled,
  volume,
  rate,
  currentVoiceURI,
  voices,
  isSpeaking,
  onToggleAudio,
  onVolumeChange,
  onRateChange,
  onVoiceChange,
  onStop,
}: AudioControlsProps) {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Filter voices by current language preference
  const currentLang = i18n.language.startsWith('de') ? 'de' : 'en';
  const filteredVoices = voices.filter((voice) =>
    voice.lang.toLowerCase().startsWith(currentLang)
  );

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Find current rate preset index
  const currentRateIndex = RATE_PRESETS.findIndex((p) => p.value === rate);

  return (
    <div className="relative">
      {/* Audio toggle button */}
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 px-3 py-2 rounded-lg font-medium
          transition-colors min-h-[44px]
          ${audioEnabled
            ? 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white'
            : 'bg-gray-300 hover:bg-gray-400 active:bg-gray-500 dark:bg-slate-600 dark:hover:bg-slate-500 text-gray-700 dark:text-slate-200'
          }
        `}
        title={t('audio.settings')}
      >
        {audioEnabled ? (
          isSpeaking ? (
            <SpeakerPlayingIcon />
          ) : (
            <SpeakerIcon />
          )
        ) : (
          <SpeakerMutedIcon />
        )}
        <span className="hidden sm:inline text-sm">
          {audioEnabled ? t('audio.on') : t('audio.off')}
        </span>
      </button>

      {/* Settings popover */}
      {isOpen && (
        <div
          ref={popoverRef}
          className="absolute bottom-full right-0 mb-2 w-72 bg-white dark:bg-dark-secondary
            rounded-lg shadow-lg border border-gray-200 dark:border-dark-border p-4 z-50"
        >
          <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">
            {t('audio.settings')}
          </h3>

          {/* Enable/Disable toggle */}
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm text-gray-700 dark:text-slate-300">
              {t('audio.enable')}
            </label>
            <button
              onClick={() => onToggleAudio(!audioEnabled)}
              className={`
                relative w-12 h-6 rounded-full transition-colors
                ${audioEnabled ? 'bg-blue-500' : 'bg-gray-300 dark:bg-slate-600'}
              `}
            >
              <span
                className={`
                  absolute top-1 w-4 h-4 bg-white rounded-full transition-transform
                  ${audioEnabled ? 'translate-x-7' : 'translate-x-1'}
                `}
              />
            </button>
          </div>

          {audioEnabled && (
            <>
              {/* Volume slider */}
              <div className="mb-4">
                <label className="block text-sm text-gray-700 dark:text-slate-300 mb-2">
                  {t('audio.volume')}: {Math.round(volume * 100)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 dark:bg-slate-600 rounded-lg appearance-none
                    cursor-pointer accent-blue-500"
                />
              </div>

              {/* Playback speed */}
              <div className="mb-4">
                <label className="block text-sm text-gray-700 dark:text-slate-300 mb-2">
                  {t('audio.speed')}
                </label>
                <div className="flex gap-1">
                  {RATE_PRESETS.map((preset, index) => (
                    <button
                      key={preset.value}
                      onClick={() => onRateChange(preset.value)}
                      className={`
                        flex-1 py-1.5 text-sm rounded transition-colors
                        ${currentRateIndex === index
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                        }
                      `}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice selector */}
              {filteredVoices.length > 0 && (
                <div className="mb-4">
                  <label className="block text-sm text-gray-700 dark:text-slate-300 mb-2">
                    {t('audio.voice')}
                  </label>
                  <select
                    value={currentVoiceURI || ''}
                    onChange={(e) => onVoiceChange(e.target.value || null)}
                    className="w-full px-3 py-2 bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-slate-100
                      rounded-lg border border-gray-300 dark:border-slate-600
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">{t('audio.defaultVoice')}</option>
                    {filteredVoices.map((voice) => (
                      <option key={voice.voiceURI} value={voice.voiceURI}>
                        {voice.name} ({voice.lang})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Stop button when speaking */}
              {isSpeaking && (
                <button
                  onClick={onStop}
                  className="w-full py-2 bg-red-500 hover:bg-red-600 active:bg-red-700
                    text-white rounded-lg font-medium transition-colors"
                >
                  {t('audio.stop')}
                </button>
              )}

              {/* No voices warning */}
              {filteredVoices.length === 0 && (
                <div className="text-sm text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/20
                  rounded-lg p-2">
                  {t('audio.noVoices')}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Compact audio toggle button for inline use
 */
interface AudioToggleButtonProps {
  audioEnabled: boolean;
  isSpeaking: boolean;
  onToggle: () => void;
}

export function AudioToggleButton({
  audioEnabled,
  isSpeaking,
  onToggle,
}: AudioToggleButtonProps) {
  const { t } = useTranslation();

  return (
    <button
      onClick={onToggle}
      className={`
        p-2 rounded-lg transition-colors
        ${audioEnabled
          ? 'text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-500/20'
          : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
        }
      `}
      title={audioEnabled ? t('audio.disable') : t('audio.enable')}
    >
      {audioEnabled ? (
        isSpeaking ? (
          <SpeakerPlayingIcon />
        ) : (
          <SpeakerIcon />
        )
      ) : (
        <SpeakerMutedIcon />
      )}
    </button>
  );
}

/**
 * Play button for speech bubbles
 */
interface PlayAudioButtonProps {
  isPlaying: boolean;
  onClick: () => void;
}

export function PlayAudioButton({ isPlaying, onClick }: PlayAudioButtonProps) {
  const { t } = useTranslation();

  return (
    <button
      onClick={onClick}
      className={`
        p-1.5 rounded-full transition-all
        ${isPlaying
          ? 'text-blue-500 bg-blue-100 dark:bg-blue-500/20 animate-pulse'
          : 'text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10'
        }
      `}
      title={isPlaying ? t('audio.playing') : t('audio.replay')}
    >
      {isPlaying ? <SpeakerPlayingIcon className="w-4 h-4" /> : <SpeakerIcon className="w-4 h-4" />}
    </button>
  );
}

// Icons
function SpeakerIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function SpeakerPlayingIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function SpeakerMutedIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}
