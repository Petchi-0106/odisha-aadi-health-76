import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bot, Send, User, MessageCircle, Languages, Phone, Loader2, RotateCcw, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useAIChat } from "@/hooks/useAIChat";
import { useSafeVoiceRecognition } from "@/hooks/useSafeVoiceRecognition";
import { useSafeTextToSpeech } from "@/hooks/useSafeTextToSpeech";
import { useSafeLanguage } from "@/contexts/SafeLanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import chatbotIcon from "@/assets/chatbot-icon.png";

const SafeModernAIHealthChat = () => {
  const [message, setMessage] = useState("");
  const [userLocation, setUserLocation] = useState("");
  const { language, setLanguage, t, isInitialized } = useSafeLanguage();
  const { messages, sendMessage, clearChat, isLoading } = useAIChat();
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
  const [autoSpeak, setAutoSpeak] = useState(false);

  const quickQuestions = {
    en: [
      "What are COVID-19 symptoms?",
      "Vaccination schedule for children",
      "Malaria prevention tips",
      "Nearest hospital in Bhubaneswar"
    ],
    hi: [
      "कोविड-19 के लक्षण क्या हैं?",
      "बच्चों के लिए टीकाकरण की अनुसूची",
      "मलेरिया से बचाव के तरीके",
      "भुवनेश्वर में निकटतम अस्पताल"
    ],
    or: [
      "କୋଭିଡ-୧୯ର ଲକ୍ଷଣ କ'ଣ?",
      "ଶିଶୁମାନଙ୍କ ପାଇଁ ଟିକାକରଣ ସୂଚୀ",
      "ମ୍ୟାଲେରିଆରୁ ରକ୍ଷା ପାଇବାର ଉପାୟ",
      "ଭୁବନେଶ୍ୱରରେ ନିକଟତମ ଡାକ୍ତରଖାନା"
    ]
  };

  const languages = [
    { code: 'en' as const, name: 'English', native: 'English', flag: '🇬🇧' },
    { code: 'hi' as const, name: 'Hindi', native: 'हिंदी', flag: '🇮🇳' },
    { code: 'or' as const, name: 'Odia', native: 'ଓଡ଼ିଆ', flag: '🏴‍☠️' }
  ];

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
    if (isInitialized && autoSpeak && messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.type === 'bot' && !isSpeaking) {
        speak(lastMessage.content);
      }
    }
  }, [messages, autoSpeak, speak, isSpeaking, isInitialized]);

  // Show loading state until context is initialized
  if (!isInitialized) {
    return (
      <section className="py-20 bg-gradient-to-br from-health-primary/5 via-health-secondary/5 to-health-accent/5">
        <div className="container mx-auto px-4 flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-health-primary" />
            <p className="text-muted-foreground">Loading AI Health Assistant...</p>
          </div>
        </div>
      </section>
    );
  }

  const handleSend = async () => {
    if (message.trim()) {
      await sendMessage(message, language, undefined, userLocation);
      setMessage("");
    }
  };

  const handleQuickQuestion = async (question: string) => {
    setMessage(question);
    await sendMessage(question, language, undefined, userLocation);
    setMessage("");
  };

  const handleVoiceToggle = () => {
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

  return (
    <section id="ai-chatbot" className="py-20 bg-gradient-to-br from-health-primary/5 via-health-secondary/5 to-health-accent/5">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-health-primary to-health-secondary bg-clip-text text-transparent">
            {t('chat.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the future of healthcare with AI-powered assistance, voice commands, and multilingual support for everyone in Odisha.
          </p>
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
                      <CardTitle className="text-white text-xl">HealthBot Odisha AI</CardTitle>
                      <p className="text-sm text-white/80">
                        {isLoading ? t('chat.thinking') : t('chat.status.online')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/20">
                      <Languages className="w-3 h-3 mr-1" />
                      {getLanguageDetails(language).flag} {getLanguageDetails(language).native}
                    </Badge>
                    <Button variant="ghost" size="sm" onClick={clearChat} className="text-white hover:bg-white/20">
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1 p-0 overflow-hidden">
                <div className="h-full flex flex-col">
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
                        placeholder={t('chat.placeholder')}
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
            className="space-y-6"
          >
            {/* Language & Voice Settings */}
            <Card className="hover:shadow-lg transition-shadow border-health-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <Languages className="w-5 h-5 text-health-primary" />
                  <span>Language & Voice</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Language</label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code}>
                          {lang.flag} {lang.native} ({lang.name})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                {ttsSupported && (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="auto-speak"
                        checked={autoSpeak}
                        onChange={(e) => setAutoSpeak(e.target.checked)}
                        className="rounded"
                      />
                      <label htmlFor="auto-speak" className="text-sm">Auto-speak responses</label>
                    </div>
                    
                    {isSpeaking && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={stopSpeaking}
                        className="w-full"
                      >
                        <VolumeX className="w-4 h-4 mr-2" />
                        Stop Speaking
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Location Input */}
            <Card className="hover:shadow-lg transition-shadow border-health-secondary/20">
              <CardHeader>
                <CardTitle className="text-lg">Your Location</CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  placeholder="Enter your district/city"
                  value={userLocation}
                  onChange={(e) => setUserLocation(e.target.value)}
                  className="border-health-secondary/20 focus:border-health-secondary"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  This helps provide location-specific health information
                </p>
              </CardContent>
            </Card>

            {/* Quick Questions */}
            <Card className="hover:shadow-lg transition-shadow border-health-accent/20">
              <CardHeader>
                <CardTitle className="text-lg">Quick Health Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  {quickQuestions[language].map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickQuestion(question)}
                      disabled={isLoading}
                      className="text-left justify-start h-auto py-3 px-3 whitespace-normal"
                    >
                      <MessageCircle className="w-3 h-3 mr-2 flex-shrink-0" />
                      <span className="text-xs">{question}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="hover:shadow-lg transition-shadow border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-lg text-destructive">Emergency</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={() => window.open('tel:108')}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {t('emergency.call')}
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  For medical emergencies, call 108 immediately
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SafeModernAIHealthChat;