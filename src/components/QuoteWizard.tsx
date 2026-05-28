'use client'

import { useState } from 'react'
import {
  ShieldCheck,
  Home, Building2, Building, Landmark,
  Video, BellRing, DoorOpen, PhoneCall, ShieldAlert, Flame,
  Zap, CalendarDays, Calendar, Clock,
  ArrowRight, ArrowLeft, FileText,
} from 'lucide-react'
import { cctvProducts, cctvPricing } from '@/data/cctv-products'
import { site } from '@/data/site'

// Prices always come from the single source of truth — never hard-coded here
const priceMap = Object.fromEntries(cctvProducts.map(p => [p.id, p.unitPrice]))

// Labels used in the quote summary (match original template)
const summaryLabel: Record<string, string> = {
  cctv:      'CCTV Cameras',
  alarm:     'Alarm Systems',
  access:    'Access Control',
  intercom:  'Intercoms',
  perimeter: 'Perimeter Detection',
  smoke:     'Smoke Alarms',
}

const propertyTypes = [
  { val: 'residential', label: 'Residential',      sub: 'Home & apartments',     Icon: Home },
  { val: 'commercial',  label: 'Commercial',        sub: 'Offices & retail',      Icon: Building2 },
  { val: 'industrial',  label: 'Industrial',        sub: 'Warehouses & sites',    Icon: Building },
  { val: 'strata',      label: 'Strata / Body Corp', sub: 'Multi-unit buildings', Icon: Landmark },
]

// priceSuffix is a unit label only — the price value always comes from priceMap (src/data/cctv-products.ts)
const solutionOptions = [
  { val: 'cctv',      label: 'CCTV Cameras',        priceSuffix: '/cam',  Icon: Video },
  { val: 'alarm',     label: 'Alarm System',         priceSuffix: '',      Icon: BellRing },
  { val: 'access',    label: 'Access Control',       priceSuffix: '/door', Icon: DoorOpen },
  { val: 'intercom',  label: 'Intercom',             priceSuffix: '',      Icon: PhoneCall },
  { val: 'perimeter', label: 'Perimeter Detection',  priceSuffix: '',      Icon: ShieldAlert },
  { val: 'smoke',     label: 'Smoke Alarms',         priceSuffix: '/unit', Icon: Flame },
]

const timingOptions = [
  { val: 'now',    label: 'ASAP',           sub: 'Within this week',     Icon: Zap },
  { val: '2weeks', label: 'Next 2 weeks',   sub: 'Planning ahead',       Icon: CalendarDays },
  { val: 'month',  label: 'This month',     sub: 'No rush',              Icon: Calendar },
  { val: 'later',  label: 'Just exploring', sub: 'Getting a price idea', Icon: Clock },
]

const initialQty = Object.fromEntries(cctvProducts.map(p => [p.id, 1]))

// ── Reusable nav buttons ─────────────────────────────────────────────────────

function BtnNext({ onClick, label = 'Continue' }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex-1 py-[11px] px-5 bg-[#0F6E56] text-white rounded-lg text-[14px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#085041] transition-colors"
    >
      {label} <ArrowRight className="w-4 h-4" />
    </button>
  )
}

function BtnBack({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-[18px] py-2.5 border border-gray-200 rounded-lg bg-transparent text-gray-500 text-[14px] hover:bg-gray-50 transition-colors"
    >
      <ArrowLeft className="w-4 h-4" />
    </button>
  )
}

function StepHeader({ n, title }: { n: number; title: string }) {
  return (
    <>
      <div className="text-[12px] font-medium text-[#0F6E56] uppercase tracking-[0.06em] mb-1.5">
        Step {n} of 5
      </div>
      <div className="text-[20px] font-medium text-gray-900 mb-6 leading-[1.3]">{title}</div>
    </>
  )
}

function ErrorMsg({ msg }: { msg: string | null }) {
  if (!msg) return null
  return <p className="text-[12px] text-red-700 mb-3">{msg}</p>
}

// ── Main component ───────────────────────────────────────────────────────────

export default function QuoteWizard() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const [ptype, setPtype]       = useState<string | null>(null)
  const [solutions, setSolutions] = useState<string[]>([])
  const [qty, setQty]           = useState<Record<string, number>>(initialQty)
  const [timing, setTiming]     = useState<string | null>(null)

  const [contact, setContact] = useState({
    fname: '', lname: '', email: '', phone: '', suburb: '', source: '',
  })
  const [error, setError] = useState<string | null>(null)

  const toggleSolution = (val: string) => {
    setSolutions(prev =>
      prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]
    )
    setError(null)
  }

  const changeQty = (id: string, delta: number) =>
    setQty(prev => ({ ...prev, [id]: Math.max(1, prev[id] + delta) }))

  const calcTotal = () => {
    let sub = cctvPricing.installFee
    solutions.forEach(s => { sub += priceMap[s] * qty[s] })
    const gst = sub * cctvPricing.gstRate
    return { sub, gst, total: sub + gst }
  }

  const goNext = () => {
    if (step === 0 && !ptype)               { setError('Please select a property type.'); return }
    if (step === 1 && solutions.length === 0) { setError('Please select at least one solution.'); return }
    if (step === 3 && !timing)              { setError('Please select a timeframe.'); return }
    setError(null)
    setStep(s => s + 1)
  }

  const goBack = () => { setError(null); setStep(s => s - 1) }

  const handleSubmit = () => {
    if (!contact.fname || !contact.email || !contact.phone) {
      setError('Please fill in your name, email and phone number.')
      return
    }
    setError(null)
    // TODO(backend): POST to /api/quote (email + CRM)
    setSubmitted(true)
  }

  // ── Shared header ──────────────────────────────────────────────────────────
  const Header = () => (
    <div className="flex items-center gap-2.5 mb-8 pb-4 border-b border-gray-100">
      <div className="w-[38px] h-[38px] bg-[#0F6E56] rounded-lg flex items-center justify-center">
        <ShieldCheck className="w-5 h-5 text-white" />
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
          <h2 className="text-[20px] font-medium text-gray-900 mb-2">Quote sent successfully!</h2>
          <p className="text-[14px] text-gray-500 leading-relaxed">
            Your personalised quote has been emailed to you.<br />
            Our team will also follow up within 1 business day.
          </p>
          <div className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-full bg-[#E1F5EE] text-[#085041] mt-4">
            <ShieldCheck className="w-3 h-3" /> Quote valid for 30 days
          </div>
        </div>
      </div>
    )
  }

  const { sub, gst, total } = calcTotal()

  return (
    <div className="max-w-[680px] mx-auto px-4 py-6 pb-8">
      <Header />

      {/* Progress bar — 5 segments */}
      <div className="flex gap-1.5 mb-7">
        {[0, 1, 2, 3, 4].map(i => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i < step ? 'bg-[#5DCAA5]' : i === step ? 'bg-[#0F6E56]' : 'bg-gray-100'
            }`}
          />
        ))}
      </div>

      {/* ── Step 0: Property type ──────────────────────────────────────────── */}
      {step === 0 && (
        <div>
          <StepHeader n={1} title="What type of property are you securing?" />
          <div className="grid grid-cols-2 gap-2.5 mb-6">
            {propertyTypes.map(({ val, label, sub: subLabel, Icon }) => (
              <button
                key={val}
                type="button"
                onClick={() => { setPtype(val); setError(null) }}
                className={`border rounded-xl p-4 text-center transition-colors ${
                  ptype === val
                    ? 'border-2 border-[#0F6E56] bg-[#E1F5EE]'
                    : 'border border-gray-100 bg-white hover:border-[#5DCAA5] hover:bg-gray-50'
                }`}
              >
                <Icon className="w-7 h-7 text-[#0F6E56] mx-auto mb-2" />
                <div className="text-[13px] font-medium text-gray-900">{label}</div>
                <div className="text-[11px] text-gray-500 mt-0.5">{subLabel}</div>
              </button>
            ))}
          </div>
          <ErrorMsg msg={error} />
          <div className="flex gap-2.5 mt-6">
            <BtnNext onClick={goNext} />
          </div>
        </div>
      )}

      {/* ── Step 1: Solutions (multi-select) ───────────────────────────────── */}
      {step === 1 && (
        <div>
          <StepHeader n={2} title="Which security solutions do you need?" />
          <div className="grid grid-cols-2 gap-2 mb-6">
            {solutionOptions.map(({ val, label, priceSuffix, Icon }) => (
              <button
                key={val}
                type="button"
                onClick={() => toggleSolution(val)}
                className={`flex items-center gap-2.5 border rounded-lg px-3 py-2.5 transition-colors text-left ${
                  solutions.includes(val)
                    ? 'border-[1.5px] border-[#0F6E56] bg-[#E1F5EE]'
                    : 'border border-gray-100 bg-white hover:border-[#5DCAA5]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] text-[#0F6E56] flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-gray-900 truncate">{label}</div>
                  <div className="text-[11px] text-gray-500">
                    From ${priceMap[val].toLocaleString('en-AU')}{priceSuffix}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <ErrorMsg msg={error} />
          <div className="flex gap-2.5 mt-6">
            <BtnBack onClick={goBack} />
            <BtnNext onClick={goNext} />
          </div>
        </div>
      )}

      {/* ── Step 2: Quantities ─────────────────────────────────────────────── */}
      {step === 2 && (
        <div>
          <StepHeader n={3} title="How many of each do you need?" />
          <div className="mb-6">
            {solutionOptions
              .filter(o => solutions.includes(o.val))
              .map(({ val, label, Icon }) => (
                <div
                  key={val}
                  className="flex items-center justify-between border border-gray-100 rounded-lg px-3.5 py-2.5 mb-2 bg-white"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-[18px] h-[18px] text-[#0F6E56]" />
                    <div>
                      <div className="text-[13px] font-medium text-gray-900">{label}</div>
                      <div className="text-[11px] text-gray-500">
                        ${priceMap[val].toLocaleString('en-AU')} each + install
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => changeQty(val, -1)}
                      className="w-7 h-7 border border-gray-200 rounded-full bg-white flex items-center justify-center text-gray-900 hover:bg-gray-50 transition-colors text-base leading-none"
                    >
                      −
                    </button>
                    <span className="text-[14px] font-medium min-w-[20px] text-center text-gray-900">
                      {qty[val]}
                    </span>
                    <button
                      type="button"
                      onClick={() => changeQty(val, 1)}
                      className="w-7 h-7 border border-gray-200 rounded-full bg-white flex items-center justify-center text-gray-900 hover:bg-gray-50 transition-colors text-base leading-none"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
          </div>
          <div className="flex gap-2.5 mt-6">
            <BtnBack onClick={goBack} />
            <BtnNext onClick={goNext} />
          </div>
        </div>
      )}

      {/* ── Step 3: Timing ─────────────────────────────────────────────────── */}
      {step === 3 && (
        <div>
          <StepHeader n={4} title="When are you looking to install?" />
          <div className="grid grid-cols-2 gap-2.5 mb-6">
            {timingOptions.map(({ val, label, sub: subLabel, Icon }) => (
              <button
                key={val}
                type="button"
                onClick={() => { setTiming(val); setError(null) }}
                className={`border rounded-xl p-4 text-center transition-colors ${
                  timing === val
                    ? 'border-2 border-[#0F6E56] bg-[#E1F5EE]'
                    : 'border border-gray-100 bg-white hover:border-[#5DCAA5] hover:bg-gray-50'
                }`}
              >
                <Icon className="w-7 h-7 text-[#0F6E56] mx-auto mb-2" />
                <div className="text-[13px] font-medium text-gray-900">{label}</div>
                <div className="text-[11px] text-gray-500 mt-0.5">{subLabel}</div>
              </button>
            ))}
          </div>
          <ErrorMsg msg={error} />
          <div className="flex gap-2.5 mt-6">
            <BtnBack onClick={goBack} />
            <BtnNext onClick={goNext} />
          </div>
        </div>
      )}

      {/* ── Step 4: Contact + live summary ─────────────────────────────────── */}
      {step === 4 && (
        <div>
          <StepHeader n={5} title="Your details & instant quote" />

          <div className="grid grid-cols-2 gap-2.5 mb-4">
            <div>
              <label className="text-[12px] text-gray-500 block mb-1">First name</label>
              <input
                type="text"
                value={contact.fname}
                onChange={e => setContact(c => ({ ...c, fname: e.target.value }))}
                placeholder="John"
                className="w-full border border-gray-100 rounded-lg px-3 py-[9px] text-[14px] bg-white text-gray-900 outline-none focus:border-[#5DCAA5] transition-colors"
              />
            </div>
            <div>
              <label className="text-[12px] text-gray-500 block mb-1">Last name</label>
              <input
                type="text"
                value={contact.lname}
                onChange={e => setContact(c => ({ ...c, lname: e.target.value }))}
                placeholder="Smith"
                className="w-full border border-gray-100 rounded-lg px-3 py-[9px] text-[14px] bg-white text-gray-900 outline-none focus:border-[#5DCAA5] transition-colors"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="text-[12px] text-gray-500 block mb-1">Email address</label>
            <input
              type="email"
              value={contact.email}
              onChange={e => setContact(c => ({ ...c, email: e.target.value }))}
              placeholder="john@example.com.au"
              className="w-full border border-gray-100 rounded-lg px-3 py-[9px] text-[14px] bg-white text-gray-900 outline-none focus:border-[#5DCAA5] transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 mb-4">
            <div>
              <label className="text-[12px] text-gray-500 block mb-1">Phone number</label>
              <input
                type="tel"
                value={contact.phone}
                onChange={e => setContact(c => ({ ...c, phone: e.target.value }))}
                placeholder="04xx xxx xxx"
                className="w-full border border-gray-100 rounded-lg px-3 py-[9px] text-[14px] bg-white text-gray-900 outline-none focus:border-[#5DCAA5] transition-colors"
              />
            </div>
            <div>
              <label className="text-[12px] text-gray-500 block mb-1">Suburb / Postcode</label>
              <input
                type="text"
                value={contact.suburb}
                onChange={e => setContact(c => ({ ...c, suburb: e.target.value }))}
                placeholder="Brisbane, 4000"
                className="w-full border border-gray-100 rounded-lg px-3 py-[9px] text-[14px] bg-white text-gray-900 outline-none focus:border-[#5DCAA5] transition-colors"
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="text-[12px] text-gray-500 block mb-1">How did you hear about us?</label>
            <select
              value={contact.source}
              onChange={e => setContact(c => ({ ...c, source: e.target.value }))}
              className="w-full border border-gray-100 rounded-lg px-3 py-[9px] text-[14px] bg-white text-gray-900 outline-none focus:border-[#5DCAA5] transition-colors"
            >
              <option value="">Select an option</option>
              <option>Google</option>
              <option>Social Media</option>
              <option>Referral</option>
              <option>Other</option>
            </select>
          </div>

          {/* Live quote summary — computed from state, mirrors original buildSummary() */}
          <div className="bg-gray-50 rounded-xl p-5 mb-5 border border-gray-100">
            <h3 className="text-[13px] font-medium text-gray-500 mb-3 uppercase tracking-[0.05em]">
              Quote Summary
            </h3>

            {solutions.map(s => {
              const line = priceMap[s] * qty[s]
              return (
                <div key={s} className="flex justify-between text-[13px] text-gray-900 py-1 border-b border-gray-100">
                  <span>{summaryLabel[s]} × {qty[s]}</span>
                  <span>${line.toLocaleString('en-AU')}</span>
                </div>
              )
            })}

            <div className="flex justify-between text-[13px] text-gray-900 py-1 border-b border-gray-100">
              <span>Installation &amp; labour</span>
              <span>${cctvPricing.installFee.toLocaleString('en-AU')}</span>
            </div>
            <div className="flex justify-between text-[12px] text-gray-500 py-1 border-b border-gray-100">
              <span>Subtotal (ex. GST)</span>
              <span>${sub.toLocaleString('en-AU')}</span>
            </div>
            <div className="flex justify-between text-[12px] text-gray-500 py-1 border-b border-gray-100">
              <span>GST ({Math.round(cctvPricing.gstRate * 100)}%)</span>
              <span>${Math.round(gst).toLocaleString('en-AU')}</span>
            </div>
            <div className="flex justify-between text-[16px] font-medium text-gray-900 py-1 pt-2.5">
              <span>Total (AUD)</span>
              <span>${Math.round(total).toLocaleString('en-AU')}</span>
            </div>

            <div className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-full bg-[#E1F5EE] text-[#085041] mt-2">
              <ShieldCheck className="w-3 h-3" /> Valid 30 days · GST included
            </div>
          </div>

          <ErrorMsg msg={error} />

          <div className="flex gap-2.5 mt-6">
            <BtnBack onClick={goBack} />
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 py-[11px] px-5 bg-[#0F6E56] text-white rounded-lg text-[14px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#085041] transition-colors"
            >
              <FileText className="w-4 h-4" /> Generate My Quote &amp; Send Email
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
