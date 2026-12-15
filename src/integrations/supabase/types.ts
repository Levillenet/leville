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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_invitations: {
        Row: {
          created_at: string | null
          email: string
          expires_at: string | null
          id: string
          invited_by: string | null
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          expires_at?: string | null
          id?: string
          invited_by?: string | null
          used_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          expires_at?: string | null
          id?: string
          invited_by?: string | null
          used_at?: string | null
        }
        Relationships: []
      }
      apartment_maintenance: {
        Row: {
          apartment_id: string
          assignment_type: string
          contact_email_override: string | null
          created_at: string
          id: string
          maintenance_company_id: string | null
          property_id: string | null
        }
        ComputedFields: never
        Insert: {
          apartment_id: string
          assignment_type?: string
          contact_email_override?: string | null
          created_at?: string
          id?: string
          maintenance_company_id?: string | null
          property_id?: string | null
        }
        Update: {
          apartment_id?: string
          assignment_type?: string
          contact_email_override?: string | null
          created_at?: string
          id?: string
          maintenance_company_id?: string | null
          property_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "apartment_maintenance_maintenance_company_id_fkey"
            columns: ["maintenance_company_id"]
            isOneToOne: false
            referencedRelation: "maintenance_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apartment_maintenance_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      aurora_alerts: {
        Row: {
          created_at: string | null
          email: string
          id: string
          is_active: boolean | null
          language: string | null
          last_alert_sent: string | null
          unsubscribe_token: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          is_active?: boolean | null
          language?: string | null
          last_alert_sent?: string | null
          unsubscribe_token?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          language?: string | null
          last_alert_sent?: string | null
          unsubscribe_token?: string | null
        }
        Relationships: []
      }
      autoresponder_drafts: {
        Row: {
          ai_body: string | null
          ai_subject: string | null
          created_at: string
          decided_at: string | null
          decided_by: string | null
          detected_language: string | null
          detected_topic: string | null
          edited_body: string | null
          edited_subject: string | null
          error_message: string | null
          from_domain: string
          from_email: string
          from_name: string | null
          gmail_message_id: string
          gmail_thread_id: string | null
          id: string
          in_reply_to: string | null
          incoming_body: string | null
          incoming_subject: string | null
          matched_rule_id: string | null
          matched_rule_name: string | null
          references_header: string | null
          sent_at: string | null
          status: string
          updated_at: string
          was_edited: boolean
        }
        ComputedFields: never
        Insert: {
          ai_body?: string | null
          ai_subject?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          detected_language?: string | null
          detected_topic?: string | null
          edited_body?: string | null
          edited_subject?: string | null
          error_message?: string | null
          from_domain: string
          from_email: string
          from_name?: string | null
          gmail_message_id: string
          gmail_thread_id?: string | null
          id?: string
          in_reply_to?: string | null
          incoming_body?: string | null
          incoming_subject?: string | null
          matched_rule_id?: string | null
          matched_rule_name?: string | null
          references_header?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
          was_edited?: boolean
        }
        Update: {
          ai_body?: string | null
          ai_subject?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          detected_language?: string | null
          detected_topic?: string | null
          edited_body?: string | null
          edited_subject?: string | null
          error_message?: string | null
          from_domain?: string
          from_email?: string
          from_name?: string | null
          gmail_message_id?: string
          gmail_thread_id?: string | null
          id?: string
          in_reply_to?: string | null
          incoming_body?: string | null
          incoming_subject?: string | null
          matched_rule_id?: string | null
          matched_rule_name?: string | null
          references_header?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
          was_edited?: boolean
        }
        Relationships: []
      }
      autoresponder_learned: {
        Row: {
          approved_body: string
          approved_subject: string
          created_at: string
          id: string
          is_active: boolean
          language: string
          source_body: string | null
          source_subject: string | null
          topic: string | null
          updated_at: string
          use_count: number
          was_edited: boolean
        }
        ComputedFields: never
        Insert: {
          approved_body: string
          approved_subject: string
          created_at?: string
          id?: string
          is_active?: boolean
          language?: string
          source_body?: string | null
          source_subject?: string | null
          topic?: string | null
          updated_at?: string
          use_count?: number
          was_edited?: boolean
        }
        Update: {
          approved_body?: string
          approved_subject?: string
          created_at?: string
          id?: string
          is_active?: boolean
          language?: string
          source_body?: string | null
          source_subject?: string | null
          topic?: string | null
          updated_at?: string
          use_count?: number
          was_edited?: boolean
        }
        Relationships: []
      }
      autoresponder_log: {
        Row: {
          action: string
          created_at: string
          error_message: string | null
          from_domain: string
          from_email: string
          gmail_message_id: string
          gmail_thread_id: string | null
          id: string
          is_test: boolean
          matched_rule_id: string | null
          matched_rule_name: string | null
          received_at: string
          reply_body: string | null
          reply_sent_at: string | null
          reply_subject: string | null
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          error_message?: string | null
          from_domain: string
          from_email: string
          gmail_message_id: string
          gmail_thread_id?: string | null
          id?: string
          is_test?: boolean
          matched_rule_id?: string | null
          matched_rule_name?: string | null
          received_at?: string
          reply_body?: string | null
          reply_sent_at?: string | null
          reply_subject?: string | null
          subject?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          error_message?: string | null
          from_domain?: string
          from_email?: string
          gmail_message_id?: string
          gmail_thread_id?: string | null
          id?: string
          is_test?: boolean
          matched_rule_id?: string | null
          matched_rule_name?: string | null
          received_at?: string
          reply_body?: string | null
          reply_sent_at?: string | null
          reply_subject?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "autoresponder_log_matched_rule_id_fkey"
            columns: ["matched_rule_id"]
            isOneToOne: false
            referencedRelation: "autoresponder_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      autoresponder_rules: {
        Row: {
          active_days: number[]
          active_hours_end: string
          active_hours_start: string
          ai_extra_instructions: string | null
          cooldown_hours: number
          created_at: string
          id: string
          is_active: boolean
          match_domain: string
          match_keywords: string[]
          name: string
          priority: number
          response_mode: string
          template_body: NonNullable<Json>
          template_subject: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_days?: number[]
          active_hours_end?: string
          active_hours_start?: string
          ai_extra_instructions?: string | null
          cooldown_hours?: number
          created_at?: string
          id?: string
          is_active?: boolean
          match_domain?: string
          match_keywords?: string[]
          name: string
          priority?: number
          response_mode?: string
          template_body?: NonNullable<Json>
          template_subject?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          active_days?: number[]
          active_hours_end?: string
          active_hours_start?: string
          ai_extra_instructions?: string | null
          cooldown_hours?: number
          created_at?: string
          id?: string
          is_active?: boolean
          match_domain?: string
          match_keywords?: string[]
          name?: string
          priority?: number
          response_mode?: string
          template_body?: NonNullable<Json>
          template_subject?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      autoresponder_settings: {
        Row: {
          ai_drafts_enabled: boolean
          ai_replies_enabled: boolean
          ai_system_prompt: string
          always_require_approval: boolean
          auto_send_hours_end: string
          auto_send_hours_start: string
          auto_send_topics: string[]
          away_body: NonNullable<Json>
          away_hours_end: string
          away_hours_start: string
          away_only_in_window: boolean
          away_send_outside_topics: boolean
          away_subject: NonNullable<Json>
          created_at: string
          default_language: string
          enabled: boolean
          enabled_at: string | null
          id: number
          last_poll_at: string | null
          mailbox_label: string
          poll_interval_minutes: number
          signature_html: string
          test_mode: boolean
          test_recipients: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_drafts_enabled?: boolean
          ai_replies_enabled?: boolean
          ai_system_prompt?: string
          always_require_approval?: boolean
          auto_send_hours_end?: string
          auto_send_hours_start?: string
          auto_send_topics?: string[]
          away_body?: NonNullable<Json>
          away_hours_end?: string
          away_hours_start?: string
          away_only_in_window?: boolean
          away_send_outside_topics?: boolean
          away_subject?: NonNullable<Json>
          created_at?: string
          default_language?: string
          enabled?: boolean
          enabled_at?: string | null
          id?: number
          last_poll_at?: string | null
          mailbox_label?: string
          poll_interval_minutes?: number
          signature_html?: string
          test_mode?: boolean
          test_recipients?: string[]
          updated_at?: string
        }
        Update: {
          ai_drafts_enabled?: boolean
          ai_replies_enabled?: boolean
          ai_system_prompt?: string
          always_require_approval?: boolean
          auto_send_hours_end?: string
          auto_send_hours_start?: string
          auto_send_topics?: string[]
          away_body?: NonNullable<Json>
          away_hours_end?: string
          away_hours_start?: string
          away_only_in_window?: boolean
          away_send_outside_topics?: boolean
          away_subject?: NonNullable<Json>
          created_at?: string
          default_language?: string
          enabled?: boolean
          enabled_at?: string | null
          id?: number
          last_poll_at?: string | null
          mailbox_label?: string
          poll_interval_minutes?: number
          signature_html?: string
          test_mode?: boolean
          test_recipients?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      beds24_cache: {
        Row: {
          data: NonNullable<Json>
          fetched_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          data: NonNullable<Json>
          fetched_at?: string
          id: string
        }
        Update: {
          data?: NonNullable<Json>
          fetched_at?: string
          id?: string
        }
        Relationships: []
      }
      booking_terms: {
        Row: {
          content_de: string | null
          content_en: string | null
          content_es: string | null
          content_fi: string
          content_fr: string | null
          content_sv: string | null
          created_at: string
          id: string
          section_key: string
          sort_order: number
          title_de: string | null
          title_en: string | null
          title_es: string | null
          title_fi: string
          title_fr: string | null
          title_sv: string | null
          translations_updated_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_de?: string | null
          content_en?: string | null
          content_es?: string | null
          content_fi: string
          content_fr?: string | null
          content_sv?: string | null
          created_at?: string
          id?: string
          section_key: string
          sort_order?: number
          title_de?: string | null
          title_en?: string | null
          title_es?: string | null
          title_fi: string
          title_fr?: string | null
          title_sv?: string | null
          translations_updated_at?: string | null
          updated_at?: string
        }
        Update: {
          content_de?: string | null
          content_en?: string | null
          content_es?: string | null
          content_fi?: string
          content_fr?: string | null
          content_sv?: string | null
          created_at?: string
          id?: string
          section_key?: string
          sort_order?: number
          title_de?: string | null
          title_en?: string | null
          title_es?: string | null
          title_fi?: string
          title_fr?: string | null
          title_sv?: string | null
          translations_updated_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      chatbot_logs: {
        Row: {
          bot_response: string | null
          created_at: string
          detected_language: string | null
          id: string
          property_mentioned: string | null
          user_message: string
        }
        ComputedFields: never
        Insert: {
          bot_response?: string | null
          created_at?: string
          detected_language?: string | null
          id?: string
          property_mentioned?: string | null
          user_message: string
        }
        Update: {
          bot_response?: string | null
          created_at?: string
          detected_language?: string | null
          id?: string
          property_mentioned?: string | null
          user_message?: string
        }
        Relationships: []
      }
      cleaning_status: {
        Row: {
          booking_id: string | null
          check_in_date: string
          cleaned_at: string | null
          cleaned_by: string | null
          created_at: string | null
          guest_email: string | null
          guest_name: string | null
          guest_phone: string | null
          id: string
          notification_sent_at: string | null
          property_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          check_in_date: string
          cleaned_at?: string | null
          cleaned_by?: string | null
          created_at?: string | null
          guest_email?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          notification_sent_at?: string | null
          property_id: string
          updated_at?: string | null
        }
        Update: {
          booking_id?: string | null
          check_in_date?: string
          cleaned_at?: string | null
          cleaned_by?: string | null
          created_at?: string | null
          guest_email?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          notification_sent_at?: string | null
          property_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      download_logs: {
        Row: {
          document_type: string
          downloaded_at: string
          id: string
          language: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          document_type: string
          downloaded_at?: string
          id?: string
          language?: string | null
          user_agent?: string | null
        }
        Update: {
          document_type?: string
          downloaded_at?: string
          id?: string
          language?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      floor_heating_history: {
        Row: {
          air_temperature: number | null
          apartment_code: string
          created_at: string | null
          device_id: string
          device_name: string
          floor_temperature: number | null
          homey_id: string
          homey_name: string | null
          id: string
          power_on: boolean | null
          recorded_at: string | null
          target_temperature: number | null
        }
        ComputedFields: never
        Insert: {
          air_temperature?: number | null
          apartment_code: string
          created_at?: string | null
          device_id: string
          device_name: string
          floor_temperature?: number | null
          homey_id: string
          homey_name?: string | null
          id?: string
          power_on?: boolean | null
          recorded_at?: string | null
          target_temperature?: number | null
        }
        Update: {
          air_temperature?: number | null
          apartment_code?: string
          created_at?: string | null
          device_id?: string
          device_name?: string
          floor_temperature?: number | null
          homey_id?: string
          homey_name?: string | null
          id?: string
          power_on?: boolean | null
          recorded_at?: string | null
          target_temperature?: number | null
        }
        Relationships: []
      }
      group_inquiries: {
        Row: {
          arrival: string | null
          building: string
          created_at: string
          departure: string | null
          email: string
          group_size: string
          group_type: string
          id: string
          language: string
          message: string | null
          name: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          arrival?: string | null
          building: string
          created_at?: string
          departure?: string | null
          email: string
          group_size: string
          group_type: string
          id?: string
          language?: string
          message?: string | null
          name: string
          phone?: string | null
        }
        Update: {
          arrival?: string | null
          building?: string
          created_at?: string
          departure?: string | null
          email?: string
          group_size?: string
          group_type?: string
          id?: string
          language?: string
          message?: string | null
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      guide_images: {
        Row: {
          caption: string | null
          created_at: string
          id: string
          image_url: string
          property_id: string
          section_key: string | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          id?: string
          image_url: string
          property_id: string
          section_key?: string | null
          sort_order?: number
        }
        Update: {
          caption?: string | null
          created_at?: string
          id?: string
          image_url?: string
          property_id?: string
          section_key?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "guide_images_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "guide_properties"
            referencedColumns: ["id"]
          },
        ]
      }
      guide_properties: {
        Row: {
          address: string | null
          bathrooms: string | null
          bedrooms: string | null
          check_in_time: string | null
          check_out_time: string | null
          contact_email: string | null
          contact_phone: string | null
          contact_whatsapp: string | null
          created_at: string
          hero_image_url: string | null
          id: string
          is_published: boolean | null
          latitude: number | null
          longitude: number | null
          max_guests: number | null
          name: string
          slug: string
          updated_at: string
          wifi_name: string | null
          wifi_password: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          bathrooms?: string | null
          bedrooms?: string | null
          check_in_time?: string | null
          check_out_time?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          contact_whatsapp?: string | null
          created_at?: string
          hero_image_url?: string | null
          id?: string
          is_published?: boolean | null
          latitude?: number | null
          longitude?: number | null
          max_guests?: number | null
          name: string
          slug: string
          updated_at?: string
          wifi_name?: string | null
          wifi_password?: string | null
        }
        Update: {
          address?: string | null
          bathrooms?: string | null
          bedrooms?: string | null
          check_in_time?: string | null
          check_out_time?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          contact_whatsapp?: string | null
          created_at?: string
          hero_image_url?: string | null
          id?: string
          is_published?: boolean | null
          latitude?: number | null
          longitude?: number | null
          max_guests?: number | null
          name?: string
          slug?: string
          updated_at?: string
          wifi_name?: string | null
          wifi_password?: string | null
        }
        Relationships: []
      }
      guide_sections: {
        Row: {
          content: string | null
          created_at: string
          icon: string | null
          id: string
          is_visible: boolean | null
          property_id: string
          section_key: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_visible?: boolean | null
          property_id: string
          section_key: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_visible?: boolean | null
          property_id?: string
          section_key?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guide_sections_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "guide_properties"
            referencedColumns: ["id"]
          },
        ]
      }
      heat_pump_checkout_drop_log: {
        Row: {
          created_at: string
          device_id: number
          dropped_at: string
          from_temperature: number | null
          id: string
          property_id: string
          to_temperature: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: number
          dropped_at?: string
          from_temperature?: number | null
          id?: string
          property_id: string
          to_temperature: number
        }
        Update: {
          created_at?: string
          device_id?: number
          dropped_at?: string
          from_temperature?: number | null
          id?: string
          property_id?: string
          to_temperature?: number
        }
        Relationships: []
      }
      heat_pump_defrost_log: {
        Row: {
          created_at: string | null
          device_id: number
          duration_seconds: number | null
          ended_at: string | null
          id: string
          started_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          device_id: number
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          started_at?: string
        }
        Update: {
          created_at?: string | null
          device_id?: number
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          started_at?: string
        }
        Relationships: []
      }
      heat_pump_efficiency_metrics: {
        Row: {
          created_at: string | null
          degree_minutes: number | null
          device_id: number
          efficiency_status: string | null
          id: string
          notes: string | null
          outdoor_temp_at_calculation: number | null
          recorded_at: string | null
          recovery_speed: number | null
          temp_debt: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          degree_minutes?: number | null
          device_id: number
          efficiency_status?: string | null
          id?: string
          notes?: string | null
          outdoor_temp_at_calculation?: number | null
          recorded_at?: string | null
          recovery_speed?: number | null
          temp_debt?: number | null
        }
        Update: {
          created_at?: string | null
          degree_minutes?: number | null
          device_id?: number
          efficiency_status?: string | null
          id?: string
          notes?: string | null
          outdoor_temp_at_calculation?: number | null
          recorded_at?: string | null
          recovery_speed?: number | null
          temp_debt?: number | null
        }
        Relationships: []
      }
      heat_pump_fan_reset_log: {
        Row: {
          created_at: string
          device_id: number
          from_fan_speed: number
          id: string
          reset_at: string
          to_fan_speed: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: number
          from_fan_speed: number
          id?: string
          reset_at?: string
          to_fan_speed: number
        }
        Update: {
          created_at?: string
          device_id?: number
          from_fan_speed?: number
          id?: string
          reset_at?: string
          to_fan_speed?: number
        }
        Relationships: []
      }
      heat_pump_fleet_baseline: {
        Row: {
          created_at: string | null
          device_count: number | null
          fleet_avg_recovery_speed: number | null
          fleet_avg_temp_debt: number | null
          id: string
          outdoor_temp_range: string
          sample_count: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          device_count?: number | null
          fleet_avg_recovery_speed?: number | null
          fleet_avg_temp_debt?: number | null
          id?: string
          outdoor_temp_range: string
          sample_count?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          device_count?: number | null
          fleet_avg_recovery_speed?: number | null
          fleet_avg_temp_debt?: number | null
          id?: string
          outdoor_temp_range?: string
          sample_count?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      heat_pump_global_settings: {
        Row: {
          checkout_drop_enabled: boolean
          checkout_drop_temperature: number
          checkout_drop_time: string
          created_at: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checkout_drop_enabled?: boolean
          checkout_drop_temperature?: number
          checkout_drop_time?: string
          created_at?: string
          id?: string
          updated_at?: string
        }
        Update: {
          checkout_drop_enabled?: boolean
          checkout_drop_temperature?: number
          checkout_drop_time?: string
          created_at?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      heat_pump_history: {
        Row: {
          actual_outdoor_temp: number | null
          device_id: number
          fan_speed: number | null
          id: string
          operating_state: string
          operation_mode: string | null
          outdoor_temperature: number | null
          power: boolean | null
          recorded_at: string | null
          room_temperature: number | null
          set_temperature: number | null
          shelly_measured_at: string | null
          shelly_outdoor_temp: number | null
        }
        ComputedFields: never
        Insert: {
          actual_outdoor_temp?: number | null
          device_id: number
          fan_speed?: number | null
          id?: string
          operating_state: string
          operation_mode?: string | null
          outdoor_temperature?: number | null
          power?: boolean | null
          recorded_at?: string | null
          room_temperature?: number | null
          set_temperature?: number | null
          shelly_measured_at?: string | null
          shelly_outdoor_temp?: number | null
        }
        Update: {
          actual_outdoor_temp?: number | null
          device_id?: number
          fan_speed?: number | null
          id?: string
          operating_state?: string
          operation_mode?: string | null
          outdoor_temperature?: number | null
          power?: boolean | null
          recorded_at?: string | null
          room_temperature?: number | null
          set_temperature?: number | null
          shelly_measured_at?: string | null
          shelly_outdoor_temp?: number | null
        }
        Relationships: []
      }
      heat_pump_performance_baseline: {
        Row: {
          avg_recovery_speed: number | null
          avg_temp_debt: number | null
          created_at: string | null
          device_id: number
          id: string
          outdoor_temp_range: string
          sample_count: number | null
          total_recovery_time_seconds: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avg_recovery_speed?: number | null
          avg_temp_debt?: number | null
          created_at?: string | null
          device_id: number
          id?: string
          outdoor_temp_range: string
          sample_count?: number | null
          total_recovery_time_seconds?: number | null
          updated_at?: string | null
        }
        Update: {
          avg_recovery_speed?: number | null
          avg_temp_debt?: number | null
          created_at?: string | null
          device_id?: number
          id?: string
          outdoor_temp_range?: string
          sample_count?: number | null
          total_recovery_time_seconds?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      heat_pump_recovery_log: {
        Row: {
          created_at: string | null
          defrost_ended_at: string
          device_id: number
          id: string
          outdoor_temperature: number | null
          recovery_duration_seconds: number | null
          recovery_speed: number | null
          target_reached_at: string | null
          temperature_delta: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          defrost_ended_at: string
          device_id: number
          id?: string
          outdoor_temperature?: number | null
          recovery_duration_seconds?: number | null
          recovery_speed?: number | null
          target_reached_at?: string | null
          temperature_delta?: number | null
        }
        Update: {
          created_at?: string | null
          defrost_ended_at?: string
          device_id?: number
          id?: string
          outdoor_temperature?: number | null
          recovery_duration_seconds?: number | null
          recovery_speed?: number | null
          target_reached_at?: string | null
          temperature_delta?: number | null
        }
        Relationships: []
      }
      heat_pump_settings: {
        Row: {
          created_at: string | null
          degree_minutes: number | null
          device_id: number
          device_name: string | null
          efficiency_status: string | null
          fan_auto_recovery: boolean | null
          fan_recovery_delay_minutes: number | null
          id: string
          last_known_state: string | null
          last_vane_reset_at: string | null
          max_temp_limit: number | null
          max_temp_reset_delay_minutes: number | null
          max_temp_reset_enabled: boolean | null
          next_checkout_drop_at: string | null
          original_set_temperature: number | null
          pending_fan_recovery_at: string | null
          pending_fan_speed: number | null
          pending_temp_reset_at: string | null
          pending_vane_recovery_at: string | null
          recovery_tracking_start_temp: number | null
          recovery_tracking_started_at: string | null
          updated_at: string | null
          vane_auto_recovery: boolean
          vane_horizontal_default: number | null
          vane_recovery_delay_minutes: number
          vane_recovery_error: string | null
          vane_vertical_default: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          degree_minutes?: number | null
          device_id: number
          device_name?: string | null
          efficiency_status?: string | null
          fan_auto_recovery?: boolean | null
          fan_recovery_delay_minutes?: number | null
          id?: string
          last_known_state?: string | null
          last_vane_reset_at?: string | null
          max_temp_limit?: number | null
          max_temp_reset_delay_minutes?: number | null
          max_temp_reset_enabled?: boolean | null
          next_checkout_drop_at?: string | null
          original_set_temperature?: number | null
          pending_fan_recovery_at?: string | null
          pending_fan_speed?: number | null
          pending_temp_reset_at?: string | null
          pending_vane_recovery_at?: string | null
          recovery_tracking_start_temp?: number | null
          recovery_tracking_started_at?: string | null
          updated_at?: string | null
          vane_auto_recovery?: boolean
          vane_horizontal_default?: number | null
          vane_recovery_delay_minutes?: number
          vane_recovery_error?: string | null
          vane_vertical_default?: number | null
        }
        Update: {
          created_at?: string | null
          degree_minutes?: number | null
          device_id?: number
          device_name?: string | null
          efficiency_status?: string | null
          fan_auto_recovery?: boolean | null
          fan_recovery_delay_minutes?: number | null
          id?: string
          last_known_state?: string | null
          last_vane_reset_at?: string | null
          max_temp_limit?: number | null
          max_temp_reset_delay_minutes?: number | null
          max_temp_reset_enabled?: boolean | null
          next_checkout_drop_at?: string | null
          original_set_temperature?: number | null
          pending_fan_recovery_at?: string | null
          pending_fan_speed?: number | null
          pending_temp_reset_at?: string | null
          pending_vane_recovery_at?: string | null
          recovery_tracking_start_temp?: number | null
          recovery_tracking_started_at?: string | null
          updated_at?: string | null
          vane_auto_recovery?: boolean
          vane_horizontal_default?: number | null
          vane_recovery_delay_minutes?: number
          vane_recovery_error?: string | null
          vane_vertical_default?: number | null
        }
        Relationships: []
      }
      heat_pump_temp_reset_log: {
        Row: {
          created_at: string
          device_id: number
          id: string
          original_temperature: number
          reset_at: string
          reset_to_temperature: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: number
          id?: string
          original_temperature: number
          reset_at?: string
          reset_to_temperature: number
        }
        Update: {
          created_at?: string
          device_id?: number
          id?: string
          original_temperature?: number
          reset_at?: string
          reset_to_temperature?: number
        }
        Relationships: []
      }
      maintenance_companies: {
        Row: {
          company_types: string[]
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          company_types?: string[]
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
        }
        Update: {
          company_types?: string[]
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      maintenance_settings: {
        Row: {
          created_at: string | null
          id: string
          updated_at: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id: string
          updated_at?: string | null
          value: NonNullable<Json>
        }
        Update: {
          created_at?: string | null
          id?: string
          updated_at?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      message_logs: {
        Row: {
          apartment_name: string | null
          guest_name: string
          id: string
          message_content: string
          phone: string
          sent_at: string | null
          sent_by: string | null
          template_name: string | null
        }
        ComputedFields: never
        Insert: {
          apartment_name?: string | null
          guest_name: string
          id?: string
          message_content: string
          phone: string
          sent_at?: string | null
          sent_by?: string | null
          template_name?: string | null
        }
        Update: {
          apartment_name?: string | null
          guest_name?: string
          id?: string
          message_content?: string
          phone?: string
          sent_at?: string | null
          sent_by?: string | null
          template_name?: string | null
        }
        Relationships: []
      }
      message_templates: {
        Row: {
          created_at: string | null
          id: string
          is_default: boolean | null
          message: string
          name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          message: string
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          message?: string
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      moder_property_mapping: {
        Row: {
          beds24_room_id: string
          cleaning_fee: number | null
          created_at: string | null
          id: string
          linen_price: number | null
          max_guests: number | null
          moder_room_type_id: number | null
          property_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          beds24_room_id: string
          cleaning_fee?: number | null
          created_at?: string | null
          id?: string
          linen_price?: number | null
          max_guests?: number | null
          moder_room_type_id?: number | null
          property_name: string
          updated_at?: string | null
        }
        Update: {
          beds24_room_id?: string
          cleaning_fee?: number | null
          created_at?: string | null
          id?: string
          linen_price?: number | null
          max_guests?: number | null
          moder_room_type_id?: number | null
          property_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      page_views: {
        Row: {
          aikuiset: number | null
          country: string | null
          created_at: string
          device_type: string | null
          haku_id: string | null
          henkiloita: number | null
          id: string
          jousto: number | null
          kieli: string | null
          kohde: string | null
          lahto: string | null
          language: string | null
          lapset: number | null
          minimi_oita: number | null
          oita: number | null
          path: string
          referrer: string | null
          saapuminen: string | null
          scroll_depth: number | null
          session_id: string | null
          siirto_pv: number | null
          tilanne: string | null
          time_on_page: number | null
          tulos_vapaita: number | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          vaihtoehtoja: number | null
          valittu_lahto: string | null
          valittu_saapuminen: string | null
          viewport_w: number | null
          yhdistelma_hinta: number | null
          yhdistelma_kohteet: string | null
          yhdistelma_naytetty: boolean | null
          yhdistelma_talo: string | null
        }
        ComputedFields: never
        Insert: {
          aikuiset?: number | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          haku_id?: string | null
          henkiloita?: number | null
          id?: string
          jousto?: number | null
          kieli?: string | null
          kohde?: string | null
          lahto?: string | null
          language?: string | null
          lapset?: number | null
          minimi_oita?: number | null
          oita?: number | null
          path: string
          referrer?: string | null
          saapuminen?: string | null
          scroll_depth?: number | null
          session_id?: string | null
          siirto_pv?: number | null
          tilanne?: string | null
          time_on_page?: number | null
          tulos_vapaita?: number | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          vaihtoehtoja?: number | null
          valittu_lahto?: string | null
          valittu_saapuminen?: string | null
          viewport_w?: number | null
          yhdistelma_hinta?: number | null
          yhdistelma_kohteet?: string | null
          yhdistelma_naytetty?: boolean | null
          yhdistelma_talo?: string | null
        }
        Update: {
          aikuiset?: number | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          haku_id?: string | null
          henkiloita?: number | null
          id?: string
          jousto?: number | null
          kieli?: string | null
          kohde?: string | null
          lahto?: string | null
          language?: string | null
          lapset?: number | null
          minimi_oita?: number | null
          oita?: number | null
          path?: string
          referrer?: string | null
          saapuminen?: string | null
          scroll_depth?: number | null
          session_id?: string | null
          siirto_pv?: number | null
          tilanne?: string | null
          time_on_page?: number | null
          tulos_vapaita?: number | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          vaihtoehtoja?: number | null
          valittu_lahto?: string | null
          valittu_saapuminen?: string | null
          viewport_w?: number | null
          yhdistelma_hinta?: number | null
          yhdistelma_kohteet?: string | null
          yhdistelma_naytetty?: boolean | null
          yhdistelma_talo?: string | null
        }
        Relationships: []
      }
      period_settings: {
        Row: {
          check_in: string
          check_out: string
          created_at: string | null
          custom_discount: number | null
          has_ski_pass: boolean | null
          has_special_offer: boolean | null
          id: string
          property_id: string
          show_discount: boolean | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          check_in: string
          check_out: string
          created_at?: string | null
          custom_discount?: number | null
          has_ski_pass?: boolean | null
          has_special_offer?: boolean | null
          id?: string
          property_id: string
          show_discount?: boolean | null
          updated_at?: string | null
        }
        Update: {
          check_in?: string
          check_out?: string
          created_at?: string | null
          custom_discount?: number | null
          has_ski_pass?: boolean | null
          has_special_offer?: boolean | null
          id?: string
          property_id?: string
          show_discount?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
      promo_banner_clicks: {
        Row: {
          banner_id: string | null
          banner_title: string | null
          created_at: string
          id: string
          language: string | null
          placement: string | null
          referrer: string | null
          session_id: string | null
          target_url: string | null
        }
        ComputedFields: never
        Insert: {
          banner_id?: string | null
          banner_title?: string | null
          created_at?: string
          id?: string
          language?: string | null
          placement?: string | null
          referrer?: string | null
          session_id?: string | null
          target_url?: string | null
        }
        Update: {
          banner_id?: string | null
          banner_title?: string | null
          created_at?: string
          id?: string
          language?: string | null
          placement?: string | null
          referrer?: string | null
          session_id?: string | null
          target_url?: string | null
        }
        Relationships: []
      }
      promo_banners: {
        Row: {
          button_text_de: string | null
          button_text_en: string | null
          button_text_es: string | null
          button_text_fi: string | null
          button_text_fr: string | null
          button_text_nl: string | null
          button_text_sv: string | null
          created_at: string
          expires_at: string
          heading_de: string | null
          heading_en: string | null
          heading_es: string | null
          heading_fi: string | null
          heading_fr: string | null
          heading_nl: string | null
          heading_sv: string | null
          id: string
          is_active: boolean
          placement: string
          redirect_localized: boolean
          route_key: string | null
          starts_at: string
          subtext_de: string | null
          subtext_en: string | null
          subtext_es: string | null
          subtext_fi: string | null
          subtext_fr: string | null
          subtext_nl: string | null
          subtext_sv: string | null
          target_url: string
          theme: string
          title: string
        }
        ComputedFields: never
        Insert: {
          button_text_de?: string | null
          button_text_en?: string | null
          button_text_es?: string | null
          button_text_fi?: string | null
          button_text_fr?: string | null
          button_text_nl?: string | null
          button_text_sv?: string | null
          created_at?: string
          expires_at: string
          heading_de?: string | null
          heading_en?: string | null
          heading_es?: string | null
          heading_fi?: string | null
          heading_fr?: string | null
          heading_nl?: string | null
          heading_sv?: string | null
          id?: string
          is_active?: boolean
          placement?: string
          redirect_localized?: boolean
          route_key?: string | null
          starts_at?: string
          subtext_de?: string | null
          subtext_en?: string | null
          subtext_es?: string | null
          subtext_fi?: string | null
          subtext_fr?: string | null
          subtext_nl?: string | null
          subtext_sv?: string | null
          target_url?: string
          theme?: string
          title: string
        }
        Update: {
          button_text_de?: string | null
          button_text_en?: string | null
          button_text_es?: string | null
          button_text_fi?: string | null
          button_text_fr?: string | null
          button_text_nl?: string | null
          button_text_sv?: string | null
          created_at?: string
          expires_at?: string
          heading_de?: string | null
          heading_en?: string | null
          heading_es?: string | null
          heading_fi?: string | null
          heading_fr?: string | null
          heading_nl?: string | null
          heading_sv?: string | null
          id?: string
          is_active?: boolean
          placement?: string
          redirect_localized?: boolean
          route_key?: string | null
          starts_at?: string
          subtext_de?: string | null
          subtext_en?: string | null
          subtext_es?: string | null
          subtext_fi?: string | null
          subtext_fr?: string | null
          subtext_nl?: string | null
          subtext_sv?: string | null
          target_url?: string
          theme?: string
          title?: string
        }
        Relationships: []
      }
      properties: {
        Row: {
          business_id: string | null
          contact_email: string | null
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          business_id?: string | null
          contact_email?: string | null
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          business_id?: string | null
          contact_email?: string | null
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      property_maintenance: {
        Row: {
          cleaning_email: string | null
          cleaning_fee: number | null
          created_at: string | null
          heat_pump_name: string | null
          id: string
          linen_price_per_person: number | null
          max_guests: number | null
          notes: string | null
          owner_email: string | null
          property_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cleaning_email?: string | null
          cleaning_fee?: number | null
          created_at?: string | null
          heat_pump_name?: string | null
          id?: string
          linen_price_per_person?: number | null
          max_guests?: number | null
          notes?: string | null
          owner_email?: string | null
          property_id: string
          updated_at?: string | null
        }
        Update: {
          cleaning_email?: string | null
          cleaning_fee?: number | null
          created_at?: string | null
          heat_pump_name?: string | null
          id?: string
          linen_price_per_person?: number | null
          max_guests?: number | null
          notes?: string | null
          owner_email?: string | null
          property_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      property_settings: {
        Row: {
          cleaning_fee: number | null
          created_at: string | null
          discount_1_night: number | null
          discount_2_nights: number | null
          discount_3_plus_nights: number | null
          id: string
          marketing_name: string | null
          property_id: string
          show_discount: boolean | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cleaning_fee?: number | null
          created_at?: string | null
          discount_1_night?: number | null
          discount_2_nights?: number | null
          discount_3_plus_nights?: number | null
          id?: string
          marketing_name?: string | null
          property_id: string
          show_discount?: boolean | null
          updated_at?: string | null
        }
        Update: {
          cleaning_fee?: number | null
          created_at?: string | null
          discount_1_night?: number | null
          discount_2_nights?: number | null
          discount_3_plus_nights?: number | null
          id?: string
          marketing_name?: string | null
          property_id?: string
          show_discount?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
      rate_limit_attempts: {
        Row: {
          attempts: number
          bucket: string
          client_key: string
          id: string
          updated_at: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          bucket: string
          client_key: string
          id?: string
          updated_at?: string
          window_started_at?: string
        }
        Update: {
          attempts?: number
          bucket?: string
          client_key?: string
          id?: string
          updated_at?: string
          window_started_at?: string
        }
        Relationships: []
      }
      seo_pages: {
        Row: {
          component_name: string
          created_at: string
          id: string
          is_published: boolean
          lang: string
          path: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          component_name: string
          created_at?: string
          id?: string
          is_published?: boolean
          lang?: string
          path: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          component_name?: string
          created_at?: string
          id?: string
          is_published?: boolean
          lang?: string
          path?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          created_at: string
          id: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      ski_pass_capacity: {
        Row: {
          allocated_passes: number | null
          created_at: string | null
          date: string
          id: string
          max_passes: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          allocated_passes?: number | null
          created_at?: string | null
          date: string
          id?: string
          max_passes?: number | null
          updated_at?: string | null
        }
        Update: {
          allocated_passes?: number | null
          created_at?: string | null
          date?: string
          id?: string
          max_passes?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      ticket_apartments: {
        Row: {
          apartment_id: string
          apartment_name: string
          created_at: string
          guest_departure_date: string | null
          id: string
          next_guest_arrival_date: string | null
          resolve_token: string
          resolved_at: string | null
          status: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          apartment_id: string
          apartment_name?: string
          created_at?: string
          guest_departure_date?: string | null
          id?: string
          next_guest_arrival_date?: string | null
          resolve_token?: string
          resolved_at?: string | null
          status?: string
          ticket_id: string
        }
        Update: {
          apartment_id?: string
          apartment_name?: string
          created_at?: string
          guest_departure_date?: string | null
          id?: string
          next_guest_arrival_date?: string | null
          resolve_token?: string
          resolved_at?: string | null
          status?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_apartments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_categories: {
        Row: {
          color: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      ticket_email_log: {
        Row: {
          email_type: string | null
          error_message: string | null
          id: string
          scheduled_for: string | null
          sent_at: string
          sent_to: string
          status: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          email_type?: string | null
          error_message?: string | null
          id?: string
          scheduled_for?: string | null
          sent_at?: string
          sent_to: string
          status?: string
          ticket_id: string
        }
        Update: {
          email_type?: string | null
          error_message?: string | null
          id?: string
          scheduled_for?: string | null
          sent_at?: string
          sent_to?: string
          status?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_email_log_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_history: {
        Row: {
          action_type: string
          changed_at: string
          changed_by: string | null
          field_changed: string | null
          id: string
          new_value: string | null
          old_value: string | null
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          action_type?: string
          changed_at?: string
          changed_by?: string | null
          field_changed?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          ticket_id: string
        }
        Update: {
          action_type?: string
          changed_at?: string
          changed_by?: string | null
          field_changed?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_history_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          apartment_id: string
          assignment_type: string
          category_id: string | null
          created_at: string
          description: string | null
          email_override: string | null
          guest_departure_date: string | null
          id: string
          maintenance_company_id: string | null
          next_guest_arrival_date: string | null
          next_recurrence_at: string | null
          notes: string | null
          priority: Database["public"]["Enums"]["ticket_priority"]
          property_id: string | null
          recurrence_months: number | null
          recurrence_note: string | null
          recurrence_source_id: string | null
          resolve_token: string | null
          resolved_at: string | null
          resolved_by: string | null
          send_email: boolean
          status: Database["public"]["Enums"]["ticket_status"]
          target_type: string
          title: string
          type: Database["public"]["Enums"]["ticket_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apartment_id: string
          assignment_type?: string
          category_id?: string | null
          created_at?: string
          description?: string | null
          email_override?: string | null
          guest_departure_date?: string | null
          id?: string
          maintenance_company_id?: string | null
          next_guest_arrival_date?: string | null
          next_recurrence_at?: string | null
          notes?: string | null
          priority?: Database["public"]["Enums"]["ticket_priority"]
          property_id?: string | null
          recurrence_months?: number | null
          recurrence_note?: string | null
          recurrence_source_id?: string | null
          resolve_token?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          send_email?: boolean
          status?: Database["public"]["Enums"]["ticket_status"]
          target_type?: string
          title: string
          type?: Database["public"]["Enums"]["ticket_type"]
          updated_at?: string
        }
        Update: {
          apartment_id?: string
          assignment_type?: string
          category_id?: string | null
          created_at?: string
          description?: string | null
          email_override?: string | null
          guest_departure_date?: string | null
          id?: string
          maintenance_company_id?: string | null
          next_guest_arrival_date?: string | null
          next_recurrence_at?: string | null
          notes?: string | null
          priority?: Database["public"]["Enums"]["ticket_priority"]
          property_id?: string | null
          recurrence_months?: number | null
          recurrence_note?: string | null
          recurrence_source_id?: string | null
          resolve_token?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          send_email?: boolean
          status?: Database["public"]["Enums"]["ticket_status"]
          target_type?: string
          title?: string
          type?: Database["public"]["Enums"]["ticket_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "ticket_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_maintenance_company_id_fkey"
            columns: ["maintenance_company_id"]
            isOneToOne: false
            referencedRelation: "maintenance_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      timed_notices: {
        Row: {
          content_de: string | null
          content_en: string | null
          content_es: string | null
          content_fi: string | null
          content_fr: string | null
          content_nl: string | null
          content_sv: string | null
          created_at: string
          expires_at: string
          id: string
          is_active: boolean
          starts_at: string
          style: string
          target_pages: string[]
          title: string
        }
        ComputedFields: never
        Insert: {
          content_de?: string | null
          content_en?: string | null
          content_es?: string | null
          content_fi?: string | null
          content_fr?: string | null
          content_nl?: string | null
          content_sv?: string | null
          created_at?: string
          expires_at: string
          id?: string
          is_active?: boolean
          starts_at?: string
          style?: string
          target_pages?: string[]
          title: string
        }
        Update: {
          content_de?: string | null
          content_en?: string | null
          content_es?: string | null
          content_fi?: string | null
          content_fr?: string | null
          content_nl?: string | null
          content_sv?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          is_active?: boolean
          starts_at?: string
          style?: string
          target_pages?: string[]
          title?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      heat_pump_chart_history: {
        Args: { p_device_id: number; p_hourly: boolean; p_start: string }
        Returns: {
          actual_outdoor_temp: number
          fan_speed: number
          operating_state: string
          outdoor_temperature: number
          power: boolean
          recorded_at: string
          room_temperature: number
          set_temperature: number
          shelly_measured_at: string
          shelly_outdoor_temp: number
        }[]
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      prune_heat_pump_history: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      purge_expired_aurora_alerts: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "super_admin"
      ticket_priority: "1" | "2"
      ticket_status: "open" | "in_progress" | "resolved"
      ticket_type: "seasonal" | "urgent" | "changeover"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "super_admin"],
      ticket_priority: ["1", "2"],
      ticket_status: ["open", "in_progress", "resolved"],
      ticket_type: ["seasonal", "urgent", "changeover"],
    },
  },
} as const
