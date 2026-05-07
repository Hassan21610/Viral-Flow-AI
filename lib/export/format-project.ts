import type { GeneratedOutput, Platform, Project } from "@/lib/supabase/types";

export const exportPlatformLabels: Record<Platform, string> = {
  linkedin: "LinkedIn Post",
  twitter: "X Thread",
  tiktok: "TikTok Script",
  newsletter: "Newsletter",
  blog: "Blog Post",
};

type ExportOutput = Pick<GeneratedOutput, "platform" | "content" | "created_at">;

export type ProjectExportInput = {
  project: Pick<Project, "title" | "source_type" | "source_url" | "transcript" | "created_at">;
  outputs: ExportOutput[];
  includeTranscript?: boolean;
};

export type SingleOutputExportInput = {
  projectTitle: string;
  output: ExportOutput;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function titleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function cleanContent(value: string | null | undefined, fallback = "") {
  return value?.trim() || fallback;
}

function formatTextOutput(output: ExportOutput) {
  return `--- ${exportPlatformLabels[output.platform]} ---\n${cleanContent(output.content, "No content saved.")}`;
}

function formatMarkdownOutput(output: ExportOutput) {
  return `### ${exportPlatformLabels[output.platform]}\n\n${cleanContent(output.content, "No content saved.")}`;
}

export function formatProjectAsText({ includeTranscript = true, outputs, project }: ProjectExportInput) {
  const sourceUrl = cleanContent(project.source_url, "No source URL saved.");
  const transcript = includeTranscript
    ? `\nTranscript:\n${cleanContent(project.transcript, "No transcript saved.")}\n`
    : "";
  const formattedOutputs = outputs.length
    ? outputs.map(formatTextOutput).join("\n\n")
    : "No outputs available.";

  return [
    "ViralFlow AI Export",
    "",
    `Project: ${project.title}`,
    `Source Type: ${titleCase(project.source_type)}`,
    `Source URL: ${sourceUrl}`,
    `Created: ${formatDate(project.created_at)}`,
    transcript,
    "Generated Outputs:",
    "",
    formattedOutputs,
  ]
    .filter(Boolean)
    .join("\n");
}

export function formatProjectAsMarkdown({ includeTranscript = true, outputs, project }: ProjectExportInput) {
  const details = [
    `- **Source Type:** ${titleCase(project.source_type)}`,
    project.source_url ? `- **Source URL:** ${project.source_url}` : "- **Source URL:** No source URL saved.",
    `- **Created:** ${formatDate(project.created_at)}`,
  ].join("\n");
  const transcript = includeTranscript
    ? `\n## Transcript\n\n${cleanContent(project.transcript, "No transcript saved.")}\n`
    : "";
  const formattedOutputs = outputs.length
    ? outputs.map(formatMarkdownOutput).join("\n\n")
    : "No outputs available.";

  return [
    `# ${project.title}`,
    "",
    "Generated with ViralFlow AI.",
    "",
    "## Project Details",
    "",
    details,
    transcript,
    "## Generated Outputs",
    "",
    formattedOutputs,
  ]
    .filter(Boolean)
    .join("\n");
}

export function formatSingleOutputAsText({ output, projectTitle }: SingleOutputExportInput) {
  return [
    "ViralFlow AI Export",
    "",
    `Project: ${projectTitle}`,
    `Platform: ${exportPlatformLabels[output.platform]}`,
    `Created: ${formatDate(output.created_at)}`,
    "",
    cleanContent(output.content, "No content saved."),
  ].join("\n");
}

export function formatSingleOutputAsMarkdown({ output, projectTitle }: SingleOutputExportInput) {
  return [
    `# ${projectTitle}`,
    "",
    "Generated with ViralFlow AI.",
    "",
    `## ${exportPlatformLabels[output.platform]}`,
    "",
    cleanContent(output.content, "No content saved."),
  ].join("\n");
}
