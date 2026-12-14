'use client'

import { useActionState } from 'react'
import { CheckCircle2, Mail } from 'lucide-react'
import { subscribeToNewsletter, type FormState } from '@/app/actions'
import { cn } from '@/lib/utils'

const initial: FormState = { status: 'idle', message: '' }

export function Newsletter() {
  const [state, action, pending] = useActionState(subscribeToNewsletter, initial)

  return (
    <section aria-labelledby="newsletter-heading" className="mx-auto max-w-7xl px-4 lg:px-6">
      <div className="grid items-center gap-10 rounded-lg border-2 border-foreground p-8 md:p-12 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-highlight">
            <Mail className="size-4" aria-hidden />
            The Morning Brief
          </p>
          <h2 id="newsletter-heading" className="font-serif text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
            The day’s essential stories, in your inbox by 7am.
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            Five stories, one surprising fact and zero noise. Written by our editors every weekday morning. Free, and you can
            unsubscribe in one click.
          </p>
        </div>

        {state.status === 'success' ? (
          <div role="status" className="flex items-start gap-3 rounded-md bg-secondary p-6">
            <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-highlight" aria-hidden />
            <div className="flex flex-col gap-1">
              <p className="font-serif text-xl font-semibold">Welcome aboard.</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{state.message}</p>
            </div>
          </div>
        ) : (
          <form action={action} noValidate className="flex flex-col gap-3">
            <label htmlFor="newsletter-email" className="text-sm font-semibold">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={state.status === 'error'}
                aria-describedby="newsletter-message"
                className={cn(
                  'h-12 flex-1 rounded-md border bg-background px-4 text-base outline-none transition-colors focus:border-foreground focus:ring-2 focus:ring-ring/30',
                  state.status === 'error' && 'border-highlight',
                )}
              />
              <button
                type="submit"
                disabled={pending}
                className="h-12 rounded-md bg-highlight px-7 font-semibold text-highlight-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {pending ? 'Subscribing…' : 'Subscribe'}
              </button>
            </div>
            <p
              id="newsletter-message"
              aria-live="polite"
              className={cn('min-h-5 text-sm', state.status === 'error' ? 'text-highlight' : 'text-muted-foreground')}
            >
              {state.status === 'error' ? state.message : 'We respect your privacy. No spam, ever.'}
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
