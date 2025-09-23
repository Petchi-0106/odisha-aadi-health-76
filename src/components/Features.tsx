import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  MessageSquare, 
  Heart, 
  Syringe, 
  AlertTriangle, 
  Phone, 
  Globe,
  Shield,
  Calendar
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: MessageSquare,
      title: "Multilingual AI Chat",
      description: "Chat in English, Hindi, Odia, or Tamil with 80%+ accuracy in health responses",
      color: "text-health-primary"
    },
    {
      icon: Heart,
      title: "Disease Awareness",
      description: "Comprehensive information on symptoms, prevention, and treatment options",
      color: "text-health-secondary"
    },
    {
      icon: Syringe,
      title: "Vaccination Schedules",
      description: "Personalized vaccination reminders and schedules for all age groups",
      color: "text-health-accent"
    },
    {
      icon: AlertTriangle,
      title: "Real-time Alerts",
      description: "Instant notifications about disease outbreaks and health emergencies",
      color: "text-health-warning"
    },
    {
      icon: Phone,
      title: "Emergency Contacts",
      description: "Quick access to emergency services, hospitals, and healthcare providers",
      color: "text-health-emergency"
    },
    {
      icon: Globe,
      title: "WhatsApp & SMS",
      description: "Accessible through popular messaging platforms for maximum reach",
      color: "text-health-primary"
    },
    {
      icon: Shield,
      title: "Privacy Protected",
      description: "Government-grade security with full consent management and data protection",
      color: "text-health-secondary"
    },
    {
      icon: Calendar,
      title: "Appointment Reminders",
      description: "Smart scheduling and reminders for medical appointments and checkups",
      color: "text-health-accent"
    }
  ];

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Comprehensive Health Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Advanced AI technology providing accessible healthcare information and services 
            with multilingual support for better health outcomes worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-health-primary/30">
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg bg-current/10 flex items-center justify-center mb-4 ${feature.color}`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;