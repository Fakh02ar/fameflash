import type { Metadata } from 'next'
import { ProsePage } from '@/components/prose-page'

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Important information about the content published on FactVerse.',
  alternates: { canonical: '/disclaimer' },
}

export default function DisclaimerPage() {
  return (
    <ProsePage eyebrow="Legal" title="Disclaimer" updated="1 April 2026">
      <p>The content on FactVerse is published for general information and journalistic purposes. While we work hard to ensure accuracy, we make no guarantee that all information is complete or current at the time you read it.</p>
      <h2>Not professional advice</h2>
      <p>Articles about health, finance or law are not a substitute for advice from a qualified professional. Always consult a doctor, financial adviser or lawyer about your specific circumstances.</p>
      <h2>External links</h2>
      <p>We link to external sources so readers can verify our reporting. We are not responsible for the content or practices of third-party websites.</p>
      <h2>Corrections</h2>
      <p>If you believe something we published is inaccurate, please contact our corrections desk. Confirmed errors are corrected promptly and transparently.</p>
    </ProsePage>
  )
}
