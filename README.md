# Prestige Collective — React Site

An original, premium multi-service company website (Real Estate, Automobile,
Documentation and Concierge / Allied Support) inspired by the layout language,
motion patterns and editorial polish of high-end Framer real-estate templates —
sticky-scroll detail sections, scroll-reveal grids, marquee ticker, hover-zoom
showcase cards, and an animated stats/testimonial flow. All copy, imagery and
branding are original. Built with React + Vite + Tailwind CSS + Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2 — GitHub + Vercel Dashboard
1. Push this project to a GitHub repo
2. Go to https://vercel.com/new
3. Import your repo
4. Framework preset: **Vite**
5. Click **Deploy** — done!

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           Sticky nav, scroll-aware blur, mobile menu
│   ├── Hero.jsx              Full-bleed parallax hero with staggered entrance
│   ├── Marquee.jsx            Infinite scrolling service ticker
│   ├── ServicesOverview.jsx  4 pillar cards, hover image zoom
│   ├── DetailSection.jsx     Reusable sticky-image / scroll-list detail block
│   ├── ShowcaseGrid.jsx       Reusable property/vehicle card grid
│   ├── StatsCounter.jsx      Animated stat band
│   ├── Process.jsx            Numbered process cards
│   ├── Testimonials.jsx      Auto-advancing testimonial carousel
│   ├── CTABanner.jsx          Contact form + business details
│   └── Footer.jsx             Newsletter, sitemap, social links
├── data/
│   └── content.js             All copy, images & structured data — edit here
├── App.jsx
├── index.css
└── main.jsx
```

## Customizing Content

Almost everything — nav links, service descriptions, listings, testimonials,
stats and footer links — lives in `src/data/content.js`. Swap text and image
URLs there without touching component code.

Images are pulled from Unsplash as royalty-free placeholders. Replace the
URLs in `content.js` (and the hero/CTA images inside the components) with
your own licensed photography before going live.

## Design Tokens

Defined as CSS variables in `src/index.css` and mapped into Tailwind via
`tailwind.config.js`:

- `--color-ink` — near-black text/background
- `--color-cream` / `--color-paper` — warm neutral backgrounds
- `--color-gold` — accent (CTAs, highlights, active states)
- `--color-clay` — secondary accent
- `--color-muted` — secondary text
- `--font-display` — Fraunces (serif, headlines)
- `--font-body` — Manrope (sans, body copy)

## Tech Stack
- React 18
- Vite 5
- Tailwind CSS 3
- Framer Motion
- Lucide React
