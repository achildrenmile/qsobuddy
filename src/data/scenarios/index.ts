/**
 * Scenarios Index
 *
 * Central export point for all scenarios.
 * Add new scenarios here to make them available in the app.
 */

import type { Scenario } from '../../types';
import { casualQsoScenario } from './casual-qso';
import { potaQsoScenario } from './pota-qso';
import { sotaQsoScenario } from './sota-qso';
import { contestQsoScenario } from './contest-qso';
import { repeaterQsoScenario } from './repeater-qso';
import { satelliteQsoScenario } from './satellite-qso';
import { weakSignalQsoScenario } from './weak-signal-qso';
import { pirateStationQsoScenario } from './pirate-station-qso';
import { emergencyBreakinQsoScenario } from './emergency-breakin-qso';
import { maydayQsoScenario } from './mayday-qso';
import { silentEmergencyQsoScenario } from './silent-emergency-qso';
import { ssbCallingQsoScenario } from './ssb-calling-qso';
import { roundtableQsoScenario } from './roundtable-qso';
import { eightyMeterEveningQsoScenario } from './80m-evening-qso';
import { topBandNighttimeQsoScenario } from './160m-nighttime-qso';
import { twentyMeterDegradingQsoScenario } from './20m-degrading-qso';
import { leoSatelliteQsoScenario } from './leo-satellite-qso';
import { tenGhzMicrowaveQsoScenario } from './10ghz-microwave-qso';

// All available scenarios
export const ALL_SCENARIOS: Scenario[] = [
  casualQsoScenario,
  potaQsoScenario,
  sotaQsoScenario,
  contestQsoScenario,
  repeaterQsoScenario,
  satelliteQsoScenario,
  weakSignalQsoScenario,
  pirateStationQsoScenario,
  emergencyBreakinQsoScenario,
  maydayQsoScenario,
  silentEmergencyQsoScenario,
  ssbCallingQsoScenario,
  roundtableQsoScenario,
  eightyMeterEveningQsoScenario,
  topBandNighttimeQsoScenario,
  twentyMeterDegradingQsoScenario,
  leoSatelliteQsoScenario,
  tenGhzMicrowaveQsoScenario,
];

// Export individual scenarios for direct import if needed
export { casualQsoScenario, potaQsoScenario, sotaQsoScenario, contestQsoScenario, repeaterQsoScenario, satelliteQsoScenario, weakSignalQsoScenario, pirateStationQsoScenario, emergencyBreakinQsoScenario, maydayQsoScenario, silentEmergencyQsoScenario, ssbCallingQsoScenario, roundtableQsoScenario, eightyMeterEveningQsoScenario, topBandNighttimeQsoScenario, twentyMeterDegradingQsoScenario, leoSatelliteQsoScenario, tenGhzMicrowaveQsoScenario };

/**
 * Get a scenario by ID
 */
export function getScenarioById(id: string): Scenario | undefined {
  return ALL_SCENARIOS.find((s) => s.id === id);
}

/**
 * Get scenarios by category
 */
export function getScenariosByCategory(category: string): Scenario[] {
  return ALL_SCENARIOS.filter((s) => s.category === category);
}

/**
 * Get scenarios sorted by difficulty
 */
export function getScenariosByDifficulty(): Scenario[] {
  return [...ALL_SCENARIOS].sort((a, b) => a.difficulty - b.difficulty);
}
