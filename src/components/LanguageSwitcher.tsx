import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Languages, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { useSafeLanguage } from "@/contexts/SafeLanguageContext";

const languages = [
  { code: 'en' as const, name: 'English', native: 'English', flag: '🇬🇧', description: 'Global language' },
  { code: 'hi' as const, name: 'Hindi', native: 'हिंदी', flag: '🇮🇳', description: 'राष्ट्रीय भाषा' },
  { code: 'ta' as const, name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳', description: 'தென்னிந்திய மொழி' },
  { code: 'od' as const, name: 'Odia', native: 'ଓଡ଼ିଆ', flag: '🇮🇳', description: 'ଓଡ଼ିଶାର ଭାଷା' }
];

interface LanguageSwitcherProps {
  variant?: 'compact' | 'expanded';
  className?: string;
}

export const LanguageSwitcher = ({ variant = 'compact', className }: LanguageSwitcherProps) => {
  const { language, setLanguage, t } = useSafeLanguage();

  const currentLanguage = languages.find(lang => lang.code === language) || languages[0];

  if (variant === 'compact') {
    return (
      <Select value={language} onValueChange={setLanguage}>
        <SelectTrigger className={`w-40 ${className}`}>
          <div className="flex items-center space-x-2">
            <Languages className="w-4 h-4 text-health-primary" />
            <span className="text-sm">{currentLanguage.flag} {currentLanguage.native}</span>
          </div>
        </SelectTrigger>
        <SelectContent>
          {languages.map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              <div className="flex items-center space-x-2">
                <span className="text-lg">{lang.flag}</span>
                <div>
                  <p className="font-medium">{lang.native}</p>
                  <p className="text-xs text-muted-foreground">{lang.name}</p>
                </div>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  return (
    <Card className={`hover:shadow-lg transition-shadow border-health-primary/20 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center space-x-2 mb-4">
          <Globe className="w-5 h-5 text-health-primary" />
          <h3 className="font-semibold">{t('language.title')}</h3>
        </div>
        
        <div className="space-y-2">
          {languages.map((lang) => (
            <motion.div
              key={lang.code}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant={language === lang.code ? "health" : "outline"}
                onClick={() => setLanguage(lang.code)}
                className="w-full justify-start h-auto py-3 px-4"
              >
                <div className="flex items-center space-x-3 w-full">
                  <span className="text-2xl">{lang.flag}</span>
                  <div className="flex-1 text-left">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{lang.native}</span>
                      {language === lang.code && (
                        <Badge variant="secondary" className="text-xs">
                          {t('status.active')}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{lang.description}</p>
                  </div>
                </div>
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-health-primary/5 rounded-lg">
          <div className="flex items-center space-x-2">
            <Languages className="w-4 h-4 text-health-primary" />
          <p className="text-sm text-health-primary font-medium">
            {language === 'en' && 'AI responses will be in English'}
            {language === 'hi' && 'AI प्रतिक्रियाएं हिंदी में होंगी'}
            {language === 'ta' && 'AI பதில்கள் தமிழில் இருக்கும்'}
            {language === 'od' && 'AI ପ୍ରତିକ୍ରିୟାଗୁଡ଼ିକ ଓଡ଼ିଆରେ ହେବ'}
          </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};