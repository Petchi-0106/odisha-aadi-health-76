import { useState, useRef, useCallback, useEffect } from 'react';
import { useSafeLanguage } from '@/contexts/SafeLanguageContext';
import { useToast } from '@/hooks/use-toast';

interface TextToSpeechHook {
  speak: (text: string) => void;
  stop: () => void;
  isSpeaking: boolean;
  isSupported: boolean;
  voices: SpeechSynthesisVoice[];
  selectedVoice: SpeechSynthesisVoice | null;
  setSelectedVoice: (voice: SpeechSynthesisVoice) => void;
}

export const useTextToSpeech = (): TextToSpeechHook => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const { language } = useSafeLanguage();
  const { toast } = useToast();
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Load available voices
  const loadVoices = useCallback(() => {
    if (!isSupported) return;

    const availableVoices = speechSynthesis.getVoices();
    setVoices(availableVoices);

    // Auto-select appropriate voice based on language
    const preferredVoice = availableVoices.find(voice => {
      switch (language) {
        case 'hi':
          return voice.lang.startsWith('hi') || voice.lang.includes('IN');
        case 'or':
          return voice.lang.includes('or') || voice.lang.includes('IN');
        default:
          return voice.lang.startsWith('en');
      }
    });

    if (preferredVoice && !selectedVoice) {
      setSelectedVoice(preferredVoice);
    }
  }, [language, selectedVoice, isSupported]);

  // Initialize voices when component mounts or voices change
  useEffect(() => {
    if (isSupported) {
      loadVoices();
      speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, [isSupported, loadVoices]);

  const speak = useCallback((text: string) => {
    if (!isSupported) {
      toast({
        title: "Not Supported",
        description: "Text-to-speech is not supported in this browser",
        variant: "destructive"
      });
      return;
    }

    // Stop any current speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utteranceRef.current = utterance;

    // Configure utterance
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Set language
    switch (language) {
      case 'hi':
        utterance.lang = 'hi-IN';
        break;
      case 'or':
        utterance.lang = 'or-IN';
        break;
      default:
        utterance.lang = 'en-IN';
    }

    // Set voice if selected
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    // Event handlers
    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      utteranceRef.current = null;
    };

    utterance.onerror = (event) => {
      setIsSpeaking(false);
      utteranceRef.current = null;
      
      toast({
        title: "Speech Error",
        description: "Failed to speak the text. Please try again.",
        variant: "destructive"
      });
    };

    // Start speaking
    speechSynthesis.speak(utterance);

    // Provide feedback
    toast({
      title: "Speaking...",
      description: "Playing audio response",
      duration: 1500
    });
  }, [isSupported, language, selectedVoice, toast]);

  const stop = useCallback(() => {
    if (isSupported) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
      utteranceRef.current = null;
    }
  }, [isSupported]);

  return {
    speak,
    stop,
    isSpeaking,
    isSupported,
    voices,
    selectedVoice,
    setSelectedVoice
  };
};