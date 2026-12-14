import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { ShareButtons } from '@/components/article/share-buttons'
import { TableOfContents } from '@/components/article/table-of-contents'
import { Newsletter } from '@/components/newsletter'
import { SectionHeading } from '@/components/section-heading'
import {
  formatDate,
  getAdjacentArticles,
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from '@/lib/articles'
import { siteConfig } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const articles = await getAllArticles()
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return { title: 'Article not found' }
  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author.name }],
    keywords: article.tags,
    alternates: { canonical: `/article/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      url: `/article/${article.slug}`,
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      section: article.categoryInfo.name,
      tags: article.tags,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.excerpt, images: [article.image] },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  const [related, { previous, next }] = await Promise.all([
    getRelatedArticles(article, 3),
    getAdjacentArticles(article.slug),
  ])
  const url = `${siteConfig.url}/article/${article.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    alternativeHeadline: article.subtitle,
    description: article.excerpt,
    image: [`${siteConfig.url}${article.image}`],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    articleSection: article.categoryInfo.name,
    keywords: article.tags.join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: [{ '@type': 'Person', name: article.author.name, jobTitle: article.author.role }],
    publisher: { '@type': 'NewsMediaOrganization', name: siteConfig.name, url: siteConfig.url },
  }
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: article.categoryInfo.name, item: `${siteConfig.url}/category/${article.category}` },
      { '@type': 'ListItem', position: 3, name: article.title, item: url },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbLd]) }} />
      <article>
        <header className="mx-auto max-w-4xl px-4 pt-10 lg:px-6 lg:pt-14">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={`/category/${article.category}`} className="font-semibold text-highlight hover:underline">
                  {article.categoryInfo.name}
                </Link>
              </li>
            </ol>
          </nav>
          <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-balance md:text-5xl lg:text-6xl">
            {article.title}
          </h1>
          <p className="mt-5 font-serif text-xl leading-relaxed text-muted-foreground text-pretty md:text-2xl">
            {article.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-5 border-y py-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-base font-bold text-primary-foreground"
              >
                {article.author.initials}
              </span>
              <div className="flex flex-col gap-0.5 text-sm">
                <p className="font-semibold">By {article.author.name}</p>
                <p className="text-muted-foreground">
                  {article.author.role} · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </p>
              </div>
              <p className="ml-4 hidden items-center gap-1.5 border-l pl-4 text-sm text-muted-foreground sm:flex">
                <Clock className="size-4" aria-hidden />
                {article.readingTime} min read
              </p>
            </div>
            <ShareButtons url={url} title={article.title} />
          </div>
        </header>

        <figure className="mx-auto mt-8 max-w-6xl px-4 lg:px-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-muted">
            <Image src={article.image || '/placeholder.svg'} alt={article.imageAlt} fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">{article.imageCaption}</figcaption>
        </figure>

        <div className="mx-auto mt-12 grid max-w-6xl gap-12 px-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-6">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <TableOfContents sections={article.sections} />
            <p className="mt-6 flex items-center gap-1.5 text-sm text-muted-foreground sm:hidden">
              <Clock className="size-4" aria-hidden />
              {article.readingTime} min read
            </p>
          </aside>

          <div className="max-w-[68ch]">
            <p className="font-serif text-xl leading-relaxed first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-7xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-highlight">
              {article.intro}
            </p>
            {article.sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id} className="mt-10">
                <h2 id={section.id} className="font-serif text-2xl font-bold tracking-tight md:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="mt-5 font-serif text-lg leading-relaxed text-foreground/90">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            <footer className="mt-12 flex flex-col gap-8 border-t pt-8">
              <div className="flex flex-col gap-3">
                <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Related topics</h2>
                <ul className="flex flex-wrap gap-2">
                  <li>
                    <Link href={`/category/${article.category}`} className="inline-block rounded-full bg-highlight px-3 py-1.5 text-sm font-medium text-highlight-foreground">
                      {article.categoryInfo.name}
                    </Link>
                  </li>
                  {article.tags.map((tag) => (
                    <li key={tag}>
                      <Link
                        href={`/search?q=${encodeURIComponent(tag)}`}
                        className="inline-block rounded-full border px-3 py-1.5 text-sm font-medium transition-colors hover:border-foreground"
                      >
                        {tag}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-semibold">Share this story</p>
                <ShareButtons url={url} title={article.title} />
              </div>
              <div className="flex gap-4 rounded-md bg-secondary p-5">
                <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary font-serif font-bold text-primary-foreground">
                  {article.author.initials}
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-semibold">{article.author.name}</p>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{article.author.role}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{article.author.bio}</p>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </article>

      <nav aria-label="More articles" className="mx-auto mt-16 grid max-w-6xl gap-4 px-4 md:grid-cols-2 lg:px-6">
        {previous ? (
          <Link href={`/article/${previous.slug}`} className="group flex flex-col gap-2 rounded-md border p-6 transition-colors hover:border-foreground">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
              Newer story
            </span>
            <span className="font-serif text-lg font-semibold leading-snug">{previous.title}</span>
          </Link>
        ) : (
          <span className="hidden md:block" />
        )}
        {next && (
          <Link href={`/article/${next.slug}`} className="group flex flex-col items-end gap-2 rounded-md border p-6 text-right transition-colors hover:border-foreground">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Older story
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
            <span className="font-serif text-lg font-semibold leading-snug">{next.title}</span>
          </Link>
        )}
      </nav>

      <section aria-labelledby="related-heading" className="mx-auto mt-20 max-w-7xl px-4 lg:px-6">
        <SectionHeading id="related-heading" title="Related articles" href={`/category/${article.category}`} linkLabel={`More in ${article.categoryInfo.shortName}`} />
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((a) => (
            <li key={a.slug} className="flex">
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-20">
        <Newsletter />
      </div>
    </>
  )
}
