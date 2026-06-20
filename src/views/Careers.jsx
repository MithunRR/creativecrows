'use client'

import { Briefcase, MapPin, Clock, Heart, GraduationCap, Rocket, Coffee } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import CTASection from '../components/CTASection.jsx'
import { company } from '../data/company.js'

const openings = [
  { title: 'Senior React Developer', type: 'Full-time', location: 'Pune', dept: 'Development' },
  { title: 'UI/UX Designer', type: 'Full-time', location: 'Pune', dept: 'Design' },
  { title: 'Digital Marketing Executive', type: 'Full-time', location: 'Pune', dept: 'Marketing' },
  { title: 'WordPress Developer', type: 'Full-time', location: 'Remote / Pune', dept: 'Development' },
  { title: 'Business Development Executive', type: 'Full-time', location: 'Pune', dept: 'Sales' },
  { title: 'QA / Test Engineer', type: 'Full-time', location: 'Pune', dept: 'Quality' },
]

const perks = [
  { icon: Rocket, title: 'Real growth', desc: 'Work on diverse, meaningful projects and grow fast.' },
  { icon: GraduationCap, title: 'Learn always', desc: 'Mentorship, upskilling and the latest tech stack.' },
  { icon: Heart, title: 'People-first', desc: 'A supportive, friendly and inclusive culture.' },
  { icon: Coffee, title: 'Balance', desc: 'Flexible hours and a healthy work-life balance.' },
]

export default function Careers() {
  return (
    <>
      <PageHeader
        eyebrow="We Are Hiring"
        title="Build your career with Creative Crows"
        subtitle="Join a senior, multi-disciplinary team that loves solving problems and shipping great work."
      />

      {/* Perks */}
      <section className="section">
        <div className="container-px">
          <SectionHeading eyebrow="Why join us" title="More than just a job" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.07}>
                <div className="card-surface h-full p-6 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20">
                    <p.icon size={24} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section className="section section-alt">
        <div className="container-px">
          <SectionHeading
            eyebrow="Open positions"
            title="Current openings"
            subtitle="Don't see your role? We'd still love to hear from you."
          />
          <div className="mx-auto mt-14 max-w-3xl space-y-4">
            {openings.map((job, i) => (
              <ScrollReveal key={job.title} delay={i * 0.05}>
                <div className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-night-850/70 p-6 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-300">
                      <Briefcase size={20} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{job.title}</h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <Clock size={13} className="text-brand-400" /> {job.type}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-brand-400" /> {job.location}
                        </span>
                        <span className="rounded-full bg-white/5 px-2.5 py-0.5">{job.dept}</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={`mailto:${company.email}?subject=Application: ${encodeURIComponent(job.title)}`}
                    className="btn-primary shrink-0"
                  >
                    Apply now
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Don't see the right role? Reach out anyway."
        highlight="Reach out anyway."
        subtitle={`Send your résumé to ${company.email} and tell us how you'd like to contribute.`}
        primary={{ label: 'Email us your CV', to: '/contact' }}
        secondary={{ label: 'Meet the team', to: '/about/team' }}
      />
    </>
  )
}
