"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { defaultGenerationSettings, generationSettingsOptions } from "@/lib/ai/settings-options";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type {
  CTAStyle,
  ContentGoal,
  EmojiPreference,
  HashtagPreference,
  OutputLength,
  Tone,
  UserGenerationSettings,
} from "@/lib/supabase/types";

export type GenerationSettingsInput = {
  brand_voice?: string;
  audience?: string;
  tone?: Tone;
  content_goal?: ContentGoal;
  output_length?: OutputLength;
  cta_style?: CTAStyle;
  emoji_preference?: EmojiPreference;
  hashtag_preference?: HashtagPreference;
};

async function requireUserId() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  return userId;
}

function assertAllowed<T extends string>(value: T | undefined, values: readonly string[], label: string) {
  if (value && !values.includes(value)) {
    throw new Error(`Invalid ${label}.`);
  }
}

function normalizeInput(input: GenerationSettingsInput) {
  assertAllowed(input.tone, generationSettingsOptions.tone, "tone");
  assertAllowed(input.content_goal, generationSettingsOptions.content_goal, "content goal");
  assertAllowed(input.output_length, generationSettingsOptions.output_length, "output length");
  assertAllowed(input.cta_style, generationSettingsOptions.cta_style, "CTA style");
  assertAllowed(input.emoji_preference, generationSettingsOptions.emoji_preference, "emoji preference");
  assertAllowed(input.hashtag_preference, generationSettingsOptions.hashtag_preference, "hashtag preference");

  return {
    ...("brand_voice" in input ? { brand_voice: input.brand_voice?.trim() || defaultGenerationSettings.brand_voice } : {}),
    ...("audience" in input ? { audience: input.audience?.trim() || defaultGenerationSettings.audience } : {}),
    ...("tone" in input ? { tone: input.tone } : {}),
    ...("content_goal" in input ? { content_goal: input.content_goal } : {}),
    ...("output_length" in input ? { output_length: input.output_length } : {}),
    ...("cta_style" in input ? { cta_style: input.cta_style } : {}),
    ...("emoji_preference" in input ? { emoji_preference: input.emoji_preference } : {}),
    ...("hashtag_preference" in input ? { hashtag_preference: input.hashtag_preference } : {}),
  };
}

function isMissingSettingsTableError(error: { code?: string; message?: string }) {
  const message = error.message?.toLowerCase() ?? "";

  return (
    error.code === "42P01" ||
    message.includes("user_generation_settings") ||
    message.includes("schema cache") ||
    message.includes("could not find the table")
  );
}

function getDefaultSettingsForUser(userId: string): UserGenerationSettings {
  const now = new Date().toISOString();

  return {
    id: "local-default-generation-settings",
    user_id: userId,
    ...defaultGenerationSettings,
    created_at: now,
    updated_at: now,
  };
}

function getMissingSettingsTableMessage() {
  return "The Supabase user_generation_settings table is missing. Run the settings SQL in Supabase, then save again.";
}

export async function getUserGenerationSettings(): Promise<UserGenerationSettings> {
  const userId = await requireUserId();
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("user_generation_settings")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    if (isMissingSettingsTableError(error)) {
      return getDefaultSettingsForUser(userId);
    }

    throw new Error(error.message);
  }

  if (data) {
    return data;
  }

  const { data: created, error: createError } = await supabase
    .from("user_generation_settings")
    .insert({
      user_id: userId,
      ...defaultGenerationSettings,
    })
    .select()
    .single();

  if (createError) {
    if (isMissingSettingsTableError(createError)) {
      return getDefaultSettingsForUser(userId);
    }

    throw new Error(createError.message);
  }

  return created;
}

export async function updateUserGenerationSettings(
  input: GenerationSettingsInput,
): Promise<UserGenerationSettings> {
  const userId = await requireUserId();
  const supabase = getSupabaseAdminClient();
  const normalized = normalizeInput(input);

  const { data, error } = await supabase
    .from("user_generation_settings")
    .upsert(
      {
        user_id: userId,
        ...defaultGenerationSettings,
        ...normalized,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    )
    .select()
    .single();

  if (error) {
    if (isMissingSettingsTableError(error)) {
      throw new Error(getMissingSettingsTableMessage());
    }

    throw new Error(error.message);
  }

  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard/new");
  return data;
}
