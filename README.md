# Dridha – Rise Within

A full-screen, immersive motivational poetry experience built with Next.js, Framer Motion, and Tailwind CSS. Swipe through curated Hindi and English poems with smooth animations, ambient colors, and elegant typography.

## ✨ Features

- **12 Curated Poems** – Motivational poetry in Hindi and English from poets like अटल बिहारी वाजपेयी, हरिवंशराय बच्चन, Rudyard Kipling, Maya Angelou, and more
- **Full-Screen Slider** – Physics-based drag, swipe, scroll, and keyboard navigation
- **Ambient Colors** – Each poem has a unique background color palette
- **Scrollable Cards** – Long poems scroll within the card with gradient fade indicators
- **Parallax & Glass Morphism** – Depth effects and frosted glass card frames
- **Dark Theme** – Monochromatic dark aesthetic throughout
- **Responsive** – Works on desktop, tablet, and mobile

## 🛠️ Tech Stack

- [Next.js 16](https://nextjs.org/) with Turbopack
- [React 19](https://react.dev/)
- [Framer Motion](https://www.framer.com/motion/) – Animations & gestures
- [Tailwind CSS v4](https://tailwindcss.com/) – Styling
- [Vercel Analytics](https://vercel.com/analytics)

## 📁 Project Structure

```
├── app/
│   ├── globals.css              # Theme tokens, scrollbar styles, typography
│   ├── layout.tsx               # Root layout, fonts, metadata
│   └── page.tsx                 # Entry point → PoemGallerySlider
├── components/
│   ├── poem-gallery-slider.tsx  # Main full-screen slider
│   ├── poem-slider-card.tsx     # Individual poem card with scroll
│   └── navigation-dots.tsx      # Dot navigation indicators
├── data/
│   └── poems.ts                 # All 12 poems + helper functions
├── hooks/
│   ├── use-slider-drag.ts       # Drag gesture hook
│   ├── use-slider-navigation.ts # Navigation state hook
│   └── use-slider-wheel.ts      # Mouse wheel navigation
├── lib/
│   ├── constants.ts             # Slider physics constants
│   └── utils.ts                 # cn() utility
└── types/
    └── poem.ts                  # Poem TypeScript interface
```

## 🚀 Getting Started

```bash
git clone https://github.com/RajdeepKushwaha5/Dridha---Rise-Within.git
cd Dridha---Rise-Within
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🎮 Controls

| Action | Input |
|--------|-------|
| Next poem | Drag left / → Arrow / Scroll down |
| Previous poem | Drag right / ← Arrow / Scroll up |
| Scroll poem text | Scroll within an active card |
| Quick navigation | Click navigation dots |

## 📝 Adding Poems

Add new poems in `data/poems.ts`:

```typescript
{
  id: 13,
  title: "Your Poem Title",
  poet: "Poet Name",
  lines: [
    "First line of the poem",
    "Second line of the poem",
    // ...
  ],
  language: "en", // or "hi"
  tags: ["motivation", "courage"]
}
```

Then add a color entry in `POEM_COLORS` inside `components/poem-gallery-slider.tsx`.

## 📄 License

MIT
