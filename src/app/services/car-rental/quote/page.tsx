import type { Metadata } from 'next'
import { Suspense } from 'react'
import CarRentalQuoteForm from '@/components/CarRentalQuoteForm'

export const metadata: Metadata = {
  title: 'Request a Car Rental Quote',
  description:
    'Tell us your dates, location and vehicle preference and we\'ll confirm availability and pricing within the hour. No obligation.',
}

export default function CarRentalQuotePage() {
  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4">
      {/* Suspense required because CarRentalQuoteForm uses useSearchParams() */}
      <Suspense>
        <CarRentalQuoteForm />
      </Suspense>
    </div>
  )
}
