import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Twitter, Linkedin, Instagram } from 'lucide-react'
import Logo from './Logo.jsx'
import { company } from '../data/company.js'
import { services } from '../data/services.js'

const socialIcons = { twitter: Twitter, linkedin: Linkedin, instagram: Instagram }

export default function Footer() {
  const year = 2026

  return (
    <footer className="relative mt-20 bg-charcoal-950 text-slate-400">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-brand-gradient" />
      <div className="container-px py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {company.tagline}. Crafting web, software, design and marketing solutions that move
              businesses forward since {company.founded}.
            </p>
            <div className="mt-6 flex gap-3">
              {company.socials.map((s) => {
                const Icon = socialIcons[s.icon]
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-1 hover:bg-brand-500 hover:text-white"
                  >
                    {Icon && <Icon size={18} />}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h4>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/services', label: 'Services' },
                { to: '/projects', label: 'Projects' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-slate-400 transition-colors hover:text-brand-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h4>
            <ul className="mt-4 space-y-3 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services"
                    className="text-slate-400 transition-colors hover:text-brand-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h4>
            <ul className="mt-4 space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-brand-400" />
                <a href={`mailto:${company.email}`} className="transition-colors hover:text-brand-300">
                  {company.email}
                </a>
              </li>
              {company.phones.map((p) => (
                <li key={p.tel} className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 shrink-0 text-brand-400" />
                  <a href={`tel:${p.tel}`} className="transition-colors hover:text-brand-300">
                    <span className="text-slate-500">{p.label}: </span>
                    {p.number}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand-400" />
                <span>{company.offices[0].address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {company.certifications.map((c) => (
              <span key={c} className="rounded-full border border-white/10 px-3 py-1 text-xs">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
