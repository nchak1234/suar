# SUAR Project — Claude Code Context

## What is SUAR?
Portuguese job preparation app. Interview simulator + job market intelligence.

## Tech Stack
- Next.js 14 (App Router)
- Supabase (auth + database)
- React 18

## Design System (MUST match across all pages)
- Background: #08101e
- Cards: #0c1525
- Card alt: #0f172a
- Borders: #162034, #1e293b
- Text: #c8d3e0 (body), #f0f4f8 (headings), #8896a8 (muted)
- Blue accent: #2563EB / #60A5FA
- Red accent: #C41E3A / #FF4D6A
- Green: #10B981, Amber: #F59E0B, Purple: #8B5CF6
- Fonts: Instrument Sans (headings), DM Sans (body), JetBrains Mono (code/numbers)
- Serif: Instrument Serif (italic accents)
- Atmospheric background: radial gradients + noise texture
- Cards: backdrop-filter blur, subtle borders, box-shadow with rgba(0,0,0,0.3)

## Key Routes
- / → Landing page (DESIGN REFERENCE — all pages must match this)
- /simulate → Interview flight simulator
- /settings → API status dashboard
- /api/simulate → OpenAI GPT-4o proxy
- /api/health → API key health check

## Build & Deploy
npm run build
npm run dev (development)

## Language
UI is in Portuguese (European Portuguese, pt-PT)
Some interview archetypes are in English

## Important
- All files MUST be UTF-8 encoded
- Portuguese characters: ã, ç, õ, é, ê, á, í, ó, ú
