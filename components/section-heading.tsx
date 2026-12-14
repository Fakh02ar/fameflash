import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function SectionHeading({
  id,
  title,
  href,
  linkLabel = 'View all',
}: {
  id?: string
  title: string
  href?: string
  linkLabel?: string
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 border-b-2 border-foreground pb-3">
      <h2 id={id} className="font-serif text-2xl font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1 text-sm font-semibold hover:text-highlight"
        >
          {linkLabel}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </div>
  )
}
