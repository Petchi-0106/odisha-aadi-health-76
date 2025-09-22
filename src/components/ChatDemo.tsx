import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, User, MessageCircle } from "lucide-react";
import { useState } from "react";
import chatbotIcon from "@/assets/chatbot-icon.png";

const ChatDemo = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      type: "bot",
      content: "Hello! I'm your AI Health Assistant. I can help you with disease information, vaccination schedules, and health queries in English, Hindi, or Odia. How can I help you today?",
      time: "10:00 AM"
    },
    {
      type: "user", 
      content: "What are the symptoms of malaria?",
      time: "10:01 AM"
    },
    {
      type: "bot",
      content: "Malaria symptoms include:\n• High fever and chills\n• Headache and muscle aches\n• Fatigue and weakness\n• Nausea and vomiting\n• Sweating\n\nPrevention: Use mosquito nets, avoid stagnant water, and take preventive medication as prescribed. If you experience these symptoms, please consult a healthcare provider immediately.",
      time: "10:01 AM"
    }
  ]);

  const quickQuestions = [
    "Vaccination schedule for newborn",
    "COVID-19 symptoms",
    "Nearest hospital",
    "Emergency contacts"
  ];

  const handleSend = () => {
    if (message.trim()) {
      const newMessages = [
        ...messages,
        {
          type: "user",
          content: message,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
      setMessages(newMessages);
      setMessage("");
      
      // Simulate bot response
      setTimeout(() => {
        setMessages([
          ...newMessages,
          {
            type: "bot",
            content: "Thank you for your question! I'm analyzing your query and will provide accurate health information shortly. For immediate medical emergencies, please call 108.",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 1000);
    }
  };

  return (
    <section id="chatbot" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Try Our AI Health Assistant
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience how our AI chatbot provides instant, accurate health information. 
            This demo shows the actual interface users will interact with via WhatsApp and SMS.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="border-b bg-gradient-to-r from-health-primary to-health-secondary text-white">
                <div className="flex items-center space-x-3">
                  <img src={chatbotIcon} alt="HealthBot" className="w-10 h-10 rounded-full bg-white p-1" />
                  <div>
                    <CardTitle className="text-white">HealthBot Odisha</CardTitle>
                    <p className="text-sm text-white/80">Online • Responds in seconds</p>
                  </div>
                  <Badge variant="secondary" className="ml-auto">
                    AI Powered
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-4">
                  {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] rounded-lg p-3 ${
                        msg.type === 'user' 
                          ? 'bg-health-primary text-white' 
                          : 'bg-muted text-foreground'
                      }`}>
                        <div className="flex items-start space-x-2">
                          {msg.type === 'bot' && <Bot className="w-4 h-4 mt-1 text-health-primary" />}
                          <div className="flex-1">
                            <p className="text-sm whitespace-pre-line">{msg.content}</p>
                            <p className={`text-xs mt-1 ${
                              msg.type === 'user' ? 'text-white/70' : 'text-muted-foreground'
                            }`}>
                              {msg.time}
                            </p>
                          </div>
                          {msg.type === 'user' && <User className="w-4 h-4 mt-1" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>

              {/* Message Input */}
              <div className="border-t p-4">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Ask about symptoms, vaccination, or health information..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    className="flex-1"
                  />
                  <Button onClick={handleSend} variant="health" size="icon">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <MessageCircle className="w-5 h-5 text-health-primary" />
                  <span>Quick Questions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickQuestions.map((question, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    className="w-full text-left justify-start h-auto p-3 whitespace-normal"
                    onClick={() => setMessage(question)}
                  >
                    {question}
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Language Support</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">English</Badge>
                  <Badge variant="secondary">हिंदी</Badge>
                  <Badge variant="secondary">ଓଡ଼ିଆ</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Chat in your preferred language with accurate medical translations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-health-emergency">Emergency</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="emergency" className="w-full">
                  Call 108 - Medical Emergency
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  For immediate medical emergencies, always call emergency services.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatDemo;