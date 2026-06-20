import { Phone, Mail, Twitter, Linkedin, Instagram } from 'lucide-react'
import { company } from '../data/company.js'

const socialIcons = { twitter: Twitter, linkedin: Linkedin, instagram: Instagram }

// Thin utility bar above the main nav (desktop only).
export default function TopBar() {
  return (
    <div className="hidden border-b border-white/5 bg-night-950/70 backdrop-blur-xl lg:block">
      <div className="container-px flex h-10 items-center justify-between text-xs">
        <div className="flex items-center gap-6 text-slate-400">
          <a
            href={`tel:${company.phones[0].tel}`}
            className="flex items-center gap-2 transition-colors hover:text-brand-300"
          >
            <Phone size={13} className="text-brand-400" />
            {company.phones[0].number} / {company.phones[1].number.replace('+91 ', '')}
          </a>
          <a
            href={`mailto:${company.email}`}
            className="flex items-center gap-2 transition-colors hover:text-brand-300"
          >
            <Mail size={13} className="text-brand-400" />
            {company.email}
          </a>
        </div>
        <div className="flex items-center gap-1.5">
          {company.socials.map((s) => {
            const Icon = socialIcons[s.icon]
            return (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-7 w-7 place-items-center rounded-md text-slate-400 transition-colors hover:bg-brand-500 hover:text-white"
              >
                {Icon && <Icon size={14} />}
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}
