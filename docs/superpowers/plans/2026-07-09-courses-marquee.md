# Our Courses Auto-Moving Marquee Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the wrapping 2-row card grid in the "Our Courses" homepage section with a single row of cards that scrolls continuously left, loops seamlessly, and pauses on hover.

**Architecture:** A reusable `Marquee` server component renders its `children` twice, back-to-back, inside a flex track. A CSS keyframe (`marquee`, already defined but unused in `src/styles/index.css`) animates the track's `transform: translateX()` from `0` to `-50%` on an infinite loop — since the two halves are identical, the loop point is invisible. Pausing on hover is pure CSS (`:hover { animation-play-state: paused }`), no JS state needed. `Blog/index.tsx` is updated to wrap its cards in fixed-width containers and use `Marquee` instead of the grid.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, plain CSS keyframe animation (no new dependency — this uses CSS, not Framer Motion, because CSS's native `animation-play-state` pauses/resumes without any speed artifact, unlike stopping and restarting a Framer Motion tween mid-loop).

## Global Constraints

- No manual navigation controls (arrows/dots) — pure auto-scroll.
- No changes to `SingleBlog.tsx` internals, `blogData.tsx` content, or any other homepage section.
- No new npm dependency.
- Single row on all screen sizes — cards get a fixed pixel width, not responsive grid columns.
- `npx tsc --noEmit` and `npm run build` must pass after every task.

---

### Task 1: Create the reusable Marquee component

**Files:**
- Modify: `startup-nextjs/src/styles/index.css` (lines 149–165, the existing unused `marquee` keyframe and `.marquee-track` rules)
- Create: `startup-nextjs/src/components/Common/Marquee.tsx`

**Interfaces:**
- Produces: `Marquee` component (default export) — props `{ children: ReactNode; speed?: number; pauseOnHover?: boolean; className?: string }`. `speed` is seconds per full loop (default `30`). `className` is applied as gap/spacing classes on the flex track (e.g. `"gap-6 sm:gap-8"`) — it is NOT applied to individual children, callers must size/space their own children.

- [ ] **Step 1: Update the existing CSS to remove the hardcoded duration and add a no-pause override**

The file `startup-nextjs/src/styles/index.css` already has this at lines 149–165:

```css
@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.marquee-track {
  animation: marquee 18s linear infinite;
  will-change: transform;
}

.marquee-track:hover {
  animation-play-state: paused;
}
```

Replace just the `.marquee-track` and `.marquee-track:hover` rules (leave the `@keyframes marquee` block untouched) with:

```css
.marquee-track {
  animation-name: marquee;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
}

.marquee-track:hover {
  animation-play-state: paused;
}

.marquee-track.marquee-no-pause:hover {
  animation-play-state: running;
}
```

The hardcoded `18s` duration is removed from the shorthand because the `Marquee` component always sets `animation-duration` inline per-instance (Step 2). The `.marquee-no-pause` override lets a caller opt out of pausing on hover.

- [ ] **Step 2: Create the Marquee component**

Create `startup-nextjs/src/components/Common/Marquee.tsx`:

```tsx
import type { CSSProperties, ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  speed?: number;
  pauseOnHover?: boolean;
  className?: string;
};

const Marquee = ({
  children,
  speed = 30,
  pauseOnHover = true,
  className = "",
}: MarqueeProps) => {
  const trackStyle: CSSProperties = { animationDuration: `${speed}s` };

  return (
    <div className="overflow-hidden">
      <div
        className={`marquee-track flex w-max ${className} ${
          pauseOnHover ? "" : "marquee-no-pause"
        }`}
        style={trackStyle}
      >
        <div className={`flex ${className}`}>{children}</div>
        <div className={`flex ${className}`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
```

This is a plain server component (no `"use client"`) — the animation and hover-pause are both pure CSS, no React state or event handlers involved.

- [ ] **Step 3: Verify**

Run: `cd startup-nextjs && npx tsc --noEmit`
Expected: no errors.

Run: `cd startup-nextjs && npm run build`
Expected: build completes successfully.

- [ ] **Step 4: Commit**

```bash
git add src/styles/index.css src/components/Common/Marquee.tsx
git commit -m "Add reusable Marquee component using the existing marquee keyframe"
```

---

### Task 2: Wire the Marquee into Our Courses

**Files:**
- Modify: `startup-nextjs/src/components/Blog/index.tsx`

**Interfaces:**
- Consumes: `Marquee` (default export) from `../Common/Marquee` (Task 1). `SingleBlog`, `blogData`, `SectionTitle` — unchanged, already imported.

- [ ] **Step 1: Replace the full file content**

Replace the full contents of `startup-nextjs/src/components/Blog/index.tsx` with:

```tsx
import SectionTitle from "../Common/SectionTitle";
import SingleBlog from "./SingleBlog";
import blogData from "./blogData";
import Marquee from "../Common/Marquee";

const Courses = () => {
  return (
    <section
      id="courses"
      className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <SectionTitle
          title="Our Latest Courses"
          paragraph="There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form."
          center
        />
      </div>

      <div className="mt-12">
        <Marquee speed={30} className="gap-6 sm:gap-8">
          {blogData.map((blog) => (
            <div key={blog.id} className="w-[320px] shrink-0 sm:w-[360px]">
              <SingleBlog blog={blog} />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Courses;
```

Note: `"use client"` and the `StaggerGrid`/`StaggerItem` import (from the earlier homepage-animations work) are removed — `Marquee` is a server component, and `SectionTitle` already carries its own `"use client"` internally, so `Courses` no longer needs to be a client component itself. The `<Marquee>` block sits outside the `.container` div (full section width) so the scrolling row runs edge-to-edge instead of being capped at the container's max-width; the heading stays inside `.container` so it remains centered and width-constrained like every other section heading.

- [ ] **Step 2: Verify**

Run: `cd startup-nextjs && npx tsc --noEmit`
Expected: no errors.

Run: `cd startup-nextjs && npm run build`
Expected: build completes successfully.

Run `npm run dev`, scroll to "Our Latest Courses".
Expected: the 4 course cards scroll continuously right-to-left in a single row, loop with no visible jump or gap, and pause in place when you hover over any card (resuming at the same speed when you move the mouse away, since it's a CSS pause, not a restarted animation).

- [ ] **Step 3: Commit**

```bash
git add src/components/Blog/index.tsx
git commit -m "Replace Our Courses card grid with an auto-scrolling marquee"
```

---

### Task 3: Full verification

**Files:** none (verification only)

- [ ] **Step 1: Lint/type-check and build**

Run: `cd startup-nextjs && npx tsc --noEmit`
Expected: no errors.

Run: `cd startup-nextjs && npm run build`
Expected: build completes successfully with no type errors.

- [ ] **Step 2: Manual walkthrough**

Run: `cd startup-nextjs && npm run dev`, open the homepage, scroll to "Our Latest Courses".

Expected:
- Cards are visible immediately (not dependent on scroll-into-view — the marquee runs as soon as the page loads, unlike the scroll-triggered `FadeIn`/`StaggerGrid` animations elsewhere on the page).
- The row scrolls smoothly and continuously; no stutter, no visible seam at the loop point.
- Hovering over the row (desktop) pauses the scroll immediately in place; moving the mouse away resumes at the same speed.
- Cards are still clickable (they link to `/blog-details`) both while scrolling and while paused.
- Check both light and dark mode — card styling (`dark:bg-dark`, etc., from `SingleBlog`) is unaffected by this change and should look the same as before.

- [ ] **Step 3: Commit (only if Step 1 or 2 required fixes)**

If no fixes were needed, skip this step. If fixes were made during verification:

```bash
git add -A
git commit -m "Fix issues found during Courses marquee verification"
```
