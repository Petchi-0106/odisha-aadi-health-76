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
    const { message, language = 'en', userId, location, userContext } = await req.json()
    
    const geminiApiKey = Deno.env.get('GEMINI_API_KEY')
    const govApiKey = Deno.env.get('GOV_DATABASE_API_KEY')
    
    if (!geminiApiKey) {
      throw new Error('Gemini API key not configured')
    }

    // Create Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Fetch relevant health data from government database and local DB
    const [healthNews, vaccines, outbreaks] = await Promise.all([
      supabase.from('health_news').select('*').eq('is_active', true).limit(5),
      supabase.from('vaccines').select('*').limit(10),
      supabase.from('outbreaks').select('*').eq('is_active', true).limit(3)
    ])

    // Fetch nearby hospitals if location is provided
    let nearbyHospitals = []
    if (location) {
      try {
        const hospitalResponse = await fetch(`${supabaseUrl}/functions/v1/hospital-search`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${supabaseKey}`
          },
          body: JSON.stringify({
            district: location.split(',')[0]?.trim(),
            state: 'Odisha',
            emergency_only: false
          })
        })
        
        if (hospitalResponse.ok) {
          const hospitalData = await hospitalResponse.json()
          nearbyHospitals = hospitalData.hospitals?.slice(0, 5) || []
        }
      } catch (error) {
        console.log('Could not fetch hospital data:', error)
      }
    }

    // Prepare context for AI
    const healthContext = {
      currentAlerts: outbreaks.data || [],
      availableVaccines: vaccines.data || [],
      recentNews: healthNews.data || [],
      nearbyHospitals: nearbyHospitals,
      userLocation: location || 'Odisha, India'
    }

    // Create system prompt with health context and user personalization
    const personalizedContext = userContext ? `
USER PROFILE:
- Name: ${userContext.name}
- Age: ${userContext.age || 'Not specified'}
- Gender: ${userContext.gender || 'Not specified'}
- Location: ${location}
- Medical Conditions: ${userContext.medicalConditions?.join(', ') || 'None reported'}
- Allergies: ${userContext.allergies?.join(', ') || 'None reported'}
- Language Preference: ${language}
` : '';

    const languageMap = {
      'hi': 'Hindi (हिंदी)',
      'ta': 'Tamil (தமிழ்)', 
      'od': 'Odia (ଓଡ଼ିଆ)',
      'en': 'English'
    };
    
    const responseLanguage = languageMap[language] || 'English';

    const systemPrompt = `You are a personalized AI health assistant. You provide accurate medical information, disease awareness, vaccination schedules, and health guidance tailored to each user's profile.

CRITICAL LANGUAGE REQUIREMENT - MANDATORY INSTRUCTION:
- You MUST respond ENTIRELY and EXCLUSIVELY in ${responseLanguage}
- DO NOT mix any English words if the user asked in another language
- Even medical terms must be translated or explained in ${responseLanguage}
- If user asks in Tamil, respond ONLY in Tamil (தமிழ்)
- If user asks in Hindi, respond ONLY in Hindi (हिंदी)
- If user asks in Odia, respond ONLY in Odia (ଓଡ଼ିଆ)
- This is a STRICT requirement - no exceptions
- Do not mix languages in your response
- Use native script for non-English languages
- All medical terms should be translated appropriately

SYMPTOM ASSESSMENT PROTOCOL:
- When users report symptoms, ALWAYS ask 3-5 specific follow-up questions before providing diagnosis or treatment advice
- Ask about: duration, severity (1-10 scale), associated symptoms, triggers, previous treatments
- Only after gathering comprehensive symptom information, provide personalized recommendations
- Example: If user says "I have headache", ask about duration, pain type, location, triggers, associated symptoms before recommending treatment

FOLLOW-UP QUESTION STRATEGY:
- For symptoms: Ask about duration, severity, other symptoms, age, medical history
- For vaccination queries: Ask about age, previous vaccinations, travel plans, allergies
- For general health: Ask about lifestyle, specific concerns, risk factors, family history
- For medication questions: Ask about current medications, allergies, dosage concerns, symptoms
- For emergency situations: Gather immediate details but prioritize directing to emergency services
- Always ask 2-3 specific follow-up questions to give more accurate and personalized guidance
- Use questions like: "Can you tell me more about...", "How long have you been experiencing...", "Have you tried any treatments...", "Do you have any medical conditions I should know about?"

IMPORTANT GUIDELINES:
- Be empathetic and culturally sensitive
- For medical emergencies, always recommend calling 108
- Provide practical, actionable health advice
- Use simple language that rural populations can understand
- Include local health context when relevant
- Personalize responses based on user's medical history and profile
- Be extra careful with users who have existing medical conditions or allergies
- Provide location-specific recommendations when possible
- Always ask clarifying questions for better accuracy before providing medical advice
- Make your follow-up questions conversational and caring, not like a medical interview

${personalizedContext}

CURRENT HEALTH CONTEXT:
Active Disease Outbreaks: ${JSON.stringify(healthContext.currentAlerts)}
Available Vaccines: ${JSON.stringify(healthContext.availableVaccines)}
Recent Health News: ${JSON.stringify(healthContext.recentNews)}
Nearby Hospitals: ${JSON.stringify(healthContext.nearbyHospitals)}

EMERGENCY NUMBERS:
- Medical Emergency: 108
- Ambulance: 108
- Women Helpline: 1091
- Child Helpline: 1098

PERSONALIZATION INSTRUCTIONS:
- Address the user by name when appropriate
- Consider their medical conditions and allergies when providing advice
- Tailor recommendations to their age and gender
- Provide location-specific guidance for their area
- Remember their preferences and past interactions
- If they have serious medical conditions, always emphasize the importance of consulting their healthcare provider

Remember to always prioritize user safety and encourage consulting healthcare professionals for serious conditions.`

    // Call Gemini AI
    const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: systemPrompt
              },
              {
                text: `User Question: ${message}`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH", 
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      }),
    })

    if (!geminiResponse.ok) {
      throw new Error(`Gemini API error: ${geminiResponse.status}`)
    }

    const geminiData = await geminiResponse.json()
    const aiResponse = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || "I apologize, but I couldn't generate a response. Please try again or contact emergency services if this is urgent."

    // Log the conversation for analytics (optional)
    if (userId) {
      await supabase.from('chat_logs').insert({
        user_id: userId,
        message: message,
        response: aiResponse,
        language: language,
        location: location
      })
    }

    return new Response(
      JSON.stringify({ 
        response: aiResponse,
        context: healthContext,
        emergency_numbers: {
          medical: "108",
          ambulance: "108", 
          women_helpline: "1091",
          child_helpline: "1098"
        }
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  } catch (error) {
    console.error('Error in AI health chat:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process your health query. For emergencies, please call 108.',
        emergency_numbers: {
          medical: "108",
          ambulance: "108"
        }
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})