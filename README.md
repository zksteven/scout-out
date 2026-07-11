# Scout Out

Your personal events scout, delivered weekly. Get Out.

Scout Out is a personalized weekly event curation service. Users sign up, tell us their interests and who they want to do things with, and every week they get a short, curated email with handpicked local events.

## Tech Stack

- **Framework**: Next.js 14+ (App Router) with TypeScript
- **Styling**: Tailwind CSS (mobile-first responsive)
- **Database & Auth**: Supabase (Postgres + Auth)
- **Payments**: Stripe (monthly $5, annual $50)
- **Email**: Mailgun (transactional delivery with open/click tracking)
- **Scraping**: FireCrawl (event scraping)
- **AI**: Anthropic Claude API (event curation)

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase project (create at [supabase.com](https://supabase.com))
- Stripe account
- Mailgun account
- Anthropic API key

### Setup

1. Clone the repo and install dependencies:

```bash
git clone <repo-url>
cd scout-out
npm install
```

2. Copy the environment variables and fill them in:

```bash
cp .env.local.example .env.local
```

3. Run the Supabase migration:

Apply `supabase/migrations/001_initial_schema.sql` to your Supabase project via the SQL editor or Supabase CLI.

4. Configure Stripe:

- Create two products/prices: Monthly ($5) and Annual ($50)
- Set the price IDs in `.env.local`
- Set up a webhook endpoint pointing to `/api/stripe/webhook`

5. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── layout.tsx               # Root layout
│   ├── onboard/page.tsx         # Onboarding flow
│   ├── dashboard/page.tsx       # User dashboard
│   ├── settings/page.tsx        # User settings
│   ├── auth/
│   │   ├── login/page.tsx       # Login (magic link)
│   │   ├── signup/page.tsx      # Redirects to onboard
│   │   ├── callback/route.ts    # Auth callback
│   │   └── confirm/route.ts     # Email confirmation
│   └── api/
│       ├── onboard/route.ts
│       ├── preferences/route.ts
│       ├── emails/route.ts
│       ├── stripe/
│       ├── curation/
│       ├── scrape/
│       ├── email/
│       └── webhooks/
├── components/
│   ├── landing/
│   ├── onboard/
│   └── settings/
└── lib/
    ├── supabase/
    ├── stripe/
    ├── mailgun/
    ├── firecrawl/
    ├── curation/
    └── constants/
```

## Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run start        # Start production server
npm run test:e2e     # Run Playwright e2e tests
```

## E2E Testing

Playwright tests capture screenshots at mobile and desktop viewports:

```bash
npx playwright install chromium
npm run test:e2e
```

Screenshots are saved to `e2e/screenshots/`.
