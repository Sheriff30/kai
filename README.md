# Kai’s Blog

A developer’s blog, and a blank page for whoever reads it.

**Live:** https://kai-jet-phi.vercel.app

## What it does

- The articles, about, and newsletter pages from a design by Frontend Mentor, matched at three sizes, in English and Arabic, light and dark
- Articles in Markdown, with coloured code, tables and boxes; a line on top shows how far you’ve read
- Search through the full text in both languages, with the line where it was found
- Reactions, and comments with answers; no account needed
- An editor for visitors: Markdown beside the page it makes, shortcuts, saving by itself, a link to share and a file to keep
- A newsletter list you can join and leave, and an RSS feed for each language

## How it is built

- Next.js 16 (App Router): pages are Server Components, changes are server actions, and forms work before the scripts arrive
- Supabase for accounts and data, reached only from the server. The key in `.env.production` is the project's public one, made to be seen: Row Level Security is what protects the data.
- Tailwind CSS 4, Radix UI, Zod
- English and Arabic, light and dark, each language with its own addresses
- Markdown never runs HTML it is given; there is a test for that
- Who reacted, who commented and who subscribed can’t be read from outside: the tables have no way in but the functions
- The search uses Postgres’ own text search, in English and Arabic
- The design’s files are not in this repository

## Run it

```bash
pnpm install
cp .env.example .env.local   # your Supabase project's URL and publishable key
pnpm dev
```

Run `supabase/migrations` on the project, add the `kai` schema under **Settings → Data API → Exposed schemas**, and turn on **Authentication → Sign In / Up → Allow anonymous sign-ins**.

`pnpm check` runs the formatting, lint, type and test checks.
