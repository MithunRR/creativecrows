'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import StatsCounter from '../components/StatsCounter.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ClientMarquee from '../components/ClientMarquee.jsx'
import PartnerStrip from '../components/PartnerStrip.jsx'
import TestimonialCarousel from '../components/TestimonialCarousel.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import CTASection from '../components/CTASection.jsx'
import { stats } from '../data/company.js'
import { featuredServices } from '../data/services.js'
import { projects } from '../data/projects.js'

export default function Home() {
  const featured = featuredServices.slice(0, 6)
  const featuredProjects = projects.slice(0, 6)

  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="section">
        <div className="container-px">
          <ScrollReveal>
            <StatsCounter stats={stats} />
          </ScrollReveal>
        </div>
      </section>

      {/* Clients marquee */}
      <section className="pb-8">
        <div className="container-px">
          <ScrollReveal>
            <p className="mb-8 text-center text-sm font-medium uppercase tracking-widest text-slate-400">
              Trusted by leading organisations
            </p>
          </ScrollReveal>
        </div>
        <ClientMarquee duration="45s" />
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="What we do"
            title="Services built to move you forward"
            subtitle="A full-stack digital partner — from the first sketch to launch and beyond."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => (
              <ScrollReveal key={s.slug} delay={i * 0.06}>
                <ServiceCard service={s} />
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/services" className="btn-ghost">
              Explore all services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy / mascot */}
      <section className="section section-alt">
        <div className="container-px grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="right">
            <div className="glow-ring animate-gradient-shift p-px shadow-glow">
              <div className="overflow-hidden rounded-2xl bg-night-900">
                <img
                  src="/mascot/teaching-crow.webp"
                  alt="Creative Crows mascot — we believe ideas only become great when challenged and tested"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="left">
            <span className="eyebrow">Why Creative Crows</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ideas only become great when they're <span className="gradient-text">challenged & tested</span>
            </h2>
            <p className="mt-5 text-slate-400">
              That belief drives everything we do. We don't just build what's asked — we question,
              prototype, test and refine until the result genuinely moves your business forward.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'A senior, multi-disciplinary team under one roof',
                'Design and engineering that work hand in hand',
                'Transparent process with reliable, prompt support',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-gradient" />
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-ghost mt-8">
              More about us
              <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects that deliver results"
            subtitle="A glimpse of the brands and institutions we've helped grow."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((p, i) => (
              <ScrollReveal key={p.slug} delay={i * 0.06}>
                <ProjectCard project={p} />
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/portfolio" className="btn-ghost">
              View full portfolio
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="container-px">
          <SectionHeading
            eyebrow="Client love"
            title="What our clients say"
            subtitle="Long-term relationships built on results, reliability and great support."
          />
          <div className="mt-14">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="Partnerships & Certifications"
            title="Backed by trusted standards"
            subtitle="Certified and partnered with the platforms that power secure, scalable digital businesses."
          />
          <div className="mt-14">
            <PartnerStrip />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
