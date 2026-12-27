# Portfolio V3

A modern, modular personal portfolio and resume website built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + custom design tokens & CSS layers
- **Animation:** Framer Motion
- **Icons:** Phosphor Icons (`@phosphor-icons/react`)
- **Typography:** Google Font — `Syne` (`next/font/google`)

## Features

- **Dark / Light Mode Switcher:** Persisted in `localStorage` (`portfolio.theme`) with a pre-hydration inline script to prevent theme flashing and automatic `prefers-color-scheme` fallback.
- **Responsive Two-Column Layout:** Fixed profile sidebar on desktop (`>= 992px`) and floating pill bottom navigation bar on mobile/tablet (`< 992px`) with `IntersectionObserver`-based ScrollSpy.
- **Ambient SVG Parallax Background:** Two radial-gradient SVG elements animated with scroll-linked parallax via Framer Motion (`useScroll` + `useTransform`).
- **Scroll-Triggered Animations:** Preloader fade-out, staggered hero headline entrance, scroll-rotating circular text button, and staggered card/section reveals (`whileInView`).
- **Portfolio Lightbox Modal:** Responsive 2-column gallery with hover zoom-out effect and an interactive Framer Motion lightbox (counter, zoom, fullscreen toggle, keyboard `Esc`/`←`/`→` navigation, and body scroll lock).
- **Testimonials Carousel:** Auto-playing slider (pauses on hover) with directional transitions, gradient-filled 5-star ratings, and prev/next controls.
- **Contact Form:** Underline-styled inputs with client-side validation and an animated confirmation state that automatically resets after 5 seconds.

## Folder Structure

```text
├── src/
│   ├── app/
│   │   ├── globals.css                # Tailwind v4 import & light/dark CSS variables
│   │   ├── layout.tsx                 # Syne font setup, metadata, viewport, theme script
│   │   └── page.tsx                   # Entry route rendering PortfolioApp
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AvatarSidebar.tsx      # Fixed desktop profile card, SVG logo, socials, CTA
│   │   │   ├── Header.tsx             # ScrollSpy navigation, theme toggle, CTA button
│   │   │   ├── Loader.tsx             # Preloader overlay animation
│   │   │   └── SvgBackground.tsx      # Scroll-linked parallax ambient SVG gradients
│   │   ├── providers/
│   │   │   └── ThemeProvider.tsx      # Light/dark theme React context
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx       # Achievements, bio/info, and 2x2 services grid
│   │   │   ├── ContactSection.tsx     # Contact form, social cards, teaser, and footer
│   │   │   ├── IntroSection.tsx       # Hero headline, action buttons, rotating scroll CTA
│   │   │   ├── PortfolioSection.tsx   # Works gallery and Framer Motion lightbox modal
│   │   │   └── ResumeSection.tsx      # Education/experience timeline, tools, testimonials
│   │   ├── ui/
│   │   │   └── MotionPrimitives.tsx   # Shared Framer Motion & roll hover primitives
│   │   └── PortfolioApp.tsx           # Main client wrapper composing the full page
│   ├── data/
│   │   └── portfolio.ts               # Structured profile, works, resume, and testimonials
│   ├── lib/
│   │   ├── motion.ts                  # Shared easing curves and animation variants
│   │   └── theme.ts                   # Theme detection, persistence, and init script
│   ├── styles/
│   │   └── portfolio.css              # Modular layout, typography, and component styles
│   └── types/
│       └── portfolio.ts               # Shared TypeScript interfaces and types
└── public/
    └── img/                           # Static image, icon, and favicon assets
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Build and run for production:

```bash
npm run build
npm run start
```
