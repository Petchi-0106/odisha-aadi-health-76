import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type SupportedLanguage = 'en' | 'hi' | 'or';

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string) => string;
  isInitialized: boolean;
}

interface Translation {
  [key: string]: {
    en: string;
    hi: string;
    or: string;
  };
}

const translations: Translation = {
  // Navigation & Headers
  'nav.home': { en: 'Home', hi: 'होम', or: 'ଘର' },
  'nav.chat': { en: 'AI Chat', hi: 'AI चैट', or: 'AI ଚାଟ୍' },
  'nav.diseases': { en: 'Diseases', hi: 'रोग', or: 'ରୋଗ' },
  'nav.vaccination': { en: 'Vaccination', hi: 'टीकाकरण', or: 'ଟିକାକରଣ' },
  'nav.emergency': { en: 'Emergency', hi: 'आपातकाल', or: 'ଜରୁରୀକାଳ' },

  // Hero Section
  'hero.title': {
    en: 'AI-Powered Health Assistant for Odisha',
    hi: 'ओडिशा के लिए AI-संचालित स्वास्थ्य सहायक',
    or: 'ଓଡ଼ିଶା ପାଇଁ AI-ଚାଳିତ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ'
  },
  'hero.subtitle': {
    en: 'Get instant medical guidance, disease information, and vaccination reminders through our multilingual AI chatbot. Available 24/7 via SMS, WhatsApp, and web.',
    hi: 'हमारे बहुभाषी AI चैटबॉट के माध्यम से तुरंत चिकित्सा मार्गदर्शन, रोग की जानकारी और टीकाकरण अनुस्मारक प्राप्त करें। SMS, WhatsApp और वेब के माध्यम से 24/7 उपलब्ध।',
    or: 'ଆମର ବହୁଭାଷୀ AI ଚାଟବଟ୍ ମାଧ୍ୟମରେ ତୁରନ୍ତ ଚିକିତ୍ସା ମାର୍ଗଦର୍ଶନ, ରୋଗ ସୂଚନା ଏବଂ ଟିକାକରଣ ସ୍ମାରକ ପାଆନ୍ତୁ। SMS, WhatsApp ଏବଂ ୱେବ୍ ମାଧ୍ୟମରେ ୨୪/୭ ଉପଲବ୍ଧ।'
  },

  // Chat Interface
  'chat.placeholder': {
    en: 'Ask about health, symptoms, or diseases...',
    hi: 'स्वास्थ्य, लक्षण या बीमारियों के बारे में पूछें...',
    or: 'ସ୍ୱାସ୍ଥ୍ୟ, ଲକ୍ଷଣ କିମ୍ବା ରୋଗ ବିଷୟରେ ପଚାରନ୍ତୁ...'
  },
  'chat.title': {
    en: 'AI Health Assistant',
    hi: 'AI स्वास्थ्य सहायक',
    or: 'AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ'
  },
  'chat.status.online': {
    en: 'Online • Powered by Gemini AI',
    hi: 'ऑनलाइन • Gemini AI द्वारा संचालित',
    or: 'ଅନଲାଇନ୍ • Gemini AI ଦ୍ୱାରା ସଞ୍ଚାଳିତ'
  },
  'chat.thinking': {
    en: 'AI is thinking...',
    hi: 'AI सोच रहा है...',
    or: 'AI ଚିନ୍ତା କରୁଛି...'
  },

  // Voice Commands
  'voice.listening': { en: 'Listening...', hi: 'सुन रहा है...', or: 'ଶୁଣୁଛି...' },
  'voice.speak': { en: 'Tap to speak', hi: 'बोलने के लिए टैप करें', or: 'କହିବା ପାଇଁ ଟ୍ୟାପ୍ କରନ୍ତୁ' },
  'voice.stop': { en: 'Stop listening', hi: 'सुनना बंद करें', or: 'ଶୁଣିବା ବନ୍ଦ କରନ୍ତୁ' },

  // Emergency
  'emergency.call': {
    en: 'Call 108 - Medical Emergency',
    hi: '108 कॉल करें - चिकित्सा आपातकाल',
    or: '108 କଲ କରନ୍ତୁ - ଚିକିତ୍ସା ଜରୁରୀକାଳ'
  },
  'emergency.numbers': {
    en: 'Emergency Numbers',
    hi: 'आपातकालीन नंबर',
    or: 'ଜରୁରୀକାଳ ନମ୍ବର'
  },

  // Buttons & Actions
  'button.send': { en: 'Send', hi: 'भेजें', or: 'ପଠାନ୍ତୁ' },
  'button.clear': { en: 'Clear Chat', hi: 'चैट साफ़ करें', or: 'ଚାଟ୍ ସଫା କରନ୍ତୁ' },
  'button.book_appointment': { en: 'Book Appointment', hi: 'अपॉइंटमेंट बुक करें', or: 'ଅପଏଣ୍ଟମେଣ୍ଟ ବୁକ କରନ୍ତୁ' },

  // Scheduling
  'schedule.title': { en: 'Health Appointments', hi: 'स्वास्थ्य अपॉइंटमेंट', or: 'ସ୍ୱାସ୍ଥ୍ୟ ଅପଏଣ୍ଟମେଣ୍ଟ' },
  'schedule.upcoming': { en: 'Upcoming Appointments', hi: 'आगामी अपॉइंटमेंट', or: 'ଆଗାମୀ ଅପଏଣ୍ଟମେଣ୍ଟ' },
  'schedule.book_new': { en: 'Book New Appointment', hi: 'नई अपॉइंटमेंट बुक करें', or: 'ନୂତନ ଅପଏଣ୍ଟମେଣ୍ଟ ବୁକ କରନ୍ତୁ' },

  // Medical History
  'history.title': { en: 'Medical History', hi: 'चिकित्सा इतिहास', or: 'ଚିକିତ୍ସା ଇତିହାସ' },
  'history.add_record': { en: 'Add Record', hi: 'रिकॉर्ड जोड़ें', or: 'ରେକର୍ଡ ଯୋଗ କରନ୍ତୁ' },

  // Vaccination
  'vaccine.reminders': { en: 'Vaccination Reminders', hi: 'टीकाकरण अनुस्मारक', or: 'ଟିକାକରଣ ସ୍ମାରକ' },
  'vaccine.schedule': { en: 'Vaccination Schedule', hi: 'टीकाकरण अनुसूची', or: 'ଟିକାକରଣ ସୂଚୀ' },

  // Diseases
  'disease.info': { en: 'Disease Information', hi: 'रोग की जानकारी', or: 'ରୋଗ ସୂଚନା' },
  'disease.symptoms': { en: 'Symptoms', hi: 'लक्षण', or: 'ଲକ୍ଷଣ' },
  'disease.prevention': { en: 'Prevention', hi: 'रोकथाम', or: 'ପ୍ରତିରୋଧ' }
};

// Create context with safe defaults
const SafeLanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
  isInitialized: false
});

export const SafeLanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [isInitialized, setIsInitialized] = useState(false);

  // Safe translation function with fallbacks
  const t = (key: string): string => {
    try {
      const translation = translations[key];
      if (!translation) {
        console.warn(`Translation missing for key: ${key}`);
        return key;
      }
      return translation[language] || translation.en || key;
    } catch (error) {
      console.error(`Translation error for key ${key}:`, error);
      return key;
    }
  };

  // Initialize context after React is ready
  useEffect(() => {
    setIsInitialized(true);
  }, []);

  const contextValue: LanguageContextType = {
    language,
    setLanguage,
    t,
    isInitialized
  };

  return (
    <SafeLanguageContext.Provider value={contextValue}>
      {children}
    </SafeLanguageContext.Provider>
  );
};

// Safe hook that handles cases where context is not available
export const useSafeLanguage = (): LanguageContextType => {
  try {
    const context = useContext(SafeLanguageContext);
    if (!context) {
      // Return safe defaults if context is not available
      return {
        language: 'en',
        setLanguage: () => {},
        t: (key: string) => key,
        isInitialized: false
      };
    }
    return context;
  } catch (error) {
    console.error('Error accessing language context:', error);
    // Return safe defaults on error
    return {
      language: 'en',
      setLanguage: () => {},
      t: (key: string) => key,
      isInitialized: false
    };
  }
};