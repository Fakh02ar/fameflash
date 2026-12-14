'use server'

export type FormState = { status: 'idle' | 'success' | 'error'; message: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function subscribeToNewsletter(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  if (!email) return { status: 'error', message: 'Please enter your email address.' }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { status: 'error', message: 'That email address doesn’t look right. Please check it and try again.' }
  }
  // Connect an email provider (e.g. Resend) or database here to store the subscriber.
  return { status: 'success', message: `You're subscribed. Your first briefing will arrive at ${email}.` }
}

export async function sendContactMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const subject = String(formData.get('subject') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (name.length < 2) return { status: 'error', message: 'Please enter your name.' }
  if (!EMAIL_PATTERN.test(email)) return { status: 'error', message: 'Please enter a valid email address.' }
  if (!subject) return { status: 'error', message: 'Please choose a subject.' }
  if (message.length < 20) return { status: 'error', message: 'Your message should be at least 20 characters.' }
  if (message.length > 5000) return { status: 'error', message: 'Your message is too long (5,000 characters max).' }

  return { status: 'success', message: `Thanks, ${name}. Our newsroom has received your message and will reply to ${email}.` }
}
