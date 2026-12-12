interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'WebHosting.coop',
    description: `Our main website and front door: cooperative web hosting with
    website, cloud, dedicated, and enterprise plans, domain names, and real
    human support. Rebuilt on modern Next.js in December 2026.`,
    imgSrc: '/static/images/internet-coop-hero.jpg',
    href: 'https://webhosting.coop',
  },
  {
    title: 'Townhall',
    description: `The cooperative's community governance home: members discuss,
    propose, and vote, with a transparent ledger of decisions. Open source and
    built in the open on GitHub.`,
    imgSrc: '/static/images/internet-cooperative-art.jpg',
    href: 'https://github.com/WebHostingCoopTeam/townhall',
  },
  {
    title: 'Developer Docs',
    description: `Step-by-step guides for setting up a local development
    environment on Windows, macOS, or Linux, working on our theme and sites,
    and running the HestiaNG panel locally so you can theme it.`,
    imgSrc: '/static/images/internet-cooperative-banner.jpg',
    href: 'https://dev.webhosting.coop',
  },
  {
    title: 'whc-theme',
    description: `One shared wardrobe for every WebHosting.coop site: colors,
    logo, header, footer, and a theme chooser with light, dark, and fun
    presets that follows you from site to site. Published on npm as
    @webhostingcoop/whc-theme.`,
    imgSrc: '/static/images/internet-cooperative-art.jpg',
    href: 'https://github.com/WebHostingCoopTeam/whc-theme',
  },
  {
    title: 'HestiaNG Control Panel',
    description: `Our fork of the Hestia control panel with a modern Next.js
    interface, wearing the full WebHosting.coop theme: our colors, logo,
    friendly login, and theme chooser included.`,
    imgSrc: '/static/images/hestiang-panel.png',
    href: 'https://github.com/HestiaNG/hestiacp',
  },
  {
    title: 'HestiaNG Example Theme',
    description: `A generic, copyable example theme showing how anyone can
    customize the HestiaNG panel: every variable documented, light and dark
    variants, and a preview you can run locally.`,
    imgSrc: '/static/images/internet-cooperative-art.jpg',
    href: 'https://github.com/HestiaNG/hestia-ng-theme-example',
  },
  {
    title: 'This Blog',
    description: `News, stories, and notes from the cooperative, including how
    we rebuilt all of these sites in one very long night with an AI agent.`,
    imgSrc: '/static/images/internet-cooperative-banner.jpg',
    href: 'https://github.com/WebHostingCoopTeam/blog',
  },
]

export default projectsData
