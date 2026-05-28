import Link from 'next/link'
import { Camera, Car, ArrowRight } from 'lucide-react'
import type { Service } from '@/data/services'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  camera: Camera,
  car: Car,
}

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon] ?? Camera

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-[#5DCAA5] transition-all">
      <div className="w-12 h-12 bg-[#E1F5EE] rounded-xl flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-[#0F6E56]" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
      <p className="text-gray-600 text-sm mb-4">{service.description}</p>
      <Link
        href={service.href}
        className="inline-flex items-center gap-1 text-[#0F6E56] font-medium text-sm hover:gap-2 transition-all"
      >
        {service.ctaLabel}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  )
}
