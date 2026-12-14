'use client'

import { Footer as WhcFooter } from '@webhostingcoop/whc-theme/chrome'
import footerLogoUrl from '@webhostingcoop/whc-theme/assets/new-footer-logo.svg?url'
import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'

/*
 * Cross-site footer chrome comes from @webhostingcoop/whc-theme with
 * site="blog" (unified nav, cross-site links, phone, dashboard login);
 * the blog's social icons and local links ride in the localNav slot.
 */
export default function Footer() {
  const localNav = (
    <>
      <div className="[&_svg]:text-primary-100 [&_svg:hover]:text-accent-200 flex flex-wrap gap-3">
        <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={6} />
        <SocialIcon kind="github" href={siteMetadata.github} size={6} />
        <SocialIcon kind="facebook" href={siteMetadata.facebook} size={6} />
        <SocialIcon kind="youtube" href={siteMetadata.youtube} size={6} />
        <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={6} />
        <SocialIcon kind="twitter" href={siteMetadata.twitter} size={6} />
        <SocialIcon kind="bluesky" href={siteMetadata.bluesky} size={6} />
        <SocialIcon kind="x" href={siteMetadata.x} size={6} />
        <SocialIcon kind="instagram" href={siteMetadata.instagram} size={6} />
        <SocialIcon kind="threads" href={siteMetadata.threads} size={6} />
        <SocialIcon kind="medium" href={siteMetadata.medium} size={6} />
      </div>
      <Link href="/blog">Blog</Link>
      <Link href="/tags">Tags</Link>
      <Link href="/projects">Projects</Link>
      <Link href="/about">About</Link>
      <a href="https://webhosting.coop/about-coop" target="_blank" rel="noopener noreferrer">
        What is a Cooperative?
      </a>
      <span className="text-accent-200 text-xs font-medium tracking-wide">
        Internet ran &amp; member owned.
      </span>
    </>
  )

  return (
    <WhcFooter
      className="mt-16"
      site="blog"
      logoSrc={footerLogoUrl}
      localNav={localNav}
      copyright={`${siteMetadata.author} • © ${new Date().getFullYear()} WebHosting.coop — a Non-Profit Web Hosting Cooperative Association`}
    />
  )
}
