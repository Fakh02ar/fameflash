'use client'

import { useActionState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { sendContactMessage, type FormState } from '@/app/actions'

const initial: FormState = { status: 'idle', message: '' }
const field =
  'w-full rounded-md border bg-background px-4 text-base outline-none transition-colors focus:border-foreground focus:ring-2 focus:ring-ring/30'

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContactMessage, initial)

  if (state.status === 'success') {
    return (
      <div role="status" className="flex items-start gap-3 rounded-md bg-secondary p-6">
        <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-highlight" aria-hidden />
        <div className="flex flex-col gap-1">
          <p className="font-serif text-xl font-semibold">Message sent</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{state.message}</p>
        </div>
      </div>
    )
  }

  return (
    <form action={action} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="text-sm font-semibold">Name</label>
          <input id="contact-name" name="name" required minLength={2} autoComplete="name" className={`${field} h-12`} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="text-sm font-semibold">Email</label>
          <input id="contact-email" name="email" type="email" required autoComplete="email" className={`${field} h-12`} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-subject" className="text-sm font-semibold">Subject</label>
        <select id="contact-subject" name="subject" required defaultValue="" className={`${field} h-12`}>
          <option value="" disabled>Choose a topic</option>
          <option value="tip">News tip</option>
          <option value="correction">Correction request</option>
          <option value="feedback">Feedback</option>
          <option value="partnerships">Partnerships & advertising</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm font-semibold">Message</label>
        <textarea id="contact-message" name="message" required minLength={20} maxLength={5000} rows={6} className={`${field} py-3 leading-relaxed`} />
      </div>
      <p aria-live="polite" className="min-h-5 text-sm text-highlight">
        {state.status === 'error' ? state.message : ''}
      </p>
      <button
        type="submit"
        disabled={pending}
        className="h-12 self-start rounded-md bg-primary px-8 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
