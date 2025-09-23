import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bot, Send, User, MessageCircle, Languages, Phone, Loader2, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useAIChat } from "@/hooks/useAIChat";
import chatbotIcon from "@/assets/chatbot-icon.png";

const AIHealthChat = () => {
  const [message, setMessage] = useState("");
  const [language, setLanguage] = useState("en");
  const [userLocation, setUserLocation] = useState("");
  const { messages, sendMessage, clearChat, isLoading } = useAIChat();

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
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी' },
    { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ' }
  ];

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

  const getLanguageName = (code: string) => {
    const lang = languages.find(l => l.code === code);
    return lang ? lang.native : 'English';
  };

  return (
    <section id="ai-chatbot" className="py-20 bg-gradient-to-br from-health-primary/5 to-health-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            AI-Powered Health Assistant
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get instant, accurate health information powered by AI. Ask about diseases, symptoms, 
            vaccinations, and get real-time health updates for Odisha in your preferred language.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-4 gap-8">
          {/* Main Chat Interface */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col shadow-lg border-health-primary/20">
              <CardHeader className="border-b bg-gradient-to-r from-health-primary to-health-secondary text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={chatbotIcon} alt="HealthBot" className="w-10 h-10 rounded-full bg-white p-1" />
                    <div>
                      <CardTitle className="text-white">HealthBot Odisha AI</CardTitle>
                      <p className="text-sm text-white/80">
                        {isLoading ? 'Thinking...' : 'Online • Powered by Gemini AI'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/20">
                      <Languages className="w-3 h-3 mr-1" />
                      {getLanguageName(language)}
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
                  <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {messages.map((msg, index) => (
                      <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] rounded-lg p-4 ${
                          msg.type === 'user' 
                            ? 'bg-health-primary text-white shadow-md' 
                            : 'bg-muted/50 text-foreground border border-health-primary/20'
                        }`}>
                          <div className="flex items-start space-x-2">
                            {msg.type === 'bot' && <Bot className="w-4 h-4 mt-1 text-health-primary flex-shrink-0" />}
                            <div className="flex-1">
                              <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                              <p className={`text-xs mt-2 ${
                                msg.type === 'user' ? 'text-white/70' : 'text-muted-foreground'
                              }`}>
                                {msg.time}
                              </p>
                            </div>
                            {msg.type === 'user' && <User className="w-4 h-4 mt-1 flex-shrink-0" />}
                          </div>
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-muted/50 rounded-lg p-4 border border-health-primary/20">
                          <div className="flex items-center space-x-2">
                            <Loader2 className="w-4 h-4 animate-spin text-health-primary" />
                            <p className="text-sm text-muted-foreground">AI is thinking...</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Input Area */}
                  <div className="border-t p-4 bg-muted/30">
                    <div className="flex space-x-2">
                      <Input
                        placeholder={
                          language === 'hi' ? "स्वास्थ्य के बारे में पूछें..." :
                          language === 'or' ? "ସ୍ୱାସ୍ଥ୍ୟ ବିଷୟରେ ପଚାରନ୍ତୁ..." :
                          "Ask about health, symptoms, or diseases..."
                        }
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                        className="flex-1"
                        disabled={isLoading}
                      />
                      <Button 
                        onClick={handleSend} 
                        variant="health" 
                        size="icon"
                        disabled={isLoading || !message.trim()}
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
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Language Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <Languages className="w-5 h-5 text-health-primary" />
                  <span>Language</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.native} ({lang.name})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Location Input */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Location</CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  placeholder="Enter your district/city"
                  value={userLocation}
                  onChange={(e) => setUserLocation(e.target.value)}
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Optional: Helps provide location-specific health information
                </p>
              </CardContent>
            </Card>

            {/* Quick Questions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <MessageCircle className="w-5 h-5 text-health-primary" />
                  <span>Quick Questions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickQuestions[language as keyof typeof quickQuestions].map((question, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    className="w-full text-left justify-start h-auto p-3 whitespace-normal text-sm"
                    onClick={() => handleQuickQuestion(question)}
                    disabled={isLoading}
                  >
                    {question}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="border-health-emergency/30 bg-health-emergency/5">
              <CardHeader>
                <CardTitle className="text-lg text-health-emergency flex items-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Emergency</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="emergency" className="w-full">
                  📞 Call 108 - Medical Emergency
                </Button>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• Medical Emergency: 108</p>
                  <p>• Ambulance: 108</p>
                  <p>• Women Helpline: 1091</p>
                  <p>• Child Helpline: 1098</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIHealthChat;