/**
 * QSO Buddy - Main Application
 *
 * An interactive, comic-style web application that teaches
 * amateur radio operators how to conduct proper QSOs.
 */

import { useState, useCallback } from 'react';
import { useScenario } from './hooks/useScenario';
import { useQGroupTracker } from './hooks/useQGroupTracker';
import { QSOScene } from './components/QSOScene';
import { ScenarioSelector } from './components/ScenarioSelector';
import { ModeSelector } from './components/ModeSelector';
import { ALL_SCENARIOS } from './data/scenarios';
import type { Scenario } from './types';
import './index.css';

/**
 * Application views/screens
 */
type AppView = 'home' | 'setup' | 'practice';

function App() {
  // Current view
  const [view, setView] = useState<AppView>('home');

  // Selected scenario (before starting)
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);

  // Scenario hook for state management
  const scenario = useScenario();

  // Q-group tracker for progress
  const qGroupTracker = useQGroupTracker();

  // Handle scenario selection
  const handleSelectScenario = useCallback((s: Scenario) => {
    setSelectedScenario(s);
  }, []);

  // Handle mode selection and start
  const handleStartPractice = useCallback(() => {
    if (!selectedScenario) return;

    scenario.loadScenario(selectedScenario);
    setView('practice');

    // In watch mode, start playing automatically
    if (scenario.state.mode === 'watch') {
      setTimeout(() => scenario.togglePlay(), 500);
    }
  }, [selectedScenario, scenario]);

  // Handle going back to home
  const handleBackToHome = useCallback(() => {
    setView('home');
    setSelectedScenario(null);
    scenario.reset();
  }, [scenario]);

  // Handle Q-group click (mark as learned)
  const handleQGroupClick = useCallback(
    (code: string) => {
      qGroupTracker.markAsLearned(code);
    },
    [qGroupTracker]
  );

  // Handle try again
  const handleTryAgain = useCallback(() => {
    scenario.reset();
    if (scenario.state.mode === 'watch') {
      setTimeout(() => scenario.togglePlay(), 500);
    }
  }, [scenario]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBackToHome}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <span className="text-3xl">📻</span>
              <div>
                <h1 className="text-xl font-bold text-gray-800">QSO Buddy</h1>
                <p className="text-xs text-gray-500">Learn Amateur Radio QSOs</p>
              </div>
            </button>

            {/* Q-group progress indicator */}
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-500">Q-codes learned:</span>
              <span className="font-bold text-blue-600">
                {qGroupTracker.learnedQGroups.length}/{qGroupTracker.totalQGroups}
              </span>
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${qGroupTracker.progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto">
        {/* Home View */}
        {view === 'home' && (
          <div className="p-4 md:p-6">
            {/* Welcome section */}
            <div className="text-center mb-8 py-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-3">
                Welcome to QSO Buddy! 👋
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Learn how to conduct amateur radio conversations (QSOs) through
                interactive, comic-style scenarios. Perfect for new hams or
                anyone wanting to practice POTA, SOTA, or contest operating.
              </p>
            </div>

            {/* Scenario selection */}
            <ScenarioSelector
              scenarios={ALL_SCENARIOS}
              onSelect={handleSelectScenario}
              selectedId={selectedScenario?.id}
            />

            {/* Mode selection and start button */}
            {selectedScenario && (
              <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                <ModeSelector
                  currentMode={scenario.state.mode}
                  onSelectMode={scenario.setMode}
                />

                <div className="mt-6 flex justify-center">
                  <button
                    onClick={handleStartPractice}
                    className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg
                      transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    Start Practice →
                  </button>
                </div>
              </div>
            )}

            {/* User settings */}
            <div className="mt-8 p-4 bg-white rounded-xl shadow-sm border border-gray-200">
              <h3 className="font-bold text-gray-700 mb-3">Your Station</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Your Callsign
                  </label>
                  <input
                    type="text"
                    value={scenario.state.userCallsign}
                    onChange={(e) =>
                      scenario.updateSettings({
                        callsign: e.target.value.toUpperCase(),
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg
                      font-mono uppercase focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                    placeholder="W5XXX"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={scenario.state.userName}
                    onChange={(e) =>
                      scenario.updateSettings({ name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg
                      focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                    placeholder="Alex"
                  />
                </div>
              </div>
            </div>

            {/* Quick tips */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <QuickTip
                icon="👁️"
                title="Watch Mode"
                description="Observe complete QSOs step-by-step. Great for learning the flow."
              />
              <QuickTip
                icon="🎯"
                title="Guided Mode"
                description="Choose from suggested responses. Get feedback on your choices."
              />
              <QuickTip
                icon="✍️"
                title="Free Mode"
                description="Type your own responses. The system validates your input."
              />
            </div>
          </div>
        )}

        {/* Practice View */}
        {view === 'practice' && (
          <div className="h-[calc(100vh-80px)] flex flex-col bg-white shadow-sm">
            <QSOScene
              state={scenario.state}
              currentStep={scenario.currentStep}
              visibleHints={scenario.visibleHints}
              onAdvance={scenario.advance}
              onTogglePlay={scenario.togglePlay}
              onRequestHint={scenario.requestHint}
              onGuidedResponse={scenario.submitGuidedResponse}
              onFreeResponse={scenario.submitFreeResponse}
              interpolate={scenario.interpolate}
              onQGroupClick={handleQGroupClick}
            />

            {/* Bottom action bar when complete */}
            {scenario.state.isComplete && (
              <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-center gap-4">
                <button
                  onClick={handleTryAgain}
                  className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg
                    transition-colors"
                >
                  Try Again
                </button>
                <button
                  onClick={handleBackToHome}
                  className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg
                    transition-colors"
                >
                  Choose Another Scenario
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      {view === 'home' && (
        <footer className="max-w-4xl mx-auto px-4 py-8 text-center text-sm text-gray-500">
          <p>
            QSO Buddy - Learn amateur radio QSOs the fun way! 📻
          </p>
          <p className="mt-1">
            Click on any <span className="text-blue-600 font-mono">Q-code</span> to learn what it means.
          </p>
        </footer>
      )}
    </div>
  );
}

/**
 * Quick tip card component
 */
interface QuickTipProps {
  icon: string;
  title: string;
  description: string;
}

function QuickTip({ icon, title, description }: QuickTipProps) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="text-2xl mb-2">{icon}</div>
      <h4 className="font-bold text-gray-800 mb-1">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

export default App;
