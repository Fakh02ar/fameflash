import Image from 'next/image'
import Link from 'next/link'
import { ArticleMeta, CategoryLabel } from '@/components/article-card'
import type { ArticleWithMeta } from '@/lib/types'

function SideStory({ article }: { article: ArticleWithMeta }) {
  return (
    <article className="group relative flex flex-col gap-3 sm:flex-row lg:flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-muted sm:w-2/5 lg:w-full">
        <Image
          src={article.image || '/placeholder.svg'}
          alt={article.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 40vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <CategoryLabel article={article} />
        <h2 className="font-serif text-xl font-semibold leading-snug text-balance">
          <Link href={`/article/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline underline-offset-4">
            {article.title}
          </Link>
        </h2>
        <ArticleMeta article={article} />
      </div>
    </article>
  )
}

export function Hero({ main, side }: { main: ArticleWithMeta; side: ArticleWithMeta[] }) {
  return (
    <section aria-labelledby="top-story" className="mx-auto max-w-7xl px-4 pt-8 lg:px-6 lg:pt-10">
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
        <article className="group relative flex flex-col gap-5 lg:col-span-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-muted lg:aspect-[16/9]">
            <Image
              src={main.image || '/placeholder.svg'}
              alt={main.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="rounded-sm bg-highlight px-2 py-0.5 text-[11px] font-bold uppercase tracking-widest text-highlight-foreground">
                Top story
              </span>
              <CategoryLabel article={main} />
            </div>
            <h1 id="top-story" className="font-serif text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl lg:text-5xl">
              <Link href={`/article/${main.slug}`} className="after:absolute after:inset-0 group-hover:underline decoration-2 underline-offset-[6px]">
                {main.title}
              </Link>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
              {main.excerpt}
            </p>
            <ArticleMeta article={main} className="text-sm" />
          </div>
        </article>

        <div className="flex flex-col gap-8 border-t pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          {side.map((article) => (
            <SideStory key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  )
}
