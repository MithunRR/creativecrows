'use client'

import Link from 'next/link'
import { ArrowRight, Target, Eye, Heart, Award, MapPin } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import StatsCounter from '../components/StatsCounter.jsx'
import TestimonialCarousel from '../components/TestimonialCarousel.jsx'
import CTASection from '../components/CTASection.jsx'
import { company, stats } from '../data/company.js'

const values = [
  { icon: Target, title: 'Our Mission', desc: 'To empower businesses with technology and design that delivers measurable growth.' },
  { icon: Eye, title: 'Our Vision', desc: 'To be the most trusted digital partner for ambitious brands across India and beyond.' },
  { icon: Heart, title: 'Our Values', desc: 'Quality, transparency, reliability and genuine care for every client relationship.' },
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        title="A decade of crafting digital excellence"
        subtitle={`Since ${company.founded}, ${company.legalName} has been a full-stack digital partner helping organisations build, launch and grow.`}
      />

      {/* Story */}
      <section className="section">
        <div className="container-px grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="right">
            <div className="glow-ring animate-gradient-shift aspect-square p-px shadow-glow-lg">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-night-900 p-10 text-center">
                <span className="font-display text-7xl font-bold gradient-text">12+</span>
                <p className="mt-2 text-lg font-semibold text-white">Years of innovation</p>
                <p className="mt-1 text-sm text-slate-400">Pune · Ahmedabad · Nagpur</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built on creativity, driven by results
            </h2>
            <div className="mt-5 space-y-4 text-slate-400">
              <p>
                Founded in {company.founded} in Pune, Creative Crows Technologies started with a
                simple belief: great design and solid engineering should work hand in hand to grow
                businesses.
              </p>
              <p>
                Today we're a team of designers, developers, marketers and strategists serving 182+
                clients — from universities and government bodies to startups and enterprises —
                across web, software, mobile, branding and digital marketing.
              </p>
              <p>
                We're ISO certified, an AWS Partner, and proud of the long-term relationships we've
                built through quality work and dependable support.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Work with us
                <ArrowRight size={18} />
              </Link>
              <Link href="/about/team" className="btn-ghost">
                Meet the team
              </Link>
            </div>
          </ScrollReveal>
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

      {/* Values */}
      <section className="section section-alt">
        <div className="container-px">
          <SectionHeading eyebrow="What drives us" title="Mission, vision & values" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.08}>
                <div className="card-surface h-full p-7 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20">
                    <v.icon size={24} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="section">
        <div className="container-px">
          <SectionHeading eyebrow="Where we are" title="Offices across India" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {company.offices.map((o, i) => (
              <ScrollReveal key={o.city} delay={i * 0.08}>
                <div className="card-surface h-full p-7 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/10 text-brand-300">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{o.city}</h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-300">{o.type}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{o.address}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              {company.certifications.map((c) => (
                <span
                  key={c}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200"
                >
                  <Award size={16} className="text-gold-400" />
                  {c}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="container-px">
          <SectionHeading eyebrow="Client love" title="Trusted by businesses like yours" />
          <div className="mt-14">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
