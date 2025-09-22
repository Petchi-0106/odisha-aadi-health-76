export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      health_charts: {
        Row: {
          chart_type: string
          created_at: string
          description: string | null
          frequency: string
          id: string
          is_active: boolean | null
          schedule_time: string
          title: string
          user_id: string
        }
        Insert: {
          chart_type: string
          created_at?: string
          description?: string | null
          frequency: string
          id?: string
          is_active?: boolean | null
          schedule_time: string
          title: string
          user_id: string
        }
        Update: {
          chart_type?: string
          created_at?: string
          description?: string | null
          frequency?: string
          id?: string
          is_active?: boolean | null
          schedule_time?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      health_news: {
        Row: {
          category: string | null
          content: string
          created_at: string
          id: string
          is_active: boolean | null
          language: string | null
          priority: number | null
          title: string
        }
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          language?: string | null
          priority?: number | null
          title: string
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          language?: string | null
          priority?: number | null
          title?: string
        }
        Relationships: []
      }
      health_records: {
        Row: {
          condition_type: string | null
          created_at: string
          id: string
          severity: string | null
          suggestions: string | null
          symptoms: string[] | null
          user_id: string
        }
        Insert: {
          condition_type?: string | null
          created_at?: string
          id?: string
          severity?: string | null
          suggestions?: string | null
          symptoms?: string[] | null
          user_id: string
        }
        Update: {
          condition_type?: string | null
          created_at?: string
          id?: string
          severity?: string | null
          suggestions?: string | null
          symptoms?: string[] | null
          user_id?: string
        }
        Relationships: []
      }
      hospitals: {
        Row: {
          address: string
          created_at: string
          district: string | null
          emergency_phone: string | null
          hospital_type: string | null
          id: string
          is_active: boolean | null
          latitude: number | null
          longitude: number | null
          name: string
          phone: string | null
          services: string[] | null
          state: string | null
        }
        Insert: {
          address: string
          created_at?: string
          district?: string | null
          emergency_phone?: string | null
          hospital_type?: string | null
          id?: string
          is_active?: boolean | null
          latitude?: number | null
          longitude?: number | null
          name: string
          phone?: string | null
          services?: string[] | null
          state?: string | null
        }
        Update: {
          address?: string
          created_at?: string
          district?: string | null
          emergency_phone?: string | null
          hospital_type?: string | null
          id?: string
          is_active?: boolean | null
          latitude?: number | null
          longitude?: number | null
          name?: string
          phone?: string | null
          services?: string[] | null
          state?: string | null
        }
        Relationships: []
      }
      myths: {
        Row: {
          category: string | null
          correct_answer: boolean
          created_at: string
          difficulty: number | null
          explanation: string
          id: string
          is_active: boolean | null
          language: string | null
          question: string
        }
        Insert: {
          category?: string | null
          correct_answer: boolean
          created_at?: string
          difficulty?: number | null
          explanation: string
          id?: string
          is_active?: boolean | null
          language?: string | null
          question: string
        }
        Update: {
          category?: string | null
          correct_answer?: boolean
          created_at?: string
          difficulty?: number | null
          explanation?: string
          id?: string
          is_active?: boolean | null
          language?: string | null
          question?: string
        }
        Relationships: []
      }
      outbreaks: {
        Row: {
          cases_reported: number | null
          description: string | null
          disease_name: string
          district: string
          id: string
          is_active: boolean | null
          last_updated: string
          reported_date: string
          severity_level: number
          state: string | null
          status: string | null
        }
        Insert: {
          cases_reported?: number | null
          description?: string | null
          disease_name: string
          district: string
          id?: string
          is_active?: boolean | null
          last_updated?: string
          reported_date?: string
          severity_level: number
          state?: string | null
          status?: string | null
        }
        Update: {
          cases_reported?: number | null
          description?: string | null
          disease_name?: string
          district?: string
          id?: string
          is_active?: boolean | null
          last_updated?: string
          reported_date?: string
          severity_level?: number
          state?: string | null
          status?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          age: number | null
          created_at: string
          full_name: string | null
          gender: string | null
          id: string
          location: string | null
          preferred_language: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          age?: number | null
          created_at?: string
          full_name?: string | null
          gender?: string | null
          id?: string
          location?: string | null
          preferred_language?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          age?: number | null
          created_at?: string
          full_name?: string | null
          gender?: string | null
          id?: string
          location?: string | null
          preferred_language?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_quiz_progress: {
        Row: {
          answered_at: string
          id: string
          is_correct: boolean
          myth_id: string
          user_answer: boolean
          user_id: string
        }
        Insert: {
          answered_at?: string
          id?: string
          is_correct: boolean
          myth_id: string
          user_answer: boolean
          user_id: string
        }
        Update: {
          answered_at?: string
          id?: string
          is_correct?: boolean
          myth_id?: string
          user_answer?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_quiz_progress_myth_id_fkey"
            columns: ["myth_id"]
            isOneToOne: false
            referencedRelation: "myths"
            referencedColumns: ["id"]
          },
        ]
      }
      user_vaccinations: {
        Row: {
          administered_date: string | null
          created_at: string
          dose_number: number
          id: string
          location: string | null
          reminder_sent: boolean | null
          scheduled_date: string
          updated_at: string
          user_id: string
          vaccine_id: string
        }
        Insert: {
          administered_date?: string | null
          created_at?: string
          dose_number: number
          id?: string
          location?: string | null
          reminder_sent?: boolean | null
          scheduled_date: string
          updated_at?: string
          user_id: string
          vaccine_id: string
        }
        Update: {
          administered_date?: string | null
          created_at?: string
          dose_number?: number
          id?: string
          location?: string | null
          reminder_sent?: boolean | null
          scheduled_date?: string
          updated_at?: string
          user_id?: string
          vaccine_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_vaccinations_vaccine_id_fkey"
            columns: ["vaccine_id"]
            isOneToOne: false
            referencedRelation: "vaccines"
            referencedColumns: ["id"]
          },
        ]
      }
      vaccines: {
        Row: {
          age_group: string | null
          created_at: string
          description: string | null
          doses_required: number
          id: string
          interval_days: number | null
          name: string
        }
        Insert: {
          age_group?: string | null
          created_at?: string
          description?: string | null
          doses_required?: number
          id?: string
          interval_days?: number | null
          name: string
        }
        Update: {
          age_group?: string | null
          created_at?: string
          description?: string | null
          doses_required?: number
          id?: string
          interval_days?: number | null
          name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
