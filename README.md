# Quiz UI (Desktop) — “Test Your Knowledge”

This project recreates the **exact UI/flow shown in your screenshots**: the “Test Your Knowledge” quiz screens (Q1–Q4), progress indicator, navigation arrows, submit, and final score screen.

It is built to align with your assignment requirements:
- **Pixel-perfect desktop UI** (focus on layout/spacing/typography)
- **Interactive** with smooth transitions & hover states
- **Accessible** (keyboard navigation + focus-visible ring + ARIA roles)
- **Tech stack**: React + TypeScript + Tailwind CSS (with bonus Next.js + Framer Motion)

## Tech Stack
- Next.js (App Router) + React 18 + TypeScript
- Tailwind CSS
- Framer Motion (transitions)

## Run Locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy (Vercel)
- Push to a GitHub repo
- Import the repo in Vercel
- Build command: `npm run build`
- Output: Next.js default

## Key Features Implemented
- Progress bar that updates per question
- Large selectable option buttons with hover/pressed states
- “Submit” is disabled until all questions are answered
- Result screen with score percentage and “Start Again”
- Keyboard support inside options list:
  - Arrow keys to move selection
  - Clear focus ring for accessibility

## Notes / Assumptions
- Desktop-first layout (fixed container width similar to your screenshots).
- Questions/answers are demo content (you can replace in `components/QuizApp.tsx`).
