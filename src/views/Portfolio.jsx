'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProjectCard from '../components/ProjectCard.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ClientMarquee from '../components/ClientMarquee.jsx'
import CTASection from '../components/CTASection.jsx'
import { projects, projectCategories } from '../data/projects.js'

export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Projects we're proud of"
        subtitle="From universities and government bodies to fast-growing brands — explore a selection of our recent work."
      />

      <section className="section">
        <div className="container-px">
          {/* Filter pills */}
          <div className="mb-12 flex flex-wrap justify-center gap-2.5">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? 'border-transparent bg-brand-gradient text-white shadow-glow'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-brand-400/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectCard project={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="py-16 text-center text-slate-500">No projects in this category yet.</p>
          )}
        </div>
      </section>

      {/* Clients */}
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

      <CTASection
        title="Have a project in mind?"
        highlight="project in mind?"
        subtitle="Let's create something worth adding to this list. Tell us about your idea."
        primary={{ label: 'Start a project', to: '/contact' }}
        secondary={{ label: 'Our services', to: '/services' }}
      />
    </>
  )
}
