# Homepage Animations — Design Spec

**Date:** 2026-07-09
**Scope:** `startup-nextjs/` (Next.js 16 / React 19 / Tailwind 4)

## Goal

Add polished, subtle scroll/text/card/layout animations across every section of
the homepage (`src/app/page.tsx`), using Framer Motion, without disturbing
existing behavior (progress bars, count-up numbers, pricing toggle, hover
shimmer effects).

## Decisions

- **Library:** Framer Motion (new dependency, `framer-motion`).
- **Scope:** All homepage sections — Hero, AboutUsSection, StatsStrip,
  HowWeWork, Features, OurValue, Testimonials, StatsGallery, Pricing,
  Blog/Courses.
- **Style:** Subtle & professional — fades + small (~24px) slides, 0.5–0.6s
  duration, ease-out curve. No bounce, no large rotations/scale.
- **Replay behavior:** Animations replay every time a section re-enters the
  viewport (`whileInView` with `once: false`), not just the first time.

## Architecture

### New reusable primitives — `src/components/Common/Motion.tsx`

A single new client component file (`"use client"`) exporting:

1. **`FadeIn`** — wraps one element (heading, paragraph, image, CTA row).
   - Props: `children`, `direction?: "up" | "left" | "right" | "none"`
     (default `"up"`), `delay?: number` (default `0`), `className?: string`.
   - Implementation: `motion.div` with `initial`/`whileInView` variants,
     `viewport={{ once: false, amount: 0.2 }}`, transition duration 0.6s,
     ease `[0.22, 1, 0.36, 1]`. Offset of 24px on the relevant axis for
     `up`/`left`/`right`; `none` is fade-only.

2. **`StaggerGrid`** + **`StaggerItem`** — wraps repeating card/grid content.
   - `StaggerGrid`: `motion.div` with `initial`/`whileInView` and
     `staggerChildren: 0.08`, `viewport={{ once: false, amount: 0.15 }}`.
   - `StaggerItem`: `motion.div` child with fade + slide-up (16px) + scale
     (0.96 → 1), duration 0.5s, inherits stagger timing from parent variants.
   - Usage: wrap the grid container with `StaggerGrid` (replacing or
     augmenting the existing `grid ...` div — className passed through) and
     wrap each mapped card in `StaggerItem` in place of the outer element the
     `.map()` currently returns.

These two are the only new abstractions. No per-section bespoke variant
objects — every section composes these two primitives.

### Per-section changes

| Component | File | `"use client"` today | Change |
|---|---|---|---|
| Hero | `src/components/Hero/index.tsx` | No → add | Headline, subtext, CTA row wrapped in `FadeIn` with small staggered `delay`s (0, 0.1, 0.2s), triggered on mount (no scroll trigger needed, above the fold) |
| AboutUsSection | `src/components/About/AboutUsSection.tsx` | No → add | Eyebrow/heading/paragraph via `FadeIn`; image via `FadeIn direction="left"` (or `"right"` depending on layout side); the 2 feature rows wrapped in `StaggerGrid`/`StaggerItem` |
| StatsStrip | `src/components/StatsStrip/index.tsx` | Yes (unchanged) | Wrap the 4 stat blocks in `StaggerGrid`/`StaggerItem` for entrance only; existing `IntersectionObserver` + `CountUpNumber` counting logic is untouched |
| HowWeWork | `src/components/HowWeWork/index.tsx` | No → add | Heading intro via `FadeIn`; 4 step cards via `StaggerGrid`/`StaggerItem` |
| Features | `src/components/Features/index.tsx` | No → add | Heading via `FadeIn`; 8 cards via `StaggerGrid`/`StaggerItem`; existing hover/shimmer CSS on cards left as-is |
| OurValue | `src/components/OurValue/index.tsx` | Yes (unchanged) | Eyebrow/heading/paragraph via `FadeIn`; image via `FadeIn direction="right"`; skill rows via `StaggerGrid`/`StaggerItem`; existing progress-bar `IntersectionObserver` fill logic untouched |
| Testimonials | `src/components/Testimonials/index.tsx` | No → add | Heading via `FadeIn`; 3 `SingleTestimonial` cards via `StaggerGrid`/`StaggerItem` |
| StatsGallery | `src/components/StatsGallery/index.tsx` | No → add | Heading via `FadeIn`; 3 stat cards via `StaggerGrid`/`StaggerItem` |
| Pricing | `src/components/Pricing/index.tsx` | Yes (unchanged) | Heading via `FadeIn`; the 3 hardcoded `PricingBox` instances wrapped individually in `StaggerItem` inside a `StaggerGrid` (monthly/yearly toggle state and logic untouched) |
| Blog (Courses) | `src/components/Blog/index.tsx` | No → add | Heading via `FadeIn`; mapped `SingleBlog` cards via `StaggerGrid`/`StaggerItem` |

Brands (`src/components/Brands/index.tsx`) is not rendered on the homepage
(`src/app/page.tsx`) and is out of scope.

## Non-goals

- No FLIP-style layout reflow animations (`layout` prop) — nothing on the
  page reorders or resizes dynamically in a way that needs it. "Layout
  animation" here means grid items animating into their layout position on
  scroll-in, covered by `StaggerGrid`/`StaggerItem`.
- No changes to existing count-up, progress-bar, or pricing-toggle logic —
  only their surrounding entrance/visual presentation is touched.
- No new dependencies beyond `framer-motion`.

## Testing / Verification

- `npm run dev`, visually check each section on scroll (down and back up, to
  confirm replay behavior) in the browser.
- `npm run lint` and `npm run build` to confirm no type/lint errors from the
  new `"use client"` directives and Framer Motion usage.
