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

  console.log('AppointmentScheduler rendered, isBooking:', isBooking);

  return (
    <section id="appointment-scheduler" className="py-16 bg-gradient-to-br from-health-primary/5 to-health-secondary/5"
      onClick={() => console.log('Section clicked')}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-health-primary to-health-secondary bg-clip-text text-transparent">
            {t('schedule.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('schedule.subtitle')}
          </p>
        </motion.div>

        {/* Quick Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Quick Overview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-gradient-to-br from-health-primary/10 to-health-primary/5">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-4 w-12 h-12 mx-auto bg-health-primary/20 rounded-full group-hover:bg-health-primary/30 transition-colors">
                  <CalendarIcon className="w-6 h-6 text-health-primary" />
                </div>
                <p className="text-3xl font-bold text-health-primary mb-2">{upcomingAppointments.length}</p>
                <p className="text-sm font-medium text-muted-foreground">{t('schedule.upcoming')}</p>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-gradient-to-br from-health-secondary/10 to-health-secondary/5">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-4 w-12 h-12 mx-auto bg-health-secondary/20 rounded-full group-hover:bg-health-secondary/30 transition-colors">
                  <CheckCircle className="w-6 h-6 text-health-secondary" />
                </div>
                <p className="text-3xl font-bold text-health-secondary mb-2">
                  {appointments.filter(a => a.status === 'confirmed').length}
                </p>
                <p className="text-sm font-medium text-muted-foreground">{t('schedule.confirmed')}</p>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-gradient-to-br from-health-accent/10 to-health-accent/5">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-4 w-12 h-12 mx-auto bg-health-accent/20 rounded-full group-hover:bg-health-accent/30 transition-colors">
                  <Video className="w-6 h-6 text-health-accent" />
                </div>
                <p className="text-3xl font-bold text-health-accent mb-2">
                  {appointments.filter(a => a.mode === 'telemedicine').length}
                </p>
                <p className="text-sm font-medium text-muted-foreground">{t('schedule.telemedicine')}</p>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-gradient-to-br from-health-warning/10 to-health-warning/5">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-4 w-12 h-12 mx-auto bg-health-warning/20 rounded-full group-hover:bg-health-warning/30 transition-colors">
                  <Clock className="w-6 h-6 text-health-warning" />
                </div>
                <p className="text-3xl font-bold text-health-warning mb-2">
                  {appointments.filter(a => a.reminder).length}
                </p>
                <p className="text-sm font-medium text-muted-foreground">{t('schedule.with_reminders')}</p>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Main Content Section */}
        <div className="grid xl:grid-cols-5 lg:grid-cols-3 gap-8">
          {/* Calendar & Booking Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="xl:col-span-2 lg:col-span-1 space-y-6"
          >
            {/* Quick Booking Button */}
            <Card className="border-0 bg-gradient-to-r from-health-primary to-health-secondary text-white">
              <CardContent className="p-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-4">Book New Appointment</h3>
                  <Dialog open={isBooking} onOpenChange={setIsBooking}>
                    <DialogTrigger asChild>
                      <Button 
                        variant="secondary" 
                        size="lg" 
                        className="w-full"
                        onClick={(e) => {
                          console.log('Button clicked, opening dialog');
                          console.log('Current isBooking state:', isBooking);
                          setIsBooking(true);
                        }}
                      >
                        <Plus className="w-5 h-5 mr-2" />
                        {t('schedule.book_new')}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto bg-white dark:bg-gray-800 border-2 border-gray-300 shadow-xl z-[100] fixed">
                      <div className="p-4 bg-blue-100 mb-4 rounded">
                        <p>Debug: Dialog is open and rendering</p>
                      </div>
                      <DialogHeader>
                        <DialogTitle>Book New Appointment</DialogTitle>
                        <DialogDescription>
                          Fill in the details below to schedule your appointment with a healthcare provider.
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
                </div>
              </CardContent>
            </Card>

            {/* Calendar Card */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold text-center">{t('schedule.calendar')}</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-lg w-full mx-auto"
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* Appointments Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="xl:col-span-3 lg:col-span-2"
          >
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl font-bold">Your Appointments</CardTitle>
                <CardDescription>Manage your upcoming and past appointments</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <Tabs defaultValue="upcoming" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-2 mb-8">
                    <TabsTrigger value="upcoming" className="text-base font-medium">{t('schedule.upcoming')}</TabsTrigger>
                    <TabsTrigger value="past" className="text-base font-medium">Past Appointments</TabsTrigger>
                  </TabsList>

                  <TabsContent value="upcoming" className="space-y-6">
                    <AnimatePresence>
                      {upcomingAppointments.length === 0 ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Card className="border-2 border-dashed border-muted bg-muted/20">
                            <CardContent className="p-12 text-center">
                              <CalendarIcon className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
                              <h3 className="text-2xl font-semibold mb-4">No Upcoming Appointments</h3>
                              <p className="text-lg text-muted-foreground mb-6 max-w-md mx-auto">
                                You have no scheduled appointments. Book your next appointment to stay healthy!
                              </p>
                              <Button variant="health" size="lg" onClick={() => setIsBooking(true)}>
                                <Plus className="w-5 h-5 mr-2" />
                                Book Your First Appointment
                              </Button>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ) : (
                        <div className="space-y-4">
                          {upcomingAppointments.map((appointment, index) => (
                            <motion.div
                              key={appointment.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                              <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-health-primary bg-gradient-to-r from-white to-health-primary/5">
                                <CardContent className="p-6">
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <div className="flex items-center space-x-3 mb-4">
                                        <Badge className={`${getStatusColor(appointment.status)} px-3 py-1`}>
                                          <span className="mr-2">{getTypeIcon(appointment.type)}</span>
                                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                                        </Badge>
                                        <span className={`text-sm font-semibold px-3 py-1 rounded-full bg-muted/50 ${getModeColor(appointment.mode)}`}>
                                          {appointment.mode.charAt(0).toUpperCase() + appointment.mode.slice(1)}
                                        </span>
                                      </div>
                                      
                                      <h3 className="text-2xl font-bold mb-4 text-foreground">{appointment.title}</h3>
                                      
                                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                                        <div className="space-y-3">
                                          <div className="flex items-center space-x-3">
                                            <User className="w-5 h-5 text-health-primary" />
                                            <span className="font-medium">{appointment.doctor}</span>
                                          </div>
                                          <div className="flex items-center space-x-3">
                                            <CalendarIcon className="w-5 h-5 text-health-primary" />
                                            <span>{appointment.date.toLocaleDateString()} at {appointment.time}</span>
                                          </div>
                                          <div className="flex items-center space-x-3">
                                            <Clock className="w-5 h-5 text-health-primary" />
                                            <span>Duration: {appointment.duration}</span>
                                          </div>
                                        </div>
                                        
                                        <div className="space-y-3">
                                          {appointment.location && (
                                            <div className="flex items-center space-x-3">
                                              <MapPin className="w-5 h-5 text-health-primary" />
                                              <span>{appointment.location}</span>
                                            </div>
                                          )}
                                          {appointment.phone && (
                                            <div className="flex items-center space-x-3">
                                              <Phone className="w-5 h-5 text-health-primary" />
                                              <span>{appointment.phone}</span>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                      
                                      {appointment.notes && (
                                        <div className="mt-4 p-4 bg-health-primary/10 rounded-lg border border-health-primary/20">
                                          <p className="text-sm font-medium text-muted-foreground">{appointment.notes}</p>
                                        </div>
                                      )}
                                    </div>
                                    
                                    <div className="flex flex-col space-y-3 ml-6">
                                      <Button variant="outline" size="sm" className="whitespace-nowrap">
                                        <Edit className="w-4 h-4 mr-2" />
                                        Edit
                                      </Button>
                                      {appointment.mode === 'telemedicine' && (
                                        <Button variant="health" size="sm" className="whitespace-nowrap">
                                          <Video className="w-4 h-4 mr-2" />
                                          Join Call
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </AnimatePresence>
                  </TabsContent>

                  <TabsContent value="past" className="space-y-6">
                    <AnimatePresence>
                      {pastAppointments.length === 0 ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Card className="border-2 border-dashed border-muted bg-muted/20">
                            <CardContent className="p-12 text-center">
                              <CheckCircle className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
                              <h3 className="text-2xl font-semibold mb-4">No Past Appointments</h3>
                              <p className="text-lg text-muted-foreground">
                                Your appointment history will appear here.
                              </p>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ) : (
                        <div className="space-y-4">
                          {pastAppointments.map((appointment, index) => (
                            <motion.div
                              key={appointment.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                              <Card className="hover:shadow-md transition-shadow opacity-75 bg-muted/30">
                                <CardContent className="p-6">
                                  <div className="flex items-center justify-between">
                                    <div className="space-y-2">
                                      <h4 className="text-lg font-semibold">{appointment.title}</h4>
                                      <p className="text-sm text-muted-foreground font-medium">{appointment.doctor}</p>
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
                          ))}
                        </div>
                      )}
                    </AnimatePresence>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentScheduler;