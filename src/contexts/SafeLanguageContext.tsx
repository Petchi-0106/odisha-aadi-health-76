import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type SupportedLanguage = 'en' | 'hi' | 'ta';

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
    ta: string;
  };
}

const translations: Translation = {
  // Navigation & Headers
  'nav.home': { en: 'Home', hi: 'होम', ta: 'வீடு' },
  'nav.chat': { en: 'AI Chat', hi: 'AI चैट', ta: 'AI அரட்டை' },
  'nav.diseases': { en: 'Diseases', hi: 'रोग', ta: 'நோய்கள்' },
  'nav.vaccination': { en: 'Vaccination', hi: 'टीकाकरण', ta: 'தடுப்பூசி' },
  'nav.emergency': { en: 'Emergency', hi: 'आपातकाल', ta: 'அவசரநிலை' },

  // Hero Section
  'hero.title': {
    en: 'AI-Powered Health Assistant',
    hi: 'AI-संचालित स्वास्थ्य सहायक',
    ta: 'AI-இயக்கப்படும் சுகாதார உதவியாளர்'
  },
  'hero.subtitle': {
    en: 'Get instant medical guidance, disease information, and vaccination reminders through our multilingual AI chatbot. Available 24/7 via SMS, WhatsApp, and web.',
    hi: 'हमारे बहुभाषी AI चैटबॉट के माध्यम से तुरंत चिकित्सा मार्गदर्शन, रोग की जानकारी और टीकाकरण अनुस्मारक प्राप्त करें। SMS, WhatsApp और वेब के माध्यम से 24/7 उपलब्ध।',
    ta: 'எங்கள் பல்மொழி AI சாட்போட் மூலம் உடனடி மருத்துவ வழிகாட்டுதல், நோய் தகவல் மற்றும் தடுப்பூசி நினைவூட்டல்களைப் பெறுங்கள். SMS, WhatsApp மற்றும் வெப் மூலம் 24/7 கிடைக்கும்।'
  },

  // Chat Interface
  'chat.placeholder': {
    en: 'Ask about health, symptoms, or diseases...',
    hi: 'स्वास्थ्य, लक्षण या बीमारियों के बारे में पूछें...',
    ta: 'உடல்நலம், அறிகுறிகள் அல்லது நோய்கள் பற்றி கேளுங்கள்...'
  },
  'chat.title': {
    en: 'Personalized AI Health Assistant',
    hi: 'व्यक्तिगत AI स्वास्थ्य सहायक',
    ta: 'தனிப்பயனாக்கப்பட்ட AI உடல்நல உதவியாளர்'
  },
  'chat.status.online': {
    en: 'Online & Personalized',
    hi: 'ऑनलाइन और व्यक्तिगत',
    ta: 'ஆன்லைன் & தனிப்பயனாக்கப்பட்டது'
  },
  'chat.thinking': {
    en: 'Analyzing based on your health profile...',
    hi: 'आपकी स्वास्थ्य प्रोफ़ाइल के आधार पर विश्लेषण कर रहा है...',
    ta: 'உங்கள் உடல்நல சுயவிவரத்தின் அடிப்படையில் பகுப்பாய்வு செய்கிறது...'
  },
  'chat.greeting': {
    en: 'Get health guidance tailored to your medical history, location, and preferences.',
    hi: 'अपने चिकित्सा इतिहास, स्थान और प्राथमिकताओं के अनुरूप स्वास्थ्य मार्गदर्शन प्राप्त करें।',
    ta: 'உங்கள் மருத்துவ வரலாறு, இடம் மற்றும் விருப்பத்திற்கு ஏற்ப உடல்நல வழிகாட்டுதலைப் பெறுங்கள்।'
  },

  // Profile & Personalization
  'profile.title': { en: 'Personal Health Profile', hi: 'व्यक्तिगत स्वास्थ्य प्रोफ़ाइल', ta: 'தனிப்பட்ட உடல்நல சுயவிவரம்' },
  'profile.basic_info': { en: 'Basic Information', hi: 'बुनियादी जानकारी', ta: 'அடிப்படை தகவல்' },
  'profile.medical_conditions': { en: 'Medical Conditions', hi: 'चिकित्सा स्थितियां', ta: 'மருத்துவ நிலைமைகள்' },
  'profile.allergies': { en: 'Allergies', hi: 'एलर्जी', ta: 'ஒவ்வாமைகள்' },
  'profile.emergency_contact': { en: 'Emergency Contact', hi: 'आपातकालीन संपर्क', ta: 'அவசர தொடர்பு' },
  'profile.preferences': { en: 'Preferences', hi: 'प्राथमिकताएं', ta: 'விருப்பத்தேர்வுகள்' },

  // History Panel
  'history.chat_history': { en: 'Chat History', hi: 'चैट इतिहास', ta: 'அரட்டை வரலாறு' },
  'history.new_chat': { en: 'New Chat', hi: 'नई चैट', ta: 'புதிய அரட்டை' },
  'history.no_history': { en: 'No chat history yet', hi: 'अभी तक कोई चैट इतिहास नहीं', ta: 'இன்னும் அரட்டை வரலாறு இல்லை' },
  'history.start_new': { en: 'Start New Chat', hi: 'नई चैट शुरू करें', ta: 'புதிய அரட்டையைத் தொடங்கு' },

  // Quick Questions
  'quick.questions': { en: 'Quick Questions', hi: 'त्वरित प्रश्न', ta: 'விரைவான கேள்விகள்' },
  'quick.vaccination_requirements': {
    en: 'What are my vaccination requirements?',
    hi: 'मेरी टीकाकरण आवश्यकताएं क्या हैं?',
    ta: 'எனக்கு தடுப்பூசி தேவைகள் என்ன?'
  },
  'quick.find_hospitals': {
    en: 'Find hospitals near me',
    hi: 'मेरे पास अस्पताल खोजें',
    ta: 'என் அருகில் உள்ள மருத்துவமனைகளைக் கண்டறியவும்'
  },
  'quick.disease_outbreaks': {
    en: 'Check disease outbreaks in my area',
    hi: 'मेरे क्षेत्र में बीमारी का प्रकोप जांचें',
    ta: 'என் பகுதியில் நோய் வெடிப்புகளைச் சரிபார்க்கவும்'
  },
  'quick.medical_summary': {
    en: 'My medical history summary',
    hi: 'मेरा चिकित्सा इतिहास सारांश',
    ta: 'எனது மருத்துவ வரலாறு சுருக்கம்'
  },

  // Language Settings
  'language.title': { en: 'Language & Voice', hi: 'भाषा और आवाज़', ta: 'மொழி மற்றும் குரல்' },
  'language.select': { en: 'Language', hi: 'भाषा', ta: 'மொழி' },
  'language.english': { en: 'English', hi: 'अंग्रेज़ी', ta: 'ஆங்கிலம்' },
  'language.hindi': { en: 'Hindi', hi: 'हिंदी', ta: 'இந்தி' },
  'language.tamil': { en: 'Tamil', hi: 'तमिल', ta: 'தமிழ்' },

  // Voice Commands
  'voice.listening': { en: 'Listening...', hi: 'सुन रहा है...', ta: 'கேட்கிறது...' },
  'voice.speak': { en: 'Tap to speak', hi: 'बोलने के लिए टैप करें', ta: 'பேசுவதற்கு தட்டவும்' },
  'voice.stop': { en: 'Stop listening', hi: 'सुनना बंद करें', ta: 'கேட்பதை நிறுத்தவும்' },
  'voice.auto_speak': { en: 'Auto-speak responses', hi: 'जवाब को स्वचालित रूप से बोलें', ta: 'பதில்களை தானாக பேசு' },
  'voice.commands': { en: 'Enable voice commands', hi: 'वॉइस कमांड सक्षम करें', ta: 'குரல் கட்டளைகளை இயக்கு' },

  // Emergency
  'emergency.call': {
    en: 'Call 108 - Medical Emergency',
    hi: '108 कॉल करें - चिकित्सा आपातकाल',
    ta: '108 ஐ அழைக்கவும் - மருத்துவ அவசரநிலை'
  },
  'emergency.numbers': {
    en: 'Emergency Contacts',
    hi: 'आपातकालीन संपर्क',
    ta: 'அவசர தொடர்புகள்'
  },
  'emergency.medical': { en: 'Medical Emergency:', hi: 'चिकित्सा आपातकाल:', ta: 'மருத்துவ அவசரநிலை:' },
  'emergency.ambulance': { en: 'Ambulance:', hi: 'एम्बुलेंस:', ta: 'ஆம்புலன்ஸ்:' },
  'emergency.personal': { en: 'Personal Emergency Contact:', hi: 'व्यक्तिगत आपातकालीन संपर्क:', ta: 'தனிப்பட்ட அவசர தொடர்பு:' },

  // Buttons & Actions
  'button.send': { en: 'Send', hi: 'भेजें', ta: 'அனுப்பு' },
  'button.clear': { en: 'Clear Chat', hi: 'चैट साफ़ करें', ta: 'அரட்டையை அழிக்கவும்' },
  'button.profile': { en: 'Profile', hi: 'प्रोफ़ाइल', ta: 'சுயவிவரம்' },
  'button.save': { en: 'Save', hi: 'सेव करें', ta: 'சேமி' },
  'button.cancel': { en: 'Cancel', hi: 'रद्द करें', ta: 'ரத்து செய்' },
  'button.add': { en: 'Add', hi: 'जोड़ें', ta: 'சேர்' },

  // Notifications & Messages
  'notification.health_reminder': { en: 'Health Reminder', hi: 'स्वास्थ्य अनुस्मारक', ta: 'உடல்நல நினைவூட்டல்' },
  'notification.voice_disabled': { en: 'Voice Disabled', hi: 'आवाज़ अक्षम', ta: 'குரல் முடக்கப்பட்டது' },
  'notification.enable_voice': { en: 'Please enable voice commands in your profile settings.', hi: 'कृपया अपनी प्रोफ़ाइल सेटिंग्स में वॉइस कमांड सक्षम करें।', ta: 'உங்கள் சுயவிவர அமைப்புகளில் குரல் கட்டளைகளை இயக்கவும்.' },

  // Status Messages
  'status.online': { en: 'Online & Personalized', hi: 'ऑनलाइन और व्यक्तिगत', ta: 'ஆன்லைன் & தனிப்பயனாக்கப்பட்டது' },
  'status.active': { en: 'Active', hi: 'सक्रिय', ta: 'செயலில் உள்ளது' },
  'status.loading': { en: 'Loading your personalized AI Health Assistant...', hi: 'आपका व्यक्तिगत AI स्वास्थ्य सहायक लोड हो रहा है...', ta: 'உங்கள் தனிப்பயனாக்கப்பட்ட AI உடல்நல உதவியாளர் ஏற்றப்படுகிறது...' },

  // Form Fields
  'form.name': { en: 'Name', hi: 'नाम', ta: 'பெயர்' },
  'form.age': { en: 'Age', hi: 'उम्र', ta: 'வயது' },
  'form.gender': { en: 'Gender', hi: 'लिंग', ta: 'பாலினம்' },
  'form.location': { en: 'Location', hi: 'स्थान', ta: 'இடம்' },
  'form.phone': { en: 'Phone Number', hi: 'फ़ोन नंबर', ta: 'தொலைபேசி எண்' },
  'form.relation': { en: 'Relationship', hi: 'रिश्ता', ta: 'உறவு' },

  // Scheduling
  'schedule.title': { en: 'Health Appointments', hi: 'स्वास्थ्य अपॉइंटमेंट', ta: 'உடல்நல சந்திப்புகள்' },
  'schedule.upcoming': { en: 'Upcoming Appointments', hi: 'आगामी अपॉइंटमेंट', ta: 'வரவிருக்கும் சந்திப்புகள்' },
  'schedule.book_new': { en: 'Book New Appointment', hi: 'नई अपॉइंटमेंट बुक करें', ta: 'புதிய சந்திப்பை பதிவு செய்யவும்' },

  // Medical History
  'history.title': { en: 'Medical History', hi: 'चिकित्सा इतिहास', ta: 'மருத்துவ வரலாறு' },
  'history.add_record': { en: 'Add Record', hi: 'रिकॉर्ड जोड़ें', ta: 'பதிவைச் சேர்க்கவும்' },

  // Vaccination
  'vaccine.reminders': { en: 'Vaccination Reminders', hi: 'टीकाकरण अनुस्मारक', ta: 'தடுப்பூசி நினைவூட்டல்கள்' },
  'vaccine.schedule': { en: 'Vaccination Schedule', hi: 'टीकाकरण अनुसूची', ta: 'தடுப்பூசி அட்டவணை' },

  // Diseases
  'disease.info': { en: 'Disease Information', hi: 'रोग की जानकारी', ta: 'நோย் தகவல்' },
  'disease.symptoms': { en: 'Symptoms', hi: 'लक्षण', ta: 'அறிகுறிகள்' },
  'disease.prevention': { en: 'Prevention', hi: 'रोकथाम', ta: 'தடுப்பு' }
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

  // Load saved language preference
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('healthbot-language');
      if (savedLanguage && ['en', 'hi', 'ta'].includes(savedLanguage)) {
        setLanguage(savedLanguage as SupportedLanguage);
      }
    } catch (error) {
      console.error('Error loading language preference:', error);
    }
  }, []);

  // Save language preference when changed
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem('healthbot-language', language);
      } catch (error) {
        console.error('Error saving language preference:', error);
      }
    }
  }, [language, isInitialized]);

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