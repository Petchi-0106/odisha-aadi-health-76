import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface Hospital {
  name: string
  location: string
  district: string
  state: string
  category: string
  care_type: string
  specialties: string
  facilities: string
  phone: string
  mobile: string
  emergency: string
  ambulance: string
  address: string
  coordinates: string
  beds: string
  emergency_services: string
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { district, specialty, location, emergency_only, state } = await req.json()
    
    // Try to fetch from the uploaded CSV data first
    let hospitals: Hospital[] = []
    let csvFetched = false
    
    try {
      // Try to fetch from the project's public hospitals data CSV
      const csvResponse = await fetch('https://55c255a3-0174-46cb-8c73-6575a65ff9bf.lovableproject.com/data/hospitals_data.csv')
      
      if (csvResponse.ok) {
        const csvText = await csvResponse.text()
        if (csvText.trim()) {
          hospitals = parseCSVDiagnosticCenters(csvText)
          csvFetched = true
        }
      } else {
        throw new Error(`Failed to fetch from CSV: ${csvResponse.status}`)
      }
    } catch (csvError) {
      console.log('CSV URL failed, using sample data:', csvError)
    }

    // Process the data based on what we got
    if (csvFetched && hospitals.length > 0) {
      const filteredHospitals = filterHospitals(hospitals, { district, specialty, location, emergency_only, state })
      
      return new Response(
        JSON.stringify({
          success: true,
          hospitals: filteredHospitals.slice(0, 20),
          total_found: filteredHospitals.length,
          data_source: 'diagnostic_centers_csv',
          search_criteria: { district, specialty, location, emergency_only, state }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Fallback to sample data
    const sampleHospitals: Hospital[] = [
      {
        name: "AIIMS Bhubaneswar",
        location: "Bhubaneswar",
        district: "Khordha",
        state: "Odisha",
        category: "Government",
        care_type: "Super Specialty",
        specialties: "All specialties available",
        facilities: "Emergency, ICU, OPD, IPD",
        phone: "0674-2476355",
        mobile: "9437023456",
        emergency: "108",
        ambulance: "102",
        address: "Sijua, Patrapada, Bhubaneswar, Odisha 751019",
        coordinates: "20.2961,85.8245",
        beds: "750",
        emergency_services: "24x7 Emergency Available"
      },
      {
        name: "SCB Medical College Hospital",
        location: "Cuttack",
        district: "Cuttack", 
        state: "Odisha",
        category: "Government",
        care_type: "Multi Specialty",
        specialties: "Medicine, Surgery, Gynecology, Pediatrics, Orthopedics",
        facilities: "Emergency, Trauma Center, Blood Bank",
        phone: "0671-2507266",
        mobile: "9437187456",
        emergency: "108",
        ambulance: "102",
        address: "Mangalabag, Cuttack, Odisha 753007",
        coordinates: "20.4625,85.8828",
        beds: "1700",
        emergency_services: "24x7 Emergency, Trauma Center"
      },
      {
        name: "Khanna Eye Centre",
        location: "Delhi",
        district: "Delhi",
        state: "Delhi",
        category: "Private",
        care_type: "Eye Specialty",
        specialties: "Ophthalmology, Eye Surgery",
        facilities: "OPD, Surgery Suite",
        phone: "22424344",
        mobile: "22424345",
        emergency: "108",
        ambulance: "102",
        address: "E368, Nirman Vihar, Vikas Marg, Delhi",
        coordinates: "28.6139,77.2090",
        beds: "50",
        emergency_services: "Eye Emergency Services"
      },
      {
        name: "Kenia Eye Hospital",
        location: "Mumbai",
        district: "Mumbai",
        state: "Maharashtra",
        category: "Private",
        care_type: "Eye Specialty",
        specialties: "Ophthalmology, Eye Care",
        facilities: "OPD, Eye Surgery",
        phone: "022-26144013",
        mobile: "022-38088",
        emergency: "108",
        ambulance: "102",
        address: "1st floor, Rizvi Nagar, Next to Milan, Milan Subway, S.V.Road, Santacruz, Mumbai",
        coordinates: "19.0760,72.8777",
        beds: "30",
        emergency_services: "Eye Emergency Care"
      }
    ]

    const filteredSampleHospitals = filterHospitals(sampleHospitals, { district, specialty, location, emergency_only, state })
    
    return new Response(
      JSON.stringify({
        success: true,
        hospitals: filteredSampleHospitals,
        total_found: filteredSampleHospitals.length,
        data_source: 'sample_data',
        search_criteria: { district, specialty, location, emergency_only, state }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error in hospital search:', error)
    return new Response(
      JSON.stringify({ 
        success: false,
        error: 'Failed to search hospitals',
        message: error.message
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})

function parseCSVDiagnosticCenters(csvText: string): Hospital[] {
  const lines = csvText.split('\n').filter(line => line.trim())
  if (lines.length <= 1) return []
  
  const hospitals: Hospital[] = []
  
  // Skip header line
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i])
    if (values.length < 3) continue
    
    const name = values[0]?.replace(/"/g, '').trim()
    const address = values[1]?.replace(/"/g, '').trim()
    const city = values[2]?.replace(/"/g, '').trim()
    
    if (!name) continue
    
    // Extract phone numbers from address field if present
    const phoneMatch = address?.match(/(\d{2,4}[-\s]?\d{6,8}|\d{10,12})/g)
    const phone = phoneMatch ? phoneMatch[0] : ''
    
    // Clean address by removing phone numbers
    const cleanAddress = address?.replace(/Tel\.?\s*No\.?\s*[\d\s-\(\)]+/gi, '').replace(/Mob\.?\s*No\.?\s*[\d\s-\(\)]+/gi, '').trim()
    
    const hospital: Hospital = {
      name: name,
      location: city || '',
      district: city || '',
      state: city?.includes('DELHI') ? 'Delhi' : 
             city?.includes('Mumbai') ? 'Maharashtra' : 
             city?.includes('Hyderabad') ? 'Telangana' :
             city?.includes('Chennai') ? 'Tamil Nadu' :
             city?.includes('Pune') ? 'Maharashtra' :
             city?.includes('Bangalore') ? 'Karnataka' :
             city?.includes('Chandigarh') ? 'Punjab' :
             city?.includes('Trivandrum') ? 'Kerala' :
             city?.includes('Bhopal') ? 'Madhya Pradesh' :
             city?.includes('Meerut') ? 'Uttar Pradesh' :
             city?.includes('Nagpur') ? 'Maharashtra' : 'India',
      category: name?.toLowerCase().includes('eye') ? 'Eye Care' :
                name?.toLowerCase().includes('dental') ? 'Dental Care' :
                name?.toLowerCase().includes('diagnostic') ? 'Diagnostic Center' :
                name?.toLowerCase().includes('hospital') ? 'General Hospital' : 'Healthcare Center',
      care_type: 'Specialized',
      specialties: name?.toLowerCase().includes('eye') ? 'Ophthalmology' :
                   name?.toLowerCase().includes('dental') ? 'Dentistry' :
                   name?.toLowerCase().includes('cancer') ? 'Oncology' :
                   name?.toLowerCase().includes('maternity') ? 'Obstetrics & Gynecology' :
                   name?.toLowerCase().includes('diagnostic') ? 'Diagnostic Services' : 'General Medicine',
      facilities: 'OPD, Consultation',
      phone: phone,
      mobile: phone,
      emergency: phone,
      ambulance: '',
      address: cleanAddress || address || '',
      coordinates: '',
      beds: '',
      emergency_services: name?.toLowerCase().includes('emergency') ? 'Yes' : ''
    }
    
    hospitals.push(hospital)
  }
  
  return hospitals
}

function parseCSVLine(line: string): string[] {
  const values: string[] = []
  let current = ''
  let inQuotes = false
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      values.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }
  
  values.push(current.trim())
  return values
}

function filterHospitals(hospitals: Hospital[], filters: {
  district?: string
  specialty?: string
  location?: string
  emergency_only?: boolean
  state?: string
}): Hospital[] {
  return hospitals.filter(hospital => {
    // Filter by state (case insensitive) - only if state is specifically provided
    if (filters.state && filters.state.trim() && 
        !hospital.state.toLowerCase().includes(filters.state.toLowerCase())) {
      return false
    }

    // Filter by district/location (case insensitive) - more flexible matching
    let locationMatch = true
    if (filters.district && filters.district.trim()) {
      locationMatch = hospital.district.toLowerCase().includes(filters.district.toLowerCase()) ||
                     hospital.location.toLowerCase().includes(filters.district.toLowerCase()) ||
                     hospital.address.toLowerCase().includes(filters.district.toLowerCase()) ||
                     hospital.name.toLowerCase().includes(filters.district.toLowerCase())
    }

    if (filters.location && filters.location.trim()) {
      locationMatch = locationMatch && (
        hospital.location.toLowerCase().includes(filters.location.toLowerCase()) ||
        hospital.district.toLowerCase().includes(filters.location.toLowerCase()) ||
        hospital.address.toLowerCase().includes(filters.location.toLowerCase()) ||
        hospital.state.toLowerCase().includes(filters.location.toLowerCase())
      )
    }

    if (!locationMatch) return false

    // Enhanced specialty filtering - include general hospitals for most specialties
    if (filters.specialty && filters.specialty.trim()) {
      const specialtyLower = filters.specialty.toLowerCase()
      const commonSpecialties = ['cardiology', 'orthopedics', 'neurology', 'pediatrics', 'gynecology', 'dermatology', 'psychiatry', 'urology']
      
      // If searching for a common specialty, include general hospitals too
      const isCommonSpecialty = commonSpecialties.some(s => specialtyLower.includes(s))
      
      const specialtyMatch = hospital.specialties.toLowerCase().includes(specialtyLower) ||
                            hospital.category.toLowerCase().includes(specialtyLower) ||
                            hospital.name.toLowerCase().includes(specialtyLower) ||
                            (isCommonSpecialty && (
                              hospital.category.toLowerCase().includes('hospital') ||
                              hospital.category.toLowerCase().includes('general') ||
                              hospital.specialties.toLowerCase().includes('general') ||
                              hospital.specialties.toLowerCase().includes('medicine') ||
                              hospital.care_type.toLowerCase().includes('multi') ||
                              hospital.care_type.toLowerCase().includes('super')
                            ))
      
      if (!specialtyMatch) return false
    }

    // Filter for emergency services only
    if (filters.emergency_only && (!hospital.emergency || hospital.emergency === '')) {
      return false
    }

    // Must have at least name
    if (!hospital.name || hospital.name.trim() === '') {
      return false
    }

    return true
  })
}