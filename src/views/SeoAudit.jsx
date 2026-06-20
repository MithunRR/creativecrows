'use client'

import { useState } from 'react'
import { Check, Search, BarChart3, Trophy } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import CTASection from '../components/CTASection.jsx'

const deliverables = [
  'Technical SEO health check',
  'On-page & content analysis',
  'Site speed & Core Web Vitals',
  'Keyword & ranking overview',
  'Competitor snapshot',
  'Actionable recommendations',
]

const stats = [
  { icon: Search, value: '93%', label: 'of online experiences begin with a search engine' },
  { icon: BarChart3, value: '~75%', label: 'of clicks go to page-one results' },
  { icon: Trophy, value: 'Higher', label: 'close rates from SEO leads vs. outbound' },
]

export default function SeoAudit() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', website: '', email: '', phone: '' })

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend yet — front-end flow only. Wire to an email service
    // (Formspree / EmailJS / serverless function) when ready.
    setSent(true)
  }

  return (
    <>
      <PageHeader
        eyebrow="Free SEO Audit"
        title="Get a free SEO audit of your website"
        subtitle="Discover exactly what's holding your rankings back — and how to fix it. Request your complimentary, no-obligation audit below."
      />

      <section className="section">
        <div className="container-px grid items-start gap-10 lg:grid-cols-2">
          {/* What you'll get */}
          <ScrollReveal direction="right">
            <span className="eyebrow">What you'll get</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A clear, actionable picture of your <span className="gradient-text">search performance</span>
            </h2>
            <p className="mt-4 leading-relaxed text-slate-400">
              Our team reviews your site across the factors that move the needle — then hands you a
              prioritised list of fixes you can act on, whether you do it yourself or work with us.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="left">
            <div className="card-surface p-6 sm:p-8">
              {sent ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <Check size={36} strokeWidth={3} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">Audit requested!</h3>
                  <p className="mt-2 max-w-sm text-slate-400">
                    Thanks, {form.name || 'there'}. We'll review {form.website || 'your site'} and send
                    your free SEO audit within 1–2 business days.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setForm({ name: '', website: '', email: '', phone: '' })
                    }}
                    className="btn-ghost mt-8"
                  >
                    Request another audit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display text-lg font-semibold text-white">Request your free audit</h3>
                  <Field label="Full name" htmlFor="name">
                    <input id="name" name="name" required value={form.name} onChange={update} placeholder="Your name" className="input" />
                  </Field>
                  <Field label="Website URL" htmlFor="website">
                    <input id="website" name="website" type="url" required value={form.website} onChange={update} placeholder="https://yoursite.com" className="input" />
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Email" htmlFor="email">
                      <input id="email" name="email" type="email" required value={form.email} onChange={update} placeholder="you@company.com" className="input" />
                    </Field>
                    <Field label="Phone" htmlFor="phone">
                      <input id="phone" name="phone" value={form.phone} onChange={update} placeholder="+91 ..." className="input" />
                    </Field>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Get my free audit
                    <Search size={16} />
                  </button>
                  <p className="text-center text-xs text-slate-500">
                    100% free. No obligation. Your details are never shared.
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why SEO matters */}
      <section className="section section-alt">
        <div className="container-px">
          <div className="grid gap-6 md:grid-cols-3">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.08}>
                <div className="card-surface h-full p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20">
                    <s.icon size={24} />
                  </span>
                  <p className="mt-5 font-display text-3xl font-bold gradient-text">{s.value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to rank higher?"
        highlight="rank higher?"
        subtitle="Our digital marketing team turns audits into results."
        primary={{ label: 'Talk to an expert', to: '/contact' }}
        secondary={{ label: 'Digital marketing', to: '/services/digital-marketing' }}
      />
    </>
  )
}

function Field({ label, htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
      {children}
    </label>
  )
}
