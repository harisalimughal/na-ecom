# Our Courses Auto-Moving Marquee — Design Spec

**Date:** 2026-07-09
**Scope:** `startup-nextjs/` — the "Our Courses" (Blog) homepage section only.

## Goal

Replace the current wrapping card grid in the "Our Courses" section (which
wraps 4 cards into 2 rows on desktop) with a continuously auto-scrolling
marquee — a single row of cards drifting right-to-left on an endless loop,
pausing on hover.

## Decisions

- **Style:** Continuous marquee (not a discrete slide-by-slide autoplay
  carousel). No prev/next arrows or dot indicators.
- **Library:** Framer Motion (already a dependency from the homepage
  animations work) — no new dependency.
- **Loop technique:** Render the card list twice back-to-back inside a
  flex track, animate the track's `x` transform from `0` to `-50%` on an
  infinite linear loop. Because the second half is an exact duplicate of the
  first, the loop point is seamless.
- **Speed:** ~30s per full loop by default, exposed as a prop so it can be
  tuned per use.
- **Pause on hover:** Yes — pauses on mouse hover and touch, so visitors can
  read a card or click into it.
- **Responsiveness:** Single row on all screen sizes. Each card gets a fixed
  width (not responsive column counts) so partial next/previous cards are
  visible at the row's edges, signaling more content continues sideways.
- **Scope:** Only the "Our Courses" section's card layout changes. Card
  markup/styling (`SingleBlog`), `blogData`, and the section heading's
  existing `FadeIn` entrance (via `SectionTitle`) are untouched.

## Architecture

### New component — `src/components/Common/Marquee.tsx`

A generic, reusable client component (`"use client"`):

- Props: `children: ReactNode` (the list of items to scroll), `speed?: number`
  (seconds per full loop, default `30`), `pauseOnHover?: boolean` (default
  `true`), `className?: string` (applied to each item wrapper for spacing).
- Renders an outer `overflow-hidden` container, and inside it a flex track
  containing **two copies** of `children` rendered side by side (`aria-hidden`
  on the second copy so screen readers only announce the content once).
- The track is a `motion.div` animating `x` from `"0%"` to `"-50%"` with
  `repeat: Infinity`, `ease: "linear"`, `duration: speed`. On hover (when
  `pauseOnHover` is true), the animation is paused via Framer Motion's
  `animate` controls toggling on `onHoverStart`/`onHoverEnd`.
- Not scroll-triggered (`whileInView`) — starts moving as soon as it mounts,
  since it's a continuous background-style motion, not an entrance animation.

### Consumer change — `src/components/Blog/index.tsx`

- Replace the `StaggerGrid`/`StaggerItem` grid wrapping (added in the
  homepage animations work) with `Marquee` wrapping fixed-width
  `SingleBlog` cards.
- Each card gets a fixed width wrapper (`w-[320px] sm:w-[360px]` or similar)
  instead of the grid's column-based width, since cards now sit in a
  horizontally scrolling row rather than a wrapping grid.
- `SectionTitle` (heading) usage is unchanged — it keeps its own `FadeIn`
  entrance from the earlier homepage-animations work.

## Non-goals

- No manual navigation controls (arrows/dots) — pure auto-scroll per the
  approved design.
- No changes to `SingleBlog.tsx` card internals, `blogData.tsx` content, or
  any other homepage section.
- No new dependency — reuses the existing `framer-motion` install.

## Testing / Verification

- `npx tsc --noEmit` and `npm run build` must pass.
- Manual check in a running dev server: cards scroll continuously and loop
  without a visible jump; hovering over the row pauses the scroll; the
  cards remain clickable/legible while paused.
