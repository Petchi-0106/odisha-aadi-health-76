import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { User, Settings, Plus, X, Heart, AlertTriangle, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { useUserPreferences } from "@/hooks/useUserPreferences";
import { useSafeLanguage } from "@/contexts/SafeLanguageContext";

interface UserProfileModalProps {
  children?: React.ReactNode;
}

export const UserProfileModal = ({ children }: UserProfileModalProps) => {
  const {
    userProfile,
    updateProfile,
    addMedicalCondition,
    removeMedicalCondition,
    addAllergy,
    removeAllergy
  } = useUserPreferences();

  const { t } = useSafeLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [newCondition, setNewCondition] = useState("");
  const [newAllergy, setNewAllergy] = useState("");

  const handleAddCondition = () => {
    if (newCondition.trim()) {
      addMedicalCondition(newCondition.trim());
      setNewCondition("");
    }
  };

  const handleAddAllergy = () => {
    if (newAllergy.trim()) {
      addAllergy(newAllergy.trim());
      setNewAllergy("");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" size="sm">
            <User className="w-4 h-4 mr-2" />
            {t('button.profile')}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-health-primary" />
            <span>{t('profile.title')}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{t('profile.basic_info')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">{t('form.name')}</Label>
                  <Input
                    id="name"
                    value={userProfile.name}
                    onChange={(e) => updateProfile({ name: e.target.value })}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <Label htmlFor="age">{t('form.age')}</Label>
                  <Input
                    id="age"
                    type="number"
                    value={userProfile.age || ""}
                    onChange={(e) => updateProfile({ age: e.target.value ? parseInt(e.target.value) : undefined })}
                    placeholder="Your age"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gender">{t('form.gender')}</Label>
                  <Select value={userProfile.gender || ""} onValueChange={(value: 'male' | 'female' | 'other') => updateProfile({ gender: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="language">{t('language.select')}</Label>
                  <Select value={userProfile.preferredLanguage} onValueChange={(value: 'en' | 'hi' | 'or') => updateProfile({ preferredLanguage: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">🇬🇧 {t('language.english')}</SelectItem>
                      <SelectItem value="hi">🇮🇳 {t('language.hindi')}</SelectItem>
                      <SelectItem value="or">🏴‍☠️ {t('language.odia')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="location" className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3" />
                  <span>{t('form.location')}</span>
                </Label>
                <Input
                  id="location"
                  value={userProfile.location}
                  onChange={(e) => updateProfile({ location: e.target.value })}
                  placeholder="City, District, State"
                />
              </div>
            </CardContent>
          </Card>

          {/* Medical History */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Heart className="w-4 h-4 text-health-emergency" />
                <span>{t('profile.medical_conditions')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {userProfile.medicalConditions.map((condition, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                    <span>{condition}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-4 w-4 p-0 hover:bg-destructive hover:text-white"
                      onClick={() => removeMedicalCondition(condition)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
              <div className="flex space-x-2">
                <Input
                  placeholder="Add medical condition"
                  value={newCondition}
                  onChange={(e) => setNewCondition(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCondition()}
                />
                <Button onClick={handleAddCondition} size="sm">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Allergies */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-health-warning" />
                <span>{t('profile.allergies')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {userProfile.allergies.map((allergy, index) => (
                  <Badge key={index} variant="destructive" className="flex items-center space-x-1">
                    <span>{allergy}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-4 w-4 p-0 hover:bg-white hover:text-destructive"
                      onClick={() => removeAllergy(allergy)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
              <div className="flex space-x-2">
                <Input
                  placeholder="Add allergy"
                  value={newAllergy}
                  onChange={(e) => setNewAllergy(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddAllergy()}
                />
                <Button onClick={handleAddAllergy} size="sm">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Phone className="w-4 h-4 text-health-emergency" />
                <span>{t('profile.emergency_contact')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="emergency-name">{t('form.name')}</Label>
                  <Input
                    id="emergency-name"
                    value={userProfile.emergencyContact?.name || ""}
                    onChange={(e) => updateProfile({
                      emergencyContact: {
                        ...userProfile.emergencyContact,
                        name: e.target.value,
                        phone: userProfile.emergencyContact?.phone || "",
                        relation: userProfile.emergencyContact?.relation || ""
                      }
                    })}
                    placeholder="Emergency contact name"
                  />
                </div>
                <div>
                  <Label htmlFor="emergency-phone">{t('form.phone')}</Label>
                  <Input
                    id="emergency-phone"
                    value={userProfile.emergencyContact?.phone || ""}
                    onChange={(e) => updateProfile({
                      emergencyContact: {
                        ...userProfile.emergencyContact,
                        name: userProfile.emergencyContact?.name || "",
                        phone: e.target.value,
                        relation: userProfile.emergencyContact?.relation || ""
                      }
                    })}
                    placeholder="Contact number"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="emergency-relation">{t('form.relation')}</Label>
                <Input
                  id="emergency-relation"
                  value={userProfile.emergencyContact?.relation || ""}
                  onChange={(e) => updateProfile({
                    emergencyContact: {
                      ...userProfile.emergencyContact,
                      name: userProfile.emergencyContact?.name || "",
                      phone: userProfile.emergencyContact?.phone || "",
                      relation: e.target.value
                    }
                  })}
                  placeholder="Relationship (e.g., Spouse, Parent, Sibling)"
                />
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('profile.preferences')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">{t('voice.commands')}</Label>
                  <p className="text-sm text-muted-foreground">Enable voice input and commands</p>
                </div>
                <Switch
                  checked={userProfile.preferences.voiceEnabled}
                  onCheckedChange={(checked) => updateProfile({
                    preferences: { ...userProfile.preferences, voiceEnabled: checked }
                  })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">{t('voice.auto_speak')}</Label>
                  <p className="text-sm text-muted-foreground">Automatically read bot responses aloud</p>
                </div>
                <Switch
                  checked={userProfile.preferences.autoSpeak}
                  onCheckedChange={(checked) => updateProfile({
                    preferences: { ...userProfile.preferences, autoSpeak: checked }
                  })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Health Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive health alerts and reminders</p>
                </div>
                <Switch
                  checked={userProfile.preferences.notificationsEnabled}
                  onCheckedChange={(checked) => updateProfile({
                    preferences: { ...userProfile.preferences, notificationsEnabled: checked }
                  })}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};