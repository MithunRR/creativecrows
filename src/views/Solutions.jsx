'use client'

import { Building2, ShoppingBag, GraduationCap, HeartPulse, Landmark, Rocket } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import CTASection from '../components/CTASection.jsx'

const solutions = [
  { icon: Rocket, title: 'Startups', desc: 'MVPs, branding and growth marketing to launch fast and scale with confidence.' },
  { icon: ShoppingBag, title: 'E-commerce', desc: 'Conversion-focused online stores with secure payments and inventory management.' },
  { icon: GraduationCap, title: 'Education', desc: 'Portals, LMS platforms and websites for universities, schools and institutes.' },
  { icon: HeartPulse, title: 'Healthcare', desc: 'Secure, compliant platforms for clinics, hospitals and health businesses.' },
  { icon: Landmark, title: 'Government & Institutions', desc: 'Robust, security-audited platforms with role-based access and reliability.' },
  { icon: Building2, title: 'Enterprises', desc: 'Custom software, ERPs and cloud infrastructure built to scale across teams.' },
]

const capabilities = [
  { title: 'End-to-end delivery', desc: 'Strategy, design, build and launch — all under one roof.' },
  { title: 'Scalable cloud infra', desc: 'AWS-powered architecture that grows with your demand.' },
  { title: 'Ongoing support', desc: 'Reliable maintenance and prompt, dependable support.' },
  { title: 'Data security', desc: 'Security-first engineering and regular audits.' },
]

export default function Solutions() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Tailored solutions for every industry"
        subtitle="Whatever your sector, we combine design, engineering and marketing into solutions that fit your goals and scale with you."
      />

      <section className="section">
        <div className="container-px">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <ScrollReveal key={s.title} delay={(i % 3) * 0.06}>
                <div className="group h-full card-surface p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-card-hover">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20 transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent">
                    <s.icon size={24} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-px">
          <SectionHeading
            eyebrow="What you get"
            title="A partner that delivers end to end"
            subtitle="From first idea to ongoing growth, we cover every part of your digital journey."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.08}>
                <div className="card-surface h-full p-6 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover">
                  <span className="font-display text-3xl font-bold gradient-text">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{c.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Let's solve it together"
        highlight="solve it together"
        subtitle="Tell us your challenge and we'll design the right solution."
        primary={{ label: 'Talk to us', to: '/contact' }}
        secondary={{ label: 'View services', to: '/services' }}
      />
    </>
  )
}
