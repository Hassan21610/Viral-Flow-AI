import "server-only";
import type { GenerationSettingsForAI } from "@/lib/ai/generate-content";
import type { UserGenerationSettings } from "@/lib/supabase/types";

export function toGenerationSettings(settings: UserGenerationSettings): GenerationSettingsForAI {
  return {
    brandVoice: settings.brand_voice,
    audience: settings.audience,
    tone: settings.tone,
    contentGoal: settings.content_goal,
    outputLength: settings.output_length,
    ctaStyle: settings.cta_style,
    emojiPreference: settings.emoji_preference,
    hashtagPreference: settings.hashtag_preference,
  };
}
