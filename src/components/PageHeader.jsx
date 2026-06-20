import ScrollReveal from './ScrollReveal.jsx'

// Consistent inner-page hero header with a futuristic dark ambient background.
export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-night-950 pb-16 pt-36 sm:pt-44">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-mesh opacity-80" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent)]" />
        <div className="absolute left-1/2 top-0 h-64 w-[44rem] max-w-full -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" />
      </div>
      <div className="container-px text-center">
        {eyebrow && (
          <ScrollReveal>
            <span className="eyebrow">{eyebrow}</span>
          </ScrollReveal>
        )}
        <ScrollReveal delay={0.05}>
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </ScrollReveal>
        {subtitle && (
          <ScrollReveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {subtitle}
            </p>
          </ScrollReveal>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
