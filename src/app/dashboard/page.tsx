import Link from "next/link";
import { getUserGeneratedOutputsCount, getUserOutputCountsByProject } from "@/lib/actions/outputs";
import { getUserProjects } from "@/lib/actions/projects";
import { ProjectList } from "@/components/project-list";
import { StatCard } from "@/components/stat-card";
import { buttonClasses } from "@/components/ui/button";
import { GlassCard, GradientCard, GradientCardInner } from "@/components/ui/card";

const queue = [
  { day: "Mon", items: 3, channel: "LinkedIn + X" },
  { day: "Tue", items: 2, channel: "Newsletter" },
  { day: "Wed", items: 4, channel: "TikTok + Blog" },
  { day: "Thu", items: 3, channel: "LinkedIn" },
  { day: "Fri", items: 1, channel: "X thread" },
];

async function loadDashboardData() {
  try {
    const [projects, outputCount] = await Promise.all([getUserProjects(), getUserGeneratedOutputsCount()]);
    const outputCounts = await getUserOutputCountsByProject(projects.map((project) => project.id));
    return { projects, outputCount, outputCounts, dbError: null as string | null };
  } catch (error) {
    return {
      projects: [],
      outputCount: 0,
      outputCounts: {} as Record<string, number>,
      dbError: error instanceof Error ? error.message : "Unable to load Supabase data.",
    };
  }
}

export default async function DashboardPage() {
  const { projects, outputCount, outputCounts, dbError } = await loadDashboardData();
  const draftCount = projects.filter((project) => project.status === "draft").length;
  const completedCount = projects.filter((project) => project.status === "completed").length;

  const stats = [
    { label: "Projects created", value: String(projects.length), detail: "All saved projects", accent: "from-violet-300 to-cyan-300", icon: "PR" },
    { label: "Posts generated", value: String(outputCount), detail: "Saved generated outputs", accent: "from-fuchsia-300 to-orange-300", icon: "PO" },
    { label: "Saved drafts", value: String(draftCount), detail: "Projects still in draft", accent: "from-cyan-300 to-lime-300", icon: "DR" },
    { label: "Completed projects", value: String(completedCount), detail: "Finished mock generations", accent: "from-amber-300 to-pink-300", icon: "CP" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-200">Dashboard</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">Welcome back, creator.</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Your content engine has drafts, scheduled posts, and source projects moving through the pipeline.</p>
        </div>
        <Link className={buttonClasses({ className: "w-full sm:w-auto" })} href="/dashboard/new">
          Create New Content
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {dbError ? (
        <GlassCard className="border-amber-300/20 bg-amber-300/10 p-5">
          <p className="font-bold text-amber-100">Supabase is not connected yet</p>
          <p className="mt-2 text-sm leading-6 text-amber-50/80">
            Add the Supabase environment variables and run the SQL schema to load real projects. Current error: {dbError}
          </p>
        </GlassCard>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <ProjectList outputCounts={outputCounts} projects={projects} />
          <GlassCard className="p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.22em] text-pink-200">Publishing queue</p>
                <h2 className="mt-2 text-2xl font-black text-white">Week view</h2>
              </div>
              <span className="w-fit rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100">
                Placeholder queue
              </span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {queue.map((item) => (
                <div className="rounded-2xl border border-white/10 bg-[#070816]/80 p-4" key={item.day}>
                  <p className="text-sm font-bold text-white">{item.day}</p>
                  <p className="mt-3 text-3xl font-black text-white">{item.items}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">{item.channel}</p>
                </div>
              ))}
            </div>
          </GlassCard>
          <GradientCard>
            <GradientCardInner className="p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.22em] text-cyan-200">Content pipeline</p>
                  <h2 className="mt-3 text-2xl font-black text-white">This week&apos;s repurposing flow</h2>
                </div>
                <span className="rounded-full border border-lime-300/20 bg-lime-300/10 px-3 py-1 text-xs font-bold text-lime-100">
                  On track
                </span>
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-4">
                {["Source added", "Transcript", "Drafts", "Scheduled"].map((stage, index) => (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4" key={stage}>
                    <p className="text-xs font-black text-orange-200">0{index + 1}</p>
                    <p className="mt-3 text-sm font-bold text-white">{stage}</p>
                    <div className="mt-4 h-2 rounded-full bg-black/35">
                      <div className="h-2 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-300" style={{ width: `${92 - index * 14}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </GradientCardInner>
          </GradientCard>
        </div>

        <div className="space-y-6">
          <GlassCard className="p-5">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-amber-200">Upcoming</p>
            <h2 className="mt-3 text-2xl font-black text-white">Scheduled posts</h2>
            <div className="mt-5 space-y-3">
              {["LinkedIn: founder lesson", "X: 7-part launch thread", "Newsletter: weekly teardown"].map((item) => (
                <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4" key={item}>
                  <p className="font-bold text-white">{item}</p>
                  <p className="mt-1 text-sm text-slate-400">Queued placeholder</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GradientCard>
            <GradientCardInner className="p-5">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-200">Quick action</p>
              <h2 className="mt-3 text-2xl font-black text-white">Turn a new episode into 5 drafts</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">Start from a URL or upload, choose platforms, and prepare a new project workspace.</p>
              <Link className={buttonClasses({ className: "mt-5 w-full" })} href="/dashboard/new">
                Start Workflow
              </Link>
            </GradientCardInner>
          </GradientCard>
        </div>
      </div>
    </div>
  );
}
