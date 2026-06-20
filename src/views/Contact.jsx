'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import { company } from '../data/company.js'

const serviceOptions = [
  'Web Design & Development',
  'Software Development',
  'Mobile Applications',
  'Visual & Graphic Design',
  'E-commerce Solutions',
  'Digital Marketing',
  'Cloud & Hosting',
  'Other',
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })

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
        eyebrow="Get in touch"
        title="Let's build something great together"
        subtitle="Tell us about your project and we'll get back to you within one business day."
      />

      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-5">
          {/* Info column */}
          <ScrollReveal direction="right" className="lg:col-span-2">
            <div className="space-y-6">
              <div className="card-surface p-6">
                <h3 className="font-display text-lg font-semibold text-white">Contact details</h3>
                <ul className="mt-5 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-300">
                      <Mail size={18} />
                    </span>
                    <div>
                      <p className="text-slate-500">Email</p>
                      <a href={`mailto:${company.email}`} className="font-medium text-white hover:text-brand-300">
                        {company.email}
                      </a>
                    </div>
                  </li>
                  {company.phones.map((p) => (
                    <li key={p.tel} className="flex items-start gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-300">
                        <Phone size={18} />
                      </span>
                      <div>
                        <p className="text-slate-500">{p.label}</p>
                        <a href={`tel:${p.tel}`} className="font-medium text-white hover:text-brand-300">
                          {p.number}
                        </a>
                      </div>
                    </li>
                  ))}
                  <li className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-300">
                      <Clock size={18} />
                    </span>
                    <div>
                      <p className="text-slate-500">Working hours</p>
                      <p className="font-medium text-white">Mon – Sat, 10:00 – 19:00 IST</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="card-surface p-6">
                <h3 className="font-display text-lg font-semibold text-white">Our offices</h3>
                <ul className="mt-5 space-y-5 text-sm">
                  {company.offices.map((o) => (
                    <li key={o.city} className="flex items-start gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-300">
                        <MapPin size={18} />
                      </span>
                      <div>
                        <p className="font-semibold text-white">
                          {o.city} <span className="text-xs font-medium text-brand-300">· {o.type}</span>
                        </p>
                        <p className="text-slate-400">{o.address}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>

          {/* Form column */}
          <ScrollReveal direction="left" className="lg:col-span-3">
            <div className="card-surface p-6 sm:p-8">
              {sent ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 size={36} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">Message sent!</h3>
                  <p className="mt-2 max-w-sm text-slate-400">
                    Thanks for reaching out, {form.name || 'there'}. Our team will get back to you
                    within one business day.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setForm({ name: '', email: '', phone: '', service: '', message: '' })
                    }}
                    className="btn-ghost mt-8"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" htmlFor="name">
                      <input id="name" name="name" required value={form.name} onChange={update} placeholder="Your name" className="input" />
                    </Field>
                    <Field label="Email" htmlFor="email">
                      <input id="email" name="email" type="email" required value={form.email} onChange={update} placeholder="you@company.com" className="input" />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Phone" htmlFor="phone">
                      <input id="phone" name="phone" value={form.phone} onChange={update} placeholder="+91 ..." className="input" />
                    </Field>
                    <Field label="Service of interest" htmlFor="service">
                      <select id="service" name="service" value={form.service} onChange={update} className="input">
                        <option value="" disabled>
                          Select a service
                        </option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s} className="bg-night-900">
                            {s}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Project details" htmlFor="message">
                    <textarea id="message" name="message" required rows={5} value={form.message} onChange={update} placeholder="Tell us a bit about what you need..." className="input resize-none" />
                  </Field>

                  <button type="submit" className="btn-primary w-full">
                    Send message
                    <Send size={16} />
                  </button>
                  <p className="text-center text-xs text-slate-500">
                    We respect your privacy. Your details are never shared.
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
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
