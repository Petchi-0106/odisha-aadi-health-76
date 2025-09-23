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

const translations: Translation = {
  // Navigation & Headers
  'nav.home': { en: 'Home', hi: 'होम', ta: 'வீடு', od: 'ଘର' },
  'nav.chat': { en: 'AI Chat', hi: 'AI चैट', ta: 'AI அரட்டை', od: 'AI ଚାଟ୍' },
  'nav.diseases': { en: 'Diseases', hi: 'रोग', ta: 'நோய்கள்', od: 'ରୋଗ' },
  'nav.vaccination': { en: 'Vaccination', hi: 'टीकाकरण', ta: 'தடுப்பூসি', od: 'ଟିକାକରଣ' },
  'nav.emergency': { en: 'Emergency', hi: 'आपातकाल', ta: 'அவசরநிலை', od: 'ଜରୁରୀକାଳୀନ' },

  // Hero Section
  'hero.title': {
    en: 'AI-Powered Health Assistant',
    hi: 'AI-संचालित स्वास्थ्य सहायक',
    ta: 'AI-இயக্কপ্পডুম् সুকাতার উতবিয়াল্র্',
    od: 'AI-ଚାଳିତ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ'
  },
  'hero.subtitle': {
    en: 'Get instant medical guidance, disease information, and vaccination reminders through our multilingual AI chatbot. Available 24/7 via SMS, WhatsApp, and web.',
    hi: 'हमारे बहुभाषी AI चैटबॉट के माध्यम से तुरंत चिकित्सा मार्गदर्शन, रोग की जानकारी और टीकाकरण अनुस्मारक प्राप्त करें। SMS, WhatsApp और वेब के माध्यम से 24/7 उपलब्ध।',
    ta: 'எங্গল् পল্মোঝি AI সাট্বোট্ মূলম् উডনডি মরুত্তুব বঝিকাট্টুতল্, নোয় তকবল् মররুম् তডুপ্পূসি নিনৈবূট্টল্গলैপ্ পেরুঙ্গল্। SMS, WhatsApp মররুম् ওয়েব মূলম্ 24/7 কিডैক্কুম্।',
    od: 'ଆମର ବହୁଭାଷୀ AI ଚ୍ୟାଟବଟ ମାଧ୍ୟମରେ ତତ୍କ୍ଷଣାତ ଚିକିତ୍ସା ମାର୍ଗଦର୍ଶନ, ରୋଗ ସୂଚନା ଏବଂ ଟିକାକରଣ ସ୍ମାରକ ପାଆନ୍ତୁ। SMS, WhatsApp ଏବଂ ୱେବ ମାଧ୍ୟମରେ 24/7 ଉପଲବ୍ଧ।'
  },

  // Chat Interface
  'chat.placeholder': {
    en: 'Ask about health, symptoms, or diseases...',
    hi: 'स्वास्थ्य, लक्षण या बीमारियों के बारे में पूछें...',
    ta: 'உगाल्নळ्, अरिकुरिगळ् अल्लतु नोयगळ् पऱरि केळउुंगळ्...',
    od: 'ସ୍ୱାସ୍ଥ୍ୟ, ଲକ୍ଷଣ କିମ୍ବା ରୋଗ ବିଷୟରେ ପଚାରନ୍ତୁ...'
  },
  'chat.title': {
    en: 'Personalized AI Health Assistant',
    hi: 'व्यक्तिगत AI स्वास्थ्य सहायक',
    ta: 'தனிப्पयनाक्कप्पट्ट AI உगाल्नळ् उतवियाळर्',
    od: 'ବ୍ୟକ୍ତିଗତ AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ'
  },
  'chat.status.online': {
    en: 'Online & Personalized',
    hi: 'ऑनलाइन और व्यक्तिगत',
    ta: 'ऑनलैन & தनিप्पयনाक्कप्पट्ट',
    od: 'ଅନଲାଇନ ଏବଂ ବ୍ୟକ୍ତିଗତ'
  },
  'chat.thinking': {
    en: 'Analyzing based on your health profile...',
    hi: 'आपकी स्वास्थ्य प्रोफ़ाइल के आधार पर विश्लेषण कर रहा है...',
    ta: 'உंगळ् उगाल्नळ् सुयविवरत्तिन् अडिप्पडैयिळ् पकुप्पायवु सेयगिरतु...',
    od: 'ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରୋଫାଇଲ ଆଧାରରେ ବିଶ୍ଲେଷଣ କରୁଛି...'
  },
  'chat.greeting': {
    en: 'Get health guidance tailored to your medical history, location, and preferences.',
    hi: 'अपने चिकित्सा इतिहास, स्थान और प्राथमिकताओं के अनुरूप स्वास्थ्य मार्गदर्शन प्राप्त करें।',
    ta: 'உंगळ् मरुत्तुव वरलारु, इडम् मऱऱुम् विरुप्पत्तेरवुक्कु एरप उगाल्نळ् वऴिकाट्टुतळैप् पेरुंगळ्।',
    od: 'ଆପଣଙ୍କ ଚିକିତ୍ସା ଇତିହାସ, ସ୍ଥାନ ଏବଂ ପସନ୍ଦ ଅନୁଯାୟୀ ସ୍ୱାସ୍ଥ୍ୟ ମାର୍ଗଦର୍ଶନ ପାଆନ୍ତୁ।'
  },

  // Profile & Personalization
  'profile.title': { en: 'Personal Health Profile', hi: 'व्यक्तिगत स्वास्थ्य प्रोफ़ाइल', ta: 'তনিপ্পট্ট উगাল্নল্ সুয়বিবরম্', od: 'ବ୍ୟକ୍ତିଗତ ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରୋଫାଇଲ' },
  'profile.basic_info': { en: 'Basic Information', hi: 'बुनियादी जानकारी', ta: 'অডিপ্পডৈ তকবল্', od: 'ମୌଳିକ ସୂଚନା' },
  'profile.medical_conditions': { en: 'Medical Conditions', hi: 'चिकित्सा स्थितियां', ta: 'মরুত্তুব নিলৈমৈগল্', od: 'ଚିକିତ୍ସା ଅବସ୍ଥା' },
  'profile.allergies': { en: 'Allergies', hi: 'एलर्जी', ta: 'অব্বামৈগল্', od: 'ଆଲର୍ଜି' },
  'profile.emergency_contact': { en: 'Emergency Contact', hi: 'आपातकालीन संपर্', ta: 'অবসর তোন্দর্ব', od: 'ଜରୁରୀକାଳୀନ ଯୋଗାଯୋଗ' },
  'profile.preferences': { en: 'Preferences', hi: 'प्राथमिकताएं', ta: 'বিরুপ্পত্তেরবুগল্', od: 'ପସନ୍ଦ' },

  // History Panel
  'history.chat_history': { en: 'Chat History', hi: 'चैट इतिहास', ta: 'সাট্ বরলারু', od: 'ଚାଟ ଇତିହାସ' },
  'history.new_chat': { en: 'New Chat', hi: 'नई चैट', ta: 'পুতিয় সাট্', od: 'ନୂଆ ଚାଟ' },
  'history.no_history': { en: 'No chat history yet', hi: 'अभी तक कोई चैट इतिहास नहीं', ta: 'ইন্নুম্ সাট্ বরলারু ইল্লৈ', od: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଚାଟ ଇତିହାସ ନାହିଁ' },
  'history.start_new': { en: 'Start New Chat', hi: 'नई चैट शুरू करें', ta: 'পুতিয় সাট্টৈৎ তোডঙ্গু', od: 'ନୂଆ ଚାଟ ଆରମ୍ভ କରନ୍ତୁ' },

  // Quick Questions
  'quick.questions': { en: 'Quick Questions', hi: 'त्वরित प्रश्न', ta: 'বিরৈবান কেল্বিগল্', od: 'ଶୀଘ୍ର ପ୍ରଶ୍ନ' },
  'quick.vaccination_requirements': {
    en: 'What are my vaccination requirements?',
    hi: 'मेरी टीकाकरण आवश्यकताएं क्या हैं?',
    ta: 'এনক্কু তডুপ্পূসি তেবৈগল্ এন্ন?',
    od: 'ମୋର ଟିକାକରଣ ଆବଶ୍ୟକତା କଣ?'
  },
  'quick.find_hospitals': {
    en: 'Find hospitals near me',
    hi: 'मेरे पास अस্पताल खोजें',
    ta: 'এন্ অরুগিল্ উল্ল মরুত্তুবমনৈগলৈক্ কান্ডররিযবুম্',
    od: 'ମୋ ନିକଟରେ ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ'
  },
  'quick.disease_outbreaks': {
    en: 'Check disease outbreaks in my area',
    hi: 'मेरे क্षেত্र में बीमारी का प্রকোप जांचें',
    ta: 'এন্ পকুতিয়িল্ নোয় বেডিপ্পুগলৈস্ সরিপার্ক্কবুম্',
    od: 'ମୋ ଅଞ୍ଚଳରେ ରୋଗ ବିସ୍ତାର ଯାଞ୍চ କରନ୍ତୁ'
  },
  'quick.medical_summary': {
    en: 'My medical history summary',
    hi: 'मेरा चিकित্सा इतिহास सারांश',
    ta: 'এনতু মরুত্তুব বরলারু সুরুক্কম্',
    od: 'ମୋର ଚିକିତ୍ସା ଇତିହାସ ସାରାଂଶ'
  },

  // Language Settings
  'language.title': { en: 'Language & Voice', hi: 'भाषा और आवाज़', ta: 'मोऴि मऱऱुम् कुरळ्', od: 'ଭାଷା ଏବଂ ସ୍ୱର' },
  'language.select': { en: 'Language', hi: 'भाषा', ta: 'मोऴि', od: 'ଭାଷା' },
  'language.english': { en: 'English', hi: 'अंग्रेज़ी', ta: 'आंगिलम्', od: 'ଇଂରାଜୀ' },
  'language.hindi': { en: 'Hindi', hi: 'हिंदी', ta: 'इन्दि', od: 'ହିନ୍ଦୀ' },
  'language.tamil': { en: 'Tamil', hi: 'तमिल', ta: 'तमिऴ्', od: 'ତାମିଲ' },

  // Voice Commands
  'voice.listening': { en: 'Listening...', hi: 'सुन रहा है...', ta: 'কেট্কিরতু...', od: 'ଶୁଣୁଛି...' },
  'voice.speak': { en: 'Tap to speak', hi: 'बोलने के लिए टैप करें', ta: 'পেসুবতর্ক্কু তাট্টবুম্', od: 'କହିବା ପାଇଁ ଟ୍ୟାପ କରନ୍ତୁ' },
  'voice.stop': { en: 'Stop listening', hi: 'सुनना बंद करें', ta: 'কেট্পতৈ নিরুত্তবুম্', od: 'ଶୁଣିବା ବନ୍ଦ କରନ୍ତୁ' },
  'voice.auto_speak': { en: 'Auto-speak responses', hi: 'जवाब को स्वচालित रूप से बोलें', ta: 'পতিল্গলৈ তানাগ পেসু', od: 'ଉତ୍ତର ସ୍ୱଚାଳିତ ଭାବେ କୁହନ୍ତୁ' },
  'voice.commands': { en: 'Enable voice commands', hi: 'वॉइस कमांड सक্षम करें', ta: 'কুরল্ কাট্টলৈগলৈ ইয়ক্কু', od: 'ସ୍ୱର ନିର୍ଦ୍ଦେଶ ସକ୍ଷମ କରନ୍ତୁ' },

  // Emergency
  'emergency.call': {
    en: 'Call 108 - Medical Emergency',
    hi: '108 कॉल करें - चिकित्सा आपातकाल',
    ta: '108 ई अऴैक्कवुम् - मरुत्तुव अवसरनिळै',
    od: '108 କୁ କଲ କରନ୍ତୁ - ଚିକିତ୍ସା ଜରୁରୀକାଳୀନ'
  },
  'emergency.numbers': {
    en: 'Emergency Contacts',
    hi: 'आपातকालीन संपর्क',
    ta: 'अवसर तोंदर्वुगळ्',
    od: 'ଜରୁରୀକାଳୀନ ଯୋଗାଯୋଗ'
  },
  'emergency.medical': { en: 'Medical Emergency:', hi: 'चिकित্सा आपातকाल:', ta: 'মরুত্তুব অবসরনিলৈ:', od: 'ଚିକିତ୍ସା ଜରୁରୀକାଳୀନ:' },
  'emergency.ambulance': { en: 'Ambulance:', hi: 'एম্বুलেंस:', ta: 'আম্बুলান্স:', od: 'ଆମ୍ବୁଲାନ୍ସ:' },
  'emergency.personal': { en: 'Personal Emergency Contact:', hi: 'व्यক्तिगत आपातকालीन संपর্:', ta: 'তনিপ্পট্ট অবসর তোন্দর্ব:', od: 'ବ୍ୟକ୍ତିଗତ ଜରୁରୀକାଳୀନ ଯୋଗାଯୋଗ:' },

  // Buttons & Actions
  'button.send': { en: 'Send', hi: 'भेजें', ta: 'অনুপ্পু', od: 'ପଠାନ୍ତୁ' },
  'button.clear': { en: 'Clear Chat', hi: 'चैट साफ़ करें', ta: 'সাট্টৈ অঝিক্কবুম্', od: 'ଚାଟ ସଫା କରନ୍তୁ' },
  'button.profile': { en: 'Profile', hi: 'प्रोफ़ाइल', ta: 'সুয়বিবরম্', od: 'ପ୍ରୋଫାଇଲ' },
  'button.save': { en: 'Save', hi: 'सेव करें', ta: 'সেমি', od: 'ସେଭ କରନ୍ତୁ' },
  'button.cancel': { en: 'Cancel', hi: 'रद्द करें', ta: 'রত্তু সেয়', od: 'ବାତିଲ କରନ୍ତୁ' },
  'button.add': { en: 'Add', hi: 'जोड़ें', ta: 'সের্', od: 'ଯୋଗ କରନ୍ତୁ' },

  // Notifications & Messages
  'notification.health_reminder': { en: 'Health Reminder', hi: 'स्वास্থ্য अनुস्मारक', ta: 'উগাল্নল্ নিনৈবূট্টল্', od: 'ସ୍ୱାସ୍ଥ୍ୟ ସ୍ମାରକ' },
  'notification.voice_disabled': { en: 'Voice Disabled', hi: 'आवाज़ अक्षम', ta: 'কুরল্ মুডক্কপ্পট্ট', od: 'ସ୍ୱର ଅକ୍ଷମ' },
  'notification.enable_voice': { en: 'Please enable voice commands in your profile settings.', hi: 'कृपया अপनी प्रोफ़ाइल सेटिंग्स में वॉइস कमांड सক্षम करें।', ta: 'উঙ্গল্ সুয়বিবর অমৈপ্পুগলিল্ কুরল্ কাট্টলৈগলৈ ইয়ক্কবুম্।', od: 'ଦୟାକରି ଆপଣଙ୍କ ପ୍ରୋଫାଇଲ ସେଟିଂସରେ ସ୍ୱର ନିର୍ଦ୍ଦେଶ ସକ୍ଷମ କରନ୍ତୁ।' },

  // Status Messages
  'status.online': { en: 'Online & Personalized', hi: 'ऑनलाइन और व्यक्तिगत', ta: 'অনলৈন & তনিপ্পয়নাক্কপ্पট্ট', od: 'ଅନଲାଇନ ଏବଂ ବ୍ୟକ୍ତିଗତ' },
  'status.active': { en: 'Active', hi: 'सक্रিয়', ta: 'সেয়লিল্ উল্ল', od: 'ସକ୍ରିୟ' },
  'status.loading': { en: 'Loading your personalized AI Health Assistant...', hi: 'आपका व्यक्तिगত AI स्वास্থ্য सहायক लोड हो रहा है...', ta: 'উঙ্গল् তনিপ্পয়নাক্কপ্পট্ট AI উগাল্নল্ উতবিয়াল্র্ লোড সেয়য়প্পডুগিরতু...', od: 'ଆପଣଙ୍କ ବ୍ୟକ୍ତିଗତ AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ ଲୋଡ ହେଉଛି...' },

  // Form Fields
  'form.name': { en: 'Name', hi: 'नाम', ta: 'পেয়র্', od: 'ନାମ' },
  'form.age': { en: 'Age', hi: 'उम्र', ta: 'বয়সু', od: 'ବୟସ' },
  'form.gender': { en: 'Gender', hi: 'लिंग', ta: 'পালিনম্', od: 'ଲିଙ୍ଗ' },
  'form.location': { en: 'Location', hi: 'स्थান', ta: 'ইডম্', od: 'ସ୍ଥାନ' },
  'form.phone': { en: 'Phone Number', hi: 'फ़ोन नंबर', ta: 'তোলৈপেসি এন্', od: 'ଫୋନ ନମ୍ବର' },
  'form.relation': { en: 'Relationship', hi: 'रिश्ता', ta: 'উরবু', od: 'ସମ୍ପର୍କ' },

  // Scheduling
  'schedule.title': { en: 'Health Appointments', hi: 'स्वास্থ্য अपॉइंटमेंट', ta: 'উগাল্নল্ সন্ধিপ্পুগল্', od: 'ସ୍ୱাସ୍ଥ୍ୟ ନିଯୁକ୍ତି' },
  'schedule.upcoming': { en: 'Upcoming Appointments', hi: 'आगামी अपॉइंटमेंट', ta: 'বরবিরুক্কুম্ সন্ধিপ্পুগল্', od: 'ଆଗାମୀ ନିଯୁକ୍ତି' },
  'schedule.book_new': { en: 'Book New Appointment', hi: 'नई अपॉइंटमेंট बुक करें', ta: 'পুতিয় সন্ধিপ্পৈ পতিবু সেয়যবুম্', od: 'ନୂଆ ନିଯୁକ୍ତି ବୁକ କରନ୍ତୁ' },

  // Medical History
  'history.title': { en: 'Medical History', hi: 'चिकित্সा इतिहास', ta: 'মরুত্তুব বরলারু', od: 'ଚିକିତ୍ସା ଇତିହାସ' },
  'history.add_record': { en: 'Add Record', hi: 'रिकॉর্ड जोड़ें', ta: 'পতিবৈ সের্ক্কবুম্', od: 'ରେକର୍ଡ ଯୋଗ କରନ୍ତୁ' },

  // Vaccination
  'vaccine.reminders': { en: 'Vaccination Reminders', hi: 'टीकाकरण रिमाইंडর', ta: 'তডুপ্পূসি নিনৈবূট্টল্গল্', od: 'ଟିକାକରଣ ସ୍ମାରକ' },
  'vaccine.schedule': { en: 'Vaccination Schedule', hi: 'टीकाकরण अनुसूची', ta: 'তডুপ্পূসি অট্টবনৈ', od: 'ଟିକାକରଣ ସୂଚୀ' },

  // Diseases
  'disease.info': { en: 'Disease Information', hi: 'रोग की जानकारी', ta: 'নোয় তকবল্', od: 'ରୋଗ ସୂଚନା' },
  'disease.symptoms': { en: 'Symptoms', hi: 'लक्षण', ta: 'অরিকুরিগল্', od: 'ଲକ୍ଷଣ' },
  'disease.prevention': { en: 'Prevention', hi: 'रोकथाम', ta: 'তडুপ্পু', od: 'ପ୍ରତିରୋଧ' },

  // Hospital Finder
  'hospital.finder': { en: 'Find Nearby Hospitals', hi: 'नजदीकी अस্पताল खोजें', ta: 'অরুগিল্ উল্ল মরুত্তুবমনৈগলৈক্ কান্ডররিযবুম্', od: 'ନିକଟବର୍ତ୍ତୀ ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ' },
  'hospital.search': { en: 'Hospital Search', hi: 'अस্পताल खोज', ta: 'মরুত্তুবমনৈ তেডল্', od: 'ଡାକ୍ତରଖାନା ଖୋଜ' },
  'hospital.emergency_only': { en: 'Emergency services only', hi: 'केवल आपातকालीन सेवाएं', ta: 'অবসর সেবৈগল্ মাট্টুম্', od: 'କେବଳ ଜରୁରୀକାଳୀନ ସେବା' },
  'hospital.search_hospitals': { en: 'Search Hospitals', hi: 'अস্पताल खोजें', ta: 'মরুত্তুবমনৈগলৈত্ তেডুঙ্গল্', od: 'ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ' },
  'hospital.searching': { en: 'Searching...', hi: 'खोज रहे हैं...', ta: 'তেডি বরুগিরোম্...', od: 'ଖୋଜୁଛି...' },
  'hospital.results': { en: 'Search Results', hi: 'खोज परिणाम', ta: 'তেডল् পরিনাম্', od: 'ଖୋଜ ଫଳାଫଳ' },
  'hospital.found': { en: 'hospitals found', hi: 'अस্পताल मिले', ta: 'মরুত্তুবমনৈগল্ কান্ডেত্তপ্পাট্টন', od: 'ଡାକ୍ତରଖାନା ମିଳିଲା' },
  'hospital.specialties': { en: 'Specialties:', hi: 'विशেषताएं:', ta: 'বিশেষত্বঙ্গল্:', od: 'ବିଶେଷତା:' },
  'hospital.beds_available': { en: 'beds available', hi: 'बेड उपलब्ध', ta: 'পদুক্কৈগল্ উপলব্ধ', od: 'ଶଯ୍ୟା ଉପଲବ୍ଧ' },
  'hospital.call': { en: 'Call', hi: 'कॉल करें', ta: 'कল् সেয়যবুম্', od: 'କଲ କରନ୍ତୁ' },
  'hospital.emergency': { en: 'Emergency', hi: 'आपातकाल', ta: 'অবসরনিলৈ', od: 'ଜରୁରୀକାଳୀন' },
  'hospital.directions': { en: 'Directions', hi: 'दिशा-निर्देश', ta: 'দিশৈগল্', od: 'ଦିଗଦର୍ଶନ' },
  'hospital.no_hospitals': { en: 'No hospitals found', hi: 'कोई अस্পताল नहीं मिला', ta: 'এতুম্ মরুত্তুবমনৈয়ুম্ কান্ডাকাত্তিল্লৈ', od: 'କୌଣସି ଡାକ୍ତରଖାନା ମିଳିଲା ନାହିଁ' },

  // Appointment Scheduler  
  'appointments.title': { en: 'Health Appointments', hi: 'स्वास্থ্য अपॉइंटमेंट', ta: 'উগাল্নল্ সন্ধিপ্পুगল্', od: 'ସ୍ୱାস୍ଥ୍ୟ ନିଯୁକ୍ତି' },
  'appointments.upcoming': { en: 'Upcoming Appointments', hi: 'आगामी अपॉइंটमेंट', ta: 'বরবিরুক্কুম্ সন্ধিপ্পুগল্', od: 'ଆଗାମୀ ନିଯୁକ୍ତି' },
  'appointments.past': { en: 'Past Appointments', hi: 'पिछली अपॉइंटमेंট', ta: 'কাডন্ত সন্ধিপ্পুগল্', od: 'ଅତୀତ ନିଯୁକ୍ତି' },
  'appointments.book_new': { en: 'Book New Appointment', hi: 'नई अपॉइंटमेंट बুक करें', ta: 'পুতিয় সন্ধিপ্পৈ পতিবু সেয়যবুম্', od: 'ନୂଆ ନିଯୁକ୍ତି ବୁକ କରନ୍ତୁ' },
  'appointments.confirmed': { en: 'Confirmed', hi: 'पुष्ट', ta: 'উরুতিপ্পডুত্তপ্পট্ট', od: 'ନିଶ୍ଚିତ' },
  'appointments.telemedicine': { en: 'Telemedicine', hi: 'टेलीमेडिसिन', ta: 'তেলিমেডিসিন্', od: 'ଟେଲିମେଡିସିନ' },
  'appointments.with_reminders': { en: 'With Reminders', hi: 'रिमाइंडर के साथ', ta: 'নিনৈবূট্টল্গলোডু', od: 'ସ୍ମାରକ ସହିତ' },

  // Vaccination Reminders
  'reminders.vaccination': { en: 'Vaccination Reminders', hi: 'टीकाकरण रिमाइंडर', ta: 'তডুপ্পূসি নিনৈবূট্টল্গল্', od: 'ଟିକାକରଣ ସ୍ମାରକ' },
  'reminders.upcoming': { en: 'Upcoming', hi: 'आगामी', ta: 'বরবিরুক্কুম্', od: 'ଆଗାମୀ' },
  'reminders.overdue': { en: 'Overdue', hi: 'अतिदेय', ta: 'কালাবধি কাডিন্ত', od: 'ସମୟ ଅତିକ୍ରମ' },
  'reminders.completed': { en: 'Completed', hi: 'पूर्ण', ta: 'মুডিন্ত', od: 'ସମ୍ପୂର୍ଣ୍ଣ' },
  'reminders.high_priority': { en: 'High Priority', hi: 'उच্চ प্राथমिকता', ta: 'উয়র্ন্ত প্রাতমিকতৈ', od: 'ଉଚ୍ଚ ପ୍ରାଥମିକତା' },
  'reminders.mark_completed': { en: 'Mark Completed', hi: 'पूर্ণ के रूप में चिह्नित करें', ta: 'মুডিন্তু এন্রু অঙ্কিডবুম্', od: 'ସମ୍ପୂର୍ଣ୍ଣ ବୋଲି ଚିହ୍ନିତ କରନ୍ତୁ' },
  'reminders.find_centers': { en: 'Find Centers', hi: 'केंद্र खोजें', ta: 'কেন্দ্রঙ্গলৈ কান্ডররিযবুম্', od: 'କେନ୍ଦ୍ର ଖୋଜନ୍ତୁ' }
  ,

  // Scheduling (overrides and additions)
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
      if (savedLanguage && ['en', 'hi', 'ta', 'od'].includes(savedLanguage)) {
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