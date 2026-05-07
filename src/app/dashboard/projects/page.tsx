import Link from "next/link";
import { getUserOutputCountsByProject } from "@/lib/actions/outputs";
import { getUserProjects } from "@/lib/actions/projects";
import { ProjectList } from "@/components/project-list";
import { buttonClasses } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";

async function loadProjectsData() {
  try {
    const projects = await getUserProjects();
    const outputCounts = await getUserOutputCountsByProject(projects.map((project) => project.id));
    return { projects, outputCounts, dbError: null as string | null };
  } catch (error) {
    return {
      projects: [],
      outputCounts: {} as Record<string, number>,
      dbError: error instanceof Error ? error.message : "Unable to load Supabase projects.",
    };
  }
}

export default async function ProjectsPage() {
  const { projects, outputCounts, dbError } = await loadProjectsData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-200">Projects</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">Saved projects</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Review real Supabase-backed repurposing projects for your Clerk account.</p>
        </div>
        <Link className={buttonClasses({ className: "w-full sm:w-auto" })} href="/dashboard/new">
          Create New Content
        </Link>
      </div>

      <ProjectList cardView outputCounts={outputCounts} projects={projects} />

      {dbError ? (
        <GlassCard className="border-amber-300/20 bg-amber-300/10 p-5">
          <p className="font-bold text-amber-100">Supabase is not connected yet</p>
          <p className="mt-2 text-sm leading-6 text-amber-50/80">
            Add the Supabase environment variables and run the SQL schema to show real projects. Current error: {dbError}
          </p>
        </GlassCard>
      ) : null}

      {!projects.length && !dbError ? (
        <GlassCard className="overflow-hidden p-6">
          <div className="grid gap-6 lg:grid-cols-[240px_1fr] lg:items-center">
            <div className="min-h-44 rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/15 to-orange-400/15 p-5">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-cyan-300 to-lime-300" />
              <div className="mt-8 h-3 w-24 rounded-full bg-white/20" />
              <div className="mt-3 h-3 w-36 rounded-full bg-white/10" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Create your first content repurposing project</h2>
              <p className="mt-3 max-w-2xl leading-7 text-slate-400">
                Projects created from the new-content workflow will appear here with source type, status, date, and source URL.
              </p>
            </div>
          </div>
        </GlassCard>
      ) : null}
    </div>
  );
}
