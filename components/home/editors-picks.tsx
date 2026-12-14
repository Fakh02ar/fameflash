import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from '@/lib/articles'
import type { ArticleWithMeta } from '@/lib/types'

export function EditorsPicks({ articles }: { articles: ArticleWithMeta[] }) {
  return (
    <section aria-labelledby="picks-heading" className="bg-primary py-16 text-primary-foreground dark:bg-card dark:text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-10 flex flex-col gap-2 border-b border-primary-foreground/25 pb-4 md:flex-row md:items-end md:justify-between">
          <h2 id="picks-heading" className="font-serif text-3xl font-bold tracking-tight md:text-4xl">
            {"Editor's picks"}
          </h2>
          <p className="max-w-md text-sm leading-relaxed opacity-75">
            Long reads chosen by our editors — the stories worth slowing down for this week.
          </p>
        </div>
        <ul className="grid gap-10 md:grid-cols-2">
          {articles.map((article) => (
            <li key={article.slug}>
              <article className="group relative flex flex-col gap-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <Image
                    src={article.image || '/placeholder.svg'}
                    alt={article.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-sm bg-highlight px-2 py-1 text-[11px] font-bold uppercase tracking-widest text-highlight-foreground">
                    {article.categoryInfo.shortName}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl font-semibold leading-snug text-balance md:text-3xl">
                    <Link href={`/article/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline decoration-1 underline-offset-[6px]">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="leading-relaxed opacity-80 text-pretty">{article.subtitle}</p>
                  <p className="text-xs opacity-70">
                    By {article.author.name} · {formatDate(article.publishedAt)} · {article.readingTime} min read
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
