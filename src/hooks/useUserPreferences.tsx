import { useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  location: string;
  preferredLanguage: 'en' | 'hi' | 'ta' | 'od';
  medicalConditions: string[];
  allergies: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relation: string;
  };
  preferences: {
    voiceEnabled: boolean;
    autoSpeak: boolean;
    notificationsEnabled: boolean;
    darkMode: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: Array<{
    type: 'user' | 'bot';
    content: string;
    time: string;
    language?: string;
  }>;
  createdAt: string;
  title: string;
}

const DEFAULT_PROFILE: UserProfile = {
  id: 'default-user',
  name: 'Guest User',
  location: 'Bhubaneswar, Odisha',
  preferredLanguage: 'en',
  medicalConditions: [],
  allergies: [],
  preferences: {
    voiceEnabled: true,
    autoSpeak: false,
    notificationsEnabled: true,
    darkMode: false,
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const useUserPreferences = () => {
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user data from localStorage on mount
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem('healthbot-user-profile');
      const savedSessions = localStorage.getItem('healthbot-chat-sessions');
      const savedCurrentSession = localStorage.getItem('healthbot-current-session');

      if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
      }

      if (savedSessions) {
        setChatSessions(JSON.parse(savedSessions));
      }

      if (savedCurrentSession) {
        setCurrentSessionId(savedCurrentSession);
      }
    } catch (error) {
      console.error('Error loading user preferences:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save user profile to localStorage when it changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('healthbot-user-profile', JSON.stringify(userProfile));
    }
  }, [userProfile, isLoading]);

  // Save chat sessions to localStorage when they change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('healthbot-chat-sessions', JSON.stringify(chatSessions));
    }
  }, [chatSessions, isLoading]);

  // Save current session to localStorage when it changes
  useEffect(() => {
    if (!isLoading && currentSessionId) {
      localStorage.setItem('healthbot-current-session', currentSessionId);
    }
  }, [currentSessionId, isLoading]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUserProfile(prev => ({
      ...prev,
      ...updates,
      updatedAt: new Date().toISOString(),
    }));
  };

  const createNewChatSession = (title?: string): string => {
    const sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newSession: ChatSession = {
      id: sessionId,
      userId: userProfile.id,
      messages: [{
        type: "bot",
        content: "Hello! I'm HealthBot Odisha, your personalized AI Health Assistant. I can help you with disease information, vaccination schedules, and health queries. How can I help you today?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }],
      createdAt: new Date().toISOString(),
      title: title || `Chat ${new Date().toLocaleDateString()}`,
    };

    setChatSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(sessionId);
    return sessionId;
  };

  const updateChatSession = (sessionId: string, messages: ChatSession['messages']) => {
    setChatSessions(prev => prev.map(session => 
      session.id === sessionId 
        ? { ...session, messages }
        : session
    ));
  };

  const deleteChatSession = (sessionId: string) => {
    setChatSessions(prev => prev.filter(session => session.id !== sessionId));
    if (currentSessionId === sessionId) {
      setCurrentSessionId(null);
    }
  };

  const getCurrentSession = (): ChatSession | null => {
    return chatSessions.find(session => session.id === currentSessionId) || null;
  };

  const getUserContext = () => {
    return {
      name: userProfile.name,
      age: userProfile.age,
      gender: userProfile.gender,
      location: userProfile.location,
      language: userProfile.preferredLanguage,
      medicalConditions: userProfile.medicalConditions,
      allergies: userProfile.allergies,
      preferences: userProfile.preferences,
    };
  };

  const addMedicalCondition = (condition: string) => {
    if (!userProfile.medicalConditions.includes(condition)) {
      updateProfile({
        medicalConditions: [...userProfile.medicalConditions, condition]
      });
    }
  };

  const removeMedicalCondition = (condition: string) => {
    updateProfile({
      medicalConditions: userProfile.medicalConditions.filter(c => c !== condition)
    });
  };

  const addAllergy = (allergy: string) => {
    if (!userProfile.allergies.includes(allergy)) {
      updateProfile({
        allergies: [...userProfile.allergies, allergy]
      });
    }
  };

  const removeAllergy = (allergy: string) => {
    updateProfile({
      allergies: userProfile.allergies.filter(a => a !== allergy)
    });
  };

  return {
    userProfile,
    chatSessions,
    currentSessionId,
    isLoading,
    updateProfile,
    createNewChatSession,
    updateChatSession,
    deleteChatSession,
    getCurrentSession,
    getUserContext,
    addMedicalCondition,
    removeMedicalCondition,
    addAllergy,
    removeAllergy,
    setCurrentSessionId,
  };
};