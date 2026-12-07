# Bill Loot

**Bill Loot** is a gamified, local-first grocery and daily expense tracker built for fast mobile use. Snap a photo of any grocery receipt for instant AI item extraction, track fixed-price daily essentials with interactive checklists, and search your entire purchase history—all while keeping your financial data 100% on your device.

## Key Features

- **AI Laser Bill Scanner:** Upload or photograph a grocery bill to automatically extract item names and prices into an editable review modal, powered by the Google Gemini API through a secure serverless proxy (`/api/scan`).
- **Loot Log (Random Buys):** Quickly log irregular grocery trips and everyday purchases manually or via receipt scan, organized by month.
- **Daily Quests (Monthly Essentials):** Track recurring fixed-price items (such as milk or newspapers) using an interactive monthly checkbox grid—unchecked days are automatically excluded from your total.
- **All-Time On-Device Search:** Instantly search past purchases across every month and year by item name, date, or price, with one-tap month jumping and all-time spend totals.
- **Hero Stats & Local Vault:** View monthly grand totals, Random vs. Monthly spending splits, unlockable achievement badges, and export or back up your records anytime as **JSON** or **CSV**.
- **Interactive Arcade UX:** Features XP progression, player ranks, daily streak tracking, synthesized Web Audio API sound effects, and particle animations.
- **Privacy by Design:** Zero accounts, zero cloud databases—all expense data is stored exclusively in the browser's `localStorage`.

## Tech Stack

- **Frontend:** Single-file HTML5, CSS3, Vanilla JavaScript, Web Audio API, `localStorage`
- **Backend Proxy:** Vercel Serverless Function (`api/scan.js`)
- **AI Extraction:** Google Gemini API (`gemini-2.5-flash`)

## Project Structure

```text
bill-loot/
├── index.html          # Complete frontend application
├── 1000157893.png      # Bill Loot mascot logo
└── api/
    └── scan.js         # Serverless proxy for secure Gemini API receipt scanning
