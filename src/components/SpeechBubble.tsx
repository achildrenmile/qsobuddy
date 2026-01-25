/**
 * SpeechBubble Component
 *
 * Displays radio transmissions in comic-style speech bubbles.
 * Color-coded by transmission type:
 * - CQ/calling: blue
 * - User transmissions: green
 * - Other station: orange
 * - Hints/explanations: gray
 */

import { useTranslation } from 'react-i18next';
import type { TransmissionType, Speaker } from '../types';
import { QGroupTooltip } from './QGroupTooltip';
import { findQGroupsInText } from '../data/q-groups';
import { PlayAudioButton } from './AudioControls';

interface SpeechBubbleProps {
  text: string;
  speaker: Speaker;
  type: TransmissionType;
  isHint?: boolean;
  isActive?: boolean;
  animation?: 'typing' | 'appear' | 'none';
  onQGroupClick?: (code: string) => void;
  audioEnabled?: boolean;
  isAudioPlaying?: boolean;
  onPlayAudio?: () => void;
}

export function SpeechBubble({
  text,
  speaker,
  type,
  isHint = false,
  isActive = false,
  animation = 'appear',
  onQGroupClick,
  audioEnabled = false,
  isAudioPlaying = false,
  onPlayAudio,
}: SpeechBubbleProps) {
  // Determine colors based on context (light + dark mode)
  const getColors = () => {
    if (isHint) {
      return {
        bg: 'bg-gray-100 dark:bg-slate-700',
        border: 'border-gray-400 dark:border-slate-500',
        text: 'text-gray-700 dark:text-slate-300',
        tail: 'border-gray-400 dark:border-slate-500',
      };
    }

    if (type === 'cq' || type === 'directed_cq') {
      return {
        bg: 'bg-blue-50 dark:bg-blue-500/20',
        border: 'border-blue-400 dark:border-blue-500',
        text: 'text-blue-900 dark:text-blue-200',
        tail: 'border-blue-400 dark:border-blue-500',
      };
    }

    if (speaker === 'user') {
      return {
        bg: 'bg-green-50 dark:bg-green-500/20',
        border: 'border-green-400 dark:border-green-500',
        text: 'text-green-900 dark:text-green-200',
        tail: 'border-green-400 dark:border-green-500',
      };
    }

    // Other station
    return {
      bg: 'bg-orange-50 dark:bg-orange-500/20',
      border: 'border-orange-400 dark:border-orange-500',
      text: 'text-orange-900 dark:text-orange-200',
      tail: 'border-orange-400 dark:border-orange-500',
    };
  };

  const colors = getColors();
  const isRight = speaker === 'user';

  // Find Q-groups in text and make them interactive
  const renderTextWithQGroups = (content: string) => {
    const qGroups = findQGroupsInText(content);

    if (qGroups.length === 0) {
      return content;
    }

    // Build regex to split on Q-groups
    const pattern = new RegExp(`(${qGroups.join('|')})`, 'gi');
    const parts = content.split(pattern);

    return parts.map((part, index) => {
      const upperPart = part.toUpperCase();
      if (qGroups.includes(upperPart)) {
        return (
          <QGroupTooltip
            key={index}
            code={upperPart}
            onLearn={onQGroupClick}
          >
            {part}
          </QGroupTooltip>
        );
      }
      return part;
    });
  };

  // Animation classes
  const animationClass =
    animation === 'appear'
      ? 'animate-fade-in'
      : animation === 'typing'
        ? 'animate-pulse'
        : '';

  return (
    <div
      className={`
        flex w-full
        ${isRight ? 'justify-end' : 'justify-start'}
        ${animationClass}
      `}
    >
      <div className={`relative max-w-[85%] md:max-w-[75%] ${isRight ? 'mr-4' : 'ml-4'}`}>
        {/* Speech bubble */}
        <div
          className={`
            relative px-4 py-3 rounded-2xl border-2
            ${colors.bg} ${colors.border} ${colors.text}
            ${isActive ? 'ring-2 ring-yellow-400 ring-offset-2' : ''}
            shadow-sm
          `}
        >
          <div className="flex items-start gap-2">
            {/* Hint icon */}
            {isHint && (
              <span className="text-gray-500 flex-shrink-0">💡</span>
            )}

            {/* Transmission text */}
            <span className="text-sm md:text-base leading-relaxed flex-1">
              {renderTextWithQGroups(text)}
            </span>

            {/* Audio play button */}
            {audioEnabled && onPlayAudio && !isHint && (
              <div className="flex-shrink-0 ml-1">
                <PlayAudioButton
                  isPlaying={isAudioPlaying}
                  onClick={onPlayAudio}
                />
              </div>
            )}
          </div>
        </div>

        {/* Speech bubble tail */}
        <div
          className={`
            absolute top-4 w-4 h-4
            ${colors.bg} border-2 ${colors.tail}
            transform rotate-45
            ${isRight
              ? 'right-0 translate-x-1/2 border-l-0 border-b-0'
              : 'left-0 -translate-x-1/2 border-r-0 border-t-0'
            }
          `}
        />
      </div>
    </div>
  );
}

/**
 * Hint bubble - simplified wrapper for hints
 */
interface HintBubbleProps {
  hint: string;
  index: number;
}

export function HintBubble({ hint, index }: HintBubbleProps) {
  const { t } = useTranslation();

  return (
    <div className="flex justify-center my-2">
      <div className="bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-500 rounded-lg px-4 py-2 max-w-md text-center">
        <span className="text-gray-500 dark:text-slate-400 text-sm mr-2">{t('hints.prefix', { number: index + 1 })}</span>
        <span className="text-gray-700 dark:text-slate-200 text-sm">{hint}</span>
      </div>
    </div>
  );
}

/**
 * Explanation bubble - for educational notes
 */
interface ExplanationBubbleProps {
  explanation: string;
}

export function ExplanationBubble({ explanation }: ExplanationBubbleProps) {
  const { t } = useTranslation();

  return (
    <div className="flex justify-center my-3">
      <div className="bg-amber-50 dark:bg-amber-500/20 border border-amber-200 dark:border-amber-500/40 rounded-lg px-4 py-3 max-w-lg">
        <div className="flex items-start gap-2">
          <span className="text-xl">📖</span>
          <div>
            <div className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wide mb-1">
              {t('hints.learn')}
            </div>
            <p className="text-sm text-amber-900 dark:text-amber-200">{explanation}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
