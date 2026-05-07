# ViralFlow AI

ViralFlow AI is an AI-ready SaaS MVP that helps creators repurpose one video, podcast, transcript, or set of notes into platform-ready content for LinkedIn, X/Twitter, TikTok/Reels, newsletters, and blog posts.

The app supports OpenAI generation when API billing and quota are available. It also includes a free local demo generator, so the product can still be tested and presented without paid AI usage.

Live Demo: https://viralflow-ai-seven.vercel.app  
GitHub: https://github.com/Hassan21610/Viral-Flow-AI

## Features

- Clerk authentication with protected dashboard routes
- Supabase-backed project storage
- AI generation with free local fallback/demo generation
- Platform-specific outputs for LinkedIn, X/Twitter, TikTok/Reels, newsletters, and blogs
- Brand voice and generation settings
- Project creation from transcripts, notes, or source URLs
- Project detail workspace and output editor
- Save, copy, delete, and export generated outputs
- Single-output regeneration
- Output version history and restore flow
- Project rename and delete
- Export full projects or individual outputs as `.txt` and `.md`
- Responsive dark SaaS dashboard UI

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Clerk
- Supabase
- OpenAI SDK
- Vercel

## Screenshots

### Landing Page
![Landing Page](./public/screenshots/landing.png)

### Dashboard
![Dashboard](./public/screenshots/dashboard.png)

### Create Content
![Create Content](./public/screenshots/create.png)

### Project Editor
![Project Editor](./public/screenshots/editor.png)

### Settings
![Settings](./public/screenshots/settings.png)

## How It Works

1. User signs in with Clerk.
2. User creates a repurposing project.
3. User adds a transcript, notes, summary, or source URL.
4. User selects the target content platforms.
5. ViralFlow AI generates drafts through OpenAI or the free local fallback generator.
6. User edits, saves, regenerates, versions, copies, and exports the outputs.

## Environment Variables

Create a `.env.local` file with:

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

Clerk variables are required for authentication. Supabase variables are required for database functionality. `OPENAI_API_KEY` is optional because the free fallback generator works without paid AI usage.

## Database Setup

Run the SQL inside [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor.

Tables used:

- `projects`
- `generated_outputs`
- `output_versions`
- `user_generation_settings`

The app uses Clerk for authentication and scopes server-side Supabase queries by Clerk `user_id`.

## Local Setup

```bash
npm install
npm run dev
```

Validation commands:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Current Limitations

- YouTube transcript extraction is not implemented yet.
- File/audio transcription is not implemented yet.
- Scheduling to social platforms is not implemented yet.
- Payments/subscriptions are not implemented yet.
- Real AI generation requires OpenAI API billing/quota.
- Free fallback generation is template-based.

## Future Improvements

- YouTube transcript extraction
- File/audio transcription
- Buffer scheduling
- Team workspaces
- Analytics
- Stripe subscriptions
- More AI provider options

## Author

Built by Hassan as a full-stack SaaS portfolio project.
