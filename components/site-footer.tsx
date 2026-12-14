import Link from 'next/link'
import { Logo } from '@/components/logo'
import { footerNav, siteConfig } from '@/lib/site'

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/60">{title}</h2>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-primary-foreground/85 transition-colors hover:text-primary-foreground hover:underline underline-offset-4"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground dark:bg-card dark:text-card-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 md:grid-cols-2 lg:grid-cols-5 lg:px-6">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Logo className="text-3xl [&>span:first-child]:text-primary-foreground dark:[&>span:first-child]:text-card-foreground" />
          <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            {siteConfig.description}
          </p>
          <a href={`mailto:${siteConfig.email}`} className="text-sm font-medium underline underline-offset-4">
            {siteConfig.email}
          </a>
        </div>
        <FooterColumn title="Sections" links={footerNav.sections} />
        <FooterColumn title="FactVerse" links={footerNav.company} />
        <FooterColumn title="Legal" links={footerNav.legal} />
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-primary-foreground/65 md:flex-row md:items-center md:justify-between lg:px-6">
          <p>© {new Date().getFullYear()} FactVerse Media. All rights reserved.</p>
          <p>Independent journalism, checked and corrected in the open.</p>
        </div>
      </div>
    </footer>
  )
}
