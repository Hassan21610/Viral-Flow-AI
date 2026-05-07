import Link from "next/link";
import { getProjectOutputs } from "@/lib/actions/outputs";
import { getProjectById } from "@/lib/actions/projects";
import type { Project } from "@/lib/supabase/types";
import { OutputEditor } from "@/components/output-editor";
import { ProjectExportActions } from "@/components/project-export-actions";
import { ProjectActions } from "@/components/project-actions";
import { buttonClasses } from "@/components/ui/button";
import { GlassCard, GradientCard, GradientCardInner } from "@/components/ui/card";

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

function NotFoundState() {
  return (
    <GlassCard className="p-6 text-center">
      <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-400 via-fuchsia-400 to-orange-300" />
      <h1 className="mt-5 text-3xl font-black text-white">Project not found</h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
        This project may not exist or you may not have access to it.
      </p>
      <Link className={buttonClasses({ className: "mt-6" })} href="/dashboard/projects">
        Back to Projects
      </Link>
    </GlassCard>
  );
}

async function loadProjectWorkspace(projectId: string) {
  try {
    const project = await getProjectById(projectId);

    if (!project) {
      return { project: null, outputs: [], error: null as string | null };
    }

    const outputs = await getProjectOutputs(projectId);
    return { project, outputs, error: null as string | null };
  } catch (error) {
    return {
      project: null,
      outputs: [],
      error: error instanceof Error ? error.message : "Unable to load project.",
    };
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { project, outputs, error } = await loadProjectWorkspace(id);

  if (!project) {
    return (
      <div className="space-y-6">
        <Link className={buttonClasses({ variant: "secondary" })} href="/dashboard/projects">
          Back to Projects
        </Link>
        {error ? (
          <GlassCard className="border-amber-300/20 bg-amber-300/10 p-5">
            <p className="font-bold text-amber-100">Unable to load project</p>
            <p className="mt-2 text-sm leading-6 text-amber-50/80">{error}</p>
          </GlassCard>
        ) : (
          <NotFoundState />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link className={buttonClasses({ variant: "secondary", className: "w-full sm:w-auto" })} href="/dashboard/projects">
          Back to Projects
        </Link>
        <span className={`w-fit rounded-full border px-3 py-1.5 text-xs font-bold capitalize ${statusStyles[project.status]}`}>
          {project.status}
        </span>
      </div>

      <div>
        <p className="text-sm font-black uppercase tracking-[0.24em] text-pink-200">Project workspace</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">{project.title}</h1>
        <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-300">
          <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5">{sourceLabels[project.source_type]} source</span>
          <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5">{formatDate(project.created_at)}</span>
          <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5">{outputs.length} outputs</span>
          <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 capitalize">{project.status}</span>
        </div>
      </div>

      <ProjectActions project={project} />
      <ProjectExportActions outputs={outputs} project={project} />

      <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,760px)] xl:items-start">
        <div className="space-y-6">
          <GradientCard>
            <GradientCardInner className="p-5">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-cyan-200">Source</p>
              <h2 className="mt-3 text-2xl font-black text-white">Project source</h2>
              <div className="mt-5 space-y-3 text-sm">
                <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                  <p className="text-slate-500">Source type</p>
                  <p className="mt-1 font-bold text-white">{sourceLabels[project.source_type]}</p>
                </div>
                {project.source_url ? (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                    <p className="text-slate-500">Source URL</p>
                    <a className="mt-1 block break-words font-semibold text-cyan-100 hover:text-cyan-50" href={project.source_url} rel="noreferrer" target="_blank">
                      {project.source_url}
                    </a>
                  </div>
                ) : null}
                {project.source_file_url ? (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                    <p className="text-slate-500">File URL</p>
                    <p className="mt-1 break-words font-semibold text-white">{project.source_file_url}</p>
                  </div>
                ) : null}
                <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                  <p className="text-slate-500">Status</p>
                  <p className="mt-1 font-bold capitalize text-white">{project.status}</p>
                </div>
              </div>
            </GradientCardInner>
          </GradientCard>

          <GlassCard className="p-5">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-200">Transcript</p>
            <h2 className="mt-3 text-2xl font-black text-white">Saved transcript</h2>
            {project.transcript ? (
              <div className="mt-5 max-h-72 overflow-y-auto rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-7 text-slate-300">
                {project.transcript}
              </div>
            ) : (
              <p className="mt-5 rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-sm leading-6 text-slate-400">
                No transcript saved for this project.
              </p>
            )}
          </GlassCard>
        </div>

        <div className="min-w-0 xl:max-w-[760px]">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-orange-200">Generated outputs</p>
              <h2 className="mt-2 text-2xl font-black text-white">Draft editor</h2>
            </div>
            <span className="w-fit rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100">
              {outputs.length} saved drafts
            </span>
          </div>
          <OutputEditor outputs={outputs} project={project} />
        </div>
      </div>
    </div>
  );
}
