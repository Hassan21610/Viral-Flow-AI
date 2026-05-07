export type SourceType = "youtube" | "upload" | "manual";
export type ProjectStatus = "draft" | "processing" | "completed" | "failed";
export type Platform = "linkedin" | "twitter" | "tiktok" | "newsletter" | "blog";
export type Tone = "professional" | "casual" | "bold" | "friendly" | "technical" | "storytelling";
export type ContentGoal = "educate" | "sell" | "inspire" | "explain" | "announce" | "summarize";
export type OutputLength = "short" | "medium" | "long";
export type CTAStyle = "question" | "soft" | "direct" | "none";
export type EmojiPreference = "none" | "minimal" | "balanced";
export type HashtagPreference = "none" | "minimal" | "balanced";

export type Project = {
  id: string;
  user_id: string;
  title: string;
  source_type: SourceType;
  source_url: string | null;
  source_file_url: string | null;
  transcript: string | null;
  status: ProjectStatus;
  created_at: string;
  updated_at: string;
};

export type GeneratedOutput = {
  id: string;
  project_id: string;
  user_id: string;
  platform: Platform;
  content: string;
  created_at: string;
  updated_at: string;
};

export type OutputVersion = {
  id: string;
  output_id: string;
  project_id: string;
  user_id: string;
  platform: Platform;
  content: string;
  version_number: number;
  created_at: string;
};

export type UserGenerationSettings = {
  id: string;
  user_id: string;
  brand_voice: string;
  audience: string;
  tone: Tone;
  content_goal: ContentGoal;
  output_length: OutputLength;
  cta_style: CTAStyle;
  emoji_preference: EmojiPreference;
  hashtag_preference: HashtagPreference;
  created_at: string;
  updated_at: string;
};

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: Project;
        Insert: Omit<Project, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Omit<Project, "id" | "user_id" | "created_at">>;
        Relationships: [];
      };
      generated_outputs: {
        Row: GeneratedOutput;
        Insert: Omit<GeneratedOutput, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Omit<GeneratedOutput, "id" | "project_id" | "user_id" | "created_at">>;
        Relationships: [
          {
            foreignKeyName: "generated_outputs_project_id_fkey";
            columns: ["project_id"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
        ];
      };
      output_versions: {
        Row: OutputVersion;
        Insert: Omit<OutputVersion, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Omit<OutputVersion, "id" | "output_id" | "project_id" | "user_id" | "created_at">>;
        Relationships: [
          {
            foreignKeyName: "output_versions_output_id_fkey";
            columns: ["output_id"];
            isOneToOne: false;
            referencedRelation: "generated_outputs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "output_versions_project_id_fkey";
            columns: ["project_id"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
        ];
      };
      user_generation_settings: {
        Row: UserGenerationSettings;
        Insert: Omit<UserGenerationSettings, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Omit<UserGenerationSettings, "id" | "user_id" | "created_at">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
