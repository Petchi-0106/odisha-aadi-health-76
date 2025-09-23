import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Calendar, Clock, CheckCircle, AlertTriangle, Syringe } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface VaccineReminder {
  id: string;
  vaccineName: string;
  dueDate: string;
  ageGroup: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  status: 'upcoming' | 'overdue' | 'completed';
  location?: string;
}

const VaccinationReminders = () => {
  const [reminders, setReminders] = useState<VaccineReminder[]>([
    {
      id: '1',
      vaccineName: 'Hepatitis B - 2nd Dose',
      dueDate: '2024-04-15',
      ageGroup: 'Infant (2 months)',
      description: 'Second dose of Hepatitis B vaccine for protection against liver infection',
      priority: 'high',
      status: 'overdue'
    },
    {
      id: '2',
      vaccineName: 'COVID-19 Booster',
      dueDate: '2024-10-01', 
      ageGroup: 'Adults (18+)',
      description: 'Annual COVID-19 booster shot for continued protection',
      priority: 'medium',
      status: 'upcoming'
    },
    {
      id: '3',
      vaccineName: 'Influenza (Flu Shot)',
      dueDate: '2024-11-15',
      ageGroup: 'All Ages',
      description: 'Seasonal flu vaccination to prevent influenza infection',
      priority: 'medium',
      status: 'upcoming'
    },
    {
      id: '4',
      vaccineName: 'Tetanus Booster',
      dueDate: '2024-12-10',
      ageGroup: 'Adults (18+)',
      description: '10-year tetanus booster for continued protection against tetanus',
      priority: 'low',
      status: 'upcoming'
    }
  ]);

  const { toast } = useToast();

  useEffect(() => {
    // Check for upcoming reminders and show notifications
    const checkReminders = () => {
      const today = new Date();
      const threeDaysFromNow = new Date();
      threeDaysFromNow.setDate(today.getDate() + 3);

      reminders.forEach(reminder => {
        const dueDate = new Date(reminder.dueDate);
        if (dueDate <= threeDaysFromNow && dueDate >= today && reminder.status === 'upcoming') {
          toast({
            title: "Vaccination Reminder",
            description: `${reminder.vaccineName} is due in ${Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))} days`,
            duration: 5000,
          });
        }
      });
    };

    checkReminders();
    const interval = setInterval(checkReminders, 24 * 60 * 60 * 1000); // Check daily

    return () => clearInterval(interval);
  }, [reminders, toast]);

  const markAsCompleted = (id: string) => {
    setReminders(prev => 
      prev.map(reminder => 
        reminder.id === id 
          ? { ...reminder, status: 'completed' as const }
          : reminder
      )
    );
    toast({
      title: "Vaccination Completed",
      description: "Vaccination record updated successfully",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue': return 'bg-health-emergency text-white';
      case 'upcoming': return 'bg-health-warning text-white';
      case 'completed': return 'bg-health-secondary text-white';
      default: return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-health-emergency';
      case 'medium': return 'text-health-warning';
      default: return 'text-health-secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'overdue': return <AlertTriangle className="w-4 h-4" />;
      case 'upcoming': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
  };

  const upcomingReminders = reminders.filter(r => r.status !== 'completed');
  const completedReminders = reminders.filter(r => r.status === 'completed');

  return (
    <section id="vaccination-reminders" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Vaccination Reminders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay up-to-date with your vaccination schedule. Get personalized reminders 
            based on your age, health history, and local health guidelines.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Summary Cards */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <Bell className="w-6 h-6 text-health-primary" />
                </div>
                <p className="text-2xl font-bold text-health-primary">{upcomingReminders.length}</p>
                <p className="text-sm text-muted-foreground">Upcoming</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <AlertTriangle className="w-6 h-6 text-health-emergency" />
                </div>
                <p className="text-2xl font-bold text-health-emergency">
                  {reminders.filter(r => r.status === 'overdue').length}
                </p>
                <p className="text-sm text-muted-foreground">Overdue</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="w-6 h-6 text-health-secondary" />
                </div>
                <p className="text-2xl font-bold text-health-secondary">{completedReminders.length}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <Syringe className="w-6 h-6 text-health-accent" />
                </div>
                <p className="text-2xl font-bold text-health-accent">
                  {reminders.filter(r => r.priority === 'high').length}
                </p>
                <p className="text-sm text-muted-foreground">High Priority</p>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Vaccinations */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold mb-6 flex items-center space-x-2">
              <Bell className="w-6 h-6 text-health-primary" />
              <span>Upcoming Vaccinations</span>
            </h3>
            
            <div className="space-y-4">
              {upcomingReminders.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="w-12 h-12 text-health-secondary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">All Caught Up!</h3>
                    <p className="text-muted-foreground">
                      You have no upcoming vaccinations. Great job staying healthy!
                    </p>
                  </CardContent>
                </Card>
              ) : (
                upcomingReminders.map((reminder) => (
                  <Card key={reminder.id} className={`hover:shadow-md transition-shadow ${
                    reminder.status === 'overdue' ? 'border-health-emergency/50 bg-health-emergency/5' : ''
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <Badge className={getStatusColor(reminder.status)}>
                              <span className="mr-2">{getStatusIcon(reminder.status)}</span>
                              {reminder.status.charAt(0).toUpperCase() + reminder.status.slice(1)}
                            </Badge>
                            <span className={`text-sm font-medium ${getPriorityColor(reminder.priority)}`}>
                              {reminder.priority.toUpperCase()} Priority
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {reminder.ageGroup}
                            </span>
                          </div>
                          
                          <h3 className="text-xl font-semibold mb-2">{reminder.vaccineName}</h3>
                          <p className="text-muted-foreground mb-3">{reminder.description}</p>
                          
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4 text-health-primary" />
                              <span>Due: {new Date(reminder.dueDate).toLocaleDateString()}</span>
                            </div>
                            <span className={`font-medium ${
                              reminder.status === 'overdue' ? 'text-health-emergency' : 'text-health-warning'
                            }`}>
                              {getDaysUntilDue(reminder.dueDate)}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex flex-col space-y-2">
                          <Button 
                            variant="health" 
                            size="sm"
                            onClick={() => markAsCompleted(reminder.id)}
                          >
                            Mark Completed
                          </Button>
                          <Button variant="outline" size="sm">
                            Find Centers
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>

          {/* Completed Vaccinations */}
          {completedReminders.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold mb-6 flex items-center space-x-2">
                <CheckCircle className="w-6 h-6 text-health-secondary" />
                <span>Completed Vaccinations</span>
              </h3>
              
              <div className="space-y-4">
                {completedReminders.map((reminder) => (
                  <Card key={reminder.id} className="opacity-75">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold">{reminder.vaccineName}</h4>
                          <p className="text-sm text-muted-foreground">{reminder.ageGroup}</p>
                        </div>
                        <Badge className={getStatusColor(reminder.status)}>
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Completed
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Notification Settings */}
          <Card className="mt-8 bg-gradient-to-r from-health-primary/10 to-health-secondary/10 border-health-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="w-5 h-5 text-health-primary" />
                <span>Reminder Settings</span>
              </CardTitle>
              <CardDescription>
                Configure how and when you want to receive vaccination reminders
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Notification Methods</h4>
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span>Web Notifications</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>SMS Alerts (Coming Soon)</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>WhatsApp Messages (Coming Soon)</span>
                    </label>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Reminder Timing</h4>
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span>7 days before due date</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span>3 days before due date</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span>On due date</span>
                    </label>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" className="w-full">
                Save Notification Preferences
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default VaccinationReminders;