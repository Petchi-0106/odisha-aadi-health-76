import { useState, useEffect, useRef } from 'react';
import { useSafeLanguage } from '@/contexts/SafeLanguageContext';
import { useToast } from '@/hooks/use-toast';

interface VoiceRecognitionHook {
  isListening: boolean;
  transcript: string;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
  clearTranscript: () => void;
  isSupported: boolean;
  confidence: number;
}

export const useSafeVoiceRecognition = (): VoiceRecognitionHook => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(0);
  const { language, isInitialized } = useSafeLanguage();
  const { toast } = useToast();
  const recognitionRef = useRef<any>(null);

  const isSupported = typeof window !== 'undefined' && 
    ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);

  const getLanguageCode = (lang: string) => {
    switch (lang) {
      case 'hi': return 'hi-IN';
      case 'ta': return 'ta-IN';
      case 'od': return 'or-IN';  // Odia language code
      default: return 'en-IN';
    }
  };

  const startListening = () => {
    if (!isSupported) {
      setError('Speech recognition is not supported in this browser');
      toast({
        title: "Not Supported",
        description: "Voice recognition is not supported in this browser",
        variant: "destructive"
      });
      return;
    }

    if (!isInitialized) {
      console.warn('Language context not initialized yet');
      return;
    }

    try {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = getLanguageCode(language);

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setError(null);
        toast({
          title: "Listening...",
          description: "Speak now. I'm listening for your health query.",
          duration: 2000
        });
      };

      recognitionRef.current.onresult = (event: any) => {
        try {
          let finalTranscript = '';
          let interimTranscript = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcriptPart = event.results[i][0].transcript;
            const confidence = event.results[i][0].confidence || 0;
            
            if (event.results[i].isFinal) {
              finalTranscript += transcriptPart;
              setConfidence(confidence);
            } else {
              interimTranscript += transcriptPart;
            }
          }

          setTranscript(finalTranscript + interimTranscript);
        } catch (error) {
          console.error('Error processing speech result:', error);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        const errorMessage = getErrorMessage(event.error);
        setError(errorMessage);
        setIsListening(false);
        
        toast({
          title: "Voice Recognition Error",
          description: errorMessage,
          variant: "destructive"
        });
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.start();
    } catch (err) {
      console.error('Failed to start voice recognition:', err);
      setError('Failed to start voice recognition');
      setIsListening(false);
      toast({
        title: "Voice Recognition Error",
        description: "Failed to start voice recognition",
        variant: "destructive"
      });
    }
  };

  const stopListening = () => {
    try {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        setIsListening(false);
      }
    } catch (error) {
      console.error('Error stopping voice recognition:', error);
    }
  };

  const clearTranscript = () => {
    setTranscript('');
    setConfidence(0);
    setError(null);
  };

  const getErrorMessage = (error: string) => {
    switch (error) {
      case 'no-speech':
        return 'No speech was detected. Please try again.';
      case 'audio-capture':
        return 'Audio capture failed. Please check your microphone.';
      case 'not-allowed':
        return 'Microphone access denied. Please allow microphone access.';
      case 'network':
        return 'Network error occurred. Please check your internet connection.';
      case 'language-not-supported':
        return 'Language not supported. Switching to English.';
      default:
        return 'An error occurred during voice recognition.';
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      try {
        if (recognitionRef.current && isListening) {
          recognitionRef.current.stop();
        }
      } catch (error) {
        console.error('Error during cleanup:', error);
      }
    };
  }, [isListening]);

  // Handle language change
  useEffect(() => {
    try {
      if (recognitionRef.current && isListening && isInitialized) {
        recognitionRef.current.lang = getLanguageCode(language);
      }
    } catch (error) {
      console.error('Error updating language:', error);
    }
  }, [language, isInitialized]);

  return {
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    clearTranscript,
    isSupported,
    confidence
  };
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}