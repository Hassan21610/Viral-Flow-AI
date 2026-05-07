create extension if not exists "pgcrypto";

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  title text not null,
  source_type text not null check (source_type in ('youtube', 'upload', 'manual')),
  source_url text,
  source_file_url text,
  transcript text,
  status text not null default 'draft' check (status in ('draft', 'processing', 'completed', 'failed')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists generated_outputs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  user_id text not null,
  platform text not null check (platform in ('linkedin', 'twitter', 'tiktok', 'newsletter', 'blog')),
  content text not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists output_versions (
  id uuid primary key default gen_random_uuid(),
  output_id uuid not null references generated_outputs(id) on delete cascade,
  project_id uuid not null references projects(id) on delete cascade,
  user_id text not null,
  platform text not null check (platform in ('linkedin', 'twitter', 'tiktok', 'newsletter', 'blog')),
  content text not null,
  version_number integer not null,
  created_at timestamp with time zone default now()
);

create table if not exists user_generation_settings (
  id uuid primary key default gen_random_uuid(),
  user_id text not null unique,
  brand_voice text default 'Clear, practical, and professional',
  audience text default 'Creators, founders, marketers, and builders',
  tone text default 'professional' check (tone in ('professional', 'casual', 'bold', 'friendly', 'technical', 'storytelling')),
  content_goal text default 'educate' check (content_goal in ('educate', 'sell', 'inspire', 'explain', 'announce', 'summarize')),
  output_length text default 'medium' check (output_length in ('short', 'medium', 'long')),
  cta_style text default 'question' check (cta_style in ('question', 'soft', 'direct', 'none')),
  emoji_preference text default 'minimal' check (emoji_preference in ('none', 'minimal', 'balanced')),
  hashtag_preference text default 'balanced' check (hashtag_preference in ('none', 'minimal', 'balanced')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists projects_user_id_idx on projects(user_id);
create index if not exists generated_outputs_project_id_idx on generated_outputs(project_id);
create index if not exists generated_outputs_user_id_idx on generated_outputs(user_id);
create index if not exists output_versions_output_id_idx on output_versions(output_id);
create index if not exists output_versions_project_id_idx on output_versions(project_id);
create index if not exists output_versions_user_id_idx on output_versions(user_id);
create index if not exists user_generation_settings_user_id_idx on user_generation_settings(user_id);

alter table projects enable row level security;
alter table generated_outputs enable row level security;
alter table output_versions enable row level security;
alter table user_generation_settings enable row level security;

comment on table projects is
  'RLS is enabled for defense in depth. This app uses Clerk for authentication, and server-side Supabase service-role calls must always scope access by Clerk user_id.';

comment on table generated_outputs is
  'RLS is enabled for defense in depth. This app uses Clerk for authentication, and server-side Supabase service-role calls must always scope access by Clerk user_id and verified project ownership.';

comment on table output_versions is
  'Stores previous generated output versions. Clerk user ownership is enforced server-side through user_id checks.';

comment on table user_generation_settings is
  'Stores per-user generation preferences. Clerk user ownership is enforced server-side through user_id checks.';
