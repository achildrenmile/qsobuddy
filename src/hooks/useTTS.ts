/**
 * useTTS Hook - React hook for Text-to-Speech functionality
 *
 * Provides reactive state management for the TTS service,
 * including voice selection, playback controls, and settings.
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { ttsService, type TTSLanguage, type TTSGender } from '../services/tts';
import { preprocessForTTS } from '../utils/ttsPreprocessor';

export interface UseTTSReturn {
  // State
  isSupported: boolean;
  isSpeaking: boolean;
  isPaused: boolean;
  voices: SpeechSynthesisVoice[];
  currentVoiceURI: string | null;
  volume: number;
  rate: number;
  audioEnabled: boolean;
  canPlay: boolean;

  // Actions
  speak: (text: string, lang?: TTSLanguage, gender?: TTSGender) => Promise<void>;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  setVoice: (voiceURI: string | null) => void;
  setVolume: (volume: number) => void;
  setRate: (rate: number) => void;
  setAudioEnabled: (enabled: boolean) => void;
  markUserInteraction: () => void;

  // Utilities
  getVoicesForLanguage: (lang: TTSLanguage) => SpeechSynthesisVoice[];
  estimateDuration: (text: string) => number;
}

export function useTTS(): UseTTSReturn {
  const [isSupported] = useState(() => ttsService.isSupported());
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [currentVoiceURI, setCurrentVoiceURI] = useState<string | null>(
    ttsService.getVoiceURI()
  );
  const [volume, setVolumeState] = useState(ttsService.getVolume());
  const [rate, setRateState] = useState(ttsService.getRate());
  const [audioEnabled, setAudioEnabledState] = useState(
    ttsService.isAudioEnabled()
  );
  const [canPlay, setCanPlay] = useState(ttsService.canPlay());

  // Track if component is mounted
  const isMounted = useRef(true);

  // Track current speech parameters for restart on settings change
  const currentSpeechRef = useRef<{
    text: string;
    lang: TTSLanguage;
    gender?: TTSGender;
  } | null>(null);

  // Initialize voices when available
  useEffect(() => {
    isMounted.current = true;

    const loadVoices = async () => {
      const availableVoices = await ttsService.waitForVoices();
      if (isMounted.current) {
        setVoices(availableVoices);
      }
    };

    loadVoices();

    // Set up callbacks for TTS events
    ttsService.setCallbacks({
      onStart: () => {
        if (isMounted.current) {
          setIsSpeaking(true);
          setIsPaused(false);
        }
      },
      onEnd: () => {
        if (isMounted.current) {
          currentSpeechRef.current = null;
          setIsSpeaking(false);
          setIsPaused(false);
        }
      },
      onPause: () => {
        if (isMounted.current) {
          setIsPaused(true);
        }
      },
      onResume: () => {
        if (isMounted.current) {
          setIsPaused(false);
        }
      },
      onError: () => {
        if (isMounted.current) {
          currentSpeechRef.current = null;
          setIsSpeaking(false);
          setIsPaused(false);
        }
      },
    });

    return () => {
      isMounted.current = false;
      ttsService.stop();
    };
  }, []);

  // Speak text (preprocessed for amateur radio, with optional gender-matched voice)
  const speak = useCallback(async (text: string, lang: TTSLanguage = 'de', gender?: TTSGender) => {
    if (!audioEnabled) return;
    try {
      // Preprocess text for amateur radio (phonetic callsigns, spoken digit reports)
      const processedText = preprocessForTTS(text, {
        phoneticCallsigns: true,
        spokenDigitReports: true,
        expandQCodes: false, // Keep Q-codes as-is, TTS handles them okay
      });
      // Track current speech for restart on settings change
      currentSpeechRef.current = { text: processedText, lang, gender };
      await ttsService.speak(processedText, lang, gender);
    } catch {
      // Error handled by callback
    }
  }, [audioEnabled]);

  // Pause speech
  const pause = useCallback(() => {
    ttsService.pause();
  }, []);

  // Resume speech
  const resume = useCallback(() => {
    ttsService.resume();
  }, []);

  // Stop speech
  const stop = useCallback(() => {
    currentSpeechRef.current = null;
    ttsService.stop();
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  // Helper to restart speech with new settings
  const restartCurrentSpeech = useCallback(() => {
    const current = currentSpeechRef.current;
    if (current && ttsService.isSpeaking()) {
      ttsService.stop();
      // Small delay to ensure stop completes before restarting
      setTimeout(() => {
        if (currentSpeechRef.current === current) {
          ttsService.speak(current.text, current.lang, current.gender);
        }
      }, 50);
    }
  }, []);

  // Set voice
  const setVoice = useCallback((voiceURI: string | null) => {
    ttsService.setVoice(voiceURI);
    setCurrentVoiceURI(voiceURI);
    restartCurrentSpeech();
  }, [restartCurrentSpeech]);

  // Set volume
  const setVolume = useCallback((newVolume: number) => {
    ttsService.setVolume(newVolume);
    setVolumeState(newVolume);
    restartCurrentSpeech();
  }, [restartCurrentSpeech]);

  // Set rate
  const setRate = useCallback((newRate: number) => {
    ttsService.setRate(newRate);
    setRateState(newRate);
    restartCurrentSpeech();
  }, [restartCurrentSpeech]);

  // Set audio enabled
  const setAudioEnabled = useCallback((enabled: boolean) => {
    ttsService.setAudioEnabled(enabled);
    setAudioEnabledState(enabled);
    if (!enabled) {
      ttsService.stop();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  }, []);

  // Mark user interaction (for autoplay restrictions)
  const markUserInteraction = useCallback(() => {
    ttsService.markUserInteraction();
    setCanPlay(ttsService.canPlay());
  }, []);

  // Get voices for a specific language
  const getVoicesForLanguage = useCallback((lang: TTSLanguage) => {
    return ttsService.getVoices(lang);
  }, []);

  // Estimate duration
  const estimateDuration = useCallback((text: string) => {
    return ttsService.estimateDuration(text);
  }, []);

  return {
    // State
    isSupported,
    isSpeaking,
    isPaused,
    voices,
    currentVoiceURI,
    volume,
    rate,
    audioEnabled,
    canPlay,

    // Actions
    speak,
    pause,
    resume,
    stop,
    setVoice,
    setVolume,
    setRate,
    setAudioEnabled,
    markUserInteraction,

    // Utilities
    getVoicesForLanguage,
    estimateDuration,
  };
}
