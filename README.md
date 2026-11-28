# The Daily Signal — AI-Powered Daily Intelligence Briefing

The Daily Signal is a personal daily intelligence briefing that collects, deduplicates, and synthesizes key developments across global markets, technology, and your investment portfolio into a concise web report and companion morning email.

---

## 🛠️ Architecture Overview

- **Frontend & App Framework:** Next.js 16 (Turbopack, App Router) + TypeScript + Tailwind CSS v4
- **Report Generation:** RSS ingestion from credible tech & finance outlets (`rss-parser`), deterministic deduplication & normalization, with synthesis engine (ready for Google Gemini 1.5/2.0 API or built-in deterministic synthesizer)
- **Email Service:** Compact, high-signal HTML morning briefings powered by `nodemailer` via Gmail SMTP
- **Persistence:** Local JSON persistence in `data/reports.json`, `data/portfolio.json`, ready for Supabase PostgreSQL migration upon deployment
- **Target Operating Cost:** ₹0 / month (leveraging free tiers)

---

## 🚀 Local Development Setup

### 1. Prerequisites
- Node.js 18+ (tested on Node v24.18.0)
- npm 9+

### 2. Environment Configuration
Copy the `.env.example` file to `.env.local`:

```bash
cp .env.example .env.local
```

Key environment variables:
- `GEMINI_API_KEY`: *(Optional)* Your Google Gemini API key. If omitted, the engine uses the built-in deterministic synthesis engine with real RSS news and market data.
- `SMTP_USER`: *(Optional for mailing)* Your Gmail address (e.g. `yourname@gmail.com`).
- `SMTP_PASS`: *(Optional for mailing)* Google 16-character App Password (generated from Google Account > Security > 2-Step Verification > App Passwords).
- `EMAIL_TO`: Recipient email address for the daily digest.
- `NEXT_PUBLIC_APP_URL`: Defaults to `http://localhost:3000`.

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view:
- **Today's Report:** Executive Brief, US Market Pulse, Indian Market Brief, Gold/Silver, AI & Technology digest, Watchlist Catalysts, and Things to Watch Today.
- **Generate Report Now:** Generates a real-time report by fetching live RSS news and synthesizing indicators.
- **Generate & Mail:** Generates the report and immediately dispatches the morning briefing email to your inbox.
- **Archive:** Historical list of generated reports with permalinks.
- **Portfolio:** Add and monitor your investment holdings with thesis notes.
- **Settings:** Configure delivery times, email addresses, and API keys.

---

## 🧪 Testing the APIs Locally

### Generate a Report via Curl / Terminal:
```bash
curl -X POST "http://localhost:3000/api/generate"
```

### Generate a Report and Send Email:
```bash
curl -X POST "http://localhost:3000/api/generate?sendEmail=true"
```

### Fetch Stored Reports:
```bash
curl "http://localhost:3000/api/reports"
```

---

## 🚢 Next Steps: Vercel Deployment & Supabase

1. Connect this repository to GitHub.
2. Link to Vercel (Hobby plan).
3. Set environment variables on the Vercel dashboard.
4. Add Vercel Cron trigger at `02:00 UTC` (07:30 IST) to hit `/api/generate?sendEmail=true`.
5. *(Optional)* Swap local JSON storage with Supabase PostgreSQL client when multi-session persistence is required.
