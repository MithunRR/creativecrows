'use client'

import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import CTASection from '../components/CTASection.jsx'
import { team } from '../data/team.js'

const culture = [
  { title: 'Learn & grow', desc: 'Continuous upskilling, mentorship and room to take ownership.' },
  { title: 'Collaborate', desc: 'Designers, developers and marketers working side by side.' },
  { title: 'Build that matters', desc: 'Real products for real clients, shipped with pride.' },
]

export default function Team() {
  return (
    <>
      <PageHeader
        eyebrow="Our Team"
        title="Meet the crows behind the work"
        subtitle="A multi-disciplinary team of designers, engineers, marketers and strategists — united by craft, curiosity and care for our clients."
      />

      {/* Team grid */}
      <section className="section">
        <div className="container-px">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {team.map((m, i) => (
              <ScrollReveal key={m.name + i} delay={(i % 4) * 0.06}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-night-850/70 shadow-card transition-colors duration-300 hover:border-brand-500/40"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={m.photo}
                      alt={`${m.name} — ${m.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/20 to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-white">{m.name}</h3>
                    <p className="text-sm text-brand-300">{m.role}</p>
                    <span className="mt-3 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">
                      {m.dept}
                    </span>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Culture band */}
      <section className="section section-alt">
        <div className="container-px">
          <SectionHeading
            eyebrow="Life at Creative Crows"
            title="A team that grows together"
            subtitle="We invest in our people — because great work starts with a great team."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {culture.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.08}>
                <div className="card-surface h-full p-7 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover">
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
        title="Want to join our team?"
        highlight="join our team?"
        subtitle="We're always looking for talented people. Check out our open roles."
        primary={{ label: 'View open roles', to: '/about/careers' }}
        secondary={{ label: 'Contact us', to: '/contact' }}
      />
    </>
  )
}
