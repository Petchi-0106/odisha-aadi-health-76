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

export const useSafeTextToSpeech = (): TextToSpeechHook => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const { language, isInitialized } = useSafeLanguage();
  const { toast } = useToast();
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Load available voices with error handling
  const loadVoices = useCallback(() => {
    if (!isSupported || !isInitialized) return;

    try {
      const availableVoices = speechSynthesis.getVoices();
      setVoices(availableVoices);

      // Auto-select appropriate voice based on language
      const preferredVoice = availableVoices.find(voice => {
        switch (language) {
          case 'hi':
            return voice.lang.startsWith('hi') || voice.lang.includes('IN');
          case 'ta':
            return voice.lang.includes('ta') || voice.lang.includes('IN');
          default:
            return voice.lang.startsWith('en');
        }
      });

      if (preferredVoice && !selectedVoice) {
        setSelectedVoice(preferredVoice);
      }
    } catch (error) {
      console.error('Error loading voices:', error);
    }
  }, [language, selectedVoice, isSupported, isInitialized]);

  // Initialize voices when ready
  useEffect(() => {
    if (isSupported && isInitialized) {
      loadVoices();
      
      // Set up voice change listener with error handling
      const handleVoicesChanged = () => {
        try {
          loadVoices();
        } catch (error) {
          console.error('Error in voices changed handler:', error);
        }
      };
      
      speechSynthesis.onvoiceschanged = handleVoicesChanged;
      
      return () => {
        speechSynthesis.onvoiceschanged = null;
      };
    }
  }, [isSupported, isInitialized, loadVoices]);

  const speak = useCallback((text: string) => {
    if (!isSupported) {
      toast({
        title: "Not Supported",
        description: "Text-to-speech is not supported in this browser",
        variant: "destructive"
      });
      return;
    }

    if (!isInitialized) {
      console.warn('Language context not initialized yet');
      return;
    }

    try {
      // Stop any current speech
      speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utteranceRef.current = utterance;

      // Configure utterance
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      // Set language with fallback
      switch (language) {
        case 'hi':
          utterance.lang = 'hi-IN';
          break;
        case 'ta':
          utterance.lang = 'ta-IN';
          break;
        default:
          utterance.lang = 'en-IN';
      }

      // Set voice if selected
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      // Event handlers with error handling
      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        utteranceRef.current = null;
      };

      utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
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
    } catch (error) {
      console.error('Error in speak function:', error);
      setIsSpeaking(false);
      toast({
        title: "Speech Error",
        description: "An error occurred while trying to speak",
        variant: "destructive"
      });
    }
  }, [isSupported, isInitialized, language, selectedVoice, toast]);

  const stop = useCallback(() => {
    try {
      if (isSupported) {
        speechSynthesis.cancel();
        setIsSpeaking(false);
        utteranceRef.current = null;
      }
    } catch (error) {
      console.error('Error stopping speech:', error);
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