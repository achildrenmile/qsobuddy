/**
 * QSO Buddy - Main Application
 *
 * An interactive, comic-style web application that teaches
 * amateur radio operators how to conduct proper QSOs.
 *
 * Primary language: German (de)
 * Secondary language: English (en)
 */

import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useScenario } from './hooks/useScenario';
import { useQGroupTracker } from './hooks/useQGroupTracker';
import { useTutorial } from './hooks/useTutorial';
import { useHelp } from './hooks/useHelp';
import { QSOScene } from './components/QSOScene';
import { ScenarioSelector } from './components/ScenarioSelector';
import { ModeSelector } from './components/ModeSelector';
import { LanguageSelector } from './components/LanguageSelector';
import { LegalPage } from './components/LegalPage';
import { QGroupGlossary } from './components/QGroupGlossary';
import { PileUpScene } from './components/PileUpScene';
import { TutorialOverlay } from './components/TutorialOverlay';
import { HelpPanel, HelpButton } from './components/HelpPanel';
import { ALL_SCENARIOS } from './data/scenarios';
import { ALL_PILEUP_SCENARIOS } from './data/pileup-scenarios/dx-pileup';
import type { Scenario, PileUpScenario } from './types';
import './i18n';
import './index.css';

/**
 * Application views/screens
 */
type AppView = 'home' | 'setup' | 'practice' | 'pileup' | 'pileup-practice' | 'imprint' | 'privacy' | 'glossary';

function App() {
  const { t } = useTranslation();

  // Current view
  const [view, setView] = useState<AppView>('home');

  // Selected scenario (before starting)
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);

  // Selected pile-up scenario
  const [selectedPileUp, setSelectedPileUp] = useState<PileUpScenario | null>(null);

  // Scenario hook for state management
  const scenario = useScenario();

  // Q-group tracker for progress
  const qGroupTracker = useQGroupTracker();

  // Tutorial for onboarding
  const tutorial = useTutorial();

  // Help system
  const help = useHelp();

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

  // Handle pile-up start
  const handleStartPileUp = useCallback(() => {
    if (!selectedPileUp) return;
    setView('pileup-practice');
  }, [selectedPileUp]);

  // Handle pile-up completion
  const handlePileUpComplete = useCallback((score: number, total: number) => {
    console.log(`Pile-up completed: ${score}/${total}`);
  }, []);

  // Handle back from pile-up
  const handleBackFromPileUp = useCallback(() => {
    setView('pileup');
    setSelectedPileUp(null);
  }, []);

  return (
    <div className="min-h-screen bg-dark-primary">
      {/* Header */}
      <header className="bg-dark-secondary shadow-sm border-b border-dark-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBackToHome}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <span className="text-3xl">📻</span>
              <div>
                <h1 className="text-xl font-bold text-slate-100">{t('app.title')}</h1>
                <p className="text-xs text-slate-400">{t('app.subtitle')}</p>
              </div>
            </button>

            <div className="flex items-center gap-4">
              {/* Language selector */}
              <LanguageSelector compact />

              {/* Q-group progress indicator - clickable to open glossary */}
              <button
                onClick={() => setView('glossary')}
                className="flex items-center gap-2 text-sm hover:bg-dark-tertiary rounded-lg px-2 py-1 transition-colors"
                title={t('glossary.openGlossary')}
                data-tutorial="q-progress"
              >
                <span className="text-slate-400 hidden sm:inline">{t('progress.qCodesLearned')}</span>
                <span className="font-bold text-blue-400">
                  {qGroupTracker.learnedQGroups.length}/{qGroupTracker.totalQGroups}
                </span>
                <div className="w-16 sm:w-20 h-2 bg-dark-tertiary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 transition-all duration-300"
                    style={{ width: `${qGroupTracker.progress}%` }}
                  />
                </div>
              </button>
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
              <h2 className="text-3xl font-bold text-slate-100 mb-3">
                {t('welcome.title')}
              </h2>
              <p className="text-slate-400 max-w-xl mx-auto">
                {t('welcome.description')}
              </p>
            </div>

            {/* Scenario selection */}
            <div data-tutorial="scenario-list">
              <ScenarioSelector
                scenarios={ALL_SCENARIOS}
                onSelect={handleSelectScenario}
                selectedId={selectedScenario?.id}
              />
            </div>

            {/* Mode selection and start button */}
            {selectedScenario && (
              <div className="mt-8 p-6 bg-dark-secondary rounded-xl shadow-sm border border-dark-border" data-tutorial="mode-selector">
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
                    {t('controls.startPractice')}
                  </button>
                </div>
              </div>
            )}

            {/* User settings */}
            <div className="mt-8 p-4 bg-dark-secondary rounded-xl shadow-sm border border-dark-border" data-tutorial="callsign-input">
              <h3 className="font-bold text-slate-200 mb-3">{t('station.title')}</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">
                    {t('station.callsign')}
                  </label>
                  <input
                    type="text"
                    value={scenario.state.userCallsign}
                    onChange={(e) =>
                      scenario.updateSettings({
                        callsign: e.target.value.toUpperCase(),
                      })
                    }
                    className="w-full px-3 py-2 bg-dark-tertiary border border-dark-border rounded-lg
                      font-mono uppercase text-slate-100 placeholder-slate-500
                      focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                    placeholder={t('station.callsignPlaceholder')}
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">
                    {t('station.name')}
                  </label>
                  <input
                    type="text"
                    value={scenario.state.userName}
                    onChange={(e) =>
                      scenario.updateSettings({ name: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-dark-tertiary border border-dark-border rounded-lg
                      text-slate-100 placeholder-slate-500
                      focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                    placeholder={t('station.namePlaceholder')}
                  />
                </div>
              </div>
            </div>

            {/* Quick tips */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <QuickTip
                icon="👁️"
                title={t('quickTips.watchMode.title')}
                description={t('quickTips.watchMode.description')}
              />
              <QuickTip
                icon="🎯"
                title={t('quickTips.guidedMode.title')}
                description={t('quickTips.guidedMode.description')}
              />
              <QuickTip
                icon="✍️"
                title={t('quickTips.freeMode.title')}
                description={t('quickTips.freeMode.description')}
              />
            </div>

            {/* Pile-Up Mode Card */}
            <div className="mt-8" data-tutorial="pileup-card">
              <button
                onClick={() => setView('pileup')}
                className="w-full p-6 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600
                  text-white rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl">📡</span>
                  <div className="text-left">
                    <h3 className="text-xl font-bold">{t('pileup.nav.title')}</h3>
                    <p className="text-orange-100">{t('pileup.nav.subtitle')}</p>
                  </div>
                  <svg className="w-6 h-6 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Practice View */}
        {view === 'practice' && (
          <div className="h-[calc(100vh-80px)] flex flex-col bg-dark-secondary shadow-sm">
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
              <div className="p-4 bg-dark-tertiary border-t border-dark-border flex justify-center gap-4">
                <button
                  onClick={handleTryAgain}
                  className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg
                    transition-colors"
                >
                  {t('controls.tryAgain')}
                </button>
                <button
                  onClick={handleBackToHome}
                  className="px-6 py-2 bg-dark-tertiary hover:bg-slate-600 text-slate-200 font-medium rounded-lg
                    border border-dark-border transition-colors"
                >
                  {t('controls.chooseAnother')}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Legal Pages */}
        {(view === 'imprint' || view === 'privacy') && (
          <LegalPage type={view} onBack={handleBackToHome} />
        )}

        {/* Glossary */}
        {view === 'glossary' && (
          <QGroupGlossary onBack={handleBackToHome} />
        )}

        {/* Pile-Up Selection View */}
        {view === 'pileup' && (
          <div className="p-4 md:p-6">
            {/* Back button */}
            <button
              onClick={handleBackToHome}
              className="mb-4 flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t('glossary.back')}
            </button>

            {/* Header */}
            <div className="text-center mb-8 py-6">
              <h2 className="text-3xl font-bold text-slate-100 mb-3">
                {t('pileup.title')}
              </h2>
              <p className="text-slate-400 max-w-xl mx-auto">
                {t('pileup.description')}
              </p>
            </div>

            {/* Pile-up scenario cards */}
            <div className="grid gap-4 md:grid-cols-3">
              {ALL_PILEUP_SCENARIOS.map((pileup) => (
                <button
                  key={pileup.id}
                  onClick={() => setSelectedPileUp(pileup)}
                  className={`p-4 rounded-xl border-2 text-left transition-all hover:shadow-lg ${
                    selectedPileUp?.id === pileup.id
                      ? 'border-orange-500 bg-orange-500/20'
                      : 'border-dark-border bg-dark-secondary hover:border-orange-400'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                      pileup.difficulty === 'beginner'
                        ? 'bg-green-500/20 text-green-400'
                        : pileup.difficulty === 'intermediate'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-red-500/20 text-red-400'
                    }`}>
                      {t(`pileup.${pileup.difficulty}`)}
                    </span>
                    <span className="text-xs text-slate-500">
                      {pileup.rounds.length} {t('pileup.round')}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-100 mb-1">
                    {t(`pileup.scenarios.${pileup.difficulty}.title`)}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {t(`pileup.scenarios.${pileup.difficulty}.description`)}
                  </p>
                </button>
              ))}
            </div>

            {/* Start button */}
            {selectedPileUp && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={handleStartPileUp}
                  className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg
                    transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  {t('controls.startPractice')}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Pile-Up Practice View */}
        {view === 'pileup-practice' && selectedPileUp && (
          <div className="h-[calc(100vh-80px)]">
            <PileUpScene
              scenario={selectedPileUp}
              onComplete={handlePileUpComplete}
              onBack={handleBackFromPileUp}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      {view === 'home' && (
        <footer className="max-w-4xl mx-auto px-4 py-8 text-center text-sm text-slate-500">
          <p>{t('footer.tagline')}</p>
          <p className="mt-2">
            <button
              onClick={() => setView('glossary')}
              className="text-blue-400 hover:text-blue-300 underline font-medium transition-colors"
            >
              {t('footer.openGlossary')}
            </button>
          </p>
          <p className="mt-2">
            <button
              onClick={tutorial.restart}
              className="text-purple-400 hover:text-purple-300 underline font-medium transition-colors"
            >
              {t('tutorial.restart')}
            </button>
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <button
              onClick={() => setView('imprint')}
              className="text-slate-500 hover:text-slate-300 underline transition-colors"
            >
              {t('legal.imprint.title')}
            </button>
            <span className="text-slate-600">|</span>
            <button
              onClick={() => setView('privacy')}
              className="text-slate-500 hover:text-slate-300 underline transition-colors"
            >
              {t('legal.privacy.title')}
            </button>
          </div>
        </footer>
      )}

      {/* Tutorial Overlay */}
      {tutorial.state.isActive && tutorial.currentStep && tutorial.currentModule && (
        <TutorialOverlay
          currentStep={tutorial.currentStep}
          currentModule={tutorial.currentModule}
          stepNumber={tutorial.currentStepNumber}
          totalSteps={tutorial.totalSteps}
          progressPercent={tutorial.progressPercent}
          onNext={tutorial.next}
          onPrevious={tutorial.previous}
          onSkip={tutorial.skip}
          isFirstStep={tutorial.currentStepNumber === 1}
          isLastStep={tutorial.currentStepNumber === tutorial.totalSteps}
        />
      )}

      {/* Help Button - always visible unless tutorial is active */}
      {!tutorial.state.isActive && (
        <HelpButton onClick={help.toggle} />
      )}

      {/* Help Panel */}
      <HelpPanel
        isOpen={help.state.isOpen}
        selectedCategory={help.state.selectedCategory}
        searchQuery={help.state.searchQuery}
        expandedTopicId={help.state.expandedTopicId}
        topics={help.filteredTopics}
        onClose={help.close}
        onSetCategory={help.setCategory}
        onSetSearchQuery={help.setSearchQuery}
        onExpandTopic={help.expandTopic}
      />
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
    <div className="bg-dark-secondary rounded-lg p-4 shadow-sm border border-dark-border">
      <div className="text-2xl mb-2">{icon}</div>
      <h4 className="font-bold text-slate-100 mb-1">{title}</h4>
      <p className="text-sm text-slate-400">{description}</p>
    </div>
  );
}

export default App;
