# ViralFlow AI — AI-Ready Content Repurposing SaaS

## Short CV Bullet

Built a full-stack SaaS MVP that lets users create content repurposing projects, generate platform-specific drafts, edit and version outputs, manage brand voice settings, and export content using Next.js, TypeScript, Clerk, Supabase, and OpenAI-ready generation.

## Project Summary

ViralFlow AI is a content repurposing dashboard built for creators and marketers. It allows users to create projects from transcripts, notes, or source URLs, generate content drafts for LinkedIn, X/Twitter, TikTok/Reels, newsletters, and blogs, then edit, regenerate, version, and export the outputs. The system uses Clerk for authentication, Supabase for persistent project storage, and supports OpenAI generation with a free local fallback mode for demos.

## Problem

Creators often turn one strong video, podcast, or interview into multiple posts manually. That workflow is repetitive, inconsistent, and hard to manage across platforms.

## Solution

ViralFlow AI provides a SaaS-style workspace where users can create a source project, generate platform-specific drafts, tune brand voice settings, edit outputs, regenerate individual formats, restore previous versions, and export finished content.

## Key Features

- Authenticated dashboard with Clerk
- Supabase-backed projects and generated outputs
- OpenAI-ready generation with free fallback/demo mode
- Brand voice and generation controls
- Platform-specific drafts for LinkedIn, X/Twitter, TikTok/Reels, newsletters, and blogs
- Output editor with save, copy, delete, regenerate, and version history
- Project rename and delete flows
- Export full projects or individual drafts as `.txt` and `.md`
- Responsive dark SaaS interface

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Clerk
- Supabase
- OpenAI SDK
- Vercel

## What I Learned

- Building protected SaaS workflows with Clerk and Next.js App Router
- Designing secure server actions that scope Supabase queries by authenticated user ID
- Structuring AI generation with a paid OpenAI path and a free fallback path for demos
- Creating editor-first product UX with versioning, regeneration, and export flows
- Preparing a full-stack project for portfolio presentation and Vercel deployment

## Future Improvements

- YouTube transcript extraction
- File/audio transcription
- Buffer scheduling
- Team workspaces
- Analytics dashboards
- Stripe subscriptions
- More AI provider options
