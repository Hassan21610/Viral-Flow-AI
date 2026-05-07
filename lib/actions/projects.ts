"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { generatePlatformContent } from "@/lib/ai/generate-content";
import { toGenerationSettings } from "@/lib/ai/settings";
import { getUserGenerationSettings } from "@/lib/actions/settings";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type { Platform, Project, ProjectStatus, SourceType } from "@/lib/supabase/types";

export type CreateProjectInput = {
  title: string;
  source_type: SourceType;
  source_url?: string;
  source_file_url?: string;
  transcript?: string;
  status?: ProjectStatus;
};

export type UpdateProjectInput = Partial<Omit<CreateProjectInput, "status">> & {
  status?: ProjectStatus;
};

export type CreateProjectWithOutputsInput = CreateProjectInput & {
  platforms: Platform[];
};

async function requireUserId() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  return userId;
}

function cleanOptional(value?: string) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function validateCreateInput(input: CreateProjectInput) {
  if (!input.title.trim()) {
    throw new Error("Project title is required.");
  }

  const hasSource = Boolean(cleanOptional(input.source_url) || cleanOptional(input.source_file_url) || cleanOptional(input.transcript));

  if (!hasSource) {
    throw new Error("Add a source URL, upload placeholder, or transcript before creating a project.");
  }
}

export async function createProject(input: CreateProjectInput): Promise<Project> {
  const userId = await requireUserId();
  validateCreateInput(input);

  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("projects")
    .insert({
      user_id: userId,
      title: input.title.trim(),
      source_type: input.source_type,
      source_url: cleanOptional(input.source_url),
      source_file_url: cleanOptional(input.source_file_url),
      transcript: cleanOptional(input.transcript),
      status: input.status ?? "draft",
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  return data;
}

export async function getUserProjects(): Promise<Project[]> {
  const userId = await requireUserId();
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function getProjectById(projectId: string): Promise<Project | null> {
  const userId = await requireUserId();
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

  return data;
}

export async function updateProject(projectId: string, input: UpdateProjectInput): Promise<Project> {
  const userId = await requireUserId();
  const supabase = getSupabaseAdminClient();
  const nextTitle = "title" in input ? input.title?.trim() : undefined;

  if ("title" in input && !nextTitle) {
    throw new Error("Project title is required.");
  }

  const { data, error } = await supabase
    .from("projects")
    .update({
      ...("title" in input ? { title: nextTitle } : {}),
      ...("source_type" in input ? { source_type: input.source_type } : {}),
      ...("source_url" in input ? { source_url: cleanOptional(input.source_url) } : {}),
      ...("source_file_url" in input ? { source_file_url: cleanOptional(input.source_file_url) } : {}),
      ...("transcript" in input ? { transcript: cleanOptional(input.transcript) } : {}),
      ...("status" in input ? { status: input.status } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("id", projectId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  revalidatePath(`/dashboard/projects/${projectId}`);
  return data;
}

export async function deleteProject(projectId: string) {
  const userId = await requireUserId();
  const supabase = getSupabaseAdminClient();

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
  revalidatePath(`/dashboard/projects/${projectId}`);
}

export async function createProjectWithMockOutputs(input: CreateProjectWithOutputsInput) {
  return createProjectWithGeneratedOutputs(input);
}

export async function createProjectWithGeneratedOutputs(input: CreateProjectWithOutputsInput) {
  if (!input.platforms.length) {
    throw new Error("Select at least one platform.");
  }

  if (!cleanOptional(input.transcript)) {
    throw new Error("Transcript, notes, or summary is required before AI generation.");
  }

  const project = await createProject({
    ...input,
    status: "processing",
  });

  const userId = await requireUserId();
  const supabase = getSupabaseAdminClient();

  try {
    const outputs = await generatePlatformContent({
      projectTitle: project.title,
      sourceType: project.source_type,
      sourceUrl: project.source_url,
      transcript: project.transcript ?? "",
      platforms: input.platforms,
      settings: toGenerationSettings(await getUserGenerationSettings()),
    });

    const { error } = await supabase.from("generated_outputs").insert(
      outputs.map((output) => ({
        project_id: project.id,
        user_id: userId,
        platform: output.platform,
        content: output.content,
      })),
    );

    if (error) {
      throw new Error(error.message);
    }

    const { data: completedProject, error: updateError } = await supabase
      .from("projects")
      .update({
        status: "completed",
        updated_at: new Date().toISOString(),
      })
      .eq("id", project.id)
      .eq("user_id", userId)
      .select()
      .single();

    if (updateError) {
      throw new Error(updateError.message);
    }

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/projects");
    revalidatePath(`/dashboard/projects/${project.id}`);
    return completedProject;
  } catch (error) {
    await supabase
      .from("projects")
      .update({
        status: "failed",
        updated_at: new Date().toISOString(),
      })
      .eq("id", project.id)
      .eq("user_id", userId);

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/projects");
    revalidatePath(`/dashboard/projects/${project.id}`);

    throw error;
  }
}
