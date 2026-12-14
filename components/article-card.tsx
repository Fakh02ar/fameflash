import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from '@/lib/articles'
import type { ArticleWithMeta } from '@/lib/types'
import { cn } from '@/lib/utils'

export function CategoryLabel({ article, className }: { article: ArticleWithMeta; className?: string }) {
  return (
    <Link
      href={`/category/${article.category}`}
      className={cn(
        'relative z-10 text-xs font-bold uppercase tracking-widest text-highlight hover:underline underline-offset-4',
        className,
      )}
    >
      {article.categoryInfo.shortName}
    </Link>
  )
}

export function ArticleMeta({ article, className }: { article: ArticleWithMeta; className?: string }) {
  return (
    <p className={cn('flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground', className)}>
      <span className="font-medium text-foreground/80">{article.author.name}</span>
      <span aria-hidden>·</span>
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, 'short')}</time>
      <span aria-hidden>·</span>
      <span>{article.readingTime} min read</span>
    </p>
  )
}

export function ArticleCard({
  article,
  priority,
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
}: {
  article: ArticleWithMeta
  priority?: boolean
  sizes?: string
}) {
  return (
    <article className="group relative flex flex-col gap-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-muted">
        <Image
          src={article.image || '/placeholder.svg'}
          alt={article.imageAlt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2.5">
        <CategoryLabel article={article} />
        <h3 className="font-serif text-xl font-semibold leading-snug text-balance">
          <Link href={`/article/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline decoration-1 underline-offset-4">
            {article.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
        <ArticleMeta article={article} className="mt-auto pt-1" />
      </div>
    </article>
  )
}

export function ArticleRow({ article, index }: { article: ArticleWithMeta; index?: number }) {
  return (
    <article className="group relative flex items-start gap-4">
      {index !== undefined && (
        <span aria-hidden className="w-7 shrink-0 font-serif text-3xl font-bold leading-none text-highlight/80">
          {index}
        </span>
      )}
      <div className="flex flex-1 flex-col gap-1.5">
        <h3 className="font-serif text-base font-semibold leading-snug text-pretty">
          <Link href={`/article/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline underline-offset-4">
            {article.title}
          </Link>
        </h3>
        <time dateTime={article.publishedAt} className="text-xs text-muted-foreground">
          {formatDate(article.publishedAt, 'short')}
        </time>
      </div>
      <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-muted">
        <Image src={article.image || '/placeholder.svg'} alt="" fill sizes="80px" className="object-cover" />
      </div>
    </article>
  )
}
