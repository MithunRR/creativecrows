'use client'

import ServiceCard from '../components/ServiceCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import PageHeader from '../components/PageHeader.jsx'
import CTASection from '../components/CTASection.jsx'
import { services } from '../data/services.js'

const process = [
  { step: '01', title: 'Discover', desc: 'We learn your goals, audience and challenges to define the right strategy.' },
  { step: '02', title: 'Design', desc: 'We craft intuitive, on-brand experiences with prototypes you can review.' },
  { step: '03', title: 'Develop', desc: 'We build fast, scalable, well-tested products using modern tech.' },
  { step: '04', title: 'Deliver & Grow', desc: 'We launch, measure and continuously optimise for results.' },
]

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Everything you need to grow online"
        subtitle="One partner for design, development, software, mobile, cloud and marketing — so your digital presence stays consistent and powerful."
      />

      <section className="section">
        <div className="container-px">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ScrollReveal key={s.slug} delay={(i % 3) * 0.06}>
                <ServiceCard service={s} showFeatures />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section-alt">
        <div className="container-px">
          <SectionHeading
            eyebrow="How we work"
            title="A proven process"
            subtitle="Transparent, collaborative and focused on outcomes at every step."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <ScrollReveal key={p.step} delay={i * 0.08}>
                <div className="card-surface relative h-full p-6 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover">
                  <span className="font-display text-5xl font-bold text-white/10">{p.step}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure which service fits? Let's talk."
        highlight="Let's talk."
        subtitle="Tell us about your project and we'll recommend the best path forward."
        primary={{ label: 'Book a free consultation', to: '/contact' }}
        secondary={{ label: 'Get a free SEO audit', to: '/seo-audit' }}
      />
    </>
  )
}
