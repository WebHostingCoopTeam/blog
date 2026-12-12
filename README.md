# WebHosting.coop Tech Blog

Engineering notes, infrastructure updates, and technical writing from the
[WebHosting.coop](https://webhosting.coop) team — cooperative-owned
infrastructure, documented in the open.

- **Live site:** https://blog.webhosting.coop
- **Main site:** https://webhosting.coop
- **Developer docs:** https://dev.webhosting.coop
- **Contact:** tech@webhosting.coop

## Stack

- [Next.js 15](https://nextjs.org/) (App Router) with React 19, exported as a
  static site
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Contentlayer2](https://github.com/timlrx/contentlayer2) + MDX for posts and
  author profiles, with [pliny](https://github.com/timlrx/pliny) utilities
  (search, RSS, MDX plugins)
- [`@webhostingcoop/whc-theme`](https://github.com/WebHostingCoopTeam/whc-theme)
  for the shared WebHosting.coop brand: design tokens, theme presets and
  chooser, and the cross-site header/footer chrome (wired up in
  `css/tailwind.css`, `app/layout.tsx`, `components/Header.tsx`, and
  `components/Footer.tsx`)

## Development

Prerequisites:

- Node.js **>= 20** (CI uses Node 24; see `engines` in `package.json`)
- pnpm **12.29.0**, pinned via the `packageManager` field in `package.json` —
  `corepack enable` will pick it up automatically

```sh
git clone https://github.com/WebHostingCoopTeam/blog.git
cd blog
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Content and layout live-reload as you edit `data/`,
`app/`, `components/`, and `layouts/`.

Other scripts: `pnpm build` (production build), `pnpm serve` (serve the
production build), `pnpm analyze` (bundle analysis).

## Writing a post

Posts are MDX files under `data/blog/` (nested folders give nested routes).
Frontmatter fields are defined in `contentlayer.config.ts`:

```mdx
---
title: 'My post title'
date: '2026-12-12'
tags: ['infrastructure', 'nextjs']
draft: false
summary: 'One or two sentences shown in listings and search results.'
authors: ['joshcox']
---

Post body in Markdown/MDX…
```

- `title` and `date` are required; `tags`, `lastmod`, `draft`, `summary`,
  `images`, `authors`, `layout`, `bibliography`, and `canonicalUrl` are
  optional.
- `authors` entries are file names (without extension) in `data/authors/`;
  `default` is used when none are listed. Add an author by creating
  `data/authors/<slug>.mdx` with `name`, `avatar`, `occupation`, `company`,
  and optional social links in its frontmatter.
- Images and other static assets go in `public/static/` and are referenced by
  root-relative path (e.g. `/static/images/example.jpg`).
- Set `draft: true` to keep a post out of production builds.

Site-wide settings live in `data/siteMetadata.js` (title, description, site
URL, contact email, GitHub org), navigation in `data/headerNavLinks.ts`, and
the projects page entries in `data/projectsData.ts`. Only add social links
there that are real WebHosting.coop accounts — unset fields render no icon.

## Build and deploy

The site is a static export deployed to GitHub Pages:

```sh
EXPORT=1 UNOPTIMIZED=1 pnpm build   # writes ./out (plus RSS via postbuild)
```

- Pushing to `main` runs [`.github/workflows/pages.yml`](.github/workflows/pages.yml),
  which builds with `EXPORT=1 UNOPTIMIZED=1` and deploys `./out` to GitHub
  Pages. `BASE_PATH` comes from `actions/configure-pages` (empty at the
  custom-domain root).
- The custom domain is `blog.webhosting.coop`, carried by
  [`public/CNAME`](public/CNAME) in the exported artifact — do not remove or
  rename it.
- Pull requests run [`.github/workflows/ci.yml`](.github/workflows/ci.yml),
  which performs the same static-export build without deploying.

Because the deployed site is fully static, server-side features (the pliny
newsletter API route, comment providers, analytics) only work if a provider is
actually configured via environment variables — see `.env.example`. None are
configured for the Pages deployment today, so no newsletter form or comment
widget is rendered.

## Repository layout

| Path | What it holds |
| --- | --- |
| `app/` | Next.js routes (`/`, `/blog`, `/tags`, `/projects`, `/about`, RSS, sitemap, robots) |
| `components/`, `layouts/` | UI components and post/listing layouts |
| `data/blog/`, `data/authors/` | MDX posts and author profiles |
| `data/siteMetadata.js` | Site title, description, URLs, and contact info |
| `css/` | Tailwind entry (imports whc-theme) and Prism styles |
| `public/` | Static assets, including `CNAME` for the custom domain |
| `contentlayer.config.ts` | Content schema and MDX remark/rehype pipeline |
| `next.config.js` | Next.js config, CSP/security headers, static-export switches |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the
[Code of Conduct](CODE_OF_CONDUCT.md). Report security issues per
[SECURITY.md](SECURITY.md), not as public issues. Account, billing, and
hosting support belong at https://webhosting.coop/support, not in this repo's
issue tracker.

## License and origins

MIT — see [LICENSE](LICENSE). This blog started from Timothy Lin's
[Tailwind Next.js Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog)
template and has since been adapted for WebHosting.coop (whc-theme branding,
Pages deployment, cooperative content); the upstream copyright notice is
retained in `LICENSE`.
