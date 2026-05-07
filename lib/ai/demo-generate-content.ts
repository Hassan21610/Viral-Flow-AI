import "server-only";
import type { GeneratePlatformContentInput, GeneratedPlatformContent } from "@/lib/ai/generate-content";
import type { Platform } from "@/lib/supabase/types";

const platformLabels: Record<Platform, string> = {
  linkedin: "LinkedIn post",
  twitter: "X thread",
  tiktok: "TikTok script",
  newsletter: "Newsletter",
  blog: "Blog post",
};

function cleanTranscript(transcript: string) {
  return transcript
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 520);
}

function buildAngle(input: GeneratePlatformContentInput) {
  const notes = cleanTranscript(input.transcript);
  return notes || `The source for ${input.projectTitle} is about turning one long-form idea into platform-native content.`;
}

function settings(input: GeneratePlatformContentInput) {
  return input.settings ?? {
    brandVoice: "Clear, practical, and professional",
    audience: "Creators, founders, marketers, and builders",
    tone: "professional",
    contentGoal: "educate",
    outputLength: "medium",
    ctaStyle: "question",
    emojiPreference: "minimal",
    hashtagPreference: "balanced",
  };
}

function hook(input: GeneratePlatformContentInput) {
  const { tone } = settings(input);

  if (tone === "bold") {
    return "Stop wasting your best ideas on a single post.";
  }

  if (tone === "technical") {
    return "A strong repurposing workflow starts with separating the core idea from the delivery format.";
  }

  if (tone === "storytelling") {
    return "A creator records one thoughtful conversation, then realizes it can carry an entire week of content.";
  }

  if (tone === "friendly") {
    return "One good source can make your content week feel a lot lighter.";
  }

  return "One strong source can become more than one post.";
}

function maybeEmoji(input: GeneratePlatformContentInput) {
  const preference = settings(input).emojiPreference;
  return preference === "balanced" ? " " : "";
}

function cta(input: GeneratePlatformContentInput, fallback: string) {
  const { ctaStyle } = settings(input);

  if (ctaStyle === "none") {
    return "";
  }

  if (ctaStyle === "question") {
    return "What long-form source could you repurpose this week?";
  }

  if (ctaStyle === "direct") {
    return fallback;
  }

  return "If this helps, save it for your next content planning session.";
}

function hashtags(input: GeneratePlatformContentInput) {
  const preference = settings(input).hashtagPreference;

  if (preference === "none") {
    return "";
  }

  if (preference === "minimal") {
    return "#ContentStrategy #AIWorkflow";
  }

  return "#CreatorEconomy #ContentStrategy #Repurposing #AIWorkflow #PersonalBrand";
}

function maybeTrim(input: GeneratePlatformContentInput, content: string) {
  const length = settings(input).outputLength;

  if (length === "short") {
    return content
      .split("\n\n")
      .filter(Boolean)
      .slice(0, 7)
      .join("\n\n");
  }

  if (length === "long") {
    return `${content}

Why this matters:

Consistency gets easier when creators stop starting from zero. A repeatable repurposing workflow protects the original idea while adapting the delivery for each platform and audience expectation.`;
  }

  return content;
}

function createLinkedIn(input: GeneratePlatformContentInput) {
  const angle = buildAngle(input);
  const { audience, brandVoice, contentGoal } = settings(input);
  const finalCta = cta(input, "Turn your next long-form source into three platform-native drafts.");
  const tagLine = hashtags(input);

  return maybeTrim(input, `${hook(input)}${maybeEmoji(input)}

Audience: ${audience}
Goal: ${contentGoal}
Voice: ${brandVoice}

The real leverage is not posting everywhere. It is adapting the same idea so it actually fits each platform.

For this project, the core idea is:

${angle}

That means the creator workflow should be simple:

Start with the long-form source.
Pull out the clearest takeaway.
Turn that takeaway into a native format for each channel.
Keep the message consistent, but change the shape.

LinkedIn needs a sharp lesson.
X needs momentum.
TikTok needs a hook and a visual structure.
Newsletters need context.
Blogs need depth.

That is how one source becomes a full content system.

${finalCta}

${tagLine}`.trim());
}

function createTwitter(input: GeneratePlatformContentInput) {
  const angle = buildAngle(input);
  const finalCta = cta(input, "Create once. Adapt intentionally. Publish everywhere.");

  return maybeTrim(input, `1/ ${hook(input)}

It can become a full week of content if you repurpose it with platform intent.

2/ The source idea:

${angle}

3/ The mistake most creators make:

They copy the same message everywhere and wonder why it feels flat.

4/ Better approach:

Keep the core idea.
Change the format.

5/ LinkedIn = lesson and story.
X = concise thread.
TikTok = hook, scenes, voiceover.
Newsletter = context and takeaways.
Blog = searchable depth.

6/ This saves time without making the content feel recycled.

7/ The goal is not more content.

The goal is more mileage from ideas that already matter.

8/ ${finalCta}`.trim());
}

function createTikTok(input: GeneratePlatformContentInput) {
  const angle = buildAngle(input);
  const finalCta = cta(input, "Save this before you publish your next long-form video.");

  return maybeTrim(input, `Hook:
"${hook(input)}"

Scene 1:
Creator points at the original video/podcast.

Voiceover:
"If you already made a long-form piece, you are sitting on multiple content assets."

On-screen text:
One source = multiple formats

Scene 2:
Show five format labels on screen: LinkedIn, X, TikTok, Newsletter, Blog.

Voiceover:
"The trick is not copying the same caption everywhere. It is reshaping the idea for how each platform works."

Scene 3:
Show the key idea from this source:
"${angle}"

Voiceover:
"Start with the main takeaway, then turn it into a story, a thread, a short script, an email, and a blog."

Scene 4:
Creator checks off each platform.

Voiceover:
"That is how creators stay consistent without starting from zero every day."

CTA:
${finalCta}`.trim());
}

function createNewsletter(input: GeneratePlatformContentInput) {
  const angle = buildAngle(input);
  const finalCta = cta(input, "Pick one long-form source this week and turn it into three different platform-native drafts.");

  return maybeTrim(input, `Subject: How to turn one source into a full content week

Preview text: A simple creator workflow for repurposing without sounding repetitive.

Hi there,

One of the easiest ways to stay consistent is to stop treating every platform like a brand-new blank page.

The source idea for this project:

${angle}

1. Start with the strongest takeaway

Do not repurpose everything. Find the point that would actually help your audience.

2. Match the format to the platform

LinkedIn needs a clear lesson. X needs a tight sequence. TikTok needs a visual hook. Newsletters need context. Blogs need depth.

3. Keep the message consistent

Repurposing works when the idea stays recognizable, but the delivery changes.

4. Build a repeatable system

The goal is to save creative energy while still publishing thoughtful, native content.

CTA:
${finalCta}`.trim());
}

function createBlog(input: GeneratePlatformContentInput) {
  const angle = buildAngle(input);
  const finalCta = cta(input, "Choose one long-form source and build your next content week from it.");

  return maybeTrim(input, `SEO Title: How Creators Can Repurpose One Video Into Multiple Content Assets

Meta description: Learn a simple workflow for turning one long-form source into LinkedIn posts, X threads, TikTok scripts, newsletters, and blog content.

Intro

Creators often think consistency means constantly creating from scratch. A better approach is to turn one strong source into multiple platform-native drafts.

The source idea:

${angle}

H2: Start With One Clear Takeaway

The best repurposing starts by identifying the main lesson or useful idea. Not every detail needs to become content. The goal is to extract the part your audience can use.

H2: Adapt the Format, Not the Meaning

A LinkedIn post should not read like a TikTok script. A newsletter should not feel like a tweet. The core message can stay the same, but the structure should change for each platform.

H2: Turn the Source Into a Content System

A single video or podcast can become:

- A LinkedIn lesson
- An X thread
- A TikTok or Reels script
- A newsletter section
- A blog article

H2: Why This Saves Time

Repurposing reduces the pressure to invent new ideas every day. It lets creators spend more time refining useful ideas and less time staring at a blank page.

Conclusion

The goal is not to publish more noise. The goal is to give one valuable idea the right shape for each channel.

CTA:
${finalCta}`.trim());
}

const generators: Record<Platform, (input: GeneratePlatformContentInput) => string> = {
  linkedin: createLinkedIn,
  twitter: createTwitter,
  tiktok: createTikTok,
  newsletter: createNewsletter,
  blog: createBlog,
};

export function generateDemoPlatformContent(input: GeneratePlatformContentInput): GeneratedPlatformContent[] {
  return input.platforms.map((platform) => ({
    platform,
    content: `[Demo draft - ${platformLabels[platform]}]\n\n${generators[platform](input)}`,
  }));
}
