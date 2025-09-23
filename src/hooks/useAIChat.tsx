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

export const useAIChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      type: "bot",
      content: "Hello! I'm HealthBot Odisha, your AI Health Assistant. I can help you with disease information, vaccination schedules, and health queries in English, Hindi, or Odia. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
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

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('ai-health-chat', {
        body: { 
          message, 
          language, 
          userId, 
          location: location || 'Odisha, India' 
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

      setMessages(prev => [...prev, botMessage]);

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

      setMessages(prev => [...prev, errorMessage]);
      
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
    setMessages([
      {
        type: "bot",
        content: "Hello! I'm HealthBot Odisha, your AI Health Assistant. I can help you with disease information, vaccination schedules, and health queries in English, Hindi, or Odia. How can I help you today?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return {
    messages,
    sendMessage,
    clearChat,
    isLoading
  };
};