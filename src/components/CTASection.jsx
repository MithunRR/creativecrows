import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

// Reusable call-to-action band used at the bottom of most pages.
export default function CTASection({
  title = 'Ready to build something remarkable?',
  highlight = 'remarkable?',
  subtitle = "Let's turn your idea into a fast, beautiful, scalable product. Get a free consultation and quote today.",
  primary = { label: 'Get a free quote', to: '/contact' },
  secondary = { label: 'See what we offer', to: '/services' },
}) {
  // Split the title so `highlight` can be gradient-styled.
  const [before, after] = highlight && title.includes(highlight) ? title.split(highlight) : [title, '']

  return (
    <section className="section">
      <div className="container-px">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-charcoal-900 p-10 text-center shadow-card sm:p-16">
            <div className="pointer-events-none absolute inset-0 bg-mesh opacity-60" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl" />
            <h2 className="relative mx-auto max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
              {before}
              {after !== '' && <span className="gradient-text">{highlight}</span>}
              {after}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-slate-300">{subtitle}</p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to={primary.to} className="btn-primary w-full sm:w-auto">
                {primary.label}
                <ArrowRight size={18} />
              </Link>
              {secondary && (
                <Link to={secondary.to} className="btn-ghost w-full sm:w-auto">
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
