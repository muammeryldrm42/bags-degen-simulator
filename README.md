# 🦅 Bags Degen Simulator

> Mock Trading & AI Alpha Scanner for the Bags.fm Ecosystem

## Stack
- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS** (dark cyberpunk theme)
- **Framer Motion** (spring animations)
- **Lucide React** (icons)

## Features
- 💰 Paper Wallet (starts at 10 SOL, updates on every trade)
- ⚡ AI Alpha Scanner (20 snarky verdicts, animated progress bar)
- 📊 Token Market Table (6 fake tokens, BUY/SELL with flash feedback)
- 📡 Live Activity Feed (auto-generates new entries every 2.2s)
- 🏆 Degen Legends Leaderboard (top 5)
- 🔔 Trade Toast notifications

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

```bash
npx vercel --prod
```

No env vars required. Everything is client-side with hard-coded mock data.

## File Structure

```
├── app/
│   ├── page.tsx        ← Main page (all components inline)
│   ├── layout.tsx      ← Root layout + Space Mono font
│   └── globals.css     ← Tailwind + custom utilities
└── lib/
    └── constants.ts    ← All types + mock data
```
