'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Shield } from 'lucide-react'
import { site } from '@/data/site'
import { services } from '@/data/services'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-[#0F6E56]">
            <Shield className="w-6 h-6" />
            {site.name}
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            {services.map((s) => (
              <Link key={s.slug} href={s.href} className="hover:text-[#0F6E56] transition-colors">
                {s.title}
              </Link>
            ))}
            <Link
              href="/services/cctv-installation/quote"
              className="bg-[#0F6E56] text-white px-4 py-2 rounded-lg hover:bg-[#0a5a45] transition-colors"
            >
              Get a Quote
            </Link>
          </nav>

          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <nav className="md:hidden pb-4 flex flex-col gap-3 text-sm font-medium">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={s.href}
                className="text-gray-600 hover:text-[#0F6E56]"
                onClick={() => setOpen(false)}
              >
                {s.title}
              </Link>
            ))}
            <Link
              href="/services/cctv-installation/quote"
              className="bg-[#0F6E56] text-white px-4 py-2 rounded-lg text-center"
              onClick={() => setOpen(false)}
            >
              Get a Quote
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
