'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Car, ShieldCheck, ArrowRight, Calendar, MapPin } from 'lucide-react'
import { vehicles } from '@/data/car-rental-products'
import type { Vehicle } from '@/data/car-rental-products'
import { site } from '@/data/site'

// ─────────────────────────────────────────────────────────────────────────────
// TODO(backend): Replace this entire function with real pricing logic.
//
// A production implementation must account for:
//   • Live availability check against the fleet management system
//   • Seasonal / demand-based rate adjustments
//   • Bond / security deposit calculation
//   • Insurance & excess waiver product selection
//   • Young-driver or additional-driver surcharges
//   • Extras hire (GPS, child seat, roof rack, etc.)
//   • One-way hire fees if pickup ≠ return location
//   • GST (currently not applied — confirm with accountant whether B2C rentals are GST-inclusive)
//
// Current placeholder: flat daily rate × number of days, no adjustments applied.
// ─────────────────────────────────────────────────────────────────────────────
function calcEstimate(
  vehicleId: string,
  pickupDate: string,
  returnDate: string,
): { vehicle: Vehicle; days: number; subtotal: number } | null {
  const vehicle = vehicles.find(v => v.id === vehicleId)
  if (!vehicle || !pickupDate || !returnDate) return null

  const start = new Date(pickupDate)
  const end   = new Date(returnDate)
  if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start) return null

  const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  const subtotal = days * vehicle.dailyRate   // placeholder — see TODO above

  return { vehicle, days, subtotal }
}

const formatAUD = (n: number) =>
  n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 0 })

const today = new Date().toISOString().split('T')[0]

export default function CarRentalQuoteForm() {
  const searchParams = useSearchParams()
  const preselected = searchParams.get('vehicle') ?? ''

  const [vehicleId, setVehicleId]     = useState(preselected)
  const [pickupDate, setPickupDate]   = useState('')
  const [returnDate, setReturnDate]   = useState('')
  const [location, setLocation]       = useState('')
  const [contact, setContact]         = useState({ fname: '', lname: '', email: '', phone: '', notes: '' })
  const [error, setError]             = useState<string | null>(null)
  const [submitted, setSubmitted]     = useState(false)

  const estimate = calcEstimate(vehicleId, pickupDate, returnDate)

  const handleSubmit = () => {
    if (!vehicleId || !pickupDate || !returnDate || !location) {
      setError('Please select a vehicle, pickup and return dates, and a pickup location.')
      return
    }
    if (!contact.fname || !contact.email || !contact.phone) {
      setError('Please fill in your name, email and phone number.')
      return
    }
    setError(null)
    // TODO(backend): POST to /api/car-rental-quote (email + CRM)
    setSubmitted(true)
  }

  // ── Header shared between form and success ─────────────────────────────────
  const Header = () => (
    <div className="flex items-center gap-2.5 mb-8 pb-4 border-b border-gray-100">
      <div className="w-[38px] h-[38px] bg-[#0F6E56] rounded-lg flex items-center justify-center">
        <Car className="w-5 h-5 text-white" />
      </div>
      <div className="text-[17px] font-medium text-gray-900">{site.name}</div>
    </div>
  )

  // ── Success screen ─────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="max-w-[680px] mx-auto px-4 py-6">
        <Header />
        <div className="text-center py-8 px-4">
          <div className="w-14 h-14 bg-[#E1F5EE] rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-7 h-7 text-[#0F6E56]" />
          </div>
          <h2 className="text-[20px] font-medium text-gray-900 mb-2">Quote request received!</h2>
          <p className="text-[14px] text-gray-500 leading-relaxed">
            We&apos;ll confirm availability and send your quote within 1 business hour.<br />
            Check your inbox — and feel free to call us if you need a faster response.
          </p>
          <div className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-full bg-[#E1F5EE] text-[#085041] mt-4">
            <ShieldCheck className="w-3 h-3" /> Quote valid for 30 days
          </div>
        </div>
      </div>
    )
  }

  const inputCls = 'w-full border border-gray-100 rounded-lg px-3 py-[9px] text-[14px] bg-white text-gray-900 outline-none focus:border-[#5DCAA5] transition-colors'
  const labelCls = 'text-[12px] text-gray-500 block mb-1'

  return (
    <div className="max-w-[680px] mx-auto px-4 py-6 pb-8">
      <Header />

      <h1 className="text-[20px] font-medium text-gray-900 mb-1">Request a Rental Quote</h1>
      <p className="text-[13px] text-gray-500 mb-6">
        Fill in your booking details below and we&apos;ll confirm availability and pricing.
      </p>

      {/* ── Section 1: Booking details ──────────────────────────────── */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-[#0F6E56]" />
          <h2 className="text-[13px] font-semibold text-gray-700 uppercase tracking-wide">Booking Details</h2>
        </div>

        {/* Vehicle select */}
        <div className="mb-4">
          <label className={labelCls}>Vehicle</label>
          <select
            value={vehicleId}
            onChange={e => setVehicleId(e.target.value)}
            className={inputCls}
          >
            <option value="">Select a vehicle…</option>
            {vehicles.map(v => (
              <option key={v.id} value={v.id}>
                {v.name} — {formatAUD(v.dailyRate)}/day
              </option>
            ))}
          </select>
        </div>

        {/* Dates — stack on mobile, side-by-side on sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
          <div>
            <label className={labelCls}>Pickup date</label>
            <input
              type="date"
              min={today}
              value={pickupDate}
              onChange={e => { setPickupDate(e.target.value); if (returnDate && e.target.value >= returnDate) setReturnDate('') }}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Return date</label>
            <input
              type="date"
              min={pickupDate || today}
              value={returnDate}
              onChange={e => setReturnDate(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        {/* Pickup location */}
        <div>
          <label className={labelCls}>
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Pickup location</span>
          </label>
          <input
            type="text"
            value={location}
            onChange={e => setLocation(e.target.value)}
            placeholder="e.g. Sydney CBD, Airport, Parramatta"
            className={inputCls}
          />
        </div>
      </div>

      {/* ── Estimate card (shown when vehicle + valid dates are set) ── */}
      {estimate && (
        <div className="bg-gray-50 rounded-xl p-5 mb-6 border border-gray-100">
          <h3 className="text-[13px] font-medium text-gray-500 mb-3 uppercase tracking-[0.05em]">
            Estimated Cost
          </h3>
          <div className="flex justify-between text-[13px] text-gray-900 py-1 border-b border-gray-100">
            <span>{estimate.vehicle.name}</span>
            <span>{formatAUD(estimate.vehicle.dailyRate)}/day</span>
          </div>
          <div className="flex justify-between text-[13px] text-gray-900 py-1 border-b border-gray-100">
            <span>Duration</span>
            <span>{estimate.days} day{estimate.days !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex justify-between text-[16px] font-medium text-gray-900 py-1 pt-2.5">
            <span>Estimated Total</span>
            <span>{formatAUD(estimate.subtotal)}</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-2">
            Estimate only — final price confirmed on booking. Bond, insurance and extras not included.
          </p>
        </div>
      )}

      {/* ── Section 2: Contact details ──────────────────────────────── */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-4 h-4 text-[#0F6E56]" />
          <h2 className="text-[13px] font-semibold text-gray-700 uppercase tracking-wide">Your Details</h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <div>
            <label className={labelCls}>First name</label>
            <input type="text" value={contact.fname} onChange={e => setContact(c => ({ ...c, fname: e.target.value }))} placeholder="John" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Last name</label>
            <input type="text" value={contact.lname} onChange={e => setContact(c => ({ ...c, lname: e.target.value }))} placeholder="Smith" className={inputCls} />
          </div>
        </div>

        <div className="mb-4">
          <label className={labelCls}>Email address</label>
          <input type="email" value={contact.email} onChange={e => setContact(c => ({ ...c, email: e.target.value }))} placeholder="john@example.com.au" className={inputCls} />
        </div>

        <div className="mb-4">
          <label className={labelCls}>Phone number</label>
          <input type="tel" value={contact.phone} onChange={e => setContact(c => ({ ...c, phone: e.target.value }))} placeholder="04xx xxx xxx" className={inputCls} />
        </div>

        <div>
          <label className={labelCls}>Notes or special requirements (optional)</label>
          <textarea
            value={contact.notes}
            onChange={e => setContact(c => ({ ...c, notes: e.target.value }))}
            placeholder="e.g. child seat needed, early pickup, one-way hire…"
            rows={3}
            className="w-full border border-gray-100 rounded-lg px-3 py-[9px] text-[14px] bg-white text-gray-900 outline-none focus:border-[#5DCAA5] transition-colors resize-none"
          />
        </div>
      </div>

      {error && <p className="text-[12px] text-red-700 mb-3">{error}</p>}

      <button
        type="button"
        onClick={handleSubmit}
        className="w-full py-[11px] px-5 bg-[#0F6E56] text-white rounded-lg text-[14px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#085041] transition-colors"
      >
        Send Quote Request <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  )
}
