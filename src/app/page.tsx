import type { Metadata } from 'next'
import Link from 'next/link'
import ServiceCard from '@/components/ServiceCard'
import { services } from '@/data/services'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: site.name,
  description: site.tagline,
}

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#0F6E56] to-[#0a5a45] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{site.name}</h1>
          <p className="text-xl text-[#E1F5EE] mb-8 max-w-2xl mx-auto">{site.tagline}</p>
          <Link
            href="/services/cctv-installation/quote"
            className="inline-block bg-white text-[#0F6E56] font-semibold px-8 py-3 rounded-xl hover:bg-[#E1F5EE] transition-colors"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Services</h2>
        <p className="text-gray-600 mb-8">
          Professional solutions for your security and mobility needs.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
    </>
  )
}
