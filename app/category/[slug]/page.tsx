import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleGrid } from '@/components/article-grid'
import { Newsletter } from '@/components/newsletter'
import { TrendingList } from '@/components/trending-list'
import { getArticlesByCategory, getCategories, getCategory, getTrendingArticles } from '@/lib/articles'
import { cn } from '@/lib/utils'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) return { title: 'Category not found' }
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: { title: `${category.name} | FactVerse`, description: category.description },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()

  const [articles, trending] = await Promise.all([getArticlesByCategory(category.slug), getTrendingArticles(5)])

  return (
    <>
      <header className="border-b bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 lg:px-6 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-highlight">Section</p>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-balance md:text-6xl">{category.name}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{category.description}</p>
          <nav aria-label="Categories" className="-mx-4 overflow-x-auto px-4">
            <ul className="flex w-max gap-2">
              {getCategories().map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/category/${c.slug}`}
                    aria-current={c.slug === category.slug ? 'page' : undefined}
                    className={cn(
                      'inline-block rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                      c.slug === category.slug
                        ? 'border-foreground bg-foreground text-background'
                        : 'bg-background hover:border-foreground',
                    )}
                  >
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div className="mx-auto mt-12 grid max-w-7xl gap-12 px-4 lg:grid-cols-3 lg:gap-10 lg:px-6">
        <section aria-label={`${category.name} articles`} className="lg:col-span-2">
          <ArticleGrid articles={articles} columns="two" pageSize={6} emptyMessage="No stories in this section yet." />
        </section>
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <TrendingList articles={trending} title="Most read" />
        </aside>
      </div>

      <div className="mt-20">
        <Newsletter />
      </div>
    </>
  )
}
