import ScrollReveal from './ScrollReveal.jsx'
import { partners } from '../data/partners.js'

// Static grid of partner & certification logos on clean white cards.
export default function PartnerStrip() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {partners.map((p, i) => (
        <ScrollReveal key={p.name} delay={(i % 4) * 0.06}>
          <div className="group flex h-28 items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card-hover">
            <img
              src={p.logo}
              alt={`${p.name} logo`}
              loading="lazy"
              className="max-h-16 w-auto max-w-[140px] object-contain opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            />
          </div>
        </ScrollReveal>
      ))}
    </div>
  )
}
