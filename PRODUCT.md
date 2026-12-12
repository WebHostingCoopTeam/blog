# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary readers are Webhosting.coop members, developers, and sysadmins following engineering and infrastructure updates.

## Product Purpose

The Webhosting.coop Tech Blog (`WHCtechBlog`, `https://blog.webhosting.coop/`) publishes engineering notes, infrastructure updates, and technical writing from the Webhosting.coop team. Success means readers can quickly find, read, and reference technical posts, projects, and tags with clarity.

## Positioning

Cooperative-owned infrastructure and transparent engineering notes—authentic technical writing from the team running the infrastructure, rather than corporate marketing.

## Operating Context

- Content is authored in MDX under `data/blog/` and `data/authors/`, built with Next.js 15 and Contentlayer2.
- Primary navigation covers `/`, `/blog`, `/tags`, `/projects`, and `/about`.
- Readers browse by recency, tags, or search, and read long-form technical articles with code blocks, math (KaTeX), and citations.

## Capabilities and Constraints

- Preserve the existing Next.js 15 + Contentlayer2 MDX publishing workflow (`data/blog/`, `data/authors/`, `data/siteMetadata.js`).
- Support the shared `@webhostingcoop/whc-theme` presets and chooser (six presets; first visit follows the OS color scheme, a picked preset persists across `*.webhosting.coop`).
- Maintain existing routes (`/`, `/blog`, `/tags`, `/projects`, `/about`) and RSS/sitemap/SEO metadata.

## Brand Commitments

- Name: **Webhosting.coop Tech Blog** (`WHCtechBlog`)
- Contact & repo: `tech@webhosting.coop`, `https://github.com/WebHostingCoopTeam/blog`
- Logo assets come from `@webhostingcoop/whc-theme` (`assets/new-logo.svg` / `assets/new-footer-logo.svg`); `public/static/images/logo.png` remains the site logo metadata.

## Evidence on Hand

- Existing blog posts in `data/blog/`, author profiles in `data/authors/`, and project entries in `data/projectsData.ts`.
- Do not fabricate testimonials, metrics, or external press.

## Product Principles

1. **Transparency over polish-for-its-own-sake:** Write and present engineering work honestly, as a cooperative team sharing real infrastructure notes.
2. **Reading comfort first:** Prioritize scannability, clear typography hierarchy, and comfortable long-form reading in both light and dark modes.
3. **Workflow continuity:** Keep the MDX + Contentlayer2 authoring pipeline intact so publishing stays effortless.

## Accessibility & Inclusion

- Support the whc-theme light and dark preset families, defaulting to the OS color scheme on first visit.
- Maintain accessible reading contrast, keyboard navigation, and semantic HTML structure across all blog and index pages.
