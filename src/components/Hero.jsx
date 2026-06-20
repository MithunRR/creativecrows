'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Star, Cloud } from 'lucide-react'
import { company } from '../data/company.js'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-night-950 pt-36 sm:pt-44">
      {/* Futuristic ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-mesh opacity-90" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <img
          src="/brand/banner.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-full w-full object-cover opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
        />
        <div className="absolute left-1/4 top-10 h-72 w-72 animate-float rounded-full bg-brand-600/25 blur-3xl" />
        <div
          className="absolute right-1/4 top-40 h-72 w-72 animate-float rounded-full bg-accent-500/15 blur-3xl"
          style={{ animationDelay: '2s' }}
        />
      </div>

      <div className="container-px">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="show">
            <span className="eyebrow">
              <Cloud size={14} />
              Now an official AWS Partner
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-7 font-display text-[2.7rem] font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            We build <span className="gradient-text">premium digital</span> experiences that grow your business
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {company.legalName} crafts high-performing websites, software, mobile apps, branding and
            marketing campaigns — engineered to be fast, beautiful and built to scale.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              Start your project
              <ArrowRight size={18} />
            </Link>
            <Link href="/portfolio" className="btn-ghost w-full sm:w-auto">
              View our work
            </Link>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-col items-center justify-center gap-3 text-sm text-slate-400 sm:flex-row sm:gap-6"
          >
            <span className="flex items-center gap-1.5">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} className="fill-gold-400 text-gold-400" />
                ))}
              </span>
              Trusted by 182+ clients
            </span>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Sparkles size={14} className="text-brand-400" /> ISO Certified · AWS Partner
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
