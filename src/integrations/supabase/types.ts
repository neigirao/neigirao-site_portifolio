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
      articles: {
        Row: {
          content: string
          cover_image_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          meta_description: string | null
          meta_title: string | null
          order_index: number
          published_at: string | null
          reading_time_minutes: number | null
          slug: string | null
          status: string
          tags: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          content?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          published_at?: string | null
          reading_time_minutes?: number | null
          slug?: string | null
          status?: string
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          published_at?: string | null
          reading_time_minutes?: number | null
          slug?: string | null
          status?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      certifications: {
        Row: {
          created_at: string
          credential_url: string | null
          id: string
          is_visible: boolean
          issuer: string
          logo_url: string | null
          name: string
          order_index: number
          updated_at: string
          year: string | null
        }
        Insert: {
          created_at?: string
          credential_url?: string | null
          id?: string
          is_visible?: boolean
          issuer: string
          logo_url?: string | null
          name: string
          order_index?: number
          updated_at?: string
          year?: string | null
        }
        Update: {
          created_at?: string
          credential_url?: string | null
          id?: string
          is_visible?: boolean
          issuer?: string
          logo_url?: string | null
          name?: string
          order_index?: number
          updated_at?: string
          year?: string | null
        }
        Relationships: []
      }
      companies: {
        Row: {
          abbr: string
          created_at: string
          id: string
          is_visible: boolean
          logo_url: string | null
          name: string
          order_index: number
        }
        Insert: {
          abbr: string
          created_at?: string
          id?: string
          is_visible?: boolean
          logo_url?: string | null
          name: string
          order_index?: number
        }
        Update: {
          abbr?: string
          created_at?: string
          id?: string
          is_visible?: boolean
          logo_url?: string | null
          name?: string
          order_index?: number
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          read_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          read_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          read_at?: string | null
        }
        Relationships: []
      }
      education: {
        Row: {
          created_at: string
          degree: string
          description: string | null
          id: string
          institution: string
          is_visible: boolean
          meta_description: string | null
          meta_title: string | null
          order_index: number
          period: string
          slug: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          degree: string
          description?: string | null
          id?: string
          institution: string
          is_visible?: boolean
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          period: string
          slug?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          degree?: string
          description?: string | null
          id?: string
          institution?: string
          is_visible?: boolean
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          period?: string
          slug?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      experiences: {
        Row: {
          case_body: string | null
          case_challenge: string | null
          case_result: string | null
          case_solution: string | null
          case_title: string | null
          company: string
          created_at: string
          description: string
          excerpt: string | null
          id: string
          is_case: boolean
          is_visible: boolean
          logo_url: string | null
          meta_description: string | null
          meta_title: string | null
          order_index: number
          period: string
          role: string
          slug: string | null
          updated_at: string
        }
        Insert: {
          case_body?: string | null
          case_challenge?: string | null
          case_result?: string | null
          case_solution?: string | null
          case_title?: string | null
          company: string
          created_at?: string
          description: string
          excerpt?: string | null
          id?: string
          is_case?: boolean
          is_visible?: boolean
          logo_url?: string | null
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          period: string
          role: string
          slug?: string | null
          updated_at?: string
        }
        Update: {
          case_body?: string | null
          case_challenge?: string | null
          case_result?: string | null
          case_solution?: string | null
          case_title?: string | null
          company?: string
          created_at?: string
          description?: string
          excerpt?: string | null
          id?: string
          is_case?: boolean
          is_visible?: boolean
          logo_url?: string | null
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          period?: string
          role?: string
          slug?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: string
          created_at: string
          id: string
          is_visible: boolean
          order_index: number
          question: string
          updated_at: string
        }
        Insert: {
          answer: string
          created_at?: string
          id?: string
          is_visible?: boolean
          order_index?: number
          question: string
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          is_visible?: boolean
          order_index?: number
          question?: string
          updated_at?: string
        }
        Relationships: []
      }
      impact_metrics: {
        Row: {
          color: string
          created_at: string
          description: string
          icon: string
          id: string
          is_visible: boolean
          label: string
          order_index: number
          updated_at: string
          value: string
        }
        Insert: {
          color?: string
          created_at?: string
          description: string
          icon?: string
          id?: string
          is_visible?: boolean
          label: string
          order_index?: number
          updated_at?: string
          value: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string
          icon?: string
          id?: string
          is_visible?: boolean
          label?: string
          order_index?: number
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      lab_projects: {
        Row: {
          actions: string[]
          brand: string
          category: string | null
          context: string | null
          created_at: string
          description: string | null
          id: string
          images: string[]
          is_visible: boolean
          meta_description: string | null
          meta_title: string | null
          order_index: number
          outcomes: string[]
          slug: string | null
          stack: string[]
          title: string
          updated_at: string
          url: string | null
          why: string | null
          year: string | null
        }
        Insert: {
          actions?: string[]
          brand?: string
          category?: string | null
          context?: string | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[]
          is_visible?: boolean
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          outcomes?: string[]
          slug?: string | null
          stack?: string[]
          title: string
          updated_at?: string
          url?: string | null
          why?: string | null
          year?: string | null
        }
        Update: {
          actions?: string[]
          brand?: string
          category?: string | null
          context?: string | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[]
          is_visible?: boolean
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          outcomes?: string[]
          slug?: string | null
          stack?: string[]
          title?: string
          updated_at?: string
          url?: string | null
          why?: string | null
          year?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          brand: string | null
          challenge: string | null
          context: string | null
          created_at: string
          description: string
          highlight_metric: string | null
          id: string
          image_url: string | null
          images: string[]
          is_visible: boolean
          learnings: string | null
          link: string | null
          meta_description: string | null
          meta_title: string | null
          order_index: number
          project_subtitle: string | null
          results: string | null
          slug: string | null
          solution: string | null
          tags: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          brand?: string | null
          challenge?: string | null
          context?: string | null
          created_at?: string
          description: string
          highlight_metric?: string | null
          id?: string
          image_url?: string | null
          images?: string[]
          is_visible?: boolean
          learnings?: string | null
          link?: string | null
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          project_subtitle?: string | null
          results?: string | null
          slug?: string | null
          solution?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          brand?: string | null
          challenge?: string | null
          context?: string | null
          created_at?: string
          description?: string
          highlight_metric?: string | null
          id?: string
          image_url?: string | null
          images?: string[]
          is_visible?: boolean
          learnings?: string | null
          link?: string | null
          meta_description?: string | null
          meta_title?: string | null
          order_index?: number
          project_subtitle?: string | null
          results?: string | null
          slug?: string | null
          solution?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        Insert: {
          key: string
          updated_at?: string
          value?: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      skills: {
        Row: {
          category: string | null
          created_at: string
          id: string
          is_visible: boolean
          logo_url: string | null
          meta_description: string | null
          meta_title: string | null
          name: string
          order_index: number
          slug: string | null
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          is_visible?: boolean
          logo_url?: string | null
          meta_description?: string | null
          meta_title?: string | null
          name: string
          order_index?: number
          slug?: string | null
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          is_visible?: boolean
          logo_url?: string | null
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          order_index?: number
          slug?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          author_company: string | null
          author_name: string
          author_photo_url: string | null
          author_role: string
          created_at: string
          id: string
          is_visible: boolean
          linkedin_url: string | null
          order_index: number
          quote: string
          updated_at: string
        }
        Insert: {
          author_company?: string | null
          author_name: string
          author_photo_url?: string | null
          author_role: string
          created_at?: string
          id?: string
          is_visible?: boolean
          linkedin_url?: string | null
          order_index?: number
          quote: string
          updated_at?: string
        }
        Update: {
          author_company?: string | null
          author_name?: string
          author_photo_url?: string | null
          author_role?: string
          created_at?: string
          id?: string
          is_visible?: boolean
          linkedin_url?: string | null
          order_index?: number
          quote?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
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
      generate_slug: { Args: { input_text: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
