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
    en: 'Personalized AI Health Assistant',
    hi: 'व्यक्तिगत AI स्वास्थ्य सहायक',
    or: 'ବ୍ୟକ୍ତିଗତ AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ'
  },
  'chat.status.online': {
    en: 'Online & Personalized',
    hi: 'ऑनलाइन और व्यक्तिगत',
    or: 'ଅନଲାଇନ୍ ଓ ବ୍ୟକ୍ତିଗତ'
  },
  'chat.thinking': {
    en: 'Analyzing based on your health profile...',
    hi: 'आपकी स्वास्थ्य प्रोफ़ाइल के आधार पर विश्लेषण कर रहा है...',
    or: 'ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରୋଫାଇଲ୍ ଆଧାରରେ ବିଶ୍ଳେଷଣ କରୁଛି...'
  },
  'chat.greeting': {
    en: 'Get health guidance tailored to your medical history, location, and preferences.',
    hi: 'अपने चिकित्सा इतिहास, स्थान और प्राथमिकताओं के अनुरूप स्वास्थ्य मार्गदर्शन प्राप्त करें।',
    or: 'ଆପଣଙ୍କ ଚିକିତ୍ସା ଇତିହାସ, ସ୍ଥାନ ଏବଂ ପସନ୍ଦ ଅନୁଯାୟୀ ସ୍ୱାସ୍ଥ୍ୟ ମାର୍ଗଦର୍ଶନ ପାଆନ୍ତୁ।'
  },

  // Profile & Personalization
  'profile.title': { en: 'Personal Health Profile', hi: 'व्यक्तिगत स्वास्थ्य प्रोफ़ाइल', or: 'ବ୍ୟକ୍ତିଗତ ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରୋଫାଇଲ୍' },
  'profile.basic_info': { en: 'Basic Information', hi: 'बुनियादी जानकारी', or: 'ମୂଳ ତଥ୍ୟ' },
  'profile.medical_conditions': { en: 'Medical Conditions', hi: 'चिकित्सा स्थितियां', or: 'ଚିକିତ୍ସା ଅବସ୍ଥା' },
  'profile.allergies': { en: 'Allergies', hi: 'एलर्जी', or: 'ଆଲର୍ଜି' },
  'profile.emergency_contact': { en: 'Emergency Contact', hi: 'आपातकालीन संपर्क', or: 'ଜରୁରୀକାଳ ଯୋଗାଯୋଗ' },
  'profile.preferences': { en: 'Preferences', hi: 'प्राथमिकताएं', or: 'ପସନ୍ଦ' },

  // History Panel
  'history.chat_history': { en: 'Chat History', hi: 'चैट इतिहास', or: 'ଚାଟ୍ ଇତିହାସ' },
  'history.new_chat': { en: 'New Chat', hi: 'नई चैट', or: 'ନୂତନ ଚାଟ୍' },
  'history.no_history': { en: 'No chat history yet', hi: 'अभी तक कोई चैट इतिहास नहीं', or: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଚାଟ୍ ଇତିହାସ ନାହିଁ' },
  'history.start_new': { en: 'Start New Chat', hi: 'नई चैट शुरू करें', or: 'ନୂତନ ଚାଟ୍ ଆରମ୍ଭ କରନ୍ତୁ' },

  // Quick Questions
  'quick.questions': { en: 'Quick Questions', hi: 'त्वरित प्रश्न', or: 'ଦ୍ରୁତ ପ୍ରଶ୍ନ' },
  'quick.vaccination_requirements': {
    en: 'What are my vaccination requirements?',
    hi: 'मेरी टीकाकरण आवश्यकताएं क्या हैं?',
    or: 'ମୋର ଟିକାକରଣ ଆବଶ୍ୟକତା କ\'ଣ?'
  },
  'quick.find_hospitals': {
    en: 'Find hospitals near me',
    hi: 'मेरे पास अस्पताल खोजें',
    or: 'ମୋ ପାଖରେ ଡାକ୍ତରଖାନା ଖୋଜ'
  },
  'quick.disease_outbreaks': {
    en: 'Check disease outbreaks in my area',
    hi: 'मेरे क्षेत्र में बीमारी का प्रकोप जांचें',
    or: 'ମୋ ଅଞ୍ଚଳରେ ରୋଗ ବିସ୍ତାର ଯାଞ୍ଚ କର'
  },
  'quick.medical_summary': {
    en: 'My medical history summary',
    hi: 'मेरा चिकित्सा इतिहास सारांश',
    or: 'ମୋର ଚିକିତ୍ସା ଇତିହାସ ସାରାଂଶ'
  },

  // Language Settings
  'language.title': { en: 'Language & Voice', hi: 'भाषा और आवाज़', or: 'ଭାଷା ଏବଂ ସ୍ୱର' },
  'language.select': { en: 'Language', hi: 'भाषा', or: 'ଭାଷା' },
  'language.english': { en: 'English', hi: 'अंग्रेज़ी', or: 'ଇଂରାଜୀ' },
  'language.hindi': { en: 'Hindi', hi: 'हिंदी', or: 'ହିନ୍ଦୀ' },
  'language.odia': { en: 'Odia', hi: 'ओड़िया', or: 'ଓଡ଼ିଆ' },

  // Voice Commands
  'voice.listening': { en: 'Listening...', hi: 'सुन रहा है...', or: 'ଶୁଣୁଛି...' },
  'voice.speak': { en: 'Tap to speak', hi: 'बोलने के लिए टैप करें', or: 'କହିବା ପାଇଁ ଟ୍ୟାପ୍ କରନ୍ତୁ' },
  'voice.stop': { en: 'Stop listening', hi: 'सुनना बंद करें', or: 'ଶୁଣିବା ବନ୍ଦ କରନ୍ତୁ' },
  'voice.auto_speak': { en: 'Auto-speak responses', hi: 'जवाब को स्वचालित रूप से बोलें', or: 'ଉତ୍ତର ସ୍ୱୟଂଚାଳିତ ଭାବରେ କୁହନ୍ତୁ' },
  'voice.commands': { en: 'Enable voice commands', hi: 'वॉइस कमांड सक्षम करें', or: 'ଭଏସ୍ କମାଣ୍ଡ ସକ୍ଷମ କରନ୍ତୁ' },

  // Emergency
  'emergency.call': {
    en: 'Call 108 - Medical Emergency',
    hi: '108 कॉल करें - चिकित्सा आपातकाल',
    or: '108 କଲ କରନ୍ତୁ - ଚିକିତ୍ସା ଜରୁରୀକାଳ'
  },
  'emergency.numbers': {
    en: 'Emergency Contacts',
    hi: 'आपातकालीन संपर्क',
    or: 'ଜରୁରୀକାଳ ସମ୍ପର୍କ'
  },
  'emergency.medical': { en: 'Medical Emergency:', hi: 'चिकित्सा आपातकाल:', or: 'ଚିକିତ୍ସା ଜରୁରୀକାଳ:' },
  'emergency.ambulance': { en: 'Ambulance:', hi: 'एम्बुलेंस:', or: 'ଆମ୍ବୁଲେନ୍ସ:' },
  'emergency.personal': { en: 'Personal Emergency Contact:', hi: 'व्यक्तिगत आपातकालीन संपर्क:', or: 'ବ୍ୟକ୍ତିଗତ ଜରୁରୀକାଳ ଯୋଗାଯୋଗ:' },

  // Buttons & Actions
  'button.send': { en: 'Send', hi: 'भेजें', or: 'ପଠାନ୍ତୁ' },
  'button.clear': { en: 'Clear Chat', hi: 'चैट साफ़ करें', or: 'ଚାଟ୍ ସଫା କରନ୍ତୁ' },
  'button.profile': { en: 'Profile', hi: 'प्रोफ़ाइल', or: 'ପ୍ରୋଫାଇଲ୍' },
  'button.save': { en: 'Save', hi: 'सेव करें', or: 'ସେଭ୍ କରନ୍ତୁ' },
  'button.cancel': { en: 'Cancel', hi: 'रद्द करें', or: 'ବାତିଲ କରନ୍ତୁ' },
  'button.add': { en: 'Add', hi: 'जोड़ें', or: 'ଯୋଗ କରନ୍ତୁ' },

  // Notifications & Messages
  'notification.health_reminder': { en: 'Health Reminder', hi: 'स्वास्थ्य अनुस्मारक', or: 'ସ୍ୱାସ୍ଥ୍ୟ ସ୍ମାରକ' },
  'notification.voice_disabled': { en: 'Voice Disabled', hi: 'आवाज़ अक्षम', or: 'ସ୍ୱର ଅକ୍ଷମ' },
  'notification.enable_voice': { en: 'Please enable voice commands in your profile settings.', hi: 'कृपया अपनी प्रोफ़ाइल सेटिंग्स में वॉइस कमांड सक्षम करें।', or: 'ଦୟାକରି ଆପଣଙ୍କ ପ୍ରୋଫାଇଲ୍ ସେଟିଂରେ ଭଏସ୍ କମାଣ୍ଡ ସକ୍ଷମ କରନ୍ତୁ।' },

  // Status Messages
  'status.online': { en: 'Online & Personalized', hi: 'ऑनलाइन और व्यक्तिगत', or: 'ଅନଲାଇନ୍ ଓ ବ୍ୟକ୍ତିଗତ' },
  'status.active': { en: 'Active', hi: 'सक्रिय', or: 'ସକ୍ରିୟ' },
  'status.loading': { en: 'Loading your personalized AI Health Assistant...', hi: 'आपका व्यक्तिगत AI स्वास्थ्य सहायक लोड हो रहा है...', or: 'ଆପଣଙ୍କର ବ୍ୟକ୍ତିଗତ AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ ଲୋଡ୍ ହେଉଛି...' },

  // Form Fields
  'form.name': { en: 'Name', hi: 'नाम', or: 'ନାମ' },
  'form.age': { en: 'Age', hi: 'उम्र', or: 'ବୟସ' },
  'form.gender': { en: 'Gender', hi: 'लिंग', or: 'ଲିଙ୍ଗ' },
  'form.location': { en: 'Location', hi: 'स्थान', or: 'ସ୍ଥାନ' },
  'form.phone': { en: 'Phone Number', hi: 'फ़ोन नंबर', or: 'ଫୋନ୍ ନମ୍ବର' },
  'form.relation': { en: 'Relationship', hi: 'रिश्ता', or: 'ସମ୍ପର୍କ' },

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

  // Load saved language preference
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('healthbot-language');
      if (savedLanguage && ['en', 'hi', 'or'].includes(savedLanguage)) {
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