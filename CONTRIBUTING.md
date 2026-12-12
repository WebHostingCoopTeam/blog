# Contributing to the WebHosting.coop Tech Blog

Thanks for helping improve the blog at https://blog.webhosting.coop. This repo
is one of the [WebHostingCoopTeam](https://github.com/WebHostingCoopTeam)
properties; developer documentation for all of them lives at
[dev.webhosting.coop](https://dev.webhosting.coop).

## Setup

- Node.js **>= 20** (CI uses Node 24; see `engines` in `package.json`).
- pnpm **12.29.0**, pinned via the `packageManager` field in `package.json` —
  `corepack enable` will pick it up automatically.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Writing posts

- Posts are MDX files in `data/blog/`; see the README's "Writing a post"
  section for frontmatter and author profiles (`data/authors/`).
- Put images in `public/static/` and reference them by root-relative path.
- Use `draft: true` for work in progress that should not publish yet.

## Before opening a pull request

Run the same static-export build CI and the Pages deploy use:

```sh
EXPORT=1 UNOPTIMIZED=1 pnpm build
```

- Merging to `main` deploys https://blog.webhosting.coop via GitHub Pages, so
  the build must pass. Do not remove or rename `public/CNAME` — it carries the
  `blog.webhosting.coop` custom domain.
- Keep pull requests focused; describe what changed and why.
- Never commit secrets, tokens, or `.env` files (`.env.example` is the
  template to copy from).
- By contributing you agree your contributions are licensed under MIT, the
  license of this repository (see `LICENSE`).
- Please follow the [Code of Conduct](CODE_OF_CONDUCT.md); report security
  issues per [SECURITY.md](SECURITY.md), not as public issues.
