# digest.ai

A lightweight, self-hosted digest of AI product design trends — curated from Reddit, Hacker News, and Product Hunt. Built with Next.js, Tailwind CSS, and Supabase.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Database | Supabase (free tier) |
| Hosting | Cloudflare Pages |
| Language | TypeScript |

---

## Phase 1 Sources
- Reddit (r/UXDesign, r/artificial, r/MachineLearning, r/ProductDesign — editable)
- Hacker News
- Product Hunt

## Phase 2 Sources (coming)
- X / Twitter (curated account list)
- Are.na
- YouTube

---

## Local Setup

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/ai-design-digest.git
cd ai-design-digest
pnpm install
```

> Don't have pnpm? Install it: `npm install -g pnpm`

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in your keys:

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → your project → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Same page |
| `SUPABASE_SERVICE_ROLE_KEY` | Same page (keep this secret) |
| `REDDIT_CLIENT_ID` | https://www.reddit.com/prefs/apps |
| `REDDIT_CLIENT_SECRET` | Same page |
| `PRODUCT_HUNT_ACCESS_TOKEN` | https://www.producthunt.com/v2/oauth/applications |
| `CRON_SECRET` | Any random string you choose |

### 3. Set up Supabase

In your Supabase project, run this SQL in the SQL editor:

```sql
-- Settings table (one row per user)
create table settings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users,
  post_count integer default 7,
  frequency text default 'daily',
  weekday text default 'Mon',
  delivery_time text default '09:00',
  sources jsonb default '{"reddit":true,"hackernews":true,"producthunt":true,"twitter":false,"arena":false,"youtube":false}',
  subreddits text[] default array['r/UXDesign','r/artificial','r/MachineLearning','r/ProductDesign'],
  keywords text[] default array['AI design','generative UI','design workflow','Figma AI'],
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Digests table (stores each fetched batch)
create table digests (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users,
  posts jsonb not null,
  created_at timestamptz default now()
);
```

### 4. Run locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploying to Cloudflare Pages

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/ai-design-digest.git
git push -u origin main
```

### 2. Connect to Cloudflare Pages

1. Go to [Cloudflare Pages](https://pages.cloudflare.com)
2. Click **Create a project** → **Connect to Git**
3. Select your repository
4. Set build settings:
   - **Framework preset**: Next.js
   - **Build command**: `pnpm build`
   - **Build output directory**: `.next`
5. Add all your environment variables from `.env.local`
6. Click **Save and Deploy**

### 3. Connect your domain

In Cloudflare Pages → your project → **Custom Domains** → add your domain.

---

## Project Structure

```
ai-design-digest/
├── app/                    # Next.js pages and API routes
│   ├── page.tsx            # Main app (feed + settings)
│   ├── layout.tsx          # Root layout
│   └── api/
│       ├── digest/         # Manual fetch trigger
│       └── cron/           # Scheduled digest runner
├── components/
│   ├── feed/               # Sidebar, Topbar, DigestFeed, DigestItem, SourceBadge
│   └── settings/           # SettingsForm, KeywordEditor, AccountEditor
├── lib/
│   ├── fetchers/           # One file per source (reddit, hackernews, producthunt...)
│   ├── filters/            # Keyword + engagement filtering logic
│   ├── supabase/           # Browser and server Supabase clients
│   └── utils/              # Formatting helpers
├── types/                  # Shared TypeScript types
├── config/
│   └── defaults.ts         # Default subreddits and keywords (seeded once)
└── .env.example            # Template for environment variables
```

---

## Roadmap

- [x] Phase 1 — Reddit, HN, Product Hunt + keyword filtering
- [ ] Phase 2 — X accounts, Are.na channels, YouTube
- [ ] Phase 2 — Claude API scoring layer
- [ ] Phase 3 — Team login + per-user settings

---

## Cost

| Service | Cost |
|---|---|
| Cloudflare Pages | Free |
| Supabase | Free |
| Domain (optional) | ~$12/year |
| Claude API — Phase 2 (optional) | ~$3–8/month |
