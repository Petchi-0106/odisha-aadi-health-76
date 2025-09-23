import { Button } from "@/components/ui/button";
import { MessageCircle, Shield, Users, Zap } from "lucide-react";
import heroImage from "@/assets/health-hero.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-background to-health-primary/5">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-health-primary/10 text-health-primary text-sm font-medium">
                <Shield className="w-4 h-4 mr-2" />
                AI-Powered Health Platform
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Your Personal{" "}
                <span className="bg-gradient-to-r from-health-primary to-health-secondary bg-clip-text text-transparent">
                  MedAdvisor
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Get instant, accurate health information in your local language. 
                Access disease awareness, vaccination schedules, and emergency services 
                through WhatsApp and SMS.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="health" 
                size="lg" 
                className="flex items-center space-x-2"
                onClick={() => document.getElementById('ai-chatbot')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <MessageCircle className="w-5 h-5" />
                <span>Start Chat</span>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-health-primary">80%+</div>
                <div className="text-sm text-muted-foreground">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-health-secondary">3</div>
                <div className="text-sm text-muted-foreground">Languages</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-health-accent">24/7</div>
                <div className="text-sm text-muted-foreground">Available</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img 
                src={heroImage} 
                alt="AI Health Assistant Technology" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-health-primary/20 to-transparent" />
            </div>
            
            {/* Floating Features */}
            <div className="absolute -top-4 -left-4 bg-card rounded-lg p-4 shadow-lg border border-border">
              <Users className="w-8 h-8 text-health-secondary mb-2" />
              <div className="text-sm font-medium">Rural Focus</div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-card rounded-lg p-4 shadow-lg border border-border">
              <Zap className="w-8 h-8 text-health-accent mb-2" />
              <div className="text-sm font-medium">Real-time Alerts</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;