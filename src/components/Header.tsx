import { Button } from "@/components/ui/button";
import { Globe, Menu, Phone, User } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [language, setLanguage] = useState("English");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const languages = ["English", "हिंदी", "ଓଡ଼ିଆ"];

  return (
    <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-health-primary to-health-secondary rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                <span className="text-xs font-bold text-health-primary">+</span>
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">HealthBot Odisha</h1>
              <p className="text-xs text-muted-foreground">Government of Odisha</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-sm font-medium hover:text-health-primary transition-colors">
              Home
            </a>
            <a href="#chatbot" className="text-sm font-medium hover:text-health-primary transition-colors">
              AI Chatbot
            </a>
            <a href="/hospitals" className="text-sm font-medium hover:text-health-primary transition-colors">
              Find Hospitals
            </a>
            <a href="#diseases" className="text-sm font-medium hover:text-health-primary transition-colors">
              Disease Info
            </a>
            <a href="#vaccination" className="text-sm font-medium hover:text-health-primary transition-colors">
              Vaccination
            </a>
            <a href="#emergency" className="text-sm font-medium hover:text-health-primary transition-colors">
              Emergency
            </a>
          </nav>

          {/* Language & Emergency */}
          <div className="flex items-center space-x-2">
            {/* Language Selector */}
            <div className="relative">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center space-x-1"
              >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">{language}</span>
              </Button>
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-card border border-border rounded-md shadow-lg z-10">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        setIsMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Emergency Button */}
            <Button variant="emergency" size="sm" className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">Emergency</span>
            </Button>

            {/* Mobile Menu Toggle */}
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;