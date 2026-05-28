import type { Metadata } from 'next'
import QuoteWizard from '@/components/QuoteWizard'

export const metadata: Metadata = {
  title: 'Get a Free CCTV Quote',
  description:
    'Configure your CCTV and security system online and get an instant AUD quote — no obligation. 5-step wizard covering cameras, alarms, access control, intercom and more.',
}

export default function QuotePage() {
  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4">
      <QuoteWizard />
    </div>
  )
}
