import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import type { ArticleWithMeta, Category } from '@/lib/types'

export function ExploreCategories({
  items,
}: {
  items: { category: Category; lead: ArticleWithMeta | undefined; count: number }[]
}) {
  return (
    <section aria-labelledby="explore-heading" className="mx-auto max-w-7xl px-4 lg:px-6">
      <SectionHeading id="explore-heading" title="Explore categories" href="/discover" linkLabel="Discover more" />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ category, lead, count }) => (
          <li key={category.slug}>
            <Link
              href={`/category/${category.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-md border bg-card transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                {lead && (
                  <Image
                    src={lead.image || '/placeholder.svg'}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent dark:from-background/90" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-primary-foreground dark:text-foreground">
                  <h3 className="font-serif text-xl font-bold">{category.name}</h3>
                  <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <p className="text-sm leading-relaxed text-muted-foreground">{category.description}</p>
                {lead && (
                  <p className="mt-auto border-t pt-3 text-sm font-medium leading-snug">
                    <span className="sr-only">Latest: </span>
                    {lead.title}
                  </p>
                )}
                <p className="text-xs font-semibold uppercase tracking-widest text-highlight">
                  {count} {count === 1 ? 'story' : 'stories'}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
