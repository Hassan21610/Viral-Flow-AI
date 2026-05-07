"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { createProjectWithGeneratedOutputs } from "@/lib/actions/projects";
import type { Platform, SourceType, UserGenerationSettings } from "@/lib/supabase/types";
import { Button } from "@/components/ui/button";
import { GlassCard, GradientCard, GradientCardInner } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const platforms: Array<{
  id: Platform;
  title: string;
  detail: string;
  accent: string;
}> = [
  { id: "linkedin", title: "LinkedIn post", detail: "Authority post with hook and CTA", accent: "from-cyan-300 to-violet-300" },
  { id: "twitter", title: "X thread", detail: "Punchy thread with tight pacing", accent: "from-slate-200 to-cyan-300" },
  { id: "tiktok", title: "TikTok script", detail: "Hook, beats, captions, and ending", accent: "from-pink-300 to-orange-300" },
  { id: "newsletter", title: "Newsletter", detail: "Intro, sections, and takeaway", accent: "from-amber-300 to-lime-300" },
  { id: "blog", title: "Blog post", detail: "SEO outline and article draft", accent: "from-violet-300 to-fuchsia-300" },
];

const sourceModes: Array<{ id: SourceType; label: string }> = [
  { id: "youtube", label: "YouTube URL" },
  { id: "upload", label: "Upload File" },
  { id: "manual", label: "Manual" },
];

const generationSteps = [
  "Creating project",
  "Reading transcript",
  "Generating selected formats",
  "Saving outputs",
  "Opening editor",
];

export function CreateContentForm({ settings }: { settings: UserGenerationSettings }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mode, setMode] = useState<SourceType>("youtube");
  const [title, setTitle] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [transcript, setTranscript] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(["linkedin", "twitter", "tiktok"]);
  const [error, setError] = useState<string | null>(null);

  const sourceHelp = useMemo(() => {
    if (mode === "youtube") {
      return "Paste a YouTube URL. You can also add transcript notes below.";
    }

    if (mode === "upload") {
      return "File upload is a placeholder for now. Add transcript notes below to create a project.";
    }

    return "Paste manual transcript or source notes below.";
  }, [mode]);

  function togglePlatform(platform: Platform) {
    setSelectedPlatforms((current) =>
      current.includes(platform)
        ? current.filter((item) => item !== platform)
        : [...current, platform],
    );
  }

  function handleSubmit() {
    setError(null);

    const trimmedTitle = title.trim();
    const trimmedSourceUrl = sourceUrl.trim();
    const trimmedTranscript = transcript.trim();

    if (!trimmedTitle) {
      setError("Project title is required.");
      return;
    }

    if (!trimmedTranscript) {
      setError("Paste a transcript, notes, or summary before generating AI content.");
      return;
    }

    if (!selectedPlatforms.length) {
      setError("Select at least one platform.");
      return;
    }

    setIsSubmitting(true);
    startTransition(async () => {
      try {
        const project = await createProjectWithGeneratedOutputs({
          title: trimmedTitle,
          source_type: mode,
          source_url: mode === "youtube" ? trimmedSourceUrl : undefined,
          source_file_url: mode === "upload" ? "upload-placeholder" : undefined,
          transcript: trimmedTranscript,
          platforms: selectedPlatforms,
        });

        router.push(`/dashboard/projects/${project.id}`);
        router.refresh();
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : "Something went wrong.");
        setIsSubmitting(false);
      }
    });
  }

  const isGenerating = isPending || isSubmitting;

  return (
    <div className="space-y-6">
      <GlassCard className="p-4">
        <div className="grid gap-3 sm:grid-cols-4">
          {["Source", "Transcript", "Platforms", "Generate"].map((step, index) => (
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4" key={step}>
              <p className="text-xs font-black text-pink-200">0{index + 1}</p>
              <p className="mt-2 text-sm font-bold text-white">{step}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
        <div className="space-y-6">
          <GradientCard>
            <GradientCardInner className="p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">Step 1</p>
                  <h2 className="mt-2 text-2xl font-black text-white">Add your source</h2>
                  <p className="mt-2 text-sm text-slate-400">{sourceHelp}</p>
                </div>
              </div>

              <label className="mt-6 block">
                <span className="text-sm font-semibold text-slate-300">Project title</span>
                <input
                  className="mt-3 h-14 w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/45 focus:ring-4 focus:ring-cyan-300/10"
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Founder interview highlights"
                  type="text"
                  value={title}
                />
              </label>

              <div className="mt-6 flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-black/25 p-1">
                {sourceModes.map((tab) => (
                  <button
                    className={cn(
                      "h-10 rounded-xl px-4 text-sm font-bold transition",
                      mode === tab.id
                        ? "bg-white text-[#050510]"
                        : "text-slate-300 hover:bg-white/[0.08] hover:text-white",
                    )}
                    key={tab.id}
                    onClick={() => setMode(tab.id)}
                    type="button"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                {mode === "youtube" ? (
                  <label className="block">
                    <span className="text-sm font-semibold text-slate-300">YouTube link</span>
                    <input
                      className="mt-3 h-14 w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/45 focus:ring-4 focus:ring-cyan-300/10"
                      onChange={(event) => setSourceUrl(event.target.value)}
                      placeholder="https://youtube.com/watch?v=..."
                      type="url"
                      value={sourceUrl}
                    />
                  </label>
                ) : mode === "upload" ? (
                  <div className="rounded-2xl bg-gradient-to-r from-violet-400/40 via-fuchsia-400/35 to-orange-300/35 p-px">
                    <div className="rounded-2xl border border-dashed border-white/20 bg-[#070916] p-10 text-center">
                      <p className="text-lg font-black text-white">Upload placeholder</p>
                      <p className="mt-2 text-sm text-slate-400">File storage is not wired yet. Add transcript notes below to save this project.</p>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-5">
                    <p className="text-sm font-semibold text-white">Manual source selected</p>
                    <p className="mt-2 text-sm text-slate-400">Use the transcript workspace below for your notes or full transcript.</p>
                  </div>
                )}
              </div>
            </GradientCardInner>
          </GradientCard>

          <GlassCard className="p-5 sm:p-6">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-lime-200">Step 2</p>
            <h2 className="mt-2 text-2xl font-black text-white">Transcript workspace</h2>
            <textarea
              className="mt-5 min-h-40 w-full rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-7 text-white outline-none placeholder:text-slate-500 focus:border-lime-300/40 focus:ring-4 focus:ring-lime-300/10"
              onChange={(event) => setTranscript(event.target.value)}
              placeholder="If automatic extraction is not available yet, paste your transcript, notes, or summary here."
              value={transcript}
            />
          </GlassCard>

          <GlassCard className="p-5 sm:p-6">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-pink-200">Step 3</p>
            <h2 className="mt-2 text-2xl font-black text-white">Select platforms</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {platforms.map((platform) => (
                <label
                  className="group rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:-translate-y-1 hover:border-pink-300/30 hover:bg-white/[0.075]"
                  key={platform.id}
                >
                  <div className="flex items-start gap-4">
                    <input
                      checked={selectedPlatforms.includes(platform.id)}
                      className="mt-1 h-4 w-4 accent-pink-500"
                      onChange={() => togglePlatform(platform.id)}
                      type="checkbox"
                    />
                    <div>
                      <div className={`mb-3 h-2 w-16 rounded-full bg-gradient-to-r ${platform.accent}`} />
                      <p className="font-black text-white">{platform.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{platform.detail}</p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </GlassCard>

          {error ? (
            <div className="rounded-2xl border border-rose-300/20 bg-rose-300/10 p-4 text-sm font-semibold text-rose-100">
              {error}
            </div>
          ) : null}

          {isGenerating ? (
            <GlassCard className="p-5">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-cyan-200">Generating platform-ready drafts...</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {generationSteps.map((step, index) => (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-3" key={step}>
                    <p className="text-xs font-black text-pink-200">0{index + 1}</p>
                    <p className="mt-2 text-xs font-bold text-white">{step}</p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/40">
                      <div className="h-full w-2/3 animate-progress rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-300" />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          ) : null}

          <Button className="h-14 w-full text-base" disabled={isGenerating} onClick={handleSubmit} type="button">
            {isGenerating ? "Generating platform-ready drafts..." : "Generate Content"}
          </Button>
        </div>

        <div className="space-y-6 xl:sticky xl:top-28 xl:h-fit">
          <GlassCard className="p-5">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-fuchsia-200">Using your saved brand voice</p>
            <div className="mt-4 space-y-3 text-sm">
              <p className="rounded-2xl border border-white/10 bg-white/[0.045] p-3 text-slate-300">
                Tone: <span className="font-bold capitalize text-white">{settings.tone}</span>
              </p>
              <p className="rounded-2xl border border-white/10 bg-white/[0.045] p-3 text-slate-300">
                Audience: <span className="font-bold text-white">{settings.audience}</span>
              </p>
              <p className="rounded-2xl border border-white/10 bg-white/[0.045] p-3 text-slate-300">
                Length: <span className="font-bold capitalize text-white">{settings.output_length}</span>
              </p>
            </div>
            <Link className="mt-4 inline-flex text-sm font-bold text-cyan-100 hover:text-cyan-50" href="/dashboard/settings">
              Edit settings
            </Link>
          </GlassCard>

          <GradientCard>
            <GradientCardInner className="p-6">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-200">AI preview</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-white">Generation plan</h2>
              <p className="mt-4 leading-7 text-slate-300">
                This flow creates a Supabase project, generates drafts server-side, saves outputs, and opens the editor. If OpenAI is unavailable, the free demo generator keeps the MVP usable.
              </p>
              <div className="mt-6 space-y-3">
                {["Project row", "Ownership check", "AI or demo outputs", "Editor redirect"].map((item, index) => (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4" key={item}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-white">{item}</span>
                      <span className="text-slate-500">0{index + 1}</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-black/35">
                      <div
                        className="animate-progress h-2 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-300"
                        style={{ width: `${92 - index * 13}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GradientCardInner>
          </GradientCard>

          <GlassCard className="p-5">
            <p className="text-lg font-black text-white">Saved to Supabase</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Projects and generated outputs are written server-side using your Clerk user ID.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
