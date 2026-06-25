# Chronicles of Aethoria — RPG IA Project

Single-player text RPG with AI-powered Dungeon Master. Built with Tauri, React 19, TypeScript, and Groq API (Llama 3.3).

## Overview

"Chronicles of Aethoria" is a desktop RPG where an AI Dungeon Master dynamically narrates your adventure. Create a character, explore a fantasy world, engage in combat, and build your legacy — all through text-based interaction with AI-driven storytelling.

## Features

- **AI-Powered Dungeon Master** — Powered by Groq API (Llama 3.3-70B-Versatile), narrates and responds dynamically to player actions
- **Character Creation** — 9 races, 12+ classes, 11 Oni rituals, or create custom characters via free-text input (AI parses stats)
- **Combat System** — d20-based turn-based combat with 10 stats and dynamic DC scaling
- **Guild System** — Join and progress through Adventurers, Merchants, or Miners guilds
- **Companion System** — Recruit companions with their own stats
- **Magic System** — Multiple magic schools and grimoires
- **Visual Scenarios** — 35+ dynamically changing visual environments
- **Desktop App** — Native executable via Tauri 2.11

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript 6, Vite 8 |
| Desktop | Tauri 2.11 (Rust) |
| AI | Groq API (Llama 3.3-70B-Versatile) |
| Testing | Playwright E2E |

## Getting Started

```bash
# Install dependencies
npm install

# Run in development mode (browser)
npm run dev

# Run as desktop app
npm run tauri dev
```

## Environment Variables

Create a `.env.local` file:

```
VITE_GROQ_API_KEY=your_groq_api_key_here
```

## Build

```bash
npm run tauri build
```

## Project Structure

```
src/
├── api/          # API integration (Groq)
├── components/   # React components
│   ├── screens/  # Screen-level components
│   └── ui/       # Reusable UI components
├── data/         # Game data (races, classes, etc.)
├── hooks/        # React hooks
├── mechanics/    # Game mechanics (combat, etc.)
└── types/        # TypeScript type definitions
```
