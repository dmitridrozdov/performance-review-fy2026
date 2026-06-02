# Performance Review FY2026 — Dmytro Drozdov

A sleek, dark-mode Next.js presentation for your annual performance review as Chapter Lead of Software Engineers.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** (available for extra animations)
- Custom CSS animations & scroll-triggered reveals

## Design

- Dark scheme with a `#0a0a0f` base
- **Accent colors**: Emerald green (`#6ee7b7`), sky blue (`#60a5fa`), amber (`#fbbf24`)
- **Fonts**: Syne (display/headings) + DM Sans (body) + JetBrains Mono (labels)
- Animated particle canvas on the hero
- Scroll-triggered section reveals
- Skill bar animations on intersection

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout + metadata
│   ├── page.tsx         # Page assembly
│   └── globals.css      # Design tokens, animations, global styles
├── components/
│   ├── Nav.tsx              # Sticky nav with active section tracking
│   ├── Hero.tsx             # Animated hero with particle canvas
│   ├── FeedbacksSection.tsx # 360° feedback cards
│   ├── DeliverablesSection.tsx # Project timeline cards
│   ├── DevelopmentSection.tsx  # Skill bars + growth items
│   ├── GoalsSection.tsx     # FY2027 goal cards by pillar
│   ├── Footer.tsx
│   ├── SectionHeader.tsx    # Reusable section title component
│   └── useScrollAnimation.ts # Intersection observer hook
└── data/
    └── reviewData.ts        # ← Edit all your content here
```

## Customizing Content

All content lives in **`src/data/reviewData.ts`**. Edit:

- `feedbacks` — colleague quotes, roles, sentiment, tags
- `deliverables` — projects with status, impact, metrics, quarter
- `skills` — skill names and proficiency levels (0–100)
- `developmentItems` — growth areas by category (technical/leadership/culture)
- `goals` — FY2027 goals with pillar, priority, and KPI

## Sections

| # | Section | Description |
|---|---------|-------------|
| 01 | **Feedbacks** | 360° peer review quotes with sentiment indicators |
| 02 | **Deliverables** | Key shipped projects with impact metrics |
| 03 | **Development** | Animated skill bars + growth narrative |
| 04 | **Goals** | FY2027 goals organized by strategic pillar |

## Build for Production

```bash
npm run build
npm start
```
