import Link from "next/link";
import { AuthNavActions } from "@/components/auth-nav-actions";
import { AuthStartButton } from "@/components/auth-start-button";
import { BackgroundGlow } from "@/components/background-glow";
import { FeatureCard } from "@/components/feature-card";
import { Logo } from "@/components/logo";
import { SectionHeader } from "@/components/section-header";
import { StatPill } from "@/components/stat-pill";
import { WorkflowStep } from "@/components/workflow-step";
import { buttonClasses } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { GradientButton } from "@/components/ui/gradient-button";
import { ProgressBar } from "@/components/ui/progress-bar";

const features = [
  {
    title: "YouTube to LinkedIn post",
    accent: "from-violet-300 to-cyan-300",
    description: "Turn long videos into sharp posts with hooks, takeaways, and creator-friendly CTAs.",
  },
  {
    title: "Podcast to newsletter",
    accent: "from-fuchsia-300 to-orange-300",
    description: "Convert interviews into email sections that feel intentional, concise, and useful.",
  },
  {
    title: "Video to TikTok script",
    accent: "from-cyan-300 to-lime-300",
    description: "Generate hooks, scene beats, captions, and short-form pacing from one source.",
  },
  {
    title: "Blog post generator",
    accent: "from-amber-300 to-pink-300",
    description: "Expand transcripts into structured outlines and readable blog article drafts.",
  },
  {
    title: "Brand voice rewriting",
    accent: "from-pink-300 to-violet-300",
    description: "Keep every format aligned with your tone, audience, and positioning.",
  },
  {
    title: "Content history",
    accent: "from-lime-300 to-cyan-300",
    description: "Save project runs, revisit drafts, and keep your strongest ideas organized.",
  },
  {
    title: "One-click scheduling",
    accent: "from-orange-300 to-violet-300",
    description: "Prepare drafts for a publishing queue without leaving the workspace.",
  },
  {
    title: "Multi-platform output",
    accent: "from-cyan-300 to-fuchsia-300",
    description: "Create native drafts for LinkedIn, X, TikTok, newsletters, and blogs.",
  },
];

const outputs = [
  { name: "LinkedIn post", status: "Drafting hook", value: 88 },
  { name: "X thread", status: "Thread outline ready", value: 78 },
  { name: "TikTok script", status: "Scene beats mapped", value: 68 },
  { name: "Newsletter", status: "Intro generated", value: 58 },
  { name: "Blog article", status: "Outline created", value: 48 },
];

const workflow = ["Add source", "Extract transcript", "Generate drafts", "Edit content", "Schedule posts"];

const pricing = [
  { name: "Starter", price: "Free", detail: "For testing a creator repurposing workflow." },
  { name: "Creator", price: "$12/mo", detail: "For solo creators publishing every week." },
  { name: "Pro", price: "$29/mo", detail: "For teams managing multiple content channels." },
];

function LandingBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050510] text-white">
      <BackgroundGlow />
      {children}
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050510]/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
          <a className="transition hover:text-white" href="#features">Features</a>
          <a className="transition hover:text-white" href="#workflow">Workflow</a>
          <a className="transition hover:text-white" href="#pricing">Pricing</a>
          <a className="transition hover:text-white" href="#demo">Demo</a>
        </nav>
        <AuthNavActions />
      </div>
    </header>
  );
}

function GenerationMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <GlassCard className="relative overflow-hidden rounded-3xl bg-white/[0.04] p-5 shadow-2xl">
        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-300/80 to-transparent" />
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Source</p>
          <span className="rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-100">
            Processing
          </span>
        </div>
        <h2 className="mt-4 text-xl font-semibold text-white">Creator interview episode</h2>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {["Hook generated", "Thread ready", "Newsletter saved"].map((item, index) => (
            <div
              className="rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2 text-xs font-medium text-slate-300"
              key={item}
            >
              <span
                className={`mr-2 inline-block h-1.5 w-1.5 rounded-full ${
                  index === 0 ? "bg-cyan-300" : index === 1 ? "bg-lime-300" : "bg-pink-300"
                }`}
              />
              {item}
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-200">Transcript</span>
            <span className="text-slate-400">88%</span>
          </div>
          <div className="mt-3">
            <ProgressBar value={88} />
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {outputs.map((output, index) => (
            <div className="rounded-2xl border border-white/10 bg-[#080816]/75 p-4" key={output.name}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">{output.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{output.status}</p>
                </div>
                <span className="text-xs text-slate-500">0{index + 1}</span>
              </div>
              <div className="mt-3">
                <ProgressBar value={output.value} />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function DashboardPreview() {
  return (
    <GlassCard className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-white/[0.04] p-4 md:p-5">
      <div className="grid gap-4 lg:grid-cols-[220px_1fr_280px]">
        <div className="rounded-2xl border border-white/10 bg-[#070816] p-4">
          <Logo />
          <div className="mt-8 space-y-2">
            {["Overview", "Create", "Projects", "Analytics"].map((item, index) => (
              <div
                className={`rounded-xl px-4 py-3 text-sm font-medium ${
                  index === 0 ? "bg-white text-[#050510]" : "bg-white/[0.045] text-slate-300"
                }`}
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {["24 projects", "186 posts", "12 scheduled"].map((stat) => (
              <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4" key={stat}>
                <p className="text-xs text-slate-500">This month</p>
                <p className="mt-2 text-xl font-semibold text-white">{stat}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-5">
            <p className="font-semibold text-white">Recent projects</p>
            <div className="mt-4 space-y-3">
              {["Founder episode", "Product demo", "Launch webinar"].map((item) => (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-black/20 p-3" key={item}>
                  <span className="text-sm text-slate-200">{item}</span>
                  <span className="rounded-full bg-lime-300/10 px-3 py-1 text-xs text-lime-100">Ready</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-pink-300/15 bg-pink-300/[0.055] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-100">Editor</p>
          <h3 className="mt-4 text-xl font-semibold text-white">5 hooks from one interview</h3>
          <div className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
            <p className="rounded-2xl bg-black/20 p-4">Most creators need a repeatable system, not more scattered ideas.</p>
            <p className="rounded-2xl bg-black/20 p-4">Angle: founder lesson with a practical CTA.</p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

export default function Home() {
  return (
    <LandingBackground>
      <Navbar />

      <main>
        <section className="relative mx-auto max-w-7xl overflow-hidden px-6 pb-20 pt-24 sm:pt-28 lg:px-8">
          <div className="grid min-w-0 items-center gap-12 lg:grid-cols-2">
            <div className="min-w-0">
              <div className="w-fit rounded-full border border-fuchsia-300/20 bg-fuchsia-300/10 px-4 py-2 text-sm font-semibold text-fuchsia-100">
                AI Content Repurposing OS
              </div>
              <h1 className="mt-6 max-w-2xl break-words text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Turn one video into a week of{" "}
                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-orange-200 bg-clip-text text-transparent">
                  platform-ready content
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Paste a YouTube link, upload a podcast, or drop a video file. ViralFlow AI turns it into LinkedIn posts,
                X threads, TikTok scripts, newsletters, and blog articles in minutes.
              </p>
              <div className="mt-8 flex max-w-full flex-col gap-3 sm:flex-row">
                <AuthStartButton className="w-full sm:w-auto">
                  Start Creating
                </AuthStartButton>
                <Link className={buttonClasses({ className: "w-full sm:w-auto", variant: "secondary" })} href="/dashboard">
                  Watch Demo
                </Link>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <StatPill label="5+ formats" />
                <StatPill label="AI drafts" />
                <StatPill label="Save & schedule" />
              </div>
            </div>

            <GenerationMockup />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8" id="features">
          <SectionHeader
            centered
            description="Purpose-built tools for turning one strong source into a complete publishing system."
            eyebrow="Features"
            title="Everything creators need to repurpose faster"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} index={index} {...feature} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8" id="workflow">
          <SectionHeader
            description="A clear five-step workflow keeps the product understandable and the UI calm."
            eyebrow="Workflow"
            title="From raw recording to ready-to-edit drafts"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, index) => (
              <WorkflowStep index={index} key={step} title={step} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8" id="demo">
          <SectionHeader
            centered
            description="A contained preview of the dashboard experience, with source projects, draft stats, and an editor surface."
            eyebrow="Dashboard preview"
            title="A creator operating system, not a blank generator"
          />
          <DashboardPreview />
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8" id="pricing">
          <SectionHeader centered eyebrow="Pricing" title="Simple placeholder plans" />
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
            {pricing.map((plan) => (
              <GlassCard className="flex h-full flex-col rounded-3xl bg-white/[0.04] p-6" key={plan.name}>
                <p className="text-lg font-semibold text-white">{plan.name}</p>
                <p className="mt-5 text-4xl font-bold text-white">{plan.price}</p>
                <p className="mt-4 leading-7 text-slate-400">{plan.detail}</p>
                <div className="mt-6 space-y-3 text-sm text-slate-300">
                  {["AI draft workspace", "Project history", "Platform templates"].map((item) => (
                    <p className="rounded-2xl bg-white/[0.045] p-3" key={item}>
                      {item}
                    </p>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-violet-600/35 via-fuchsia-500/25 to-orange-400/30 p-8 text-center shadow-2xl md:p-14">
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">Create once. Publish everywhere.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-200">
              Turn one high-value source into a complete content week for every channel you care about.
            </p>
            <GradientButton className="mt-8" href="/dashboard">
              Launch Dashboard
            </GradientButton>
          </div>
        </section>
      </main>
    </LandingBackground>
  );
}
