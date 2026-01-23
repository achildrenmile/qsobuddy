/**
 * DX Pile-Up Scenario
 *
 * Simulates being a DX station with multiple callers.
 * Three difficulty levels:
 * - Beginner: Clear calls, one at a time
 * - Intermediate: Some overlap, partial calls
 * - Advanced: Heavy pile-up with QRM and QSB
 */

import type { PileUpScenario } from '../../types';

export const beginnerPileUpScenario: PileUpScenario = {
  id: 'pileup-beginner',
  title: 'Pile-Up Training: Beginner',
  description:
    'Learn the basics of running a pile-up. Stations call one at a time with clear signals. Perfect for understanding the flow.',
  difficulty: 'beginner',
  duration: 5,
  objectives: [
    'Identify complete callsigns',
    'Respond with correct callsign',
    'Give signal reports',
    'Confirm the contact',
  ],
  qGroupsCovered: ['QRZ', 'QSL'],
  userRole: 'DX station running a pile-up',
  frequency: '14.195 MHz SSB',
  rounds: [
    {
      round: 1,
      callers: [
        {
          id: 'w1abc',
          callsign: 'W1ABC',
          heardCallsign: 'W1ABC',
          signalStrength: 5,
          hasQsb: false,
          timingOffset: 0,
          text: 'W1ABC W1ABC',
          worked: false,
          signalReport: '59',
        },
      ],
      explanation:
        'With a single clear caller, simply respond with their full callsign and your signal report. Keep it brief - others are waiting.',
    },
    {
      round: 2,
      callers: [
        {
          id: 'dl5xyz',
          callsign: 'DL5XYZ',
          heardCallsign: 'DL5XYZ',
          signalStrength: 5,
          hasQsb: false,
          timingOffset: 0,
          text: 'DL5XYZ',
          worked: false,
          signalReport: '59',
        },
      ],
      explanation:
        'European stations often give their call just once. Respond promptly with their call and report.',
    },
    {
      round: 3,
      callers: [
        {
          id: 'ja1bcd',
          callsign: 'JA1BCD',
          heardCallsign: 'JA1BCD',
          signalStrength: 4,
          hasQsb: false,
          timingOffset: 0,
          text: 'JA1BCD JA1BCD',
          worked: false,
          signalReport: '57',
        },
      ],
      explanation:
        'Japanese stations are often very disciplined. Note the slightly weaker signal - adjust your report accordingly.',
    },
    {
      round: 4,
      callers: [
        {
          id: 'vk3def',
          callsign: 'VK3DEF',
          heardCallsign: 'VK3DEF',
          signalStrength: 3,
          hasQsb: false,
          timingOffset: 0,
          text: 'VK3DEF Victor Kilo Three Delta Echo Foxtrot',
          worked: false,
          signalReport: '55',
        },
      ],
      explanation:
        'Australian stations use phonetics when signals are weaker. The 55 report indicates readable but not strong.',
    },
  ],
};

export const intermediatePileUpScenario: PileUpScenario = {
  id: 'pileup-intermediate',
  title: 'Pile-Up Training: Intermediate',
  description:
    'Handle multiple overlapping callers. Some partial callsigns require you to ask for repeats. Moderate QRM.',
  difficulty: 'intermediate',
  duration: 8,
  objectives: [
    'Pick out one station from overlapping calls',
    'Request repeats when needed (QRZ?)',
    'Handle partial callsigns',
    'Maintain pile-up control',
  ],
  qGroupsCovered: ['QRZ', 'QRM', 'QSL', 'QRS'],
  userRole: 'DX station managing a busy pile-up',
  frequency: '21.295 MHz SSB',
  rounds: [
    {
      round: 1,
      callers: [
        {
          id: 'k4abc',
          callsign: 'K4ABC',
          heardCallsign: 'K4ABC',
          signalStrength: 5,
          hasQsb: false,
          timingOffset: 0,
          text: 'K4ABC K4ABC',
          worked: false,
          signalReport: '59',
        },
        {
          id: 'w6def',
          callsign: 'W6DEF',
          heardCallsign: 'W6DEF',
          signalStrength: 4,
          hasQsb: false,
          timingOffset: 200,
          text: 'W6DEF',
          worked: false,
          signalReport: '57',
        },
      ],
      hint: 'The stronger signal (K4ABC) is easier to copy',
      explanation:
        'With two callers, pick the one you copy best. The other station will call again. Always work one station at a time.',
    },
    {
      round: 2,
      callers: [
        {
          id: 'g3xyz',
          callsign: 'G3XYZ',
          heardCallsign: 'G3...Z',
          signalStrength: 3,
          hasQsb: false,
          timingOffset: 0,
          text: 'G3XYZ Golf Three X-ray...',
          worked: false,
          signalReport: '55',
        },
        {
          id: 'f5abc',
          callsign: 'F5ABC',
          heardCallsign: 'F5ABC',
          signalStrength: 5,
          hasQsb: false,
          timingOffset: 150,
          text: 'F5ABC Foxtrot Five Alpha Bravo Charlie',
          worked: false,
          signalReport: '59',
        },
      ],
      hint: 'F5ABC is clearer, but you might want to work the partial G3 first',
      explanation:
        'If you only copy part of a call, you can respond with what you heard and ask for a repeat, or work the clearer station first.',
    },
    {
      round: 3,
      callers: [
        {
          id: 'sp9abc',
          callsign: 'SP9ABC',
          heardCallsign: 'SP9ABC',
          signalStrength: 4,
          hasQsb: false,
          timingOffset: 0,
          text: 'SP9ABC',
          worked: false,
          signalReport: '57',
        },
        {
          id: 'ua3def',
          callsign: 'UA3DEF',
          heardCallsign: 'UA3DEF',
          signalStrength: 4,
          hasQsb: false,
          timingOffset: 100,
          text: 'UA3DEF Uniform Alpha Three...',
          worked: false,
          signalReport: '57',
        },
        {
          id: 'oh2ghi',
          callsign: 'OH2GHI',
          heardCallsign: 'OH2...I',
          signalStrength: 3,
          hasQsb: true,
          timingOffset: 250,
          text: 'OH2GHI',
          worked: false,
          signalReport: '55',
        },
      ],
      hint: 'Three callers! Pick the clearest one you can fully copy.',
      explanation:
        'With three overlapping calls, stay calm. Pick one complete callsign you copied and respond. The others will call again.',
    },
  ],
};

export const advancedPileUpScenario: PileUpScenario = {
  id: 'pileup-advanced',
  title: 'Pile-Up Training: Advanced',
  description:
    'Heavy pile-up conditions with QRM, QSB, and many overlapping callers. Test your skills under pressure!',
  difficulty: 'advanced',
  duration: 10,
  objectives: [
    'Manage a heavy pile-up efficiently',
    'Work stations despite heavy QRM',
    'Handle rapid QSB conditions',
    'Maintain rate and accuracy',
  ],
  qGroupsCovered: ['QRZ', 'QRM', 'QSB', 'QSL', 'QRS', 'QRT'],
  userRole: 'Rare DX station with massive pile-up',
  frequency: '14.195 MHz SSB - Rare DX!',
  rounds: [
    {
      round: 1,
      callers: [
        {
          id: 'n1abc',
          callsign: 'N1ABC',
          heardCallsign: 'N1ABC',
          signalStrength: 5,
          hasQsb: false,
          timingOffset: 0,
          text: 'N1ABC November One Alpha Bravo Charlie',
          worked: false,
          signalReport: '59',
        },
        {
          id: 'w3def',
          callsign: 'W3DEF',
          heardCallsign: 'W3DEF',
          signalStrength: 4,
          hasQsb: false,
          timingOffset: 50,
          text: 'W3DEF W3DEF',
          worked: false,
          signalReport: '57',
        },
        {
          id: 'k9ghi',
          callsign: 'K9GHI',
          heardCallsign: 'K9..I',
          signalStrength: 3,
          hasQsb: true,
          timingOffset: 100,
          text: 'K9GHI Kilo Nine...',
          worked: false,
          signalReport: '55',
        },
        {
          id: 'aa4jkl',
          callsign: 'AA4JKL',
          heardCallsign: 'AA4JKL',
          signalStrength: 4,
          hasQsb: false,
          timingOffset: 180,
          text: 'AA4JKL Alpha Alpha Four...',
          worked: false,
          signalReport: '57',
        },
      ],
      hint: 'Focus on the clearest signal. Speed is important but accuracy matters more.',
      explanation:
        'In a heavy pile-up, the key is to stay calm and pick out one complete call. Work that station quickly and move on.',
    },
    {
      round: 2,
      callers: [
        {
          id: 'dl1abc',
          callsign: 'DL1ABC',
          heardCallsign: 'DL1ABC',
          signalStrength: 5,
          hasQsb: false,
          timingOffset: 0,
          text: 'DL1ABC',
          worked: false,
          signalReport: '59',
        },
        {
          id: 'g4def',
          callsign: 'G4DEF',
          heardCallsign: 'G4DEF',
          signalStrength: 4,
          hasQsb: true,
          timingOffset: 30,
          text: 'G4DEF Golf Four Delta Echo Foxtrot',
          worked: false,
          signalReport: '57',
        },
        {
          id: 'i2ghi',
          callsign: 'I2GHI',
          heardCallsign: 'I2...I',
          signalStrength: 2,
          hasQsb: true,
          timingOffset: 80,
          text: 'I2GHI India Two...',
          worked: false,
          signalReport: '53',
        },
        {
          id: 'ea5jkl',
          callsign: 'EA5JKL',
          heardCallsign: 'EA5JKL',
          signalStrength: 4,
          hasQsb: false,
          timingOffset: 120,
          text: 'EA5JKL',
          worked: false,
          signalReport: '57',
        },
        {
          id: 'pa3mno',
          callsign: 'PA3MNO',
          heardCallsign: 'PA3MNO',
          signalStrength: 5,
          hasQsb: false,
          timingOffset: 200,
          text: 'PA3MNO Papa Alpha Three...',
          worked: false,
          signalReport: '59',
        },
      ],
      hint: 'Multiple strong signals. Pick the first complete call you copy.',
      explanation:
        'When you have several clear signals, work them in order of clarity. Keep your transmissions short to maximize rate.',
    },
  ],
};

// Export all pile-up scenarios
export const ALL_PILEUP_SCENARIOS: PileUpScenario[] = [
  beginnerPileUpScenario,
  intermediatePileUpScenario,
  advancedPileUpScenario,
];

export function getPileUpScenarioById(id: string): PileUpScenario | undefined {
  return ALL_PILEUP_SCENARIOS.find((s) => s.id === id);
}
