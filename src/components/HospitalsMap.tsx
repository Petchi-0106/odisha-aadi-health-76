import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Ambulance, Search, Navigation } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Hospital {
  name: string;
  location: string;
  district: string;
  state: string;
  category: string;
  specialties: string;
  phone: string;
  address: string;
  coordinates: string;
}

interface HospitalsMapProps {
  hospitals: Hospital[];
  onHospitalSelect?: (hospital: Hospital) => void;
}

declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

const HospitalsMap: React.FC<HospitalsMapProps> = ({ hospitals, onHospitalSelect }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const [markers, setMarkers] = useState<any[]>([]);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [searchLocation, setSearchLocation] = useState('');
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

  // Load Google Maps script
  useEffect(() => {
    const loadGoogleMaps = async () => {
      if (window.google) {
        setIsMapLoaded(true);
        return;
      }

      try {
        const { data } = await supabase.functions.invoke('get-maps-key');
        const apiKey = data?.key;
        
        if (!apiKey) {
          toast.error("Google Maps API key not configured");
          return;
        }

        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
        script.async = true;
        script.defer = true;
        script.onload = () => setIsMapLoaded(true);
        script.onerror = () => toast.error("Failed to load Google Maps");
        document.head.appendChild(script);
      } catch (error) {
        console.error('Error loading Google Maps:', error);
        toast.error("Failed to load map configuration");
      }
    };

    loadGoogleMaps();
  }, []);

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Geolocation error:', error);
        }
      );
    }
  }, []);

  // Initialize map
  useEffect(() => {
    if (!isMapLoaded || !mapRef.current || map) return;

    const defaultCenter = userLocation || { lat: 20.5937, lng: 78.9629 }; // India center
    
    const newMap = new window.google.maps.Map(mapRef.current, {
      zoom: userLocation ? 12 : 5,
      center: defaultCenter,
      styles: [
        {
          featureType: "poi.medical",
          elementType: "geometry",
          stylers: [{ color: "#ff6b6b" }]
        }
      ]
    });

    setMap(newMap);
  }, [isMapLoaded, userLocation]);

  // Add markers for hospitals
  useEffect(() => {
    if (!map || !hospitals.length) return;

    // Clear existing markers
    markers.forEach(marker => marker.setMap(null));
    setMarkers([]);

    const newMarkers: any[] = [];
    const bounds = new window.google.maps.LatLngBounds();

    hospitals.forEach((hospital, index) => {
      // For demonstration, we'll generate approximate coordinates based on location
      // In a real app, you'd have actual coordinates or geocode addresses
      const lat = 20.5937 + (Math.random() - 0.5) * 20;
      const lng = 78.9629 + (Math.random() - 0.5) * 30;
      
      const marker = new window.google.maps.Marker({
        position: { lat, lng },
        map: map,
        title: hospital.name,
        icon: {
          url: hospital.category?.includes('Emergency') ? 
               'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjZmY0NDQ0IiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4K' :
               'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjNGY0NmU1IiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4K',
          scaledSize: new window.google.maps.Size(30, 30)
        }
      });

      // Info window
      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div class="p-3 min-w-[250px]">
            <h3 class="font-semibold text-lg mb-2">${hospital.name}</h3>
            <p class="text-sm text-gray-600 mb-2">${hospital.address || hospital.location}</p>
            <div class="flex flex-wrap gap-1 mb-3">
              <span class="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                ${hospital.category}
              </span>
              ${hospital.specialties ? `<span class="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">${hospital.specialties}</span>` : ''}
            </div>
            <div class="flex gap-2">
              ${hospital.phone ? `<button onclick="window.open('tel:${hospital.phone}', '_self')" class="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600">Call</button>` : ''}
              <button onclick="window.open('https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}', '_blank')" class="px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600">Directions</button>
            </div>
          </div>
        `
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
        if (onHospitalSelect) {
          onHospitalSelect(hospital);
        }
      });

      newMarkers.push(marker);
      bounds.extend({ lat, lng });
    });

    setMarkers(newMarkers);
    
    if (hospitals.length > 0) {
      map.fitBounds(bounds);
    }
  }, [map, hospitals, onHospitalSelect]);

  const searchNearbyHospitals = async () => {
    if (!searchLocation.trim()) {
      toast.error("Please enter a location to search");
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke('hospital-search', {
        body: {
          location: searchLocation,
          district: searchLocation,
          emergency_only: false
        }
      });

      if (error) throw error;

      if (data?.success && data.hospitals?.length > 0) {
        toast.success(`Found ${data.hospitals.length} hospitals near ${searchLocation}`);
        // The parent component should handle the hospital data update
      } else {
        toast.info("No hospitals found in this area");
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Failed to search hospitals');
    }
  };

  if (!isMapLoaded) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-health-primary mx-auto mb-2"></div>
              <p className="text-muted-foreground">Loading map...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-health-primary" />
            Hospital Map Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter city, district, or area name"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && searchNearbyHospitals()}
            />
            <Button onClick={searchNearbyHospitals} variant="health">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Map Container */}
      <Card>
        <CardContent className="p-0">
          <div
            ref={mapRef}
            className="w-full h-96 rounded-lg"
            style={{ minHeight: '400px' }}
          />
        </CardContent>
      </Card>

      {/* Hospital Count */}
      {hospitals.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-health-primary/10 text-health-primary">
                  {hospitals.length} hospitals found
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Click on map markers for details
                </span>
              </div>
              {userLocation && (
                <Button variant="outline" size="sm" onClick={() => {
                  if (map) {
                    map.setCenter(userLocation);
                    map.setZoom(12);
                  }
                }}>
                  <Navigation className="w-4 h-4 mr-2" />
                  My Location
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default HospitalsMap;