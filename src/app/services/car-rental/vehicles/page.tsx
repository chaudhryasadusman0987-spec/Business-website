import type { Metadata } from 'next'
import Link from 'next/link'
import { Car, Users, ArrowRight, Info } from 'lucide-react'
import { vehicles } from '@/data/car-rental-products'

export const metadata: Metadata = {
  title: 'Car Rental Fleet & Pricing',
  description:
    'Browse our full fleet — economy sedans, mid-size SUVs and cargo vans. Transparent daily and weekly rates with no hidden fees.',
}

const vehicleFeatures: Record<string, string[]> = {
  economy: [
    'Automatic transmission',
    'Bluetooth & USB connectivity',
    'Air conditioning',
    'Fuel-efficient (5–6 L/100 km)',
  ],
  suv: [
    'Automatic transmission',
    'Apple CarPlay / Android Auto',
    'Air conditioning & climate control',
    '7-seat capacity',
    'Large boot space',
  ],
  van: [
    'Manual or automatic transmission',
    'Full load area with tie-down points',
    'Air conditioning',
    'Commercial-grade payload',
  ],
}

const formatAUD = (n: number) =>
  n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 0 })

export default function CarRentalVehiclesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex flex-wrap items-center gap-1">
        <Link href="/" className="hover:text-[#0F6E56]">Home</Link>
        <span>/</span>
        <Link href="/services/car-rental" className="hover:text-[#0F6E56]">Car Rental</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Fleet &amp; Pricing</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Fleet &amp; Pricing</h1>
        <p className="text-gray-600 max-w-2xl">
          All rates are per day, inclusive of standard insurance and unlimited kilometres.
          Request a quote to lock in your booking.
        </p>
      </div>

      {/* Pricing notice */}
      <div className="flex items-start gap-3 bg-[#E1F5EE] border border-[#5DCAA5] rounded-xl p-4 mb-10 text-sm text-[#0F6E56]">
        <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <span>
          Rates shown are our standard daily rates. Weekly rates offer additional savings.
          A refundable security bond applies at pickup — amount confirmed on your quote.
        </span>
      </div>

      {/* Vehicle grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
        {vehicles.map((v) => {
          const features = vehicleFeatures[v.id] ?? []
          return (
            <div
              key={v.id}
              className="flex flex-col border border-gray-200 rounded-xl overflow-hidden hover:border-[#5DCAA5] hover:shadow-md transition-all"
            >
              {/* Vehicle illustration */}
              <div className="bg-[#E1F5EE] h-40 flex flex-col items-center justify-center gap-2">
                <Car className="w-16 h-16 text-[#0F6E56] opacity-70" />
                <span className="text-xs font-semibold text-[#0F6E56] uppercase tracking-wide">
                  {v.category}
                </span>
              </div>

              <div className="flex-1 px-6 py-5">
                <h2 className="font-semibold text-gray-900 text-lg mb-1">{v.name}</h2>
                <p className="text-sm text-gray-600 mb-3">{v.description}</p>

                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
                  <Users className="w-3.5 h-3.5" />
                  <span>{v.seats} seats</span>
                </div>

                <ul className="space-y-1.5 mb-5">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5DCAA5] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing footer */}
              <div className="border-t border-gray-100 px-6 py-4 bg-gray-50">
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Daily rate</p>
                    <p className="text-2xl font-bold text-[#0F6E56]">{formatAUD(v.dailyRate)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 mb-0.5">Weekly rate</p>
                    <p className="text-sm font-semibold text-gray-700">{formatAUD(v.weeklyRate)}</p>
                  </div>
                </div>
                <Link
                  href={`/services/car-rental/quote?vehicle=${v.id}`}
                  className="w-full bg-[#0F6E56] text-white text-sm font-medium py-2.5 rounded-lg flex items-center justify-center gap-1.5 hover:bg-[#0a5a45] transition-colors"
                >
                  Book This Vehicle <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom CTA */}
      <div className="text-center">
        <p className="text-gray-600 mb-4">Not sure which vehicle is right for you? Get in touch and we&apos;ll help.</p>
        <Link
          href="/services/car-rental/quote"
          className="inline-flex items-center gap-2 bg-[#0F6E56] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#0a5a45] transition-colors"
        >
          Request a Quote <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}
