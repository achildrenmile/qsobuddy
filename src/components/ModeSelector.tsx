/**
 * ModeSelector Component
 *
 * Allows user to select between Watch, Guided, and Free modes.
 */

import type { Mode } from '../types';

interface ModeSelectorProps {
  currentMode: Mode;
  onSelectMode: (mode: Mode) => void;
  disabled?: boolean;
}

export function ModeSelector({
  currentMode,
  onSelectMode,
  disabled = false,
}: ModeSelectorProps) {
  const modes: { id: Mode; label: string; description: string; icon: string }[] = [
    {
      id: 'watch',
      label: 'Watch',
      description: 'Observe a complete QSO step by step',
      icon: '👁️',
    },
    {
      id: 'guided',
      label: 'Guided',
      description: 'Choose from suggested responses',
      icon: '🎯',
    },
    {
      id: 'free',
      label: 'Free',
      description: 'Type your own responses',
      icon: '✍️',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="text-center text-sm text-gray-600">
        Select your practice mode:
      </div>

      <div className="flex flex-wrap justify-center gap-2 md:gap-4">
        {modes.map((mode) => {
          const isActive = currentMode === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => onSelectMode(mode.id)}
              disabled={disabled}
              className={`
                flex flex-col items-center p-3 md:p-4 rounded-xl border-2
                min-w-[100px] md:min-w-[120px]
                transition-all duration-200
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                ${isActive
                  ? 'border-green-500 bg-green-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                }
              `}
            >
              <span className="text-2xl mb-1">{mode.icon}</span>
              <span
                className={`font-medium ${
                  isActive ? 'text-green-700' : 'text-gray-700'
                }`}
              >
                {mode.label}
              </span>
              <span className="text-xs text-gray-500 text-center mt-1 hidden md:block">
                {mode.description}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mode description for mobile */}
      <div className="text-center text-xs text-gray-500 md:hidden">
        {modes.find((m) => m.id === currentMode)?.description}
      </div>
    </div>
  );
}
