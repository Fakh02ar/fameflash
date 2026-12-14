import type { Metadata } from 'next'
import { ArticleCard } from '@/components/article-card'
import { ExploreCategories } from '@/components/home/explore-categories'
import { Newsletter } from '@/components/newsletter'
import { SectionHeading } from '@/components/section-heading'
import { getArticlesByCategory, getCategories } from '@/lib/articles'

export const metadata: Metadata = {
  title: 'Discover',
  description: 'Amazing facts, forgotten history and the science of the remarkable — curated by the FactVerse newsroom.',
  alternates: { canonical: '/discover' },
}

export default async function DiscoverPage() {
  const [facts, history, science] = await Promise.all([
    getArticlesByCategory('facts'),
    getArticlesByCategory('history'),
    getArticlesByCategory('science'),
  ])
  const categoryItems = await Promise.all(
    getCategories().map(async (category) => {
      const items = await getArticlesByCategory(category.slug)
      return { category, lead: items[0], count: items.length }
    }),
  )

  const shelves = [
    { id: 'facts', title: 'Amazing facts', href: '/category/facts', items: facts },
    { id: 'history', title: 'From the archive', href: '/category/history', items: history },
    { id: 'science', title: 'Science & space', href: '/category/science', items: science },
  ]

  return (
    <>
      <header className="mx-auto max-w-7xl px-4 pb-4 pt-14 lg:px-6">
        <p className="text-xs font-bold uppercase tracking-widest text-highlight">Discover</p>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold leading-tight tracking-tight text-balance md:text-6xl">
          The world is stranger, older and more surprising than the headlines suggest.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Explainers and long reads on the facts behind everyday wonders — fact-checked by the same editors who cover the news.
        </p>
      </header>

      <div className="mt-14 flex flex-col gap-20">
        {shelves.map((shelf) => (
          <section key={shelf.id} aria-labelledby={`${shelf.id}-heading`} className="mx-auto w-full max-w-7xl px-4 lg:px-6">
            <SectionHeading id={`${shelf.id}-heading`} title={shelf.title} href={shelf.href} />
            <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {shelf.items.slice(0, 3).map((a) => (
                <li key={a.slug} className="flex">
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <ExploreCategories items={categoryItems} />
        <Newsletter />
      </div>
    </>
  )
}
