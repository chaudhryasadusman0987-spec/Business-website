import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Camera, Bell, KeyRound, Smartphone, ShieldCheck, Flame, ArrowRight, Info,
} from 'lucide-react'
import { cctvProducts, cctvPricing } from '@/data/cctv-products'

export const metadata: Metadata = {
  title: 'CCTV & Security Products',
  description:
    'Browse our full range of CCTV cameras, alarm systems, access control, intercom, perimeter protection and smoke detectors — with transparent AUD pricing.',
}

const productIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  cctv: Camera,
  alarm: Bell,
  access: KeyRound,
  intercom: Smartphone,
  perimeter: ShieldCheck,
  smoke: Flame,
}

const productFeatures: Record<string, string[]> = {
  cctv:      ['HD 1080p / 4K resolution', 'IR & colour night vision', 'IP66 weatherproof', 'Mobile app live view'],
  alarm:     ['Wireless PIR motion sensors', 'Pet-immune option', 'GSM + Wi-Fi backup', 'Smartphone alerts'],
  access:    ['Card, fob & PIN entry', 'Door-hold timer', 'Access logs & audit trail', 'Multi-door support'],
  intercom:  ['2-way HD video', 'Mobile app unlock', 'Visitor snapshot history', 'Works with existing wiring'],
  perimeter: ['Fence vibration sensors', 'Active IR beams', 'Zone-based alerts', 'Outdoor rated −40 °C to 65 °C'],
  smoke:     ['Photoelectric detection', 'Interconnectable network', 'AS 3786 compliant', '10-year sealed battery option'],
}

const formatAUD = (n: number) =>
  n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 0 })

export default function CctvProductsPage() {
  const gstPct = Math.round(cctvPricing.gstRate * 100)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex flex-wrap items-center gap-1">
        <Link href="/" className="hover:text-[#0F6E56]">Home</Link>
        <span>/</span>
        <Link href="/services/cctv-installation" className="hover:text-[#0F6E56]">CCTV Installation</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Products &amp; Pricing</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Products &amp; Pricing
        </h1>
        <p className="text-gray-600 max-w-2xl">
          Transparent, all-inclusive per-unit pricing. Mix and match products in our
          quote wizard and see your total — including installation and GST — before you commit.
        </p>
      </div>

      {/* Pricing notice */}
      <div className="flex items-start gap-3 bg-[#E1F5EE] border border-[#5DCAA5] rounded-xl p-4 mb-10 text-sm text-[#0F6E56]">
        <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <span>
          Prices shown are per unit, excluding GST. A flat installation fee of{' '}
          <strong>{formatAUD(cctvPricing.installFee)}</strong> applies per job.
          GST of <strong>{gstPct}%</strong> is added to your final quote total.
        </span>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
        {cctvProducts.map((product) => {
          const Icon = productIconMap[product.id] ?? Camera
          const features = productFeatures[product.id] ?? []
          const unitGst = product.unitPrice * cctvPricing.gstRate
          const unitTotal = product.unitPrice + unitGst

          return (
            <div
              key={product.id}
              className="flex flex-col border border-gray-200 rounded-xl overflow-hidden hover:border-[#5DCAA5] hover:shadow-md transition-all"
            >
              <div className="bg-[#E1F5EE] px-6 py-5 flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <Icon className="w-5 h-5 text-[#0F6E56]" />
                </div>
                <h2 className="font-semibold text-gray-900">{product.label}</h2>
              </div>

              <div className="flex-1 px-6 py-5">
                <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                <ul className="space-y-1.5 mb-5">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5DCAA5] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gray-100 px-6 py-4 bg-gray-50">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Per unit (ex GST)</p>
                    <p className="text-2xl font-bold text-[#0F6E56]">
                      {formatAUD(product.unitPrice)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 mb-0.5">Inc. GST</p>
                    <p className="text-sm font-semibold text-gray-700">
                      {formatAUD(unitTotal)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Installation fee callout */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">
            Flat Installation Fee — {formatAUD(cctvPricing.installFee)} per job
          </h3>
          <p className="text-sm text-gray-600">
            One fee covers all devices in a single visit, no matter how many items you order.
            GST of {gstPct}% is added to the installation fee in your quote total.
          </p>
        </div>
        <Link
          href="/services/cctv-installation/quote"
          className="flex-shrink-0 bg-[#0F6E56] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#0a5a45] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
        >
          Build My Quote <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Bottom CTA */}
      <div className="text-center">
        <p className="text-gray-600 mb-4">
          Not sure what you need? Use the quote wizard — it guides you through each option.
        </p>
        <Link
          href="/services/cctv-installation/quote"
          className="inline-flex items-center gap-2 bg-[#0F6E56] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#0a5a45] transition-colors"
        >
          Get a Free Instant Quote <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}
