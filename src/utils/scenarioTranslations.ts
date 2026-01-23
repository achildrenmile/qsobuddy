/**
 * Scenario Translation Utilities
 *
 * Functions to retrieve translated content for scenario steps.
 * Falls back to original content if translation is not available.
 */

import i18n from '../i18n';
import type { ScenarioStep, ResponseOption, ValidationRule } from '../types';

/**
 * Get translated text for a scenario step
 */
export function getTranslatedStepText(
  scenarioId: string,
  stepId: string,
  fallback: string
): string {
  const key = `scenarioSteps.${scenarioId}.${stepId}.text`;
  const translated = i18n.t(key, { defaultValue: '' });
  return translated || fallback;
}

/**
 * Get translated hints for a scenario step
 */
export function getTranslatedHints(
  scenarioId: string,
  stepId: string,
  fallback: string[]
): string[] {
  const key = `scenarioSteps.${scenarioId}.${stepId}.hints`;
  const translated = i18n.t(key, { returnObjects: true, defaultValue: null });
  if (Array.isArray(translated) && translated.length > 0 && typeof translated[0] === 'string') {
    return translated as string[];
  }
  return fallback;
}

/**
 * Get translated explanation for a scenario step
 */
export function getTranslatedExplanation(
  scenarioId: string,
  stepId: string,
  fallback: string | undefined
): string | undefined {
  if (!fallback) return undefined;
  const key = `scenarioSteps.${scenarioId}.${stepId}.explanation`;
  const translated = i18n.t(key, { defaultValue: '' });
  return translated || fallback;
}

/**
 * Get translated options for a scenario step
 */
export function getTranslatedOptions(
  scenarioId: string,
  stepId: string,
  fallback: ResponseOption[] | undefined
): ResponseOption[] | undefined {
  if (!fallback) return undefined;

  return fallback.map((option) => {
    const textKey = `scenarioSteps.${scenarioId}.${stepId}.options.${option.id}.text`;
    const feedbackKey = `scenarioSteps.${scenarioId}.${stepId}.options.${option.id}.feedback`;

    const translatedText = i18n.t(textKey, { defaultValue: '' });
    const translatedFeedback = i18n.t(feedbackKey, { defaultValue: '' });

    return {
      ...option,
      text: translatedText || option.text,
      feedback: translatedFeedback || option.feedback,
    };
  });
}

/**
 * Get translated validation rules for a scenario step
 */
export function getTranslatedValidation(
  _scenarioId: string,
  _stepId: string,
  fallback: ValidationRule[] | undefined
): ValidationRule[] | undefined {
  if (!fallback) return undefined;

  // Validation messages use keys from the validation section
  return fallback.map((rule) => ({
    ...rule,
    message: i18n.t(`validation.${rule.message}`, { defaultValue: rule.message }),
    hint: rule.hint ? i18n.t(`validation.${rule.hint}`, { defaultValue: rule.hint }) : rule.hint,
  }));
}

/**
 * Get a fully translated scenario step
 */
export function translateScenarioStep(
  scenarioId: string,
  step: ScenarioStep
): ScenarioStep {
  return {
    ...step,
    text: getTranslatedStepText(scenarioId, step.id, step.text),
    hints: getTranslatedHints(scenarioId, step.id, step.hints || []),
    explanation: getTranslatedExplanation(scenarioId, step.id, step.explanation),
    options: getTranslatedOptions(scenarioId, step.id, step.options),
    validation: getTranslatedValidation(scenarioId, step.id, step.validation),
  };
}

