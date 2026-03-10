# Skills of Kids

A modern web application built for parents to help their children develop fundamental life skills, track chores, and earn rewards through a gamified point system.

## Stack Overview

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database & Auth**: Supabase (@supabase/ssr)
- **Deployment**: Vercel (recommended)

## Project Structure

This project uses Next.js Route Groups (`(folderName)`) to split up different sections logically without affecting the URL paths:

- `src/app/(public)`: Landing page, legal pages, and open routes.
- `src/app/(onboarding)`: First-time user setup flows.
- `src/app/(auth)`: Login, signup, and password recovery.
- `src/app/(admin)`: Protected dashboard for parents/admins.

## Database Schema (Supabase)

The core data entities include:

- **profiles**: Extended user information (role: admin, parent, child).
- **skills**: A catalog of tasks or behaviors to learn (e.g., 'Make bed', 'Math homework').
- **user_skills**: Tracks a child's progress on assigned skills to earn points.
- **rewards**: Redeemable items that cost points.

See `schema.sql` for the latest table definitions and RLS policies.

## Environment Variables

Copy `.env.example` to `.env.local` and add your Supabase credentials.

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## Getting Started

1. Set up the database by running `schema.sql` in your Supabase SQL Editor.
2. Install dependencies: `npm install`
3. Run the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
