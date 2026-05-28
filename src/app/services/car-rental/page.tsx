import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Car, Shield, Clock, CheckCircle, Phone,
  Star, ArrowRight, ChevronRight,
  CalendarDays, MapPin, Users, Banknote,
} from 'lucide-react'
import { vehicles } from '@/data/car-rental-products'

export const metadata: Metadata = {
  title: 'Car Rental — Flexible Hire Across Australia',
  description:
    'Affordable, flexible car rental for individuals and businesses. Economy sedans, SUVs and vans available with transparent daily rates and no hidden fees.',
}

const trustItems = [
  { Icon: Banknote,     text: 'No hidden fees — transparent pricing' },
  { Icon: CalendarDays, text: 'Flexible hire terms from 1 day' },
  { Icon: Shield,       text: 'Fully maintained & insured fleet' },
  { Icon: Clock,        text: 'Same-day pickup available' },
]

const benefits = [
  {
    Icon: Banknote,
    title: 'Transparent Pricing',
    body: 'The rate you see is the rate you pay. No surprise surcharges at the counter.',
  },
  {
    Icon: Car,
    title: 'Well-Maintained Fleet',
    body: 'Every vehicle is serviced, cleaned, and safety-checked before each hire.',
  },
  {
    Icon: CalendarDays,
    title: 'Flexible Terms',
    body: 'Book by the day or week. Short-notice and same-day bookings welcome.',
  },
  {
    Icon: MapPin,
    title: 'Convenient Locations',
    body: 'Pickup points across major Australian cities and regional centres.',
  },
]

const steps = [
  {
    n: '1',
    title: 'Browse & Compare',
    body: 'View our fleet and choose the vehicle that suits your trip, budget, and passenger needs.',
  },
  {
    n: '2',
    title: 'Request a Quote',
    body: 'Tell us your dates and pickup location. We confirm availability and send your booking details.',
  },
  {
    n: '3',
    title: 'Pick Up & Drive',
    body: 'Collect your vehicle at the agreed location and hit the road — keys in hand.',
  },
]

const testimonials = [
  {
    name: 'Priya S.',
    location: 'Melbourne, VIC',
    quote: 'Booked a van for a weekend move. No drama, clean vehicle, and the rate was exactly as quoted online.',
    stars: 5,
  },
  {
    name: 'Tom W.',
    location: 'Brisbane, QLD',
    quote: 'Used the SUV for a road trip. Comfortable, reliable, and great value for a 7-day hire.',
    stars: 5,
  },
  {
    name: 'Angela C.',
    location: 'Sydney, NSW',
    quote: 'Perfect for business travel. Clean car, easy pickup, no hidden fees on return. Highly recommend.',
    stars: 5,
  },
]

const faqs = [
  {
    q: "What's included in the daily rate?",
    a: 'The rate covers the vehicle, standard insurance, and unlimited kilometres on most bookings. Any extras (GPS, child seats, etc.) are listed separately on your quote.',
  },
  {
    q: 'Is a bond or deposit required?',
    a: 'A refundable security bond is held on your credit card at pickup. The amount varies by vehicle category and is confirmed at time of booking.',
  },
  {
    q: 'What documents do I need to bring?',
    a: 'A valid Australian driver\'s licence (or international licence with translation if applicable) and the credit card used to book.',
  },
  {
    q: 'Can I return the vehicle earlier than planned?',
    a: 'Yes. Early returns are welcome — you\'ll only be charged for the days the vehicle was in use.',
  },
  {
    q: 'Is there a minimum hire period?',
    a: 'Our minimum hire period is 1 day. Weekly and monthly rates offer better value for longer trips.',
  },
  {
    q: 'Can I add an additional driver?',
    a: 'Additional drivers can be added at the time of pickup. Each additional driver must meet our licence requirements.',
  },
]

const formatAUD = (n: number) =>
  n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 0 })

export default function CarRentalLandingPage() {
  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-[#0F6E56] to-[#0a5a45] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
            Cars · SUVs · Vans
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Reliable Car Rental<br className="hidden sm:block" /> for Every Journey
          </h1>
          <p className="text-lg text-[#E1F5EE] mb-8 max-w-2xl mx-auto">
            Transparent daily rates. No hidden fees. A well-maintained fleet ready
            when you are — from a quick city trip to a week-long road adventure.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/services/car-rental/vehicles"
              className="bg-white text-[#0F6E56] font-semibold px-8 py-3 rounded-xl hover:bg-[#E1F5EE] transition-colors"
            >
              Browse Our Fleet
            </Link>
            <Link
              href="/services/car-rental/quote"
              className="border border-white/60 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trust bar ───────────────────────────────────────────────── */}
      <section className="bg-[#E1F5EE] py-6 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {trustItems.map(({ Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-sm font-medium text-[#0F6E56]">
              <Icon className="w-5 h-5 flex-shrink-0" />
              {text}
            </div>
          ))}
        </div>
      </section>

      {/* ── Vehicle showcase ─────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Our Fleet</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            From fuel-efficient city cars to spacious SUVs and cargo vans — choose the right vehicle for your trip.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((v) => (
            <div
              key={v.id}
              className="border border-gray-200 rounded-xl overflow-hidden hover:border-[#5DCAA5] hover:shadow-sm transition-all"
            >
              <div className="bg-[#E1F5EE] h-32 flex items-center justify-center">
                <Car className="w-16 h-16 text-[#0F6E56] opacity-60" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-gray-900">{v.name}</h3>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{v.category}</span>
                </div>
                <p className="text-sm text-gray-500 mb-3">{v.description}</p>
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                  <Users className="w-3.5 h-3.5" /> {v.seats} seats
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-[#0F6E56]">{formatAUD(v.dailyRate)}</span>
                  <span className="text-sm text-gray-500">/ day</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/services/car-rental/vehicles"
            className="inline-flex items-center gap-2 text-[#0F6E56] font-semibold hover:underline"
          >
            View full fleet &amp; pricing <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── How it works ────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.n} className="text-center">
                <div className="w-12 h-12 bg-[#0F6E56] text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                  {step.n}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services/car-rental/quote"
              className="inline-block bg-[#0F6E56] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#0a5a45] transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why choose us ───────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">
          Why Choose Us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map(({ Icon, title, body }) => (
            <div key={title} className="text-center">
              <div className="w-12 h-12 bg-[#E1F5EE] rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon className="w-6 h-6 text-[#0F6E56]" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
              <p className="text-sm text-gray-600">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Social proof ────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm mb-4">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                <p className="text-xs text-gray-500">{t.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-medium text-gray-900 list-none">
                {faq.q}
                <ChevronRight className="w-4 h-4 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-90" />
              </summary>
              <p className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ──────────────────────────────────────────────── */}
      <section className="bg-[#0F6E56] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to Hit the Road?</h2>
          <p className="text-[#E1F5EE] mb-8">
            Browse our fleet or get in touch — we&apos;ll confirm availability and send you a quote within the hour.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/services/car-rental/vehicles"
              className="bg-white text-[#0F6E56] font-semibold px-8 py-3 rounded-xl hover:bg-[#E1F5EE] transition-colors"
            >
              Browse Fleet
            </Link>
            <a
              href="tel:1300XXXXXX"
              className="border border-white/60 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
