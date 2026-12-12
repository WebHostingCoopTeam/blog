/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'WebHosting.coop Tech Blog',
  author: 'WebHostingCoopTeam',
  headerTitle: 'WHCtechBlog',
  description:
    'Engineering notes, infrastructure updates, and technical writing from the WebHosting.coop team.',
  language: 'en-us',
  // Theme presets/chooser come from @webhostingcoop/whc-theme (see app/layout.tsx)
  siteUrl: 'https://blog.webhosting.coop/',
  siteRepo: 'https://github.com/WebHostingCoopTeam/blog',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  // Only real WebHosting.coop accounts belong here. Unset social fields
  // render no footer icon (components/social-icons returns null without
  // an href), so do not add placeholder URLs for networks WHC is not on.
  email: 'tech@webhosting.coop',
  github: 'https://github.com/WebHostingCoopTeam/',
  locale: 'en-US',
  analytics: {
    // No analytics provider is configured for the GitHub Pages deployment.
    // Umami stays env-driven: set NEXT_UMAMI_ID (and allow the Umami host
    // in the CSP in next.config.js) to enable it.
    umamiAnalytics: {
      umamiWebsiteId: process.env.NEXT_UMAMI_ID,
    },
  },
  // No newsletter provider is configured, and the static Pages export
  // cannot serve the pliny newsletter API route, so no form is rendered.
  // To enable one, set a provider here and supply its credentials via
  // .env (see .env.example) on a host that can run the API route.
  newsletter: {},
  // No comment provider is configured (no giscus repo/category IDs in the
  // Pages environment), so no comment widget is rendered. To enable
  // giscus, set provider: 'giscus' with a giscusConfig populated from
  // NEXT_PUBLIC_GISCUS_* env vars; see https://giscus.app/.
  comments: {},
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`, // path to load documents to search
    },
  },
}

module.exports = siteMetadata
