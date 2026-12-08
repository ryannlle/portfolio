# Ryan Le portfolio: working rules

Personal portfolio for Ryan Le (applied ML / data, SDSU, graduating May 2027),
aimed at big-tech and fintech recruiters. Read this before changing anything.

## Audience and goal
- A recruiter skims for 30–90 seconds, often on a phone. Within the first
  screen they must see who Ryan is, what he's aiming for, and proof (numbers).
- Every project states: problem → system → measurable result, plus "What I did"
  (Ryan's own contribution, resume-style, with numbers).
- Facts come from the resume (`public/Ryan-Le-Resume.pdf`) and project repos.
  Never invent metrics. Anything illustrative must be labelled "Illustrative".
  Team results are credited as team results; Ryan's role is stated precisely.

## Visual direction (light, editorial, colour flashes)
Inspired by Netlify / Stripe / Linear / Shield AI, not copied from them.
- **Base:** white page, `surface` (#f6f7f9) bands between sections, ink text.
  No dark mode unless asked.
- **Colour only as "flashes":** the gradient meshes in `globals.css`
  (`.flash-sunrise|lagoon|orchid|citrus|tide|ember`) with `.grain` on top, plus
  `.wash` for the hero and contact panels. Use them on art panels, stripes and
  tiles only, never on text, body backgrounds or headings.
- **Type:** headlines in the display face (`font-display`, Schibsted Grotesk,
  700–800, tight tracking ~-0.035em to -0.045em). Body in Geist. Data, dates,
  tags and eyebrows in Geist Mono (`font-mono`).
- **Buttons:** pill. One primary (cyan `bg-cta`, ink text) per view;
  everything else `secondary` (ink outline). Use `components/Button.tsx`.
- **Cards:** white, `border-line`, `rounded-3xl`, `--shadow-card`; lift on
  hover. Use `components/Card.tsx`.
- **Motion explains, never decorates:** fade-in on scroll, detection boxes
  drawing in, runtime bars growing, slow tile drift. All of it must work
  under `prefers-reduced-motion` (CSS makes it instant).
- **Section headings:** plain and generic ("Projects", "Experience",
  "About", "Skills", "Get in touch") with a small flash bar above. Ryan
  prefers no slogan headings.
- **Hero:** Ryan's name is the H1; "I build ML that makes decisions." is the
  subtitle, with a small round headshot beside the availability pill. Right
  side is the overview card: school, GPA, graduation, "Now" (current
  positions only, as bold gradient-edged rows: Lab Coordinator first, then
  Secretary) and a quieter "Previously" list. No project visuals or
  stand-alone stats in the hero.
- **Projects grid:** 2 cards visible, "Show 3 more projects" reveals a row
  of 3. Keep grid descriptions roughly the same length (~30–45 words) so
  rows look even; metrics and tags pin to the bottom of each card.
- **Skimmable numbers:** bullets render through `<Emphasize>`, which bolds
  metrics (not years, model names or brand names).
- **Numbers always sit with their project.** Never show a metric (21×, 93%,
  0.97…) without the project it belongs to. Every project card has a metrics row.
- **Featured projects:** the gradient art panel holds the visual, the pipeline
  and the results grid (white glass cards); the text side holds the
  description, "What I did" and tags.
- **Cursor glow:** a soft gradient glow (`CursorGlow`) that follows the
  mouse BEHIND the page (z-0; `main` is z-1), so it shows only in open
  background, the hero/contact wash and translucent `bg-surface/70` bands,
  never over cards or text. Its colours cross-fade per section (palettes in
  `CursorGlow.tsx`, registered `@property --glow-*` in globals.css).
- **Nav:** ONE soft pill that slides to the hovered/focused link and rests on
  the section in view (scroll spy). No gradient underline or second
  indicator. "Contact" is left out of the desktop links because the
  "Get in touch" button already goes there.
- **Experience:** current roles (`current: true`) render as white cards with
  a gradient left edge and "Present" in accent; no "Current" badge.
- **Dates:** one format everywhere: `Jun – Aug 2026`, `Jan 2026 – Present`
  (abbreviated months, en dash with spaces).
- **About:** static photo (no sticky) beside a large lead sentence and two
  paragraphs. Coursework and involvement sit BELOW that, full section width,
  as horizontal rows (coursework 4 columns, involvement 3) (not vertical lists in the text column).

## Avoid (looks AI-generated / "vibe coded")
Purple-to-indigo gradient text; gradient text on any heading; blurry glow
orbs (the subtle pastel cursor glow is the one approved exception); centered-name-plus-tagline heroes; generic taglines
("at the intersection of…"); three-icon feature grids; emoji icons; bento grids
for no reason; typewriter role effects; particle/neural-net backgrounds; skill
percentage bars; pill tags everywhere; motion that doesn't explain anything.

## Accessibility (non-negotiable)
- WCAG AA contrast. Checked pairs: ink 19.4:1, `muted` 7.4:1, `subtle` 4.8:1
  (smallest allowed text colour), `accent` 6.0:1 on white; ink on cta 12.4:1.
  Don't use lighter greys for text.
- Visible focus rings, skip link, semantic lists/landmarks, alt text,
  keyboard-operable menus, aria-expanded on toggles.
- Server and client markup must match: never branch rendered markup on
  `useReducedMotion()` (that once left the page invisible). Put
  reduced-motion handling in CSS or in animation props only.

## Architecture
- Next.js App Router (16), React 19, TypeScript strict, Tailwind CSS v4
  (tokens in `@theme` in `src/app/globals.css`). No animation library:
  scroll reveals use `hooks/useInView.ts` (IntersectionObserver) plus CSS
  (`.fade-in`, `box-in`, `bar-grow`). Fonts via `next/font`. Static, deployed on Vercel
  (`main` → production, other branches → preview URLs).
- **Content is separate from presentation:** all copy and data live in typed
  modules in `src/content/` (`site`, `projects`, `experience`, `skills`,
  `certifications`). Components render; they don't hold facts.
- Server components by default; `"use client"` only where needed (Navbar menu
  and scroll spy, Projects toggle, FadeIn, Reveal, CursorGlow).
- `/resume` redirects to the PDF (`next.config.ts`); custom `app/not-found.tsx`.
- SEO: canonical URL, Person JSON-LD in `layout.tsx`, generated OG image and
  favicons (`opengraph-image.tsx`, `icon.tsx`, `apple-icon.tsx`).
- External links: `target="_blank"` links include `<NewTab />` (screen-reader
  "opens in a new tab"); `Button` does this automatically when `external`.
- Shared primitives: `Section`, `SectionHeading`, `Card`, `Button`, `Icons`,
  `visuals` (DetectionMock, RuntimeMock, StatTile), `Reveal`.
- Tailwind v4: animation classes used with variants must be declared with
  `@utility` (see `box-in`, `bar-grow`). Tailwind's `scale-*` uses the
  `scale` property, not `transform`.
- No new dependencies without a clear reason.

## Before handing back
`npm run lint`, `npx tsc --noEmit`, `npm run build`, then check desktop
(1440px) and mobile (390px) screenshots, with no horizontal overflow and no
console errors. When previewing locally, kill old `next start`/`next-server`
processes first or stale CSS will load.

## Git
Ryan commits as `ryannlle <ryankle71@gmail.com>`, with no Claude co-author
line and no Claude attribution. Work on a branch; Ryan merges to `main`
after checking the Vercel preview.
