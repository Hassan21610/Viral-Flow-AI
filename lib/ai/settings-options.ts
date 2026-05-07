import type {
  CTAStyle,
  ContentGoal,
  EmojiPreference,
  HashtagPreference,
  OutputLength,
  Tone,
} from "@/lib/supabase/types";

export const defaultGenerationSettings = {
  brand_voice: "Clear, practical, and professional",
  audience: "Creators, founders, marketers, and builders",
  tone: "professional" as Tone,
  content_goal: "educate" as ContentGoal,
  output_length: "medium" as OutputLength,
  cta_style: "question" as CTAStyle,
  emoji_preference: "minimal" as EmojiPreference,
  hashtag_preference: "balanced" as HashtagPreference,
};

export const generationSettingsOptions = {
  tone: ["professional", "casual", "bold", "friendly", "technical", "storytelling"],
  content_goal: ["educate", "sell", "inspire", "explain", "announce", "summarize"],
  output_length: ["short", "medium", "long"],
  cta_style: ["question", "soft", "direct", "none"],
  emoji_preference: ["none", "minimal", "balanced"],
  hashtag_preference: ["none", "minimal", "balanced"],
} as const;
