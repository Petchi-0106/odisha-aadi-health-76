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
    const { district, specialty, location, emergency_only, state = 'Odisha' } = await req.json()
    
    console.log('Hospital search request:', { district, specialty, location, emergency_only, state })

    // Fetch the hospital CSV data
    const csvResponse = await fetch(`${Deno.env.get('SUPABASE_URL')}/storage/v1/object/public/resources/hospital_database.csv`)
    
    if (!csvResponse.ok) {
      // Fallback to local file
      const localCsvResponse = await fetch('https://jhsuymkgeplbvongcyxz.supabase.co/storage/v1/object/public/data/hospital_database.csv')
      if (!localCsvResponse.ok) {
        throw new Error('Hospital database not accessible')
      }
      const csvText = await localCsvResponse.text()
      const hospitals = parseCSV(csvText)
      const filteredHospitals = filterHospitals(hospitals, { district, specialty, location, emergency_only, state })
      
      return new Response(
        JSON.stringify({
          success: true,
          hospitals: filteredHospitals.slice(0, 20), // Limit to 20 results
          total_found: filteredHospitals.length,
          data_source: 'local_csv'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const csvText = await csvResponse.text()
    const hospitals = parseCSV(csvText)
    const filteredHospitals = filterHospitals(hospitals, { district, specialty, location, emergency_only, state })

    return new Response(
      JSON.stringify({
        success: true,
        hospitals: filteredHospitals.slice(0, 20), // Limit to 20 results
        total_found: filteredHospitals.length,
        data_source: 'hospital_database',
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

function parseCSV(csvText: string): Hospital[] {
  const lines = csvText.split('\n')
  const headers = lines[0].split(',').map(h => h.trim())
  const hospitals: Hospital[] = []

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i])
    if (values.length >= headers.length - 5) { // Allow some flexibility for malformed rows
      try {
        const hospital: Hospital = {
          name: values[3] || '',
          location: values[2] || '',
          district: values[9] || '',
          state: values[8] || '',
          category: values[4] || '',
          care_type: values[5] || '',
          specialties: values[24] || '',
          facilities: values[25] || '',
          phone: values[12] || '',
          mobile: values[13] || '',
          emergency: values[14] || '',
          ambulance: values[15] || '',
          address: values[7] || '',
          coordinates: values[1] || '',
          beds: values[40] || '',
          emergency_services: values[44] || ''
        }
        hospitals.push(hospital)
      } catch (e) {
        // Skip malformed rows
        continue
      }
    }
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
    // Filter by state (case insensitive)
    if (filters.state && !hospital.state.toLowerCase().includes(filters.state.toLowerCase())) {
      return false
    }

    // Filter by district (case insensitive)
    if (filters.district && !hospital.district.toLowerCase().includes(filters.district.toLowerCase())) {
      return false
    }

    // Filter by location (case insensitive, search in location field)
    if (filters.location && !hospital.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false
    }

    // Filter by specialty (case insensitive)
    if (filters.specialty && !hospital.specialties.toLowerCase().includes(filters.specialty.toLowerCase())) {
      return false
    }

    // Filter for emergency services only
    if (filters.emergency_only && (!hospital.emergency || hospital.emergency === '')) {
      return false
    }

    // Must have at least name and some contact info
    if (!hospital.name || hospital.name.trim() === '') {
      return false
    }

    return true
  })
}