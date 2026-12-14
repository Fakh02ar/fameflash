
import Link from 'next/link'

export function BreakingTicker({ items }: { items: { title: string; slug: string }[] }) {
  const loop = [...items, ...items]
  return (
    <section aria-label="Breaking news" className="border-b bg-background">
      <div className="mx-auto flex max-w-7xl items-stretch px-4 lg:px-6">
        <p className="flex shrink-0 items-center gap-2 bg-highlight px-3 py-2.5 text-xs font-bold uppercase tracking-widest text-highlight-foreground">
          <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-highlight-foreground" />
          Breaking news
        </p>
        <div className="group relative flex-1 overflow-hidden">
          <ul className="flex w-max animate-ticker items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
            {loop.map((item, i) => (
              <li key={`${item.slug}-${i}`} aria-hidden={i >= items.length} className="flex items-center">
                <Link
                  href={`/article/${item.slug}`}
                  tabIndex={i >= items.length ? -1 : undefined}
                  className="whitespace-nowrap px-5 py-2.5 text-sm font-medium hover:text-highlight hover:underline underline-offset-4"
                >
                  {item.title}
                </Link>
                <span aria-hidden className="size-1 rounded-full bg-muted-foreground/50" />
              </li>
            ))}
          </ul>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background" />
        </div>
      </div>
    </section>
  )
}
