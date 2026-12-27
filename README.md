# Portfolio V3 — Braxton Next.js Migration

A modular Next.js App Router migration of the **Braxton** personal portfolio and resume template, preserving its layout, typography, color schemes, responsiveness, and interactive animations.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + custom Braxton CSS tokens & layers
- **Animation:** Framer Motion
- **Icons:** Phosphor Icons (`@phosphor-icons/react`)
- **Typography:** Google Font — `Syne` (`next/font/google`)

## Features

- **Dark / Light Mode Switcher:** Persisted in `localStorage` (`template.theme`) with a pre-hydration inline script to prevent theme flashing and automatic `prefers-color-scheme` fallback.
- **Responsive Two-Column Layout:** Fixed avatar profile sidebar on desktop (`>= 992px`) and floating pill bottom navigation bar on mobile/tablet (`< 992px`) with `IntersectionObserver`-based ScrollSpy.
- **Ambient SVG Parallax Background:** Two radial-gradient SVG elements animated with scroll-linked parallax via Framer Motion (`useScroll` + `useTransform`).
- **Scroll-Triggered Animations:** Preloader fade-out, staggered hero headline entrance, scroll-rotating circular text button, and staggered card/section reveals (`whileInView`).
- **Portfolio Lightbox Modal:** Responsive 2-column gallery with hover zoom-out effect and an interactive Framer Motion lightbox (counter, zoom, fullscreen toggle, keyboard `Esc`/`←`/`→` navigation, and body scroll lock).
- **Testimonials Carousel:** Auto-playing slider (pauses on hover) with directional transitions, gradient-filled 5-star ratings, and prev/next controls.
- **Contact Form:** Underline-styled inputs with client-side validation and an animated confirmation state that automatically resets after 5 seconds.

## Folder Structure

```text
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind v4 import & Braxton light/dark CSS variables
│   │   ├── layout.tsx           # Syne font setup, metadata, viewport, zero-flash theme script
│   │   └── page.tsx             # Entry route rendering PortfolioApp
│   ├── components/
│   │   ├── AboutSection.tsx     # Achievements, bio/info, and 2x2 services grid
│   │   ├── AvatarSidebar.tsx    # Fixed desktop profile card, SVG logo, socials, CTA
│   │   ├── ContactSection.tsx   # Contact form, social cards, teaser, and footer
│   │   ├── Header.tsx           # ScrollSpy navigation, theme toggle, and CTA button
│   │   ├── IntroSection.tsx     # Hero headline, action buttons, rotating scroll button
│   │   ├── Loader.tsx           # Jumping gradient box preloader overlay
│   │   ├── MotionPrimitives.tsx # Shared Framer Motion & SVG-safe roll hover helpers
│   │   ├── PortfolioApp.tsx     # Main client wrapper composing the full page
│   │   ├── PortfolioSection.tsx # Works gallery and Framer Motion lightbox modal
│   │   ├── ResumeSection.tsx    # Education/experience timeline, tools, testimonials
│   │   ├── SvgBackground.tsx    # Scroll-linked parallax ambient SVG gradients
│   │   └── ThemeProvider.tsx    # Light/dark theme React context
│   ├── data/
│   │   └── portfolioData.ts     # Structured profile, works, resume, and testimonial data
│   └── styles/
│       └── braxton.css          # Modular Braxton layout, typography, and component styles
├── public/
│   └── img/                     # Copied static assets (avatars, icons, services, works, favicon)
├── mixdesign.dev/               # Preserved static Braxton reference source
├── fonts.googleapis.com/        # Preserved local Google Fonts CSS reference
└── index.html                   # Preserved browser snapshot reference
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
