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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          diff: Json | null
          entity: string
          entity_id: string
          id: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          diff?: Json | null
          entity: string
          entity_id: string
          id?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          diff?: Json | null
          entity?: string
          entity_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      campaign_links: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["link_kind"]
          ref_id: string
        }
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          kind: Database["public"]["Enums"]["link_kind"]
          ref_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["link_kind"]
          ref_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_links_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_participants: {
        Row: {
          campaign_id: string
          id: string
          joined_at: string
          progress: Json | null
          score: number | null
          user_id: string
        }
        Insert: {
          campaign_id: string
          id?: string
          joined_at?: string
          progress?: Json | null
          score?: number | null
          user_id: string
        }
        Update: {
          campaign_id?: string
          id?: string
          joined_at?: string
          progress?: Json | null
          score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_participants_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "campaign_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "campaign_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      campaigns: {
        Row: {
          cover_url: string | null
          created_at: string
          created_by_id: string
          description: string | null
          end_at: string
          goals: Json | null
          id: string
          progress: Json | null
          slug: string
          start_at: string
          status: Database["public"]["Enums"]["campaign_status"] | null
          tagline: string | null
          title: string
          updated_at: string
        }
        Insert: {
          cover_url?: string | null
          created_at?: string
          created_by_id: string
          description?: string | null
          end_at: string
          goals?: Json | null
          id?: string
          progress?: Json | null
          slug: string
          start_at: string
          status?: Database["public"]["Enums"]["campaign_status"] | null
          tagline?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          created_by_id?: string
          description?: string | null
          end_at?: string
          goals?: Json | null
          id?: string
          progress?: Json | null
          slug?: string
          start_at?: string
          status?: Database["public"]["Enums"]["campaign_status"] | null
          tagline?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "campaigns_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "campaigns_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      collab_requests: {
        Row: {
          assigned_mentor_id: string | null
          created_at: string
          decided_at: string | null
          id: string
          message: string
          project_id: string
          requester_id: string
          status: Database["public"]["Enums"]["collab_status"] | null
        }
        Insert: {
          assigned_mentor_id?: string | null
          created_at?: string
          decided_at?: string | null
          id?: string
          message: string
          project_id: string
          requester_id: string
          status?: Database["public"]["Enums"]["collab_status"] | null
        }
        Update: {
          assigned_mentor_id?: string | null
          created_at?: string
          decided_at?: string | null
          id?: string
          message?: string
          project_id?: string
          requester_id?: string
          status?: Database["public"]["Enums"]["collab_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "collab_requests_assigned_mentor_id_fkey"
            columns: ["assigned_mentor_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "collab_requests_assigned_mentor_id_fkey"
            columns: ["assigned_mentor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "collab_requests_assigned_mentor_id_fkey"
            columns: ["assigned_mentor_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "collab_requests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "collab_requests_requester_id_fkey"
            columns: ["requester_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "collab_requests_requester_id_fkey"
            columns: ["requester_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "collab_requests_requester_id_fkey"
            columns: ["requester_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      credit_store_items: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          item_data: Json | null
          item_type: string
          price: number
          title: string
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          item_data?: Json | null
          item_type: string
          price: number
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          item_data?: Json | null
          item_type?: string
          price?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      credit_transactions: {
        Row: {
          amount: number
          created_at: string
          description: string
          id: string
          source: string
          source_id: string | null
          transaction_type: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          description: string
          id?: string
          source: string
          source_id?: string | null
          transaction_type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string
          id?: string
          source?: string
          source_id?: string | null
          transaction_type?: string
          user_id?: string
        }
        Relationships: []
      }
      event_activities: {
        Row: {
          activity_type: string
          credits_earned: number | null
          event_id: string
          id: string
          is_verified: boolean | null
          notes: string | null
          submitted_at: string
          user_id: string
          verified_at: string | null
          verified_by_id: string | null
        }
        Insert: {
          activity_type: string
          credits_earned?: number | null
          event_id: string
          id?: string
          is_verified?: boolean | null
          notes?: string | null
          submitted_at?: string
          user_id: string
          verified_at?: string | null
          verified_by_id?: string | null
        }
        Update: {
          activity_type?: string
          credits_earned?: number | null
          event_id?: string
          id?: string
          is_verified?: boolean | null
          notes?: string | null
          submitted_at?: string
          user_id?: string
          verified_at?: string | null
          verified_by_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_activities_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          banner_url: string | null
          capacity: number | null
          created_at: string
          created_by_id: string
          description: string | null
          end_at: string
          event_type: Database["public"]["Enums"]["event_type"] | null
          id: string
          links: Json | null
          location: string | null
          rsvp_count: number | null
          rsvp_form_url: string | null
          rsvp_open: boolean | null
          slug: string
          start_at: string
          title: string
          updated_at: string
          vertical: Database["public"]["Enums"]["vertical_type"] | null
          waitlist_count: number | null
        }
        Insert: {
          banner_url?: string | null
          capacity?: number | null
          created_at?: string
          created_by_id: string
          description?: string | null
          end_at: string
          event_type?: Database["public"]["Enums"]["event_type"] | null
          id?: string
          links?: Json | null
          location?: string | null
          rsvp_count?: number | null
          rsvp_form_url?: string | null
          rsvp_open?: boolean | null
          slug: string
          start_at: string
          title: string
          updated_at?: string
          vertical?: Database["public"]["Enums"]["vertical_type"] | null
          waitlist_count?: number | null
        }
        Update: {
          banner_url?: string | null
          capacity?: number | null
          created_at?: string
          created_by_id?: string
          description?: string | null
          end_at?: string
          event_type?: Database["public"]["Enums"]["event_type"] | null
          id?: string
          links?: Json | null
          location?: string | null
          rsvp_count?: number | null
          rsvp_form_url?: string | null
          rsvp_open?: boolean | null
          slug?: string
          start_at?: string
          title?: string
          updated_at?: string
          vertical?: Database["public"]["Enums"]["vertical_type"] | null
          waitlist_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "events_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "events_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "events_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      health_news: {
        Row: {
          category: string | null
          content: string | null
          created_at: string
          id: string
          is_active: boolean | null
          priority: string | null
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          content?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          priority?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          content?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          priority?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      hospitals: {
        Row: {
          address: string | null
          created_at: string
          district: string | null
          emergency_number: string | null
          hospital_type: string | null
          id: string
          is_active: boolean | null
          latitude: number | null
          longitude: number | null
          name: string
          phone_number: string | null
          services: string[] | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          created_at?: string
          district?: string | null
          emergency_number?: string | null
          hospital_type?: string | null
          id?: string
          is_active?: boolean | null
          latitude?: number | null
          longitude?: number | null
          name: string
          phone_number?: string | null
          services?: string[] | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          district?: string | null
          emergency_number?: string | null
          hospital_type?: string | null
          id?: string
          is_active?: boolean | null
          latitude?: number | null
          longitude?: number | null
          name?: string
          phone_number?: string | null
          services?: string[] | null
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          audience: Database["public"]["Enums"]["notification_audience"]
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["notification_kind"]
          payload: Json
          scheduled_at: string | null
          sent_at: string | null
        }
        Insert: {
          audience: Database["public"]["Enums"]["notification_audience"]
          created_at?: string
          id?: string
          kind: Database["public"]["Enums"]["notification_kind"]
          payload: Json
          scheduled_at?: string | null
          sent_at?: string | null
        }
        Update: {
          audience?: Database["public"]["Enums"]["notification_audience"]
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["notification_kind"]
          payload?: Json
          scheduled_at?: string | null
          sent_at?: string | null
        }
        Relationships: []
      }
      outbreaks: {
        Row: {
          cases_reported: number | null
          created_at: string
          description: string | null
          disease_name: string
          district: string
          id: string
          is_active: boolean | null
          reported_date: string
          severity_level: string | null
          status: string | null
          updated_at: string
        }
        Insert: {
          cases_reported?: number | null
          created_at?: string
          description?: string | null
          disease_name: string
          district: string
          id?: string
          is_active?: boolean | null
          reported_date?: string
          severity_level?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          cases_reported?: number | null
          created_at?: string
          description?: string | null
          disease_name?: string
          district?: string
          id?: string
          is_active?: boolean | null
          reported_date?: string
          severity_level?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          email: string
          github_username: string | null
          id: string
          name: string
          role: Database["public"]["Enums"]["user_role"] | null
          updated_at: string
          user_id: string
          verticals: Database["public"]["Enums"]["vertical_type"][] | null
          year: number | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email: string
          github_username?: string | null
          id?: string
          name: string
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string
          user_id: string
          verticals?: Database["public"]["Enums"]["vertical_type"][] | null
          year?: number | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string
          github_username?: string | null
          id?: string
          name?: string
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string
          user_id?: string
          verticals?: Database["public"]["Enums"]["vertical_type"][] | null
          year?: number | null
        }
        Relationships: []
      }
      project_mentors: {
        Row: {
          created_at: string
          id: string
          project_id: string
          role: Database["public"]["Enums"]["mentor_role"] | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          project_id: string
          role?: Database["public"]["Enums"]["mentor_role"] | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          project_id?: string
          role?: Database["public"]["Enums"]["mentor_role"] | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_mentors_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_mentors_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "project_mentors_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "project_mentors_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string
          created_by_id: string
          demo_url: string | null
          description: string | null
          id: string
          images: string[] | null
          max_collaborators: number | null
          mentor: string | null
          repo_url: string | null
          slug: string
          status: Database["public"]["Enums"]["project_status"] | null
          summary: string
          tags: string[] | null
          title: string
          updated_at: string
          vertical: Database["public"]["Enums"]["vertical_type"] | null
        }
        Insert: {
          created_at?: string
          created_by_id: string
          demo_url?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          max_collaborators?: number | null
          mentor?: string | null
          repo_url?: string | null
          slug: string
          status?: Database["public"]["Enums"]["project_status"] | null
          summary: string
          tags?: string[] | null
          title: string
          updated_at?: string
          vertical?: Database["public"]["Enums"]["vertical_type"] | null
        }
        Update: {
          created_at?: string
          created_by_id?: string
          demo_url?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          max_collaborators?: number | null
          mentor?: string | null
          repo_url?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["project_status"] | null
          summary?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          vertical?: Database["public"]["Enums"]["vertical_type"] | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "projects_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "projects_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      resource_requests: {
        Row: {
          created_at: string
          description: string
          fulfilled_by_id: string | null
          id: string
          links: Json | null
          priority: Database["public"]["Enums"]["request_priority"] | null
          requested_by_id: string
          status: Database["public"]["Enums"]["request_status"] | null
          tags: string[] | null
          title: string
          updated_at: string
          vertical: Database["public"]["Enums"]["vertical_type"] | null
        }
        Insert: {
          created_at?: string
          description: string
          fulfilled_by_id?: string | null
          id?: string
          links?: Json | null
          priority?: Database["public"]["Enums"]["request_priority"] | null
          requested_by_id: string
          status?: Database["public"]["Enums"]["request_status"] | null
          tags?: string[] | null
          title: string
          updated_at?: string
          vertical?: Database["public"]["Enums"]["vertical_type"] | null
        }
        Update: {
          created_at?: string
          description?: string
          fulfilled_by_id?: string | null
          id?: string
          links?: Json | null
          priority?: Database["public"]["Enums"]["request_priority"] | null
          requested_by_id?: string
          status?: Database["public"]["Enums"]["request_status"] | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          vertical?: Database["public"]["Enums"]["vertical_type"] | null
        }
        Relationships: [
          {
            foreignKeyName: "resource_requests_fulfilled_by_id_fkey"
            columns: ["fulfilled_by_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resource_requests_fulfilled_by_id_fkey"
            columns: ["fulfilled_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resource_requests_fulfilled_by_id_fkey"
            columns: ["fulfilled_by_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resource_requests_requested_by_id_fkey"
            columns: ["requested_by_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resource_requests_requested_by_id_fkey"
            columns: ["requested_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resource_requests_requested_by_id_fkey"
            columns: ["requested_by_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      resources: {
        Row: {
          created_at: string
          description: string | null
          file_key: string | null
          id: string
          slug: string
          status: Database["public"]["Enums"]["resource_status"] | null
          submitted_by_id: string
          tags: string[] | null
          title: string
          type: Database["public"]["Enums"]["resource_type"] | null
          updated_at: string
          url: string | null
          verified_by_id: string | null
          version: number | null
          vertical: Database["public"]["Enums"]["vertical_type"] | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          file_key?: string | null
          id?: string
          slug: string
          status?: Database["public"]["Enums"]["resource_status"] | null
          submitted_by_id: string
          tags?: string[] | null
          title: string
          type?: Database["public"]["Enums"]["resource_type"] | null
          updated_at?: string
          url?: string | null
          verified_by_id?: string | null
          version?: number | null
          vertical?: Database["public"]["Enums"]["vertical_type"] | null
        }
        Update: {
          created_at?: string
          description?: string | null
          file_key?: string | null
          id?: string
          slug?: string
          status?: Database["public"]["Enums"]["resource_status"] | null
          submitted_by_id?: string
          tags?: string[] | null
          title?: string
          type?: Database["public"]["Enums"]["resource_type"] | null
          updated_at?: string
          url?: string | null
          verified_by_id?: string | null
          version?: number | null
          vertical?: Database["public"]["Enums"]["vertical_type"] | null
        }
        Relationships: [
          {
            foreignKeyName: "resources_submitted_by_id_fkey"
            columns: ["submitted_by_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resources_submitted_by_id_fkey"
            columns: ["submitted_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resources_submitted_by_id_fkey"
            columns: ["submitted_by_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resources_verified_by_id_fkey"
            columns: ["verified_by_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resources_verified_by_id_fkey"
            columns: ["verified_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "resources_verified_by_id_fkey"
            columns: ["verified_by_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      rsvps: {
        Row: {
          created_at: string
          event_id: string
          id: string
          qr_code: string | null
          status: Database["public"]["Enums"]["rsvp_status"] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          qr_code?: string | null
          status?: Database["public"]["Enums"]["rsvp_status"] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          qr_code?: string | null
          status?: Database["public"]["Enums"]["rsvp_status"] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rsvps_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rsvps_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "rsvps_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "rsvps_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      tags: {
        Row: {
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["tag_kind"] | null
          name: string
        }
        Insert: {
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["tag_kind"] | null
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["tag_kind"] | null
          name?: string
        }
        Relationships: []
      }
      team_pairing_requests: {
        Row: {
          campaign_id: string
          contact_preferences: Json | null
          created_at: string
          created_by_id: string
          id: string
          looking_for: string
          problem_statement: string
          project_description: string
          skills_required: string[] | null
          status: string | null
          team_size: number | null
          updated_at: string
        }
        Insert: {
          campaign_id: string
          contact_preferences?: Json | null
          created_at?: string
          created_by_id: string
          id?: string
          looking_for: string
          problem_statement: string
          project_description: string
          skills_required?: string[] | null
          status?: string | null
          team_size?: number | null
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          contact_preferences?: Json | null
          created_at?: string
          created_by_id?: string
          id?: string
          looking_for?: string
          problem_statement?: string
          project_description?: string
          skills_required?: string[] | null
          status?: string | null
          team_size?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_pairing_requests_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_pairing_requests_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "team_pairing_requests_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "team_pairing_requests_created_by_id_fkey"
            columns: ["created_by_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      team_pairing_responses: {
        Row: {
          availability: string | null
          created_at: string
          email: string
          experience_level: string | null
          id: string
          phone_number: string | null
          portfolio_links: Json | null
          purpose: string
          request_id: string
          respondent_id: string
          skills: string[] | null
          status: string | null
          updated_at: string
          writeup: string
        }
        Insert: {
          availability?: string | null
          created_at?: string
          email: string
          experience_level?: string | null
          id?: string
          phone_number?: string | null
          portfolio_links?: Json | null
          purpose: string
          request_id: string
          respondent_id: string
          skills?: string[] | null
          status?: string | null
          updated_at?: string
          writeup: string
        }
        Update: {
          availability?: string | null
          created_at?: string
          email?: string
          experience_level?: string | null
          id?: string
          phone_number?: string | null
          portfolio_links?: Json | null
          purpose?: string
          request_id?: string
          respondent_id?: string
          skills?: string[] | null
          status?: string | null
          updated_at?: string
          writeup?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_pairing_responses_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "team_pairing_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_pairing_responses_respondent_id_fkey"
            columns: ["respondent_id"]
            isOneToOne: false
            referencedRelation: "leaderboard"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "team_pairing_responses_respondent_id_fkey"
            columns: ["respondent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "team_pairing_responses_respondent_id_fkey"
            columns: ["respondent_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_credits: {
        Row: {
          balance: number
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_purchases: {
        Row: {
          credits_spent: number
          expires_at: string | null
          id: string
          is_active: boolean | null
          purchased_at: string
          store_item_id: string
          user_id: string
        }
        Insert: {
          credits_spent: number
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          purchased_at?: string
          store_item_id: string
          user_id: string
        }
        Update: {
          credits_spent?: number
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          purchased_at?: string
          store_item_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_purchases_store_item_id_fkey"
            columns: ["store_item_id"]
            isOneToOne: false
            referencedRelation: "credit_store_items"
            referencedColumns: ["id"]
          },
        ]
      }
      vaccines: {
        Row: {
          age_group: string
          created_at: string
          description: string | null
          doses_required: number | null
          id: string
          interval_days: number | null
          is_active: boolean | null
          name: string
          updated_at: string
        }
        Insert: {
          age_group: string
          created_at?: string
          description?: string | null
          doses_required?: number | null
          id?: string
          interval_days?: number | null
          is_active?: boolean | null
          name: string
          updated_at?: string
        }
        Update: {
          age_group?: string
          created_at?: string
          description?: string | null
          doses_required?: number | null
          id?: string
          interval_days?: number | null
          is_active?: boolean | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      leaderboard: {
        Row: {
          avatar_url: string | null
          credits: number | null
          email: string | null
          name: string | null
          user_id: string | null
        }
        Relationships: []
      }
      public_profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          github_username: string | null
          id: string | null
          name: string | null
          role: Database["public"]["Enums"]["user_role"] | null
          updated_at: string | null
          user_id: string | null
          verticals: Database["public"]["Enums"]["vertical_type"][] | null
          year: number | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          github_username?: string | null
          id?: string | null
          name?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string | null
          user_id?: string | null
          verticals?: Database["public"]["Enums"]["vertical_type"][] | null
          year?: number | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          github_username?: string | null
          id?: string | null
          name?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string | null
          user_id?: string | null
          verticals?: Database["public"]["Enums"]["vertical_type"][] | null
          year?: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      can_view_public_profile: {
        Args: { profile_row: unknown }
        Returns: boolean
      }
    }
    Enums: {
      campaign_status:
        | "draft"
        | "active"
        | "completed"
        | "archived"
        | "upcoming"
      collab_status: "pending" | "accepted" | "declined"
      event_type: "workshop" | "talk" | "hack" | "meetup" | "contest" | "other"
      link_kind: "event" | "project" | "resource"
      mentor_role: "mentor" | "owner"
      notification_audience: "all" | "role" | "vertical" | "user"
      notification_kind: "email" | "discord" | "slack" | "webpush" | "inapp"
      project_status: "idea" | "prototype" | "active" | "archived"
      request_priority: "low" | "normal" | "high"
      request_status: "open" | "in_progress" | "fulfilled" | "closed"
      resource_status: "pending" | "approved" | "rejected"
      resource_type:
        | "note"
        | "playlist"
        | "repo"
        | "cheatsheet"
        | "slide"
        | "dataset"
        | "other"
      rsvp_status: "going" | "waitlist" | "checked_in" | "cancelled"
      tag_kind: "tech" | "topic" | "tool"
      user_role: "visitor" | "member" | "senior" | "lead" | "admin"
      vertical_type:
        | "ai_ml"
        | "ar_vr_gamedev"
        | "fullstack"
        | "cybersecurity"
        | "opensource"
        | "competitive_programming"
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
    Enums: {
      campaign_status: ["draft", "active", "completed", "archived", "upcoming"],
      collab_status: ["pending", "accepted", "declined"],
      event_type: ["workshop", "talk", "hack", "meetup", "contest", "other"],
      link_kind: ["event", "project", "resource"],
      mentor_role: ["mentor", "owner"],
      notification_audience: ["all", "role", "vertical", "user"],
      notification_kind: ["email", "discord", "slack", "webpush", "inapp"],
      project_status: ["idea", "prototype", "active", "archived"],
      request_priority: ["low", "normal", "high"],
      request_status: ["open", "in_progress", "fulfilled", "closed"],
      resource_status: ["pending", "approved", "rejected"],
      resource_type: [
        "note",
        "playlist",
        "repo",
        "cheatsheet",
        "slide",
        "dataset",
        "other",
      ],
      rsvp_status: ["going", "waitlist", "checked_in", "cancelled"],
      tag_kind: ["tech", "topic", "tool"],
      user_role: ["visitor", "member", "senior", "lead", "admin"],
      vertical_type: [
        "ai_ml",
        "ar_vr_gamedev",
        "fullstack",
        "cybersecurity",
        "opensource",
        "competitive_programming",
      ],
    },
  },
} as const
