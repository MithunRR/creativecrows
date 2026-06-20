'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo.jsx'
import TopBar from './TopBar.jsx'
import Icon from './Icon.jsx'
import { mainNav } from '../data/navigation.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mobileSub, setMobileSub] = useState(null)
  const pathname = usePathname()

  // Mirrors react-router's NavLink active logic (with `end` for the home link).
  const isActive = (to, end) =>
    end ? pathname === to : pathname === to || pathname.startsWith(to + '/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-night-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-gradient-to-b from-night-950/80 to-transparent'
      }`}
    >
      <TopBar />

      <nav className="container-px flex h-16 items-center justify-between sm:h-[68px]">
        <Logo />

        {/* Desktop nav */}
        <ul className="hidden items-center gap-0.5 xl:flex">
          {mainNav.map((item) =>
            item.children ? (
              <li key={item.label} className="group relative">
                <Link
                  href={item.to}
                  className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive(item.to, item.to === '/') ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />
                </Link>

                {/* Dropdown / Mega panel */}
                <div
                  className={`invisible absolute top-full translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 ${
                    item.mega ? 'left-0' : 'left-0'
                  }`}
                >
                  {item.mega ? (
                    <div className="w-[min(92vw,720px)] rounded-2xl border border-white/10 bg-night-900/95 p-3 shadow-card-hover backdrop-blur-xl">
                      <div className="grid grid-cols-2 gap-1">
                        {item.children.map((c) => (
                          <Link
                            key={c.to}
                            href={c.to}
                            className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/5"
                          >
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-500/20 transition-colors group-hover/item:bg-brand-gradient group-hover/item:text-white">
                              <Icon name={c.icon} size={18} />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-white">{c.label}</span>
                              <span className="block text-xs leading-snug text-slate-400">{c.desc}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href={item.to}
                        className="mt-1 flex items-center justify-center gap-1.5 rounded-xl bg-white/5 py-2.5 text-sm font-semibold text-brand-300 transition-colors hover:bg-white/10"
                      >
                        View all services <ArrowRight size={15} />
                      </Link>
                    </div>
                  ) : (
                    <div className="w-56 rounded-2xl border border-white/10 bg-night-900/95 p-2 shadow-card-hover backdrop-blur-xl">
                      {item.children.map((c) => (
                        <Link
                          key={c.to}
                          href={c.to}
                          className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ) : (
              <li key={item.label}>
                <Link
                  href={item.to}
                  className={`block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive(item.to, item.to === '/') ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="hidden xl:block">
          <Link href="/seo-audit" className="btn-primary">
            Free SEO Audit
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white xl:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-white/10 bg-night-950/98 xl:hidden"
          >
            <ul className="container-px max-h-[70vh] space-y-1 overflow-y-auto py-4">
              {mainNav.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setMobileSub((s) => (s === item.label ? null : item.label))}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
                        aria-expanded={mobileSub === item.label}
                      >
                        {item.label}
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-300 ${
                            mobileSub === item.label ? 'rotate-180 text-brand-400' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileSub === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-3 mt-1 grid gap-0.5 border-l border-white/10 pl-3">
                              {item.children.map((c) => (
                                <Link
                                  key={c.to}
                                  href={c.to}
                                  onClick={() => setOpen(false)}
                                  className="rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                                >
                                  {c.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.to}
                      onClick={() => setOpen(false)}
                      className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive(item.to, item.to === '/')
                          ? 'bg-white/10 text-white'
                          : 'text-slate-200 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li className="pt-2">
                <Link href="/seo-audit" onClick={() => setOpen(false)} className="btn-primary w-full">
                  Free SEO Audit
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
