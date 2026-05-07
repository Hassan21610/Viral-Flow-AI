"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteProject, updateProject } from "@/lib/actions/projects";
import type { Project, ProjectStatus } from "@/lib/supabase/types";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";

const statusOptions: ProjectStatus[] = ["draft", "processing", "completed", "failed"];

export function ProjectActions({ project }: { project: Project }) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(project.title);
  const [status, setStatus] = useState<ProjectStatus>(project.status);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isPending, startTransition] = useTransition();

  function saveProject() {
    setError(null);
    setMessage(null);

    startTransition(async () => {
      try {
        await updateProject(project.id, {
          title,
          status,
        });
        setMessage("Project updated.");
        setIsEditing(false);
        router.refresh();
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : "Unable to update project.");
      }
    });
  }

  function removeProject() {
    setError(null);
    setMessage(null);

    startTransition(async () => {
      try {
        await deleteProject(project.id);
        router.push("/dashboard/projects");
        router.refresh();
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : "Unable to delete project.");
      }
    });
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button className="h-11" onClick={() => setIsEditing((current) => !current)} variant="secondary">
          {isEditing ? "Close editor" : "Edit project"}
        </Button>
        <Button className="h-11 border-rose-300/20 bg-rose-300/10 text-rose-100 hover:border-rose-300/35 hover:bg-rose-300/15" onClick={() => setConfirmingDelete(true)} variant="secondary">
          Delete project
        </Button>
      </div>

      {message ? (
        <div className="rounded-2xl border border-lime-300/20 bg-lime-300/10 p-3 text-sm font-semibold text-lime-100">
          {message}
        </div>
      ) : null}

      {error ? (
        <div className="rounded-2xl border border-rose-300/20 bg-rose-300/10 p-3 text-sm font-semibold text-rose-100">
          {error}
        </div>
      ) : null}

      {isEditing ? (
        <GlassCard className="max-w-5xl p-4">
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_180px_auto] lg:items-end">
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Project title</span>
              <input
                className="mt-2 h-11 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-pink-300/40 focus:ring-4 focus:ring-pink-300/10"
                onChange={(event) => setTitle(event.target.value)}
                value={title}
              />
            </label>
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Status</span>
              <select
                className="mt-2 h-11 w-full rounded-2xl border border-white/10 bg-[#080816] px-4 text-sm text-white outline-none focus:border-pink-300/40 focus:ring-4 focus:ring-pink-300/10"
                onChange={(event) => setStatus(event.target.value as ProjectStatus)}
                value={status}
              >
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <Button className="h-11" disabled={isPending} onClick={saveProject}>
              {isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        </GlassCard>
      ) : null}

      {confirmingDelete ? (
        <GlassCard className="border-rose-300/20 bg-rose-300/10 p-4">
          <p className="font-bold text-rose-100">Delete this project?</p>
          <p className="mt-2 text-sm leading-6 text-rose-50/80">
            This will also delete all generated outputs. This cannot be undone.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button disabled={isPending} onClick={() => setConfirmingDelete(false)} variant="secondary">
              Cancel
            </Button>
            <Button className="border-rose-300/20 bg-rose-400/20 text-rose-50 hover:bg-rose-400/30" disabled={isPending} onClick={removeProject} variant="secondary">
              {isPending ? "Deleting..." : "Confirm delete"}
            </Button>
          </div>
        </GlassCard>
      ) : null}
    </div>
  );
}
