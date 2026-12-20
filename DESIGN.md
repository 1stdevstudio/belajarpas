# DESIGN.md — BelajarPas

## Project identity
- **Project/repo:** 1stdevstudio/belajarpas — React 19 + Vite 8 + Tailwind v4, fully client-side.
- **Audience and primary job:** SMA students and university students who want to explore their study tendencies (Visual / Auditori / Kinestetik) in about 2 minutes.
- **Business goal and primary CTA:** "Mulai Kuis Sekarang" → finish 8 questions → result with a 5-day study plan.
- **Scope:** visual redesign only. Content, quiz behavior, privacy (no network, no storage) and features (jump to question, plan checklist, copy summary, print) stay unchanged.

## Art direction
- **Three adjectives:** calm, editorial, trustworthy.
- **Concept — "lembar kerja editorial":** an orderly study sheet. Warm paper, ink-coloured text, serif display headings, hairline rules in place of stacked cards, and small mono numbers (01, 02, Fig. 01) like the margin numbering in a notebook. One accent (pine) for state and focus. The three style colours appear only where they carry data (donut, bars, chips).
- **References:** not copied. The principles come from editorial print layout (serif/sans hierarchy, rules, margin numbering). No external assets, templates or fonts are used.
- **Must not be copied:** brand assets or layouts from other products.

## Visual system
- **Typography:** system font stacks only, so the page makes zero network requests (part of the privacy promise).
  - Display: `Iowan Old Style / Charter / Palatino / Georgia` (serif), weight 500, tracking −0.01…−0.025em, line height 1.02–1.2.
  - Body: `ui-sans-serif / -apple-system / Segoe UI`, 15–18px, line height 1.6–1.65, max width about 34–38rem.
  - Label (`.kicker`): mono 11px, uppercase, tracking 0.14em.
- **Colour (tokens in `src/index.css` `@theme`):**
  | Role | Token | Hex | Contrast on paper / sheet |
  |---|---|---|---|
  | Page background | `paper` | #f5f2ea | — |
  | Surface / band | `sheet` | #fffdf8 | — |
  | Main text | `ink` | #17171c | 16.0 / 17.6 |
  | Secondary text | `ink-soft` | #3d3c38 | 9.9 / 10.9 |
  | Meta text | `muted` | #5f5d57 | 5.9 / 6.5 |
  | Small numbers, control outlines | `faint` | #706d65 | 4.6 / 5.1 |
  | Separator rule (decorative) | `rule` | #e2ddd0 | — |
  | Accent / focus | `pine` | #1e4a3d | 8.9 / 9.8 |
  | Visual / Auditori / Kinestetik | `style-*` | #2f3e8f / #1e5e4e / #9a4f16 | ≥ 5.0 on their own wash |
  | Error | `danger` | #9b2c1f | 6.8 / 7.5 |
- **Spacing:** container `max-w-6xl`, gutters 20/32px, section rhythm 48–80px vertically, a 12-column grid on desktop.
- **Surfaces:** no decorative shadows. Boundaries are 1px hairlines (`rule`). Answer options use an inset outline so the tap area stays clear. Radius: options 8px, buttons pill-shaped, hero image 2px.
- **Imagery:** the existing hero illustration, unchanged (with alt text and an icon fallback if it fails to load).
- **Motion:** a 260ms step fade-up and an 800ms donut draw. Both are disabled under `prefers-reduced-motion`.

## Interface
- **Hierarchy:** sticky header (wordmark + step label + Ulangi) → main content → footer.
- **States:** focus uses a 2px pine outline with 3px offset everywhere. An unchecked radio/checkbox has a `faint` outline (≥ 3:1). Checked is solid pine. Disabled jump buttons are faint. Errors use the danger colour plus an icon and `role="alert"`.
- **Responsive:** the quiz sidebar shows on `lg+`. Below that, an 8-column grid of jump buttons (40px tall). The plan runs 1 column on mobile, 2 on `sm`, 5 on `lg`.
- **Voice:** informal Indonesian ("kamu"). Copy is unchanged from the original.

## Acceptance
- **Journeys:** landing → quiz (including jumping back and number shortcuts 1–3) → dummy data → result (checklist, copy, print, restart).
- **Viewports:** 390px (mobile) and 1280px (desktop).
- **A11y:** contrast AA for text, ≥ 3:1 for control indicators, keyboard navigable, visible focus, reduced motion honoured.
- **Exclusions:** no new fonts or packages, no network calls, no storage.
