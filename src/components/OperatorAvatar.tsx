/**
 * OperatorAvatar Component
 *
 * Displays a cartoon-style ham radio operator.
 * Different variants for different scenarios.
 */

import type { OperatorConfig } from '../types';

interface OperatorAvatarProps {
  config: OperatorConfig;
  side: 'left' | 'right';
}

export function OperatorAvatar({ config, side }: OperatorAvatarProps) {
  const { name, callsign, variant, state } = config;

  // Animation classes based on state
  const stateClasses = {
    idle: '',
    transmitting: 'animate-pulse',
    listening: '',
    thinking: 'animate-bounce',
  };

  // Avatar colors based on variant (dark theme)
  const variantColors = {
    user: 'bg-green-500/30 border-green-500',
    dx: 'bg-orange-500/30 border-orange-500',
    contest: 'bg-purple-500/30 border-purple-500',
    pota: 'bg-emerald-500/30 border-emerald-500',
    sota: 'bg-sky-500/30 border-sky-500',
    repeater: 'bg-indigo-500/30 border-indigo-500',
    satellite: 'bg-violet-500/30 border-violet-500',
  };

  // Icon based on variant
  const variantIcon = {
    user: '👤',
    dx: '📻',
    contest: '🏆',
    pota: '🌲',
    sota: '⛰️',
    repeater: '📡',
    satellite: '🛰️',
  };

  const isTransmitting = state === 'transmitting';
  const isRight = side === 'right';

  return (
    <div
      className={`flex flex-col items-center ${isRight ? 'order-2' : 'order-1'}`}
    >
      {/* Avatar circle */}
      <div
        className={`
          relative w-20 h-20 md:w-24 md:h-24 rounded-full border-4
          flex items-center justify-center text-4xl md:text-5xl
          transition-all duration-300
          ${variantColors[variant]}
          ${stateClasses[state]}
          ${isTransmitting ? 'ring-4 ring-yellow-400 ring-opacity-75' : ''}
        `}
      >
        {variantIcon[variant]}

        {/* Transmitting indicator */}
        {isTransmitting && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping" />
        )}
      </div>

      {/* Name and callsign */}
      <div className="mt-2 text-center">
        <div className="font-bold text-gray-800 dark:text-slate-100 text-sm md:text-base">
          {name}
        </div>
        <div className="text-xs md:text-sm text-gray-600 dark:text-slate-400 font-mono">
          {callsign}
        </div>
      </div>

      {/* Radio wave animation when transmitting */}
      {isTransmitting && (
        <div
          className={`absolute ${isRight ? '-left-8' : '-right-8'} top-1/2 -translate-y-1/2`}
        >
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-1 bg-yellow-500 rounded-full animate-pulse"
                style={{
                  height: `${8 + i * 4}px`,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
