# EssentialTwenty – Modern Minimal Website (Next.js + Tailwind + Supabase)

A production-ready starter tailored for:
- Modern–minimal UI (Tailwind)
- Blog with login (Supabase Auth, magic link)
- Admin editor (draft/publish, slug, excerpt, content)
- SEO: metadata, OpenGraph, clean structure
- Clear CTA to Facebook DM

## Quick Start
1) Clone & install
```bash
npm i
cp .env.example .env.local
```
2) Create a Supabase project → set these in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```
3) In Supabase SQL editor, run `supabase/schema.sql` to create the `posts` table + policies.
4) Dev
```bash
npm run dev
```

## Admin Flow
- Visit `/admin` → enter your email → click magic link
- You will be redirected to `/admin/editor` to create/edit posts
- Fields: title, slug, excerpt, content (Markdown), status (draft/published)

## Blog Frontend
- `/blog` lists posts – (first wireframe only; you can extend to query Supabase for real data)
- `/blog/[slug]` – you'll wire this to load post by slug from Supabase (see TODO)

## TODO (next steps)
- Wire server-side fetching of published posts from Supabase (RSC)
- Build Case Studies with charts (from GA4/Meta screenshots)
- Import 5 first FB posts into real blog entries
- Replace logo in header (currently text)

---

## Deploy on Netlify

1) Push this repo to GitHub/GitLab/Bitbucket (or drag-and-drop the folder into Netlify).
2) On Netlify:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Environment variables:**
     - `NEXT_PUBLIC_SITE_URL` (e.g. your Netlify site URL)
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - (optional) `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`
3) Netlify auto-detects `netlify.toml` and uses `@netlify/plugin-nextjs` to build SSR/ISR/Images.
4) After deploy, visit `/admin` to request a magic link and start writing posts.
