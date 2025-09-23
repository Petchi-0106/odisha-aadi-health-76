import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Ambulance, 
  Heart, 
  Search,
  Navigation,
  AlertTriangle,
  Hospital,
  UserCheck
} from "lucide-react";
import { useState } from "react";
import { useHospitals } from "@/hooks/useHospitals";

const EmergencyServices = () => {
  const [searchLocation, setSearchLocation] = useState("");
  const { data: hospitalsData, isLoading: hospitalsLoading } = useHospitals();

  const emergencyNumbers = [
    {
      service: "Medical Emergency",
      number: "108",
      description: "24/7 ambulance and emergency medical services",
      icon: Ambulance,
      color: "text-health-emergency"
    },
    {
      service: "Fire Emergency",
      number: "101", 
      description: "Fire department emergency response",
      icon: AlertTriangle,
      color: "text-health-warning"
    },
    {
      service: "Police Emergency",
      number: "100",
      description: "Police emergency and crime reporting",
      icon: Phone,
      color: "text-health-primary"
    },
    {
      service: "Women Helpline",
      number: "1091",
      description: "24/7 women's safety and support",
      icon: UserCheck,
      color: "text-health-secondary"
    }
  ];

  const hospitals = hospitalsData || [];

  const doctors = [
    {
      name: "Dr. Rajesh Kumar",
      specialty: "Cardiologist",
      hospital: "AIIMS Bhubaneswar",
      phone: "+91-9861234567",
      experience: "15 years",
      availability: "Mon-Fri: 9 AM - 5 PM",
      rating: 4.8
    },
    {
      name: "Dr. Priya Patel",
      specialty: "Pediatrician", 
      hospital: "Capital Hospital",
      phone: "+91-9861234568",
      experience: "12 years",
      availability: "Mon-Sat: 10 AM - 6 PM",
      rating: 4.6
    },
    {
      name: "Dr. Arun Mohapatra",
      specialty: "General Physician",
      hospital: "Kalinga Hospital", 
      phone: "+91-9861234569",
      experience: "20 years",
      availability: "24/7 Emergency",
      rating: 4.7
    }
  ];

  return (
    <section id="emergency-services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Emergency Services & Healthcare Directory
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Quick access to emergency services, nearby hospitals, and healthcare providers. 
            Get help when you need it most.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="emergency" className="space-y-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="emergency">Emergency Numbers</TabsTrigger>
              <TabsTrigger value="hospitals">Nearby Hospitals</TabsTrigger>
              <TabsTrigger value="doctors">Find Doctors</TabsTrigger>
            </TabsList>

            <TabsContent value="emergency" className="space-y-6">
              {/* Emergency Alert */}
              <Card className="bg-gradient-to-r from-health-emergency/10 to-health-warning/10 border-health-emergency/20">
                <CardContent className="p-6 text-center">
                  <AlertTriangle className="w-12 h-12 text-health-emergency mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-health-emergency">Medical Emergency?</h3>
                  <p className="text-muted-foreground mb-4">
                    For immediate medical emergencies, call 108 for ambulance services.
                  </p>
                  <Button variant="emergency" size="lg" className="text-lg px-8">
                    <Phone className="w-5 h-5 mr-2" />
                    Call 108 Now
                  </Button>
                </CardContent>
              </Card>

              {/* Emergency Numbers Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {emergencyNumbers.map((emergency, index) => (
                  <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-current/10 flex items-center justify-center ${emergency.color}`}>
                        <emergency.icon className={`w-8 h-8 ${emergency.color}`} />
                      </div>
                      <h3 className="font-bold text-lg mb-2">{emergency.service}</h3>
                      <div className="text-3xl font-bold text-health-primary mb-2">{emergency.number}</div>
                      <p className="text-sm text-muted-foreground mb-4">{emergency.description}</p>
                      <Button variant="outline" size="sm" className="w-full">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Additional Emergency Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Heart className="w-5 h-5 text-health-emergency" />
                      <span>What to do in Emergency</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm space-y-2">
                      <p><strong>1. Stay Calm:</strong> Keep yourself and others calm</p>
                      <p><strong>2. Call 108:</strong> Dial emergency services immediately</p>
                      <p><strong>3. Provide Info:</strong> Give clear location and situation details</p>
                      <p><strong>4. First Aid:</strong> Provide basic first aid if trained</p>
                      <p><strong>5. Wait for Help:</strong> Stay with the patient until help arrives</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Navigation className="w-5 h-5 text-health-primary" />
                      <span>Share Your Location</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Help emergency services find you faster by sharing your exact location.
                    </p>
                    <Button variant="health" className="w-full">
                      <MapPin className="w-4 h-4 mr-2" />
                      Share Live Location
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="hospitals" className="space-y-6">
              {/* Search Bar */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex space-x-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search by location, hospital name, or specialty..."
                        value={searchLocation}
                        onChange={(e) => setSearchLocation(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Button variant="health">Search</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Hospitals List */}
              <div className="grid gap-4">
                {hospitalsLoading ? (
                  <div className="text-center py-8">Loading hospitals...</div>
                ) : hospitals.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">No hospitals found.</div>
                ) : (
                  hospitals.map((hospital, index) => (
                    <Card key={hospital.id || index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <Hospital className="w-6 h-6 text-health-primary" />
                              <h3 className="text-xl font-semibold">{hospital.name}</h3>
                              <Badge variant="outline">{hospital.hospital_type}</Badge>
                              <Badge variant="secondary">
                                <Clock className="w-3 h-3 mr-1" />
                                24/7
                              </Badge>
                            </div>
                            
                            <div className="space-y-2 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4" />
                                <span>{hospital.address}</span>
                                {hospital.district && <span className="text-health-primary font-medium">({hospital.district})</span>}
                              </div>
                              {hospital.phone_number && (
                                <div className="flex items-center space-x-2">
                                  <Phone className="w-4 h-4" />
                                  <span>{hospital.phone_number}</span>
                                </div>
                              )}
                              {hospital.emergency_number && (
                                <div className="flex items-center space-x-2">
                                  <AlertTriangle className="w-4 h-4" />
                                  <span>Emergency: {hospital.emergency_number}</span>
                                </div>
                              )}
                            </div>
                            
                            {hospital.services && hospital.services.length > 0 && (
                              <div className="flex items-center space-x-2 mt-3">
                                <span className="text-sm font-medium">Services:</span>
                                <div className="flex space-x-1">
                                  {hospital.services.slice(0, 3).map((service, i) => (
                                    <Badge key={i} variant="outline" className="text-xs">
                                      {service}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex flex-col space-y-2 ml-4">
                            <Button variant="health" size="sm" onClick={() => window.open(`tel:${hospital.phone_number || hospital.emergency_number}`)}>
                              <Phone className="w-4 h-4 mr-1" />
                              Call
                            </Button>
                            {hospital.latitude && hospital.longitude && (
                              <Button variant="outline" size="sm" onClick={() => window.open(`https://maps.google.com?q=${hospital.latitude},${hospital.longitude}`)}>
                                <Navigation className="w-4 h-4 mr-1" />
                                Directions
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="doctors" className="space-y-6">
              {/* Search Bar */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex space-x-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search by doctor name, specialty, or location..."
                        className="pl-10"
                      />
                    </div>
                    <Button variant="health">Search Doctors</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Doctors List */}
              <div className="grid md:grid-cols-2 gap-6">
                {doctors.map((doctor, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-health-primary/10 rounded-full flex items-center justify-center">
                          <UserCheck className="w-8 h-8 text-health-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold">{doctor.name}</h3>
                          <p className="text-health-secondary font-medium">{doctor.specialty}</p>
                          <p className="text-sm text-muted-foreground">{doctor.hospital}</p>
                          
                          <div className="space-y-1 mt-3 text-sm">
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4 text-muted-foreground" />
                              <span>{doctor.availability}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Phone className="w-4 h-4 text-muted-foreground" />
                              <span>{doctor.phone}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-muted-foreground">Experience:</span>
                              <span className="font-medium">{doctor.experience}</span>
                            </div>
                          </div>
                          
                          <div className="flex space-x-2 mt-4">
                            <Button variant="health" size="sm">
                              <Phone className="w-4 h-4 mr-1" />
                              Call
                            </Button>
                            <Button variant="outline" size="sm">
                              Book Appointment
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-gradient-to-r from-health-primary/10 to-health-secondary/10 border-health-primary/20">
                <CardContent className="p-6 text-center">
                  <UserCheck className="w-8 h-8 text-health-primary mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Need Doctor Consultation?</h3>
                  <p className="text-muted-foreground mb-4">
                    Connect with qualified doctors through our AI chatbot for preliminary health assessment.
                  </p>
                  <Button variant="health">Start Medical Consultation</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default EmergencyServices;