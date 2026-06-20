'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import Icon from './Icon.jsx'

export default function ServiceCard({ service, showFeatures = false }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="h-full">
      <Link
        href={`/services/${service.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-night-850/70 p-6 shadow-card backdrop-blur-sm transition-all duration-300 hover:border-brand-500/40 hover:shadow-card-hover sm:p-7"
      >
        {/* Top accent bar reveals on hover */}
        <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-gradient transition-transform duration-300 group-hover:scale-x-100" />

        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20 transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent">
          <Icon name={service.icon} size={24} />
        </span>

        <h3 className="mt-5 font-display text-xl font-semibold text-white">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {showFeatures ? service.description : service.short}
        </p>

        {showFeatures && (
          <ul className="mt-5 grid gap-2.5">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                  <Check size={12} strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-brand-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
          Learn more
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </motion.div>
  )
}
