import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface ChatMessage {
  type: 'user' | 'bot';
  content: string;
  time: string;
  language?: string;
}

interface AIResponse {
  response: string;
  context: {
    currentAlerts: any[];
    availableVaccines: any[];
    recentNews: any[];
    userLocation: string;
  };
  emergency_numbers: {
    medical: string;
    ambulance: string;
    women_helpline?: string;
    child_helpline?: string;
  };
}

export const useAIChat = (
  userContext?: any,
  onSessionUpdate?: (sessionId: string, messages: ChatMessage[]) => void,
  currentSessionId?: string | null
) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const sendMessage = async (message: string, language: string = 'en', userId?: string, location?: string) => {
    if (!message.trim()) return;

    const userMessage: ChatMessage = {
      type: 'user',
      content: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    // Update session with user message
    if (currentSessionId && onSessionUpdate) {
      onSessionUpdate(currentSessionId, updatedMessages);
    }

    try {
      const { data, error } = await supabase.functions.invoke('ai-health-chat', {
        body: { 
          message, 
          language, 
          userId: userId || userContext?.name || 'guest',
          location: location || userContext?.location || 'Odisha, India',
          userContext: userContext ? {
            name: userContext.name,
            age: userContext.age,
            gender: userContext.gender,
            medicalConditions: userContext.medicalConditions,
            allergies: userContext.allergies,
            preferences: userContext.preferences
          } : undefined
        }
      });

      if (error) {
        throw error;
      }

      const aiResponse: AIResponse = data;

      const botMessage: ChatMessage = {
        type: 'bot',
        content: aiResponse.response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language
      };

      const finalMessages = [...updatedMessages, botMessage];
      setMessages(finalMessages);

      // Update session with bot response
      if (currentSessionId && onSessionUpdate) {
        onSessionUpdate(currentSessionId, finalMessages);
      }

      // Show emergency numbers if mentioned in response
      if (aiResponse.response.includes('108') || aiResponse.response.includes('emergency')) {
        toast({
          title: "Emergency Numbers",
          description: `Medical Emergency: ${aiResponse.emergency_numbers.medical} | Ambulance: ${aiResponse.emergency_numbers.ambulance}`,
          duration: 5000,
        });
      }

    } catch (error) {
      console.error('Error sending message:', error);
      
      const errorMessage: ChatMessage = {
        type: 'bot',
        content: "I apologize, but I'm having trouble responding right now. For medical emergencies, please call 108 immediately. You can also try rephrasing your question.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const errorMessages = [...updatedMessages, errorMessage];
      setMessages(errorMessages);

      // Update session with error message
      if (currentSessionId && onSessionUpdate) {
        onSessionUpdate(currentSessionId, errorMessages);
      }
      
      toast({
        title: "Connection Error",
        description: "Unable to connect to health services. For emergencies, call 108.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    const initialMessage = {
      type: "bot" as const,
      content: "Hello! I'm HealthBot Odisha, your personalized AI Health Assistant. I can help you with disease information, vaccination schedules, and health queries. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([initialMessage]);
    
    // Update session if needed
    if (currentSessionId && onSessionUpdate) {
      onSessionUpdate(currentSessionId, [initialMessage]);
    }
  };

  const setMessagesFromSession = (sessionMessages: ChatMessage[]) => {
    setMessages(sessionMessages);
  };

  return {
    messages,
    sendMessage,
    clearChat,
    setMessagesFromSession,
    isLoading
  };
};