# Project memory

## Product intent & audience

- Healthcare-oriented marketing/landing site (services, providers/care team, safety, founder story, FAQ, contact/partnerships, "Start here" options).
- Audience: prospective patients; copy tone suggests trust and clarity matters.
- Open item: "Contact and partnerships" section still uses placeholder text; real contact details pending.

## Brand personality & voice

- Calm, professional, reassuring; teal/navy palette carries a trustworthy healthcare feel.
- Motion should feel gentle and subtle, not flashy — matches the brand's quiet character.

## Visual design & UX direction

- Clean, card-based section layout with a floating sticky header and hero with photo.
- A reusable motion layer was added (Angular reveal directive + global styles):
  - Scroll-triggered fade-up reveals per section; staggered card entrances on grids.
  - Sequenced hero entrance (headline → buttons → photo).
  - Hover: cards lift with soft shadow, buttons lift/press, patient photo slow zoom.
  - Animated FAQ accordion (glide open/close, + icon rotates to ×).
  - Header gains a soft shadow on scroll; subtle slide-in for sticky bar.
- All animations must respect `prefers-reduced-motion` (existing pattern; app behaves fully static when reduced motion is set).
- Gentle easing throughout; avoid abrupt/instant UI state changes (accordions, menus).

## Decisions, constraints & rationale

- Angular project with prerendering (Playwright browser required for prerender step in sandbox) and a custom verification suite (~14 checks incl. accessibility, reduced-motion, static-HTML copy checks).
- Verification suite includes a mobile-menu scroll-lock check; a timing race was fixed in the script itself (assertions must wait for the menu close handler to restore scroll, not assert immediately after Escape). Preserve that wait pattern for future UI state assertions.
- Motion additions are built on top of existing reduced-motion handling rather than replacing it.

## Open questions & assumptions

- Real contact/partnership details not yet provided — placeholder still in place.
- Further motion ideas (page transitions, micro-interactions on forms) not yet requested; assume current scope covers the "boring/static" concern.
- Assume `.bolt/prompt` global instructions exist and take precedence when present.