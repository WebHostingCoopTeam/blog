---
name: Webhosting.coop Tech Blog (blog.webhosting.coop)
description: Read-mode site deltas over the shared WHC theme — engineering notes, member-owned.
# Frontmatter tokens below are blog-local OVERRIDES only. Brand tokens
# (primary/accent scales, ink/text/bg/surface/border, Raleway, radii,
# shadow, gradient) are owned by @webhostingcoop/whc-theme; its DESIGN.md
# is the grand source of truth:
# https://github.com/WebHostingCoopTeam/whc-theme/blob/main/DESIGN.md
colors:
  dark-bg: "#121417"
  dark-text: "#f4f4f5"
  gray-50: "oklch(0.985 0.002 247.839)"
  gray-100: "oklch(0.967 0.003 264.542)"
  gray-200: "oklch(0.928 0.006 264.531)"
  gray-300: "oklch(0.872 0.01 258.338)"
  gray-400: "oklch(0.707 0.022 261.325)"
  gray-500: "oklch(0.551 0.027 264.364)"
  gray-600: "oklch(0.446 0.03 256.802)"
  gray-700: "oklch(0.373 0.034 259.733)"
  gray-800: "oklch(0.278 0.033 256.848)"
  gray-900: "oklch(0.21 0.034 264.665)"
  gray-950: "oklch(0.13 0.028 261.692)"
typography:
  display:
    fontFamily: "Raleway, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Raleway, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
  label:
    fontFamily: "Raleway, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 600
rounded:
  card: "12px"
  chip: "6px"
components:
  tag-chip:
    rounded: "{rounded.chip}"
    padding: "2px 10px"
  login-cta:
    rounded: "4px"
    padding: "4px 14px"
---

# Design System: Webhosting.coop Tech Blog

## Overview

**Creative North Star: "The Cooperative Ledger"**

This file records only what is specific to the blog at
[blog.webhosting.coop](https://blog.webhosting.coop/). Everything brand-level —
the WHC blues, the amber-to-copper accent ramp, Raleway, radii, the brand
gradient, shared header/footer chrome, and theme presets — is defined once in
[`@webhostingcoop/whc-theme`](https://github.com/WebHostingCoopTeam/whc-theme),
whose `DESIGN.md` is the grand source of truth. When this file and the theme
disagree on a brand token, the theme wins; fix it there, not here. This file
completely replaces the blog's previous standalone DESIGN.md (which described
a hand-rolled cobalt/copper palette in `css/tailwind.css`); the still-true
facts from it — reading-first layout, flat border hierarchy, prose treatment —
are carried forward below.

The blog is a **Read** surface: members, developers, and sysadmins reading
engineering notes from the team that runs the infrastructure. Ambition here is
precision and restraint — scannable post lists, comfortable long-form articles
with code, math, and citations, and honest cooperative voice over marketing
gloss. The shared theme chooser offers six presets (`whc-light`, `whc-dark`,
`parchment`, `solarized`, `oled`, `copper-ember`); first visits follow
`prefers-color-scheme` (WHC Light vs WHC Dark) and a picked preset
persists across `*.webhosting.coop` via the theme package.

**Key Characteristics:**

- Reading comfort first: capped measure, generous leading, quiet chrome.
- Brand color is rationed — links, focus, tags, and chrome accents; never
  large competing surfaces.
- Flat, border-and-whitespace hierarchy; shadows only as hover feedback.
- Dark mode is a designed state, not an inversion: `.dark` class semantics
  shared across WHC sites.

## Colors

Brand palette comes from the theme package (`primary` WHC blues anchored on
`#0c719e`/`#083f59`, `accent` amber `#efa649` ramping to copper `#f58220` /
`#d95d16`, warm off-white background `#f8f7f4`, text `#333`). Blog-local
overrides are only the neutral `gray` scale (cool oklch ramp, frontmatter
above) and the dark-mode ground (`dark-bg` / `dark-text`).

### Primary

- **WHC Blue** (`primary-500`, theme token): links, focus rings, caret,
  selection tint, tag text. Hover deepens to `primary-600`; in dark mode
  links lighten to `primary-400` for legibility on `dark-bg`.
- **Deep WHC Blue** (theme `--whc-primary-deep`): the package TopBar and
  Footer surfaces; the brand gradient itself is a theme token, not a
  blog-local surface.

### Secondary

- **Amber** (`accent-400`, theme token): small signals only — chrome
  hover accents (package-owned), the footer tagline. Amber is a signal,
  not a surface.
- **Copper** (`accent-500`/`600`, theme tokens): saturated end of the accent
  ramp, reserved for small high-contrast marks; body-size accent text uses
  `accent-700` on light backgrounds to hold contrast.

### Neutral

- **Warm Paper** (theme `--whc-bg`): page background under the light
  presets (`bg-bg` on `<body>`); cards sit on white above it.
- **Dark Ground** (`dark-bg` override): blog card/surface ground under
  the dark presets, whose `--whc-bg` repaints the page itself;
  `gray-900` card surfaces.
- **Cool Gray ramp** (frontmatter overrides): borders (`gray-200` light /
  `gray-800` dark), dividers, secondary text (`gray-500`–`600` light /
  `gray-400` dark), headings (`gray-900` / `gray-100`).

### Named Rules

**The One Gradient Rule.** No blog-local gradient surfaces; chrome
surfaces are package-owned. Everything blog-local is flat color,
borders, and whitespace.

**The Rationed Accent Rule.** Amber/copper stays under roughly a tenth of any
screen — a rule, a button, a tagline. If a layout needs more warmth, it needs
better hierarchy instead.

## Typography

**Display/Body Font:** Raleway (self-hosted via
`@fontsource-variable/raleway`, exposed as `--font-raleway`, variable
weights covering 300–800; the theme's `--whc-font-sans` consumes it,
falling back to Helvetica Neue/Arial/sans-serif)

**Character:** One family, weight-driven hierarchy. Raleway's geometric-humanist
forms keep dense technical writing friendly without going soft; code, KaTeX,
and citations keep their own faces inside prose.

### Hierarchy

- **Display** (700, `text-3xl`→`md:text-5xl`, tight tracking): page titles
  ("Latest", tag and blog indexes).
- **Headline** (700, `text-2xl`, tight tracking): post titles in lists and
  cards; balanced wrapping.
- **Body** (400, prose scale, measure capped near 65–68ch in lists and
  articles): summaries and long-form articles via `@tailwindcss/typography`.
- **Label** (600, `text-sm`/`text-xs`): dates (tabular numerals), nav links,
  tags, "Read more" affordances, the uppercase hero eyebrow.

### Named Rules

**The Measure Rule.** Running text never spans the full container; lists and
prose cap near 68ch even though chrome is edge-to-edge.

## Layout

Edge-to-edge chrome, contained reading column. The package `TopBar`,
`Header`, and `Footer` (all `site="blog"`) span the viewport; content
sits in a centered container
(`max-w-(--breakpoint-2xl)`, padding `px-4 sm:px-6 lg:px-8 xl:px-12`). Post
lists divide with hairlines (`gray-200/80` light, `gray-800` dark) and
generous vertical rhythm (`py-10` per post); on `xl` the date becomes a
left rail column. Cards flow 1→2→3 columns (`md`/`lg`). The home hero banner
(21:9, min-height stepped by breakpoint) appears on `/` only, below the
package header. Blog-local navigation (`/blog`, `/tags`, `/projects`,
`/about`) plus search ride in the header's `localNav` slot alongside the
unified cross-site nav; the package header's own menu button collapses
nav on mobile. The footer sits full-width below the reading column.

## Elevation & Depth

Flat by default. Depth is conveyed by hairline borders and the paper/white
(or dark-ground/`gray-950`) tonal step, not shadows. The single exception is
card hover, where border color deepens toward `primary-300`/`primary-700`
and a soft shadow lifts the card as state feedback. The theme's
`shadow-whc` is available but unused on reading surfaces.

## Shapes

Restrained corners: cards and the hero use 12px (`rounded-xl`), tag chips 6px,
focus rings a 2px `primary-500` outline with 2px offset
and small radius. No pill buttons, no decorative blobs or gradient meshes;
the logo (the package `assets/new-logo.svg`, passed as `logoSrc`) is never recolored.

## Components

Shared cross-site chrome comes from `@webhostingcoop/whc-theme` with
`site="blog"`: `TopBar`, `Header` (with the `ThemeChooser`), and `Footer`,
wired in `components/Header.tsx` / `components/Footer.tsx` with the
package logos (`assets/new-logo.svg` / `assets/new-footer-logo.svg` via
`?url` imports — plain `.svg` imports here are SVGR components). The
chooser's presets, `ThemeProvider`, and no-FOUC `themeInitScript` are
wired in `app/layout.tsx`; dark presets add `.dark` to `<html>`, which
the package's Tailwind v4 entry keys the `dark:` variant to. Blog-local
nav, search, social icons, and the home hero integrate through the
chrome's `localNav` slots rather than forking it. Components below are
the blog-specific deltas.

### Navigation

- **TopBar (package):** phone, Townhall/Blog cross-site links, and the
  dashboard login on the deep brand surface.
- **Header (package):** logo, unified main-site nav (Hosting /
  Membership / About / Contact on webhosting.coop) plus cross-site
  links, then the blog-local slot (`/blog`, `/tags`, `/projects`,
  `/about`, search), and the theme chooser. Page ground and text follow
  the active preset (`bg-bg` / `text-body` on `<body>`).

### Chips

- **Tag chip:** 6px radius, `primary-50` tint with `primary-200` border and
  `primary-700` text; hover deepens tint and border. Dark: translucent
  `primary-900` fill, `primary-300` text. The theme scale ends at 900 —
  there is no `primary-950`; do not invent one locally.

### Cards / Containers

- **Corner style:** 12px. **Background:** white / `gray-900` at 60% in dark.
- **Border:** `gray-200` / `gray-800`, deepening on hover with soft shadow.
- **Internal padding:** 24px; title headline, prose description, primary
  "learn more" link.

### Article Prose

- Links `primary-500`, hover `primary-600` (dark: hover `primary-400`),
  with underline offset so the affordance is not color alone; inline code
  tinted `primary-600`; headings bold with tight tracking. Selection is
  `primary-100` on `primary-900` text (dark: `primary-800` / `primary-50`).

### Footer

- Package footer on the deep brand surface: logo and cooperative blurb,
  unified nav, cross-site links, phone, and dashboard login. The
  blog-local slot carries the social icons, local links, the cooperative
  explainer link, and the accent tagline "Internet ran & member owned."

## Do's and Don'ts

### Do:

- **Do** take every brand token from `@webhostingcoop/whc-theme`; add blog
  overrides here and in `css/tailwind.css` only for neutrals, dark ground,
  and reading-specific values.
- **Do** keep dark mode legible as its own design: `primary-400` links,
  `gray-400` secondary text, hairlines at `gray-800`.
- **Do** keep focus visible everywhere: 2px `primary-500` outline, 2px
  offset, on links and buttons in both themes.
- **Do** link outward to the cooperative (main site, explainer, dashboard
  login) from chrome; the blog is one room in a shared house.

### Don't:

- **Don't** reintroduce hand-rolled brand hex values (the old cobalt
  `#005a9c` / copper scale) in CSS, components, or this file's frontmatter.
- **Don't** import the theme's `base.css` here: it is the unlayered
  supplement for non-Tailwind consumers and would override dark-mode and
  prose styles. The Tailwind v4 entry is the only theme import.
- **Don't** use amber/copper as a large surface, body text color, or
  competing primary; it is a signal accent.
- **Don't** widen prose measure, drop the underline affordance, or trade
  hairline hierarchy for drop shadows on reading surfaces.
