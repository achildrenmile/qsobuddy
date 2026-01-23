/**
 * QSO Buddy - TypeScript Type Definitions
 *
 * This file contains all the type definitions used throughout the application.
 * These types define the structure of scenarios, steps, and UI state.
 */

// ============================================================================
// TRANSMISSION TYPES
// ============================================================================

/**
 * Types of transmissions in a QSO
 * - cq: Calling CQ (looking for any station)
 * - directed_cq: Calling for specific stations (POTA/SOTA/Contest)
 * - answer: Answering a CQ call
 * - exchange: Main part of QSO (signal reports, names, QTH, etc.)
 * - confirm: Confirming received information
 * - closing: Ending the QSO (73, etc.)
 */
export type TransmissionType =
  | 'cq'
  | 'directed_cq'
  | 'answer'
  | 'exchange'
  | 'confirm'
  | 'closing';

/**
 * Who is transmitting
 * - user: The learner (shown on the right, green bubbles)
 * - other: The other station (shown on the left, orange bubbles)
 */
export type Speaker = 'user' | 'other';

/**
 * Application modes
 * - watch: User observes a complete QSO (step-by-step playback)
 * - guided: User selects from suggested replies
 * - free: User types responses freely (validated by system)
 */
export type Mode = 'watch' | 'guided' | 'free';

/**
 * Scenario categories for filtering
 */
export type ScenarioCategory = 'casual' | 'pota' | 'sota' | 'contest' | 'repeater' | 'satellite';

// ============================================================================
// SCENARIO STRUCTURE
// ============================================================================

/**
 * A single step in a QSO scenario
 */
export interface ScenarioStep {
  /** Unique identifier for this step */
  id: string;

  /** Who is speaking in this step */
  speaker: Speaker;

  /** Type of transmission */
  type: TransmissionType;

  /** The actual transmission text (what goes over the air) */
  text: string;

  /**
   * For user steps: expected response pattern
   * Use [CALLSIGN] as placeholder for user's callsign
   * Use [NAME] for user's name
   */
  expectedPattern?: string;

  /**
   * For guided mode: available response options
   * First option should be the correct/best one
   */
  options?: ResponseOption[];

  /**
   * Validation rules for free mode
   */
  validation?: ValidationRule[];

  /**
   * Hints to show if user is stuck
   * Shown progressively (first hint first)
   */
  hints?: string[];

  /**
   * Educational note shown after this transmission
   * Explains why this is said or what it means
   */
  explanation?: string;

  /**
   * Q-groups used in this transmission
   * Will be highlighted and made clickable
   */
  qGroups?: string[];

  /**
   * ID of the next step (null for final step)
   * Can be conditional based on user response
   */
  nextStep: string | null;

  /**
   * Delay before showing this step in watch mode (ms)
   * Default: 2000ms
   */
  delay?: number;
}

/**
 * A response option for guided mode
 */
export interface ResponseOption {
  /** Unique ID for this option */
  id: string;

  /** The response text */
  text: string;

  /** Whether this is the correct/best response */
  isCorrect: boolean;

  /** Feedback to show when selected */
  feedback: string;

  /**
   * If selected, which step to go to next
   * Allows branching scenarios
   */
  nextStep?: string;
}

/**
 * Validation rule for free mode input
 */
export interface ValidationRule {
  /** Type of validation */
  type: 'required' | 'contains' | 'pattern' | 'order';

  /** Value to check (regex pattern or required text) */
  value: string;

  /** Error message if validation fails */
  message: string;

  /** Hint to help user fix the issue */
  hint?: string;

  /** Whether this is a strict error or just a suggestion */
  severity: 'error' | 'warning' | 'suggestion';
}

/**
 * Complete scenario definition
 */
export interface Scenario {
  /** Unique identifier */
  id: string;

  /** Display title */
  title: string;

  /** Brief description of what user will learn */
  description: string;

  /** Category for filtering */
  category: ScenarioCategory;

  /** Difficulty level 1-5 */
  difficulty: number;

  /** Estimated duration in minutes */
  duration: number;

  /** Learning objectives */
  objectives: string[];

  /** Q-groups that will be introduced/practiced */
  qGroupsCovered: string[];

  /**
   * Callsign of the other station in this scenario
   * Use realistic callsigns for immersion
   */
  otherCallsign: string;

  /**
   * Name of the other operator (optional)
   */
  otherName?: string;

  /**
   * Location/QTH of the other station (optional)
   */
  otherQth?: string;

  /**
   * For POTA/SOTA: park or summit reference
   */
  reference?: string;

  /** Array of scenario steps */
  steps: ScenarioStep[];

  /** ID of the starting step */
  startStep: string;
}

// ============================================================================
// APPLICATION STATE
// ============================================================================

/**
 * Current state of the scenario engine
 */
export interface ScenarioState {
  /** Currently loaded scenario (null if none) */
  scenario: Scenario | null;

  /** Current mode */
  mode: Mode;

  /** Current step ID */
  currentStepId: string | null;

  /** History of completed steps (for display) */
  completedSteps: CompletedStep[];

  /** Whether scenario is playing (watch mode) */
  isPlaying: boolean;

  /** Whether waiting for user input */
  awaitingInput: boolean;

  /** Current hint index (if hints are being shown) */
  hintIndex: number;

  /** User's configured callsign */
  userCallsign: string;

  /** User's configured name */
  userName: string;

  /** Q-groups the user has learned (stored in localStorage) */
  learnedQGroups: string[];

  /** Whether the scenario is complete */
  isComplete: boolean;

  /** Score/feedback for completed scenario */
  feedback?: ScenarioFeedback;
}

/**
 * A completed step (for display history)
 */
export interface CompletedStep {
  /** The step data */
  step: ScenarioStep;

  /** User's actual input (for user steps) */
  userInput?: string;

  /** Timestamp when completed */
  timestamp: number;

  /** Was the response correct? (for guided/free modes) */
  wasCorrect?: boolean;
}

/**
 * Feedback for a completed scenario
 */
export interface ScenarioFeedback {
  /** Overall score (0-100) */
  score: number;

  /** Number of correct responses */
  correctResponses: number;

  /** Total user responses */
  totalResponses: number;

  /** Q-groups successfully used */
  qGroupsUsed: string[];

  /** Suggestions for improvement */
  suggestions: string[];

  /** Congratulatory message */
  message: string;
}

// ============================================================================
// Q-GROUP DEFINITIONS
// ============================================================================

/**
 * Categories for Q-groups
 */
export type QGroupCategory =
  | 'basic'      // Basic operating codes
  | 'traffic'    // Traffic and control
  | 'signal'     // Signal quality
  | 'equipment'  // Direction and equipment
  | 'emergency'; // Emergency context

/**
 * Definition of a Q-group
 */
export interface QGroupDefinition {
  /** The Q-code (e.g., "QTH") */
  code: string;

  /** Category for filtering */
  category: QGroupCategory;

  /** As a question */
  question: string;

  /** As a statement */
  statement: string;

  /** Simple explanation for beginners */
  explanation: string;

  /** Detailed explanation for learning */
  detailedExplanation?: string;

  /** Common usage examples */
  examples: string[];

  /** Frequency of use: common, occasional, rare */
  frequency: 'common' | 'occasional' | 'rare';
}

// ============================================================================
// NATO PHONETICS
// ============================================================================

/**
 * NATO phonetic alphabet entry
 */
export interface PhoneticEntry {
  letter: string;
  word: string;
  pronunciation?: string;
}

// ============================================================================
// UI STATE
// ============================================================================

/**
 * Props for speech bubble component
 */
export interface SpeechBubbleProps {
  /** The transmission text */
  text: string;

  /** Speaker (determines position and color) */
  speaker: Speaker;

  /** Type of transmission (affects styling) */
  type: TransmissionType;

  /** Q-groups to highlight */
  qGroups?: string[];

  /** Whether this is a hint bubble */
  isHint?: boolean;

  /** Whether this bubble is currently active/speaking */
  isActive?: boolean;

  /** Animation state */
  animation?: 'typing' | 'appear' | 'none';

  /** Click handler for Q-groups */
  onQGroupClick?: (code: string) => void;
}

/**
 * Operator avatar configuration
 */
export interface OperatorConfig {
  /** Display name */
  name: string;

  /** Callsign */
  callsign: string;

  /** Avatar style/variant */
  variant: 'user' | 'dx' | 'contest' | 'pota' | 'sota' | 'repeater' | 'satellite';

  /** Current state */
  state: 'idle' | 'transmitting' | 'listening' | 'thinking';
}

// ============================================================================
// PILE-UP MODE
// ============================================================================

/**
 * Pile-up difficulty level
 */
export type PileUpDifficulty = 'beginner' | 'intermediate' | 'advanced';

/**
 * A station calling in a pile-up
 */
export interface PileUpCaller {
  /** Unique ID for this caller */
  id: string;

  /** Full callsign */
  callsign: string;

  /** Callsign as heard (may be partial due to QRM/QSB) */
  heardCallsign: string;

  /** Signal strength 1-5 (affects clarity) */
  signalStrength: number;

  /** Whether this station has QSB (fading) */
  hasQsb: boolean;

  /** Timing offset in ms (for overlap simulation) */
  timingOffset: number;

  /** The transmission text */
  text: string;

  /** Whether this caller has been worked already */
  worked: boolean;

  /** Signal report to give this station */
  signalReport: string;
}

/**
 * A round in a pile-up (multiple stations calling)
 */
export interface PileUpRound {
  /** Round number */
  round: number;

  /** Callers in this round */
  callers: PileUpCaller[];

  /** Hint for which station to pick (optional) */
  hint?: string;

  /** Explanation shown after round (watch mode) */
  explanation?: string;
}

/**
 * Pile-up scenario definition
 */
export interface PileUpScenario {
  /** Unique identifier */
  id: string;

  /** Display title */
  title: string;

  /** Brief description */
  description: string;

  /** Difficulty level */
  difficulty: PileUpDifficulty;

  /** Estimated duration in minutes */
  duration: number;

  /** Learning objectives */
  objectives: string[];

  /** Q-groups that will be practiced */
  qGroupsCovered: string[];

  /** User's role description */
  userRole: string;

  /** Band/frequency context */
  frequency: string;

  /** Rounds of pile-up activity */
  rounds: PileUpRound[];
}

/**
 * State for pile-up mode
 */
export interface PileUpState {
  /** Currently loaded pile-up scenario */
  scenario: PileUpScenario | null;

  /** Current round index */
  currentRound: number;

  /** Currently selected caller ID */
  selectedCallerId: string | null;

  /** Stations successfully worked */
  workedStations: string[];

  /** User's response for current exchange */
  userResponse: string;

  /** Phase of current round */
  phase: 'listening' | 'selecting' | 'responding' | 'confirming' | 'complete';

  /** Score tracking */
  correctSelections: number;
  totalAttempts: number;

  /** Whether pile-up is complete */
  isComplete: boolean;

  /** Feedback messages */
  feedback: string[];
}

// ============================================================================
// TUTORIAL / ONBOARDING
// ============================================================================

/**
 * Tutorial module identifiers
 */
export type TutorialModule =
  | 'welcome'
  | 'qso-basics'
  | 'callsigns'
  | 'cq-calling'
  | 'turn-taking'
  | 'q-codes'
  | 'phonetics'
  | 'closing'
  | 'app-overview';

/**
 * A single step within a tutorial module
 */
export interface TutorialStep {
  /** Unique step ID */
  id: string;

  /** Module this step belongs to */
  module: TutorialModule;

  /** Translation key for title */
  titleKey: string;

  /** Translation key for content */
  contentKey: string;

  /** Optional element to highlight (CSS selector) */
  highlightSelector?: string;

  /** Position of the tooltip relative to highlighted element */
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center';

  /** Optional action the user should take */
  action?: 'click' | 'input' | 'observe';

  /** Whether this step has an interactive example */
  hasExample?: boolean;

  /** Example content key */
  exampleKey?: string;
}

/**
 * Tutorial state
 */
export interface TutorialState {
  /** Whether tutorial is currently active */
  isActive: boolean;

  /** Whether tutorial has been completed at least once */
  hasCompleted: boolean;

  /** Current module index */
  currentModuleIndex: number;

  /** Current step index within the module */
  currentStepIndex: number;

  /** Whether user has skipped the tutorial */
  hasSkipped: boolean;
}

/**
 * Tutorial progress stored in localStorage
 */
export interface TutorialProgress {
  /** Whether tutorial was completed */
  completed: boolean;

  /** Whether tutorial was skipped */
  skipped: boolean;

  /** Timestamp of completion/skip */
  timestamp: number;

  /** Modules that have been viewed */
  viewedModules: TutorialModule[];
}

// ============================================================================
// HELP SYSTEM
// ============================================================================

/**
 * Help topic categories
 */
export type HelpCategory =
  | 'basics'
  | 'modes'
  | 'qso-flow'
  | 'q-codes'
  | 'phonetics'
  | 'ui'
  | 'tips';

/**
 * A single help topic
 */
export interface HelpTopic {
  /** Unique topic ID */
  id: string;

  /** Category for organization */
  category: HelpCategory;

  /** Translation key for title */
  titleKey: string;

  /** Translation key for content */
  contentKey: string;

  /** Keywords for search (translation keys) */
  keywords: string[];

  /** Related topic IDs */
  relatedTopics?: string[];

  /** Contexts where this topic is relevant */
  relevantContexts?: HelpContext[];
}

/**
 * Context for contextual help
 */
export interface HelpContext {
  /** Current view/screen */
  view?: string;

  /** Current mode */
  mode?: Mode;

  /** Current scenario category */
  scenarioCategory?: ScenarioCategory;

  /** Current QSO phase */
  qsoPhase?: TransmissionType;
}

/**
 * Help panel state
 */
export interface HelpState {
  /** Whether help panel is open */
  isOpen: boolean;

  /** Currently selected category */
  selectedCategory: HelpCategory | 'all';

  /** Search query */
  searchQuery: string;

  /** Currently expanded topic ID */
  expandedTopicId: string | null;
}
