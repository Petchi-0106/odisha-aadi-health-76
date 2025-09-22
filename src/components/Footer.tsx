import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  Heart,
  Shield,
  Facebook,
  Twitter,
  Youtube
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-health-primary to-health-secondary rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                  <span className="text-xs font-bold text-health-primary">+</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold">HealthBot Odisha</h3>
                <p className="text-xs text-muted-foreground">Government of Odisha</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              AI-powered health assistance for rural and semi-urban communities. 
              Providing accessible healthcare information in local languages.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <Heart className="w-4 h-4 text-health-emergency" />
              <span className="text-muted-foreground">Serving Odisha with care</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <a href="#home" className="block text-muted-foreground hover:text-health-primary transition-colors">
                Home
              </a>
              <a href="#chatbot" className="block text-muted-foreground hover:text-health-primary transition-colors">
                AI Chatbot
              </a>
              <a href="#diseases" className="block text-muted-foreground hover:text-health-primary transition-colors">
                Disease Information
              </a>
              <a href="#vaccination" className="block text-muted-foreground hover:text-health-primary transition-colors">
                Vaccination Schedule
              </a>
              <a href="#emergency" className="block text-muted-foreground hover:text-health-primary transition-colors">
                Emergency Services
              </a>
            </div>
          </div>

          {/* Health Services */}
          <div>
            <h4 className="font-semibold mb-4">Health Services</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• Symptom Checker</p>
              <p>• Vaccination Reminders</p>
              <p>• Disease Alerts</p>
              <p>• Hospital Directory</p>
              <p>• Doctor Consultations</p>
              <p>• Emergency Contacts</p>
            </div>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="font-semibold mb-4">Contact & Support</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-health-primary" />
                <span className="text-muted-foreground">Emergency: 108</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-health-primary" />
                <span className="text-muted-foreground">health@odisha.gov.in</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-health-primary mt-0.5" />
                <span className="text-muted-foreground">
                  Electronics & IT Dept.<br />
                  Secretariat, Bhubaneswar
                </span>
              </div>
            </div>

            {/* Language Options */}
            <div className="mt-4">
              <div className="flex items-center space-x-2 mb-2">
                <Globe className="w-4 h-4 text-health-primary" />
                <span className="text-sm font-medium">Available in:</span>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="text-xs">
                  English
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  हिंदी
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  ଓଡ଼ିଆ
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-health-secondary" />
              <span>Government Initiative</span>
            </div>
            <a href="#privacy" className="hover:text-health-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-health-primary transition-colors">
              Terms of Service
            </a>
            <a href="#accessibility" className="hover:text-health-primary transition-colors">
              Accessibility
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Follow us:</span>
            <Button variant="ghost" size="sm">
              <Facebook className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Twitter className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Youtube className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Separator className="my-6" />

        {/* Copyright */}
        <div className="text-center text-sm text-muted-foreground">
          <p>
            © 2024 Government of Odisha, Electronics & IT Department. All rights reserved.
          </p>
          <p className="mt-1">
            Powered by AI technology for better healthcare accessibility in Odisha.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;