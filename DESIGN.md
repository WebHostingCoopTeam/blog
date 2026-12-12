---
name: Webhosting.coop Tech Blog
description: Clean, technical, and cooperative design system for WHCtechBlog
colors:
  primary-50: "#f0f7fc"
  primary-100: "#dcecf8"
  primary-200: "#b9d9f1"
  primary-300: "#84bde7"
  primary-400: "#3898e0"
  primary-500: "#005a9c"
  primary-600: "#00467a"
  primary-700: "#003a66"
  primary-800: "#002e52"
  primary-900: "#07223b"
  primary-950: "#041526"
  accent-50: "#fff6ed"
  accent-100: "#ffead5"
  accent-200: "#ffd1aa"
  accent-300: "#ffb074"
  accent-400: "#f58220"
  accent-500: "#d95d16"
  accent-600: "#b84a0c"
  accent-700: "#94390c"
  accent-800: "#782e12"
  accent-900: "#622712"
  accent-950: "#361106"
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
  headline:
    fontFamily: "Raleway, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 700
  body:
    fontFamily: "Raleway, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
  label:
    fontFamily: "Raleway, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 500
rounded:
  sm: "4px"
---

## Overview

The **Webhosting.coop Tech Blog** (`WHCtechBlog`) uses a clean, technical, and cooperative visual language built on Tailwind CSS v4 and Next.js 15. It pairs structured, readable layouts with WebHosting.coop's signature blue (`#0071bb`) as the primary interactive color and orange (`#f58220`) reserved strictly as a high-contrast accent. Both light and dark themes are supported via `next-themes`.

## Colors

Defined in `css/tailwind.css` under `@theme`:

- **Primary (WebHosting.coop Blue):** `primary-500` (`#0071bb`) is the default link, focus-ring, and primary interactive color, stepping to `primary-600` (`#0060a0`) on hover and `primary-400` (`#38bdf8`) / `primary-300` (`#93c5fd`) for dark-mode legibility.
- **Accent (WebHosting.coop Orange):** `accent-500` (`#f58220`) and `accent-600` (`#df6b26`) are reserved for high-contrast accents and callouts—never as a competing primary surface color.
- **Neutrals:** `gray-50` through `gray-950` in `oklch` provide cool-tinted neutral surfaces, borders (`gray-200` default border color), and body text.

## Typography

- **Primary Typeface:** `Raleway` loaded via `next/font/google` (`--font-raleway`, weights `300`–`800`) with `ui-sans-serif, system-ui, sans-serif` fallback.
- **Scale & Prose:** Long-form articles use `@tailwindcss/typography` (`.prose`) with `primary-500` / `primary-600` links and custom line-height tokens (`--line-height-11` through `--line-height-14` for `2.75rem`–`3.5rem`).

## Layout

- **Container:** Centered `SectionContainer` layout with generous horizontal padding and responsive breakpoints (`sm`, `md`, `lg`, `xl`).
- **Structure:** Sticky/top `Header` with `WHCtechBlog` branding, `headerNavLinks`, `SearchButton`, `ThemeSwitch`, and `MobileNav`; main content area; and `Footer` with social links.

## Elevation & Depth

- Flat, border-and-whitespace hierarchy. Surfaces rely on `gray-200` (light) / `gray-700`–`gray-800` (dark) hairline borders and subtle background shifts rather than heavy drop shadows.

## Shapes

- Crisp, restrained corners (`--radius-sm` on focus rings, standard Tailwind radii on cards and tags).
- Focus-visible rings use a `2px solid` outline in `primary-500` (`#0071bb`) on `a` and `button` elements.

## Components

- **Header & Navigation:** `components/Header.tsx`, `components/MobileNav.tsx`, `components/ThemeSwitch.tsx`, `components/SearchButton.tsx`
- **Content & Cards:** `components/Card.tsx`, `components/Tag.tsx`, `components/PageTitle.tsx`, `components/MDXComponents.tsx`
- **Layout:** `components/SectionContainer.tsx`, `components/LayoutWrapper.tsx`, `components/Footer.tsx`

## Do's and Don'ts

- **Do** keep `primary-500` (`#0071bb`) as the primary interactive and link color, and reserve `accent-500` (`#f58220`) strictly for high-contrast accents.
- **Do** maintain `light` and `dark` mode contrast across all prose, code blocks, and UI controls.
- **Don't** introduce competing brand palettes, heavy drop shadows, or decorative gradients that dilute the clean technical reading experience.
