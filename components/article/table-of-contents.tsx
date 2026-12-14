'use client'

import { useEffect, useState } from 'react'
import type { ArticleSection } from '@/lib/types'
import { cn } from '@/lib/utils'

export function TableOfContents({ sections }: { sections: ArticleSection[] }) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-120px 0px -60% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <nav aria-labelledby="toc-heading" className="flex flex-col gap-4">
      <h2 id="toc-heading" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
        In this article
      </h2>
      <ol className="flex flex-col border-l">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'location' : undefined}
              className={cn(
                '-ml-px flex gap-3 border-l-2 py-2 pl-4 text-sm leading-snug transition-colors hover:text-foreground',
                active === s.id ? 'border-highlight font-semibold text-foreground' : 'border-transparent text-muted-foreground',
              )}
            >
              <span className="tabular-nums text-muted-foreground">{i + 1}.</span>
              {s.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
