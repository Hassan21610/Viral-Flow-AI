import "server-only";
import { generateDemoPlatformContent } from "@/lib/ai/demo-generate-content";
import { getOpenAIClient } from "@/lib/openai/client";
import type {
  CTAStyle,
  ContentGoal,
  EmojiPreference,
  HashtagPreference,
  OutputLength,
  Platform,
  SourceType,
  Tone,
} from "@/lib/supabase/types";

export type GenerationSettingsForAI = {
  brandVoice: string;
  audience: string;
  tone: Tone;
  contentGoal: ContentGoal;
  outputLength: OutputLength;
  ctaStyle: CTAStyle;
  emojiPreference: EmojiPreference;
  hashtagPreference: HashtagPreference;
};

export type GeneratePlatformContentInput = {
  projectTitle: string;
  sourceType: SourceType;
  sourceUrl?: string | null;
  transcript: string;
  platforms: Platform[];
  settings?: GenerationSettingsForAI;
};

export type GeneratedPlatformContent = {
  platform: Platform;
  content: string;
};

const platformLabels: Record<Platform, string> = {
  linkedin: "LinkedIn post",
  twitter: "X thread",
  tiktok: "TikTok/Reels script",
  newsletter: "Newsletter",
  blog: "Blog post",
};

const allowedPlatforms: Platform[] = ["linkedin", "twitter", "tiktok", "newsletter", "blog"];

function validateInput(input: GeneratePlatformContentInput) {
  if (!input.projectTitle.trim()) {
    throw new Error("Project title is required.");
  }

  if (!input.transcript.trim()) {
    throw new Error("Transcript, notes, or summary is required before AI generation.");
  }

  if (!input.platforms.length) {
    throw new Error("Select at least one platform.");
  }

  const invalidPlatform = input.platforms.find((platform) => !allowedPlatforms.includes(platform));

  if (invalidPlatform) {
    throw new Error(`Unsupported platform: ${invalidPlatform}`);
  }
}

function buildPrompt(input: GeneratePlatformContentInput) {
  const selectedPlatforms = input.platforms
    .map((platform) => `- ${platform}: ${platformLabels[platform]}`)
    .join("\n");

  return `
Project title: ${input.projectTitle}
Source type: ${input.sourceType}
Source URL: ${input.sourceUrl || "Not provided"}

User generation settings:
- Brand voice: ${input.settings?.brandVoice || "Clear, practical, and professional"}
- Audience: ${input.settings?.audience || "Creators, founders, marketers, and builders"}
- Tone: ${input.settings?.tone || "professional"}
- Content goal: ${input.settings?.contentGoal || "educate"}
- Output length: ${input.settings?.outputLength || "medium"}
- CTA style: ${input.settings?.ctaStyle || "question"}
- Emoji preference: ${input.settings?.emojiPreference || "minimal"}
- Hashtag preference: ${input.settings?.hashtagPreference || "balanced"}

Transcript, notes, or summary:
${input.transcript}

Generate content only for these requested platforms:
${selectedPlatforms}

Before writing, analyze the core topic, key ideas, audience, useful takeaways, emotional hook, and best content angle. Use that analysis silently; do not include a separate analysis section.

Platform rules:

LinkedIn:
- Professional but natural
- Strong opening hook
- 4 to 8 short paragraphs
- Clear story/value structure
- No fake claims
- Follow hashtag preference
- Avoid generic lines like "In today's fast-paced world"

Twitter/X:
- 6 to 10 tweets
- Numbered thread format
- First tweet must be a hook
- Each tweet should be concise
- No hashtags unless useful
- Make it easy to read

TikTok/Reels:
- 30 to 60 second script
- Include Hook, scene-by-scene structure, voiceover, on-screen text, and CTA
- Make it practical for a creator to record

Newsletter:
- Subject line
- Preview text
- Short intro
- 3 to 5 value sections
- CTA
- Clean formatting

Blog:
- SEO title
- Meta description
- Intro
- H2 sections
- Practical explanation
- Conclusion
- CTA
- Clean formatting

Return valid JSON only in this exact shape:
{
  "outputs": [
    {
      "platform": "linkedin",
      "content": "..."
    }
  ]
}

Do not include markdown code fences around the JSON.
Only include platforms requested by the user.
If the transcript is weak or short, still generate useful draft content but mention only what is supported.
Do not hallucinate specific numbers, names, or claims not in the transcript.
Apply the user's generation settings:
- If emoji preference is none, do not use emojis.
- If emoji preference is minimal, use very few or no emojis.
- If hashtag preference is none, do not add hashtags.
- If hashtag preference is minimal, use 1-3 hashtags only where useful.
- If hashtag preference is balanced, use normal platform-appropriate hashtags.
- If CTA style is none, avoid final CTA.
- If CTA style is question, end with a relevant question.
- If CTA style is soft, use a low-pressure CTA.
- If CTA style is direct, use a clear action-oriented CTA.
- If output length is short, generate concise outputs.
- If output length is long, generate more detailed outputs.
`.trim();
}

function parseJson(text: string) {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    const match = text.match(/\{[\s\S]*\}/);

    if (!match) {
      throw new Error("OpenAI returned invalid JSON. No JSON object was found.");
    }

    try {
      return JSON.parse(match[0]) as unknown;
    } catch {
      throw new Error("OpenAI returned invalid JSON. Please try again.");
    }
  }
}

function validateGeneratedOutputs(value: unknown, requestedPlatforms: Platform[]) {
  if (!value || typeof value !== "object" || !("outputs" in value)) {
    throw new Error("OpenAI response was missing the outputs array.");
  }

  const outputs = (value as { outputs: unknown }).outputs;

  if (!Array.isArray(outputs)) {
    throw new Error("OpenAI response outputs must be an array.");
  }

  const requested = new Set(requestedPlatforms);
  const normalized = outputs.map((output) => {
    if (!output || typeof output !== "object") {
      throw new Error("OpenAI returned an invalid output item.");
    }

    const candidate = output as { platform?: unknown; content?: unknown };

    if (typeof candidate.platform !== "string" || !allowedPlatforms.includes(candidate.platform as Platform)) {
      throw new Error("OpenAI returned an unsupported platform.");
    }

    const platform = candidate.platform as Platform;

    if (!requested.has(platform)) {
      throw new Error("OpenAI returned a platform that was not requested.");
    }

    if (typeof candidate.content !== "string" || !candidate.content.trim()) {
      throw new Error(`OpenAI returned empty content for ${platformLabels[platform]}.`);
    }

    return {
      platform,
      content: candidate.content.trim(),
    };
  });

  const missingPlatform = requestedPlatforms.find(
    (platform) => !normalized.some((output) => output.platform === platform),
  );

  if (missingPlatform) {
    throw new Error(`OpenAI did not return content for ${platformLabels[missingPlatform]}.`);
  }

  return normalized;
}

export async function generatePlatformContent(
  input: GeneratePlatformContentInput,
): Promise<GeneratedPlatformContent[]> {
  validateInput(input);

  if (process.env.VIRALFLOW_AI_DEMO_MODE === "true") {
    return generateDemoPlatformContent(input);
  }

  try {
    const client = getOpenAIClient();
    const response = await client.responses.create({
      model: "gpt-5.2",
      instructions:
        "You are an expert content strategist who repurposes long-form videos, podcasts, or transcripts into platform-native content. Write in a clear, human, non-generic style. Avoid robotic phrases, vague hype, filler, and unsupported claims. Return valid JSON only.",
      input: buildPrompt(input),
      text: {
        format: {
          type: "json_schema",
          name: "viralflow_platform_outputs",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              outputs: {
                type: "array",
                minItems: 1,
                items: {
                  type: "object",
                  additionalProperties: false,
                  properties: {
                    platform: {
                      type: "string",
                      enum: allowedPlatforms,
                    },
                    content: {
                      type: "string",
                      minLength: 1,
                    },
                  },
                  required: ["platform", "content"],
                },
              },
            },
            required: ["outputs"],
          },
        },
      },
    });

    const parsed = parseJson(response.output_text);
    return validateGeneratedOutputs(parsed, input.platforms);
  } catch (error) {
    console.warn(
      "ViralFlow AI generation fell back to local demo drafts:",
      error instanceof Error ? error.message : error,
    );

    return generateDemoPlatformContent(input);
  }
}
