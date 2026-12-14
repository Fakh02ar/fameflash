import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Send a news tip, request a correction or get in touch with the FactVerse newsroom.',
  alternates: { canonical: '/contact' },
}

const channels = [
  { label: 'Newsroom', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: 'Corrections', value: 'corrections@factverse.news', href: 'mailto:corrections@factverse.news' },
  { label: 'Partnerships', value: 'partners@factverse.news', href: 'mailto:partners@factverse.news' },
]

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-14 lg:grid-cols-5 lg:px-6">
      <header className="flex flex-col gap-5 lg:col-span-2">
        <p className="text-xs font-bold uppercase tracking-widest text-highlight">Contact us</p>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-balance md:text-5xl">Talk to the newsroom.</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Tips, corrections and feedback go straight to our editors. We aim to reply within two working days.
        </p>
        <dl className="mt-4 flex flex-col gap-4 border-t pt-6">
          {channels.map((c) => (
            <div key={c.label} className="flex flex-col gap-0.5">
              <dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{c.label}</dt>
              <dd>
                <a href={c.href} className="font-medium underline-offset-4 hover:underline">{c.value}</a>
              </dd>
            </div>
          ))}
        </dl>
      </header>
      <div className="rounded-lg border p-6 md:p-8 lg:col-span-3">
        <ContactForm />
      </div>
    </div>
  )
}
