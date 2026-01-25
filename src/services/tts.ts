/**
 * TTS Service - Text-to-Speech wrapper for Web Speech API
 *
 * Provides speech synthesis with voice management, playback controls,
 * and browser autoplay restriction handling.
 */

export type TTSLanguage = 'de' | 'en';
export type TTSGender = 'male' | 'female' | 'neutral';

export interface TTSSettings {
  volume: number;  // 0 - 1
  rate: number;    // 0.5 - 2.0
  voiceURI: string | null;
}

// Female voice name patterns (including iOS/macOS specific voices)
const FEMALE_VOICE_PATTERNS = [
  // German
  'anna', 'helena', 'petra', 'marlene', 'vicki', 'victoria', 'monika', 'monica',
  'eva', 'marie', 'maria', 'lisa', 'julia', 'emma', 'sophia', 'ingrid',
  // English
  'kate', 'karen', 'samantha', 'sara', 'sarah', 'linda', 'susan', 'fiona',
  'amelie', 'alice', 'ellen', 'nora', 'zoe', 'chloe', 'tessa', 'joana',
  // iOS/macOS specific
  'siri', 'ava', 'allison', 'susan', 'zuzana', 'kathy', 'princess', 'vicky',
  // Generic patterns
  'female', 'woman'
];

// Male voice name patterns (including iOS/macOS specific voices)
const MALE_VOICE_PATTERNS = [
  // German
  'hans', 'markus', 'stefan', 'thomas', 'daniel', 'david', 'michael', 'max',
  'peter', 'paul', 'martin', 'florian', 'alex', 'alexander', 'andreas',
  'ralf', 'ralph', 'yannick', 'luca', 'oliver', 'felix',
  // English
  'tom', 'aaron', 'arthur', 'fred', 'ralph', 'albert', 'bruce',
  'james', 'lee', 'gordon', 'evan',
  // iOS/macOS specific
  'daniel', 'oliver', 'reed', 'rocko', 'sandy',
  'grandpa', 'eddy', 'junior', 'bahh', 'boing', 'organ',
  // Google/Android voices
  'männlich', 'german male', 'english male',
  // Generic patterns
  'male', 'man', 'guy'
];

/**
 * Guess gender of a voice from its name
 */
function guessVoiceGender(voice: SpeechSynthesisVoice): TTSGender {
  const nameLower = voice.name.toLowerCase();

  if (FEMALE_VOICE_PATTERNS.some(p => nameLower.includes(p))) {
    return 'female';
  }
  if (MALE_VOICE_PATTERNS.some(p => nameLower.includes(p))) {
    return 'male';
  }
  return 'neutral';
}

export interface TTSCallbacks {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: Error) => void;
  onPause?: () => void;
  onResume?: () => void;
}

// Storage keys for persisting settings
const STORAGE_KEYS = {
  enabled: 'qsobuddy_audio_enabled',
  volume: 'qsobuddy_audio_volume',
  rate: 'qsobuddy_audio_rate',
  voice: 'qsobuddy_audio_voice',
} as const;

// Detect iOS for special handling (iOS Safari has different TTS behavior)
const isIOS = typeof navigator !== 'undefined' &&
  /iPad|iPhone|iPod/.test(navigator.userAgent);

// Default settings - iOS needs lower rate to avoid Mickey Mouse effect
const DEFAULT_SETTINGS: TTSSettings = {
  volume: 0.8,
  rate: isIOS ? 0.9 : 1.0,  // Slightly slower on iOS
  voiceURI: null,
};

/**
 * TTS Service class
 * Singleton pattern for managing speech synthesis
 */
class TTSService {
  private synthesis: SpeechSynthesis | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private settings: TTSSettings = { ...DEFAULT_SETTINGS };
  private callbacks: TTSCallbacks = {};
  private voicesLoaded = false;
  private userInteracted = false;

  constructor() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      this.synthesis = window.speechSynthesis;
      this.loadSettings();
      this.initVoices();
    }
  }

  /**
   * Initialize voices - they may load asynchronously
   */
  private initVoices(): void {
    if (!this.synthesis) return;

    // Try to get voices immediately
    this.voices = this.synthesis.getVoices();
    if (this.voices.length > 0) {
      this.voicesLoaded = true;
      return;
    }

    // Wait for voices to load (Chrome fires this event)
    this.synthesis.addEventListener('voiceschanged', () => {
      this.voices = this.synthesis?.getVoices() || [];
      this.voicesLoaded = true;
    });
  }

  /**
   * Wait for voices to be available
   */
  async waitForVoices(timeout = 3000): Promise<SpeechSynthesisVoice[]> {
    if (this.voicesLoaded && this.voices.length > 0) {
      return this.voices;
    }

    return new Promise((resolve) => {
      const startTime = Date.now();
      const checkVoices = () => {
        if (this.voicesLoaded && this.voices.length > 0) {
          resolve(this.voices);
          return;
        }
        if (Date.now() - startTime > timeout) {
          resolve(this.voices);
          return;
        }
        requestAnimationFrame(checkVoices);
      };
      checkVoices();
    });
  }

  /**
   * Load settings from localStorage
   */
  private loadSettings(): void {
    try {
      const volume = localStorage.getItem(STORAGE_KEYS.volume);
      const rate = localStorage.getItem(STORAGE_KEYS.rate);
      const voice = localStorage.getItem(STORAGE_KEYS.voice);

      if (volume !== null) this.settings.volume = parseFloat(volume);
      if (rate !== null) this.settings.rate = parseFloat(rate);
      if (voice !== null) this.settings.voiceURI = voice;
    } catch {
      // localStorage not available
    }
  }

  /**
   * Save settings to localStorage
   */
  private saveSettings(): void {
    try {
      localStorage.setItem(STORAGE_KEYS.volume, this.settings.volume.toString());
      localStorage.setItem(STORAGE_KEYS.rate, this.settings.rate.toString());
      if (this.settings.voiceURI) {
        localStorage.setItem(STORAGE_KEYS.voice, this.settings.voiceURI);
      }
    } catch {
      // localStorage not available
    }
  }

  /**
   * Check if TTS is supported
   */
  isSupported(): boolean {
    return this.synthesis !== null;
  }

  /**
   * Mark that user has interacted with the page
   * Required for autoplay restrictions
   */
  markUserInteraction(): void {
    this.userInteracted = true;
  }

  /**
   * Check if we can play audio (user has interacted)
   */
  canPlay(): boolean {
    return this.userInteracted && this.isSupported();
  }

  /**
   * Get voices filtered by language
   */
  getVoices(lang?: TTSLanguage): SpeechSynthesisVoice[] {
    if (!lang) return this.voices;

    const langPrefix = lang === 'de' ? 'de' : 'en';
    return this.voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith(langPrefix)
    );
  }

  /**
   * Get all available voices
   */
  getAllVoices(): SpeechSynthesisVoice[] {
    return this.voices;
  }

  /**
   * Check if a voice is a high-quality (non-compact) voice
   * iOS has "compact" voices that sound worse
   */
  private isHighQualityVoice(voice: SpeechSynthesisVoice): boolean {
    const name = voice.name.toLowerCase();
    // Avoid compact/low-quality voices
    if (name.includes('compact')) return false;
    // Prefer "enhanced" or "premium" voices
    if (name.includes('enhanced') || name.includes('premium')) return true;
    // On iOS, local service voices are usually higher quality
    return voice.localService;
  }

  /**
   * Find the best voice for a language and optional gender
   * Prefers high-quality native voices matching gender
   */
  getBestVoice(lang: TTSLanguage, gender?: TTSGender): SpeechSynthesisVoice | null {
    const langVoices = this.getVoices(lang);

    // Log available voices for debugging
    if (langVoices.length > 0) {
      console.log(`TTS: Available ${lang} voices:`, langVoices.map(v =>
        `${v.name} (${guessVoiceGender(v)})`
      ).join(', '));
    }

    // If gender specified, try to find a matching voice
    if (gender && gender !== 'neutral') {
      // First try to find a high-quality voice with matching gender
      const genderMatchedHQ = langVoices.find(v =>
        this.isHighQualityVoice(v) && guessVoiceGender(v) === gender
      );
      if (genderMatchedHQ) return genderMatchedHQ;

      // Then try any voice with matching gender
      const genderMatched = langVoices.find(v => guessVoiceGender(v) === gender);
      if (genderMatched) return genderMatched;

      // If multiple voices available but none match gender, try to differentiate:
      // Use first voice for male, last voice for female (if different)
      if (langVoices.length > 1) {
        const idx = gender === 'male' ? 0 : langVoices.length - 1;
        return langVoices[idx];
      }
    }

    // Prefer high-quality voices
    const hqVoice = langVoices.find((v) => this.isHighQualityVoice(v));
    if (hqVoice) return hqVoice;

    // Fall back to any voice in that language
    if (langVoices.length > 0) return langVoices[0];

    // Fall back to English if no German voices
    if (lang === 'de') {
      return this.getBestVoice('en', gender);
    }

    // Fall back to any voice
    return this.voices[0] || null;
  }

  /**
   * Set callbacks
   */
  setCallbacks(callbacks: TTSCallbacks): void {
    this.callbacks = callbacks;
  }

  /**
   * Set volume (0-1)
   */
  setVolume(volume: number): void {
    this.settings.volume = Math.max(0, Math.min(1, volume));
    this.saveSettings();
  }

  /**
   * Get current volume
   */
  getVolume(): number {
    return this.settings.volume;
  }

  /**
   * Set rate (0.5-2.0)
   */
  setRate(rate: number): void {
    this.settings.rate = Math.max(0.5, Math.min(2, rate));
    this.saveSettings();
  }

  /**
   * Get current rate
   */
  getRate(): number {
    return this.settings.rate;
  }

  /**
   * Set voice by URI
   */
  setVoice(voiceURI: string | null): void {
    this.settings.voiceURI = voiceURI;
    this.saveSettings();
  }

  /**
   * Get current voice URI
   */
  getVoiceURI(): string | null {
    return this.settings.voiceURI;
  }

  /**
   * Get current settings
   */
  getSettings(): TTSSettings {
    return { ...this.settings };
  }

  /**
   * Speak text with optional gender-matched voice
   */
  async speak(text: string, lang: TTSLanguage = 'de', gender?: TTSGender): Promise<void> {
    if (!this.synthesis) {
      throw new Error('Speech synthesis not supported');
    }

    // Cancel any ongoing speech
    this.stop();

    // Wait for voices to be available
    await this.waitForVoices();

    return new Promise((resolve, reject) => {
      const utterance = new SpeechSynthesisUtterance(text);

      // Set voice (with optional gender matching)
      const voice = this.getBestVoice(lang, gender);
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
        // Debug: log selected voice
        console.log(`TTS: lang=${lang}, requested=${gender}, selected=${voice.name} (${guessVoiceGender(voice)})`);
      } else {
        utterance.lang = lang === 'de' ? 'de-DE' : 'en-US';
        console.log(`TTS: lang=${lang}, requested=${gender}, no voice found`);
      }

      // Apply settings
      utterance.volume = this.settings.volume;
      utterance.pitch = 1.0;  // Explicit pitch to avoid Mickey Mouse effect

      // iOS Safari needs rate adjustment - their rate scale is different
      if (isIOS) {
        // iOS interprets rate differently, scale it down
        utterance.rate = this.settings.rate * 0.85;
      } else {
        utterance.rate = this.settings.rate;
      }

      // Event handlers
      utterance.onstart = () => {
        this.callbacks.onStart?.();
      };

      utterance.onend = () => {
        this.callbacks.onEnd?.();
        resolve();
      };

      utterance.onerror = (event) => {
        // Ignore 'interrupted' errors (user cancelled)
        if (event.error === 'interrupted' || event.error === 'canceled') {
          resolve();
          return;
        }
        const error = new Error(`Speech synthesis error: ${event.error}`);
        this.callbacks.onError?.(error);
        reject(error);
      };

      utterance.onpause = () => {
        this.callbacks.onPause?.();
      };

      utterance.onresume = () => {
        this.callbacks.onResume?.();
      };

      this.synthesis!.speak(utterance);
    });
  }

  /**
   * Pause speech
   */
  pause(): void {
    if (this.synthesis && this.synthesis.speaking) {
      this.synthesis.pause();
    }
  }

  /**
   * Resume speech
   */
  resume(): void {
    if (this.synthesis && this.synthesis.paused) {
      this.synthesis.resume();
    }
  }

  /**
   * Stop speech
   */
  stop(): void {
    if (this.synthesis) {
      this.synthesis.cancel();
    }
  }

  /**
   * Check if currently speaking
   */
  isSpeaking(): boolean {
    return this.synthesis?.speaking ?? false;
  }

  /**
   * Check if currently paused
   */
  isPaused(): boolean {
    return this.synthesis?.paused ?? false;
  }

  /**
   * Check if audio is enabled (from localStorage)
   */
  isAudioEnabled(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEYS.enabled) === 'true';
    } catch {
      return false;
    }
  }

  /**
   * Set audio enabled state
   */
  setAudioEnabled(enabled: boolean): void {
    try {
      localStorage.setItem(STORAGE_KEYS.enabled, enabled.toString());
    } catch {
      // localStorage not available
    }
  }

  /**
   * Estimate duration for text (rough approximation)
   * Returns duration in milliseconds
   */
  estimateDuration(text: string): number {
    // Average speaking rate is ~150 words per minute at rate 1.0
    // Adjust for current rate setting
    const wordsPerMinute = 150 * this.settings.rate;
    const words = text.split(/\s+/).length;
    return (words / wordsPerMinute) * 60 * 1000;
  }
}

// Export singleton instance
export const ttsService = new TTSService();

// Export class for testing
export { TTSService };
