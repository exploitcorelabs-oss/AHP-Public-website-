# Project memory

## Product intent & audience

- Healthcare-oriented marketing/landing site (services, providers/care team, safety, founder story, FAQ, contact/partnerships, "Start here" options).
- Repo: `exploitcorelabs-oss/AHP-Public-website-`, package `@a-health/public-web`.
- Audience: prospective patients; copy tone suggests trust and clarity matters.
- Open item: "Contact and partnerships" section still uses placeholder text; real contact details pending.

## Brand personality & voice

- Calm, professional, reassuring; teal/navy palette carries a trustworthy healthcare feel.
- Motion should feel gentle and subtle, not flashy — matches the brand's quiet character.

## Visual design & UX direction

- Clean, card-based section layout with a floating sticky header and hero with photo.
- Reusable motion layer (Angular reveal directive + global styles):
  - Scroll-triggered fade-up reveals per section; staggered card entrances on grids.
  - Sequenced hero entrance (headline → buttons → photo).
  - Hover: cards lift with soft shadow, buttons lift/press, patient photo slow zoom.
  - Animated FAQ accordion (glide open/close, + icon rotates to ×).
  - Header gains a soft shadow on scroll; subtle slide-in for sticky bar.
- All animations must respect `prefers-reduced-motion` (existing pattern; app behaves fully static when reduced motion is set).
- Gentle easing throughout; avoid abrupt/instant UI state changes (accordions, menus).

## Decisions, constraints & rationale

- Angular project with a custom build pipeline: `node scripts/metadata.mjs && ng build && node scripts/prerender.mjs`; prerender uses a shared Playwright launcher (`scripts/browser.mjs`).
- **Vercel deploys**: Vercel build machines lack a Playwright Chromium and can't install one normally. Fixed by adding a serverless-friendly Chromium package (dev-only) as a fallback in the launcher — used automatically when the regular Playwright browser is unavailable; local behavior unchanged. Keep this fallback in place for future deployments.
- Vercel notes: pnpm 10.x auto-selected from lockfile; Node engines warning (`>=22.18.0`) is non-fatal; "Ignored build scripts" pnpm warning is benign.
- Custom verification suite (~14 checks incl. accessibility, reduced-motion, static-HTML copy checks, mobile-menu scroll-lock). A timing race was fixed in the suite: assertions must wait for menu close handler to restore scroll, not assert immediately after Escape. Preserve that wait pattern for future UI state assertions.
- Prerendering via Playwright requires the browser installed locally (sandbox used Playwright install).
- Motion additions are built on top of existing reduced-motion handling rather than replacing it.

## Open questions & assumptions

- Real contact/partnership details not yet provided — placeholder still in place.
- Further motion ideas (page transitions, form micro-interactions) not yet requested; assume current scope covers the "boring/static" concern.
- Vercel deploy fix not yet confirmed by a successful user redeploy; watch for new build errors from the serverless Chromium path.
- Assume `.bolt/prompt` global instructions exist and take precedence when present.