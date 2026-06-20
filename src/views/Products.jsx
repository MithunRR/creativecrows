'use client'

import Link from 'next/link'
import { Check, ArrowRight, Rocket, SlidersHorizontal, LifeBuoy } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import CTASection from '../components/CTASection.jsx'
import Icon from '../components/Icon.jsx'
import { services } from '../data/services.js'

const products = services.filter((s) => s.category === 'Products')

const whyPoints = [
  {
    icon: Rocket,
    title: 'Ready to deploy',
    desc: 'Battle-tested products you can launch fast — no building from scratch.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Customisable',
    desc: 'Tailor features, branding and workflows to fit how your business runs.',
  },
  {
    icon: LifeBuoy,
    title: 'Fully supported',
    desc: 'Ongoing updates, training and dependable support from our team.',
  },
]

export default function Products() {
  return (
    <>
      <PageHeader
        eyebrow="Our Products"
        title="Ready-to-deploy products"
        subtitle="Powerful, in-house built products designed to get your business up and running quickly — customisable, secure and fully supported."
      />

      {/* Featured products */}
      <section className="section">
        <div className="container-px space-y-10 sm:space-y-14">
          {products.map((p, i) => {
            const reversed = i % 2 === 1
            return (
              <ScrollReveal key={p.slug} delay={0.05}>
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                  {/* Visual / checklist panel */}
                  <div className={`card-surface p-7 sm:p-8 ${reversed ? 'lg:order-2' : ''}`}>
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20">
                      <Icon name={p.icon} size={32} />
                    </span>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                            <Check size={13} strokeWidth={3} />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Copy */}
                  <div className={reversed ? 'lg:order-1' : ''}>
                    <span className="eyebrow">{p.category}</span>
                    <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      {p.title}
                    </h2>
                    <p className="mt-4 leading-relaxed text-slate-400">{p.description}</p>
                    <Link href={`/services/${p.slug}`} className="btn-primary mt-7">
                      Learn more
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </section>

      {/* Why our products */}
      <section className="section section-alt">
        <div className="container-px">
          <SectionHeading
            eyebrow="Why our products"
            title="Built to launch, made to last"
            subtitle="Everything you need to go live quickly — and grow without limits."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {whyPoints.map((w, i) => (
              <ScrollReveal key={w.title} delay={i * 0.08}>
                <div className="card-surface h-full p-7 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20">
                    <w.icon size={24} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{w.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want a custom product?"
        highlight="custom product?"
        subtitle="We also build bespoke software tailored to your business."
        primary={{ label: 'Request a demo', to: '/contact' }}
        secondary={{ label: 'All services', to: '/services' }}
      />
    </>
  )
}
