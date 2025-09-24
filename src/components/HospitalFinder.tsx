import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, MapPin, Phone, Ambulance, Clock, Star, ArrowLeft, Home, Filter, SortAsc, Map, Mic, MicOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./Header";
import HospitalsMap from "./HospitalsMap";
import { useVoiceRecognition } from "@/hooks/useVoiceRecognition";
import { useSafeLanguage } from "@/contexts/SafeLanguageContext";

interface Hospital {
  name: string;
  location: string;
  district: string;
  state: string;
  category: string;
  care_type: string;
  specialties: string;
  facilities: string;
  phone: string;
  mobile: string;
  emergency: string;
  ambulance: string;
  address: string;
  coordinates: string;
  beds: string;
  emergency_services: string;
}

const HospitalFinder = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [district, setDistrict] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(false);
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [activeSearchField, setActiveSearchField] = useState<'location' | 'district' | 'specialty' | null>(null);

  const location = useLocation();
  const isStandalone = location.pathname === '/hospitals';
  const { language } = useSafeLanguage();

  const { 
    isListening, 
    transcript, 
    startListening, 
    stopListening, 
    clearTranscript,
    isSupported: voiceSupported 
  } = useVoiceRecognition();

  // Handle voice transcript
  useEffect(() => {
    if (transcript && !isListening && activeSearchField) {
      switch (activeSearchField) {
        case 'location':
          setSearchQuery(transcript);
          break;
        case 'district':
          setDistrict(transcript);
          break;
        case 'specialty':
          setSpecialty(transcript);
          break;
      }
      clearTranscript();
      setActiveSearchField(null);
    }
  }, [transcript, isListening, activeSearchField, clearTranscript]);

  const searchHospitals = async () => {
    if (!searchQuery && !district && !specialty) {
      toast.error("Please enter search criteria");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('hospital-search', {
        body: {
          district: district || searchQuery,
          specialty: specialty,
          location: searchQuery,
          emergency_only: emergencyOnly,
          state: ''
        }
      });

      if (error) throw error;

      if (data?.success && Array.isArray(data.hospitals)) {
        if (data.hospitals.length > 0) {
          setHospitals(data.hospitals || []);
          toast.success(`Found ${data.total_found} hospitals`);
        } else {
          // Fallback: parse local CSV on the client
          const csvHospitals = await fallbackSearchFromCSV({
            location: searchQuery,
            district: district || searchQuery,
            specialty,
            emergency_only: emergencyOnly,
          });
          setHospitals(csvHospitals);
          toast[csvHospitals.length ? 'success' : 'info'](
            csvHospitals.length ? `Found ${csvHospitals.length} hospitals (CSV fallback)` : 'No hospitals found'
          );
        }
      } else {
        throw new Error(data?.message || 'Search failed');
      }
    } catch (error) {
      console.error('Hospital search error:', error);
      // Fallback on error too
      try {
        const csvHospitals = await fallbackSearchFromCSV({
          location: searchQuery,
          district: district || searchQuery,
          specialty,
          emergency_only: emergencyOnly,
        });
        setHospitals(csvHospitals);
        toast[csvHospitals.length ? 'success' : 'error'](
          csvHospitals.length ? `Found ${csvHospitals.length} hospitals (CSV fallback)` : 'Failed to search hospitals. Please try again.'
        );
      } catch (e) {
        console.error('CSV fallback error:', e);
        toast.error('Failed to search hospitals. Please try again.');
        setHospitals([]);
      }
    } finally {
      setLoading(false);
    }
  };

  // Client-side CSV fallback parser and filter
  const fallbackSearchFromCSV = async (filters: {
    district?: string;
    specialty?: string;
    location?: string;
    emergency_only?: boolean;
  }): Promise<Hospital[]> => {
    try {
      const res = await fetch('/data/hospitals_data.csv', { cache: 'no-store' });
      if (!res.ok) throw new Error('CSV not found');
      const csvText = await res.text();
      const lines = csvText.split('\n').filter(l => l.trim());
      if (lines.length <= 1) return [];

      const parseCSVLine = (line: string): string[] => {
        const values: string[] = [];
        let current = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (ch === '"') {
            inQuotes = !inQuotes;
          } else if (ch === ',' && !inQuotes) {
            values.push(current.trim());
            current = '';
          } else {
            current += ch;
          }
        }
        values.push(current.trim());
        return values;
      };

      const hospitals: Hospital[] = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCSVLine(lines[i]);
        if (cols.length < 3) continue;
        const name = cols[0]?.replace(/"/g, '').trim();
        const address = cols[1]?.replace(/"/g, '').trim();
        const city = cols[2]?.replace(/"/g, '').trim();
        if (!name) continue;

        const phoneMatch = address?.match(/(\d{2,4}[-\s]?\d{6,8}|\d{10,12})/g);
        const phone = phoneMatch ? phoneMatch[0] : '';
        const cleanAddress = address?.replace(/Tel\.?\s*No\.?\s*[\d\s-\(\)]+/gi, '').replace(/Mob\.?\s*No\.?\s*[\d\s-\(\)]+/gi, '').trim();

        const derivedState = city?.toLowerCase().includes('delhi') ? 'Delhi' :
          city?.toLowerCase().includes('mumbai') ? 'Maharashtra' :
          city?.toLowerCase().includes('hyderabad') ? 'Telangana' :
          city?.toLowerCase().includes('chennai') ? 'Tamil Nadu' :
          city?.toLowerCase().includes('pune') ? 'Maharashtra' :
          city?.toLowerCase().includes('bengaluru') || city?.toLowerCase().includes('bangalore') ? 'Karnataka' :
          'India';

        const lowerName = name.toLowerCase();
        const category = lowerName.includes('eye') ? 'Eye Care' :
          lowerName.includes('dental') ? 'Dental Care' :
          lowerName.includes('diagnostic') ? 'Diagnostic Center' :
          lowerName.includes('hospital') ? 'General Hospital' : 'Healthcare Center';

        const specialties = lowerName.includes('eye') ? 'Ophthalmology' :
          lowerName.includes('dental') ? 'Dentistry' :
          lowerName.includes('cancer') ? 'Oncology' :
          lowerName.includes('maternity') ? 'Obstetrics & Gynecology' :
          lowerName.includes('diagnostic') ? 'Diagnostic Services' : 'General Medicine';

        hospitals.push({
          name,
          location: city || '',
          district: city || '',
          state: derivedState,
          category,
          care_type: 'Specialized',
          specialties,
          facilities: 'OPD, Consultation',
          phone,
          mobile: phone,
          emergency: phone,
          ambulance: '',
          address: cleanAddress || address || '',
          coordinates: '',
          beds: '',
          emergency_services: lowerName.includes('emergency') ? 'Yes' : ''
        });
      }

      // Apply filters (case-insensitive)
      const matches = hospitals.filter(h => {
        const byDistrict = filters.district ? (
          h.district?.toLowerCase().includes(filters.district.toLowerCase()) ||
          h.location?.toLowerCase().includes(filters.district.toLowerCase()) ||
          h.address?.toLowerCase().includes(filters.district.toLowerCase()) ||
          h.name?.toLowerCase().includes(filters.district.toLowerCase())
        ) : true;
        const byLocation = filters.location ? (
          h.location?.toLowerCase().includes(filters.location.toLowerCase()) ||
          h.district?.toLowerCase().includes(filters.location.toLowerCase()) ||
          h.address?.toLowerCase().includes(filters.location.toLowerCase())
        ) : true;
        const bySpec = filters.specialty ? (
          h.specialties?.toLowerCase().includes(filters.specialty.toLowerCase()) ||
          h.category?.toLowerCase().includes(filters.specialty.toLowerCase()) ||
          h.name?.toLowerCase().includes(filters.specialty.toLowerCase()) ||
          // Include general hospitals for common medical specialties
          (filters.specialty && ['cardiology', 'orthopedics', 'neurology', 'pediatrics', 'gynecology', 'dermatology', 'psychiatry', 'urology', 'oncology', 'medicine'].some(s => 
            filters.specialty.toLowerCase().includes(s) && (
              h.category?.toLowerCase().includes('hospital') ||
              h.specialties?.toLowerCase().includes('general') ||
              h.specialties?.toLowerCase().includes('medicine') ||
              h.care_type?.toLowerCase().includes('multi') ||
              h.care_type?.toLowerCase().includes('super')
            )
          ))
        ) : true;
        const byEmerg = filters.emergency_only ? !!h.emergency : true;
        return byDistrict && byLocation && bySpec && byEmerg;
      });

      return matches.slice(0, 50);
    } catch (e) {
      console.error('CSV fallback failed:', e);
      return [];
    }
  };

  const callHospital = (phone: string) => {
    if (phone) {
      window.open(`tel:${phone}`, '_self');
    } else {
      toast.error("Phone number not available");
    }
  };

  const getDirections = (coordinates: string, address: string) => {
    if (coordinates) {
      const [lat, lng] = coordinates.split(',').map(coord => coord.trim());
      window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
    } else if (address) {
      window.open(`https://www.google.com/maps/search/${encodeURIComponent(address)}`, '_blank');
    } else {
      toast.error("Location not available");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {isStandalone && <Header />}
      <section id="hospital-finder" className="py-16 bg-gradient-to-br from-health-primary/5 via-health-secondary/5 to-health-accent/5">
        <div className="container mx-auto px-4">
          {/* Page Header with Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <MapPin className="w-8 h-8 text-health-primary animate-bounce" />
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-health-primary to-health-secondary bg-clip-text text-transparent">
                Find Nearby Hospitals
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Search for hospitals, emergency services, and specialized care
            </p>
            
            {/* Quick Navigation */}
            <div className="flex items-center justify-center space-x-4 mt-6">
              <Link to="/">
                <Button variant="outline" className="flex items-center space-x-2 hover:bg-health-primary hover:text-white transition-all">
                  <Home className="w-4 h-4" />
                  <span>Back to Home</span>
                </Button>
              </Link>
              <Button 
                variant="emergency" 
                onClick={() => window.open('tel:108', '_self')}
                className="flex items-center space-x-2 animate-pulse"
              >
                <Phone className="w-4 h-4" />
                <span>Call 108</span>
              </Button>
            </div>
          </motion.div>

        {/* Search Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-8"
        >
          <Card className="shadow-lg border-health-primary/20 hover:shadow-xl transition-shadow">
            <CardHeader className="bg-gradient-to-r from-health-primary/10 to-health-secondary/10">
              <CardTitle className="flex items-center gap-2 text-health-primary">
                <Search className="w-5 h-5" />
                Hospital Search
                <Badge variant="outline" className="ml-auto">
                  <Filter className="w-3 h-3 mr-1" />
                  Advanced Search
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Location/District</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g., Delhi, Mumbai, Chennai"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1"
                    />
                    {voiceSupported && (
                      <Button
                        variant={isListening && activeSearchField === 'location' ? "destructive" : "outline"}
                        size="icon"
                        onClick={() => {
                          if (isListening && activeSearchField === 'location') {
                            stopListening();
                            setActiveSearchField(null);
                          } else {
                            setActiveSearchField('location');
                            startListening();
                          }
                        }}
                        title="Voice input for location"
                      >
                        {isListening && activeSearchField === 'location' ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </Button>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">District</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g., Central Delhi, Andheri"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="flex-1"
                    />
                    {voiceSupported && (
                      <Button
                        variant={isListening && activeSearchField === 'district' ? "destructive" : "outline"}
                        size="icon"
                        onClick={() => {
                          if (isListening && activeSearchField === 'district') {
                            stopListening();
                            setActiveSearchField(null);
                          } else {
                            setActiveSearchField('district');
                            startListening();
                          }
                        }}
                        title="Voice input for district"
                      >
                        {isListening && activeSearchField === 'district' ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </Button>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Medical Specialty</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g., Cardiology, Orthopedics, Neurology"
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className="flex-1"
                    />
                    {voiceSupported && (
                      <Button
                        variant={isListening && activeSearchField === 'specialty' ? "destructive" : "outline"}
                        size="icon"
                        onClick={() => {
                          if (isListening && activeSearchField === 'specialty') {
                            stopListening();
                            setActiveSearchField(null);
                          } else {
                            setActiveSearchField('specialty');
                            startListening();
                          }
                        }}
                        title="Voice input for specialty"
                      >
                        {isListening && activeSearchField === 'specialty' ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </Button>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Search includes all general hospitals for common specialties
                  </p>
                </div>
              </div>
              
              {/* Voice Recognition Status */}
              <AnimatePresence>
                {isListening && activeSearchField && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 bg-health-primary/10 border border-health-primary/20 rounded-lg"
                  >
                    <div className="flex items-center space-x-2">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-2 h-2 bg-health-primary rounded-full"
                      />
                      <span className="text-sm text-health-primary font-medium">
                        Listening for {activeSearchField}... Speak now!
                      </span>
                    </div>
                    {transcript && (
                      <p className="text-xs text-muted-foreground mt-1 italic">
                        "{transcript}"
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center gap-4 flex-wrap">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={emergencyOnly}
                    onChange={(e) => setEmergencyOnly(e.target.checked)}
                    className="rounded border-health-primary focus:ring-health-primary"
                  />
                  <span className="text-sm font-medium">Emergency services only</span>
                </label>
                
                <Button 
                  onClick={searchHospitals}
                  disabled={loading}
                  variant="health"
                  className="ml-auto px-6 py-2 shadow-lg hover:shadow-xl transition-all"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Search Hospitals
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {hospitals.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-6xl mx-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-health-primary flex items-center space-x-2">
                  <MapPin className="w-6 h-6" />
                  <span>Search Results ({hospitals.length} hospitals found)</span>
                </h3>
                <Button variant="outline" size="sm" className="flex items-center space-x-1">
                  <SortAsc className="w-4 h-4" />
                  <span>Sort by Distance</span>
                </Button>
              </div>

              {/* Tabs for List and Map View */}
              <Tabs defaultValue="list" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="list" className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    List View
                  </TabsTrigger>
                  <TabsTrigger value="map" className="flex items-center gap-2">
                    <Map className="w-4 h-4" />
                    Map View
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="list" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
                    {hospitals.map((hospital, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-all duration-300 border-health-primary/20 hover:border-health-primary/50 h-full">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg line-clamp-2 text-health-primary">
                          {hospital.name}
                        </CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {hospital.district}, {hospital.state}
                        </div>
                      </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Hospital Category & Care Type */}
                    <div className="flex flex-wrap gap-2">
                      {hospital.category && (
                        <Badge variant="secondary" className="bg-health-primary/10 text-health-primary border-health-primary/20">
                          {hospital.category}
                        </Badge>
                      )}
                      {hospital.care_type && (
                        <Badge variant="outline" className="border-health-secondary text-health-secondary">
                          {hospital.care_type}
                        </Badge>
                      )}
                    </div>

                    {/* Address */}
                    {hospital.address && (
                      <p className="text-sm text-muted-foreground line-clamp-2 bg-muted/30 p-2 rounded">
                        {hospital.address}
                      </p>
                    )}

                    {/* Specialties */}
                    {hospital.specialties && (
                      <div>
                        <p className="text-sm font-medium mb-1 text-health-primary">Specialties:</p>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {hospital.specialties}
                        </p>
                      </div>
                    )}

                    {/* Beds */}
                    {hospital.beds && (
                      <div className="flex items-center gap-2 text-sm bg-health-primary/5 p-2 rounded">
                        <Clock className="w-4 h-4 text-health-primary" />
                        <span className="font-medium">{hospital.beds} beds available</span>
                      </div>
                    )}

                    {/* Contact Actions */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {hospital.phone && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => callHospital(hospital.phone)}
                          className="flex-1 hover:bg-health-primary hover:text-white hover:border-health-primary transition-all"
                        >
                          <Phone className="w-4 h-4 mr-1" />
                          Call
                        </Button>
                      )}
                      
                      {hospital.emergency && (
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => callHospital(hospital.emergency)}
                          className="flex-1 animate-pulse"
                        >
                          <Ambulance className="w-4 h-4 mr-1" />
                          Emergency
                        </Button>
                      )}
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => getDirections(hospital.coordinates, hospital.address)}
                        className="flex-1 hover:bg-health-secondary hover:text-white hover:border-health-secondary transition-all"
                      >
                        <MapPin className="w-4 h-4 mr-1" />
                        Directions
                      </Button>
                    </div>
                    
                    {/* Emergency Services Badge */}
                    {hospital.emergency_services && (
                      <Badge variant="destructive" className="w-full justify-center animate-pulse">
                        🚨 Emergency Services Available 24/7
                      </Badge>
                    )}
                  </CardContent>
                    </Card>
                  </motion.div>
                ))}
                  </div>
                </TabsContent>

                <TabsContent value="map" className="space-y-4">
                  <HospitalsMap 
                    hospitals={hospitals} 
                    onHospitalSelect={(hospital) => {
                      toast.success(`Selected: ${hospital.name}`);
                    }}
                  />
                </TabsContent>
              </Tabs>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {hospitals.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="bg-muted/20 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6">
              <Search className="w-16 h-16 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-muted-foreground mb-2">
              No hospitals found
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Try adjusting your search criteria or search for a different location. You can also call 108 for immediate emergency assistance.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Button variant="outline" onClick={() => {
                setSearchQuery('');
                setDistrict('');
                setSpecialty('');
                setEmergencyOnly(false);
              }}>
                Clear Search
              </Button>
              <Button variant="emergency" onClick={() => window.open('tel:108', '_self')}>
                <Phone className="w-4 h-4 mr-2" />
                Call 108
              </Button>
            </div>
          </motion.div>
        )}

        {/* Quick Access Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Card className="max-w-md mx-auto border-health-primary/20 bg-gradient-to-r from-health-primary/5 to-health-secondary/5">
            <CardContent className="p-6">
              <h4 className="font-semibold text-health-primary mb-2">Need Help?</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Can't find what you're looking for? Get personalized assistance from our AI health assistant.
              </p>
              <Link to="/">
                <Button variant="health" className="w-full">
                  <Home className="w-4 h-4 mr-2" />
                  Ask AI Health Assistant
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
    </div>
  );
};

export default HospitalFinder;