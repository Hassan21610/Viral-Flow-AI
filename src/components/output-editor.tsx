"use client";

import { useMemo, useState, useTransition } from "react";
import {
  deleteGeneratedOutput,
  getOutputVersions,
  regenerateOutput,
  restoreOutputVersion,
  updateGeneratedOutput,
} from "@/lib/actions/outputs";
import {
  formatSingleOutputAsMarkdown,
  formatSingleOutputAsText,
} from "@/lib/export/format-project";
import {
  copyToClipboard,
  createSafeExportFilename,
  downloadTextFile,
} from "@/lib/export/download";
import type { GeneratedOutput, OutputVersion, Platform, Project } from "@/lib/supabase/types";
import { Button, buttonClasses } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const platformLabels: Record<Platform, string> = {
  linkedin: "LinkedIn post",
  twitter: "X thread",
  tiktok: "TikTok script",
  newsletter: "Newsletter",
  blog: "Blog post",
};

const platformAccents: Record<Platform, string> = {
  linkedin: "from-cyan-300 to-violet-300",
  twitter: "from-slate-200 to-cyan-300",
  tiktok: "from-pink-300 to-orange-300",
  newsletter: "from-amber-300 to-lime-300",
  blog: "from-violet-300 to-fuchsia-300",
};

type SaveStatus = "saved" | "saving" | "dirty" | "error";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function statusLabel(status: SaveStatus) {
  const labels: Record<SaveStatus, string> = {
    saved: "Saved",
    saving: "Saving...",
    dirty: "Unsaved changes",
    error: "Error saving",
  };

  return labels[status];
}

export function OutputEditor({ outputs, project }: { outputs: GeneratedOutput[]; project: Project }) {
  const [items, setItems] = useState(
    outputs.map((output) => ({
      output,
      draft: output.content,
      status: "saved" as SaveStatus,
      copied: false,
      exported: null as "txt" | "md" | null,
      error: null as string | null,
      versionsOpen: false,
      versions: [] as OutputVersion[],
      versionsLoaded: false,
      versionsMessage: null as string | null,
    })),
  );
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<"save" | "delete" | "regenerate" | "versions" | "restore" | null>(null);
  const [isPending, startTransition] = useTransition();

  const hasOutputs = items.length > 0;
  const pending = useMemo(() => Boolean(pendingId) && isPending, [isPending, pendingId]);

  function updateDraft(outputId: string, value: string) {
    setItems((current) =>
      current.map((item) =>
        item.output.id === outputId
          ? {
              ...item,
              draft: value,
              status: value === item.output.content ? "saved" : "dirty",
              error: null,
            }
          : item,
      ),
    );
  }

  function saveOutput(outputId: string) {
    const item = items.find((current) => current.output.id === outputId);

    if (!item) {
      return;
    }

    setPendingId(outputId);
    setPendingAction("save");
    setItems((current) =>
      current.map((entry) =>
        entry.output.id === outputId ? { ...entry, status: "saving", error: null } : entry,
      ),
    );

    startTransition(async () => {
      try {
        const updated = await updateGeneratedOutput(outputId, item.draft);
        setItems((current) =>
          current.map((entry) =>
            entry.output.id === outputId
              ? { ...entry, output: updated, draft: updated.content, status: "saved", error: null }
              : entry,
          ),
        );
      } catch (error) {
        setItems((current) =>
          current.map((entry) =>
            entry.output.id === outputId
              ? {
                  ...entry,
                  status: "error",
                  error: error instanceof Error ? error.message : "Unable to save output.",
                }
              : entry,
          ),
        );
      } finally {
        setPendingId(null);
        setPendingAction(null);
      }
    });
  }

  function deleteOutput(outputId: string) {
    const confirmed = window.confirm("Delete this output? This cannot be undone.");

    if (!confirmed) {
      return;
    }

    const deletedItem = items.find((item) => item.output.id === outputId);

    if (!deletedItem) {
      return;
    }

    setPendingId(outputId);
    setPendingAction("delete");
    setItems((current) => current.filter((item) => item.output.id !== outputId));

    startTransition(async () => {
      try {
        await deleteGeneratedOutput(outputId);
      } catch (error) {
        setItems((current) => [
          ...current,
          {
            ...deletedItem,
            error: error instanceof Error ? error.message : "Unable to delete output.",
          },
        ]);
      } finally {
        setPendingId(null);
        setPendingAction(null);
      }
    });
  }

  function regenerateSingleOutput(outputId: string) {
    setPendingId(outputId);
    setPendingAction("regenerate");
    setItems((current) =>
      current.map((entry) =>
        entry.output.id === outputId
          ? { ...entry, status: "saving", error: null, versionsMessage: null }
          : entry,
      ),
    );

    startTransition(async () => {
      try {
        const updated = await regenerateOutput(outputId);
        const versions = await getOutputVersions(outputId);
        setItems((current) =>
          current.map((entry) =>
            entry.output.id === outputId
              ? {
                  ...entry,
                  output: updated,
                  draft: updated.content,
                  status: "saved",
                  error: null,
                  versions,
                  versionsLoaded: true,
                  versionsMessage: "Regenerated.",
                }
              : entry,
          ),
        );
      } catch (error) {
        setItems((current) =>
          current.map((entry) =>
            entry.output.id === outputId
              ? {
                  ...entry,
                  status: "error",
                  error: error instanceof Error ? error.message : "Unable to regenerate output.",
                }
              : entry,
          ),
        );
      } finally {
        setPendingId(null);
        setPendingAction(null);
      }
    });
  }

  function toggleVersions(outputId: string) {
    const item = items.find((current) => current.output.id === outputId);

    if (!item) {
      return;
    }

    const nextOpen = !item.versionsOpen;
    setItems((current) =>
      current.map((entry) =>
        entry.output.id === outputId ? { ...entry, versionsOpen: nextOpen, versionsMessage: null } : entry,
      ),
    );

    if (!nextOpen || item.versionsLoaded) {
      return;
    }

    setPendingId(outputId);
    setPendingAction("versions");
    startTransition(async () => {
      try {
        const versions = await getOutputVersions(outputId);
        setItems((current) =>
          current.map((entry) =>
            entry.output.id === outputId
              ? { ...entry, versions, versionsLoaded: true, versionsMessage: null }
              : entry,
          ),
        );
      } catch (error) {
        setItems((current) =>
          current.map((entry) =>
            entry.output.id === outputId
              ? {
                  ...entry,
                  versionsMessage: error instanceof Error ? error.message : "Unable to load versions.",
                }
              : entry,
          ),
        );
      } finally {
        setPendingId(null);
        setPendingAction(null);
      }
    });
  }

  function restoreVersion(outputId: string, versionId: string) {
    setPendingId(outputId);
    setPendingAction("restore");
    startTransition(async () => {
      try {
        const updated = await restoreOutputVersion(versionId);
        const versions = await getOutputVersions(outputId);
        setItems((current) =>
          current.map((entry) =>
            entry.output.id === outputId
              ? {
                  ...entry,
                  output: updated,
                  draft: updated.content,
                  status: "saved",
                  versions,
                  versionsLoaded: true,
                  versionsMessage: "Version restored.",
                }
              : entry,
          ),
        );
      } catch (error) {
        setItems((current) =>
          current.map((entry) =>
            entry.output.id === outputId
              ? {
                  ...entry,
                  status: "error",
                  error: error instanceof Error ? error.message : "Unable to restore version.",
                }
              : entry,
          ),
        );
      } finally {
        setPendingId(null);
        setPendingAction(null);
      }
    });
  }

  async function copyOutput(outputId: string) {
    const item = items.find((current) => current.output.id === outputId);

    if (!item) {
      return;
    }

    await copyToClipboard(item.draft);
    setItems((current) =>
      current.map((entry) =>
        entry.output.id === outputId ? { ...entry, copied: true } : entry,
      ),
    );

    window.setTimeout(() => {
      setItems((current) =>
        current.map((entry) =>
          entry.output.id === outputId ? { ...entry, copied: false } : entry,
        ),
      );
    }, 1600);
  }

  function downloadOutput(outputId: string, extension: "md" | "txt") {
    const item = items.find((current) => current.output.id === outputId);

    if (!item) {
      return;
    }

    const output = { ...item.output, content: item.draft };
    const content =
      extension === "md"
        ? formatSingleOutputAsMarkdown({ output, projectTitle: project.title })
        : formatSingleOutputAsText({ output, projectTitle: project.title });

    downloadTextFile(createSafeExportFilename(`${project.title}-${item.output.platform}`, extension), content);
    setItems((current) =>
      current.map((entry) =>
        entry.output.id === outputId ? { ...entry, exported: extension } : entry,
      ),
    );

    window.setTimeout(() => {
      setItems((current) =>
        current.map((entry) =>
          entry.output.id === outputId ? { ...entry, exported: null } : entry,
        ),
      );
    }, 1600);
  }

  if (!hasOutputs) {
    return (
      <GlassCard className="p-6">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-400 via-fuchsia-400 to-orange-300" />
        <h2 className="mt-5 text-center text-2xl font-black text-white">No outputs yet</h2>
        <p className="mx-auto mt-2 max-w-md text-center text-sm leading-6 text-slate-400">
          This project exists, but no generated drafts were saved.
        </p>
        <div className="mt-6 flex justify-center">
          <a className={buttonClasses()} href="/dashboard/new">
            Go to Create Page
          </a>
        </div>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const isThisPending = pending && pendingId === item.output.id;
        const isRegenerating = isThisPending && pendingAction === "regenerate";

        return (
          <GlassCard className="p-5 sm:p-6" key={item.output.id}>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0">
                <div className={cn("mb-3 h-2 w-20 rounded-full bg-gradient-to-r", platformAccents[item.output.platform])} />
                <h2 className="text-xl font-black text-white">{platformLabels[item.output.platform]}</h2>
                <p className="mt-1 text-sm text-slate-500">Created {formatDate(item.output.created_at)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-bold",
                    item.status === "saved" && "border-lime-300/20 bg-lime-300/10 text-lime-100",
                    item.status === "saving" && "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
                    item.status === "dirty" && "border-amber-300/20 bg-amber-300/10 text-amber-100",
                    item.status === "error" && "border-rose-300/20 bg-rose-300/10 text-rose-100",
                  )}
                >
                  {isRegenerating ? "Regenerating..." : statusLabel(item.status)}
                </span>
              </div>
            </div>

            <textarea
              className="dark-editor-scrollbar mt-5 min-h-[260px] w-full resize-y rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-7 text-white outline-none placeholder:text-slate-500 focus:border-pink-300/40 focus:ring-4 focus:ring-pink-300/10"
              onChange={(event) => updateDraft(item.output.id, event.target.value)}
              value={item.draft}
            />

            {item.error ? <p className="mt-3 text-sm font-semibold text-rose-200">{item.error}</p> : null}

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:flex xl:flex-wrap">
              <Button
                className={cn(
                  "h-11",
                  item.status === "saved" && "cursor-not-allowed opacity-45 shadow-none hover:scale-100 hover:brightness-100",
                )}
                disabled={isThisPending || item.status === "saved" || item.status === "saving"}
                onClick={() => saveOutput(item.output.id)}
              >
                {item.status === "saving" ? "Saving..." : "Save Changes"}
              </Button>
              <Button className="h-11" onClick={() => copyOutput(item.output.id)} variant="secondary">
                {item.copied ? "Copied" : "Copy"}
              </Button>
              <Button
                aria-label={`Download ${platformLabels[item.output.platform]} as plain text`}
                className="h-11"
                onClick={() => downloadOutput(item.output.id, "txt")}
                variant="dark"
              >
                {item.exported === "txt" ? "Downloaded" : ".txt"}
              </Button>
              <Button
                aria-label={`Download ${platformLabels[item.output.platform]} as markdown`}
                className="h-11"
                onClick={() => downloadOutput(item.output.id, "md")}
                variant="dark"
              >
                {item.exported === "md" ? "Downloaded" : ".md"}
              </Button>
              <Button className="h-11" disabled={isThisPending} onClick={() => regenerateSingleOutput(item.output.id)} variant="dark">
                {isRegenerating ? "Regenerating..." : "Regenerate"}
              </Button>
              <Button className="h-11" disabled variant="dark">
                Schedule soon
              </Button>
              <Button className="h-11" disabled={isThisPending} onClick={() => toggleVersions(item.output.id)} variant="secondary">
                {item.versionsOpen ? "Hide history" : "History"}
              </Button>
              <Button className="h-11 border-rose-300/20 bg-rose-300/10 text-rose-100 hover:border-rose-300/35 hover:bg-rose-300/15" disabled={isThisPending} onClick={() => deleteOutput(item.output.id)} variant="secondary">
                Delete
              </Button>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Regeneration uses your current brand voice settings.
            </p>

            {item.versionsOpen ? (
              <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-fuchsia-200">Version history</p>
                  {isThisPending ? <span className="text-xs font-bold text-cyan-100">Loading...</span> : null}
                </div>
                {item.versionsMessage ? <p className="mt-3 text-sm font-semibold text-lime-100">{item.versionsMessage}</p> : null}
                {!item.versions.length && item.versionsLoaded ? (
                  <p className="mt-3 text-sm text-slate-400">No previous versions yet.</p>
                ) : null}
                <div className="mt-3 space-y-3">
                  {item.versions.map((version) => (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-3" key={version.id}>
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white">Version {version.version_number}</p>
                          <p className="mt-1 text-xs text-slate-500">Created {formatDate(version.created_at)}</p>
                        </div>
                        <Button className="h-10" disabled={isThisPending} onClick={() => restoreVersion(item.output.id, version.id)} variant="secondary">
                          Restore this version
                        </Button>
                      </div>
                      <p className="mt-3 max-h-[4.5rem] overflow-hidden whitespace-pre-wrap text-sm leading-6 text-slate-400">
                        {version.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </GlassCard>
        );
      })}
    </div>
  );
}
