# LoveLearn English

Offline, mobile-first English speaking learning game for beginners. Built with Vite + React + TypeScript, fully local content, and localStorage persistence.

## Features
- 5 stages × 10 levels with multiple exercise types
- Daily tasks generated offline with a seeded PRNG
- Offline translation with phrase dictionary + word-by-word fallback
- SpeechSynthesis audio + local audio fallback structure
- Progress charts, streaks, XP, and badges
- Export/Import JSON backup

## Setup
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Tests
```bash
npm run test
```

## GitHub Pages Deploy
- This project uses `HashRouter` and Vite `base: './'`.
- Build:
```bash
npm run build
```
- Deploy the `dist/` folder to GitHub Pages.

## Adding Content
All content lives in `src/data/`:
- `src/data/sentences.ts` – 300+ sentences
- `src/data/vocab.ts` – 500+ vocabulary words/phrases
- `src/data/stages.ts` – stages and level exercise templates
- `src/data/loveMessages.ts` – 100+ love messages
- `src/data/dictionaries.ts` – offline translation dictionaries

## Adding Audio
SpeechSynthesis is used by default. Optional local audio can be added to:
```
public/audio/
```
Use the helper `getFallbackAudioSrc(id)` from `src/lib/audio.ts` to map ids to files (e.g., `public/audio/hello.mp3`).

## Backup Format
Export creates a JSON file containing:
- `version`
- `settings`
- `progress` (levels, sessions, streaks, badges, translation overrides)

Import validates and migrates safely before restoring.
