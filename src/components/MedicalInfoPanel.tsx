import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Heart, 
  AlertTriangle, 
  Calendar, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  Activity,
  Shield,
  Clock,
  FileText,
  Download
} from "lucide-react";
import { useUserPreferences } from "@/hooks/useUserPreferences";
import { useSafeLanguage } from "@/contexts/SafeLanguageContext";
import { motion } from "framer-motion";

interface MedicalInfoPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MedicalInfoPanel = ({ isOpen, onClose }: MedicalInfoPanelProps) => {
  const { userProfile } = useUserPreferences();
  const { t, language } = useSafeLanguage();

  if (!isOpen) return null;

  const exportHealthData = () => {
    const healthData = {
      profile: userProfile,
      exportDate: new Date().toISOString(),
      language: language
    };
    
    const dataStr = JSON.stringify(healthData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `health-profile-${userProfile.name}-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-card rounded-xl shadow-2xl border border-health-primary/20 max-w-4xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <CardHeader className="bg-gradient-to-r from-health-primary to-health-secondary text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-6 h-6" />
              <CardTitle className="text-xl">Complete Health Information</CardTitle>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={exportHealthData}
                className="text-white hover:bg-white/20"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white hover:bg-white/20"
              >
                ✕
              </Button>
            </div>
          </div>
        </CardHeader>

        <ScrollArea className="max-h-[calc(90vh-80px)]">
          <CardContent className="p-6 space-y-6">
            {/* Personal Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-health-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-health-primary">
                    <User className="w-5 h-5" />
                    <span>Personal Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Full Name</p>
                    <p className="font-semibold">{userProfile.name}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Age</p>
                    <p className="font-semibold">{userProfile.age || 'Not specified'}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Gender</p>
                    <p className="font-semibold">{userProfile.gender || 'Not specified'}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Location</p>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-health-secondary" />
                      <p className="font-semibold">{userProfile.location}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Preferred Language</p>
                    <Badge variant="outline">{userProfile.preferredLanguage.toUpperCase()}</Badge>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Emergency Contact</p>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-health-secondary" />
                      <p className="font-semibold">
                        {userProfile.emergencyContact ? 
                          `${userProfile.emergencyContact.name} (${userProfile.emergencyContact.phone})` : 
                          'Not provided'
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Medical Conditions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-health-warning/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-health-warning">
                    <Heart className="w-5 h-5" />
                    <span>Medical Conditions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {userProfile.medicalConditions.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {userProfile.medicalConditions.map((condition, index) => (
                        <Badge key={index} variant="secondary" className="text-sm">
                          {condition}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground italic">No medical conditions reported</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Allergies */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-destructive/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-destructive">
                    <AlertTriangle className="w-5 h-5" />
                    <span>Allergies & Sensitivities</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {userProfile.allergies.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {userProfile.allergies.map((allergy, index) => (
                        <Badge key={index} variant="destructive" className="text-sm">
                          {allergy}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground italic">No allergies reported</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Health Preferences */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="border-health-secondary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-health-secondary">
                    <Shield className="w-5 h-5" />
                    <span>Health Preferences & Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">Notifications</span>
                      <Badge variant={userProfile.preferences.notificationsEnabled ? "default" : "secondary"}>
                        {userProfile.preferences.notificationsEnabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">Voice Commands</span>
                      <Badge variant={userProfile.preferences.voiceEnabled ? "default" : "secondary"}>
                        {userProfile.preferences.voiceEnabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">Auto-Speak Responses</span>
                      <Badge variant={userProfile.preferences.autoSpeak ? "default" : "secondary"}>
                        {userProfile.preferences.autoSpeak ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">Dark Mode</span>
                      <Badge variant={userProfile.preferences.darkMode ? "default" : "secondary"}>
                        {userProfile.preferences.darkMode ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Profile Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="border-health-accent/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-health-accent">
                    <Clock className="w-5 h-5" />
                    <span>Profile Timeline</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                      <div className="w-2 h-2 bg-health-primary rounded-full"></div>
                      <div>
                        <p className="font-medium">Profile Created</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(userProfile.createdAt).toLocaleDateString()} at {new Date(userProfile.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                      <div className="w-2 h-2 bg-health-secondary rounded-full"></div>
                      <div>
                        <p className="font-medium">Last Updated</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(userProfile.updatedAt).toLocaleDateString()} at {new Date(userProfile.updatedAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </CardContent>
        </ScrollArea>
      </motion.div>
    </motion.div>
  );
};