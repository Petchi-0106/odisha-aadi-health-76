import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar as CalendarIcon, Clock, MapPin, User, Phone, Plus, Edit, Trash2, Video, AlertCircle, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useSafeLanguage } from "@/contexts/SafeLanguageContext";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

interface Appointment {
  id: string;
  title: string;
  doctor: string;
  hospital: string;
  date: Date;
  time: string;
  duration: string;
  type: 'checkup' | 'consultation' | 'vaccination' | 'followup' | 'emergency';
  mode: 'in-person' | 'telemedicine' | 'phone';
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  location?: string;
  phone?: string;
  reminder: boolean;
}

const AppointmentScheduler = () => {
  const { t } = useSafeLanguage();
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      title: 'Annual Health Checkup',
      doctor: 'Dr. Priya Sharma',
      hospital: 'AIIMS Bhubaneswar',
      date: new Date(2024, 3, 15),
      time: '10:00 AM',
      duration: '45 minutes',
      type: 'checkup',
      mode: 'in-person',
      status: 'confirmed',
      notes: 'Bring previous lab reports',
      location: 'OPD Block A, Room 105',
      phone: '+91-674-2301010',
      reminder: true
    },
    {
      id: '2',
      title: 'COVID-19 Vaccination',
      doctor: 'Vaccination Team',
      hospital: 'Community Health Center',
      date: new Date(2024, 3, 20),
      time: '2:00 PM',
      duration: '30 minutes',
      type: 'vaccination',
      mode: 'in-person',
      status: 'scheduled',
      location: 'Vaccination Center',
      reminder: true
    }
  ]);
  
  const [isBooking, setIsBooking] = useState(false);
  const [newAppointment, setNewAppointment] = useState<Partial<Appointment>>({
    type: 'checkup',
    mode: 'in-person',
    reminder: true,
    date: selectedDate
  });

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM'
  ];

  const doctors = [
    { name: 'Dr. Priya Sharma', specialty: 'General Medicine', hospital: 'AIIMS Bhubaneswar' },
    { name: 'Dr. Rajesh Kumar', specialty: 'Cardiology', hospital: 'SCB Medical College' },
    { name: 'Dr. Sunita Patel', specialty: 'Pediatrics', hospital: 'Kalinga Hospital' },
    { name: 'Dr. Amit Singh', specialty: 'Orthopedics', hospital: 'Apollo Hospital' }
  ];

  const handleBookAppointment = () => {
    if (!newAppointment.title || !newAppointment.doctor || !newAppointment.date || !newAppointment.time) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const appointment: Appointment = {
      id: Date.now().toString(),
      title: newAppointment.title!,
      doctor: newAppointment.doctor!,
      hospital: newAppointment.hospital || '',
      date: newAppointment.date!,
      time: newAppointment.time!,
      duration: newAppointment.duration || '30 minutes',
      type: newAppointment.type as Appointment['type'],
      mode: newAppointment.mode as Appointment['mode'],
      status: 'scheduled',
      notes: newAppointment.notes,
      location: newAppointment.location,
      phone: newAppointment.phone,
      reminder: newAppointment.reminder!
    };

    setAppointments(prev => [...prev, appointment]);
    setNewAppointment({ type: 'checkup', mode: 'in-person', reminder: true, date: selectedDate });
    setIsBooking(false);

    toast({
      title: "Appointment Booked",
      description: `Your appointment with ${appointment.doctor} has been scheduled successfully`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-health-secondary text-white';
      case 'scheduled': return 'bg-health-warning text-white';
      case 'completed': return 'bg-health-primary text-white';
      case 'cancelled': return 'bg-health-emergency text-white';
      default: return 'bg-muted text-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'checkup': return <User className="w-4 h-4" />;
      case 'consultation': return <Video className="w-4 h-4" />;
      case 'vaccination': return <AlertCircle className="w-4 h-4" />;
      case 'followup': return <CheckCircle className="w-4 h-4" />;
      case 'emergency': return <AlertCircle className="w-4 h-4" />;
      default: return <CalendarIcon className="w-4 h-4" />;
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case 'telemedicine': return 'text-health-primary';
      case 'phone': return 'text-health-secondary';
      default: return 'text-health-accent';
    }
  };

  const upcomingAppointments = appointments
    .filter(apt => apt.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  const pastAppointments = appointments
    .filter(apt => apt.date < new Date())
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <section id="appointment-scheduler" className="py-20 bg-gradient-to-br from-health-primary/5 to-health-secondary/5">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('schedule.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Book, manage, and track your medical appointments. Get reminders and connect with healthcare providers across Odisha.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          {/* Quick Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid md:grid-cols-4 gap-4 mb-8"
          >
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <CalendarIcon className="w-6 h-6 text-health-primary" />
                </div>
                <p className="text-2xl font-bold text-health-primary">{upcomingAppointments.length}</p>
                <p className="text-sm text-muted-foreground">{t('schedule.upcoming')}</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="w-6 h-6 text-health-secondary" />
                </div>
                <p className="text-2xl font-bold text-health-secondary">
                  {appointments.filter(a => a.status === 'confirmed').length}
                </p>
                <p className="text-sm text-muted-foreground">Confirmed</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <Video className="w-6 h-6 text-health-accent" />
                </div>
                <p className="text-2xl font-bold text-health-accent">
                  {appointments.filter(a => a.mode === 'telemedicine').length}
                </p>
                <p className="text-sm text-muted-foreground">Telemedicine</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="w-6 h-6 text-health-warning" />
                </div>
                <p className="text-2xl font-bold text-health-warning">
                  {appointments.filter(a => a.reminder).length}
                </p>
                <p className="text-sm text-muted-foreground">With Reminders</p>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calendar & Quick Booking */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1 space-y-6"
            >
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Calendar</span>
                    <Dialog open={isBooking} onOpenChange={setIsBooking}>
                      <DialogTrigger asChild>
                        <Button variant="health" size="sm">
                          <Plus className="w-4 h-4 mr-2" />
                          {t('schedule.book_new')}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Book New Appointment</DialogTitle>
                          <DialogDescription>
                            Schedule your medical appointment with healthcare providers
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="space-y-6 pt-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="appointment-type">Appointment Type</Label>
                              <Select 
                                value={newAppointment.type} 
                                onValueChange={(value) => setNewAppointment(prev => ({ ...prev, type: value as Appointment['type'] }))}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="checkup">Health Checkup</SelectItem>
                                  <SelectItem value="consultation">Consultation</SelectItem>
                                  <SelectItem value="vaccination">Vaccination</SelectItem>
                                  <SelectItem value="followup">Follow-up</SelectItem>
                                  <SelectItem value="emergency">Emergency</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <div>
                              <Label htmlFor="appointment-mode">Mode</Label>
                              <Select 
                                value={newAppointment.mode} 
                                onValueChange={(value) => setNewAppointment(prev => ({ ...prev, mode: value as Appointment['mode'] }))}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="in-person">In-Person</SelectItem>
                                  <SelectItem value="telemedicine">Telemedicine</SelectItem>
                                  <SelectItem value="phone">Phone Call</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          
                          <div>
                            <Label htmlFor="appointment-title">Appointment Title</Label>
                            <Input
                              id="appointment-title"
                              placeholder="e.g., Annual Health Checkup"
                              value={newAppointment.title || ''}
                              onChange={(e) => setNewAppointment(prev => ({ ...prev, title: e.target.value }))}
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="doctor">Doctor/Specialist</Label>
                            <Select 
                              value={newAppointment.doctor} 
                              onValueChange={(value) => {
                                const doctor = doctors.find(d => d.name === value);
                                setNewAppointment(prev => ({ 
                                  ...prev, 
                                  doctor: value,
                                  hospital: doctor?.hospital || ''
                                }));
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select a doctor" />
                              </SelectTrigger>
                              <SelectContent>
                                {doctors.map((doctor) => (
                                  <SelectItem key={doctor.name} value={doctor.name}>
                                    {doctor.name} - {doctor.specialty}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Date</Label>
                              <Calendar
                                mode="single"
                                selected={newAppointment.date}
                                onSelect={(date) => setNewAppointment(prev => ({ ...prev, date }))}
                                disabled={(date) => date < new Date()}
                                className="rounded-md border w-full"
                              />
                            </div>
                            
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="time">Time</Label>
                                <Select 
                                  value={newAppointment.time} 
                                  onValueChange={(value) => setNewAppointment(prev => ({ ...prev, time: value }))}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select time" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {timeSlots.map((slot) => (
                                      <SelectItem key={slot} value={slot}>
                                        {slot}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              
                              <div>
                                <Label htmlFor="duration">Duration</Label>
                                <Select 
                                  value={newAppointment.duration} 
                                  onValueChange={(value) => setNewAppointment(prev => ({ ...prev, duration: value }))}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select duration" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="15 minutes">15 minutes</SelectItem>
                                    <SelectItem value="30 minutes">30 minutes</SelectItem>
                                    <SelectItem value="45 minutes">45 minutes</SelectItem>
                                    <SelectItem value="60 minutes">1 hour</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <Label htmlFor="notes">Notes (Optional)</Label>
                            <Textarea
                              id="notes"
                              placeholder="Any specific concerns or instructions"
                              value={newAppointment.notes || ''}
                              onChange={(e) => setNewAppointment(prev => ({ ...prev, notes: e.target.value }))}
                            />
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="reminder"
                              checked={newAppointment.reminder}
                              onChange={(e) => setNewAppointment(prev => ({ ...prev, reminder: e.target.checked }))}
                              className="rounded"
                            />
                            <Label htmlFor="reminder">Send appointment reminders</Label>
                          </div>
                          
                          <div className="flex justify-end space-x-2 pt-4">
                            <Button variant="outline" onClick={() => setIsBooking(false)}>
                              Cancel
                            </Button>
                            <Button variant="health" onClick={handleBookAppointment}>
                              Book Appointment
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border w-full"
                  />
                </CardContent>
              </Card>
            </motion.div>

            {/* Appointments List */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-2"
            >
              <Tabs defaultValue="upcoming" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="upcoming">{t('schedule.upcoming')}</TabsTrigger>
                  <TabsTrigger value="past">Past Appointments</TabsTrigger>
                </TabsList>

                <TabsContent value="upcoming" className="space-y-4">
                  <AnimatePresence>
                    {upcomingAppointments.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Card>
                          <CardContent className="p-8 text-center">
                            <CalendarIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No Upcoming Appointments</h3>
                            <p className="text-muted-foreground">
                              You have no scheduled appointments. Book your next appointment to stay healthy!
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ) : (
                      upcomingAppointments.map((appointment, index) => (
                        <motion.div
                          key={appointment.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-health-primary">
                            <CardContent className="p-6">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-3 mb-3">
                                    <Badge className={getStatusColor(appointment.status)}>
                                      <span className="mr-2">{getTypeIcon(appointment.type)}</span>
                                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                                    </Badge>
                                    <span className={`text-sm font-medium ${getModeColor(appointment.mode)}`}>
                                      {appointment.mode.charAt(0).toUpperCase() + appointment.mode.slice(1)}
                                    </span>
                                  </div>
                                  
                                  <h3 className="text-xl font-semibold mb-2">{appointment.title}</h3>
                                  
                                  <div className="space-y-2 text-sm text-muted-foreground">
                                    <div className="flex items-center space-x-2">
                                      <User className="w-4 h-4" />
                                      <span>{appointment.doctor}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <CalendarIcon className="w-4 h-4" />
                                      <span>{appointment.date.toLocaleDateString()} at {appointment.time}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Clock className="w-4 h-4" />
                                      <span>Duration: {appointment.duration}</span>
                                    </div>
                                    {appointment.location && (
                                      <div className="flex items-center space-x-2">
                                        <MapPin className="w-4 h-4" />
                                        <span>{appointment.location}</span>
                                      </div>
                                    )}
                                    {appointment.phone && (
                                      <div className="flex items-center space-x-2">
                                        <Phone className="w-4 h-4" />
                                        <span>{appointment.phone}</span>
                                      </div>
                                    )}
                                  </div>
                                  
                                  {appointment.notes && (
                                    <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                                      <p className="text-sm">{appointment.notes}</p>
                                    </div>
                                  )}
                                </div>
                                
                                <div className="flex flex-col space-y-2 ml-4">
                                  <Button variant="outline" size="sm">
                                    <Edit className="w-4 h-4 mr-1" />
                                    Edit
                                  </Button>
                                  {appointment.mode === 'telemedicine' && (
                                    <Button variant="health" size="sm">
                                      <Video className="w-4 h-4 mr-1" />
                                      Join Call
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </TabsContent>

                <TabsContent value="past" className="space-y-4">
                  <AnimatePresence>
                    {pastAppointments.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Card>
                          <CardContent className="p-8 text-center">
                            <CheckCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No Past Appointments</h3>
                            <p className="text-muted-foreground">
                              Your appointment history will appear here.
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ) : (
                      pastAppointments.map((appointment, index) => (
                        <motion.div
                          key={appointment.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <Card className="hover:shadow-md transition-shadow opacity-75">
                            <CardContent className="p-6">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-semibold">{appointment.title}</h4>
                                  <p className="text-sm text-muted-foreground">{appointment.doctor}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {appointment.date.toLocaleDateString()} at {appointment.time}
                                  </p>
                                </div>
                                <Badge className={getStatusColor(appointment.status)}>
                                  {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentScheduler;