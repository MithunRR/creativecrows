'use client'

import PageHeader from '../components/PageHeader.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import ClientMarquee from '../components/ClientMarquee.jsx'
import StatsCounter from '../components/StatsCounter.jsx'
import TestimonialCarousel from '../components/TestimonialCarousel.jsx'
import CTASection from '../components/CTASection.jsx'
import { clients } from '../data/clients.js'
import { stats } from '../data/company.js'

export default function Clients() {
  return (
    <>
      <PageHeader
        eyebrow="Our Clients"
        title="Trusted by 182+ organisations"
        subtitle="From universities and government bodies to fast-growing brands, we've partnered with organisations across every industry to build digital experiences that deliver."
      />

      {/* Logo wall */}
      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="In good company"
            title="Brands & institutions we work with"
            subtitle="A snapshot of the organisations that trust Creative Crows."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {clients.map((c, i) => (
              <ScrollReveal key={c.name} delay={(i % 4) * 0.05}>
                <div className="flex h-28 items-center justify-center rounded-2xl border border-white/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-300">
                  {c.logo ? (
                    <img
                      src={c.logo}
                      alt={`${c.name} logo`}
                      loading="lazy"
                      className="max-h-14 w-auto max-w-[140px] object-contain"
                    />
                  ) : (
                    <span className="text-center font-display font-semibold text-slate-700">{c.name}</span>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section pt-0">
        <div className="container-px">
          <ScrollReveal>
            <StatsCounter stats={stats} />
          </ScrollReveal>
        </div>
      </section>

      {/* Marquees */}
      <section className="section section-alt">
        <div className="container-px">
          <ScrollReveal>
            <p className="mb-10 text-center text-sm font-medium uppercase tracking-widest text-slate-400">
              182+ organisations trust Creative Crows
            </p>
          </ScrollReveal>
        </div>
        <ClientMarquee duration="50s" />
        <div className="mt-3">
          <ClientMarquee reverse duration="55s" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container-px">
          <SectionHeading eyebrow="Client love" title="What our clients say" />
          <div className="mt-14">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      <CTASection
        title="Become our next success story"
        highlight="success story"
        subtitle="Join the brands and institutions that trust Creative Crows."
        primary={{ label: 'Work with us', to: '/contact' }}
        secondary={{ label: 'See our work', to: '/portfolio' }}
      />
    </>
  )
}
