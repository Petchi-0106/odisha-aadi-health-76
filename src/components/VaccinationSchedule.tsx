import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, Syringe, Baby, Users, Shield, Search } from "lucide-react";
import { useState } from "react";
import { useVaccines } from "@/hooks/useVaccines";

const VaccinationSchedule = () => {
  const [childAge, setChildAge] = useState("");
  const [selectedAge, setSelectedAge] = useState("newborn");
  const [vaccineSearch, setVaccineSearch] = useState("");
  const { data: vaccinesData, isLoading: vaccinesLoading } = useVaccines();

  const schedules = {
    newborn: [
      { vaccine: "BCG", age: "At birth", description: "Protects against tuberculosis", status: "due" },
      { vaccine: "Hepatitis B", age: "Within 24 hours", description: "Prevents Hepatitis B infection", status: "due" },
      { vaccine: "OPV (0)", age: "At birth", description: "Oral Polio Vaccine", status: "due" }
    ],
    infant: [
      { vaccine: "DPT-1", age: "6 weeks", description: "Diphtheria, Pertussis, Tetanus", status: "upcoming" },
      { vaccine: "OPV-1", age: "6 weeks", description: "Oral Polio Vaccine", status: "upcoming" },
      { vaccine: "Hepatitis B-1", age: "6 weeks", description: "Hepatitis B protection", status: "upcoming" },
      { vaccine: "DPT-2", age: "10 weeks", description: "Second dose DPT", status: "future" },
      { vaccine: "OPV-2", age: "10 weeks", description: "Second dose OPV", status: "future" }
    ],
    adult: [
      { vaccine: "COVID-19", age: "18+ years", description: "COVID-19 protection", status: "due" },
      { vaccine: "Tetanus", age: "Every 10 years", description: "Tetanus protection", status: "upcoming" },
      { vaccine: "Hepatitis B", age: "If not vaccinated", description: "For high-risk individuals", status: "optional" }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "due": return "bg-health-emergency text-white";
      case "upcoming": return "bg-health-warning text-white";
      case "future": return "bg-health-secondary text-white";
      case "optional": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const upcomingReminders = [
    {
      name: "Ravi Kumar's DPT-2",
      date: "March 25, 2024",
      time: "10:00 AM",
      location: "PHC Bhubaneswar",
      type: "Second dose"
    },
    {
      name: "Priya Singh's MMR",
      date: "March 28, 2024", 
      time: "2:00 PM",
      location: "CHC Cuttack",
      type: "First dose"
    },
    {
      name: "Adult COVID Booster",
      date: "April 2, 2024",
      time: "11:00 AM", 
      location: "District Hospital",
      type: "Booster dose"
    }
  ];

  return (
    <section id="vaccination-schedule" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Vaccination Schedules & Reminders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay up-to-date with vaccination schedules for all age groups. 
            Get personalized reminders and track vaccination history.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="schedule" className="space-y-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="schedule">Vaccination Schedule</TabsTrigger>
              <TabsTrigger value="reminders">My Reminders</TabsTrigger>
              <TabsTrigger value="tracker">Track Vaccination</TabsTrigger>
            </TabsList>

            <TabsContent value="schedule" className="space-y-6">
              {/* Age Group Selector */}
              <div className="grid md:grid-cols-3 gap-4">
                <Card 
                  className={`cursor-pointer transition-all ${selectedAge === 'newborn' ? 'ring-2 ring-health-primary bg-health-primary/5' : 'hover:shadow-md'}`}
                  onClick={() => setSelectedAge('newborn')}
                >
                  <CardContent className="p-4 text-center">
                    <Baby className="w-8 h-8 text-health-primary mx-auto mb-2" />
                    <h3 className="font-semibold">Newborn</h3>
                    <p className="text-sm text-muted-foreground">0-6 weeks</p>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all ${selectedAge === 'infant' ? 'ring-2 ring-health-secondary bg-health-secondary/5' : 'hover:shadow-md'}`}
                  onClick={() => setSelectedAge('infant')}
                >
                  <CardContent className="p-4 text-center">
                    <Syringe className="w-8 h-8 text-health-secondary mx-auto mb-2" />
                    <h3 className="font-semibold">Infant</h3>
                    <p className="text-sm text-muted-foreground">6 weeks - 2 years</p>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all ${selectedAge === 'adult' ? 'ring-2 ring-health-accent bg-health-accent/5' : 'hover:shadow-md'}`}
                  onClick={() => setSelectedAge('adult')}
                >
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-health-accent mx-auto mb-2" />
                    <h3 className="font-semibold">Adult</h3>
                    <p className="text-sm text-muted-foreground">18+ years</p>
                  </CardContent>
                </Card>
              </div>

              {/* Vaccine Search Bar */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search vaccines by name, disease, or age group..."
                    value={vaccineSearch}
                    onChange={(e) => setVaccineSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Vaccination List */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold capitalize">
                  {vaccineSearch ? `Search Results for "${vaccineSearch}"` : `${selectedAge} Vaccination Schedule`}
                </h3>
                <div className="grid gap-4">
                  {vaccinesLoading ? (
                    <div className="text-center py-8">Loading vaccination data...</div>
                  ) : vaccinesData && Array.isArray(vaccinesData) && vaccinesData.length > 0 ? (
                    // Show real vaccine data filtered by age group and search term
                    vaccinesData
                      .filter((vaccine: any) => {
                        if (!vaccine || typeof vaccine !== 'object') return false;
                        
                        // Search filter
                        if (vaccineSearch) {
                          const searchTerm = vaccineSearch.toLowerCase();
                          const name = (vaccine.name || '').toLowerCase();
                          const description = (vaccine.description || '').toLowerCase();
                          const ageGroup = (vaccine.age_group || '').toLowerCase();
                          const disease = (vaccine.disease_prevented || '').toLowerCase();
                          
                          if (!name.includes(searchTerm) && 
                              !description.includes(searchTerm) && 
                              !ageGroup.includes(searchTerm) && 
                              !disease.includes(searchTerm)) {
                            return false;
                          }
                        }
                        
                        // Age group filter (only if not searching)
                        if (!vaccineSearch) {
                          const ageGroup = vaccine.age_group || '';
                          if (selectedAge === "newborn") return ageGroup.toLowerCase().includes("birth") || ageGroup.toLowerCase().includes("newborn");
                          if (selectedAge === "infant") return ageGroup.toLowerCase().includes("infant") || ageGroup.toLowerCase().includes("child") || ageGroup.toLowerCase().includes("weeks") || ageGroup.toLowerCase().includes("months");
                          if (selectedAge === "adult") return ageGroup.toLowerCase().includes("adult") || ageGroup.toLowerCase().includes("18");
                        }
                        
                        return true;
                      })
                      .map((vaccination: any, index: number) => (
                        <Card key={vaccination.id || index} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-start space-x-4">
                                <div className="w-10 h-10 bg-health-primary/10 rounded-lg flex items-center justify-center">
                                  <Syringe className="w-5 h-5 text-health-primary" />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-lg">{vaccination.name || 'Unknown Vaccine'}</h4>
                                  <p className="text-sm text-muted-foreground mb-1">{vaccination.description || 'No description available'}</p>
                                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                    <Clock className="w-4 h-4" />
                                    <span>Age group: {vaccination.age_group || 'Not specified'}</span>
                                  </div>
                                  {vaccination.doses_required && vaccination.doses_required > 1 && (
                                    <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                                      <Syringe className="w-4 h-4" />
                                      <span>{vaccination.doses_required} doses required</span>
                                      {vaccination.interval_days && <span>({vaccination.interval_days} days interval)</span>}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <Badge className="bg-health-secondary text-white">
                                  AVAILABLE
                                </Badge>
                                <Button variant="outline" size="sm">
                                  Set Reminder
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                  ) : (
                    // Fallback to static data if no real data available
                    schedules[selectedAge].map((vaccination, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-start space-x-4">
                              <div className="w-10 h-10 bg-health-primary/10 rounded-lg flex items-center justify-center">
                                <Syringe className="w-5 h-5 text-health-primary" />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-lg">{vaccination.vaccine}</h4>
                                <p className="text-sm text-muted-foreground mb-1">{vaccination.description}</p>
                                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                  <Clock className="w-4 h-4" />
                                  <span>Recommended at: {vaccination.age}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <Badge className={getStatusColor(vaccination.status)}>
                                {vaccination.status.toUpperCase()}
                              </Badge>
                              <Button variant="outline" size="sm">
                                Set Reminder
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reminders" className="space-y-6">
              <div className="grid gap-4">
                <h3 className="text-xl font-semibold">Upcoming Vaccination Reminders</h3>
                {upcomingReminders.map((reminder, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-health-warning/10 rounded-lg flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-health-warning" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{reminder.name}</h4>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                              <span>{reminder.date}</span>
                              <span>{reminder.time}</span>
                              <span>{reminder.location}</span>
                            </div>
                            <Badge variant="outline" className="mt-2">
                              {reminder.type}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">Reschedule</Button>
                          <Button variant="health" size="sm">Confirm</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-gradient-to-r from-health-secondary/10 to-health-primary/10 border-health-secondary/20">
                <CardContent className="p-6 text-center">
                  <Shield className="w-8 h-8 text-health-secondary mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2">SMS & WhatsApp Reminders</h3>
                  <p className="text-muted-foreground mb-4">
                    Get automatic reminders via SMS and WhatsApp before vaccination due dates.
                  </p>
                  <Button variant="secondary">Enable Auto Reminders</Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tracker" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Add New Vaccination Record</CardTitle>
                  <CardDescription>
                    Track vaccination history for family members and get personalized recommendations.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="Enter full name" />
                    </div>
                    <div>
                      <Label htmlFor="age">Age / Date of Birth</Label>
                      <Input 
                        id="age" 
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                        placeholder="Enter age or DOB" 
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="vaccine">Vaccine Name</Label>
                      <Input id="vaccine" placeholder="e.g., DPT-1, COVID-19" />
                    </div>
                    <div>
                      <Label htmlFor="date">Vaccination Date</Label>
                      <Input id="date" type="date" />
                    </div>
                  </div>
                  <Button variant="health" className="w-full">
                    Add Vaccination Record
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Vaccination History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Syringe className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No vaccination records found.</p>
                    <p className="text-sm">Add your first vaccination record above to get started.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default VaccinationSchedule;