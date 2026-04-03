import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Good Company — Someone to talk to, always.',
  description: 'A voice AI companion that calls your loved ones regularly — patient, warm, and designed specifically for older adults.',
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
