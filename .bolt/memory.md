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
- Reusable motion layer (Angular reveal directive + global styles):
  - Scroll-triggered fade-up reveals per section; staggered card entrances on grids.
  - Sequenced hero entrance (headline → buttons → photo).
  - Hover: cards lift with soft shadow, buttons lift/press, patient photo slow zoom.
  - Animated FAQ accordion (glide open/close, + icon rotates to ×).
  - Header gains a soft shadow on scroll; subtle slide-in for sticky bar.
- Hero headline word rotator: "Your health. Care that feels ___" cycles the last word through closer → simple → human → yours every ~2s with a flip-up transition.
  - Grid-based stack so the rotator occupies the widest word's width — no layout jump during swap.
  - Screen readers hear only the static word "closer" (rotating instances hidden; uses `sr-only` class now defined in global styles).
- All animations must respect `prefers-reduced-motion` (rotator freezes on "closer" when reduced motion is set; app behaves fully static).
- Gentle easing throughout; avoid abrupt/instant UI state changes (accordions, menus).

## Decisions, constraints & rationale

- Angular project with prerendering (Playwright browser required for prerender step in sandbox) and a custom verification suite (~15 checks incl. accessibility, reduced-motion, static-HTML copy checks).
- Verification suite includes a mobile-menu scroll-lock check; a timing race was fixed in the script itself (assertions must wait for the menu close handler to restore scroll, not assert immediately after Escape). Preserve that wait pattern for future UI state assertions.
- Motion additions are built on top of existing reduced-motion handling rather than replacing it.
- Word rotator pairs with static-copy verification: SR-only fallback ensures the static/prerendered HTML still contains meaningful headline text.

## Open questions & assumptions

- Real contact/partnership details not yet provided — placeholder still in place.
- Further motion ideas (page transitions, form micro-interactions) not yet requested; user seemed satisfied that scroll animations cover the "boring/static" concern, plus the new word rotator.
- Assume `.bolt/prompt` global instructions exist and take precedence when present.