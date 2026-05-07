import Link from "next/link";
import type { Project } from "@/lib/supabase/types";
import { GlassCard } from "@/components/ui/card";

const sourceLabels: Record<Project["source_type"], string> = {
  youtube: "YouTube",
  upload: "Upload",
  manual: "Manual",
};

const statusStyles: Record<Project["status"], string> = {
  draft: "border-amber-300/20 bg-amber-300/10 text-amber-100",
  processing: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
  completed: "border-lime-300/20 bg-lime-300/10 text-lime-100",
  failed: "border-rose-300/20 bg-rose-300/10 text-rose-100",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function EmptyProjectsState() {
  return (
    <GlassCard className="p-6 text-center">
      <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-400 via-fuchsia-400 to-orange-300" />
      <h2 className="mt-5 text-xl font-black text-white">No projects yet</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
        No projects yet. Create your first content repurposing project.
      </p>
    </GlassCard>
  );
}

export function ProjectList({
  cardView = false,
  outputCounts = {},
  projects,
}: {
  cardView?: boolean;
  outputCounts?: Record<string, number>;
  projects: Project[];
}) {
  if (!projects.length) {
    return <EmptyProjectsState />;
  }

  if (cardView) {
    return (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <Link className="block cursor-pointer rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400/60 focus:ring-offset-2 focus:ring-offset-[#050510]" href={`/dashboard/projects/${project.id}`} key={project.id}>
          <GlassCard className="group h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-pink-300/35 hover:bg-white/[0.085] hover:shadow-[0_24px_90px_rgba(236,72,153,0.18)]">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{sourceLabels[project.source_type]}</p>
                <h2 className="mt-3 text-xl font-black leading-7 text-white">{project.title}</h2>
              </div>
              <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold capitalize ${statusStyles[project.status]}`}>
                {project.status}
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-500">{formatDate(project.created_at)}</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
              {outputCounts[project.id] ?? 0} outputs
            </p>
            {project.source_url ? (
              <p className="mt-4 truncate rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-2 text-xs text-slate-400">
                {project.source_url}
              </p>
            ) : null}
          </GlassCard>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <GlassCard className="overflow-hidden">
      <div className="flex flex-col gap-2 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-black text-white">Recent projects</h2>
          <p className="mt-1 text-sm text-slate-400">Latest repurposing runs across your creator workspace.</p>
        </div>
        <span className="w-fit rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100">
          Live data
        </span>
      </div>
      <div className="space-y-3 p-4">
        {projects.slice(0, 5).map((project) => (
          <Link
            className="block cursor-pointer rounded-2xl border border-white/10 bg-[#070816]/70 p-4 transition hover:-translate-y-0.5 hover:border-pink-300/25 hover:bg-white/[0.055] focus:outline-none focus:ring-2 focus:ring-pink-400/60 focus:ring-offset-2 focus:ring-offset-[#050510]"
            href={`/dashboard/projects/${project.id}`}
            key={project.id}
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <p className="text-base font-bold leading-6 text-white">{project.title}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                  <span>{sourceLabels[project.source_type]} source</span>
                  <span className="h-1 w-1 rounded-full bg-slate-600" />
                  <span>{formatDate(project.created_at)}</span>
                  {project.source_url ? (
                    <>
                      <span className="h-1 w-1 rounded-full bg-slate-600" />
                      <span className="max-w-[260px] truncate">{project.source_url}</span>
                    </>
                  ) : null}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <span className={`rounded-full border px-3 py-1.5 text-xs font-bold leading-none capitalize ${statusStyles[project.status]}`}>
                  {project.status}
                </span>
                <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-bold leading-none text-cyan-100">
                  {outputCounts[project.id] ?? 0} outputs
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </GlassCard>
  );
}
