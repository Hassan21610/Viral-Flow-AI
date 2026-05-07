# Deployment Guide

This guide covers deploying ViralFlow AI to Vercel with Clerk authentication, Supabase storage, and optional OpenAI generation.

## 1. Vercel Deployment Steps

1. Push the project to GitHub.
2. Open Vercel and choose **Add New Project**.
3. Import the ViralFlow AI GitHub repository.
4. Keep the default framework preset as **Next.js**.
5. Add all required environment variables.
6. Deploy from the main branch.
7. Test authentication, project creation, project editing, and export flows in production.

## 2. Required Environment Variables

Add these in Vercel Project Settings > Environment Variables:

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
VIRALFLOW_AI_DEMO_MODE=false
```

Clerk and Supabase variables are required for the production MVP. `OPENAI_API_KEY` is optional because the app includes fallback generation.

## 3. Clerk Production Setup

1. Open the Clerk dashboard.
2. Switch to production keys.
3. Add your production domain.
4. Add these production redirect URLs:
   - `https://your-domain.com/sign-in`
   - `https://your-domain.com/sign-up`
   - `https://your-domain.com/dashboard`
5. Copy the production publishable key and secret key into Vercel.

## 4. Supabase Production Setup

1. Open your Supabase project.
2. Copy the project URL into `NEXT_PUBLIC_SUPABASE_URL`.
3. Copy the anon/public key into `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Copy the service role key into `SUPABASE_SERVICE_ROLE_KEY`.
5. Never expose the service role key in client-side code.

## 5. Run Database Schema

Run the SQL in [`supabase/schema.sql`](./supabase/schema.sql) inside the Supabase SQL Editor.

The schema creates:

- `projects`
- `generated_outputs`
- `output_versions`
- `user_generation_settings`

RLS is enabled for defense in depth. The app uses Clerk authentication and server-side ownership checks through Clerk `user_id`.

## 6. Build Command

Vercel should use the default build command:

```bash
npm run build
```

Local validation before deploying:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 7. Vercel Checklist

- Add all environment variables in Vercel.
- Set Clerk production keys.
- Add production domain in Clerk dashboard.
- Add production redirect URLs:
  - `https://your-domain.com/sign-in`
  - `https://your-domain.com/sign-up`
  - `https://your-domain.com/dashboard`
- Add Supabase URL and keys.
- Run Supabase schema SQL.
- Deploy from GitHub.
- Test sign-in.
- Test project creation.
- Test project editor.
- Test export.

## 8. Testing Production App

After deployment:

1. Open the production URL.
2. Sign up or sign in.
3. Visit `/dashboard`.
4. Create a project from notes or transcript text.
5. Select LinkedIn and TikTok outputs.
6. Generate content and confirm redirect to the project editor.
7. Edit and save an output.
8. Regenerate one output.
9. Open version history and restore a version.
10. Export the full project as `.txt` and `.md`.
11. Log out and confirm dashboard routes redirect to `/sign-in`.
