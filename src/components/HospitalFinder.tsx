import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Phone, Ambulance, Clock, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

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
          state: 'Odisha'
        }
      });

      if (error) throw error;

      if (data?.success) {
        setHospitals(data.hospitals || []);
        toast.success(`Found ${data.total_found} hospitals`);
      } else {
        throw new Error(data?.message || 'Search failed');
      }
    } catch (error) {
      console.error('Hospital search error:', error);
      toast.error('Failed to search hospitals. Please try again.');
      setHospitals([]);
    } finally {
      setLoading(false);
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
    <section className="py-16 bg-gradient-to-br from-health-primary/5 via-health-secondary/5 to-health-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-health-primary mb-4">
            Find Nearby Hospitals
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Search for hospitals, emergency services, and specialized care in Odisha
          </p>
        </div>

        {/* Search Controls */}
        <div className="max-w-4xl mx-auto mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                Hospital Search
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Location/District</label>
                  <Input
                    placeholder="e.g., Bhubaneswar, Cuttack"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">District</label>
                  <Input
                    placeholder="e.g., Khordha, Cuttack"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Specialty</label>
                  <Input
                    placeholder="e.g., Cardiology, Emergency"
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={emergencyOnly}
                    onChange={(e) => setEmergencyOnly(e.target.checked)}
                    className="rounded"
                  />
                  <span className="text-sm">Emergency services only</span>
                </label>
                
                <Button 
                  onClick={searchHospitals}
                  disabled={loading}
                  className="ml-auto"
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
        </div>

        {/* Results */}
        {hospitals.length > 0 && (
          <div className="max-w-6xl mx-auto">
            <h3 className="text-2xl font-semibold text-health-primary mb-6">
              Search Results ({hospitals.length} hospitals found)
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hospitals.map((hospital, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-2">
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
                        <Badge variant="secondary">{hospital.category}</Badge>
                      )}
                      {hospital.care_type && (
                        <Badge variant="outline">{hospital.care_type}</Badge>
                      )}
                    </div>

                    {/* Address */}
                    {hospital.address && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {hospital.address}
                      </p>
                    )}

                    {/* Specialties */}
                    {hospital.specialties && (
                      <div>
                        <p className="text-sm font-medium mb-1">Specialties:</p>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {hospital.specialties}
                        </p>
                      </div>
                    )}

                    {/* Beds */}
                    {hospital.beds && (
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4" />
                        {hospital.beds} beds
                      </div>
                    )}

                    {/* Contact Actions */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {hospital.phone && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => callHospital(hospital.phone)}
                          className="flex-1"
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
                          className="flex-1"
                        >
                          <Ambulance className="w-4 h-4 mr-1" />
                          Emergency
                        </Button>
                      )}
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => getDirections(hospital.coordinates, hospital.address)}
                        className="flex-1"
                      >
                        <MapPin className="w-4 h-4 mr-1" />
                        Directions
                      </Button>
                    </div>
                    
                    {/* Emergency Services Badge */}
                    {hospital.emergency_services && (
                      <Badge variant="destructive" className="w-full justify-center">
                        Emergency Services Available
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {hospitals.length === 0 && !loading && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-muted-foreground mb-2">
              No hospitals found
            </h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or search for a different location
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default HospitalFinder;