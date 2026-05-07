"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { generatePlatformContent } from "@/lib/ai/generate-content";
import { toGenerationSettings } from "@/lib/ai/settings";
import { getUserGenerationSettings } from "@/lib/actions/settings";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type { GeneratedOutput, OutputVersion, Platform } from "@/lib/supabase/types";

export type SaveGeneratedOutputInput = {
  project_id: string;
  platform: Platform;
  content: string;
};

async function requireUserId() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  return userId;
}

async function verifyProjectOwnership(projectId: string, userId: string) {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("projects")
    .select("id")
    .eq("id", projectId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("Project not found.");
  }
}

async function getOwnedOutput(outputId: string, userId: string) {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("generated_outputs")
    .select("*")
    .eq("id", outputId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("Generated output not found.");
  }

  return data;
}

async function getOwnedProject(projectId: string, userId: string) {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", projectId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("Project not found.");
  }

  return data;
}

async function saveOutputVersion(output: GeneratedOutput) {
  const supabase = getSupabaseAdminClient();
  const { data: latestVersion, error: versionError } = await supabase
    .from("output_versions")
    .select("version_number")
    .eq("output_id", output.id)
    .eq("user_id", output.user_id)
    .order("version_number", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (versionError) {
    throw new Error(versionError.message);
  }

  const nextVersionNumber = (latestVersion?.version_number ?? 0) + 1;
  const { error } = await supabase.from("output_versions").insert({
    output_id: output.id,
    project_id: output.project_id,
    user_id: output.user_id,
    platform: output.platform,
    content: output.content,
    version_number: nextVersionNumber,
  });

  if (error) {
    throw new Error(error.message);
  }
}

async function updateOutputContent(output: GeneratedOutput, content: string) {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("generated_outputs")
    .update({
      content: content.trim(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", output.id)
    .eq("user_id", output.user_id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath(`/dashboard/projects/${data.project_id}`);
  return data;
}

export async function saveGeneratedOutput(input: SaveGeneratedOutputInput): Promise<GeneratedOutput> {
  const userId = await requireUserId();

  if (!input.content.trim()) {
    throw new Error("Generated output content is required.");
  }

  await verifyProjectOwnership(input.project_id, userId);

  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("generated_outputs")
    .insert({
      project_id: input.project_id,
      user_id: userId,
      platform: input.platform,
      content: input.content.trim(),
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  revalidatePath(`/dashboard/projects/${input.project_id}`);
  return data;
}

export async function getProjectOutputs(projectId: string): Promise<GeneratedOutput[]> {
  const userId = await requireUserId();
  await verifyProjectOwnership(projectId, userId);

  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("generated_outputs")
    .select("*")
    .eq("project_id", projectId)
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function updateGeneratedOutput(outputId: string, content: string): Promise<GeneratedOutput> {
  const userId = await requireUserId();
  const trimmedContent = content.trim();

  if (!trimmedContent) {
    throw new Error("Generated output content is required.");
  }

  const output = await getOwnedOutput(outputId, userId);

  if (output.content !== trimmedContent) {
    await saveOutputVersion(output);
  }

  return updateOutputContent(output, trimmedContent);
}

export async function regenerateOutput(outputId: string): Promise<GeneratedOutput> {
  const userId = await requireUserId();
  const output = await getOwnedOutput(outputId, userId);
  const project = await getOwnedProject(output.project_id, userId);

  if (!project.transcript?.trim()) {
    throw new Error("Transcript, notes, or summary is required before regenerating this output.");
  }

  const [generated] = await generatePlatformContent({
    projectTitle: project.title,
    sourceType: project.source_type,
    sourceUrl: project.source_url,
    transcript: project.transcript,
    platforms: [output.platform],
    settings: toGenerationSettings(await getUserGenerationSettings()),
  });

  if (!generated?.content.trim()) {
    throw new Error("Regeneration returned empty content.");
  }

  await saveOutputVersion(output);
  return updateOutputContent(output, generated.content);
}

export async function deleteGeneratedOutput(outputId: string) {
  const userId = await requireUserId();
  const supabase = getSupabaseAdminClient();

  const { data: output, error: findError } = await supabase
    .from("generated_outputs")
    .select("project_id")
    .eq("id", outputId)
    .eq("user_id", userId)
    .maybeSingle();

  if (findError) {
    throw new Error(findError.message);
  }

  if (!output) {
    throw new Error("Generated output not found.");
  }

  const { error } = await supabase
    .from("generated_outputs")
    .delete()
    .eq("id", outputId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  revalidatePath(`/dashboard/projects/${output.project_id}`);
}

export async function getUserOutputCountsByProject(projectIds: string[]) {
  const userId = await requireUserId();
  const uniqueProjectIds = Array.from(new Set(projectIds.filter(Boolean)));

  if (!uniqueProjectIds.length) {
    return {} as Record<string, number>;
  }

  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("generated_outputs")
    .select("project_id")
    .eq("user_id", userId)
    .in("project_id", uniqueProjectIds);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).reduce<Record<string, number>>((counts, output) => {
    counts[output.project_id] = (counts[output.project_id] ?? 0) + 1;
    return counts;
  }, {});
}

export async function getUserGeneratedOutputsCount() {
  const userId = await requireUserId();
  const supabase = getSupabaseAdminClient();

  const { count, error } = await supabase
    .from("generated_outputs")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }

  return count ?? 0;
}

export async function getOutputVersions(outputId: string): Promise<OutputVersion[]> {
  const userId = await requireUserId();
  await getOwnedOutput(outputId, userId);

  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("output_versions")
    .select("*")
    .eq("output_id", outputId)
    .eq("user_id", userId)
    .order("version_number", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function restoreOutputVersion(versionId: string): Promise<GeneratedOutput> {
  const userId = await requireUserId();
  const supabase = getSupabaseAdminClient();
  const { data: version, error } = await supabase
    .from("output_versions")
    .select("*")
    .eq("id", versionId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!version) {
    throw new Error("Output version not found.");
  }

  const output = await getOwnedOutput(version.output_id, userId);

  if (output.content !== version.content) {
    await saveOutputVersion(output);
  }

  return updateOutputContent(output, version.content);
}

export const getUserOutputCount = getUserGeneratedOutputsCount;
