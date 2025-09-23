import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Smartphone, MessageSquare, Phone, Zap, Users, Globe, ArrowRight } from "lucide-react";

const SMSWhatsAppIntegration = () => {
  const integrationFeatures = [
    {
      platform: "WhatsApp",
      icon: MessageSquare,
      color: "bg-green-500",
      features: [
        "Chat with HealthBot via WhatsApp",
        "Receive vaccination reminders",
        "Get disease outbreak alerts",
        "Share symptoms and get AI diagnosis",
        "Find nearby hospitals and doctors",
        "Multilingual support (English, Hindi, Odia)"
      ],
      phoneNumber: "+91-XXXX-HEALTH",
      comingSoon: true
    },
    {
      platform: "SMS",
      icon: Smartphone,
      color: "bg-blue-500", 
      features: [
        "Text-based health queries",
        "Emergency contact notifications",
        "Medication reminders via SMS",
        "Health tips and awareness messages",
        "Vaccination schedule updates",
        "Works on any mobile phone"
      ],
      phoneNumber: "HEALTH (432584)",
      comingSoon: true
    }
  ];

  const usagePlan = [
    {
      step: "1",
      title: "Save Contact",
      description: "Add HealthBot Odisha to your phone contacts",
      icon: Phone
    },
    {
      step: "2", 
      title: "Send Message",
      description: "Text your health question in English, Hindi, or Odia",
      icon: MessageSquare
    },
    {
      step: "3",
      title: "Get AI Response", 
      description: "Receive instant, accurate health information powered by AI",
      icon: Zap
    }
  ];

  const sampleQueries = [
    {
      language: "English",
      query: "What are the symptoms of dengue fever?",
      response: "Dengue symptoms include high fever, severe headache, eye pain, muscle aches, and skin rash. Seek immediate medical attention if you experience these symptoms. Nearest hospital: AIIMS Bhubaneswar - 0674-2301010"
    },
    {
      language: "Hindi", 
      query: "डेंगू के लक्षण क्या हैं?",
      response: "डेंगू के लक्षण में तेज बुखार, सिरदर्द, आंखों में दर्द, मांसपेशियों में दर्द और त्वचा पर चकत्ते शामिल हैं। तुरंत चिकित्सा सहायता लें। निकटतम अस्पताल: AIIMS भुवनेश्वर"
    },
    {
      language: "Odia",
      query: "ଡେଙ୍ଗୁର ଲକ୍ଷଣ କ'ଣ?", 
      response: "ଡେଙ୍ଗୁର ଲକ୍ଷଣ - ଜ୍ୱର, ମୁଣ୍ଡବଥା, ଆଖି ଯନ୍ତ୍ରଣା, ମାଂସପେଶୀ ଯନ୍ତ୍ରଣା। ତୁରନ୍ତ ଚିକିତ୍ସା ନିଅନ୍ତୁ। ନିକଟତମ ହସ୍ପିଟାଲ: AIIMS ଭୁବନେଶ୍ୱର"
    }
  ];

  return (
    <section id="sms-whatsapp" className="py-20 bg-gradient-to-br from-green-50/50 to-blue-50/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            SMS & WhatsApp Health Assistant
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access HealthBot Odisha through SMS and WhatsApp for instant health information, 
            even without internet. Perfect for rural and remote areas across Odisha.
          </p>
          <Badge variant="outline" className="mt-4 text-health-warning bg-health-warning/10 border-health-warning/30">
            🚀 Coming Soon - MVP Phase 2
          </Badge>
        </div>

        {/* Platform Integration Cards */}
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 mb-12">
          {integrationFeatures.map((platform, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-2 hover:border-health-primary/30">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg ${platform.color} flex items-center justify-center text-white`}>
                      <platform.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{platform.platform} Integration</CardTitle>
                      <CardDescription>Chat directly via {platform.platform}</CardDescription>
                    </div>
                  </div>
                  {platform.comingSoon && (
                    <Badge variant="outline" className="text-health-warning bg-health-warning/10">
                      Coming Soon
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-3">Features:</h4>
                  <ul className="space-y-2">
                    {platform.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-health-primary mt-2 flex-shrink-0"></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4 border-t">
                  <p className="text-sm font-medium mb-2">Contact Number:</p>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-lg">{platform.phoneNumber}</span>
                    <Button variant="outline" size="sm" disabled>
                      Save Contact
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* How It Works */}
        <div className="max-w-4xl mx-auto mb-12">
          <h3 className="text-2xl font-bold text-center mb-8">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {usagePlan.map((step, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-health-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <step.icon className="w-8 h-8 text-health-secondary mx-auto mb-3" />
                  <h4 className="font-semibold text-lg mb-2">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sample Conversations */}
        <div className="max-w-5xl mx-auto mb-12">
          <h3 className="text-2xl font-bold text-center mb-8">Sample Conversations</h3>
          <div className="space-y-6">
            {sampleQueries.map((sample, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Badge variant="secondary">{sample.language}</Badge>
                    <MessageSquare className="w-4 h-4 text-health-primary" />
                  </div>
                  
                  <div className="space-y-4">
                    {/* User Message */}
                    <div className="flex justify-end">
                      <div className="bg-health-primary text-white rounded-lg p-3 max-w-md">
                        <p className="text-sm">{sample.query}</p>
                      </div>
                    </div>
                    
                    {/* Bot Response */}
                    <div className="flex justify-start">
                      <div className="bg-muted rounded-lg p-3 max-w-md">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="w-6 h-6 bg-health-secondary rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">🤖</span>
                          </div>
                          <span className="text-xs font-medium">HealthBot Odisha</span>
                        </div>
                        <p className="text-sm">{sample.response}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits for Rural Areas */}
        <Card className="max-w-4xl mx-auto bg-gradient-to-r from-health-primary/10 to-health-secondary/10 border-health-primary/20">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center space-x-2">
              <Globe className="w-6 h-6 text-health-primary" />
              <span>Bridging the Healthcare Gap</span>
            </CardTitle>
            <CardDescription>
              Bringing AI-powered health assistance to every corner of Odisha
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 flex items-center space-x-2">
                  <Users className="w-5 h-5 text-health-secondary" />
                  <span>For Rural Communities</span>
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>• No internet required - works on basic mobile phones</li>
                  <li>• Local language support for better understanding</li>
                  <li>• Free health information and emergency guidance</li>
                  <li>• Connects to nearest healthcare facilities</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-health-accent" />
                  <span>Government Impact</span>
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>• Reduce healthcare system burden</li>
                  <li>• Improve vaccination coverage tracking</li>
                  <li>• Real-time disease surveillance</li>
                  <li>• Data-driven health policy decisions</li>
                </ul>
              </div>
            </div>
            
            <div className="text-center pt-4 border-t">
              <p className="text-sm text-muted-foreground mb-4">
                Join the waitlist to be notified when SMS/WhatsApp integration goes live
              </p>
              <Button variant="health" size="lg" className="group">
                Join Waitlist
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SMSWhatsAppIntegration;