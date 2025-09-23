import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.4'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { query, district, disease_type } = await req.json()
    
    const govApiKey = Deno.env.get('GOV_DATABASE_API_KEY')
    
    if (!govApiKey) {
      throw new Error('Government database API key not configured')
    }

    // Create Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    let govData = null
    let error = null

    // Try to fetch from government database
    try {
      const govResponse = await fetch(`https://api.data.gov.in/resource/${govApiKey}?api-key=${govApiKey}&format=json${query ? `&filters[title]=${query}` : ''}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        }
      })

      if (govResponse.ok) {
        govData = await govResponse.json()
      }
    } catch (govError) {
      console.log('Government API not available, using local data:', govError)
      error = 'Government database temporarily unavailable'
    }

    // Fetch local health data as backup/supplement
    let localQueries = []

    if (district) {
      localQueries.push(
        supabase.from('hospitals').select('*').eq('district', district).eq('is_active', true),
        supabase.from('outbreaks').select('*').eq('district', district).eq('is_active', true)
      )
    }

    if (disease_type) {
      localQueries.push(
        supabase.from('outbreaks').select('*').eq('disease_name', disease_type).eq('is_active', true),
        supabase.from('health_news').select('*').ilike('content', `%${disease_type}%`).eq('is_active', true)
      )
    }

    // General health data queries
    localQueries.push(
      supabase.from('vaccines').select('*').order('name'),
      supabase.from('health_news').select('*').eq('is_active', true).order('created_at', { ascending: false }).limit(5)
    )

    const localResults = await Promise.allSettled(localQueries)
    
    // Process local results
    const localData = {
      hospitals: [],
      outbreaks: [],
      vaccines: [],
      healthNews: []
    }

    localResults.forEach((result, index) => {
      if (result.status === 'fulfilled' && result.value.data) {
        if (index === 0 && district) localData.hospitals = result.value.data
        else if ((index === 1 && district) || (index === 0 && disease_type)) localData.outbreaks = result.value.data
        else if (index === localQueries.length - 2) localData.vaccines = result.value.data
        else if (index === localQueries.length - 1) localData.healthNews = result.value.data
      }
    })

    // Combine government and local data
    const combinedData = {
      government_data: govData,
      local_data: localData,
      data_sources: {
        government: govData ? 'available' : 'unavailable',
        local: 'available'
      },
      query_info: {
        district: district,
        disease_type: disease_type,
        query: query
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        data: combinedData,
        message: govData ? 'Data retrieved from government and local sources' : 'Data retrieved from local sources only',
        error: error
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    console.error('Error in gov health data:', error)
    return new Response(
      JSON.stringify({ 
        success: false,
        error: 'Failed to fetch health data',
        message: 'Unable to retrieve health information at this time'
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})