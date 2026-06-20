'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

// Counts up from 0 -> value when scrolled into view.
function Counter({ value, suffix = '', duration = 1800 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf
    let start
    const step = (ts) => {
      if (start === undefined) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setDisplay(Math.round(eased * value))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

export default function StatsCounter({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-card lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-night-900/80 p-6 text-center sm:p-8">
          <p className="font-display text-4xl font-bold sm:text-5xl">
            <span className="gradient-text">
              <Counter value={s.value} suffix={s.suffix} />
            </span>
          </p>
          <p className="mt-2 text-sm font-medium text-slate-400">{s.label}</p>
        </div>
      ))}
    </div>
  )
}
