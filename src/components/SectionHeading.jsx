import ScrollReveal from './ScrollReveal.jsx'

export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <ScrollReveal direction="up">
          <span className="eyebrow">{eyebrow}</span>
        </ScrollReveal>
      )}
      <ScrollReveal direction="up" delay={0.05}>
        <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal direction="up" delay={0.1}>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{subtitle}</p>
        </ScrollReveal>
      )}
    </div>
  )
}
