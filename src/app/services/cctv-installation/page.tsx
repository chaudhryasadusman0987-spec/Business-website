import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Camera, Shield, Clock, Award, CheckCircle,
  Phone, Star, Bell, KeyRound, Flame, ShieldCheck,
  Smartphone, ArrowRight, ChevronRight,
} from 'lucide-react'
import { cctvProducts, cctvPricing } from '@/data/cctv-products'

export const metadata: Metadata = {
  title: 'CCTV & Security System Installation',
  description:
    'Professional CCTV, alarm, access control and intercom installation for homes and businesses across Australia. Licensed technicians, 2-year warranty. Get a free instant quote.',
}

const productIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  cctv: Camera,
  alarm: Bell,
  access: KeyRound,
  intercom: Smartphone,
  perimeter: ShieldCheck,
  smoke: Flame,
}

const benefits = [
  { Icon: Shield,       text: 'Licensed & fully insured technicians' },
  { Icon: Clock,        text: 'Same-week installation available' },
  { Icon: Award,        text: '2-year parts & labour warranty' },
  { Icon: CheckCircle,  text: 'Free site assessment included' },
]

const steps = [
  {
    n: '1',
    title: 'Get an Instant Quote',
    body: 'Use our online wizard to configure your system and see AUD pricing upfront — no hidden fees.',
  },
  {
    n: '2',
    title: 'We Schedule & Install',
    body: 'A certified technician arrives at your preferred time and installs everything to Australian standards.',
  },
  {
    n: '3',
    title: "You're Protected",
    body: 'App access, remote monitoring, and a 2-year warranty so your property stays secure around the clock.',
  },
]

const testimonials = [
  {
    name: 'Michael T.',
    location: 'Parramatta, NSW',
    quote:
      'Fast, professional and tidy. The technician explained every camera placement and the app is incredibly easy to use.',
    stars: 5,
  },
  {
    name: 'Sandra K.',
    location: 'Southbank, VIC',
    quote:
      "We upgraded our entire office to their access-control system. Couldn't be happier — great value and zero downtime.",
    stars: 5,
  },
  {
    name: 'James R.',
    location: 'Fortitude Valley, QLD',
    quote:
      'Got four cameras installed in half a day. The night vision quality is impressive. Highly recommend.',
    stars: 5,
  },
]

const faqs = [
  {
    q: 'How many cameras do I need?',
    a: "It depends on your property's size and layout. Most homes need 4–8 cameras to cover entry points, driveways, and backyards. Book a free site assessment and we'll recommend the right number.",
  },
  {
    q: 'Do your cameras record at night?',
    a: 'Yes. Every CCTV camera we install includes IR night vision or full-colour night vision, giving you clear footage in near-total darkness.',
  },
  {
    q: 'Do you install for residential and commercial properties?',
    a: 'Absolutely. We handle everything from single-family homes to multi-site commercial and industrial premises across Australia.',
  },
  {
    q: 'How long does a typical installation take?',
    a: 'A standard residential system (4–8 cameras) takes 3–5 hours. Larger commercial installs are quoted with a dedicated project timeline.',
  },
  {
    q: 'Is the installation fee per camera or per job?',
    a: `The installation fee is a flat $${cctvPricing.installFee} per job, regardless of the number of devices — so the more you install, the better the value.`,
  },
  {
    q: 'Can you integrate with my existing cameras?',
    a: "We can integrate new IP cameras with most existing NVR/DVR systems. Contact us with your current setup and we'll advise on compatibility.",
  },
]

export default function CctvLandingPage() {
  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-[#0F6E56] to-[#0a5a45] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
            Professional Installation
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            CCTV &amp; Security Systems<br className="hidden sm:block" /> for Every Property
          </h1>
          <p className="text-lg text-[#E1F5EE] mb-8 max-w-2xl mx-auto">
            Licensed technicians. Competitive pricing. Same-week installs.
            Protecting homes and businesses across Australia.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/services/cctv-installation/quote"
              className="bg-white text-[#0F6E56] font-semibold px-8 py-3 rounded-xl hover:bg-[#E1F5EE] transition-colors"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/services/cctv-installation/products"
              className="border border-white/60 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              View Products &amp; Prices
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trust bar ───────────────────────────────────────────────── */}
      <section className="bg-[#E1F5EE] py-6 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {benefits.map(({ Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-sm font-medium text-[#0F6E56]">
              <Icon className="w-5 h-5 flex-shrink-0" />
              {text}
            </div>
          ))}
        </div>
      </section>

      {/* ── Solutions we install ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Solutions We Install
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            From a single CCTV camera to a fully integrated security ecosystem — we supply and install everything.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cctvProducts.map((product) => {
            const Icon = productIconMap[product.id] ?? Camera
            return (
              <div
                key={product.id}
                className="border border-gray-200 rounded-xl p-6 hover:border-[#5DCAA5] hover:shadow-sm transition-all"
              >
                <div className="w-11 h-11 bg-[#E1F5EE] rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-[#0F6E56]" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{product.label}</h3>
                <p className="text-sm text-gray-500 mb-3">{product.description}</p>
                <p className="text-[#0F6E56] font-bold text-lg">
                  from ${product.unitPrice.toLocaleString('en-AU')}
                </p>
              </div>
            )
          })}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/services/cctv-installation/products"
            className="inline-flex items-center gap-2 text-[#0F6E56] font-semibold hover:underline"
          >
            See full product list &amp; pricing <ArrowRight className="w-4 h-4" />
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
              href="/services/cctv-installation/quote"
              className="inline-block bg-[#0F6E56] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#0a5a45] transition-colors"
            >
              Start Your Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* ── Social proof ────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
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
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-3xl mx-auto">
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
        </div>
      </section>

      {/* ── Contact / bottom CTA ────────────────────────────────────── */}
      <section className="bg-[#0F6E56] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Ready to Secure Your Property?
          </h2>
          <p className="text-[#E1F5EE] mb-8">
            Get an instant online quote or call us to speak with a security consultant.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/services/cctv-installation/quote"
              className="bg-white text-[#0F6E56] font-semibold px-8 py-3 rounded-xl hover:bg-[#E1F5EE] transition-colors"
            >
              Get a Free Quote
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
