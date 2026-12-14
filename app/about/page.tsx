import type { Metadata } from 'next'
import Link from 'next/link'
import { ProsePage } from '@/components/prose-page'
import { authors } from '@/lib/data/taxonomy'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'FactVerse is an independent digital publication covering the news and the facts behind it, for readers in every country.',
  alternates: { canonical: '/about' },
}

const principles = [
  { title: 'Verified before published', body: 'Every claim is checked against primary sources. If we cannot verify it, we say so — or we do not run it.' },
  { title: 'Corrections in the open', body: 'Mistakes are corrected at the top of the article with a dated note explaining what changed and why.' },
  { title: 'Explain, don’t just report', body: 'We aim to leave readers understanding why a story matters, not only that it happened.' },
  { title: 'Independent', body: 'Editorial decisions are made by editors. Advertisers and partners have no say in what we cover.' },
]

export default function AboutPage() {
  return (
    <>
      <ProsePage
        eyebrow="About FactVerse"
        title="News, explained. Facts, verified."
        intro="FactVerse is an international digital publication for curious readers. We cover world affairs, technology, science, business, health, history and the remarkable facts that make the world more interesting."
      >
        <p>
          We started FactVerse with a simple belief: readers deserve journalism that is fast without being careless, and
          deep without being dull. Our newsroom works across time zones to publish stories that are clearly sourced,
          carefully edited and written for a global audience.
        </p>
        <h2>Our standards</h2>
      </ProsePage>

      <div className="mx-auto mt-6 max-w-3xl px-4 lg:px-6">
        <ul className="grid gap-4 sm:grid-cols-2">
          {principles.map((p) => (
            <li key={p.title} className="flex flex-col gap-2 rounded-md border p-5">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 font-serif text-2xl font-bold">Our editors</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {authors.map((a) => (
            <li key={a.id} className="flex gap-4">
              <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary font-serif font-bold text-primary-foreground">
                {a.initials}
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-semibold">{a.name}</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{a.role}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.bio}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-md bg-secondary p-6">
          <p className="font-serif text-xl font-semibold">Spotted an error or have a tip?</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            We read every message.{' '}
            <Link href="/contact" className="font-semibold text-highlight underline underline-offset-4">
              Contact the newsroom
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  )
}
