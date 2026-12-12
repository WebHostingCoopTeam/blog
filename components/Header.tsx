'use client'

import { usePathname } from 'next/navigation'
import { Header as WhcHeader, TopBar } from '@webhostingcoop/whc-theme/chrome'
import logoUrl from '@webhostingcoop/whc-theme/assets/new-logo.svg?url'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import SearchButton from './SearchButton'

/*
 * Cross-site chrome (TopBar + Header, including the ThemeChooser) comes
 * from @webhostingcoop/whc-theme with site="blog"; only the blog-local
 * nav, search, and the home hero live here, passed through the
 * localNav slot rather than forking the shared header.
 */
const Header = () => {
  const pathname = usePathname()

  const localNav = (
    <>
      {headerNavLinks
        // '/' is the logo; '/about' would duplicate the unified nav's About
        .filter((link) => link.href !== '/' && link.href !== '/about')
        .map((link) => (
          <Link key={link.title} href={link.href}>
            {link.title}
          </Link>
        ))}
      <SearchButton />
    </>
  )

  return (
    <div className="w-full">
      <TopBar site="blog" />
      <WhcHeader site="blog" logoSrc={logoUrl} localNav={localNav} />

      {/* Internet Cooperative Hero Banner inside max-width container (home only) */}
      {pathname === '/' && (
        <div className="mx-auto w-full max-w-(--breakpoint-2xl) px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="bg-primary-900 my-6 overflow-hidden rounded-xl border border-gray-200/90 dark:border-gray-800">
            <div className="relative aspect-[21/9] min-h-[300px] w-full sm:min-h-[280px] md:min-h-[340px]">
              <img
                src="/static/images/internet-cooperative-banner.jpg"
                alt="Internet Cooperative - Non-Profit Web Hosting Association"
                className="h-full w-full object-cover object-center"
              />
              <div className="from-primary-900/90 via-primary-900/30 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-5 py-4 sm:px-8 sm:py-6">
                <div>
                  <p className="text-accent-300 hidden text-xs font-semibold tracking-wider uppercase sm:block">
                    Webhosting.coop
                  </p>
                  <p className="mt-0.5 text-base font-bold tracking-tight text-balance text-white sm:text-xl">
                    Cooperative Infrastructure &amp; Engineering Notes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Header
