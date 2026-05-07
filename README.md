<div align="center">

# ViralFlow AI

### AI-ready content repurposing SaaS for creators, founders, and marketers.

ViralFlow AI helps users turn one video, podcast, transcript, or set of notes into platform-ready drafts for LinkedIn, X/Twitter, TikTok/Reels, newsletters, and blog posts.

[Live Demo](https://viralflow-ai-seven.vercel.app) · [Repository](https://github.com/Hassan21610/Viral-Flow-AI)

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-black?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=for-the-badge)
![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

</div>

## Overview

ViralFlow AI is a full-stack SaaS MVP designed as a polished portfolio project. It provides an authenticated creator dashboard where users can create repurposing projects, generate platform-specific content drafts, edit and version outputs, manage brand voice preferences, and export finished content.

OpenAI generation is supported when API billing and quota are available. If OpenAI is missing or quota fails, the app uses a free local demo generator so the product remains testable and presentation-ready.

This project does not yet extract YouTube transcripts or transcribe uploaded files. Users currently paste transcripts, notes, summaries, or source URLs.

## Live Links

| Resource | Link |
| --- | --- |
| Live app | https://viralflow-ai-seven.vercel.app |
| GitHub repo | https://github.com/Hassan21610/Viral-Flow-AI |
| Deployment guide | [DEPLOYMENT.md](./DEPLOYMENT.md) |
| Portfolio summary | [PORTFOLIO_SUMMARY.md](./PORTFOLIO_SUMMARY.md) |

## Core Features

| Area | What it does |
| --- | --- |
| Authentication | Clerk sign up, sign in, protected dashboard routes, and user profile controls |
| Dashboard | Creator operating system with project stats, recent projects, and quick actions |
| Project creation | Create projects from transcript text, notes, summaries, or source URLs |
| AI generation | OpenAI-ready generation with free local fallback/demo mode |
| Platform outputs | Generate drafts for LinkedIn, X/Twitter, TikTok/Reels, newsletters, and blogs |
| Brand voice | Save tone, audience, length, CTA, emoji, and hashtag preferences |
| Editor | Edit, save, copy, delete, regenerate, and export generated outputs |
| Version history | Store previous versions and restore older output drafts |
| Project management | Rename projects, update status, and delete projects |
| Export | Copy all outputs or download full projects and individual outputs as `.txt` or `.md` |
| Responsive UI | Premium dark SaaS interface optimized for mobile, tablet, and desktop |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Authentication | Clerk |
| Database | Supabase Postgres |
| AI | OpenAI SDK with local fallback generator |
| Deployment | Vercel |

## Product Flow

1. User signs up or signs in with Clerk.
2. User opens the protected dashboard.
3. User creates a new content project.
4. User adds transcript text, notes, a summary, or a source URL.
5. User selects target platforms.
6. ViralFlow AI generates drafts through OpenAI or the local fallback generator.
7. User edits, saves, regenerates, copies, versions, and exports content.

## Screenshots

Screenshots are intentionally prepared as repo placeholders so the README can be updated after capturing the live app.

Save final screenshots here:

| View | File |
| --- | --- |
| Landing page hero | `public/screenshots/landing.png` |
| Dashboard overview | `public/screenshots/dashboard.png` |
| Create content page | `public/screenshots/create.png` |
| Project editor | `public/screenshots/editor.png` |
| Brand voice settings | `public/screenshots/settings.png` |

## Database

Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor.

The MVP uses these tables:

- `projects`
- `generated_outputs`
- `output_versions`
- `user_generation_settings`

The app uses Clerk for authentication and scopes server-side Supabase queries by Clerk `user_id`.

## Environment Variables

Create `.env.local`:

```env
# Clerk authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Supabase database
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Optional OpenAI generation
# If missing or quota fails, the app uses free local fallback generation.
OPENAI_API_KEY=

# Optional demo mode override
# Set true to force local fallback generation even when OPENAI_API_KEY exists.
VIRALFLOW_AI_DEMO_MODE=false
```

Clerk and Supabase variables are required for the full SaaS flow. `OPENAI_API_KEY` is optional because fallback generation works without paid AI usage.

## Local Development

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Current Limitations

- YouTube transcript extraction is not implemented yet.
- File/audio transcription is not implemented yet.
- Scheduling to social platforms is not implemented yet.
- Payments and subscriptions are not implemented yet.
- Real AI generation requires OpenAI API billing/quota.
- Free fallback generation is deterministic and template-based.

## Future Improvements

- YouTube transcript extraction
- File/audio transcription
- Buffer scheduling
- Team workspaces
- Analytics dashboard
- Stripe subscriptions
- Additional AI provider options

## Author

Built by Hassan as a full-stack SaaS portfolio project.
