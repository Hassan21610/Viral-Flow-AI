"use client";

import { useState, useTransition } from "react";
import { updateUserGenerationSettings } from "@/lib/actions/settings";
import type {
  CTAStyle,
  ContentGoal,
  EmojiPreference,
  HashtagPreference,
  OutputLength,
  Tone,
  UserGenerationSettings,
} from "@/lib/supabase/types";
import { Button } from "@/components/ui/button";

const toneOptions: Array<{ value: Tone; label: string }> = [
  { value: "professional", label: "Professional" },
  { value: "casual", label: "Casual" },
  { value: "bold", label: "Bold" },
  { value: "friendly", label: "Friendly" },
  { value: "technical", label: "Technical" },
  { value: "storytelling", label: "Storytelling" },
];

const goalOptions: Array<{ value: ContentGoal; label: string }> = [
  { value: "educate", label: "Educate" },
  { value: "sell", label: "Sell" },
  { value: "inspire", label: "Inspire" },
  { value: "explain", label: "Explain" },
  { value: "announce", label: "Announce" },
  { value: "summarize", label: "Summarize" },
];

const lengthOptions: Array<{ value: OutputLength; label: string }> = [
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "long", label: "Long" },
];

const ctaOptions: Array<{ value: CTAStyle; label: string }> = [
  { value: "question", label: "Question" },
  { value: "soft", label: "Soft" },
  { value: "direct", label: "Direct" },
  { value: "none", label: "None" },
];

const emojiOptions: Array<{ value: EmojiPreference; label: string }> = [
  { value: "none", label: "None" },
  { value: "minimal", label: "Minimal" },
  { value: "balanced", label: "Balanced" },
];

const hashtagOptions: Array<{ value: HashtagPreference; label: string }> = [
  { value: "none", label: "None" },
  { value: "minimal", label: "Minimal" },
  { value: "balanced", label: "Balanced" },
];

function SelectField<T extends string>({
  label,
  onChange,
  options,
  value,
}: {
  label: string;
  onChange: (value: T) => void;
  options: Array<{ value: T; label: string }>;
  value: T;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-300">{label}</span>
      <select
        className="mt-3 h-12 w-full rounded-2xl border border-white/10 bg-[#111827] px-4 text-white outline-none focus:border-pink-300/50"
        onChange={(event) => onChange(event.target.value as T)}
        value={value}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function GenerationSettingsForm({ settings }: { settings: UserGenerationSettings }) {
  const [brandVoice, setBrandVoice] = useState(settings.brand_voice);
  const [audience, setAudience] = useState(settings.audience);
  const [tone, setTone] = useState<Tone>(settings.tone);
  const [contentGoal, setContentGoal] = useState<ContentGoal>(settings.content_goal);
  const [outputLength, setOutputLength] = useState<OutputLength>(settings.output_length);
  const [ctaStyle, setCtaStyle] = useState<CTAStyle>(settings.cta_style);
  const [emojiPreference, setEmojiPreference] = useState<EmojiPreference>(settings.emoji_preference);
  const [hashtagPreference, setHashtagPreference] = useState<HashtagPreference>(settings.hashtag_preference);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function saveSettings() {
    setMessage(null);
    setError(null);

    startTransition(async () => {
      try {
        await updateUserGenerationSettings({
          brand_voice: brandVoice,
          audience,
          tone,
          content_goal: contentGoal,
          output_length: outputLength,
          cta_style: ctaStyle,
          emoji_preference: emojiPreference,
          hashtag_preference: hashtagPreference,
        });
        setMessage("Generation settings saved.");
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : "Unable to save settings.");
      }
    });
  }

  return (
    <div>
      <h2 className="text-2xl font-black text-white">Brand Voice & Generation Settings</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <label className="md:col-span-2">
          <span className="text-sm font-semibold text-slate-300">Brand voice</span>
          <textarea
            className="mt-3 min-h-32 w-full rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-white outline-none placeholder:text-slate-500 focus:border-pink-300/50"
            onChange={(event) => setBrandVoice(event.target.value)}
            placeholder="Example: Clear, practical, slightly bold, and written for technical founders."
            value={brandVoice}
          />
        </label>
        <label className="md:col-span-2">
          <span className="text-sm font-semibold text-slate-300">Audience</span>
          <input
            className="mt-3 h-12 w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/45"
            onChange={(event) => setAudience(event.target.value)}
            placeholder="Example: creators, founders, SaaS builders, marketing teams"
            value={audience}
          />
        </label>
        <SelectField label="Tone" onChange={setTone} options={toneOptions} value={tone} />
        <SelectField label="Content goal" onChange={setContentGoal} options={goalOptions} value={contentGoal} />
        <SelectField label="Output length" onChange={setOutputLength} options={lengthOptions} value={outputLength} />
        <SelectField label="CTA style" onChange={setCtaStyle} options={ctaOptions} value={ctaStyle} />
        <SelectField label="Emoji preference" onChange={setEmojiPreference} options={emojiOptions} value={emojiPreference} />
        <SelectField label="Hashtag preference" onChange={setHashtagPreference} options={hashtagOptions} value={hashtagPreference} />
      </div>

      {message ? (
        <div className="mt-5 rounded-2xl border border-lime-300/20 bg-lime-300/10 p-4 text-sm font-semibold text-lime-100">
          {message}
        </div>
      ) : null}
      {error ? (
        <div className="mt-5 rounded-2xl border border-rose-300/20 bg-rose-300/10 p-4 text-sm font-semibold text-rose-100">
          {error}
        </div>
      ) : null}

      <Button className="mt-5" disabled={isPending} onClick={saveSettings}>
        {isPending ? "Saving Settings..." : "Save Settings"}
      </Button>
    </div>
  );
}
