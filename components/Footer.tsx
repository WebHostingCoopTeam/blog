import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import SocialIcon from '@/components/social-icons'

export default function Footer() {
  return (
    <footer className="bg-navy mt-16 border-t-4 border-[#80b0dc] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-wrap items-center justify-center gap-8 md:justify-between">
          <Link href="/" aria-label={siteMetadata.title} className="text-2xl font-semibold">
            {siteMetadata.title}
          </Link>
          <nav
            className="flex flex-wrap justify-center gap-6 text-lg md:justify-start md:gap-10"
            aria-label="Footer"
          >
            {headerNavLinks.map((link) => (
              <Link key={link.title} href={link.href} className="hover:underline">
                {link.title}
              </Link>
            ))}
          </nav>
        </div>
        <hr className="mt-10 border-white/40" />
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:justify-between">
          <p className="text-center md:text-left">Copyright © 2026 WebHosting.coop</p>
          <div className="flex space-x-4 [&_svg]:text-white">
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
        </div>
      </div>
    </footer>
  )
}
