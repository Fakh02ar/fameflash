export function ProsePage({
  eyebrow,
  title,
  intro,
  updated,
  children,
}: {
  eyebrow: string
  title: string
  intro?: string
  updated?: string
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-14 lg:px-6">
      <header className="border-b pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-highlight">{eyebrow}</p>
        <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-balance md:text-5xl">{title}</h1>
        {intro && <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">{intro}</p>}
        {updated && <p className="mt-4 text-sm text-muted-foreground">Last updated: {updated}</p>}
      </header>
      <div className="prose-page mt-10 flex flex-col gap-6 font-serif text-lg leading-relaxed text-foreground/90 [&_a]:text-highlight [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-6 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_li]:ml-6 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2">
        {children}
      </div>
    </div>
  )
}
