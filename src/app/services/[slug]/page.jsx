import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, ArrowRight } from 'lucide-react'
import PageHeader from '../../../components/PageHeader.jsx'
import SectionHeading from '../../../components/SectionHeading.jsx'
import ScrollReveal from '../../../components/ScrollReveal.jsx'
import CTASection from '../../../components/CTASection.jsx'
import Icon from '../../../components/Icon.jsx'
import { services, getService } from '../../../data/services.js'

// Pre-render a static page for every service at build time (SSG).
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }) {
  const service = getService(params.slug)
  if (!service) return { title: 'Service not found' }
  return {
    title: service.title,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
  }
}

export default function ServiceDetailPage({ params }) {
  const { slug } = params
  const service = getService(slug)

  if (!service) notFound()

  const related = services.filter((s) => s.slug !== slug && s.category === service.category).slice(0, 3)
  const fallback = services.filter((s) => s.slug !== slug).slice(0, 3)
  const others = related.length ? related : fallback

  return (
    <>
      <PageHeader eyebrow={service.category} title={service.title} subtitle={service.short} />

      {/* Overview */}
      <section className="section">
        <div className="container-px grid items-start gap-12 lg:grid-cols-2">
          <ScrollReveal direction="right">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20">
              <Icon name={service.icon} size={32} />
            </span>
            <h2 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
              {service.title} that delivers
            </h2>
            <p className="mt-4 leading-relaxed text-slate-400">{service.description}</p>
            <Link href="/contact" className="btn-primary mt-8">
              Discuss your project
              <ArrowRight size={18} />
            </Link>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <div className="card-surface p-7">
              <h3 className="font-display text-lg font-semibold text-white">What's included</h3>
              <ul className="mt-5 grid gap-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-slate-300">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="section section-alt">
        <div className="container-px">
          <SectionHeading eyebrow="Why it matters" title={`The ${service.title} advantage`} />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {service.benefits.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 0.08}>
                <div className="card-surface h-full p-7 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover">
                  <span className="font-display text-3xl font-bold gradient-text">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="section">
        <div className="container-px">
          <SectionHeading eyebrow="Explore more" title="Related services" />
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {others.map((s, i) => (
              <ScrollReveal key={s.slug} delay={i * 0.08}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-night-850/70 p-6 transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20 transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{s.title}</span>
                    <span className="mt-1 block text-sm text-slate-400">{s.short}</span>
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Let's get started with ${service.title}`}
        highlight={service.title}
        subtitle="Tell us what you need and we'll put together a tailored proposal."
        primary={{ label: 'Get a free quote', to: '/contact' }}
        secondary={{ label: 'View all services', to: '/services' }}
      />
    </>
  )
}
