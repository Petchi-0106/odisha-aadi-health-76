import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, User, MessageCircle, Languages, Phone, Loader2, RotateCcw, Mic, MicOff, Volume2, VolumeX, Settings, History, AlertTriangle, Globe, Sparkles } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useAIChat } from "@/hooks/useAIChat";
import { useUserPreferences } from "@/hooks/useUserPreferences";
import { useSafeVoiceRecognition } from "@/hooks/useSafeVoiceRecognition";
import { useSafeTextToSpeech } from "@/hooks/useSafeTextToSpeech";
import { useSafeLanguage } from "@/contexts/SafeLanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { UserProfileModal } from "./UserProfileModal";
import { ChatHistoryPanel } from "./ChatHistoryPanel";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MedicalInfoPanel } from "./MedicalInfoPanel";
import chatbotIcon from "@/assets/chatbot-icon.png";
import { useToast } from "@/hooks/use-toast";

const PersonalizedAIHealthChat = () => {
  const [message, setMessage] = useState("");
  const { language, setLanguage, t, isInitialized } = useSafeLanguage();
  const { toast } = useToast();
  
  const {
    userProfile,
    chatSessions,
    currentSessionId,
    createNewChatSession,
    updateChatSession,
    getCurrentSession,
    getUserContext,
    isLoading: preferencesLoading,
    updateProfile
  } = useUserPreferences();

  const {
    messages,
    sendMessage,
    clearChat,
    setMessagesFromSession,
    isLoading
  } = useAIChat(
    getUserContext(),
    updateChatSession,
    currentSessionId
  );

  const { 
    isListening, 
    transcript, 
    error: voiceError, 
    startListening, 
    stopListening, 
    clearTranscript,
    isSupported: voiceSupported,
    confidence 
  } = useSafeVoiceRecognition();
  
  const { 
    speak, 
    stop: stopSpeaking, 
    isSpeaking, 
    isSupported: ttsSupported 
  } = useSafeTextToSpeech();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showMedicalInfo, setShowMedicalInfo] = useState(false);

  const quickQuestions = [
    t('quick.vaccination_requirements'),
    t('quick.find_hospitals'),
    t('quick.disease_outbreaks'),
    t('quick.medical_summary')
  ];

  const languages = [
    { code: 'en' as const, name: 'English', native: 'English', flag: '🇬🇧' },
    { code: 'hi' as const, name: 'Hindi', native: 'हिंदी', flag: '🇮🇳' },
    { code: 'ta' as const, name: 'Tamil', native: 'தমিল', flag: '🇮🇳' },
    { code: 'od' as const, name: 'Odia', native: 'ଓଡ଼ିଆ', flag: '🇮🇳' }
  ];

  // Initialize chat session on component mount
  useEffect(() => {
    if (!preferencesLoading && !currentSessionId && isInitialized) {
      createNewChatSession(`Chat with ${userProfile.name}`);
    }
  }, [preferencesLoading, currentSessionId, isInitialized, userProfile.name]);

  // Keep profile preference in sync with current UI language
  useEffect(() => {
    if (userProfile.preferredLanguage !== language) {
      updateProfile({ preferredLanguage: language });
    }
  }, [language, userProfile.preferredLanguage, updateProfile]);

  // Load messages from current session
  useEffect(() => {
    const currentSession = getCurrentSession();
    if (currentSession && currentSession.messages.length !== messages.length) {
      setMessagesFromSession(currentSession.messages);
    }
  }, [currentSessionId, getCurrentSession, setMessagesFromSession]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (isInitialized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isInitialized]);

  // Handle voice transcript
  useEffect(() => {
    if (isInitialized && transcript && !isListening) {
      setMessage(transcript);
      clearTranscript();
    }
  }, [transcript, isListening, clearTranscript, isInitialized]);

  // Auto-speak responses if enabled
  useEffect(() => {
    if (isInitialized && userProfile.preferences.autoSpeak && messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.type === 'bot' && !isSpeaking) {
        speak(lastMessage.content);
      }
    }
  }, [messages, userProfile.preferences.autoSpeak, speak, isSpeaking, isInitialized]);

  // Show health alerts based on user profile
  useEffect(() => {
    if (userProfile.medicalConditions.length > 0 && userProfile.preferences.notificationsEnabled) {
      // Show personalized health reminders
      if (Math.random() > 0.8) { // 20% chance to show reminder
        toast({
          title: "Health Reminder",
          description: `Don't forget to monitor your ${userProfile.medicalConditions[0]} condition. Consider scheduling a check-up.`,
          duration: 5000,
        });
      }
    }
  }, [userProfile.medicalConditions, userProfile.preferences.notificationsEnabled, toast]);

  // Show loading state until context is initialized
  if (!isInitialized || preferencesLoading) {
    return (
      <section id="ai-chatbot" className="py-20 bg-gradient-to-br from-health-primary/5 via-health-secondary/5 to-health-accent/5">
        <div className="container mx-auto px-4 flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-health-primary" />
            <p className="text-muted-foreground">Loading your personalized AI Health Assistant...</p>
          </div>
        </div>
      </section>
    );
  }

  const handleSend = async () => {
    if (message.trim()) {
      await sendMessage(message, language, userProfile.id, userProfile.location);
      setMessage("");
    }
  };

  const handleQuickQuestion = async (question: string) => {
    setMessage(question);
    await sendMessage(question, language, userProfile.id, userProfile.location);
    setMessage("");
  };

  const handleVoiceToggle = () => {
    if (!voiceSupported) {
      toast({
        title: "Voice Not Supported",
        description: "Voice recognition is not supported in your browser. Please use a modern browser like Chrome or Edge.",
        variant: "destructive",
      });
      return;
    }

    if (!userProfile.preferences.voiceEnabled) {
      toast({
        title: "Voice Disabled",
        description: "Please enable voice commands in your profile settings.",
        variant: "destructive",
      });
      return;
    }

    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const getLanguageDetails = (code: string) => {
    const lang = languages.find(l => l.code === code);
    return lang || languages[0];
  };

  const getPersonalizedGreeting = () => {
    const timeOfDay = new Date().getHours();
    let greeting = "Hello";
    if (timeOfDay < 12) greeting = "Good morning";
    else if (timeOfDay < 17) greeting = "Good afternoon";
    else greeting = "Good evening";

    return `${greeting}, ${userProfile.name}! I'm your personalized HealthBot assistant.`;
  };

  return (
    <section id="ai-chatbot" className="py-20 bg-gradient-to-br from-health-primary/5 via-health-secondary/5 to-health-accent/5">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-8 h-8 text-health-primary animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-health-primary to-health-secondary bg-clip-text text-transparent">
              {t('chat.title')}
            </h2>
            <Sparkles className="w-8 h-8 text-health-secondary animate-pulse" />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
            {getPersonalizedGreeting()} {t('chat.greeting')}
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Badge variant="outline" className="flex items-center space-x-1">
              <Globe className="w-3 h-3" />
              <span>{languages.length} Languages</span>
            </Badge>
            <Badge variant="outline" className="flex items-center space-x-1">
              <Bot className="w-3 h-3" />
              <span>AI Powered</span>
            </Badge>
            <Badge variant="outline" className="flex items-center space-x-1">
              <User className="w-3 h-3" />
              <span>Personalized</span>
            </Badge>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-8">
          {/* Main Chat Interface */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <Card className="h-[700px] flex flex-col shadow-2xl border-health-primary/20 bg-gradient-to-br from-card/50 to-card backdrop-blur-sm">
              <CardHeader className="border-b bg-gradient-to-r from-health-primary to-health-secondary text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <motion.img 
                      src={chatbotIcon} 
                      alt="HealthBot" 
                      className="w-12 h-12 rounded-full bg-white p-1"
                      animate={{ rotate: isLoading ? 360 : 0 }}
                      transition={{ duration: 2, repeat: isLoading ? Infinity : 0, ease: "linear" }}
                    />
                    <div>
                      <CardTitle className="text-white text-xl">HealthBot for {userProfile.name}</CardTitle>
                      <p className="text-sm text-white/80">
                        {isLoading ? 'Analyzing your query...' : 'Online & Personalized'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/20">
                      <Languages className="w-3 h-3 mr-1" />
                      {getLanguageDetails(language).flag} {getLanguageDetails(language).native}
                    </Badge>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setShowMedicalInfo(true)}
                      className="text-white hover:bg-white/20" 
                      title="View Complete Health Information"
                    >
                      <User className="w-4 h-4" />
                    </Button>
                    <UserProfileModal>
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/20" title={t('button.profile')}>
                        <Settings className="w-4 h-4" />
                      </Button>
                    </UserProfileModal>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setShowSidebar(!showSidebar)}
                      className="text-white hover:bg-white/20 lg:hidden"
                      title={t('history.chat_history')}
                    >
                      <History className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={clearChat} 
                      className="text-white hover:bg-white/20"
                      title={t('button.clear')}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1 p-0 overflow-hidden">
                <div className="h-full flex flex-col">
                  {/* User Health Summary */}
                  {(userProfile.medicalConditions.length > 0 || userProfile.allergies.length > 0) && (
                    <div className="p-4 bg-health-primary/5 border-b">
                        <div className="flex items-start space-x-2">
                          <AlertTriangle className="w-4 h-4 text-health-warning mt-1 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-health-primary mb-1">
                              {language === 'en' && 'Health Profile Active'}
                              {language === 'hi' && 'स्वास्थ्य प्रोफ़ाइल सक्रिय'}
                              {language === 'ta' && 'உடல்நல சுயவிவரம் செயல்படுகிறது'}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {userProfile.medicalConditions.map((condition, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">{condition}</Badge>
                              ))}
                              {userProfile.allergies.map((allergy, i) => (
                                <Badge key={i} variant="destructive" className="text-xs">{allergy}</Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                    </div>
                  )}

                  {/* Messages */}
                  <div className="flex-1 p-6 overflow-y-auto space-y-6">
                    <AnimatePresence>
                      {messages.map((msg, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, y: 20, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -20, scale: 0.9 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[85%] rounded-2xl p-4 ${
                            msg.type === 'user' 
                              ? 'bg-gradient-to-br from-health-primary to-health-secondary text-white shadow-lg' 
                              : 'bg-gradient-to-br from-muted/50 to-muted/30 text-foreground border border-health-primary/20 shadow-md backdrop-blur-sm'
                          }`}>
                            <div className="flex items-start space-x-3">
                              {msg.type === 'bot' && (
                                <motion.div
                                  animate={{ scale: [1, 1.1, 1] }}
                                  transition={{ duration: 2, repeat: Infinity }}
                                >
                                  <Bot className="w-5 h-5 mt-1 text-health-primary flex-shrink-0" />
                                </motion.div>
                              )}
                              <div className="flex-1">
                                <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                                <div className="flex items-center justify-between mt-3">
                                  <p className={`text-xs ${
                                    msg.type === 'user' ? 'text-white/70' : 'text-muted-foreground'
                                  }`}>
                                    {msg.time}
                                  </p>
                                  {msg.type === 'bot' && ttsSupported && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => speak(msg.content)}
                                      className="h-6 px-2 text-muted-foreground"
                                    >
                                      <Volume2 className="w-3 h-3" />
                                    </Button>
                                  )}
                                </div>
                              </div>
                              {msg.type === 'user' && <User className="w-5 h-5 mt-1 flex-shrink-0" />}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    
                    {isLoading && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                      >
                        <div className="bg-muted/50 rounded-2xl p-4 border border-health-primary/20">
                          <div className="flex items-center space-x-3">
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            >
                              <Loader2 className="w-5 h-5 text-health-primary" />
                            </motion.div>
                            <p className="text-sm text-muted-foreground">{t('chat.thinking')}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Voice Recognition Status */}
                  <AnimatePresence>
                    {isListening && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="px-6 py-2 bg-health-primary/10 border-t border-health-primary/20"
                      >
                        <div className="flex items-center space-x-3">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="w-3 h-3 bg-health-primary rounded-full"
                          />
                          <span className="text-sm text-health-primary font-medium">
                            {t('voice.listening')}
                          </span>
                          {confidence > 0 && (
                            <span className="text-xs text-muted-foreground">
                              Confidence: {Math.round(confidence * 100)}%
                            </span>
                          )}
                        </div>
                        {transcript && (
                          <p className="text-sm text-muted-foreground mt-1 italic">
                            "{transcript}"
                          </p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Input Area */}
                  <div className="border-t p-6 bg-gradient-to-r from-muted/30 to-muted/10 backdrop-blur-sm">
                    <div className="flex space-x-3">
                      <Input
                        placeholder={
                          language === 'en' ? `Ask about your health, ${userProfile.name}...` :
                          language === 'hi' ? `अपने स्वास्थ्य के बारे में पूछें, ${userProfile.name}...` :
                          language === 'ta' ? `உங்கள் உடல்நலம் பற்றி கேளுங்கள், ${userProfile.name}...` :
                          `ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ବିଷୟରେ ପଚାରନ୍ତୁ, ${userProfile.name}...`
                        }
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                        className="flex-1 bg-background/50 backdrop-blur-sm border-health-primary/20 focus:border-health-primary"
                        disabled={isLoading}
                      />
                      
                      {voiceSupported && (
                        <Button
                          variant={isListening ? "destructive" : "outline"}
                          size="icon"
                          onClick={handleVoiceToggle}
                          disabled={isLoading}
                          className={`${isListening ? 'animate-voice-pulse' : ''}`}
                          title={isListening ? t('voice.stop') : t('voice.speak')}
                        >
                          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                        </Button>
                      )}
                      
                      <Button 
                        onClick={handleSend} 
                        variant="health" 
                        size="icon"
                        disabled={isLoading || (!message.trim() && !transcript)}
                        className="shadow-lg hover:shadow-xl transition-shadow"
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Side Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`space-y-6 ${showSidebar ? 'block' : 'hidden lg:block'}`}
          >
            {/* Chat History */}
            <ChatHistoryPanel />

            {/* Language Switcher */}
            <LanguageSwitcher variant="expanded" />

            {/* Quick Questions */}
            <Card className="hover:shadow-lg transition-shadow border-health-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <MessageCircle className="w-5 h-5 text-health-primary" />
                  <span>{t('quick.questions')}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    onClick={() => handleQuickQuestion(question)}
                    className="w-full text-left justify-start h-auto py-3 px-4 hover:border-health-primary hover:bg-health-primary/5"
                    disabled={isLoading}
                  >
                    <span className="text-sm leading-relaxed">{question}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card className="border-health-emergency/30 bg-gradient-to-br from-health-emergency/5 to-health-emergency/10">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-lg text-health-emergency">
                  <Phone className="w-5 h-5" />
                  <span>{t('emergency.numbers')}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span>{t('emergency.medical')}</span>
                    <Button variant="emergency" size="sm" className="font-mono">108</Button>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>{t('emergency.ambulance')}</span>
                    <Button variant="emergency" size="sm" className="font-mono">108</Button>
                  </div>
                  {userProfile.emergencyContact && (
                    <div className="pt-2 border-t border-health-emergency/20">
                      <p className="font-medium text-health-emergency">{t('emergency.personal')}</p>
                      <p className="text-xs">{userProfile.emergencyContact.name} ({userProfile.emergencyContact.relation})</p>
                      <Button variant="outline" size="sm" className="mt-1 w-full">
                        {userProfile.emergencyContact.phone}
                      </Button>
                    </div>
                   )}
                 </div>
               </CardContent>
             </Card>
           </motion.div>
         </div>
         
         <MedicalInfoPanel 
           isOpen={showMedicalInfo}
           onClose={() => setShowMedicalInfo(false)}
         />
       </div>
     </section>
   );
 };

export default PersonalizedAIHealthChat;