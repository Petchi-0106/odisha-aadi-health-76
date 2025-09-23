import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type SupportedLanguage = 'en' | 'hi' | 'ta' | 'od';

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
    od: string;
  };
}

// Consolidated translations (no duplicate keys). Tamil is pure Tamil script.
const translations: Translation = {
  // Navigation & Headers
  'nav.home': { en: 'Home', hi: 'होम', ta: 'வீடு', od: 'ଘର' },
  'nav.chat': { en: 'AI Chat', hi: 'AI चैट', ta: 'AI அரட்டை', od: 'AI ଚାଟ୍' },
  'nav.diseases': { en: 'Diseases', hi: 'रोग', ta: 'நோய்கள்', od: 'ରୋଗ' },
  'nav.vaccination': { en: 'Vaccination', hi: 'टीकाकरण', ta: 'தடுப்பூசி', od: 'ଟିକାକରଣ' },
  'nav.emergency': { en: 'Emergency', hi: 'आपातकाल', ta: 'அவசரநிலை', od: 'ଜରୁରୀକାଳୀନ' },
  'nav.find_hospitals': { en: 'Find Hospitals', hi: 'अस्पताल खोजें', ta: 'மருத்துவமனைகளைக் கண்டறியவும்', od: 'ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ' },

  // Hero Section
  'hero.title': {
    en: 'AI-Powered Health Assistant',
    hi: 'AI-संचालित स्वास्थ्य सहायक',
    ta: 'AI இயக்கப்படும் சுகாதார உதவியாளர்',
    od: 'AI-ଚାଳିତ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ'
  },
  'hero.subtitle': {
    en: 'Get instant medical guidance, disease information, and vaccination reminders through our multilingual AI chatbot. Available 24/7 via SMS, WhatsApp, and web.',
    hi: 'हमारे बहुभाषी AI चैटबॉट के माध्यम से तुरंत चिकित्सा मार्गदर्शन, रोग की जानकारी और टीकाकरण अनुस्मारक प्राप्त करें। SMS, WhatsApp और वेब के माध्यम से 24/7 उपलब्ध।',
    ta: 'எங்கள் பலமொழி AI சொற்தொடர்பாளர் மூலம் உடனடி மருத்துவ வழிகாட்டுதல், நோய் தகவல் மற்றும் தடுப்பூசி நினைவூட்டல்களைப் பெறுங்கள். SMS, WhatsApp மற்றும் வலை மூலம் 24/7 கிடைக்கும்.',
    od: 'ଆମର ବହୁଭାଷୀ AI ଚ୍ୟାଟବଟ ମାଧ୍ୟମରେ ତତ୍କ୍ଷଣାତ ଚିକିତ୍ସା ମାର୍ଗଦର୍ଶନ, ରୋଗ ସୂଚନା ଏବଂ ଟିକାକରଣ ସ୍ମାରକ ପାଆନ୍ତୁ। SMS, WhatsApp ଏବଂ ୱେବ ମାଧ୍ୟମରେ 24/7 ଉପଲବ୍ଧ।'
  },

  // Chat
  'chat.title': {
    en: 'Personalized AI Health Assistant',
    hi: 'व्यक्तिगत AI स्वास्थ्य सहायक',
    ta: 'தனிப்பயனாக்கப்பட்ட AI சுகாதார உதவியாளர்',
    od: 'ବ୍ୟକ୍ତିଗତ AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ'
  },
  'chat.placeholder': {
    en: 'Ask about health, symptoms, or diseases...',
    hi: 'स्वास्थ्य, लक्षण या बीमारियों के बारे में पूछें...',
    ta: 'உடல்நலம், அறிகுறிகள் அல்லது நோய்கள் பற்றி கேளுங்கள்...',
    od: 'ସ୍ୱାସ୍ଥ୍ୟ, ଲକ୍ଷଣ କିମ୍ବା ରୋଗ ବିଷୟରେ ପଚାରନ୍ତୁ...'
  },
  'chat.thinking': {
    en: 'Analyzing based on your health profile...',
    hi: 'आपकी स्वास्थ्य प्रोफ़ाइल के आधार पर विश्लेषण कर रहा है...',
    ta: 'உங்கள் சுகாதார சுயவிவரத்தின் அடிப்படையில் பகுப்பாய்வு செய்கிறது...',
    od: 'ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରୋଫାଇଲ ଆଧାରରେ ବିଶ୍ଲେଷଣ କରୁଛି...'
  },
  'chat.greeting': {
    en: 'Get health guidance tailored to your medical history, location, and preferences.',
    hi: 'अपने चिकित्सा इतिहास, स्थान और प्राथमिकताओं के अनुरूप स्वास्थ्य मार्गदर्शन प्राप्त करें।',
    ta: 'உங்கள் மருத்துவ வரலாறு, இடம் மற்றும் விருப்பங்களுக்கு ஏற்ப சுகாதார வழிகாட்டுதலைப் பெறுங்கள்.',
    od: 'ଆପଣଙ୍କ ଚିକିତ୍ସା ଇତିହାସ, ସ୍ଥାନ ଏବଂ ପସନ୍ଦ ଅନୁଯାୟୀ ସ୍ୱାସ୍ଥ୍ୟ ମାର୍ଗଦର୍ଶନ ପାଆନ୍ତୁ।'
  },

  // History
  'history.chat_history': { en: 'Chat History', hi: 'चैट इतिहास', ta: 'அரட்டை வரலாறு', od: 'ଚାଟ ଇତିହାସ' },
  'history.new_chat': { en: 'New Chat', hi: 'नई चैट', ta: 'புதிய அரட்டை', od: 'ନୂଆ ଚାଟ' },
  'history.no_history': { en: 'No chat history yet', hi: 'अभी तक कोई चैट इतिहास नहीं', ta: 'இன்னும் அரட்டை வரலாறு இல்லை', od: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଚାଟ ଇତିହାସ ନାହିଁ' },

  // Quick Questions
  'quick.questions': { en: 'Quick Questions', hi: 'त्वरित प्रश्न', ta: 'விரைவான கேள்விகள்', od: 'ଶୀଘ୍ର ପ୍ରଶ୍ନ' },
  'quick.vaccination_requirements': { en: 'What are my vaccination requirements?', hi: 'मेरी टीकाकरण आवश्यकताएं क्या हैं?', ta: 'எனக்கு தடுப்பூசி தேவைகள் என்ன?', od: 'ମୋର ଟିକାକରଣ ଆବଶ୍ୟକତା କଣ?' },
  'quick.find_hospitals': { en: 'Find hospitals near me', hi: 'मेरे पास अस्पताल खोजें', ta: 'என் அருகில் உள்ள மருத்துவமனைகளை கண்டறியவும்', od: 'ମୋ ନିକଟରେ ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ' },
  'quick.disease_outbreaks': { en: 'Check disease outbreaks in my area', hi: 'मेरे क्षेत्र में बीमारी का प्रकोप जांचें', ta: 'என் பகுதியில் நோய் பரவலை சரிபார்க்கவும்', od: 'ମୋ ଅଞ୍ଚଳରେ ରୋଗ ବିସ୍ତାର ଯାଞ୍ଚ କରନ୍ତୁ' },
  'quick.medical_summary': { en: 'My medical history summary', hi: 'मेरा चिकित्सा इतिहास सारांश', ta: 'என் மருத்துவ வரலாறு சுருக்கம்', od: 'ମୋର ଚିକିତ୍ସା ଇତିହାସ ସାରାଂଶ' },

  // Language Settings
  'language.title': { en: 'Language & Voice', hi: 'भाषा और आवाज़', ta: 'மொழி & குரல்', od: 'ଭାଷା ଏବଂ ସ୍ୱର' },
  'language.select': { en: 'Language', hi: 'भाषा', ta: 'மொழி', od: 'ଭାଷା' },
  'language.english': { en: 'English', hi: 'अंग्रेज़ी', ta: 'ஆங்கிலம்', od: 'ଇଂରାଜୀ' },
  'language.hindi': { en: 'Hindi', hi: 'हिंदी', ta: 'இந்து', od: 'ହିନ୍ଦୀ' },
  'language.tamil': { en: 'Tamil', hi: 'तमिल', ta: 'தமிழ்', od: 'ତାମିଲ' },

  // Emergency
  'emergency.call': { en: 'Call 108 - Medical Emergency', hi: '108 कॉल करें - चिकित्सा आपातकाल', ta: '108 அழைக்கவும் - மருத்துவ அவசரநிலை', od: '108 କୁ କଲ କରନ୍ତୁ - ଚିକିତ୍ସା ଜରୁରୀକାଳୀନ' },
  'emergency.numbers': { en: 'Emergency Contacts', hi: 'आपातकालीन संपर्क', ta: 'அவசர தொடர்புகள்', od: 'ଜରୁରୀକାଳୀନ ଯୋଗାଯୋଗ' },

  // Buttons & Status
  'button.clear': { en: 'Clear Chat', hi: 'चैट साफ़ करें', ta: 'அரட்டையை அழிக்கவும்', od: 'ଚାଟ ସଫା କରନ୍ତୁ' },
  'button.profile': { en: 'Profile', hi: 'प्रोफ़ाइल', ta: 'சுயவிவரம்', od: 'ପ୍ରୋଫାଇଲ' },
  'status.online': { en: 'Online & Personalized', hi: 'ऑनलाइन और व्यक्तिगत', ta: 'ஆன்லைன் & தனிப்பயன்', od: 'ଅନଲାଇନ ଏବଂ ବ୍ୟକ୍ତିଗତ' },

  // Scheduling (final, single source)
  'schedule.title': { en: 'Health Appointments', hi: 'स्वास्थ्य अपॉइंटमेंट', ta: 'உடல்நல சந்திப்புகள்', od: 'ସ୍ୱାସ୍ଥ୍ୟ ନିଯୁକ୍ତି' },
  'schedule.subtitle': {
    en: 'Book, manage, and track your medical appointments. Get reminders and connect with healthcare providers across Odisha.',
    hi: 'अपनी चिकित्सा नियुक्तियों को बुक, प्रबंधित और ट्रैक करें। अनुस्मारक प्राप्त करें और ओडिशा भर के स्वास्थ्य सेवा प्रदाताओं से जुड़ें।',
    ta: 'உங்கள் மருத்துவ சந்திப்புகளை பதிவு, மேலாண்மை செய்து கண்காணிக்கவும். நினைவூட்டல்களைப் பெறுங்கள் மற்றும் ஓடிஷா முழுவதும் சுகாதார வழங்குநர்களுடன் இணைக.',
    od: 'ଆପଣଙ୍କ ଚିକିତ୍ସା ନିଯୁକ୍ତିଗୁଡ଼ିକୁ ବୁକ୍, ପରିଚାଳନା ଏବଂ ଟ୍ରାକ୍ କରନ୍ତୁ। ସ୍ମାରକ ପାଆନ୍ତୁ ଏବଂ ଓଡ଼ିଶାର ସ୍ୱାସ୍ଥ୍ୟ ସେବା ପ୍ରଦାନକାରୀଙ୍କ ସହିତ ସଂଯୁକ୍ତ ହୁଅନ୍ତୁ।'
  },
  'schedule.upcoming': { en: 'Upcoming Appointments', hi: 'आगामी अपॉइंटमेंट', ta: 'வரவிருக்கும் சந்திப்புகள்', od: 'ଆଗାମୀ ନିଯୁକ୍ତି' },
  'schedule.book_new': { en: 'Book New Appointment', hi: 'नई अपॉइंटमेंट बुक करें', ta: 'புதிய சந்திப்பை பதிவு செய்யவும்', od: 'ନୂଆ ନିଯୁକ୍ତି ବୁକ କରନ୍ତୁ' },
  'schedule.confirmed': { en: 'Confirmed', hi: 'पुष्ट', ta: 'உறுதிப்படுத்தப்பட்டது', od: 'ନିଶ୍ଚିତ' },
  'schedule.telemedicine': { en: 'Telemedicine', hi: 'टेलीमेडिसिन', ta: 'தொலைமருத்துவம்', od: 'ଟେଲିମେଡିସିନ' },
  'schedule.with_reminders': { en: 'With Reminders', hi: 'अनुस्मारक के साथ', ta: 'நினைவூட்டல்களுடன்', od: 'ସ୍ମାରକ ସହିତ' },
  'schedule.calendar': { en: 'Calendar', hi: 'कैलेंडर', ta: 'நாட்காட்டி', od: 'କ୍ୟାଲେଣ୍ଡର' },
  'schedule.book_new_title': { en: 'Book New Appointment', hi: 'नई अपॉइंटमेंट बुक करें', ta: 'புதிய சந்திப்பை பதிவு செய்யவும்', od: 'ନୂଆ ନିଯୁକ୍ତି ବୁକ କରନ୍ତୁ' },
  'schedule.book_description': { en: 'Schedule your medical appointment with healthcare providers', hi: 'स्वास्थ्य सेवा प्रदाताओं के साथ अपनी चिकित्सा नियुक्ति निर्धारित करें', ta: 'சுகாதார வழங்குநர்களுடன் உங்கள் மருத்துவ சந்திப்பை திட்டமிடுங்கள்', od: 'ସ୍ୱାସ୍ଥ୍ୟ ସେବା ପ୍ରଦାନକାରୀଙ୍କ ସହିତ ଆପଣଙ୍କ ଚିକିତ୍ସା ନିଯୁକ୍ତି ନିର୍ଧାରଣ କରନ୍ତୁ' }
};

// Context setup
const SafeLanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
  isInitialized: false
});

export const SafeLanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('healthbot-language');
      if (saved && ['en', 'hi', 'ta', 'od'].includes(saved)) setLanguage(saved as SupportedLanguage);
    } catch {}
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try { localStorage.setItem('healthbot-language', language); } catch {}
    }
  }, [language, isInitialized]);

  const t = (key: string): string => {
    try {
      const tr = translations[key];
      if (!tr) return key;
      return tr[language] || tr.en || key;
    } catch {
      return key;
    }
  };

  useEffect(() => { setIsInitialized(true); }, []);

  const value: LanguageContextType = { language, setLanguage, t, isInitialized };
  return <SafeLanguageContext.Provider value={value}>{children}</SafeLanguageContext.Provider>;
};

// Safe hook
export const useSafeLanguage = (): LanguageContextType => {
  try {
    const ctx = useContext(SafeLanguageContext);
    if (!ctx) return { language: 'en', setLanguage: () => {}, t: (k) => k, isInitialized: false };
    return ctx;
  } catch {
    return { language: 'en', setLanguage: () => {}, t: (k) => k, isInitialized: false };
  }
};
