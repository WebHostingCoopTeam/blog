import 'css/tailwind.css'
// Self-hosted Raleway (variable, weights 100-900, font-display: swap).
// Previously next/font/google fetched the font from Google at build
// time, which broke the GitHub Pages deploy; Fontsource ships the
// woff2 files in node_modules so the build needs no network fetch.
// css/tailwind.css points --font-raleway at 'Raleway Variable'.
import '@fontsource-variable/raleway'
import 'pliny/search/algolia.css'
import 'remark-github-blockquote-alert/alert.css'

import { Analytics, AnalyticsConfig } from 'pliny/analytics'
import { SearchProvider, SearchConfig } from 'pliny/search'
import Header from '@/components/Header'
import SectionContainer from '@/components/SectionContainer'
import Footer from '@/components/Footer'
import siteMetadata from '@/data/siteMetadata'
import { themeInitScript } from '@webhostingcoop/whc-theme/presets'
import { ThemeProvider } from '@webhostingcoop/whc-theme/react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const basePath = process.env.BASE_PATH || ''

  return (
    <html lang={siteMetadata.language} className="scroll-smooth font-sans" suppressHydrationWarning>
      <head>
        {/* No-FOUC: whc-theme stamps the resolved preset (data-theme,
            .dark class, --whc-* variables) on <html> before first paint;
            suppressHydrationWarning above covers those attributes. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <link
        rel="apple-touch-icon"
        sizes="76x76"
        href={`${basePath}/static/favicons/apple-touch-icon.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${basePath}/static/favicons/favicon-32x32.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={`${basePath}/static/favicons/favicon-16x16.png`}
      />
      <link rel="manifest" href={`${basePath}/static/favicons/site.webmanifest`} />
      <link
        rel="mask-icon"
        href={`${basePath}/static/favicons/safari-pinned-tab.svg`}
        color="#0c719e"
      />
      <meta name="msapplication-TileColor" content="#083f59" />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f8f7f4" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#121417" />
      <link rel="alternate" type="application/rss+xml" href={`${basePath}/feed.xml`} />
      <body className="bg-bg text-body antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
          <SearchProvider searchConfig={siteMetadata.search as SearchConfig}>
            <Header />
            <SectionContainer>
              <main className="mb-auto">{children}</main>
            </SectionContainer>
            <Footer />
          </SearchProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
