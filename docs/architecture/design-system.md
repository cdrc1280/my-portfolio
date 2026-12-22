# Design system ("Engineering spec sheet")

Graphite, near-white text, one blueprint-cobalt accent. Monospace headings and labels, a clean grotesk for reading.
Square corners, hairline boxes instead of shadows, a static drafting grid behind the content. Dark (graphite) by
default with a persisted light/dark toggle; light is a cool drafting paper. Admin and login use the same tokens,
denser.

- **Tokens** live in `resources/css/app.css`. `--primary` is the single accent (CTAs, links, focus rings, active
  states): `#578ffb` on graphite, a deeper `#025cfe` on paper so text keeps 4.5:1. Body copy uses
  `--muted-foreground`, headings `--foreground`. `--border` is the hairline; `--border-strong` (= `--input`) is the
  edge of controls. `--destructive` is for errors and delete actions, `--warning` (amber) only for dots and icons
  (limited availability, to-dos, warning toasts), never for text. Components never hardcode colours: no
  Tailwind palette classes (`red-600`, `neutral-200` …); overlays use `bg-background/80`.
- **Type:** `font-display` and `font-mono` are both JetBrains Mono. `font-display` (headings, big numbers) gets weight
  500 and -0.035em tracking from a base rule; utilities on the element still win. Mono headings run about one size
  smaller than a serif would (hero `text-4xl`→`6xl`, section h2 `text-3xl`→`4xl`, card titles `text-lg`/`xl`).
  Hanken Grotesk (`font-sans`) for body and UI. Labels, running heads and metadata are mono caps
  (`font-mono text-xs uppercase tracking-[0.08em]`). Fonts load from Bunny; the heading mono is preloaded with
  `display=optional` so headlines never re-wrap. No italics (accent words are just `text-primary`).
- **Shape:** every radius is 0 (`rounded-full` stays for avatars and dots). There are no drop shadows: `shadow-xs/sm`
  render nothing, `shadow-md`+ is a second 1px edge in `--border-strong` (floating menus, dragged rows).
- **Primitives** are ours in `components/ui/` (ex-shadcn, Radix underneath). Buttons have mono caps labels:
  `default` accent → foreground on hover, `secondary` foreground → accent, `outline` strong edge that fills in,
  `destructive` red outline. Focus is a 2px accent outline, offset 2px, never a soft halo
  (`focus-visible:outline-2 focus-visible:outline-solid`: in Tailwind 4 `outline-none` also sets the style to none,
  so the `outline-solid` is required). Cards are plain hairline boxes with mono caps titles; badges and tech tags
  are mono caps in square boxes.
- **Spec patterns** (`components/content/section.tsx`, `spec-list.tsx`):
  - `Section`: an opaque `surface` sheet with a title bar (`[01] FEATURED WORK` on the left, `ALL PROJECTS →` on the
    right), then the h2 and content. Sections number themselves through the `section` CSS counter that `main`
    resets; un-numbered labels read `// about` (`SectionLabel`).
  - `specBox`: the box for services, habits, steps, engagement types and testimonials; the edge turns to the accent
    on hover. Project cards are spec boxes with a mono header strip (period, private client).
  - `SpecList`: a datasheet table (mono caps keys in a ruled column, values on the right), used for the home hero
    (status, note, location, timezone) and the case-study facts (role, timeline, stack). Empty rows are skipped.
  - The current nav item sits in accent brackets (`[PROJECTS]`); case-study jump links are square `#` chips.
- **Case studies:** Problem → My role → Architecture → Key decisions → Challenges → Results → Screenshots → Client
  feedback from the CMS fields; empty sections are skipped.
- **Admin:** mono page titles (`PageHeader`) and big numbers; panels (`AdminSplit`, `BentoTile`) are hairline boxes
  with a mono caps title bar; stat links turn their edge to the accent on hover; the active sidebar item has an
  accent bar.
- **Phone menus:** both the public menu (`site-header.tsx`) and the admin sidebar sheet (`app-sidebar.tsx`,
  `nav-main.tsx` via `useSidebar().isMobile`) open full width up to `max-w-sm`: name and a square close button on
  top, numbered rows (public pages, or admin groups) with an accent left edge on the current page, and the main
  action in a footer strip. The sheet overlay is `bg-background/80`, not black.
- **Touch targets:** at least 24px. Small text links and controls (`actionLink`, project card links, checkbox,
  switch) grow their hit area with an absolute `::before`/`::after` instead of padding, so the layout doesn't move.
- **Backdrop and motion:** `GridBackdrop` is a static SVG drafting grid (24px cells, a stronger line every 120px, in
  `--border`) that fades out towards the bottom. On fine pointers (not with reduced motion) a second grid in
  `--primary` shows through a radial mask that follows the cursor (`--spot-x/y`, one rAF-throttled `pointermove`
  listener). Headline words rise into place and sections fade up
  as they enter: plain CSS (`[data-reveal]`, `.reveal-word`, `.draw-in`, IntersectionObserver in `reveal.tsx`); no
  animation library on public pages. With `prefers-reduced-motion` nothing animates. First-screen content uses
  `<Reveal immediate>` (a CSS animation on load, no JavaScript), so server-rendered text is never hidden until
  hydration. The largest first-screen text (the home bio, the `PageIntro` lead) doesn't fade at all: an element animating from
  transparent doesn't count for LCP until it shows, which pushed home's LCP to 5.5 s on a throttled phone.
- **Brand assets:** the strata mark (`app-logo-icon.tsx`, `LOGO_STRATA`) in `currentColor` in the app;
  `favicon.svg`/`.ico` and `apple-touch-icon.png` are cobalt strata on a graphite square. Share cards
  (`RenderShareCardAction`, JetBrains Mono from `resources/fonts/og`) are graphite with the drafting grid, a cobalt
  `// label` and the mark. Bump the action's `VERSION` after changing the card design.
- **Bundle:** `vite.config.ts` puts npm code public pages use in `vendor`, shared app code in `shared`, and anything
  only the CMS reaches (traced from the public entries' static imports) in `admin`, so public visitors never
  download admin code. The admin sidebar shell is also lazy-loaded inside `layouts/admin-layout.tsx`.

### Contrast (WCAG 2.1)

| Pair | Light | Dark |
|---|---|---|
| foreground on background | 16.4:1 | 15.3:1 |
| muted-foreground on background / muted | 6.2 / 5.6:1 | 7.6 / 6.5:1 |
| primary on background / card | 4.8 / 5.1:1 | 6.0 / 5.8:1 |
| primary-foreground on primary | 5.1:1 | 6.0:1 |
| destructive on background | 5.6:1 | 6.4:1 |
| border-strong (controls) on background / card | 3.6 / 3.8:1 | 3.7 / 3.5:1 |

Never put `text-primary` on a `bg-primary/10` tint: in light mode it drops below 4.5:1. Use a solid accent fill with
`text-primary-foreground` instead.


## Forms and errors

- **Fields** use `FormField` (`components/form/form-field.tsx`): label, required marker, the input, a hint and the
  inline error. Required fields pass `required`, which shows the marker and sets `aria-required`.
- **Never the browser's own validation:** every `<form>` sets `noValidate`. Errors come from the server's Data rules and
  appear inline under each field.
- **Fallbacks:** a form submit that fails for a non-validation reason (rate limit, expired session, upload too large,
  server error) returns to the page with an error toast (`App\Shared\Exceptions\FriendlyErrorResponse`). A page load
  shows the themed error page. A React rendering crash shows a recovery screen (`AppErrorBoundary`), and a network
  failure shows a toast (`useHttpErrorFallback`).
- **Toasts:** Sonner, top right below the sticky header, 5 seconds, with a close button. Each is a flat panel with a hairline
  edge, a coloured left rule and icon per type (accent success, red error, amber warning, neutral info), styled in `app.tsx`. A repeated
  flash toast (same type and message) replaces the one on screen instead of stacking.
