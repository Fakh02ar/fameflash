import type { Metadata } from 'next'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { ArticleGrid } from '@/components/article-grid'
import { getCategories, searchArticles } from '@/lib/articles'
import { cn } from '@/lib/utils'

type Props = { searchParams: Promise<{ q?: string; category?: string }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams
  return {
    title: q ? `Search results for “${q}”` : 'Search',
    description: 'Search every FactVerse story by keyword, topic, author or category.',
    robots: { index: false, follow: true },
  }
}

export default async function SearchPage({ searchParams }: Props) {
  const { q = '', category = '' } = await searchParams
  const query = q.trim().slice(0, 100)
  const categories = getCategories()
  const activeCategory = categories.find((c) => c.slug === category)?.slug
  const results = await searchArticles(query, activeCategory)

  function hrefFor(cat?: string) {
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (cat) params.set('category', cat)
    const s = params.toString()
    return s ? `/search?${s}` : '/search'
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 lg:px-6">
      <header className="flex flex-col gap-6 border-b pb-10">
        <h1 className="font-serif text-4xl font-bold tracking-tight md:text-5xl">
          {query ? (
            <>
              Results for <span className="text-highlight">“{query}”</span>
            </>
          ) : (
            'Search FactVerse'
          )}
        </h1>
        <form action="/search" role="search" className="flex max-w-2xl flex-col gap-3 sm:flex-row">
          <label htmlFor="search-q" className="sr-only">
            Search terms
          </label>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              id="search-q"
              name="q"
              type="search"
              defaultValue={query}
              maxLength={100}
              placeholder="Try “climate”, “AI” or “octopus”"
              className="h-12 w-full rounded-md border bg-background pl-12 pr-4 text-base outline-none focus:border-foreground focus:ring-2 focus:ring-ring/30"
            />
          </div>
          {activeCategory && <input type="hidden" name="category" value={activeCategory} />}
          <button type="submit" className="h-12 rounded-md bg-primary px-7 font-semibold text-primary-foreground hover:opacity-90">
            Search
          </button>
        </form>
        <nav aria-label="Filter by category">
          <ul className="flex flex-wrap gap-2">
            <li>
              <Link
                href={hrefFor()}
                aria-current={!activeCategory ? 'page' : undefined}
                className={cn(
                  'inline-block rounded-full border px-4 py-1.5 text-sm font-medium',
                  !activeCategory ? 'border-foreground bg-foreground text-background' : 'hover:border-foreground',
                )}
              >
                All
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={hrefFor(c.slug)}
                  aria-current={activeCategory === c.slug ? 'page' : undefined}
                  className={cn(
                    'inline-block rounded-full border px-4 py-1.5 text-sm font-medium',
                    activeCategory === c.slug ? 'border-foreground bg-foreground text-background' : 'hover:border-foreground',
                  )}
                >
                  {c.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-muted-foreground" role="status">
          {results.length} {results.length === 1 ? 'story' : 'stories'} found
        </p>
      </header>

      <div className="mt-10">
        <ArticleGrid
          key={`${query}-${activeCategory ?? ''}`}
          articles={results}
          pageSize={9}
          emptyMessage="No stories match your search. Try a broader term or another category."
        />
      </div>
    </div>
  )
}
