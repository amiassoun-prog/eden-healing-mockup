# Eden — Sound Healing Site Mockup

A premium-feel demo site built as a sound healing studio concept. Hebrew-first (RTL), heavy motion design, audio-reactive visuals.

**Live:** https://eden-sound-healing.vercel.app

---

## Important — Fictional Mockup

Eden is a **fictional brand**. Names, certifications, session counts, contact details and testimonials in this site are invented for the demo. The site is presented as art-direction reference only.

Designed as a sample/portfolio piece by **DESIGN 770**.

---

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19 + TypeScript
- Tailwind CSS 3.4 (custom amber/sand palette)
- GSAP 3.12 + ScrollTrigger (scrub animations, pin, scroll-driven reveals)
- Lenis (smooth scroll)
- Three.js + React Three Fiber + drei (3D singing bowl with Lathe geometry, particle ring, OrbitControls)
- Web Audio API (procedural drone with multi-partial oscillators + LFOs; procedural bell with inharmonic decay)
- Framer Motion (small transitions)
- Heebo (next/font)

## Local

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Production

```bash
npm run build
```

## Deploy

Auto-deploys to Vercel from `main` if the project is linked. Manual:

```bash
vercel deploy --prod
```

## Notable Sections

- **Hero** — title letter stagger, full-bleed canvas waveform with audio-reactive mode, central core, ambient ripples, particles, 3D singing bowl (desktop), Pin+Morph on scroll (desktop), Magnetic CTAs, scroll-down indicator
- **About (01)** — manifesto lines with scrub stagger, decorative waveform circles
- **Offerings (02)** — 3 packages (Private / Social / Corporate), horizontal swipe with IntersectionObserver-driven indicator, "talk to us" CTA (no prices)
- **Story (03)** — vertical-strip portrait reveal, scrub-counter "0 → 1,247 sessions"
- **Reel (05)** — video frame with play button (Pexels CDN fallback gradient), clipPath wipe from center
- **Voices (04)** — testimonials autoplay carousel
- **Book** — email form with breathing background orb, contact strip

## Custom Components

- `EdenWordmark` — SVG wordmark with stroke-draw on load + pulsing punctum inside the D
- `Loader` — counter 0→100 + bell sound + flash + orb expand cinematic entry
- `Cursor` — custom ring+dot follower (desktop only)
- `Magnetic` — proximity-magnetic UI wrapper (touch-aware, disabled on touch devices)
- `SectionDivider` — scrub-driven amber line with center dot

## Audio

Pure procedural Web Audio:
- **Ambient drone** — 5 sine partials at 128 / 256 / 384 / 512 / 768 Hz with slow LFO modulation
- **Bell on click/CTA hover** — fundamental + 3 inharmonic partials with exponential decay (~4.5s)
- **Soft chirp** — UI feedback (880 → 660 Hz, 0.5s envelope)

Toggle ambient on the Nav (top-left).
