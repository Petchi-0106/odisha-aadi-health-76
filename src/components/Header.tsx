import { Button } from "@/components/ui/button";
import { Globe, Menu, Phone, User, Home, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSafeLanguage } from "@/contexts/SafeLanguageContext";
import { motion } from "framer-motion";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useSafeLanguage();
  const location = useLocation();

  const languages = [
    { code: 'en' as const, name: 'English', flag: '🇬🇧' },
    { code: 'hi' as const, name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ta' as const, name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'od' as const, name: 'ଓଡ଼ିଆ', flag: '🇮🇳' }
  ];

  const isHomePage = location.pathname === '/';

  return (
    <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Back Button & Logo */}
          <div className="flex items-center space-x-3">
            {!isHomePage && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Link to="/">
                  <Button variant="ghost" size="sm" className="flex items-center space-x-1 hover:bg-health-primary/10">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Back to Home</span>
                  </Button>
                </Link>
              </motion.div>
            )}
            
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-health-primary to-health-secondary rounded-full flex items-center justify-center shadow-lg">
                <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                  <span className="text-xs font-bold text-health-primary">+</span>
                </div>
              </div>
              <div>
              <h1 className="text-xl font-bold text-foreground">MedAdvisor</h1>
                <p className="text-xs text-muted-foreground">AI Health Assistant</p>
              </div>
            </Link>
          </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-sm font-medium hover:text-health-primary transition-colors flex items-center space-x-1">
                <Home className="w-4 h-4" />
                <span>{t('nav.home')}</span>
              </Link>
              <button 
                onClick={() => document.getElementById('ai-chatbot')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-sm font-medium hover:text-health-primary transition-colors"
              >
                {t('nav.chat')}
              </button>
               <button 
                 onClick={() => document.getElementById('hospital-finder')?.scrollIntoView({ behavior: 'smooth' })}
                 className="text-sm font-medium hover:text-health-primary transition-colors"
               >
                 {t('nav.find_hospitals')}
               </button>
              <button 
                onClick={() => document.getElementById('disease-info')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-sm font-medium hover:text-health-primary transition-colors"
              >
                {t('disease.info')}
              </button>
              <button 
                onClick={() => document.getElementById('vaccination-schedule')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-sm font-medium hover:text-health-primary transition-colors"
              >
                {t('nav.vaccination')}
              </button>
              <button 
                onClick={() => document.getElementById('emergency-services')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-sm font-medium hover:text-health-primary transition-colors"
              >
                {t('nav.emergency')}
              </button>
            </nav>

          {/* Language & Emergency */}
          <div className="flex items-center space-x-2">
            {/* Language Selector */}
            <div className="relative">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center space-x-1 hover:border-health-primary hover:bg-health-primary/5"
              >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {languages.find(l => l.code === language)?.flag} {languages.find(l => l.code === language)?.name}
                </span>
              </Button>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-40 bg-card border border-border rounded-md shadow-lg z-10"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-health-primary/10 hover:text-health-primary transition-colors flex items-center space-x-2"
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Emergency Button */}
            <Button 
              variant="emergency" 
              size="sm" 
              className="flex items-center space-x-1 animate-pulse"
              onClick={() => window.open('tel:108', '_self')}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">108</span>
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