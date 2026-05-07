"use client";

import { useState } from "react";
import {
  formatProjectAsMarkdown,
  formatProjectAsText,
} from "@/lib/export/format-project";
import {
  copyToClipboard,
  createSafeExportFilename,
  downloadTextFile,
} from "@/lib/export/download";
import type { GeneratedOutput, Project } from "@/lib/supabase/types";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";

type ExportStatus = "idle" | "copied" | "downloaded" | "error";

export function ProjectExportActions({
  outputs,
  project,
}: {
  outputs: GeneratedOutput[];
  project: Project;
}) {
  const [includeTranscript, setIncludeTranscript] = useState(true);
  const [status, setStatus] = useState<ExportStatus>("idle");
  const hasOutputs = outputs.length > 0;

  function setTemporaryStatus(nextStatus: ExportStatus) {
    setStatus(nextStatus);
    window.setTimeout(() => setStatus("idle"), 1800);
  }

  async function copyAllOutputs() {
    try {
      await copyToClipboard(formatProjectAsText({ includeTranscript, outputs, project }));
      setTemporaryStatus("copied");
    } catch {
      setTemporaryStatus("error");
    }
  }

  function downloadProject(extension: "md" | "txt") {
    try {
      const content =
        extension === "md"
          ? formatProjectAsMarkdown({ includeTranscript, outputs, project })
          : formatProjectAsText({ includeTranscript, outputs, project });

      downloadTextFile(createSafeExportFilename(project.title, extension), content);
      setTemporaryStatus("downloaded");
    } catch {
      setTemporaryStatus("error");
    }
  }

  return (
    <GlassCard className="p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-fuchsia-200">Share / Export</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            {hasOutputs ? "Copy or download every saved draft from this project." : "No outputs available to export."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:justify-end">
          <label className="flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.055] px-4 text-sm font-semibold text-slate-200 sm:col-span-2 lg:col-span-1">
            <input
              checked={includeTranscript}
              className="h-4 w-4 accent-fuchsia-400"
              onChange={(event) => setIncludeTranscript(event.target.checked)}
              type="checkbox"
            />
            Include transcript
          </label>
          <Button className="h-11" disabled={!hasOutputs} onClick={copyAllOutputs} variant="secondary">
            Copy All
          </Button>
          <Button className="h-11" disabled={!hasOutputs} onClick={() => downloadProject("txt")} variant="dark">
            Download .txt
          </Button>
          <Button className="h-11" disabled={!hasOutputs} onClick={() => downloadProject("md")}>
            Download .md
          </Button>
        </div>
      </div>

      {status !== "idle" ? (
        <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm font-semibold text-slate-200">
          {status === "copied" ? "Copied." : null}
          {status === "downloaded" ? "Downloaded." : null}
          {status === "error" ? "Export failed." : null}
        </p>
      ) : null}
    </GlassCard>
  );
}
